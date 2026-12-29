// 正式版存储层：Firebase 登录 + Firestore 实时同步。所有版本（向阳、桃桃）共用同一份数据
import * as fb from './vendor/firebase.js';

const ms = (v) => (v == null ? null : typeof v === 'number' ? v : Date.parse(v));
const iso = (v) => (typeof v === 'number' ? new Date(v).toISOString() : v || null);
// 云端存毫秒数，规则才能拿它和服务器时间比较；界面里用 ISO 字符串
const toCloud = (d) => ({ ...d, sessions: d.sessions.map((s) => ({ in: ms(s.in), out: ms(s.out) })) });
const fromCloud = (d) => ({ ...d, sessions: (d.sessions || []).map((s) => ({ in: iso(s.in), out: iso(s.out) })) });

export function createCloud(cfg, { onError, onSync }) {
  const { emulator, ...options } = cfg;
  const app = fb.initializeApp(options);
  const auth = fb.initializeAuth(app, { persistence: [fb.indexedDBLocalPersistence, fb.browserLocalPersistence] });
  const extra = emulator ? { host: emulator.firestore, ssl: false, experimentalForceLongPolling: true } : {};
  if (emulator) fb.connectAuthEmulator(auth, emulator.auth, { disableWarnings: true });
  let db;
  try { db = fb.initializeFirestore(app, { ...extra, localCache: fb.persistentLocalCache({ tabManager: fb.persistentMultipleTabManager() }) }); }
  catch { db = fb.initializeFirestore(app, { ...extra, localCache: fb.memoryLocalCache() }); }

  let pending = 0, newName = '';
  const write = (promise) => { pending++; onSync(pending); promise.catch(onError).finally(() => { pending--; onSync(pending); }); };
  const user = (uid) => fb.doc(db, 'users', uid), dayRef = (uid, d) => fb.doc(user(uid), 'days', d);
  const blank = (u) => ({ name: newName || (u.email || '').split('@')[0].slice(0, 40), email: u.email || '', rate: 0, goal: 8, createdAt: new Date().toISOString() });

  return {
    onUser: (cb) => fb.onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, email: u.email, verified: u.emailVerified } : null)),
    async register(name, email, password) { newName = name; await fb.createUserWithEmailAndPassword(auth, email, password); },
    login: (email, password) => fb.signInWithEmailAndPassword(auth, email, password),
    reset: (email) => fb.sendPasswordResetEmail(auth, email),
    pending: () => pending,
    async logout() {
      await fb.signOut(auth);
      // 清掉本机缓存，避免共用设备上留下记录
      try { await fb.terminate(db); await fb.clearIndexedDbPersistence(db); } catch { /* 其他标签页还开着 */ }
      location.reload();
    },
    sendVerify: () => fb.sendEmailVerification(auth.currentUser),
    async refreshVerified() {
      const u = auth.currentUser; if (!u) return false;
      if (!u.emailVerified) await fb.reload(u);
      if (u.emailVerified) await fb.getIdToken(u, true);
      return u.emailVerified;
    },
    // 谁是管理员只写在云端规则里：能读到这个位置的就是管理员
    async isAdmin() {
      try { await fb.getDoc(fb.doc(db, 'meta', 'admin')); return true; }
      catch (e) { if (e.code === 'permission-denied') return false; throw e; }
    },
    watchProfile: (uid, cb) => fb.onSnapshot(user(uid), (s) => {
      if (s.exists()) cb(s.data());
      else if (!s.metadata.fromCache && auth.currentUser?.uid === uid) write(fb.setDoc(user(uid), blank(auth.currentUser)));
    }, onError),
    watchDays: (uid, from, cb) => fb.onSnapshot(fb.query(fb.collection(user(uid), 'days'), fb.where('date', '>=', from)), (s) => cb(Object.fromEntries(s.docs.map((d) => [d.id, fromCloud(d.data())]))), onError),
    watchPays: (uid, cb) => fb.onSnapshot(fb.collection(user(uid), 'pays'), (s) => cb(Object.fromEntries(s.docs.map((d) => [d.id, d.data()]))), onError),
    watchUsers: (cb) => fb.onSnapshot(fb.collection(db, 'users'), (s) => cb(s.docs.map((d) => ({ uid: d.id, ...d.data() }))), onError),
    setProfile: (uid, patch) => write(fb.updateDoc(user(uid), patch)),
    setDay: (uid, date, day) => write(day ? fb.setDoc(dayRef(uid, date), toCloud(day)) : fb.deleteDoc(dayRef(uid, date))),
    setPay: (uid, month, pay) => write(fb.setDoc(fb.doc(user(uid), 'pays', month), pay)),
    // 打卡用事务：必须联网，两台设备同时按也不会互相覆盖
    punch: (uid, date, kind) => fb.runTransaction(db, async (tx) => {
      const ref = dayRef(uid, date), snap = await tx.get(ref), now = Date.now();
      const old = snap.exists() ? snap.data().sessions || [] : [], last = old[old.length - 1];
      if ((kind === 'in') === !!(last && !last.out)) throw Object.assign(new Error('changed'), { code: 'punch/changed' });
      const sessions = kind === 'in' ? [...old, { in: now, out: null }] : [...old.slice(0, -1), { ...last, out: now }];
      const updatedAt = new Date(now).toISOString();
      if (snap.exists()) tx.update(ref, { sessions, updatedAt }); else tx.set(ref, { date, sessions, updatedAt });
      return sessions.map((s) => ({ in: iso(s.in), out: iso(s.out) }));
    })
  };
}
