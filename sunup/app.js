import { config } from './config.js';
import { t, lang, setLang, lockLang, extend } from './i18n.js';
import { skin } from './skin.js';
import * as L from './logic.js';

extend(skin.text);
if (skin.only) lockLang(skin.only);
const $ = (s, r = document) => r.querySelector(s);
const root = $('#root'), dlg = $('#dlg');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const loc = () => (lang === 'zh' ? 'zh-CN' : 'en-US');
const money = (c) => '$' + (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dur = (m) => { const h = Math.floor(m / 60), r = m % 60, s = lang === 'zh' ? ' ' : ''; return [h && `${h}${s}${t('h')}`, (r || !h) && `${r}${s}${t('m')}`].filter(Boolean).join(' '); };
const fdate = (k, o = { month: 'long', day: 'numeric', weekday: 'short' }) => L.toDate(k).toLocaleDateString(loc(), o);
const fmonth = (m) => L.toDate(m).toLocaleDateString(loc(), { year: 'numeric', month: 'long' });

const S = { user: null, profile: null, days: {}, pays: {}, admin: false, members: [], memberDays: {}, showHidden: false, tab: 'today', month: L.dayKey().slice(0, 7), view: null, pending: 0, ready: false };
let store, offs = [], viewOffs = [], memberOffs = new Map(), tick;

// ---------- 提示与弹窗 ----------
let toastT;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 3200); }
function errText(e) {
  const c = e?.code || '';
  if (/email-already/.test(c)) return t('eUsed');
  if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return t('eWrong');
  if (/invalid-email/.test(c)) return t('eEmail');
  if (/weak-password|password-does-not/.test(c)) return t('ePass');
  if (/too-many/.test(c)) return t('eMany');
  if (/network|unavailable/.test(c)) return t('eNet');
  if (/operation-not-allowed|configuration-not-found|admin-restricted/.test(c)) return t('eSetup');
  if (/punch.changed/.test(c)) return t('ePunchChanged');
  if (/permission-denied/.test(c)) return t('eRules');
  if (/no-mail/.test(c)) return t('eNoMail');
  return t('eOther', { code: c || e?.message || '?' });
}
const onError = (e) => { console.warn(e); if (S.user) toast(errText(e)); };
function openDlg(html, label) { dlg.innerHTML = html; dlg.setAttribute('aria-label', label); if (!dlg.open) dlg.showModal(); return dlg; }
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
function ask(msg, yes, fn) {
  openDlg(`<div class="stack"><h2>${esc(msg)}</h2><div class="ends"><button class="btn quiet" data-close>${t('cancel')}</button><button class="btn bad" id="yes">${esc(yes)}</button></div></div>`, msg);
  $('#yes').onclick = () => { dlg.close(); fn(); };
}

