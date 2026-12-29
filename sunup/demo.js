// 试用版存储层：接口和 cloud.js 一样，但只存在当前浏览器里
const KEY = 'xiangyang-demo-v1';

export function createDemo({ onSync }) {
  let mem = { accounts: {}, users: {}, days: {}, pays: {}, teams: {}, me: '' };
  const load = () => { try { mem = JSON.parse(localStorage.getItem(KEY)) || mem; } catch { /* 用内存 */ } };
  const subs = new Set();
  let onUserCb = () => {};
  const emit = () => subs.forEach((f) => f());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* 用内存 */ } queueMicrotask(emit); onSync(0); };
  const watch = (f) => { subs.add(f); queueMicrotask(f); return () => subs.delete(f); };
  const hash = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('xy:' + s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const fail = (code) => { throw Object.assign(new Error(code), { code }); };
  const enter = (uid) => { mem.me = uid; save(); onUserCb({ uid, email: mem.users[uid].email }); };
  load();
  addEventListener('storage', (e) => { if (e.key === KEY) { const me = mem.me; load(); mem.me = me; emit(); } });

  return {
    demo: true,
    onUser(cb) { onUserCb = cb; queueMicrotask(() => cb(mem.me && mem.users[mem.me] ? { uid: mem.me, email: mem.users[mem.me].email } : null)); },
    async register(name, email, password) {
      email = email.toLowerCase();
      if (mem.accounts[email]) fail('auth/email-already-in-use');
      const uid = 'u' + Math.random().toString(36).slice(2, 12);
      mem.accounts[email] = { uid, pw: await hash(email + password) };
      mem.users[uid] = { name, email, rate: 0, goal: 8, boss: '', team: '', own: '', createdAt: new Date().toISOString() };
      enter(uid);
    },
    async login(email, password) {
      const a = mem.accounts[email.toLowerCase()];
      if (!a || a.pw !== await hash(email.toLowerCase() + password)) fail('auth/invalid-credential');
      enter(a.uid);
    },
    async reset() { fail('demo/no-mail'); },
    pending: () => 0,
    async logout() { subs.clear(); mem.me = ''; save(); onUserCb(null); },
    watchProfile: (uid, cb) => watch(() => cb({ ...mem.users[uid] })),
    watchDays: (uid, from, cb) => watch(() => cb(Object.fromEntries(Object.entries(mem.days[uid] || {}).filter(([d]) => d >= from)))),
    watchPays: (uid, cb) => watch(() => cb({ ...mem.pays[uid] })),
    watchMembers: (uid, cb) => watch(() => cb(Object.entries(mem.users).filter(([, u]) => u.boss === uid).map(([id, u]) => ({ uid: id, ...u })))),
    setProfile(uid, patch) { Object.assign(mem.users[uid], patch); save(); },
    setDay(uid, date, day) { const d = (mem.days[uid] ||= {}); if (day) d[date] = day; else delete d[date]; save(); },
    setPay(uid, month, pay) { (mem.pays[uid] ||= {})[month] = pay; save(); },
    async createTeam(code, team) { mem.teams[code] = team; save(); },
    async getTeam(code) { return mem.teams[code] || null; }
  };
}
