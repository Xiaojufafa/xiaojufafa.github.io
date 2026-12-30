// 文文打卡：六位猫猫狗狗轮流陪文文，散步回家。角色和图案均为原创
import { extend } from './i18n.js';
import { PETS, full, faceOf } from './pets.js';
const O = 'stroke="#4a2038" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
const svg = (c, box, body) => `<svg class="${c}" viewBox="0 0 ${box}" aria-hidden="true">${body}</svg>`;
const HOUSE = svg('house', '160 170', `<path ${O} fill="#fff6d8" d="M26 78h108v86H26Z"/><path ${O} fill="#ff7fa3" d="M80 10 8 82h144Z"/><path ${O} fill="#e23d6e" d="M62 164v-38a18 18 0 0 1 36 0v38Z"/><path fill="#fff" d="M80 72C66 70 58 56 62 50c4-5 9-2 10 1 1-6 15-6 16 0 1-3 6-6 10-1 4 6-4 20-18 22Z"/><path ${O} fill="#ffd45e" d="M110 98h14v16h-14ZM36 98h14v16H36Z"/>`);
const flower = (i) => `<svg class="fl" style="left:${15 + i * 9}%" viewBox="0 0 60 90" aria-hidden="true"><path fill="none" stroke="#3f9e68" stroke-width="6" stroke-linecap="round" d="M30 88V50"/><circle class="bud" cx="30" cy="46" r="10" fill="#93dcab" stroke="#4a2038" stroke-width="4"/><g class="bl"><g fill="${['#ff8fb0', '#fff', '#ffd45e', '#c3b2f7'][i % 4]}" stroke="#4a2038" stroke-width="4"><circle cx="30" cy="14" r="10"/><circle cx="46" cy="26" r="10"/><circle cx="40" cy="44" r="10"/><circle cx="20" cy="44" r="10"/><circle cx="14" cy="26" r="10"/></g><circle cx="30" cy="30" r="9" fill="#ffb03a" stroke="#4a2038" stroke-width="4"/></g></svg>`;
const KEY = 'ww-pet';
const dayNo = (key) => { const [y, m, d] = key.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const ofDay = (key) => PETS[dayNo(key) % PETS.length];
const now = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
let fixed = ''; try { fixed = localStorage.getItem(KEY) || ''; } catch { /* 每天轮换 */ }
let pet;
const words = (n) => ({ zh: { app: '文文打卡', authLead: '大家在等文文回来呀', authSub: '打打卡、散散步，工资也算得清清楚楚', stIdle: `${n}还在睡，叫醒它吧`, stWork: `{t} 出门，${n}陪你散步回家`, stDone: `${n}陪你到家啦，好好休息`, noSegs: `还没有打卡。按下“上班”，${n}就起床出发。`, sumTitle: '到家啦！', teamLead: '大家的小花园' }, en: {} });
function wear() {
  pet = PETS.find((p) => p.id === fixed) || ofDay(now());
  const r = document.documentElement; r.dataset.pet = pet.id;
  for (const [k, v] of Object.entries(pet.colors)) r.style.setProperty('--' + k, v);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', pet.colors.dawn);
  extend(words(pet.name));
}
wear();
const mood = (root, m) => { root.querySelector('.sky').dataset.mood = m; };
const SLEEPY = ['呼噜呼噜…', '再睡五分钟嘛'], HOME = ['今天辛苦啦', '明天见呀'], CARE = ['记得喝口水', '你今天超棒的'];
let last = '';
document.addEventListener('click', (e) => {
  const pick = e.target.closest?.('[data-pet-pick]');
  if (pick) { fixed = pick.dataset.petPick; try { fixed ? localStorage.setItem(KEY, fixed) : localStorage.removeItem(KEY); } catch { /* 只在这次生效 */ } wear(); dispatchEvent(new Event('skinchange')); return; }
  const el = e.target.closest?.('.sunny'); if (!el) return;
  const m = el.closest('.sky').dataset.mood, list = (m === 'sleep' ? SLEEPY : m === 'home' ? HOME : [...pet.say, ...CARE]).filter((x) => x !== last), say = el.querySelector('.say');
  last = say.textContent = list[Math.floor(Math.random() * list.length)];
  el.classList.remove('poke'); el.offsetWidth; el.classList.add('poke');
  clearTimeout(el.t); el.t = setTimeout(() => el.classList.remove('poke'), 2200);
});
const others = () => { const i = PETS.indexOf(pet); return [1, 2, 3, 4].map((n) => PETS[(i + n) % PETS.length]); };
export const skin = {
  id: 'momo',
  only: 'zh',
  colors: ['#ff7fa3', '#ffd45e', '#93dcab', '#c3b2f7', '#fff'],
  get text() { return words(pet.name); },
  get sticker() { return `<div class="sticker" data-mood="glad">${full(pet)}</div>`; },
  // 上过班的日子，贴一张当天值班小伙伴的贴纸
  stamp: (key) => faceOf(ofDay(key)),
  settings: () => `<section class="set"><h2>今天谁陪你</h2><div class="picks"><button data-pet-pick="" aria-pressed="${!fixed}"><span class="mix">${PETS.slice(0, 4).map((p) => faceOf(p)).join('')}</span><b>每天轮换</b></button>${PETS.map((p) => `<button data-pet-pick="${p.id}" aria-pressed="${fixed === p.id}" style="--c:${p.colors.hill}">${faceOf(p)}<b>${p.name}</b><small>${p.kind}</small></button>`).join('')}</div></section>`,
  scene: () => `<i class="dots"></i><i class="moon"></i><b class="cloud" style="left:7%;top:42%"></b><b class="cloud" style="right:9%;top:27%"></b>${HOUSE}<i class="lawn"></i>${Array.from({ length: 8 }, (_, i) => flower(i)).join('')}<div class="pals">${others().map((p) => `<span class="pal">${full(p, 'mini')}</span>`).join('')}</div><div class="sunny">${full(pet)}<i class="zz">z</i><i class="zz">z</i><i class="zz">z</i><span class="say"></span></div>`,
  auth(root, f) {
    mood(root, f === 0 ? 'sleep' : f < 1 ? 'awake' : 'glad');
    const el = root.querySelector('.sunny'); el.style.setProperty('--x', '50%'); el.style.setProperty('--s', '138px');
    root.querySelectorAll('.pal').forEach((x) => x.classList.add('on'));
    root.querySelectorAll('.fl').forEach((x, i) => x.classList.toggle('on', i < f * 8));
  },
  // h 是今天的工时：每满一小时开一朵花；第 2、4、6 小时各来一位小伙伴
  place(root, state, h, jump) {
    const p = 1 - Math.exp(-h / 5), el = root.querySelector('.sunny'); if (jump) el.style.transition = 'none';
    mood(root, state === 'work' ? 'walk' : state === 'done' ? 'home' : 'sleep');
    el.style.setProperty('--x', (state === 'work' ? 20 + 44 * p : state === 'done' ? 58 : 46) + '%');
    el.style.setProperty('--s', state === 'work' ? '122px' : '136px');
    root.querySelectorAll('.fl').forEach((x, i) => x.classList.toggle('on', state !== 'idle' && h >= i + 1));
    root.querySelectorAll('.pal').forEach((x, i) => x.classList.toggle('on', i < 3 && state !== 'idle' && h >= (i + 1) * 2));
    if (jump) { el.offsetWidth; el.style.transition = ''; }
  }
};
