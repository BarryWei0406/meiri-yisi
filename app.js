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
const TKEY = 'meiri-yisi:tarot';

const $ = id => document.getElementById(id);
const sheets = $('sheets');
const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const doy = d => Math.round((midnight(d) - new Date(d.getFullYear(), 0, 1)) / 864e5);
// 閏年 2/29 之後往前挪一天，讓 12/31 永遠是同一句
const idx = d => { const y = d.getFullYear(), n = doy(d), leap = new Date(y, 1, 29).getDate() === 29; return Math.min(leap && n > 59 ? n - 1 : n, DAYS.length - 1); };
const entry = d => { const [cat, text] = DAYS[idx(d)]; return { cat, text, ...CATS[cat] }; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// 統計事件（GoatCounter 沒載入或被擋時就略過）
function track(path, title) {
  try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path, title: title || path, event: true }); } catch (e) {}
}
const store = {
  get() { try { return localStorage.getItem(KEY); } catch (e) { return store.mem; } },
  set(v) { store.mem = v; try { localStorage.setItem(KEY, v); } catch (e) {} }
};

// ---- 今日經句：約 100 句固定洗牌後循環，每句輪完一輪才重複 ----
const SORDER = (() => {
  let seed = 1080;
  const r = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const a = SUTRAS.map((_, i) => i);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
})();
const sutraOf = d => {
  const n = Math.round((midnight(d) - new Date(2026, 0, 1)) / 864e5);
  return SUTRAS[SORDER[((n % SUTRAS.length) + SUTRAS.length) % SUTRAS.length]];
};

// ---- 今日塔羅：撕開今天時隨機抽一張，當天固定 ----
const draws = {
  mem: {},
  all() { try { return JSON.parse(localStorage.getItem(TKEY)) || {}; } catch (e) { return draws.mem; } },
  get(d) { return draws.all()[ymd(d)] || null; },
  set(d, v) {
    const a = draws.all();
    a[ymd(d)] = v;
    const ks = Object.keys(a).sort();
    while (ks.length > 400) delete a[ks.shift()];
    draws.mem = a;
    try { localStorage.setItem(TKEY, JSON.stringify(a)); } catch (e) {}
  }
};
function rand(n) {
  try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % n; } catch (e) { return Math.floor(Math.random() * n); }
}
function drawToday() {
  let v = draws.get(today);
  if (!v) { v = { i: rand(TAROT.CARDS.length), r: rand(2) === 1 }; draws.set(today, v); }
  return v;
}

let today = midnight(new Date());
let view = today;
let busy = false;

const hol = d => { const h = DRESS.holiday(d); return h ? `<span class="hol">${h.name}</span>` : ''; };
function pageHTML(d, cls) {
  const e = entry(d);
  const we = d.getDay() === 0 || d.getDay() === 6;
  return `<article class="page ${cls}${we ? ' we' : ''}" style="--c:${e.c};--d:${e.d}" data-date="${ymd(d)}">
    <div class="ym"><span>${d.getFullYear()}</span><b>${MONTH[d.getMonth()]}</b><span>${MON_EN[d.getMonth()]}</span></div>
    <div class="day">${d.getDate()}</div>
    <div class="wk">星期${WEEK[d.getDay()]}${hol(d)}</div>
    <div class="tag">今日${e.name}<i>・${MASCOT_INFO[DRESS.who(e.cat, d)].name}</i></div>
    ${artHTML(e, d)}
    <p class="q">${esc(e.text)}</p>
    <div class="foot"><span>每日一撕</span><span>第 ${doy(d) + 1} 頁</span></div>
  </article>`;
}
// 角色區：依當天語錄挑一段小劇場（ANIM 沒載入時退回靜態圖）
function artHTML(e, d) {
  if (typeof ANIM === 'undefined') return `<div class="art" aria-hidden="true">${DRESS.svg(e.cat, d, e.c)}</div>`;
  return `<div class="art" aria-hidden="true" data-act="${ANIM.act(e.text)}" data-cat="${DRESS.who(e.cat, d)}" data-text="${esc(e.text)}">${DRESS.svg(e.cat, d, e.c, { anim: true })}</div>`;
}
// enter＝撕開時：角色先跳出來登場，再演完整劇情；否則直接演
function playArt(enter) {
  const art = sheets.querySelector('.page.top .art');
  if (!art || !art.dataset.act || busy || typeof ANIM === 'undefined') return;
  if (!enter) return ANIM.play(art);
  const mc = art.querySelector('.mc');
  if (mc && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    mc.animate([{ transform: 'translateY(40px) scale(.2)' }, { transform: 'translateY(-8px) scale(1.06)', offset: .7 }, { transform: 'none' }], { duration: 650, easing: 'ease-out' });
  }
  setTimeout(() => ANIM.play(art), 700);
}
// 平常每 9 秒做個小動作（完整劇情只在撕開時和點一下時演）
setInterval(() => {
  if (document.hidden || document.querySelector('dialog[open]') || typeof ANIM === 'undefined') return;
  ANIM.idle(sheets.querySelector('.page.top .art'));
}, 9000);
const blankHTML = () => `<article class="page blank"><b>明天見</b><span>明天的一撕，明天再撕</span></article>`;

