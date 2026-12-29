// 桃桃：上班是桃桃从被窝醒来，沿着花园走回家。角色和图案均为原创
const O = 'stroke="#5c1f3f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
export const MOMO = `<svg class="momo" viewBox="0 0 200 230" aria-hidden="true">
<g class="feet"><path class="f1" ${O} fill="#ffd45e" d="M58 186h24v18c0 8-6 12-14 12H50c-9 0-9-12 0-14 6-1 8-4 8-16Z"/><path class="f2" ${O} fill="#ffd45e" d="M142 186h-24v18c0 8 6 12 14 12h18c9 0 9-12 0-14-6-1-8-4-8-16Z"/></g>
<path class="arm a1" ${O} fill="#ffc4ad" d="M22 128c-14 2-20 14-14 22s18 2 22-8"/><path class="arm a2" ${O} fill="#ffc4ad" d="M178 128c14 2 20 14 14 22s-18 2-22-8"/>
<path ${O} fill="#ffc4ad" d="M104 44C66 18 16 54 18 116c2 50 40 78 82 78s80-28 82-78C184 54 142 20 104 44Z"/>
<path fill="#ff9fa0" d="M176 92c8 58-26 98-76 99 44-10 70-44 76-99Z"/>
<path ${O} fill="none" d="M104 44c-7 14-8 26-4 38"/>
<path ${O} fill="#93dcab" d="M102 44C88 14 58 8 38 20c10 24 38 34 64 24Z"/><path ${O} fill="#b9ecc4" d="M106 44c4-24 24-36 46-32 0 22-20 36-46 32Z"/>
<g class="open" fill="#5c1f3f"><ellipse cx="66" cy="122" rx="9" ry="12"/><ellipse cx="134" cy="122" rx="9" ry="12"/><circle cx="69" cy="117" r="3.500" fill="#fff"/><circle cx="137" cy="117" r="3.500" fill="#fff"/></g>
<g class="shut" ${O} fill="none"><path d="M55 122q11 9 22 0M123 122q11 9 22 0"/></g><g class="glad" ${O} fill="none"><path d="M54 126q12-16 24 0M122 126q12-16 24 0"/></g>
<ellipse cx="46" cy="143" rx="13" ry="8" fill="#ff7f97"/><ellipse cx="154" cy="143" rx="13" ry="8" fill="#ff7f97"/>
<path class="smile" ${O} fill="#e23d6e" d="M88 140h24c0 20-24 20-24 0Z"/><path class="calmm" ${O} fill="none" d="M92 143q8 7 16 0"/>
<g class="cap"><path ${O} fill="#b7a4f2" d="M44 66C60 26 120 14 176 74c10 12-6 22-14 12-24-26-70-34-118-20Z"/><circle ${O} cx="172" cy="92" r="11" fill="#fff"/></g></svg>`;
const HOUSE = `<svg class="house" viewBox="0 0 160 170" aria-hidden="true"><path ${O} fill="#fff6d8" d="M26 78h108v86H26Z"/><path ${O} fill="#ff7fa3" d="M80 10 8 82h144Z"/><path ${O} fill="#e23d6e" d="M62 164v-38a18 18 0 0 1 36 0v38Z"/><path fill="#fff" d="M80 66c-14-10-20-16-20-24 0-10 14-13 20-3 6-10 20-7 20 3 0 8-6 14-20 24Z"/><path class="win" ${O} fill="#ffd45e" d="M110 98h14v16h-14ZM36 98h14v16H36Z"/></svg>`;
const flower = (i) => `<svg class="fl" style="left:${15 + i * 9}%" viewBox="0 0 60 90" aria-hidden="true"><path fill="none" stroke="#3f9e68" stroke-width="6" stroke-linecap="round" d="M30 88V50"/><circle class="bud" cx="30" cy="46" r="10" fill="#93dcab" stroke="#5c1f3f" stroke-width="4"/><g class="bl"><g fill="${['#ff8fb0', '#fff', '#ffd45e', '#c3b2f7'][i % 4]}" stroke="#5c1f3f" stroke-width="4"><circle cx="30" cy="14" r="10"/><circle cx="46" cy="26" r="10"/><circle cx="40" cy="44" r="10"/><circle cx="20" cy="44" r="10"/><circle cx="14" cy="26" r="10"/></g><circle cx="30" cy="30" r="9" fill="#ffb03a" stroke="#5c1f3f" stroke-width="4"/></g></svg>`;
const mood = (root, m) => { root.querySelector('.sky').dataset.mood = m; };
export const skin = {
  id: 'momo',
  only: 'zh',
  colors: ['#ff7fa3', '#ffd45e', '#93dcab', '#c3b2f7', '#fff'],
  text: {
    zh: { app: '桃桃打卡', authLead: '桃桃在等你回来呀', authSub: '打打卡、种种花，工资也算得清清楚楚', stIdle: '桃桃还在睡，叫醒她吧', stWork: '{t} 出门，正在回家的路上', stGoal: '花都开啦，今天超棒', stDone: '到家啦，好好休息', stRest: '先歇一会儿，待会儿接着走',
      noSegs: '还没有打卡。按下“上班”，桃桃就起床出发。', sumTitle: '到家啦！', goalLeft: '再走 {h} 就到目标', goalOver: '比目标多走了 {h}', teamLead: '大家的小花园' },
    en: {}
  },
  sticker: `<div class="sticker" data-mood="glad">${MOMO}</div>`,
  scene: () => `<i class="dots"></i><i class="moon"></i><b class="cloud" style="left:7%;top:42%"></b><b class="cloud" style="right:9%;top:27%"></b>${HOUSE}<i class="lawn"></i>${Array.from({ length: 8 }, (_, i) => flower(i)).join('')}<div class="sunny">${MOMO}<i class="zz">z</i><i class="zz">z</i><i class="zz">z</i></div>`,
  auth(root, f) {
    mood(root, f === 0 ? 'sleep' : f < 1 ? 'awake' : 'glad');
    const el = root.querySelector('.sunny'); el.style.setProperty('--x', '50%'); el.style.setProperty('--s', '138px');
    root.querySelectorAll('.fl').forEach((x, i) => x.classList.toggle('on', i < f * 8));
  },
  place(root, state, p, jump) {
    const el = root.querySelector('.sunny'); if (jump) el.style.transition = 'none';
    mood(root, state === 'work' ? (p >= 1 ? 'glad' : 'walk') : state === 'done' ? 'home' : 'sleep');
    el.style.setProperty('--x', (state === 'work' ? 14 + 58 * p : state === 'done' ? 62 : 50) + '%');
    el.style.setProperty('--s', state === 'work' ? '104px' : '126px');
    root.querySelectorAll('.fl').forEach((x, i) => x.classList.toggle('on', state !== 'idle' && p * 8 >= i + 1 - 1e-9));
    if (jump) { el.offsetWidth; el.style.transition = ''; }
  }
};
