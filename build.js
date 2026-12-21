// 產生 days.js（365 天的固定排序）與 Scriptable 小工具腳本
// 用法：node build.js
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const load = (f, name) => new Function(fs.readFileSync(path.join(dir, f), 'utf8') + `;return ${name}`)();
const QUOTES = load('quotes.js', 'QUOTES');

function rng(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle(a, r) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 固定在特定日子的句子（非閏年的第幾天，1/1 = 0）
const PINS = [
  [0, 'li', '新的一天，新的開始，衝吧！'],
  [181, 'yan', '一年過一半，我的新年願望還在等新年。'],
  [364, 'nuan', '這一路辛苦了，謝謝你一直走到這裡。']
];
const cats = Object.keys(QUOTES);

function makeDays(seed) {
  const r = rng(seed);
  // 每 5 天一輪，五種風格各出現一次；相鄰兩天不重複
  const order = [];
  let last = null;
  while (order.length < 365) {
    let block;
    do block = shuffle([...cats], r); while (block[0] === last);
    order.push(...block);
    last = block[4];
  }
  for (const [day, cat] of PINS) {
    const b = day - (day % 5);
    const j = order.indexOf(cat, b);
    [order[day], order[j]] = [order[j], order[day]];
  }
  if (order.some((c, i) => i && c === order[i - 1])) return null;
  const pinned = new Set(PINS.map(p => p[2]));
  const pools = Object.fromEntries(cats.map(c => [c, shuffle(QUOTES[c].filter(q => !pinned.has(q)), r)]));
  const pinAt = Object.fromEntries(PINS.map(p => [p[0], p[2]]));
  return order.map((c, i) => [c, pinAt[i] ?? pools[c].shift()]);
}
let seed = 2027, days;
while (!(days = makeDays(seed))) seed++;
fs.writeFileSync(path.join(dir, 'days.js'),
  '// 由 build.js 產生：第 n 天（1 月 1 日 = 0）的 [風格, 語錄]\nconst DAYS = [\n' +
  days.map(d => '  ' + JSON.stringify(d)).join(',\n') + '\n];\n');

// Scriptable 小工具腳本
const site = process.argv[2] || 'https://YOUR-SITE/';
const tpl = fs.readFileSync(path.join(dir, 'widget.template.js'), 'utf8');
const widget = tpl
  .replace('__SITE__', site)
  .replace('__DAYS__', JSON.stringify(days))
  .replace('__IMGS__', fs.readFileSync(path.join(dir, 'img/widget-parts.json'), 'utf8'))
  .replace('__DRESS__', () => fs.readFileSync(path.join(dir, 'dress.js'), 'utf8'));
fs.writeFileSync(path.join(dir, 'widget.js'), widget);
console.log('days:', days.length, 'widget bytes:', widget.length);