function setColors(d) {
  const e = entry(d);
  const root = document.documentElement.style;
  root.setProperty('--c', e.c);
  root.setProperty('--d', e.d);
  document.querySelector('meta[name=theme-color]').content = e.c;
}

function sutraHTML(d) {
  const s = sutraOf(d);
  return `<div class="lab"><b id="sutraLab">今日經句</b><span>${d.getMonth() + 1}/${d.getDate()}</span></div>
    <p class="st">${esc(s.t)}</p>
    <div class="src">——《${esc(s.s)}》</div>
    <p class="ex"><b>白話</b>${esc(s.m)}</p>
    <p class="ex"><b>生活裡</b>${esc(s.e)}</p>`;
}

function tarotHTML(d, flip) {
  const isToday = +d === +today;
  const v = draws.get(d);
  const lab = `<div class="lab"><b id="tarotLab">今日塔羅</b><span>${isToday ? '每天抽一張' : `${d.getMonth() + 1}/${d.getDate()} 的牌`}</span></div>`;
  if (!v) {
    const msg = isToday
      ? '<h3>今天的牌還蓋著</h3><p>點一下牌卡，抽出今天的運勢提醒。</p>'
      : '<h3 class="muted">這天沒有抽牌</h3><p class="muted">每天撕開日曆時，就會自動幫你抽一張。</p>';
    return `${lab}<div class="tarot"><button type="button" class="tc ${isToday ? 'idle' : ''}" id="tcard" ${isToday ? '' : 'disabled'} aria-label="${isToday ? '翻開今天的塔羅牌' : '沒有抽牌'}"><div class="tc-in"><div class="tc-f">${TAROT.back}</div></div></button><div class="tt">${msg}</div></div>`;
  }
  const c = TAROT.CARDS[v.i];
  return `${lab}<div class="tarot">
      <div class="tc ${flip ? '' : 'on'} ${v.r ? 'rev' : ''}" id="tcard" role="img" aria-label="${c.n}${v.r ? '逆位' : '正位'}"><div class="tc-in"><div class="tc-f">${TAROT.back}</div><div class="tc-f tc-front">${TAROT.face(v.i)}</div></div></div>
      <div class="tt">
        <h3><small>${TAROT.ROMAN[v.i]}</small>${c.n}<span class="pos${v.r ? ' r' : ''}">${v.r ? '逆位' : '正位'}</span></h3>
        <div class="kw">${(v.r ? c.rv : c.up).map(k => `<span>${k}</span>`).join('')}</div>
        <p>${v.r ? c.rvM : c.upM}</p>
      </div>
    </div>`;
}

