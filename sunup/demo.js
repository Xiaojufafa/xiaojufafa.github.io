// 试用版存储层：接口和 cloud.js 一样，只存在当前浏览器里。第一个注册的账号当管理员
const KEY = 'xiangyang-demo-v2';

export function createDemo({ onSync }) {
  let mem = { accounts: {}, users: {}, days: {}, pays: {}, me: '', admin: '' };
  const load = () => { try { mem = JSON.parse(localStorage.getItem(KEY)) || mem; } catch { /* 用内存 */ } };
  const subs = new Set();
  let onUserCb = () => {};
  const emit = () => subs.forEach((f) => f());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* 用内存 */ } queueMicrotask(emit); onSync(0); };
  const watch = (f) => { subs.add(f); queueMicrotask(f); return () => subs.delete(f); };
  const hash = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('xy:' + s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const fail = (code) => { throw Object.assign(new Error(code), { code }); };
  const user = () => (mem.me && mem.users[mem.me] ? { uid: mem.me, email: mem.users[mem.me].email, verified: true } : null);
  const enter = (uid) => { mem.me = uid; save(); onUserCb(user()); };
  const boss = () => { if (mem.me !== mem.admin) fail('permission-denied'); };
  load();
  addEventListener('storage', (e) => { if (e.key === KEY) { const me = mem.me; load(); mem.me = me; emit(); } });

  return {
    demo: true,
    onUser(cb) { onUserCb = cb; queueMicrotask(() => cb(user())); },
    async register(name, email, password) {
      email = email.toLowerCase();
      if (mem.accounts[email]) fail('auth/email-already-in-use');
      const uid = 'u' + Math.random().toString(36).slice(2, 12);
      mem.accounts[email] = { uid, pw: await hash(email + password) };
      mem.users[uid] = { name, email, rate: 0, goal: 8, createdAt: new Date().toISOString() };
      mem.admin ||= uid; enter(uid);
    },
    async login(email, password) {
      const a = mem.accounts[email.toLowerCase()];
      if (!a || a.pw !== await hash(email.toLowerCase() + password)) fail('auth/invalid-credential');
      enter(a.uid);
    },
    async reset() { fail('demo/no-mail'); },
    pending: () => 0,
    async logout() { subs.clear(); mem.me = ''; save(); onUserCb(null); },
    async sendVerify() {}, async refreshVerified() { return true; },
    async isAdmin() { return mem.me === mem.admin; },
    watchProfile: (uid, cb) => watch(() => cb({ ...mem.users[uid] })),
    watchDays: (uid, from, cb) => watch(() => cb(Object.fromEntries(Object.entries(mem.days[uid] || {}).filter(([d]) => d >= from)))),
    watchPays: (uid, cb) => watch(() => cb({ ...mem.pays[uid] })),
    watchUsers: (cb) => watch(() => cb(Object.entries(mem.users).map(([id, u]) => ({ uid: id, ...u })))),
    setProfile(uid, patch) { Object.assign(mem.users[uid], patch); save(); },
    setDay(uid, date, day) { boss(); const d = (mem.days[uid] ||= {}); if (day) d[date] = day; else delete d[date]; save(); },
    setPay(uid, month, pay) { boss(); (mem.pays[uid] ||= {})[month] = pay; save(); },
    async punch(uid, date, kind) {
      const now = new Date().toISOString(), d = (mem.days[uid] ||= {}), day = d[date] || { date, sessions: [] }, last = day.sessions.at(-1);
      if ((kind === 'in') === !!(last && !last.out)) fail('punch/changed');
      const sessions = kind === 'in' ? [...day.sessions, { in: now, out: null }] : [...day.sessions.slice(0, -1), { ...last, out: now }];
      d[date] = { ...day, sessions, updatedAt: now }; save(); return sessions;
    }
  };
}
