// 每日換裝：依日期決定角色的帽子、眼鏡、圍巾、背景小物，節日自動換裝。
// 純邏輯、不碰 DOM：App 用它組 SVG，桌面小工具用同一份邏輯疊 PNG，所以兩邊永遠長一樣。
const DRESS = (() => {
  const K = '#3a2f45';
  const sw = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

  // 每個配件：vb = 自己的座標框 [x, y, w, h]；帽子以「帽緣中央」為原點、寬約 100
  const PARTS = {
    // ---- 帽子 ----
    party:  { vb: [-30, -72, 60, 76], svg: `<path d="M-24 0L0-62 24 0z" fill="#7ad7f0" ${sw}/><path d="M-15-22l15 8 15-8M-8-42l8 5 8-5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cy="-64" r="7" fill="#ff6b81" ${sw}/>` },
    beanie: { vb: [-44, -62, 88, 66], svg: `<path d="M-36 0q0-46 36-46T36 0z" fill="#ff7a7a" ${sw}/><path d="M-18-40v30M0-46v36M18-40v30" stroke="#e85c5c" stroke-width="3" stroke-linecap="round"/><rect x="-40" y="-12" width="80" height="15" rx="7.5" fill="#fff" ${sw}/><circle cy="-50" r="9" fill="#fff" ${sw}/>` },
    straw:  { vb: [-52, -42, 104, 52], svg: `<ellipse cy="-2" rx="48" ry="9" fill="#f3c969" ${sw}/><path d="M-26-4q0-32 26-32T26-4z" fill="#f7d77e" ${sw}/><path d="M-25-12h50" stroke="#ff6b6b" stroke-width="7"/>` },
    crown:  { vb: [-34, -44, 68, 48], svg: `<path d="M-28 0v-30l14 14L0-38l14 22 14-14V0z" fill="#ffd23f" ${sw}/><circle cx="0" cy="-10" r="4.5" fill="#ff6b81"/><circle cx="-16" cy="-8" r="3.5" fill="#6cc4ff"/><circle cx="16" cy="-8" r="3.5" fill="#6cc4ff"/>` },
    bow:    { vb: [-38, -34, 76, 38], svg: `<path d="M0-14C-12-32-34-28-32-14S-12 2 0-14zM0-14c12-18 34-14 32 0S12 2 0-14z" fill="#ff8fb8" ${sw}/><circle cy="-14" r="7" fill="#ff5c9a" ${sw}/>` },
    flower: { vb: [-26, -48, 52, 52], svg: `<path d="M0 0v-14" stroke="#4caf50" stroke-width="5" stroke-linecap="round"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.sin(a * Math.PI / 180) * 11).toFixed(1)}" cy="${(-26 - Math.cos(a * Math.PI / 180) * 11).toFixed(1)}" r="8.5" fill="#fff" ${sw}/>`).join('')}<circle cy="-26" r="7" fill="#ffcc33" ${sw}/>` },
    sprout: { vb: [-30, -46, 60, 50], svg: `<path d="M0 0q2-18 0-28" fill="none" stroke="#4caf50" stroke-width="5" stroke-linecap="round"/><path d="M0-26q-6-16-24-14 2 16 24 14zM0-28q8-16 24-12-4 16-24 12z" fill="#7bd389" ${sw}/>` },
    cap:    { vb: [-36, -40, 86, 46], svg: `<path d="M-30 0q0-34 30-34T30 0z" fill="#4dabf7" ${sw}/><path d="M18-2q22-6 28 2l-2 4H14z" fill="#339af0" ${sw}/><circle cy="-34" r="4" fill="#fff" ${sw}/>` },
    santa:  { vb: [-42, -60, 92, 66], svg: `<path d="M-30 0c4-36 30-58 60-40l-6 8c-14-8-22 6-12 32z" fill="#e5484d" ${sw}/><rect x="-38" y="-10" width="76" height="15" rx="7.5" fill="#fff" ${sw}/><circle cx="34" cy="-36" r="8" fill="#fff" ${sw}/>` },
    witch:  { vb: [-52, -76, 104, 84], svg: `<ellipse cy="-2" rx="48" ry="8" fill="#6b4fa3" ${sw}/><path d="M-22-4L4-70 22-4z" fill="#7d5fb8" ${sw}/><path d="M-20-14h40" stroke="#ff9f43" stroke-width="7"/>` },
    pomelo: { vb: [-40, -62, 80, 66], svg: `<path d="M-34 2q0-44 34-44T34 2z" fill="#cfe57a" ${sw}/><path d="M-20-20q4 6 10 0M6-28q4 6 10 0M-4-12q4 6 10 0" fill="none" stroke="#a3c24a" stroke-width="3" stroke-linecap="round"/><path d="M0-42v-8" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M0-48q10-12 22-6-8 12-22 6z" fill="#5cb85c" ${sw}/>` },
    mandarin: { vb: [-38, -46, 76, 50], svg: `<path d="M-32 0q0-34 32-34T32 0z" fill="#3a2f45" ${sw}/><path d="M-31-6h62" stroke="#ffcc33" stroke-width="5"/>3a2f45" stroke-width="0"/>#3a2f45" stroke-width="0"/><circle cy="-36" r="7" fill="#e5484d" ${sw}/>` },
    // ---- 眼鏡：以兩眼中點為原點，兩眼相距 40 ----
    shades: { vb: [-38, -14, 76, 28], svg: `<rect x="-36" y="-11" width="30" height="21" rx="9" fill="#2f2638" ${sw}/><rect x="6" y="-11" width="30" height="21" rx="9" fill="#2f2638" ${sw}/><path d="M-6-4q6-5 12 0" fill="none" ${sw}/><path d="M-30-6l8 0M12-6l8 0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>` },
    round:  { vb: [-36, -16, 72, 32], svg: `<circle cx="-19" r="13" fill="#fff" fill-opacity=".25" ${sw}/><circle cx="19" r="13" fill="#fff" fill-opacity=".25" ${sw}/><path d="M-6-2q6-5 12 0" fill="none" ${sw}/>` },
    hearts: { vb: [-38, -16, 76, 32], svg: `<path d="M-20 12c-14-8-18-14-16-20 2-6 10-6 16 0 6-6 14-6 16 0 2 6-2 12-16 20zM20 12C6 4 2-2 4-8c2-6 10-6 16 0 6-6 14-6 16 0 2 6-2 12-16 20z" fill="#ff5c8a" ${sw}/><path d="M-4-2h8" ${sw}/>` },
    // ---- 圍巾：以脖子中央為原點 ----
    scarf:  { vb: [-50, -12, 100, 48], svg: `<rect x="-44" y="-9" width="88" height="18" rx="9" fill="#ff6b6b" ${sw}/><rect x="14" y="0" width="16" height="32" rx="6" fill="#ff6b6b" ${sw}/><path d="M-30-9v18M-12-9v18M6-9v18M18 14h8M18 22h8" stroke="#fff" stroke-width="3.5"/>` },
    // ---- 背景小物：以中心為原點，約 24 寬 ----
    sparkle: { vb: [-13, -13, 26, 26], svg: `<path d="M0-11l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffe066" ${sw}/>` },
    heart:  { vb: [-13, -12, 26, 24], svg: `<path d="M0 9C-10 3-12-2-11-6c2-5 8-5 11 0 3-5 9-5 11 0 1 4-1 9-11 15z" fill="#ff6b8b" ${sw}/>` },
    note:   { vb: [-12, -13, 24, 26], svg: `<path d="M-4 6V-9l11-3v14" fill="none" ${sw}/><ellipse cx="-7" cy="6" rx="4.5" ry="3.5" fill="${K}"/><ellipse cx="4" cy="3" rx="4.5" ry="3.5" fill="${K}"/>` },
    star:   { vb: [-13, -13, 26, 26], svg: `<path d="M0-11l3.3 6.8 7.4 1-5.4 5.2 1.3 7.4L0 5.8l-6.6 3.6 1.3-7.4-5.4-5.2 7.4-1z" fill="#ffd43b" ${sw}/>` },
    cloud:  { vb: [-16, -11, 32, 22], svg: `<path d="M-10 7a6 6 0 0 1 0-12 8 8 0 0 1 15-2 6 6 0 0 1 5 14z" fill="#fff" ${sw}/>` },
    sun:    { vb: [-14, -14, 28, 28], svg: `<path d="M0-12v4M0 8v4M-12 0h4M8 0h4M-8.5-8.5l3 3M5.5 5.5l3 3M-8.5 8.5l3-3M5.5-5.5l3-3" stroke="#ff9f43" stroke-width="3" stroke-linecap="round"/><circle r="6" fill="#ffd43b" ${sw}/>` },
    drop:   { vb: [-10, -13, 20, 26], svg: `<path d="M0-10q8 10 6 15a6 6 0 0 1-12 0q-2-5 6-15z" fill="#74c0fc" ${sw}/>` },
    blossom:{ vb: [-13, -13, 26, 26], svg: `${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.sin(a * Math.PI / 180) * 5.5).toFixed(1)}" cy="${(-Math.cos(a * Math.PI / 180) * 5.5).toFixed(1)}" r="4.5" fill="#ffb3c6" ${sw}/>`).join('')}<circle r="3" fill="#ffd43b"/>` },
    leaf:   { vb: [-12, -12, 24, 24], svg: `<path d="M-8 8C-10-6 0-10 9-9 10 2 4 10-8 8z" fill="#ff922b" ${sw}/><path d="M-8 8l9-9" ${sw}/>` },
    snow:   { vb: [-12, -12, 24, 24], svg: `<path d="M0-10v20M-8.7-5l17.4 10M-8.7 5L8.7-5" stroke="#74c0fc" stroke-width="3.5" stroke-linecap="round"/><circle r="2.5" fill="#fff" ${sw}/>` },
    bubble: { vb: [-11, -11, 22, 22], svg: `<circle r="8" fill="#e7f5ff" fill-opacity=".6" ${sw}/><path d="M-4-3a5 5 0 0 1 3-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>` },
    confetti:{ vb: [-14, -14, 28, 28], svg: `<rect x="-11" y="-9" width="6" height="10" rx="2" fill="#ff6b81" transform="rotate(-20)"/><rect x="2" y="-11" width="6" height="10" rx="2" fill="#4dabf7" transform="rotate(25)"/><rect x="-4" y="3" width="6" height="10" rx="2" fill="#ffd43b" transform="rotate(10)"/><circle cx="9" cy="8" r="3" fill="#7bd389"/>` },
    envelope:{ vb: [-10, -13, 20, 26], svg: `<rect x="-8" y="-11" width="16" height="22" rx="3" fill="#e5484d" ${sw}/><circle cy="-2" r="3.5" fill="#ffcc33"/>` },
    zongzi: { vb: [-13, -12, 26, 24], svg: `<path d="M0-10L11 9H-11z" fill="#69db7c" ${sw}/><path d="M-6 0h12" stroke="#c48a4a" stroke-width="3"/>` },
    moon:   { vb: [-12, -12, 24, 24], svg: `<path d="M3-10a10 10 0 1 0 7 15A8 8 0 0 1 3-10z" fill="#ffe066" ${sw}/>` },
    pumpkin:{ vb: [-13, -13, 26, 26], svg: `<ellipse cy="2" rx="10" ry="8" fill="#ff922b" ${sw}/><path d="M0-6v-5" ${sw}/><path d="M-4-4q-2 6 0 13M4-4q2 6 0 13" fill="none" stroke="${K}" stroke-width="2"/>` },
    gift:   { vb: [-12, -13, 24, 26], svg: `<rect x="-9" y="-4" width="18" height="14" rx="2" fill="#4dabf7" ${sw}/><path d="M0-4v14M-9 2h18" stroke="#ff6b6b" stroke-width="3"/><path d="M0-4c-6-8-10-2 0 0 10-2 6-8 0 0" fill="none" stroke="#ff6b6b" stroke-width="3" stroke-linecap="round"/>` },
    balloon:{ vb: [-10, -14, 20, 30], svg: `<path d="M0 6q-2 4 1 9" fill="none" stroke="${K}" stroke-width="2"/><ellipse cy="-4" rx="8" ry="10" fill="#ff6b81" ${sw}/>` }
  };

  // 各角色的配件位置（200×200 座標）：帽子、眼鏡、脖子、背景小物可放的位置
  const ANCHOR = {
    bai:  { hat: [100, 70, 0.9], face: [100, 124, 1.05], neck: [100, 166, 0.92], slots: [[26, 44], [174, 44], [16, 100], [186, 100], [50, 24], [150, 22]] },
    gan:  { hat: [100, 70, 0.9], face: [100, 118, 1.2], neck: [100, 166, 0.96], slots: [[26, 42], [174, 42], [16, 96], [186, 94], [50, 24], [150, 22]] },
    yan:  { hat: [100, 108, 0.66], face: [100, 147, 0.95], neck: null, slots: [[30, 74], [170, 64], [60, 44], [140, 36], [100, 28], [186, 100]] },
    zhi:  { hat: [100, 70, 0.66], face: [100, 122, 0.95], neck: null, slots: [[28, 52], [172, 46], [20, 112], [180, 112], [52, 24], [150, 24]] },
    nuan: { hat: [100, 74, 0.86], face: [100, 120, 1], neck: null, slots: [[26, 44], [174, 44], [16, 100], [186, 100], [50, 24], [150, 24]] },
    li:   { hat: [100, 72, 0.86], face: [100, 134, 1.05], neck: null, slots: [[26, 44], [174, 40], [16, 100], [50, 22], [150, 20]] }
  };

  const SEASON = {
    winter: { hats: { beanie: 4, cap: 1, crown: 1, party: 1, bow: 1, sprout: 1 }, decor: { snow: 4, sparkle: 2, star: 2, cloud: 1, heart: 1, note: 1 }, scarf: 0.7, shades: 0.1 },
    spring: { hats: { flower: 4, sprout: 3, bow: 2, cap: 1, crown: 1, party: 1 }, decor: { blossom: 4, sparkle: 2, bubble: 1, drop: 1, note: 1, heart: 1, cloud: 1 }, scarf: 0, shades: 0.15 },
    summer: { hats: { straw: 4, cap: 3, flower: 1, crown: 1, bow: 1, party: 1 }, decor: { sun: 3, bubble: 3, drop: 1, cloud: 1, star: 1, sparkle: 1, note: 1 }, scarf: 0, shades: 0.35 },
    autumn: { hats: { cap: 3, beanie: 1, crown: 1, bow: 1, sprout: 1, party: 1, straw: 1 }, decor: { leaf: 4, cloud: 2, note: 1, star: 1, sparkle: 1, moon: 1 }, scarf: 0.15, shades: 0.15 }
  };

  // 農曆節日（國曆日期，已用農曆表核對）
  const LUNAR = {
    2026: { cny: '02-17', duanwu: '06-19', zhongqiu: '09-25' },
    2027: { cny: '02-06', duanwu: '06-09', zhongqiu: '09-15' },
    2028: { cny: '01-26', duanwu: '05-28', zhongqiu: '10-03' },
    2029: { cny: '02-13', duanwu: '06-16', zhongqiu: '09-22' },
    2030: { cny: '02-03', duanwu: '06-05', zhongqiu: '09-12' }
  };
  const HOLIDAY = {
    newyear:   { name: '元旦', hat: 'party', decor: ['confetti', 'sparkle'] },
    cnyEve:    { name: '除夕', hat: 'mandarin', decor: ['envelope', 'confetti'] },
    cny:       { name: '春節', hat: 'mandarin', decor: ['envelope', 'sparkle'] },
    valentine: { name: '情人節', face: 'hearts', decor: ['heart'] },
    children:  { name: '兒童節', hat: 'party', decor: ['balloon', 'confetti'] },
    mother:    { name: '母親節', hat: 'flower', decor: ['heart', 'blossom'] },
    duanwu:    { name: '端午節', hat: 'straw', decor: ['zongzi'] },
    father:    { name: '父親節', hat: 'crown', decor: ['heart', 'star'] },
    zhongqiu:  { name: '中秋節', hat: 'pomelo', decor: ['moon', 'star'] },
    halloween: { name: '萬聖節', hat: 'witch', decor: ['pumpkin', 'star'] },
    xmasEve:   { name: '平安夜', hat: 'santa', decor: ['snow', 'star'], scarf: true },
    xmas:      { name: '聖誕節', hat: 'santa', decor: ['gift', 'snow'], scarf: true },
    nye:       { name: '跨年', hat: 'party', decor: ['confetti', 'star'] }
  };
  const pad = n => String(n).padStart(2, '0');

  function holiday(d) {
    const y = d.getFullYear(), md = `${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const fixed = { '01-01': 'newyear', '02-14': 'valentine', '04-04': 'children', '08-08': 'father', '10-31': 'halloween', '12-24': 'xmasEve', '12-25': 'xmas', '12-31': 'nye' };
    const L = LUNAR[y];
    if (L) {
      if (md === L.duanwu) return HOLIDAY.duanwu;
      if (md === L.zhongqiu) return HOLIDAY.zhongqiu;
      const c = new Date(y, +L.cny.slice(0, 2) - 1, +L.cny.slice(3));
      const diff = Math.round((d - c) / 864e5);
      if (diff === -1) return HOLIDAY.cnyEve;
      if (diff >= 0 && diff <= 2) return HOLIDAY.cny;
    }
    if (fixed[md]) return HOLIDAY[fixed[md]];
    // 母親節：五月第二個星期日
    if (d.getMonth() === 4 && d.getDay() === 0 && d.getDate() > 7 && d.getDate() <= 14) return HOLIDAY.mother;
    return null;
  }

  // 今天由誰出場：節日和每月 1 號換白饅頭，其他天是語錄風格的主角
  const who = (cat, d) => (d.getDate() === 1 || holiday(d)) ? 'bai' : cat;

  function rng(seed) {
    return () => {
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (w, r) => {
    const ks = Object.keys(w);
    let x = r() * ks.reduce((s, k) => s + w[k], 0);
    for (const k of ks) if ((x -= w[k]) < 0) return k;
    return ks[ks.length - 1];
  };
  const season = m => (m === 11 || m <= 1) ? 'winter' : m <= 4 ? 'spring' : m <= 7 ? 'summer' : 'autumn';
  const place = (part, x, y, s) => {
    const [vx, vy, vw, vh] = PARTS[part].vb;
    return { part, rect: [x + vx * s, y + vy * s, vw * s, vh * s] };
  };

  // 回傳由下而上的圖層：circle（背景圓）或 part（配件，含在 200×200 裡的位置）
  function layout(cat, d) {
    const r = rng(d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate());
    const S = SEASON[season(d.getMonth())];
    const w = who(cat, d), A = ANCHOR[w];
    const h = holiday(d);
    const layers = [];

    // 背景
    const bg = r();
    if (bg < 0.4) layers.push({ type: 'circle', cx: 100, cy: 116, r: 72 + r() * 14, a: 0.45 });
    else if (bg < 0.65) {
      layers.push({ type: 'circle', cx: 92 + r() * 16, cy: 118, r: 70, a: 0.4 });
      layers.push({ type: 'circle', cx: r() < 0.5 ? 40 : 160, cy: 52 + r() * 20, r: 16 + r() * 8, a: 0.55 });
    } else if (bg < 0.82) {
      const n = 14, rot = r() * Math.PI;
      for (let i = 0; i < n; i++) {
        const a = rot + i * 2 * Math.PI / n;
        layers.push({ type: 'circle', cx: 100 + Math.cos(a) * 86, cy: 112 + Math.sin(a) * 80, r: 4.5, a: 0.75 });
      }
    }

    // 背景小物
    const slots = A.slots.slice();
    for (let i = slots.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [slots[i], slots[j]] = [slots[j], slots[i]]; }
    const kinds = h && h.decor ? h.decor : null;
    const count = 2 + (r() < 0.5 ? 1 : 0);
    const same = r() < 0.5 ? pick(S.decor, r) : null;
    for (let i = 0; i < count; i++) {
      const k = kinds ? kinds[i % kinds.length] : same || pick(S.decor, r);
      const [x, y] = slots[i];
      layers.push(place(k, x, y, 0.85 + r() * 0.4));
    }

    layers.push({ type: 'body', who: w });

    // 圍巾
    const wantScarf = h && h.scarf ? true : r() < S.scarf;
    if (A.neck && wantScarf) layers.push(place('scarf', ...A.neck));

    // 眼鏡
    let face = h && h.face ? h.face : null;
    if (!face) { const f = r(); face = f < S.shades ? 'shades' : f < S.shades + 0.15 ? 'round' : null; }
    if (face) layers.push(place(face, ...A.face));

    // 帽子
    let hat = h && h.hat ? h.hat : null;
    if (!hat && r() > 0.25) hat = pick(S.hats, r);
    if (hat) layers.push(place(hat, ...A.hat));

    return layers;
  }

  // 組成完整 SVG（App 用）
  // opts.anim：加上動畫用的分組（bgl 背景、pb 後方道具、mc 角色本體＋配件、pf 前方道具）
  function svg(cat, d, tint, opts) {
    const layers = layout(cat, d);
    const draw = l => {
      if (l.type === 'circle') return `<circle cx="${l.cx.toFixed(1)}" cy="${l.cy.toFixed(1)}" r="${l.r.toFixed(1)}" fill="${tint}" fill-opacity="${l.a}"/>`;
      if (l.type === 'body') return (typeof MASCOT_BODY !== 'undefined') ? MASCOT_BODY[l.who] : '';
      const [x, y, w, h] = l.rect.map(v => v.toFixed(2));
      return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${PARTS[l.part].vb.join(' ')}" overflow="visible">${PARTS[l.part].svg}</svg>`;
    };
    if (opts && opts.anim) {
      const b = layers.findIndex(l => l.type === 'body');
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" overflow="visible"><g class="bgl">${layers.slice(0, b).map(draw).join('')}</g><g class="pb"></g><g class="mc">${layers.slice(b).map(draw).join('')}</g><g class="pf"></g></svg>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${layers.map(draw).join('')}</svg>`;
  }

  return { PARTS, layout, svg, holiday, who };
})();