function renderCards(flip) {
  $('sutra').innerHTML = sutraHTML(view);
  $('tarot').innerHTML = tarotHTML(view, flip);
  const tc = $('tcard');
  if (flip) requestAnimationFrame(() => setTimeout(() => tc.classList.add('on'), 80));
  if (tc && tc.tagName === 'BUTTON' && !tc.disabled) tc.addEventListener('click', () => { drawToday(); renderCards(true); toastDraw(); trackDraw(); });
}

function trackDraw() {
  const v = draws.get(today);
  if (v) track(`tarot/${TAROT.CARDS[v.i].n}-${v.r ? '逆位' : '正位'}`, '翻開塔羅');
}
function toastDraw() {
  const v = draws.get(today);
  if (v) toast(`今日塔羅：${TAROT.CARDS[v.i].n}・${v.r ? '逆位' : '正位'}`);
}

function render(anim) {
  const under = view < today ? pageHTML(add(view, 1), 'under') : blankHTML();
  sheets.innerHTML = under + pageHTML(view, 'top' + (anim ? ' ' + anim : ''));
  setColors(view);
  const isToday = +view === +today;
  const unseen = store.get() !== ymd(today);
  $('hint').textContent = isToday
    ? '往下滑，看今日經句和塔羅'
    : unseen && +view === +add(today, -1)
      ? '往下拉，撕掉昨天，翻開今天的運勢'
      : '往下拉，撕掉這一頁';
  $('sub').textContent = isToday ? '今天' : `${view.getMonth() + 1}/${view.getDate()}`;
  $('tear').textContent = isToday ? '撕！' : (unseen && +view === +add(today, -1) ? '撕掉昨天' : '撕掉這頁');
  bindDrag(sheets.querySelector('.page.top'));
  renderCards(false);
  if (render.enter) setTimeout(() => playArt(true), 0);
  render.enter = false;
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
  const dl = document.querySelector('dialog[open]');
  (dl || document.body).appendChild(t);
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('on'), 2400);
}