// ---------- 动效 ----------
function rays(el) {
  if (calm || !document.body.animate) return;
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, cols = skin.colors;
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * 360, d = 110 + Math.random() * 190, n = document.createElement('i');
    n.className = 'ray'; n.style.cssText = `left:${x - 5}px;top:${y - 13}px;background:${cols[i % 5]}`; (dlg.open ? dlg : document.body).append(n);
    n.animate([{ transform: `rotate(${a}deg) translateY(-40px) scaleY(.3)`, opacity: 1 }, { transform: `rotate(${a}deg) translateY(${-d}px) scaleY(1)`, opacity: 1, offset: .6 }, { transform: `rotate(${a}deg) translateY(${-d - 50}px) scaleY(.2)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => n.remove();
  }
}

// ---------- 登录 / 注册 ----------
const A = { mode: 'login', name: '', email: '' };
const mailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
function renderAuth() {
  clearInterval(tick);
  const reg = A.mode === 'register'; scrollTo(0, 0);
  root.innerHTML = `<div class="auth lit" data-sky="dawn"><div class="sky">${skin.scene()}<h1>${t('authLead')}</h1><p>${t('authSub')}</p></div>
  <main class="panel"><div class="row"><div class="tabs" data-on="${+reg}"><button id="tabL" aria-pressed="${!reg}">${t('login')}</button><button id="tabR" aria-pressed="${reg}">${t('register')}</button></div>${skin.only ? '' : `<button class="link" id="lang">${lang === 'zh' ? 'English' : '中文'}</button>`}</div>
  <form id="authForm" novalidate>
    <div class="reveal ${reg ? 'on' : ''}"><div><label for="aName">${t('name')}</label><input id="aName" autocomplete="name" maxlength="40" placeholder="${t('namePh')}" value="${esc(A.name)}"></div></div>
    <div><label for="aEmail">${t('email')}</label><input id="aEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" placeholder="${t('emailPh')}" value="${esc(A.email)}"></div>
    <div><label for="aPass">${t('password')}</label><div class="passbox"><input id="aPass" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" placeholder="${t('passPh')}"><button type="button" id="eye">${t('show')}</button></div></div>
    <p class="err" id="aErr" role="alert" hidden></p>
    <button class="btn" id="go" style="min-height:56px;font-size:18px">${t(reg ? 'doRegister' : 'doLogin')}</button>
    <button type="button" class="link" id="forgot" style="justify-self:center" ${reg ? 'hidden' : ''}>${t('forgot')}</button>
  </form>${store.demo ? `<p class="demo">${t('demo')}</p>` : ''}</main></div>`;
  const el = $('.auth'), f = (id) => $('#' + id);
  // 表单填得越完整，画面越有精神
  const rise = () => {
    const r = A.mode === 'register', parts = [mailOk(f('aEmail').value.trim()), f('aPass').value.length >= 8, ...(r ? [!!f('aName').value.trim()] : [])];
    skin.auth(el, parts.filter(Boolean).length / parts.length);
  };
  const err = (m) => { const e = f('aErr'); e.hidden = !m; e.textContent = m || ''; };
  const mode = (m) => {
    A.mode = m; const r = m === 'register';
    $('.tabs').dataset.on = +r; f('tabL').setAttribute('aria-pressed', !r); f('tabR').setAttribute('aria-pressed', r);
    $('.reveal').classList.toggle('on', r); f('go').textContent = t(r ? 'doRegister' : 'doLogin'); f('forgot').hidden = r; f('aPass').autocomplete = r ? 'new-password' : 'current-password'; err(); rise();
  };
  rise();
  f('tabL').onclick = () => mode('login'); f('tabR').onclick = () => mode('register');
  el.oninput = () => { A.name = f('aName').value; A.email = f('aEmail').value; rise(); };
  if (!skin.only) f('lang').onclick = () => { switchLang(lang === 'zh' ? 'en' : 'zh'); };
  f('eye').onclick = () => { const p = f('aPass'), on = p.type === 'password'; p.type = on ? 'text' : 'password'; f('eye').textContent = t(on ? 'hidePw' : 'show'); };
  f('forgot').onclick = async () => {
    const email = f('aEmail').value.trim(); if (!mailOk(email)) { err(t('needEmail')); return f('aEmail').focus(); }
    try { await store.reset(email); err(); toast(t('resetSent', { email })); } catch (e) { err(errText(e)); }
  };
  f('authForm').onsubmit = async (ev) => {
    ev.preventDefault();
    const r = A.mode === 'register', name = f('aName').value.trim(), email = f('aEmail').value.trim(), pass = f('aPass').value;
    if (r && !name) { err(t('eName')); return f('aName').focus(); }
    if (!mailOk(email)) { err(t('eEmail')); return f('aEmail').focus(); }
    if (pass.length < (r ? 8 : 1)) { err(t('ePass')); return f('aPass').focus(); }
    err(); f('go').disabled = true; f('go').textContent = t('wait');
    try { S.burst = true; await (r ? store.register(name, email, pass) : store.login(email, pass)); A.name = A.email = ''; }
    catch (e) { S.burst = false; err(errText(e)); if (f('go')) { f('go').disabled = false; f('go').textContent = t(r ? 'doRegister' : 'doLogin'); } }
  };
}
function switchLang(l) { setLang(l); document.documentElement.lang = loc(); document.title = t('app'); S.user ? render() : renderAuth(); }

// ---------- 数据 ----------
const mine = () => ({ uid: S.user.uid, profile: S.profile, days: S.days, pays: S.pays, me: true });
const cur = () => (S.view ? { uid: S.view.uid, profile: S.members.find((m) => m.uid === S.view.uid) || S.view, days: S.view.days, pays: S.view.pays, me: false } : mine());
const later = () => { if (!S.q) { S.q = true; queueMicrotask(() => { S.q = false; if (S.user && S.ready) render(); }); } };

function start(user) {
  stop(); S.user = user; S.tab = 'today'; S.month = L.dayKey().slice(0, 7);
  const uid = user.uid;
  offs.push(store.watchProfile(uid, (p) => {
    const first = !S.ready; S.profile = p; S.ready = true;
    if (first && S.burst && !calm && $('.auth')) { S.burst = false; S.ready = false; $('.auth').classList.add('burst'); setTimeout(() => { S.ready = true; if (S.user) { render(); rays($('.sunny')); } }, 720); } else later();
  }));
  offs.push(store.watchDays(uid, '0000', (d) => { S.days = d; later(); }));
  offs.push(store.watchPays(uid, (p) => { S.pays = p; later(); }));
  checkAdmin();
}
async function checkAdmin() {
  const uid = S.user?.uid; if (!uid || S.admin) return;
  let ok = false;
  try { ok = await store.isAdmin(); } catch { return; /* 离线，回到页面时再查 */ }
  if (!ok || S.user?.uid !== uid || S.admin) return;
  S.admin = true; later();
  offs.push(store.watchUsers((all) => {
    const list = all.filter((m) => m.uid !== uid).sort((a, b) => a.name.localeCompare(b.name)), from = L.addDays(L.dayKey().slice(0, 7) + '-01', -1);
    S.members = list;
    for (const [id, off] of memberOffs) if (!list.some((m) => m.uid === id && !m.hidden)) { off(); memberOffs.delete(id); delete S.memberDays[id]; }
    for (const m of list) if (!m.hidden && !memberOffs.has(m.uid)) memberOffs.set(m.uid, store.watchDays(m.uid, from, (d) => { S.memberDays[m.uid] = d; later(); }));
    if (S.view && !list.some((m) => m.uid === S.view.uid)) closeView();
    later();
  }));
}
async function checkVerified(loud) {
  if (!S.user || S.user.verified) return;
  try { if (await store.refreshVerified()) { S.user.verified = true; toast(t('verified')); await checkAdmin(); later(); } else if (loud) toast(t('verifyNot')); } catch (e) { if (loud) toast(errText(e)); }
}
function stop() {
  [...offs, ...viewOffs, ...memberOffs.values()].forEach((f) => f()); offs = []; viewOffs = []; memberOffs.clear(); clearInterval(tick);
  Object.assign(S, { user: null, profile: null, days: {}, pays: {}, admin: false, members: [], memberDays: {}, view: null, ready: false });
}
function openView(m) {
  closeView(); S.view = { ...m, days: S.memberDays[m.uid] || {}, pays: {} }; S.tab = 'records'; S.month = L.dayKey().slice(0, 7);
  viewOffs = [store.watchDays(m.uid, '0000', (d) => { if (S.view) { S.view.days = d; later(); } }), store.watchPays(m.uid, (p) => { if (S.view) { S.view.pays = p; later(); } })];
  render(); scrollTo(0, 0);
}
function closeView() { viewOffs.forEach((f) => f()); viewOffs = []; S.view = null; }
const putDay = (uid, key, sessions) => store.setDay(uid, key, sessions.length ? { date: key, sessions, updatedAt: new Date().toISOString(), edited: true } : null);

// ---------- 打卡 ----------
async function punch(btn) {
  const open = L.openDay(S.days), key = open || L.dayKey();
  if (!store.demo && !navigator.onLine) return toast(t('ePunchNet'));
  navigator.vibrate?.(20); btn.disabled = true;
  try {
    const ss = await store.punch(S.user.uid, key, open ? 'out' : 'in');
    if (open) { const m = L.minutes({ sessions: ss }); setTimeout(() => wrapUp(m), calm ? 0 : 1300); } else rays(btn);
  } catch (e) {
    console.warn(e); const c = e?.code || '';
    toast(/permission-denied/.test(c) ? t('ePunchDeny') : /unavailable|deadline|network/.test(c) ? t('ePunchNet') : errText(e));
  } finally { btn.disabled = false; }
}
function wrapUp(m) {
  const c = L.cents(m, S.profile?.rate || 0);
  openDlg(`<div class="wrapup">${skin.sticker || ''}<h1>${t('sumTitle')}</h1><div class="disc"><span>${t('sumBody')}</span><b class="num" id="cnt">0</b></div><p style="font-size:19px;font-weight:600">${c ? t('sumEarn', { m: money(c) }) : t('stDone')}</p><button class="btn" data-close style="width:100%">${t('ok')}</button></div>`, t('sumTitle'));
  const el = $('#cnt'), t0 = performance.now(), show = (v) => { el.textContent = `${Math.floor(v / 60)}:${L.pad(Math.round(v) % 60)}`; };
  if (calm) return show(m);
  rays($('.disc'));
  (function step(n) { const p = Math.min(1, (n - t0) / 900), v = m * (1 - (1 - p) ** 3); show(Math.floor(v)); if (p < 1) requestAnimationFrame(step); else show(m); })(t0);
}

// ---------- 页面 ----------
const ICON = {
  today: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>',
  records: '<rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M3.5 10h17M8 2.8v4M16 2.8v4"/>',
  pay: '<path d="M4 20V11M10 20V5M16 20v-7M21.5 20h-20"/>',
  team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.4-4 3-6 6.500-6s6.100 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.600c2 .8 3.200 2.600 3.500 5.400"/>',
  me: '<circle cx="12" cy="8" r="4"/><path d="M4.500 21c.5-4.500 3.500-7 7.500-7s7 2.500 7.500 7"/>'
};
function syncLabel() {
  if (store.demo) return ['wait', t('local')];
  if (!navigator.onLine) return ['off', t('offline')];
  return S.pending ? ['wait', t('syncing')] : ['', t('sync')];
}
const tabs = () => Object.keys(ICON).filter((k) => k !== 'team' || S.admin);
function render() {
  const y = scrollY, focus = document.activeElement?.id;
  if (!$('.app') || $('nav').childElementCount !== tabs().length) {
    root.innerHTML = `<div class="app"><div id="page"></div><nav>${tabs().map((k) => `<button data-tab="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg><span></span></button>`).join('')}</nav></div>`;
    $('nav').onclick = (e) => { const b = e.target.closest('[data-tab]'); if (!b) return; const k = b.dataset.tab; if (S.view && !['records', 'pay'].includes(k)) closeView(); S.tab = k; render(); scrollTo(0, 0); };
    $('#page').onclick = act;
  }
  document.querySelectorAll('nav button').forEach((b) => { $('span', b).textContent = t(b.dataset.tab); b.dataset.tab === S.tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
  const page = $('#page');
  // “今天”只更新变化的部分，太阳才能连续移动
  if (S.tab === 'today' && $('#today') && $('#today').dataset.lang === lang) fillToday();
  else {
    page.innerHTML = (S.view ? `<div class="back"><span>${t('viewing', { name: esc(cur().profile.name) })}</span><button class="btn sun" data-a="back">${t('back')}</button></div>` : '') + '<div>' + { today, records, pay, team, me }[S.tab]() + '</div>';
    if (S.tab === 'today') fillToday(true);
    if (S.tab === 'me') wireMe();
    wireFile();
  }
  scrollTo(0, y); if (focus) document.getElementById(focus)?.focus({ preventScroll: true });
  clearInterval(tick); tick = setInterval(() => { if (S.tab === 'today' && $('#today') && !document.hidden) live(); }, 1000);
}

const today = () => `<div id="today" data-lang="${lang}"><section class="stage" data-stage><div class="sky">${skin.scene()}<header><div><h1 id="hi"></h1><p id="st"></p></div><span class="syncdot"></span></header></div>
  <div class="ground"><div class="timer num" id="timer" role="timer"></div><div class="goalbar"><i></i></div><p id="goal"></p><button class="punch" data-a="punch"></button></div></section>
  <div class="body"><div class="warn" id="long" hidden><span></span><button class="btn" data-a="fix">${t('fix')}</button></div>
  <section><div class="head"><h2>${t('segs')}</h2><button class="link" id="editT" data-a="editToday">${t('edit')}</button></div><div id="segs"></div></section>
  <section><div class="head"><h2>${t('week')}</h2><span class="soft" id="wsum"></span></div><div class="week"></div></section></div></div>`;
const orb = (min, goal, label) => `<span class="orb ${min >= goal * 60 ? 'full' : ''}" style="--f:${min > 0 ? Math.min(1, .42 + (.58 * min) / (goal * 60)).toFixed(2) : 0}"><i></i><b>${label}</b></span>`;
const segRow = (s, key) => `<div class="seg num"><span>${L.hm(s.in)} – ${s.out ? L.hm(s.out) + (L.dayKey(new Date(s.out)) > key ? ` <small class="soft">${t('nextDay')}</small>` : '') : t('now')}</span><span class="soft">${dur(L.minutes({ sessions: [s] }))}</span></div>`;

function todayState() {
  const open = L.openDay(S.days), key = open || L.dayKey(), d = S.days[key], done = !open && (d?.sessions?.length || d?.manual);
  return { open, key, d, done, goal: S.profile?.goal || 8 };
}
function live(jump) {
  const { open, d, done, goal } = todayState(), now = Date.now();
  // 上班中按秒算，数字才会每秒跳动
  const secs = open ? Math.floor(d.sessions.reduce((s, x) => s + Math.max(0, (x.out ? Date.parse(x.out) : now) - Date.parse(x.in)), 0) / 1000) : L.minutes(d) * 60;
  const m = Math.floor(secs / 60), p = Math.min(1, m / (goal * 60));
  $('#timer').innerHTML = `${Math.floor(m / 60)}:${L.pad(m % 60)}${open ? `<small>${L.pad(secs % 60)}</small>` : ''}`;
  $('.goalbar i').style.width = p * 100 + '%';
  $('#goal').textContent = m >= goal * 60 ? t('goalOver', { h: dur(m - goal * 60) }) : t('goalLeft', { h: dur(goal * 60 - m) });
  const st = $('[data-stage]'), first = open && L.hm(L.openOf(d).in);
  st.dataset.sky = open ? 'day' : done ? 'dusk' : 'dawn'; st.classList.toggle('lit', !!open);
  $('#st').textContent = open ? (p >= 1 ? t('stGoal') : t('stWork', { t: first })) : done ? t(p >= .5 ? 'stDone' : 'stRest') : t('stIdle');
  skin.place(st, open ? 'work' : done ? 'done' : 'idle', p, jump);
}
function fillToday(jump) {
  const h = new Date().getHours(), { open, key, d, done, goal } = todayState();
  $('#hi').textContent = t(h < 11 ? 'hiAm' : h < 13 ? 'hiNoon' : h < 18 ? 'hiPm' : 'hiEve', { name: S.profile.name });
  const [c, l] = syncLabel(), dot = $('.syncdot'); dot.className = 'syncdot ' + c; dot.textContent = l;
  const b = $('.punch'); b.textContent = t(open ? 'clockOut' : done ? 'again' : 'clockIn'); b.classList.toggle('out', !!open);
  $('#segs').innerHTML = d?.sessions?.length ? d.sessions.map((s) => segRow(s, key)).join('') : `<p class="soft" style="margin-top:8px">${d?.manual ? dur(d.manual) : t('noSegs')}</p>`;
  $('#long').hidden = !(open && Date.now() - Date.parse(L.openOf(d).in) > 16 * 36e5); $('#long span').textContent = t(S.admin ? 'long' : 'longAsk'); $('#long .btn').hidden = !S.admin; $('#editT').hidden = !S.admin;
  const td = L.dayKey(), mon = L.addDays(td, -((L.toDate(td).getDay() + 6) % 7)); let sum = 0, n = 0;
  $('.week').innerHTML = Array.from({ length: 7 }, (_, i) => { const k = L.addDays(mon, i), m = L.minutes(S.days[k]); sum += m; n += m > 0; return `<div class="${k === td ? 'isnow' : ''}">${orb(m, goal, fdate(k, { weekday: 'narrow' }))}<span class="soft num">${m ? (m / 60).toFixed(1) : '–'}</span></div>`; }).join('');
  $('#wsum').textContent = t('weekSum', { h: dur(sum), d: n });
  live(jump);
}

const monthBar = () => `<div class="monthbar"><button data-a="prev" aria-label="${t('prev')}">‹</button><h2>${fmonth(S.month)}</h2><button data-a="next" aria-label="${t('next')}" ${S.month >= L.dayKey().slice(0, 7) ? 'disabled style="opacity:.4"' : ''}>›</button></div>`;
function records() {
  const v = cur(), M = L.month(v.days, S.month, v.profile.rate), first = S.month + '-01', lead = (L.toDate(first).getDay() + 6) % 7, n = L.toDate(L.addMonths(S.month, 1)).getTime(), td = L.dayKey();
  let cells = '';
  for (let i = 0; i < 7; i++) cells += `<span>${fdate(L.addDays('2024-01-01', i), { weekday: 'narrow' })}</span>`;
  for (let i = 0; i < lead; i++) cells += '<i></i>';
  for (let k = first; L.toDate(k).getTime() < n; k = L.addDays(k, 1)) cells += `<button data-a="day" data-k="${k}" class="${k === td ? 'isnow' : ''}" ${k > td || (!S.admin && !v.days[k]) ? 'disabled' : ''} aria-label="${fdate(k)} ${dur(L.minutes(v.days[k]))}">${orb(L.minutes(v.days[k]), v.profile.goal || 8, +k.slice(8))}</button>`;
  return `<div class="top"><div>${monthBar()}<p class="big num">${dur(M.min)}</p><div class="stats"><span>${t('monthDays')} <b class="num">${t('days', { n: M.count })}</b></span><span>${t('avg')} <b class="num">${dur(M.count ? Math.round(M.min / M.count) : 0)}</b></span></div></div></div>
  <div class="body"><div class="two"><section><div class="cal">${cells}</div><p class="soft" style="margin-top:10px">${t(S.admin ? 'hintCal' : 'askAdmin')}</p></section>
  <section class="list">${M.list.length ? [...M.list].reverse().map((d) => `<button data-a="day" data-k="${d.key}"><span><b>${fdate(d.key)}</b><br><span class="soft num">${(v.days[d.key].sessions || []).map((s) => `${L.hm(s.in)}–${s.out ? L.hm(s.out) : t('now')}`).join('  ')}${v.days[d.key].edited ? ` (${t('edited')})` : ''}</span></span><b class="num">${dur(d.min)}</b></button>`).join('') : `<p class="soft">${t('noRec')}</p>`}</section></div>${v.me ? '' : `<section class="set">${importBox(v)}<div><button class="btn quiet" data-a="${v.profile.hidden ? 'unhide' : 'hideUser'}">${t(v.profile.hidden ? 'unhide' : 'hideUser')}</button></div></section>`}</div>`;
}
function payInfo(v) {
  const M = L.month(v.days, S.month, v.profile.rate), paid = Math.round((v.pays[S.month]?.paid || 0) * 100);
  return { M, paid, can: S.admin };
}
function pay() {
  const v = cur(), { M, paid, can } = payInfo(v), left = M.cents - paid, max = Math.max(1, ...M.list.map((d) => d.min));
  return `<div class="top" style="--topc:var(--c-pay)"><div>${monthBar()}<p style="margin-top:14px;font-weight:600">${t('earned')}</p><p class="big num" style="margin-top:0">${money(M.cents)}</p>
  <div class="stats" style="align-items:center"><span>${t('rate')} <b class="num">${money(v.profile.rate * 100)}</b> ${t('perHour')}</span>${can ? `<button class="btn" data-a="rate">${t('setRate')}</button>` : `<span>${t('rateByBoss')}</span>`}</div></div></div>
  <div class="body"><div class="two"><section>${!v.profile.rate && can ? `<p class="warn" style="margin-bottom:20px">${t('rateNone')}</p>` : ''}<div class="head"><h2>${t('paid')} <span class="num">${money(paid)}</span></h2><b class="num">${M.cents && left === 0 ? t('full') : `${t(left < 0 ? 'overpaid' : 'unpaid')} ${money(Math.abs(left))}`}</b></div>
  <div class="meter"><i style="width:${M.cents ? Math.min(100, (paid / M.cents) * 100) : 0}%"></i></div>${can ? `<button class="btn sun" data-a="paid">${t('markPaid')}</button>` : `<p class="soft">${t('paidByBoss')}</p>`}</section>
  <section><h2>${t('byDay')}</h2><div class="bars num">${M.list.length ? [...M.list].reverse().map((d) => `<div><span>${+d.key.slice(5, 7)}/${+d.key.slice(8)}</span><span><i style="width:${Math.max(4, (d.min / max) * 100)}%"></i></span><span>${v.profile.rate ? money(L.cents(d.min, v.profile.rate)) : dur(d.min)}</span></div>`).join('') : `<p class="soft">${t('noRec')}</p>`}</div></section></div></div>`;
}
function team() {
  const m = L.dayKey().slice(0, 7), list = S.members.filter((x) => S.showHidden || !x.hidden), hid = S.members.filter((x) => x.hidden).length;
  return `<div class="top" style="--topc:var(--c-team)"><div><h1>${t('teamLead')}</h1></div></div><div class="body"><section>
    ${list.length ? list.map((x) => { const d = S.memberDays[x.uid] || {}, on = L.openDay(d); return `<button class="member" data-a="member" data-k="${esc(x.uid)}" ${x.hidden ? 'style="opacity:.6"' : ''}><span class="face ${on ? 'on' : ''}">${esc([...x.name][0] || '?')}</span><span style="flex:1"><b>${esc(x.name)}</b><br><span class="soft">${on ? `${t('working')} ${L.hm(L.openOf(d[on]).in)}` : t('notWorking')}</span></span><span class="num" style="font-weight:600">${t('thisMonth', { h: dur(L.month(d, m, 0).min) })}</span></button>`; }).join('') : `<p class="soft">${t('noMembers')}</p>`}
    ${hid && !S.showHidden ? `<button class="link" data-a="showHidden">${t('showHidden', { n: hid })}</button>` : ''}</section>
    <section><p class="soft">${t('inviteLink')}</p><button class="btn sun" style="margin-top:12px" data-a="copy">${t('copyLink')}</button></section></div>`;
}
const readOld = () => { try { const r = JSON.parse(localStorage.getItem('work-clock-records-v1')), pm = JSON.parse(localStorage.getItem('work-clock-paid-months-v1') || 'null'); return Array.isArray(r) ? { app: 'work-clock', records: r, paidMonthStates: pm } : null; } catch { return null; } };
const oldLocal = () => { const r = readOld(); return r && L.convertOld(r); };
// 导入只给管理员用，导入到正在查看的人
function importBox(v) {
  const old = oldLocal(), n = old ? Object.keys(old.days).filter((k) => !v.days[k]).length : 0, name = esc(v.profile.name);
  if (!S.admin) return n ? `<div class="warn"><span>${t('oldAsk', { n })}</span><button class="btn" data-a="oldSave">${t('oldSave')}</button></div>` : '';
  return `${n ? `<div class="warn"><span>${t('importLocalHint', { n })}</span><button class="btn" data-a="importLocal">${t('importLocal', { name })}</button></div>` : ''}<div><button class="btn quiet" data-a="import">${t('importOld')}</button><input type="file" id="file" accept=".json,application/json" hidden><p class="soft" style="margin-top:6px">${t('importHint', { name })}</p></div>`;
}
function me() {
  const p = S.profile, [c, l] = syncLabel();
  return `<div class="top" style="--topc:var(--c-me)"><div><h1>${esc(p.name)}</h1><p>${esc(p.email)}${S.admin ? ` <b class="badge">${t('admin')}</b>` : ''}</p><span class="syncdot ${c}">${l}</span></div></div>
  <div class="body">${S.user.verified ? '' : `<div class="warn" style="flex-wrap:wrap"><span class="grow">${t('verifyLead')}</span><span class="row" style="flex-wrap:wrap"><button class="btn" data-a="verify">${t('verifySend')}</button><button class="btn quiet" data-a="verified">${t('verifyDone')}</button></span></div>`}
  <div class="two"><section class="set"><h2>${t('account')}</h2>
    <form id="fMe" class="set"><div><label for="mName">${t('name')}</label><input id="mName" maxlength="40" value="${esc(p.name)}"></div>
    <div><label for="mGoal">${t('goal')} (${t('hours')})</label><input id="mGoal" type="number" inputmode="decimal" min="1" max="24" step="0.5" value="${p.goal}"></div><button class="btn" style="justify-self:start">${t('save')}</button></form>
    ${skin.only ? '' : `<div><label>${t('language')}</label><div class="pick" style="margin-top:6px"><button class="btn quiet" data-a="zh" aria-pressed="${lang === 'zh'}">中文</button><button class="btn quiet" data-a="en" aria-pressed="${lang === 'en'}">English</button></div></div>`}</section>
  <section class="set"><h2>${t('data')}</h2>${importBox(mine())}
    <div class="row" style="flex-wrap:wrap"><button class="btn quiet" data-a="json">${t('exportJson')}</button><button class="btn quiet" data-a="csv">${t('exportCsv')}</button></div>
    <button class="btn bad" style="justify-self:start;margin-top:10px" data-a="logout">${t('logout')}</button>${store.demo ? `<p class="demo">${t('demo')}</p>` : ''}</section></div></div>`;
}
function wireMe() {
  $('#fMe').onsubmit = (e) => { e.preventDefault(); const name = $('#mName').value.trim(), goal = Number($('#mGoal').value); if (!name) return toast(t('eName')); if (!(goal > 0 && goal <= 24)) return $('#mGoal').focus(); store.setProfile(S.user.uid, { name, goal }); toast(t('saved')); };
}
function wireFile() {
  if (!$('#file')) return;
  $('#file').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; let r = null; try { r = JSON.parse(await f.text()); } catch { /* 下面提示 */ } doImport(r?.app === 'xiangyang' ? r : r && L.convertOld(r)); };
}
function doImport(o) {
  if (!o || typeof o.days !== 'object') return toast(t('importBad'));
  const v = cur(), uid = v.uid; let n = 0, s = 0; const all = { ...v.days };
  for (const [k, d] of Object.entries(o.days)) if (v.days[k] || !/^\d{4}-\d{2}-\d{2}$/.test(k) || !Array.isArray(d?.sessions)) s++; else { store.setDay(uid, k, d); all[k] = d; n++; }
  // 旧版时薪固定 $17；没设过时薪就沿用，“已结清”的月份才能换算成金额
  let rate = v.profile.rate; if (!rate && n && o.app !== 'xiangyang') { rate = 17; store.setProfile(uid, { rate }); }
  for (const [m, x] of Object.entries(o.pays || {})) if (!v.pays[m]) { const paid = x === 'full' ? L.month(all, m, rate).cents / 100 : Number(x?.paid ?? x); if (paid >= 0) store.setPay(uid, m, { paid, updatedAt: new Date().toISOString() }); }
  toast(t('imported', { n, s }));
}
function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

// ---------- 弹窗表单 ----------
function editDay(key) {
  const v = cur(), d = v.days[key], title = t('editDay', { d: fdate(key) });
  if (!S.admin) return openDlg(`<div class="stack"><h2>${title}</h2><div>${(d?.sessions || []).map((s) => segRow(s, key)).join('') || dur(L.minutes(d))}</div><p class="soft">${t('askAdmin')}</p><div class="ends"><button class="btn" data-close>${t('ok')}</button></div></div>`, title);
  let rows = (d?.sessions || []).map((s) => ({ in: L.hm(s.in), out: s.out ? L.hm(s.out) : '', open: !s.out, keepIn: s.in }));
  if (!rows.length) rows = [{ in: '09:00', out: '' }];
  const read = () => dlg.querySelectorAll('.segedit').forEach((el, i) => { rows[i].in = $('[data-f=in]', el).value; rows[i].out = $('[data-f=out]', el).value; });
  const draw = (err) => {
    openDlg(`<form class="stack" id="fDay"><h2>${title}</h2>${rows.map((r, i) => `<div class="segedit"><label>${t('start')}<input type="time" data-f="in" value="${r.in}"></label><label>${t('end')}<input type="time" data-f="out" value="${r.out}"></label><button type="button" class="btn bad" data-del="${i}" style="padding:12px 14px;min-height:50px">${t('del')}</button></div>`).join('')}
    <button type="button" class="btn quiet" id="add">${t('addSeg')}</button><p class="err" role="alert">${err ? t(err) : ''}</p><div class="ends"><button type="button" class="btn quiet" data-close>${t('cancel')}</button><button class="btn sun">${t('save')}</button></div></form>`, title);
    $('#add').onclick = () => { read(); rows.push({ in: '', out: '' }); draw(); };
    dlg.querySelectorAll('[data-del]').forEach((b) => { b.onclick = () => { read(); rows.splice(+b.dataset.del, 1); draw(); }; });
    $('#fDay').onsubmit = (e) => { e.preventDefault(); read(); const r = L.buildSessions(key, rows); if (r.error) return draw(r.error); putDay(v.uid, key, r.sessions); dlg.close(); toast(t('saved')); };
  };
  draw();
}
function form(title, label, attrs, extra, ok, fn) {
  openDlg(`<form class="stack" id="fOne"><h2>${title}</h2><div><label for="one">${label}</label><input id="one" ${attrs}></div>${extra}<p class="err" id="oneErr" role="alert"></p><div class="ends"><button type="button" class="btn quiet" data-close>${t('cancel')}</button><button class="btn sun" id="oneGo">${ok}</button></div></form>`, title);
  $('#fOne').onsubmit = async (e) => { e.preventDefault(); const b = $('#oneGo'); b.disabled = true; let msg; try { msg = await fn($('#one').value.trim()); } catch (x) { msg = errText(x); } if (msg) { $('#oneErr').textContent = msg; b.disabled = false; } else dlg.close(); };
}
function act(e) {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  const uid = S.user.uid, v = cur(), k = b.dataset.k;
  ({
    punch: () => punch(b), fix: () => editDay(L.openDay(S.days)), editToday: () => editDay(todayState().key), day: () => editDay(k),
    prev: () => { S.month = L.addMonths(S.month, -1); render(); }, next: () => { S.month = L.addMonths(S.month, 1); render(); },
    back: () => { closeView(); S.tab = 'team'; render(); }, member: () => openView(S.members.find((m) => m.uid === k)),
    rate: () => form(t('setRate'), `${t('rate')} ($ ${t('perHour')})`, `type="number" inputmode="decimal" min="0" max="10000" step="0.01" required value="${v.profile.rate || ''}"`, '', t('save'), (x) => { store.setProfile(v.uid, { rate: Math.round(+x * 100) / 100 }); toast(t('saved')); }),
    paid: () => { const { M, paid } = payInfo(v), m = S.month; form(t('paidQ', { m: fmonth(m) }), `${t('paid')} ($)`, `type="number" inputmode="decimal" min="0" step="0.01" required value="${paid ? paid / 100 : ''}"`, `<button type="button" class="btn quiet" id="all">${t('fillAll')} ${money(M.cents)}</button>`, t('save'), (x) => { store.setPay(v.uid, m, { paid: Math.round(+x * 100) / 100, updatedAt: new Date().toISOString() }); toast(t('saved')); }); $('#all').onclick = () => { $('#one').value = M.cents / 100; }; },
    copy: async () => { const u = location.origin + location.pathname; try { await navigator.clipboard.writeText(u); toast(t('copied')); } catch { toast(u); } },
    showHidden: () => { S.showHidden = true; render(); }, unhide: () => store.setProfile(v.uid, { hidden: false }),
    hideUser: () => ask(t('hideQ', { name: v.profile.name }), t('hide'), () => { store.setProfile(v.uid, { hidden: true }); closeView(); S.showHidden = false; S.tab = 'team'; render(); }),
    verify: async () => { try { await store.sendVerify(); toast(t('verifySent', { email: S.user.email })); } catch (x) { toast(errText(x)); } }, verified: () => checkVerified(true),
    oldSave: () => download(`work-clock-old-${L.dayKey()}.json`, JSON.stringify(readOld(), null, 2), 'application/json'),
    zh: () => switchLang('zh'), en: () => switchLang('en'),
    import: () => $('#file').click(), importLocal: () => doImport(oldLocal()),
    json: () => download(`${skin.id}-${L.dayKey()}.json`, JSON.stringify({ app: 'xiangyang', version: 1, savedAt: new Date().toISOString(), profile: S.profile, days: S.days, pays: S.pays }, null, 2), 'application/json'),
    csv: () => download(`${skin.id}-${L.dayKey()}.csv`, '\ufeff' + [t('csv'), ...Object.keys(S.days).sort().flatMap((d) => { const x = S.days[d], r = S.profile.rate, line = (a, z, m) => [d, a, z, (m / 60).toFixed(2), (L.cents(m, r) / 100).toFixed(2)].join(','); return Number.isFinite(x.manual) ? [line('', '', x.manual)] : x.sessions.map((s) => line(L.hm(s.in), s.out ? L.hm(s.out) : '', s.out ? L.minutes({ sessions: [s] }) : 0)); })].join('\n'), 'text/csv'),
    logout: () => { if (store.pending()) return toast(t('logoutWait')); store.logout(); }
  })[b.dataset.a]?.();
}

// ---------- 启动 ----------
(async () => {
  document.documentElement.lang = loc(); document.title = t('app'); root.innerHTML = '<div class="boot"></div>';
  const opt = { onError, onSync: (n) => { if (S.pending !== n) { S.pending = n; later(); } } };
  if (config.mode === 'demo') store = (await import('./demo.js')).createDemo(opt);
  else store = (await import('./cloud.js')).createCloud(config.firebase, opt);
  store.onUser((u) => { if (u) start(u); else { stop(); renderAuth(); } });
  for (const ev of ['online', 'offline']) addEventListener(ev, later);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { later(); checkVerified(); checkAdmin(); } });
  if (config.mode !== 'demo' && 'serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js').catch(() => {});
})();
