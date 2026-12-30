// 六位原创小伙伴：侧身走路的猫猫狗狗。每位有自己的毛色、配饰、台词和主题色
const S = 'stroke="#4a2038" stroke-linecap="round" stroke-linejoin="round" stroke-width="';
const O = S + '6"', T = S + '4.500"';
const pal = (hill, sun, hill2, pop, line, mist, paper, dawn) => ({ hill, sun, hill2, deep: hill2, pop, line, mist, paper, halo: line, dawn, 'c-rec': sun });

export const PETS = [
  { id: 'dachs', name: '腊肠', kind: '腊肠狗', coat: '#a8623c', dark: '#84482a', light: '#f3c793', long: 74, leg: 20, gear: '#ffd45e', say: ['汪！我这么长，抱得下吗', '短腿也能走很远', '肚子快贴到地啦'], colors: pal('#ffb3c9', '#ff9dba', '#f07a9d', '#d92f63', '#ffd0de', '#ffe6ee', '#fff1f5', '#ffdbe6') },
  { id: 'snow', name: '雪球', kind: '白猫', cat: true, coat: '#ffffff', dark: '#e4e0ee', light: '#ffffff', leg: 30, gear: '#3fae7c', say: ['喵～允许你摸一下', '一只眼睛看海，一只看太阳', '本喵陪你上班'], colors: pal('#d0c2fa', '#c6b5fa', '#9f86ea', '#7048cc', '#e0d6fd', '#efe9ff', '#f8f5ff', '#e6defd') },
  { id: 'lab', name: '麦穗', kind: '拉布拉多', coat: '#f2cd8a', dark: '#d9ab62', light: '#fff0d2', leg: 36, gear: '#4b8fe0', say: ['汪汪！今天也好开心', '球球在哪里？', '我帮你叼包包'], colors: pal('#b4e2ae', '#a5dc9f', '#6dbd72', '#2a7f45', '#cdeccb', '#e6f6e4', '#f3fbf2', '#dcf3d9') },
  { id: 'tabby', name: '橘子', kind: '小猫', cat: true, coat: '#ffab5e', dark: '#e07d2c', light: '#fff0dc', leg: 30, gear: '#4b8fe0', say: ['喵！有小鱼干吗', '我只胖了一点点', '踩踩你的键盘'], colors: pal('#ffd08f', '#ffc070', '#f0a03e', '#b9500c', '#ffe2b8', '#fff0d9', '#fff8ec', '#ffe7c4') },
  { id: 'poodle', name: '卷卷', kind: '贵宾犬', coat: '#c58a63', dark: '#a56c47', light: '#e9bf9d', leg: 36, gear: '#ff7f97', say: ['汪～看我新烫的头发', '转个圈给你看', '优雅，永不下班'], colors: pal('#ffbfae', '#ffac97', '#f2836a', '#c93f2e', '#ffd8cd', '#ffeae4', '#fff5f2', '#ffe0d7') },
  { id: 'corgi', name: '饼干', kind: '小狗', coat: '#e9964f', dark: '#c9752f', light: '#ffffff', leg: 20, gear: '#e8505b', say: ['汪！扭扭屁股给你加油', '我跑得可快了', '分你一半饼干'], colors: pal('#a8d6fb', '#93cbfa', '#5fa9e8', '#1d66b5', '#c5e3fb', '#e2f1fe', '#f1f8ff', '#d5eafd') }
];

