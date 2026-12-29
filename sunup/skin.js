// 向阳：一天的工作是一次日出到日落
const HILLS = '<svg class="hills" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path fill="#0c9159" d="M0 52C70 8 130 14 200 44S340 70 400 22V100H0Z"/><path fill="#0a7a4c" d="M0 78C80 44 150 92 230 70S350 46 400 72V100H0Z"/></svg>';
const set = (el, x, y, s) => { el.style.setProperty('--x', x + '%'); el.style.setProperty('--y', y + '%'); el.style.setProperty('--s', s + 'px'); };
export const skin = {
  id: 'sunup',
  colors: ['#ffcf1f', '#ff9a6b', '#fff', '#4cc3ff', '#ff5d8f'],
  text: { zh: {}, en: {} },
  scene: () => `<i class="stars"></i><b class="cloud" style="left:8%;top:44%"></b><b class="cloud" style="right:4%;top:30%"></b><div class="sunny"></div>${HILLS}`,
  auth: (root, f) => set(root.querySelector('.sunny'), 68, 26 + 28 * f, 128),
  // h 是今天的工时。没有固定目标：太阳越走越慢，不会到头
  place(root, state, h, jump) {
    const p = 1 - Math.exp(-h / 5);
    const el = root.querySelector('.sunny'); if (jump) el.style.transition = 'none';
    const at = state === 'work' ? .14 + .66 * p : state === 'done' ? .96 : .5, up = state === 'work' ? 1 : state === 'done' ? 0 : .1;
    set(el, 12 + 76 * at, 20 + up * 34 * Math.sin(Math.PI * at), state === 'work' ? 104 : 132);
    if (jump) { el.offsetWidth; el.style.transition = ''; }
  }
};
