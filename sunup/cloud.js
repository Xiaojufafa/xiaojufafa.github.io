// 正式版存储层：Firebase 登录 + Firestore 实时同步（离线时先存本机，联网后自动补传）
import * as fb from './vendor/firebase.js';

export function createCloud(cfg, { onError, onSync }) {
  const app = fb.initializeApp(cfg);
  const auth = fb.initializeAuth(app, { persistence: [fb.indexedDBLocalPersistence, fb.browserLocalPersistence] });
  let db;
  try {
    db = fb.initializeFirestore(app, { localCache: fb.persistentLocalCache({ tabManager: fb.persistentMultipleTabManager() }) });
  } catch { db = fb.initializeFirestore(app, { localCache: fb.memoryLocalCache() }); }

  let pending = 0;
  // 离线时 Firestore 的写入要等联网才完成，所以不等待，只跟踪状态
  const write = (promise) => {
    pending++; onSync(pending);
    promise.catch(onError).finally(() => { pending--; onSync(pending); });
  };
  const user = (uid) => fb.doc(db, 'users', uid);
  const blank = (u, name) => ({ name: name || (u.email || '').split('@')[0].slice(0, 40), email: u.email || '', rate: 0, goal: 8, boss: '', team: '', own: '', createdAt: new Date().toISOString() });
  let newName = '';

  return {
    onUser: (cb) => fb.onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, email: u.email } : null)),
    async register(name, email, password) {
      newName = name;
      await fb.createUserWithEmailAndPassword(auth, email, password);
    },
    login: (email, password) => fb.signInWithEmailAndPassword(auth, email, password),
    reset: (email) => fb.sendPasswordResetEmail(auth, email),
    pending: () => pending,
    async logout() {
      await fb.signOut(auth);
      // 清掉本机缓存，避免共用设备上留下记录
      try { await fb.terminate(db); await fb.clearIndexedDbPersistence(db); } catch { /* 其他标签页还开着 */ }
      location.reload();
    },
    watchProfile: (uid, cb) => fb.onSnapshot(user(uid), (s) => {
      if (s.exists()) cb(s.data());
      else if (!s.metadata.fromCache && auth.currentUser?.uid === uid) write(fb.setDoc(user(uid), blank(auth.currentUser, newName)));
    }, onError),
    watchDays: (uid, from, cb) => fb.onSnapshot(fb.query(fb.collection(user(uid), 'days'), fb.where('date', '>=', from)), (s) => cb(Object.fromEntries(s.docs.map((d) => [d.id, d.data()]))), onError),
    watchPays: (uid, cb) => fb.onSnapshot(fb.collection(user(uid), 'pays'), (s) => cb(Object.fromEntries(s.docs.map((d) => [d.id, d.data()]))), onError),
    watchMembers: (uid, cb) => fb.onSnapshot(fb.query(fb.collection(db, 'users'), fb.where('boss', '==', uid)), (s) => cb(s.docs.map((d) => ({ uid: d.id, ...d.data() }))), onError),
    setProfile: (uid, patch) => write(fb.updateDoc(user(uid), patch)),
    setDay: (uid, date, day) => write(day ? fb.setDoc(fb.doc(user(uid), 'days', date), day) : fb.deleteDoc(fb.doc(user(uid), 'days', date))),
    setPay: (uid, month, pay) => write(fb.setDoc(fb.doc(user(uid), 'pays', month), pay)),
    createTeam: (code, team) => fb.setDoc(fb.doc(db, 'teams', code), team),
    async getTeam(code) { const s = await fb.getDoc(fb.doc(db, 'teams', code)); return s.exists() ? s.data() : null; }
  };
}