function tear(from) {
  if (busy) return;
  const top = sheets.querySelector('.page.top');
  if (+view >= +today) {
    top.style.transform = '';
    top.classList.remove('nope', 'drop'); void top.offsetWidth; top.classList.add('nope');
    toast('今天這頁要留著，明天再撕喔');
    return;
  }
  busy = true;
  ripSound();
  if (from) top.style.setProperty('--from', from);
  top.style.transform = '';
  top.classList.remove('drop', 'nope');
  void top.offsetWidth;
  top.classList.add('fall');
  setColors(add(view, 1));
  top.addEventListener('animationend', () => {
    view = add(view, 1);
    busy = false;
    const first = +view === +today && store.get() !== ymd(today);
    if (+view === +today) store.set(ymd(today));
    const fresh = +view === +today && !draws.get(today);
    if (fresh) drawToday();
    render.enter = true;
    track(first ? 'tear-yesterday' : 'tear', first ? '撕掉昨天' : '撕頁');
    if (fresh) trackDraw();
    render();
    if (fresh) {
      renderCards(true);
      setTimeout(() => toast(`今日塔羅已翻開：${TAROT.CARDS[draws.get(today).i].n}，往下滑看看`), 500);
      setTimeout(maybeA2HS, 3200);
    } else if (first) toast('今天的一撕來囉');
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
      if (Math.abs(dx) < 8 && dy < 8) {
        // 點標籤：介紹今天的饅頭；點其他地方：重播小劇場
        const hit = document.elementFromPoint(e.clientX, e.clientY);
        if (hit && hit.closest('.tag')) {
          const m = MASCOT_INFO[DRESS.who(entry(view).cat, view)];
          toast(`${m.food}「${m.name}」：${m.motto}`);
        } else playArt(false);
      }
    }
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

// ---- 分享圖片（直式，含語錄、經句、塔羅）----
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
function svgImage(svg, w = 600, h = 600) {
  return new Promise((ok, no) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = no;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', `<svg width="${w}" height="${h}" `));
  });
}
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
}
async function makeImage(d) {
  const e = entry(d);
  const s = sutraOf(d);
  const v = draws.get(d);
  const card = v ? TAROT.CARDS[v.i] : null;
  const W = 1080;
  const ink = '#2f2638';
  const fam = '"Huninn","PingFang TC","Noto Sans TC",sans-serif';
  const kai = '"LXGW WenKai TC","Kaiti TC","BiauKai",serif';
  const num = '"Fredoka",' + fam;
  const hd = DRESS.holiday(d);
  const all = e.text + s.t + s.s + s.m + (card ? card.n + (v.r ? card.rvM + card.rv.join('') : card.upM + card.up.join('')) : '') + '每日一撕星期一二三四五六日今日經句塔羅正逆位白話生活裡｜《》——・' + s.e + e.name + Object.values(MASCOT_INFO).map(m => m.name).join('') + MONTH.join('') + (hd ? hd.name : '');
  try {
    await Promise.all([
      document.fonts.load('40px Huninn', all),
      document.fonts.load('40px "LXGW WenKai TC"', s.t),
      document.fonts.load('700 40px Fredoka', '0123456789IVX')
    ]);
  } catch (err) {}
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = 3200;
  const ctx = cv.getContext('2d');
  ctx.textBaseline = 'alphabetic';
  const px = 90, pw = W - 180, cx = W / 2;

  // 第一塊：日曆頁
  let y = 80;
  const pageTop = y;
  ctx.font = `48px ${fam}`;
  const ql = wrap(ctx, e.text, pw - 120);
  const qh = 68;
  const pageH = 700 + ql.length * qh + 40;
  ctx.fillStyle = '#fff'; rr(ctx, px, y + 40, pw, pageH, 34); ctx.fill();
  ctx.fillStyle = '#ff6b6b'; rr(ctx, px - 16, y, pw + 32, 96, 36); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.3)';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(px + 120 + i * (pw - 240) / 3, y + 48, 15, 0, 7); ctx.fill(); }
  ctx.textAlign = 'center';
  ctx.fillStyle = e.d; ctx.font = `40px ${fam}`;
  ctx.fillText(`${d.getFullYear()}・${MONTH[d.getMonth()]}`, cx, y + 170);
  ctx.fillStyle = (d.getDay() === 0 || d.getDay() === 6) ? '#e5484d' : ink;
  ctx.font = `700 200px ${num}`;
  ctx.fillText(String(d.getDate()), cx, y + 355);
  ctx.fillStyle = ink; ctx.font = `38px ${fam}`;
  ctx.fillText(`星期${WEEK[d.getDay()]}${hd ? '・' + hd.name : ''}・今日${e.name}・${MASCOT_INFO[DRESS.who(e.cat, d)].name}`, cx, y + 415);
  try { const img = await svgImage(DRESS.svg(e.cat, d, e.c)); ctx.drawImage(img, cx - 120, y + 440, 240, 240); } catch (err) {}
  ctx.font = `48px ${fam}`;
  ql.forEach((l, i) => ctx.fillText(l, cx, y + 750 + i * qh));
  y += 40 + pageH;

  // 第二塊：今日經句
  y += 36;
  const sTop = y;
  ctx.textAlign = 'left';
  ctx.font = `50px ${kai}`;
  const sl = wrap(ctx, s.t, pw - 100);
  ctx.font = `32px ${fam}`;
  const ml = wrap(ctx, '白話｜' + s.m, pw - 100);
  const el = wrap(ctx, '生活裡｜' + s.e, pw - 100);
  const sH = 170 + (sl.length - 1) * 74 + 60 + 60 + (ml.length + el.length) * 48 + 20 + 40;
  ctx.fillStyle = '#fff'; rr(ctx, px, sTop, pw, sH, 34); ctx.fill();
  ctx.fillStyle = e.c; rr(ctx, px + 50, sTop + 40, 180, 52, 26); ctx.fill();
  ctx.fillStyle = e.d; ctx.font = `30px ${fam}`; ctx.textAlign = 'center';
  ctx.fillText('今日經句', px + 140, sTop + 76);
  ctx.textAlign = 'left'; ctx.fillStyle = ink; ctx.font = `50px ${kai}`;
  sl.forEach((l, i) => ctx.fillText(l, px + 50, sTop + 170 + i * 74));
  let yy = sTop + 170 + (sl.length - 1) * 74 + 60;
  ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(47,38,56,.6)'; ctx.font = `30px ${fam}`;
  ctx.fillText(`——《${s.s}》`, px + pw - 50, yy);
  ctx.textAlign = 'left'; ctx.fillStyle = ink; ctx.font = `32px ${fam}`;
  ml.forEach((l, i) => ctx.fillText(l, px + 50, yy + 60 + i * 48));
  el.forEach((l, i) => ctx.fillText(l, px + 50, yy + 60 + ml.length * 48 + 20 + i * 48));
  y = sTop + sH;

  // 第三塊：今日塔羅
  if (card) {
    y += 36;
    const tTop = y, cw = 220, ch = 352, tx = px + 50 + cw + 44, tw = pw - (tx - px) - 50;
    ctx.font = `30px ${fam}`;
    const tl = wrap(ctx, v.r ? card.rvM : card.upM, tw);
    const tH = Math.max(ch + 80, 80 + 60 + 56 + tl.length * 46 + 30);
    ctx.fillStyle = '#fff'; rr(ctx, px, tTop, pw, tH, 34); ctx.fill();
    try {
      const img = await svgImage(TAROT.face(v.i), cw * 2, ch * 2);
      ctx.save();
      if (v.r) { ctx.translate(px + 50 + cw, tTop + 40 + ch); ctx.rotate(Math.PI); ctx.drawImage(img, 0, 0, cw, ch); }
      else ctx.drawImage(img, px + 50, tTop + 40, cw, ch);
      ctx.restore();
    } catch (err) {}
    ctx.fillStyle = e.c; rr(ctx, tx, tTop + 40, 180, 52, 26); ctx.fill();
    ctx.fillStyle = e.d; ctx.textAlign = 'center'; ctx.font = `30px ${fam}`;
    ctx.fillText('今日塔羅', tx + 90, tTop + 76);
    ctx.textAlign = 'left'; ctx.fillStyle = ink; ctx.font = `44px ${fam}`;
    ctx.fillText(`${card.n}・${v.r ? '逆位' : '正位'}`, tx, tTop + 150);
    ctx.fillStyle = 'rgba(47,38,56,.6)'; ctx.font = `28px ${fam}`;
    ctx.fillText((v.r ? card.rv : card.up).join('・'), tx, tTop + 200);
    ctx.fillStyle = ink; ctx.font = `30px ${fam}`;
    tl.forEach((l, i) => ctx.fillText(l, tx, tTop + 256 + i * 46));
    y = tTop + tH;
  }
  y += 90;
  const H = y;

  // 合成：底色＋點點，再貼上內容
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const o = out.getContext('2d');
  o.fillStyle = e.c; o.fillRect(0, 0, W, H);
  o.fillStyle = 'rgba(47,38,56,.08)';
  for (let yy2 = 20; yy2 < H; yy2 += 44) for (let x = 20; x < W; x += 44) { o.beginPath(); o.arc(x, yy2, 3, 0, 7); o.fill(); }
  o.fillStyle = 'rgba(0,0,0,.08)'; rr(o, px + 8, pageTop + 56, pw - 16, pageH, 34); o.fill();
  o.drawImage(cv, 0, 0, W, H, 0, 0, W, H);
  o.fillStyle = 'rgba(47,38,56,.55)'; o.font = `28px ${fam}`; o.textAlign = 'center';
  o.fillText('每日一撕', cx, H - 36);
  return new Promise(ok => out.toBlob(ok, 'image/png'));
}

