// 每日一撕：iPhone 桌面小工具（Scriptable）
// 安裝：在 Scriptable 新增一個腳本，整段貼上，再到主畫面加入 Scriptable 小工具並選這個腳本。

const SITE = "__SITE__";
const DAYS = __DAYS__;
const IMGS = __IMGS__;

__DRESS__

const CATS = {
  gan:  { name: "幹話", bg: "#FFE07A", dark: "#4a3d12" },
  yan:  { name: "厭世", bg: "#D9D3F2", dark: "#36304d" },
  zhi:  { name: "職場", bg: "#A9DCF0", dark: "#183f52" },
  nuan: { name: "溫暖", bg: "#FFC9CE", dark: "#52262d" },
  li:   { name: "勵志", bg: "#FFC48A", dark: "#4f2c0d" }
};
const WEEK = ["日", "一", "二", "三", "四", "五", "六"];

const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const doy = Math.round((today - new Date(today.getFullYear(), 0, 1)) / 864e5);
const leap = new Date(today.getFullYear(), 1, 29).getDate() === 29;
const [cat, quote] = DAYS[Math.min(leap && doy > 59 ? doy - 1 : doy, DAYS.length - 1)];
const C = CATS[cat];
const ink = Color.dynamic(new Color("#2f2638"), new Color("#fbf7ff"));
const soft = Color.dynamic(new Color("#2f2638", 0.6), new Color("#fbf7ff", 0.65));

const HOL = DRESS.holiday(today);
const imgCache = {};
const part = k => imgCache[k] || (imgCache[k] = Image.fromData(Data.fromBase64String(IMGS[k])));

// 依日期疊出今天的角色：背景圓、小物、本體、圍巾、眼鏡、帽子（和 App 同一份邏輯）
function mascot() {
  try {
    const dc = new DrawContext();
    dc.size = new Size(200, 200);
    dc.opaque = false;
    dc.respectScreenScale = true;
    for (const l of DRESS.layout(cat, today)) {
      if (l.type === "circle") {
        dc.setFillColor(new Color("#ffffff", l.a * 0.8));
        dc.fillEllipse(new Rect(l.cx - l.r, l.cy - l.r, l.r * 2, l.r * 2));
      } else if (l.type === "body") {
        dc.drawImageInRect(part("body_" + (l.who || cat)), new Rect(0, 0, 200, 200));
      } else {
        const [x, y, w, h] = l.rect;
        dc.drawImageInRect(part(l.part), new Rect(x, y, w, h));
      }
    }
    return dc.getImage();
  } catch (e) {
    try { return part("body_" + DRESS.who(cat, today)); } catch (e2) { return null; }
  }
}

function font(size, bold) {
  return new Font(bold ? "PingFangTC-Semibold" : "PingFangTC-Regular", size);
}

async function build() {
  const fam = config.widgetFamily || "medium";
  const w = new ListWidget();
  w.url = SITE;
  w.refreshAfterDate = new Date(today.getTime() + 864e5 + 60e3);

  // 鎖定畫面
  if (fam.startsWith("accessory")) {
    const t = w.addText(fam === "accessoryRectangular" ? quote : `${today.getDate()}`);
    t.font = font(fam === "accessoryRectangular" ? 13 : 22, true);
    t.minimumScaleFactor = 0.6;
    return w;
  }

  w.backgroundColor = Color.dynamic(new Color(C.bg), new Color(C.dark));
  const img = mascot();
  const m = today.getMonth() + 1;
  const d = today.getDate();
  const weekend = today.getDay() === 0 || today.getDay() === 6;
  const dayColor = weekend ? new Color("#e5484d") : ink;

  if (fam === "small") {
    w.setPadding(14, 14, 12, 14);
    const top = w.addStack();
    top.centerAlignContent();
    const left = top.addStack();
    left.layoutVertically();
    const dt = left.addText(`${d}`);
    dt.font = new Font("AvenirNext-Heavy", 30);
    dt.textColor = dayColor;
    const wk = left.addText(HOL ? HOL.name : `${m}月・週${WEEK[today.getDay()]}`);
    wk.font = font(10, true);
    wk.textColor = soft;
    top.addSpacer();
    if (img) top.addImage(img).imageSize = new Size(44, 44);
    w.addSpacer(6);
    const q = w.addText(quote);
    q.font = font(13, true);
    q.textColor = ink;
    q.minimumScaleFactor = 0.55;
    w.addSpacer();
    return w;
  }

  if (fam === "large") {
    w.setPadding(18, 20, 18, 20);
    const top = w.addStack();
    top.bottomAlignContent();
    const dt = top.addText(`${d}`);
    dt.font = new Font("AvenirNext-Heavy", 52);
    dt.textColor = dayColor;
    top.addSpacer(8);
    const col = top.addStack();
    col.layoutVertically();
    const a = col.addText(`${today.getFullYear()}・${m}月`);
    a.font = font(13, true); a.textColor = soft;
    const b = col.addText(`星期${WEEK[today.getDay()]}・${HOL ? HOL.name : "今日" + C.name}`);
    b.font = font(13, true); b.textColor = soft;
    top.addSpacer();
    w.addSpacer();
    if (img) {
      const s = w.addStack();
      s.addSpacer();
      s.addImage(img).imageSize = new Size(130, 130);
      s.addSpacer();
    }
    w.addSpacer();
    const q = w.addText(quote);
    q.font = font(20, true);
    q.textColor = ink;
    q.centerAlignText();
    q.minimumScaleFactor = 0.6;
    w.addSpacer();
    const f = w.addText("每日一撕");
    f.font = font(11, false); f.textColor = soft; f.centerAlignText();
    return w;
  }

  // medium
  w.setPadding(14, 16, 14, 16);
  const row = w.addStack();
  row.centerAlignContent();
  const left = row.addStack();
  left.layoutVertically();
  left.size = new Size(84, 0);
  if (img) left.addImage(img).imageSize = new Size(76, 76);
  left.addSpacer(2);
  const dl = left.addStack();
  dl.addSpacer();
  const dt = dl.addText(`${m}/${d} 週${WEEK[today.getDay()]}`);
  dt.font = font(11, true);
  dt.textColor = dayColor;
  dl.addSpacer();
  row.addSpacer(12);
  const right = row.addStack();
  right.layoutVertically();
  const tag = right.addText(HOL ? `${HOL.name}・今日${C.name}` : `今日${C.name}`);
  tag.font = font(11, true);
  tag.textColor = soft;
  right.addSpacer(4);
  const q = right.addText(quote);
  q.font = font(16, true);
  q.textColor = ink;
  q.minimumScaleFactor = 0.6;
  row.addSpacer();
  return w;
}

const widget = await build();
if (config.runsInWidget) Script.setWidget(widget);
else await widget.presentMedium();
Script.complete();