const puff = (x, y, r, c, n = 8) => { let d = ''; for (let i = 0; i <= n; i++) { const a = (i / n) * 2 * Math.PI, px = (x + r * Math.cos(a)).toFixed(1), py = (y + r * Math.sin(a)).toFixed(1); d += i ? `A${(r * .5).toFixed(1)} ${(r * .5).toFixed(1)} 0 0 1 ${px} ${py}` : `M${px} ${py}`; } return `<path ${O} fill="${c}" d="${d}Z"/>`; };
const ears = {
  snow: (p) => `<path ${O} fill="${p.coat}" d="M124 60 118 14 154 34ZM216 60 222 14 186 34Z"/><path fill="#ffb7c8" d="m128 48-3-22 17 11ZM212 48l3-22-17 11Z"/>`,
  tabby: (p) => `<path ${O} fill="${p.coat}" d="M124 58 122 12 156 32ZM216 58 218 12 184 32Z"/><path fill="#ffd2b0" d="m130 46-1-20 15 10ZM210 46l1-20-15 10Z"/>`,
  corgi: (p) => `<path ${O} fill="${p.coat}" d="M130 56C114 30 116 6 124 4c12 0 28 18 32 34ZM210 56c16-26 14-50 6-52-12 0-28 18-32 34Z"/><path fill="#ffc9b0" d="M133 42c-7-12-8-24-5-27 6 1 13 11 16 20ZM207 42c7-12 8-24 5-27-6 1-13 11-16 20Z"/>`
};
const flop = {
  dachs: (p) => `<path ${O} fill="${p.dark}" d="M136 42c-22-2-34 24-30 58 2 18 22 18 28 2 5-16 6-30 12-44ZM204 42c22-2 34 24 30 58-2 18-22 18-28 2-5-16-6-30-12-44Z"/>`,
  lab: (p) => `<path ${O} fill="${p.dark}" d="M140 38c-18-6-34 6-34 24 0 16 10 28 20 24 8-4 10-24 20-34ZM200 38c18-6 34 6 34 24 0 16-10 28-20 24-8-4-10-24-20-34Z"/>`,
  poodle: (p) => puff(118, 86, 19, p.dark) + puff(222, 86, 19, p.dark)
};
function head(p) {
  const shape = p.id === 'snow' ? 'M170 28c26 0 46 12 50 32l12 10-9 7 10 12-13 4c-8 20-26 29-50 29s-42-9-50-29l-13-4 10-12-9-7 12-10c4-20 24-32 50-32Z' : p.cat ? 'M170 30c32 0 52 18 52 44 0 28-20 46-52 46s-52-18-52-46c0-26 20-44 52-44Z' : 'M170 26c30 0 48 20 48 46 0 30-16 50-48 50s-48-20-48-50c0-26 18-46 48-46Z';
  const mark = p.id === 'tabby' ? `<path ${S}7" fill="none" style="stroke:${p.dark}" d="M170 36v14M154 38l3 11M186 38l-3 11M124 76h12M216 76h-12"/>` : p.id === 'corgi' ? '<path fill="#fff" d="M163 29h14c0 24 4 36 14 46h-42c10-10 14-22 14-46Z"/>' : p.id === 'dachs' ? `<g fill="${p.light}"><ellipse cx="150" cy="56" rx="7" ry="5"/><ellipse cx="190" cy="56" rx="7" ry="5"/></g>` : '';
  const muzzle = p.id === 'snow' ? '' : `<ellipse cx="170" cy="100" rx="${p.cat ? 24 : 28}" ry="${p.cat ? 15 : 19}" fill="${p.light}"/>`;
  const iris = p.id === 'snow' ? ['#52b6e8', '#f2a72e'] : ['#4a2038', '#4a2038'];
  const eye = (x, c) => `<ellipse cx="${x}" cy="76" rx="8" ry="10" fill="${c}"/>${c === '#4a2038' ? '' : `<ellipse cx="${x}" cy="76" rx="4" ry="8" fill="#4a2038"/>`}<circle cx="${x + 3}" cy="72" r="3" fill="#fff"/>`;
  const nose = p.cat ? '<path fill="#f0758f" d="M163 91h14l-7 8Z"/>' : '<path fill="#4a2038" d="M158 90c0-8 24-8 24 0 0 7-7 11-12 11s-12-4-12-11Z"/>';
  const whisk = p.cat ? `<path ${S}3" fill="none" d="M130 92l-18-3M131 100l-17 4M210 92l18-3M209 100l17 4"/>` : '';
  return `<g class="hd">${(ears[p.id] || (() => ''))(p)}${p.id === 'poodle' ? '' : ''}<path ${O} fill="${p.coat}" d="${shape}"/>${mark}${muzzle}${p.id === 'poodle' ? puff(170, 30, 27, p.dark, 9) : ''}${(flop[p.id] || (() => ''))(p)}
<g class="open">${eye(150, iris[0])}${eye(190, iris[1])}</g><g class="shut" ${T} fill="none"><path d="M140 77q10 8 20 0M180 77q10 8 20 0"/></g><g class="glad" ${T} fill="none"><path d="M139 80q11-15 22 0M179 80q11-15 22 0"/></g>
<ellipse cx="134" cy="94" rx="9" ry="6" fill="#ff8fa3"/><ellipse cx="206" cy="94" rx="9" ry="6" fill="#ff8fa3"/>${whisk}${nose}
<path class="smile" ${T} fill="#e0486c" d="M159 104h22c0 ${p.id === 'lab' ? '24' : '16'}-22 ${p.id === 'lab' ? '24' : '16'}-22 0Z"/><path class="calmm" ${T} fill="none" d="M158 104q6 7 12 0 6 7 12 0"/>
<g class="cap"><path ${T} fill="var(--pop,#d92f63)" d="M132 42c14-32 58-38 88 2 6 10-6 16-12 8-22-18-50-20-76-10Z"/><circle ${T} cx="216" cy="52" r="9" fill="#fff"/></g></g>`;
}
function tail(p, x) {
  const d = {
    dachs: `<path ${O} fill="${p.coat}" d="M${x + 14} 116C${x - 8} 110 ${x - 24} 96 ${x - 30} 80c-3-8 7-10 11-4 8 12 22 20 38 24Z"/>`,
    snow: `<path ${O} fill="${p.coat}" d="M${x + 16} 134c-28 6-52-8-50-36 0-20-10-24-6-36 14-6 24 2 28 12 10 0 14 10 10 18 10 4 8 14 24 18Z"/>`,
    lab: `<path ${O} fill="${p.dark}" d="M${x + 16} 118C${x - 8} 116 ${x - 24} 100 ${x - 28} 78c-1-10 10-12 14-4 6 14 18 24 34 26Z"/>`,
    tabby: `<path ${S}20" fill="none" d="M${x + 10} 124c-30 4-38-20-28-36 8-12 2-22-6-22"/><path fill="none" stroke="${p.coat}" stroke-width="10" stroke-linecap="round" d="M${x + 10} 124c-30 4-38-20-28-36 8-12 2-22-6-22"/><path fill="none" stroke="${p.dark}" stroke-width="5" d="M${x - 24} 102l10-3M${x - 20} 86l9 4M${x - 8} 119l3-9"/>`,
    poodle: `<path ${S}9" d="M${x + 10} 116 ${x - 12} 84"/>${puff(x - 16, 74, 16, p.dark, 7)}`,
    corgi: puff(x, 118, 13, p.light, 7)
  };
  return `<g class="tail" style="transform-origin:${x + 10}px 124px">${d[p.id]}</g>`;
}
function body(p) {
  const x = 62 - (p.long || 0), y = 152, L = p.leg, sock = p.id === 'corgi' || p.id === 'tabby' || p.id === 'dachs' ? p.light : '';
  const leg = (lx, c, k) => `<g class="${k}"><path ${O} fill="${c}" d="M${lx} ${y - 14}h20v${L + 8}c0 10-20 10-20 0Z"/>${sock ? `<path fill="${sock}" d="M${lx + 3} ${y + L - 12}h14v6c0 6-14 6-14 0Z"/>` : ''}${p.id === 'poodle' ? puff(lx + 10, y + L - 12, 13, p.dark, 7) : ''}</g>`;
  const fur = p.id === 'snow' ? `<path fill="none" ${T} d="M${x + 52} 128l6 7 6-7M${x + 78} 142l6 7 6-7"/>` : p.id === 'tabby' ? `<path fill="none" stroke="${p.dark}" stroke-width="7" stroke-linecap="round" d="M${x + 34} 109v15M${x + 54} 109v19M${x + 74} 109v13"/>` : '';
  return `${tail(p, x)}${leg(x + 34, p.dark, 'f2')}${leg(130, p.dark, 'f1')}
<path ${O} fill="${p.coat}" d="M${x + 32} 104H150c24 0 32 14 32 30s-12 32-30 32H${x + 28}c-20 0-30-16-30-32s12-30 34-30Z"/>${fur}
${p.light !== p.coat && p.id !== 'poodle' ? `<path fill="${p.light}" d="M${x + 34} 163c26-12 60-12 ${88 + (p.long || 0)} 0Z"/>` : ''}${p.id === 'poodle' ? puff(148, 134, 30, p.dark, 10) : ''}
${leg(x + 12, p.coat, 'f1')}${leg(154, p.coat, 'f2')}
${p.id === 'lab' ? `<path ${O} fill="${p.gear}" d="M134 116h72l-28 34Z"/><g fill="#fff"><circle cx="160" cy="126" r="3"/><circle cx="180" cy="126" r="3"/><circle cx="172" cy="138" r="3"/></g>` : `<path ${O} fill="${p.gear}" d="M138 116c20 8 44 8 64 0v11c-20 8-44 8-64 0Z"/><circle ${T} cx="170" cy="134" r="8" fill="#ffd45e"/>`}`;
}
// 完整的小伙伴；腊肠更长，按比例放宽
export function full(p, cls = 'momo') {
  const x0 = 8 - (p.long || 0), w = 238 - x0;
  return `<svg class="${cls}" viewBox="${x0} -6 ${w} 206" style="width:${((w / 230) * 100).toFixed(0)}%;margin-left:${(-(w / 230 - 1) * 50).toFixed(0)}%" aria-hidden="true">${body(p)}${head(p)}</svg>`;
}
export const faceOf = (p, cls = 'faceico') => `<svg class="${cls}" viewBox="98 -4 144 132" aria-hidden="true">${head(p)}</svg>`;