// 分享連結：每天有專屬網址，LINE 會顯示當天日曆頁的預覽圖（?ref=share 讓統計看得出是分享進來的）
const SITE = location.origin + location.pathname.replace(/index\.html$/, '');
const hasOG = d => typeof OG_RANGE !== 'undefined' && ymd(d) >= OG_RANGE[0] && ymd(d) <= OG_RANGE[1];
const shareURL = d => SITE + (hasOG(d) ? `d/${ymd(d)}.html` : '') + '?ref=share';
const ogImage = d => SITE + (hasOG(d) ? `img/og/${ymd(d)}.jpg` : 'img/og.png');
function shareText(d) {
  const e = entry(d);
  return `${+d === +today ? '今天' : `${d.getMonth() + 1}/${d.getDate()}`}的一撕：「${e.text}」\n點開看今日經句，抽一張今日塔羅 👉 ${shareURL(d)}`;
}
function share() {
  $('shareTitle').textContent = +view === +today ? '分享今天的一撕' : `分享 ${view.getMonth() + 1}/${view.getDate()} 的一撕`;
  $('ogImg').src = ogImage(view);
  $('imgBox').hidden = true;
  $('shareDlg').showModal();
}
function flash(btn, msg, back) {
  btn.textContent = msg;
  setTimeout(() => (btn.textContent = back), 2500);
}
function shareLink() {
  const text = shareText(view);
  const btn = $('shareLink');
  if (navigator.share) {
    navigator.share({ text }).then(() => { track('share-link', '分享連結'); $('shareDlg').close(); }, err => {
      if (err.name !== 'AbortError') copyLink(text, btn);
    });
  } else copyLink(text, btn);
}
function copyLink(text, btn) {
  const done = ok => { flash(btn, ok ? '已複製 ✓ 到 LINE 貼上吧' : '複製失敗', '分享連結（LINE 推薦）'); if (ok) track('share-link-copy', '複製分享連結'); };
  if (legacyCopy(text, $('shareDlg'))) return done(true);
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => done(true), () => done(false));
  else done(false);
}
async function shareImage() {
  const btn = $('shareImage');
  btn.disabled = true;
  try {
    const blob = await makeImage(view);
    const file = new File([blob], `每日一撕-${ymd(view)}.png`, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); track('share', '分享圖片'); $('shareDlg').close(); return; }
      catch (err) { if (err.name === 'AbortError') return; }
    }
    const img = $('shareImg');
    if (img.src) URL.revokeObjectURL(img.src);
    img.src = URL.createObjectURL(blob);
    $('imgBox').hidden = false;
    track('share-image', '開啟分享圖');
  } finally {
    btn.disabled = false;
  }
}

