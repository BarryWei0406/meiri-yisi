{
const CATS = {
  gan:  { name: '幹話', c: '#FFE07A', d: '#8a6500' },
  yan:  { name: '厭世', c: '#D9D3F2', d: '#5b4f8a' },
  zhi:  { name: '職場', c: '#A9DCF0', d: '#1f5d78' },
  nuan: { name: '溫暖', c: '#FFC9CE', d: '#a3364a' },
  li:   { name: '勵志', c: '#FFC48A', d: '#9a4a00' }
};
const MONTH = ['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];
const MON_EN = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
const WEEK = ['日','一','二','三','四','五','六'];
const KEY = 'meiri-yisi:seen';

const $ = id => document.getElementById(id);
const sheets = $('sheets');
const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const doy = d => Math.round((midnight(d) - new Date(d.getFullYear(), 0, 1)) / 864e5);
// 閏年 2/29 之後往前挪一天，讓 12/31 永遠是同一句
const idx = d => { const y = d.getFullYear(), n = doy(d), leap = new Date(y, 1, 29).getDate() === 29; return Math.min(leap && n > 59 ? n - 1 : n, DAYS.length - 1); };
const entry = d => { const [cat, text] = DAYS[idx(d)]; return { cat, text, ...CATS[cat] }; };
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
};

let today = midnight(new Date());
let view = today;
let busy = false;

function pageHTML(d, cls) {
  const e = entry(d);
  const we = d.getDay() === 0 || d.getDay() === 6;
  return `<article class="page ${cls}${we ? ' we' : ''}" style="--c:${e.c};--d:${e.d}" data-date="${ymd(d)}">
    <div class="ym"><span>${d.getFullYear()}</span><b>${MONTH[d.getMonth()]}</b><span>${MON_EN[d.getMonth()]}</span></div>
    <div class="day">${d.getDate()}</div>
    <div class="wk">星期${WEEK[d.getDay()]}${hol(d)}</div>
    <div class="tag">今日${e.name}</div>
    <div class="art" aria-hidden="true">${DRESS.svg(e.cat, d, e.c)}</div>
    <p class="q">${esc(e.text)}</p>
    <div class="foot"><span>每日一撕</span><span>第 ${doy(d) + 1} 頁</span></div>
  </article>`;
}
const hol = d => { const h = DRESS.holiday(d); return h ? `<span class="hol">${h.name}</span>` : ''; };
const blankHTML = () => `<article class="page blank"><b>明天見</b><span>明天的一撕，明天再撕</span></article>`;

function setColors(d) {
  const e = entry(d);
  const root = document.documentElement.style;
  root.setProperty('--c', e.c);
  root.setProperty('--d', e.d);
  document.querySelector('meta[name=theme-color]').content = e.c;
}

function render(anim) {
  const under = view < today ? pageHTML(add(view, 1), 'under') : blankHTML();
  sheets.innerHTML = under + pageHTML(view, 'top' + (anim ? ' ' + anim : ''));
  setColors(view);
  const isToday = +view === +today;
  $('hint').textContent = isToday ? '往下拉可以撕，但今天這頁要留到明天喔' : '往下拉，撕掉這一頁';
  $('sub').textContent = isToday ? '今天' : `${view.getMonth() + 1}/${view.getDate()}`;
  $('tear').textContent = isToday ? '撕！' : '撕掉這頁';
  bindDrag(sheets.querySelector('.page.top'));
}

let actx;
function ripSound() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const len = actx.sampleRate * 0.28;
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2) * (Math.random() < 0.35 ? 1 : 0.25);
    const src = actx.createBufferSource();
    const f = actx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = 0.7;
    const g = actx.createGain(); g.gain.value = 0.5;
    src.buffer = buf; src.connect(f).connect(g).connect(actx.destination); src.start();
  } catch (e) {}
}

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('on'), 2000);
}

function tear(from, sound = true) {
  if (busy) return;
  const top = sheets.querySelector('.page.top');
  if (+view >= +today) {
    top.style.transform = '';
    top.classList.remove('nope', 'drop'); void top.offsetWidth; top.classList.add('nope');
    toast('今天這頁要留著，明天再撕喔');
    return;
  }
  busy = true;
  if (sound) ripSound();
  if (from) top.style.setProperty('--from', from);
  top.style.transform = '';
  top.classList.remove('drop', 'nope');
  void top.offsetWidth;
  top.classList.add('fall');
  setColors(add(view, 1));
  top.addEventListener('animationend', () => {
    view = add(view, 1);
    if (+view === +today) store.set(ymd(today));
    busy = false;
    render();
  }, { once: true });
}

function prev() {
  if (busy) return;
  view = add(view, -1);
  render('drop');
}

