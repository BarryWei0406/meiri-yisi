// 把角色本體和每個配件畫成 PNG（小工具用），再由 make_widget_images.py 壓縮成 img/widget-parts.json
// 用法：node make_widget_images.js && python3 make_widget_images.py
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const out = path.join(dir, 'img/widget');
fs.mkdirSync(out, { recursive: true });
const load = (f, name) => new Function(fs.readFileSync(path.join(dir, f), 'utf8') + `;return ${name}`)();
const BODY = load('mascots.js', 'MASCOT_BODY');
const DRESS = load('dress.js', 'DRESS');
const PX = 2.2; // 每單位幾個像素

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const shot = async (name, vb, inner) => {
    const [x, y, w, h] = vb;
    const W = Math.ceil(w * PX), H = Math.ceil(h * PX);
    await p.setViewportSize({ width: W, height: H });
    await p.setContent(`<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${x} ${y} ${w} ${h}" style="display:block">${inner}</svg></body>`);
    await p.screenshot({ path: path.join(out, name + '.png'), omitBackground: true });
  };
  for (const k in BODY) await shot('body_' + k, [0, 0, 200, 200], BODY[k]);
  for (const k in DRESS.PARTS) await shot(k, DRESS.PARTS[k].vb, DRESS.PARTS[k].svg);
  await b.close();
  console.log('rendered', fs.readdirSync(out).length);
})();