// ---- 放到桌面 ----
// 「放到桌面」裡的預覽：做一個迷你主畫面，讓人一眼看懂裝好後的樣子
function installPreview() {
  const fake = n => Array.from({ length: n }, () => '<div><i></i>&nbsp;</div>').join('');
  $('mockApps').innerHTML = fake(2) + '<div><img src="img/icon-180.png" alt="">每日一撕</div>' + fake(1);
  $('mockApps2').innerHTML = '';
  const e = entry(today);
  $('mockWidget').innerHTML = `${DRESS.svg(e.cat, today, e.c)}<div><div class="wd">${today.getMonth() + 1}/${today.getDate()} 週${WEEK[today.getDay()]}・今日${e.name}</div><div class="wq">${esc(e.text)}</div></div>`;
}
function tab(name) {
  document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === name));
  document.querySelectorAll('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== name);
}
// iPhone Safari 只允許「按下的當下」寫入剪貼簿，所以先把程式下載好，按下時同步複製
let widgetText = null, widgetLoad = null;
function loadWidget() {
  if (!widgetLoad) widgetLoad = fetch('widget.js', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(); return r.text(); })
    .then(t => (widgetText = t))
    .catch(e => { widgetLoad = null; throw e; });
  return widgetLoad;
}
function legacyCopy(text, host) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px';
  host.appendChild(ta);
  ta.focus();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) {}
  ta.remove();
  return ok;
}
function copyResult(ok) {
  const b = $('copyWidget');
  clearTimeout(copyResult.t);
  b.textContent = ok ? '已複製 ✓ 去 Scriptable 貼上吧' : '複製失敗，請再按一次';
  track(ok ? 'copy-widget' : 'copy-widget-fail', ok ? '複製小工具' : '複製小工具失敗');
  copyResult.t = setTimeout(() => (b.textContent = '複製小工具程式'), 3500);
}
function copyWidget() {
  const host = $('installDlg');
  if (widgetText) {
    if (legacyCopy(widgetText, host)) return copyResult(true);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(widgetText).then(() => copyResult(true), () => copyResult(false));
      return;
    }
    return copyResult(false);
  }
  // 還沒下載好：用 ClipboardItem 帶 Promise，Safari 會保留這次按下的授權
  $('copyWidget').textContent = '準備中…';
  try {
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      const blob = loadWidget().then(t => new Blob([t], { type: 'text/plain' }));
      navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]).then(() => copyResult(true), () => copyResult(false));
      return;
    }
  } catch (e) {}
  loadWidget().then(() => $('copyWidget').textContent = '好了，再按一次複製', () => copyResult(false));
}

