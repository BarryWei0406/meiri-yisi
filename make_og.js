// 產生每天的分享預覽：d/YYYY-MM-DD.html（給 LINE／FB 讀預覽資訊）＋ img/og/YYYY-MM-DD.jpg（1200×630）
// 用法：node make_og.js 2026-12-01 2027-12-31 https://barrywei0406.github.io/meiri-yisi/
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const [from = '2026-12-01', to = '2027-12-31', SITE = 'https://barrywei0406.github.io/meiri-yisi/'] = process.argv.slice(2);
const root = __dirname;
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@700&family=Huninn&display=swap" rel="stylesheet">
<style>
body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:Huninn,sans-serif;color:#2f2638;background:var(--c);
  background-image:radial-gradient(rgba(47,38,56,.09) 3px,transparent 3.5px);background-size:40px 40px}
.page{position:absolute;left:60px;top:40px;width:470px;height:560px;background:#fff;border-radius:0 0 28px 28px;box-shadow:0 10px 0 rgba(0,0,0,.08);text-align:center}
.bind{position:absolute;left:44px;top:22px;width:502px;height:64px;background:#ff6b6b;border-radius:28px;display:flex;justify-content:space-around;align-items:center;padding:0 70px;box-sizing:border-box}
.bind i{width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,.3)}
.ym{margin-top:62px;font-size:26px;color:var(--d)}
.day{font:700 150px/1 Fredoka,sans-serif;margin-top:4px}
.we .day{color:#e5484d}
.wk{font-size:28px;margin-top:4px}.hol{color:#e5484d}
.art{position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center}
.art svg{width:200px;height:200px}
.right{position:absolute;left:580px;top:70px;width:560px;height:490px;display:flex;flex-direction:column;justify-content:center}
.tag{align-self:flex-start;background:#fff;color:var(--d);font-size:28px;padding:6px 22px;border-radius:99px}
.q{font-size:var(--qs);line-height:1.5;margin:26px 0 30px;text-wrap:pretty;line-break:strict}
.cta{font-size:26px;background:rgba(255,255,255,.75);padding:14px 22px;border-radius:20px;align-self:flex-start}
.brand{position:absolute;right:56px;bottom:30px;font-size:26px;opacity:.6}
</style></head><body>
<div class="page" id="page"><div class="ym" id="ym"></div><div class="day" id="day"></div><div class="wk" id="wk"></div><div class="art" id="art"></div></div>
<div class="bind"><i></i><i></i><i></i><i></i></div>
<div class="right"><div class="tag" id="tag"></div><div class="q" id="q"></div><div class="cta">點開看今日經句，抽一張今日塔羅 🔮</div></div>
<div class="brand">每日一撕</div>
</body></html>`;

const CATS = {
  gan: { name: '幹話', c: '#FFE07A', d: '#8a6500' },
  yan: { name: '厭世', c: '#D9D3F2', d: '#5b4f8a' },
  zhi: { name: '職場', c: '#A9DCF0', d: '#1f5d78' },
  nuan: { name: '溫暖', c: '#FFC9CE', d: '#a3364a' },
  li: { name: '勵志', c: '#FFC48A', d: '#9a4a00' }
};

(async () => {
  fs.mkdirSync(path.join(root, 'd'), { recursive: true });
  fs.mkdirSync(path.join(root, 'img/og'), { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(html);
  for (const f of ['mascots.js', 'dress.js', 'days.js']) {
    await p.addScriptTag({ content: read(f).replace(/^const (\w+)/gm, 'var $1') });
  }
  await p.evaluate(CATS => { window.CATS = CATS; }, CATS);
  await p.waitForTimeout(1200);
  let n = 0;
  for (let d = parse(from); d <= parse(to); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
    const key = ymd(d);
    const info = await p.evaluate(([y, m, dd]) => {
      const d = new Date(y, m, dd);
      const MONTH = ['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];
      const WEEK = ['日','一','二','三','四','五','六'];
      const doy = Math.round((d - new Date(y, 0, 1)) / 864e5);
      const leap = new Date(y, 1, 29).getDate() === 29;
      const [cat, text] = DAYS[Math.min(leap && doy > 59 ? doy - 1 : doy, DAYS.length - 1)];
      const e = CATS[cat];
      const h = DRESS.holiday(d);
      document.body.style.setProperty('--c', e.c);
      document.body.style.setProperty('--d', e.d);
      document.body.style.setProperty('--qs', text.length > 30 ? '40px' : text.length > 20 ? '46px' : '52px');
      document.getElementById('page').className = 'page' + (d.getDay() % 6 === 0 ? ' we' : '');
      document.getElementById('ym').textContent = `${y}・${MONTH[m]}`;
      document.getElementById('day').textContent = dd;
      document.getElementById('wk').innerHTML = `星期${WEEK[d.getDay()]}` + (h ? `<span class="hol">・${h.name}</span>` : '');
      document.getElementById('art').innerHTML = DRESS.svg(cat, d, e.c);
      document.getElementById('tag').textContent = `今日${e.name}・${MASCOT_INFO[DRESS.who(cat, d)].name}`;
      document.getElementById('q').textContent = text;
      return { text, name: e.name, hol: h ? h.name : '' };
    }, [d.getFullYear(), d.getMonth(), d.getDate()]);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(root, 'img/og', key + '.jpg'), type: 'jpeg', quality: 80 });
    const md = `${d.getMonth() + 1}/${d.getDate()}`;
    const title = `${md} 的一撕｜每日一撕`;
    const desc = `「${info.text}」點開看今日經句，抽一張今日塔羅。`;
    fs.writeFileSync(path.join(root, 'd', key + '.html'), `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="每日一撕">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}d/${key}.html">
<meta property="og:image" content="${SITE}img/og/${key}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE}">
<script>location.replace('../' + location.search);</script>
</head><body style="font-family:sans-serif;text-align:center;padding:40px">
<p>正在打開每日一撕…</p><p><a href="../">沒有自動跳轉的話，點這裡</a></p>
</body></html>
`);
    n++;
  }
  fs.writeFileSync(path.join(root, 'og-range.js'), `// 由 make_og.js 產生：這段日期有專屬的分享預覽
const OG_RANGE = ['${from}', '${to}'];
`);
  console.log(`done: ${n} days (${from} ~ ${to})`);
  await b.close();
})();
