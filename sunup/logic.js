// 纯计算：时间、工时、收入、旧数据转换。不碰界面，方便测试
export const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const toDate = (key) => { const [y, m, d = 1] = key.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (key, n) => { const d = toDate(key); d.setDate(d.getDate() + n); return dayKey(d); };
export const addMonths = (m, n) => { const d = toDate(m); d.setMonth(d.getMonth() + n); return dayKey(d).slice(0, 7); };
export const hm = (iso) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };

// 一天的分钟数。旧数据可能只有总时长（manual），没有具体时段
export function minutes(day, now = Date.now()) {
  if (!day) return 0;
  if (Number.isFinite(day.manual)) return day.manual;
  return (day.sessions || []).reduce((sum, s) => {
    const ms = (s.out ? Date.parse(s.out) : now) - Date.parse(s.in);
    return ms > 0 ? sum + Math.round(ms / 60000) : sum;
  }, 0);
}
export const openOf = (day) => day?.sessions?.find((s) => !s.out) || null;
// 跨过午夜的班次仍算在开始那天
export function openDay(days) {
  return Object.keys(days).sort().reverse().find((k) => openOf(days[k])) || null;
}
export const cents = (mins, rate) => Math.round((mins * rate * 100) / 60);

export function month(days, m, rate, now) {
  const list = Object.keys(days).filter((k) => k.startsWith(m)).sort().map((k) => ({ key: k, min: minutes(days[k], now) })).filter((d) => d.min > 0 || openOf(days[d.key]));
  const min = list.reduce((s, d) => s + d.min, 0);
  return { list, min, cents: cents(min, rate), count: list.length };
}

// 把 HH:MM 拼到某天；结束早于开始时算次日
export function buildSessions(key, rows, now = Date.now()) {
  const at = (k, v) => { const d = toDate(k); const [h, m] = v.split(':').map(Number); d.setHours(h, m, 0, 0); return d; };
  const out = [];
  for (const r of rows) {
    if (!r.in) return { error: 'vStart' };
    const a = at(key, r.in);
    if (!r.out) { if (!r.open) return { error: 'vEnd' }; out.push({ in: r.keepIn && hm(r.keepIn) === r.in ? r.keepIn : a.toISOString(), out: null }); continue; }
    const b = at(r.out <= r.in ? addDays(key, 1) : key, r.out);
    if (b.getTime() > now + 60000) return { error: 'vFuture' };
    out.push({ in: a.toISOString(), out: b.toISOString() });
  }
  out.sort((x, y) => x.in.localeCompare(y.in));
  for (let i = 1; i < out.length; i++) if (!out[i - 1].out || out[i - 1].out > out[i].in) return { error: 'vOverlap' };
  return { sessions: out };
}

// 旧版备份 / 本机旧记录 → 新格式
export function convertOld(raw) {
  const recs = Array.isArray(raw) ? raw : raw?.records;
  if (!Array.isArray(recs)) return null;
  const days = {};
  for (const r of recs) {
    if (!r || r.deletedAt || !/^\d{4}-\d{2}-\d{2}$/.test(r.date || '')) continue;
    const src = Array.isArray(r.sessions) && r.sessions.length ? r.sessions : [{ clockIn: r.clockIn, clockOut: r.clockOut }];
    const sessions = src.filter((s) => s?.clockIn && Number.isFinite(Date.parse(s.clockIn))).slice(0, 20).map((s) => ({ in: s.clockIn, out: s.clockOut || null }));
    const day = { date: r.date, sessions, edited: true, updatedAt: r.updatedAt || new Date().toISOString() };
    if (Number.isFinite(r.manualDurationMinutes)) day.manual = r.manualDurationMinutes;
    if (sessions.length || day.manual > 0) days[r.date] = day;
  }
  const states = raw?.paidMonthStates?.months || raw?.paidMonthStates || {};
  const pays = {};
  for (const [m, s] of Object.entries(states)) {
    if (!/^\d{4}-\d{2}$/.test(m) || !s) continue;
    if (Number.isFinite(s.paidAmount) && s.paidAmount > 0) pays[m] = s.paidAmount;
    else if (s.paid) pays[m] = 'full';
  }
  (Array.isArray(raw?.paidMonths) ? raw.paidMonths : []).forEach((m) => { if (/^\d{4}-\d{2}$/.test(m) && !(m in pays)) pays[m] = 'full'; });
  return { days, pays };
}