$('tear').addEventListener('click', () => tear());
$('prev').addEventListener('click', prev);
$('share').addEventListener('click', share);
$('shareLink').addEventListener('click', shareLink);
$('shareImage').addEventListener('click', shareImage);
$('install').addEventListener('click', () => { installPreview(); tab('app'); $('installDlg').showModal(); loadWidget().catch(() => {}); track('install-open', '打開放到桌面說明'); });
$('copyWidget').addEventListener('click', copyWidget);
document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => tab(b.dataset.tab)));
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dl => dl.addEventListener('click', e => { if (e.target === dl) dl.close(); }));
addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); tear(); }
  if (e.key === 'ArrowLeft') prev();
});

// 過了午夜再回到 App：停在昨天那頁，等使用者自己撕
function refreshDay() {
  const t = midnight(new Date());
  if (+t === +today) return;
  today = t;
  view = store.get() === ymd(today) ? today : add(today, -1);
  render();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshDay(); });

// 啟動：今天還沒撕過，就先停在昨天那頁
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
if (standalone) $('install').hidden = true;
view = store.get() === ymd(today) ? today : add(today, -1);
render();

if ('serviceWorker' in navigator && self === top) {
  // 有新版接手時自動重新整理一次，馬上看到最新內容
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded || document.querySelector('dialog[open]')) return;
    reloaded = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
}

// ===== 撕完後提示「放到桌面」 =====
// 第一次撕完、塔羅翻開後提示；按「下次再說」3 天後再提醒一次，最多 2 次；已從桌面打開的人不顯示
const A2 = (() => {
  const KEY = 'meiri-yisi:a2hs';
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { n: 0 }; } catch (e) { return { n: 0 }; } };
  const set = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
  return { get, set };
})();
const UA = navigator.userAgent;
const isIOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = /Android/i.test(UA);
const inLine = /\bLine\//i.test(UA);
const inFB = /FBAN|FBAV|FB_IAB|Instagram/i.test(UA);
let bip = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); bip = e; });
addEventListener('appinstalled', () => { A2.set({ ...A2.get(), done: true }); hideA2HS(); track('a2hs-installed', '已安裝到主畫面'); });