function bindDrag(el) {
  let x0, y0, dx = 0, dy = 0, id = null;
  el.addEventListener('pointerdown', e => {
    if (busy) return;
    id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = dy = 0;
    el.setPointerCapture(id);
    el.style.transition = 'none';
  });
  el.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    dx = e.clientX - x0; dy = Math.max(0, e.clientY - y0);
    const lock = +view >= +today ? 0.18 : 1;
    el.style.transform = `translate(${dx * 0.25 * lock}px,${dy * lock}px) rotate(${(-dy * 0.06 + dx * 0.03) * lock}deg)`;
  });
  const end = e => {
    if (e.pointerId !== id) return;
    id = null;
    if (dy > 90 || Math.abs(dx) > 140) {
      tear(el.style.transform);
    } else {
      el.style.transition = 'transform .35s cubic-bezier(.2,.9,.3,1.3)';
      el.style.transform = '';
    }
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

// ---- 分享圖片 ----
function wrap(ctx, text, maxW) {
  const noStart = '，。、；：！？」』）…—・ ';
  const lines = [];
  let line = '';
  for (const ch of text) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxW && line) {
      if (noStart.includes(ch)) { line = test; continue; }
      lines.push(line); line = ch;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
function svgImage(svg) {
  return new Promise((ok, no) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = no;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg width="600" height="600" '));
  });
}
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
}
async function makeImage(d) {
  const e = entry(d);
  const W = 1080, H = 1350;
  const fam = '"Huninn","PingFang TC","Noto Sans TC",sans-serif';
  const num = '"Fredoka",' + fam;
  try {
    await Promise.all([
      document.fonts.load(`40px Huninn`, e.text + '每日一撕星期一二三四五六日今日・' + e.name + MONTH.join('') + (DRESS.holiday(d) ? DRESS.holiday(d).name : '')),
      document.fonts.load(`700 40px Fredoka`, '0123456789')
    ]);
  } catch (err) {}
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = e.c; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(47,38,56,.08)';
  for (let y = 20; y < H; y += 44) for (let x = 20; x < W; x += 44) { ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); }
  const px = 110, py = 110, pw = W - 220, ph = H - 220;
  ctx.fillStyle = 'rgba(0,0,0,.10)'; rr(ctx, px + 8, py + 22, pw - 16, ph, 34); ctx.fill();
  ctx.fillStyle = '#fff'; rr(ctx, px, py + 40, pw, ph - 40, 34); ctx.fill();
  ctx.fillStyle = '#ff6b6b'; rr(ctx, px - 20, py, pw + 40, 110, 40); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.3)';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(px + 120 + i * (pw - 240) / 3, py + 55, 17, 0, 7); ctx.fill(); }
  const cx = W / 2;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = e.d; ctx.font = `44px ${fam}`;
  ctx.fillText(`${d.getFullYear()}・${MONTH[d.getMonth()]}`, cx, py + 190);
  const we = d.getDay() === 0 || d.getDay() === 6;
  ctx.fillStyle = we ? '#e5484d' : '#2f2638';
  ctx.font = `700 230px ${num}`;
  ctx.fillText(String(d.getDate()), cx, py + 400);
  ctx.fillStyle = '#2f2638'; ctx.font = `42px ${fam}`;
  const hd = DRESS.holiday(d);
  ctx.fillText(`星期${WEEK[d.getDay()]}${hd ? '・' + hd.name : ''}`, cx, py + 465);
  ctx.font = `34px ${fam}`;
  const tag = `今日${e.name}`;
  const tw = ctx.measureText(tag).width + 56;
  ctx.fillStyle = e.c; rr(ctx, cx - tw / 2, py + 495, tw, 58, 29); ctx.fill();
  ctx.fillStyle = e.d; ctx.fillText(tag, cx, py + 536);
  try { const img = await svgImage(DRESS.svg(e.cat, d, e.c)); ctx.drawImage(img, cx - 135, py + 560, 270, 270); } catch (err) {}
  ctx.fillStyle = '#2f2638'; ctx.font = `54px ${fam}`;
  const lines = wrap(ctx, e.text, pw - 140);
  const lh = 78, qy = py + 975 - (lines.length - 1) * lh / 2;
  lines.forEach((l, i) => ctx.fillText(l, cx, qy + i * lh));
  ctx.fillStyle = 'rgba(47,38,56,.45)'; ctx.font = `30px ${fam}`;
  ctx.fillText('每日一撕', cx, py + ph - 40);
  return new Promise(ok => cv.toBlob(ok, 'image/png'));
}

async function share() {
  const btn = $('share');
  btn.disabled = true;
  try {
    const blob = await makeImage(view);
    const file = new File([blob], `每日一撕-${ymd(view)}.png`, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; }
      catch (err) { if (err.name === 'AbortError') return; }
    }
    const img = $('shareImg');
    if (img.src) URL.revokeObjectURL(img.src);
    img.src = URL.createObjectURL(blob);
    $('shareDlg').showModal();
  } finally {
    btn.disabled = false;
  }
}

// ---- 放到桌面 ----
function tab(name) {
  document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === name));
  document.querySelectorAll('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== name);
}
async function copyWidget() {
  try {
    const res = await fetch('widget.js');
    if (!res.ok) throw new Error();
    await navigator.clipboard.writeText(await res.text());
    toast('已複製，去 Scriptable 貼上吧');
  } catch (e) {
    toast('複製失敗，請改用 Safari 開啟再試一次');
  }
}

$('tear').addEventListener('click', () => tear());
$('prev').addEventListener('click', prev);
$('share').addEventListener('click', share);
$('install').addEventListener('click', () => { tab('app'); $('installDlg').showModal(); });
$('copyWidget').addEventListener('click', copyWidget);
document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => tab(b.dataset.tab)));
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dl => dl.addEventListener('click', e => { if (e.target === dl) dl.close(); }));
addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); tear(); }
  if (e.key === 'ArrowLeft') prev();
});

// 隔天再打開（或 App 一直沒關）時，自動回到今天
function refreshDay() {
  const t = midnight(new Date());
  if (+t === +today) return;
  today = t; view = add(today, -1); render(); setTimeout(() => tear(null, false), 450);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshDay(); });

// 啟動：每天第一次打開，自動撕掉昨天，直接看到今天
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
if (standalone) $('install').hidden = true;
if (store.get() !== ymd(today)) {
  view = add(today, -1);
  render();
  setTimeout(() => tear(null, false), 450);
} else {
  render();
}

if ('serviceWorker' in navigator && self === top) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
}
