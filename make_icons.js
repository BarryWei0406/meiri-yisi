// 產生 App 圖示（img/icon-*.png）和預設分享圖（img/og.png）：node make_icons.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const M = new Function(fs.readFileSync(path.join(dir, 'mascots.js'), 'utf8') + ';return {MASCOTS, MASCOT_INFO}')();
const sv = (k, x, y, w) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px">${M.MASCOTS[k]}</div>`;
const icon = `<body style="margin:0"><div style="width:512px;height:512px;background:#FFE07A;position:relative;overflow:hidden">
<div style="position:absolute;left:76px;top:96px;width:360px;height:350px;background:#fff;border-radius:0 0 40px 40px;box-shadow:0 10px 0 rgba(0,0,0,.10)"></div>
<div style="position:absolute;left:56px;top:66px;width:400px;height:78px;background:#ff6b6b;border-radius:34px;display:flex;justify-content:space-around;align-items:center;padding:0 50px;box-sizing:border-box">${'<i style="width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,.3)"></i>'.repeat(3)}</div>
${sv('li', 70, 168, 210)}${sv('nuan', 232, 168, 210)}${sv('gan', 124, 200, 264)}</div></body>`;
const bg = { gan: '#FFE07A', yan: '#D9D3F2', zhi: '#A9DCF0', nuan: '#FFC9CE', li: '#FFC48A', bai: '#F1EDE4' };
const order = ['bai', 'gan', 'yan', 'zhi', 'nuan', 'li'];
const og = `<link href="https://fonts.googleapis.com/css2?family=Huninn&display=swap" rel="stylesheet">
<style>body{margin:0;width:1200px;height:630px;background:#FFE07A;font-family:Huninn,sans-serif;color:#2f2638;position:relative;overflow:hidden;background-image:radial-gradient(rgba(47,38,56,.09) 3px,transparent 3.5px);background-size:40px 40px}
.card{position:absolute;left:70px;top:60px;width:1060px;height:510px;background:#fff;border-radius:40px;box-shadow:0 14px 0 rgba(0,0,0,.08)}
.bind{position:absolute;left:50px;top:40px;width:1100px;height:80px;background:#ff6b6b;border-radius:34px;display:flex;justify-content:space-around;align-items:center;padding:0 200px;box-sizing:border-box}
.bind i{width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.3)}
h1{position:absolute;top:136px;width:100%;text-align:center;margin:0;font-size:88px;font-weight:400;letter-spacing:.06em}
p{position:absolute;top:252px;width:100%;text-align:center;margin:0;font-size:34px;opacity:.75}
.row{position:absolute;top:320px;left:0;width:100%;display:flex;justify-content:center;gap:12px}
.row>div{width:160px;text-align:center;font-size:24px}.row b{display:grid;place-items:center;width:150px;height:150px;margin:0 auto 6px;border-radius:50%}.row svg{width:136px;height:136px}</style>
<div class="card"></div><div class="bind"><i></i><i></i><i></i><i></i></div>
<h1>每日一撕</h1><p>饅頭家族陪你撕日曆 ・ 佛經小語 ・ 今日塔羅</p>
<div class="row">${order.map(k => `<div><b style="background:${bg[k]}88">${M.MASCOTS[k]}</b>${M.MASCOT_INFO[k].name}</div>`).join('')}</div>`;
(async () => {
  const b = await chromium.launch();
  for (const s of [512, 192, 180]) {
    const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: s / 512 });
    await p.setContent(icon);
    await p.screenshot({ path: path.join(dir, `img/icon-${s}.png`) });
    await p.close();
  }
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(og);
  await p.waitForTimeout(1500);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(dir, 'img/og.png') });
  await b.close();
  console.log('icons + og.png done');
})();