const key = (svg, t = '') => `<span class="key"><svg viewBox="0 0 24 24">${svg}</svg>${t}</span>`;
const K_MENU = '<path d="M5 7h14M5 12h14M5 17h14"/>';
const K_SHARE = '<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M8 11H6v10h12V11h-2"/>';
const K_ADD = '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>';
const K_DOTS = '<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>';

function a2hsEligible() {
  if (standalone || !(isIOS || isAndroid)) return false;
  const st = A2.get();
  if (st.done || st.n >= 2) return false;
  if (st.n === 0) return true;
  return (today - midnight(new Date(st.last + 'T00:00'))) / 864e5 >= 3;
}
function maybeA2HS() {
  if (!a2hsEligible() || document.querySelector('dialog[open]')) return;
  const st = A2.get();
  A2.set({ n: (st.n || 0) + 1, last: ymd(today) });
  const e = entry(today);
  $('a2hsArt').innerHTML = DRESS.svg(e.cat, today, e.c);
  const steps = $('a2hsSteps');
  let kind, go, goText, p, list = '';
  if (inLine) {
    kind = 'line';
    p = 'LINE 裡沒辦法放到桌面，先用瀏覽器打開這一頁，再照著做就好。';
    goText = '用瀏覽器打開';
    go = () => { location.href = SITE + '?openExternalBrowser=1&ref=a2hs'; };
  } else if (inFB) {
    kind = 'fb';
    p = '臉書裡沒辦法放到桌面，先換到瀏覽器：';
    list = `<li>點右上角 ${key(K_DOTS)} 或「⋯」</li><li>選「在外部瀏覽器中開啟」，再撕一次就會看到教學</li>`;
    goText = '知道了';
    go = hideA2HS;
  } else if (isAndroid && bip) {
    kind = 'android';
    p = '把我放到桌面，每天點一下就是新的一頁。';
    goText = '加到主畫面';
    go = async () => {
      const ev = bip; bip = null; hideA2HS();
      try {
        ev.prompt();
        const c = await ev.userChoice;
        track(c.outcome === 'accepted' ? 'a2hs-accept' : 'a2hs-cancel', c.outcome === 'accepted' ? '同意加到主畫面' : '取消加到主畫面');
        if (c.outcome === 'accepted') A2.set({ ...A2.get(), done: true });
      } catch (err) {}
    };
  } else if (isAndroid) {
    kind = 'android-manual';
    p = '把我放到桌面，每天點一下就是新的一頁：';
    list = `<li>點右上角 ${key(K_DOTS)}</li><li>選「加到主畫面」或「安裝應用程式」</li>`;
    goText = '知道了';
    go = hideA2HS;
  } else {
    kind = 'ios';
    p = '把我放到桌面，每天點一下就是新的一頁：';
    list = `<li>點網址列左邊 ${key(K_MENU)} → ${key(K_SHARE, '分享')}</li><li>選 ${key(K_ADD, '加入主畫面')}</li>`;
    goText = '看圖文教學';
    go = () => { hideA2HS(); installPreview(); tab('app'); $('installDlg').showModal(); loadWidget().catch(() => {}); track('a2hs-guide', '從提示打開教學'); };
  }
  $('a2hsP').textContent = p;
  steps.innerHTML = list;
  steps.hidden = !list;
  $('a2hsGo').textContent = goText;
  $('a2hsGo').onclick = () => { if (kind === 'line') track('a2hs-line', '從 LINE 換瀏覽器'); go(); };
  const box = $('a2hs');
  box.hidden = false;
  void box.offsetWidth;
  box.classList.add('on');
  track('a2hs-show/' + kind, '顯示放到桌面提示');
}
function hideA2HS() {
  const box = $('a2hs');
  box.classList.remove('on');
  setTimeout(() => { box.hidden = true; }, 350);
}
const later = () => { hideA2HS(); track('a2hs-later', '下次再說'); };
$('a2hsLater').addEventListener('click', later);
$('a2hsX').addEventListener('click', later);
}
