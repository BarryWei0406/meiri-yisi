// 角色小劇場：依當天語錄（acts.js）挑一段約 6 秒的三幕劇情（開場 → 轉折 → 結尾＋對白）
const ANIM = (() => {
  const K = '#3a2f45';
  const sw = `stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  // 饅頭家族各角色頭頂（t）與臉（f）的大約高度
  const GEO = { bai: { t: 64, f: 124 }, gan: { t: 56, f: 116 }, yan: { t: 100, f: 146 }, zhi: { t: 54, f: 122 }, nuan: { t: 56, f: 120 }, li: { t: 66, f: 134 } };
  const DUR = 6200;

  // ---- 小道具 ----
  const star = (x, y, r, fill = '#ffd43b') => `<path d="M${x} ${y - r}l${r * .3} ${r * .7} ${r * .7} ${r * .3}-${r * .7} ${r * .3}-${r * .3} ${r * .7}-${r * .3}-${r * .7}-${r * .7}-${r * .3} ${r * .7}-${r * .3}z" fill="${fill}" ${sw}/>`;
  const heart = (x, y, s, fill = '#ff6b81') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-9 0-10-6-6-9s7 0 6 2c-1-2 2-5 6-2s3 9-6 15z" fill="${fill}" ${sw}/>`;
  const drop = (x, y, s, fill = '#74c0fc') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-7q6 8 5 11a5 5 0 0 1-10 0q-1-3 5-11z" fill="${fill}" ${sw}/>`;
  const txt = (x, y, s, t, fill = K) => `<text x="${x}" y="${y}" font-family="Fredoka,Huninn,sans-serif" font-weight="700" font-size="${s}" fill="${fill}" text-anchor="middle">${t}</text>`;
  const cloud = (x, y, s, fill = '#dee2e6') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-18 8a8 8 0 0 1 2-15 11 11 0 0 1 21-3 9 9 0 0 1 13 8 7 7 0 0 1-1 10z" fill="${fill}" ${sw}/>`;
  const note = (x, y, s, fill = '#845ef7') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M4-12v14" ${sw}/><path d="M4-12l8 3v5l-8-3z" fill="${fill}" ${sw}/><ellipse cx="0" cy="3" rx="5" ry="4" fill="${fill}" ${sw}/></g>`;
  const coin = (x, y, wings) => `<g transform="translate(${x} ${y})">${wings ? `<path d="M-13-2q-6-8-12-4 6 2 8 8zM13-2q6-8 12-4-6 2-8 8z" fill="#fff" ${sw}/>` : ''}<circle r="9" fill="#ffd43b" ${sw}/>${txt(0, 4, 11, '$', '#8a6500')}</g>`;
  const sun = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(Math.cos(a) * 15).toFixed(1)} ${(Math.sin(a) * 15).toFixed(1)}L${(Math.cos(a) * 22).toFixed(1)} ${(Math.sin(a) * 22).toFixed(1)}" stroke="#ff922b" stroke-width="3.5" stroke-linecap="round"/>`; }).join('')}<circle r="11" fill="#ffd43b" ${sw}/></g>`;
  const dust = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="#dee2e6"/><circle cx="${x + 11}" cy="${y + 2}" r="4" fill="#dee2e6"/>`;

  // 可動的元件：data-k 給時間軸找；o 是旋轉/縮放中心
  const k = (name, svg, o = 'center') => `<g data-k="${name}" style="transform-box:fill-box;transform-origin:${o};opacity:0">${svg}</g>`;
  // 時間軸：[毫秒, transform, 透明度]，沒寫的沿用上一格
  const show = (t1, t2) => [[0, 'scale(0)', 0], [t1, 'scale(1.15)', 1], [t1 + 200, 'none', 1], [t2 || DUR - 400, 'none', 1], [DUR, 'scale(.9)', 0]];

  // ---- 29 段劇情 ----
  const S = {
    sleep: g => ({
      f: k('pc', `<g transform="translate(160 172)"><rect x="-17" y="-24" width="34" height="22" rx="3" fill="#e9ecef" ${sw}/><path d="M-22-2h44l-4 6h-36z" fill="#adb5bd" ${sw}/></g>`) +
        [0, 1, 2].map(i => k('z' + i, txt(140 + i * 13, g.t + 2 - i * 12, 14 + i * 5, 'z', '#5b4f8a'))).join(''),
      t: [['pc', show(300)],
        ['mc', [[0, 'none'], [400, 'translateY(-3px)'], [700, 'none'], [1000, 'translateY(-3px)'], [1300, 'none'], [2200, 'rotate(6deg)'], [2500, 'none'], [3100, 'rotate(10deg)'], [3400, 'rotate(2deg)'], [4000, 'rotate(14deg) scale(1.03,.95)'], [5800, 'rotate(14deg) scale(1.05,.93)'], [DUR, 'none']]],
        ...[0, 1, 2].map(i => ['z' + i, [[0, 'translateY(6px)', 0], [4000 + i * 300, 'translateY(6px)', 0], [4300 + i * 300, 'none', 1], [5900, 'translateY(-6px)', 1], [DUR, 'translateY(-10px)', 0]]])],
      s: ['再五分鐘…', '我沒睡，在充電', '眼睛自己閉上的']
    }),
    sweat: g => ({
      f: k('note', note(150, g.t, 1)) + k('paper', `<g transform="translate(160 ${g.t + 20}) rotate(8)"><rect x="-17" y="-20" width="34" height="40" rx="3" fill="#fff" ${sw}/><path d="M-10-10h20M-10-3h14" stroke="#adb5bd" stroke-width="2.4" stroke-linecap="round"/>${txt(0, 14, 10, '今天!', '#e5484d')}</g>`) +
        [0, 1, 2].map(i => k('dr' + i, drop([58, 146, 152][i], g.t + [22, 26, 40][i], .9))).join(''),
      t: [['note', [[0, 'scale(0)', 0], [300, 'none', 1], [1600, 'translateY(-8px)', 1], [1900, 'translateY(-12px)', 0]]],
        ['mc', [[0, 'none'], [500, 'rotate(-4deg)'], [1000, 'rotate(4deg)'], [1500, 'none'], [2300, 'none'], [2450, 'translateY(-10px)'], [2700, 'none'],
          ...Array.from({ length: 12 }, (_, i) => [2900 + i * 230, `translateX(${i % 2 ? 3 : -3}px)`]), [DUR, 'none']]],
        ['paper', [[0, 'translateY(-90px)', 0], [1800, 'translateY(-90px)', 0], [1900, 'translateY(-90px)', 1], [2300, 'none', 1], [2400, 'translateY(-4px)', 1], [2500, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ...[0, 1, 2].map(i => ['dr' + i, [[0, 'none', 0], [2900 + i * 450, 'none', 0], [3000 + i * 450, 'none', 1], [4300 + i * 450, 'translateY(26px)', 0], [DUR, 'translateY(26px)', 0]]])],
      s: ['完了完了', '我先確認一下…', '沒問題（發抖）']
    }),
    coffee: g => ({
      f: k('cup', `<g transform="translate(166 150)"><path d="M-11-10h22l-3 22h-16z" fill="#fff" ${sw}/><path d="M11-6q8 0 7 7t-9 5" fill="none" ${sw}/></g>`) +
        [0, 1].map(i => k('st' + i, `<path d="M${161 + i * 8} 134q-4-6 0-10t0-10" fill="none" stroke="#adb5bd" stroke-width="2.6" stroke-linecap="round"/>`)).join('') +
        [0, 1, 2].map(i => k('sp' + i, star([44, 156, 100][i], [g.t + 10, g.t - 4, g.t - 22][i], 7))).join(''),
      t: [['mc', [[0, 'none'], [600, 'scale(1.03,.9)'], [2000, 'scale(1.04,.88)'], [2700, 'scale(1.04,.88) rotate(-4deg)'], [3300, 'rotate(-8deg)'], [3800, 'rotate(-8deg)'], [4100, 'translateY(-18px) scale(.96,1.06)'], [4400, 'none'], [4600, 'translateY(-10px)'], [4800, 'none'], [DUR, 'none']]],
        ['cup', [[0, 'translateX(60px)', 0], [1500, 'translateX(60px)', 0], [1600, 'translateX(60px)', 1], [2300, 'none', 1], [3300, 'translateX(-16px) rotate(-30deg)', 1], [3800, 'translateX(-16px) rotate(-30deg)', 1], [4100, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ...[0, 1].map(i => ['st' + i, [[0, 'none', 0], [2400 + i * 300, 'translateY(6px)', 0], [2700 + i * 300, 'none', 1], [3300, 'translateY(-10px)', 0], [DUR, 'translateY(-10px)', 0]]]),
        ...[0, 1, 2].map(i => ['sp' + i, [[0, 'scale(0)', 0], [4100 + i * 150, 'scale(0)', 0], [4350 + i * 150, 'scale(1.2) rotate(20deg)', 1], [5800, 'scale(1)', 1], [DUR, 'scale(0)', 0]]])],
      s: ['活過來了！', '續命成功', '再來一杯']
    }),
    money: g => ({
      f: [0, 1, 2].map(i => k('c' + i, coin(150 + i * 6, 172 - i * 9, false))).join('') +
        [0, 1, 2].map(i => k('w' + i, `<g transform="translate(${150 + i * 6} ${172 - i * 9})"><path d="M-13-2q-6-8-12-4 6 2 8 8zM13-2q6-8 12-4-6 2-8 8z" fill="#fff" ${sw}/></g>`)).join('') +
        k('ht', heart(60, g.t + 6, 1)) + k('ds', dust(130, 180)),
      t: [['mc', [[0, 'none'], [500, 'rotate(-5deg)'], [1000, 'rotate(5deg)'], [1500, 'rotate(-5deg)'], [2000, 'none'], [3000, 'translateY(-8px)'], [3300, 'none'], [3800, 'translateX(14px) rotate(-8deg)'], [4200, 'translateX(18px) rotate(-55deg)'], [5200, 'translateX(18px) rotate(-55deg)'], [5700, 'none'], [DUR, 'none']]],
        ['ht', [[0, 'scale(0)', 0], [400, 'scale(1.2)', 1], [1800, 'translateY(-14px)', 1], [2200, 'translateY(-20px)', 0]]],
        ...[0, 1, 2].map(i => ['c' + i, [[0, 'scale(0)', 0], [200 + i * 200, 'scale(1.2)', 1], [400 + i * 200, 'none', 1], [2200 + i * 300, 'none', 1], [3800 + i * 300, `translate(${30 + i * 8}px,-110px) rotate(25deg)`, 1], [4200 + i * 300, `translate(${36 + i * 8}px,-130px)`, 0], [DUR, 'none', 0]]]),
        ...[0, 1, 2].map(i => ['w' + i, [[0, 'none', 0], [2200 + i * 300, 'scaleX(0)', 0], [2500 + i * 300, 'none', 1], [3800 + i * 300, `translate(${30 + i * 8}px,-110px) rotate(25deg)`, 1], [4200 + i * 300, `translate(${36 + i * 8}px,-130px)`, 0], [DUR, 'none', 0]]]),
        ['ds', [[0, 'none', 0], [4200, 'scale(.4)', 0], [4500, 'scale(1.2)', 1], [5200, 'scale(1.4) translateX(10px)', 0], [DUR, 'none', 0]]]],
      s: ['我的錢…', '錢錢不要走', '月底又到了']
    }),
    eat: g => ({
      f: k('food', `<g transform="translate(158 168)"><path d="M-20-6h40a20 16 0 0 1-40 0z" fill="#fff" ${sw}/><path d="M-14-6q4-8 10-2 4-8 10-2 4-6 9 0" fill="#ffd8a8" ${sw}/></g>`) +
        [0, 1].map(i => k('st' + i, `<path d="M${152 + i * 10} 150q-4-6 0-10t0-10" fill="none" stroke="#adb5bd" stroke-width="2.6" stroke-linecap="round"/>`)).join('') +
        [0, 1, 2].map(i => k('cr' + i, `<circle cx="${140 + i * 10}" cy="${150 - i * 6}" r="2.5" fill="#e8c39e"/>`)).join('') +
        [0, 1].map(i => k('sp' + i, star([46, 160][i], [g.t + 6, g.t - 10][i], 7))).join('') + k('ht', heart(56, g.t + 30, .9)),
      t: [['mc', [[0, 'none'], [500, 'rotate(-6deg)'], [1100, 'rotate(6deg)'], [1600, 'none'], [2100, 'translateY(-16px) scale(.96,1.05)'], [2400, 'none'], [2700, 'translateY(-12px)'], [3000, 'none'],
          ...Array.from({ length: 6 }, (_, i) => [3200 + i * 200, i % 2 ? 'rotate(4deg) translateY(2px)' : 'rotate(-2deg)']), [4600, 'scale(1.1,1.02)'], [5800, 'scale(1.1,1.02)'], [DUR, 'none']]],
        ['food', [[0, 'translateY(-120px)', 0], [1400, 'translateY(-120px)', 0], [1500, 'translateY(-120px)', 1], [1900, 'none', 1], [2000, 'translateY(-4px)', 1], [2100, 'none', 1], [3200, 'none', 1], [4400, 'scale(.5)', 1], [4600, 'scale(.3)', 0], [DUR, 'none', 0]]],
        ...[0, 1].map(i => ['st' + i, [[0, 'none', 0], [2100 + i * 300, 'translateY(6px)', 0], [2400 + i * 300, 'none', 1], [3200, 'translateY(-10px)', 0], [DUR, 'none', 0]]]),
        ...[0, 1, 2].map(i => ['cr' + i, [[0, 'none', 0], [3300 + i * 300, 'none', 1], [3800 + i * 300, 'translate(-6px,20px)', 0], [DUR, 'none', 0]]]),
        ...[0, 1].map(i => ['sp' + i, [[0, 'scale(0)', 0], [4600 + i * 200, 'scale(0)', 0], [4850 + i * 200, 'scale(1.2) rotate(20deg)', 1], [5800, 'scale(1)', 1], [DUR, 'scale(0)', 0]]]),
        ['ht', [[0, 'scale(0)', 0], [4700, 'scale(0)', 0], [5000, 'scale(1.2)', 1], [5800, 'translateY(-10px)', 1], [DUR, 'translateY(-14px)', 0]]]],
      s: ['好吃！', '再一碗', '明天再減肥']
    }),
    love: g => ({
      f: k('h0', heart(20, g.t + 10, 1.3)) + [1, 2, 3, 4].map(i => k('h' + i, heart([150, 58, 166, 100][i - 1], g.t + [14, 20, -6, g.t > 80 ? -26 : -14][i - 1], [1, .8, .8, .9][i - 1], ['#ff6b81', '#ff8fab', '#f06595', '#ff6b81'][i - 1]))).join(''),
      t: [['h0', [[0, 'scale(0)', 0], [300, 'none', 1], [1000, 'translate(20px,-10px)', 1], [1700, 'translate(44px,4px)', 1], [2400, 'translate(70px,30px) scale(.6)', 1], [2600, 'translate(78px,38px) scale(.2)', 0], [DUR, 'none', 0]]],
        ['mc', [[0, 'none'], [800, 'rotate(-4deg)'], [1600, 'rotate(-8deg)'], [2500, 'none'], [2650, 'scale(1.08,.92)'], [2850, 'translateY(-14px)'], [3100, 'none'], [3600, 'rotate(-6deg)'], [4100, 'rotate(6deg)'], [4600, 'rotate(-6deg)'], [5100, 'rotate(6deg)'], [5600, 'none'], [DUR, 'none']]],
        ...[1, 2, 3, 4].map(i => [`h${i}`, [[0, 'scale(0)', 0], [2700 + i * 180, 'scale(0)', 0], [2950 + i * 180, 'scale(1.2)', 1], [3200 + i * 180, 'none', 1], [5800, 'translateY(-16px)', 1], [DUR, 'translateY(-20px)', 0]]])],
      s: ['謝謝你', '愛你喔', '你最棒了']
    }),
    cheer: g => ({
      f: [0, 1, 2].map(i => k('dr' + i, drop([60, 144, 150][i], g.t + [26, 20, 34][i], .8))).join('') +
        [0, 1, 2].map(i => k('ln' + i, `<path d="M${[100, 56, 144][i]} ${Math.max(g.t - 22, 10)}l${[0, -6, 6][i]}-12" stroke="#ff922b" stroke-width="4" stroke-linecap="round"/>`)).join('') +
        [0, 1, 2].map(i => k('sp' + i, star([36, 168, 160][i], [g.t + 20, g.t + 10, 160][i], 8))).join(''),
      t: [['mc', [[0, 'none'], [800, 'scale(1.06,.9)'], [1600, 'scale(1.12,.82)'], [2400, 'scale(1.14,.8)'], [2700, 'translateY(-34px) scale(.92,1.1)'], [3100, 'translateY(-38px)'], [3500, 'none'], [3650, 'scale(1.1,.9)'], [3900, 'none'], [4300, 'translateY(-14px) rotate(-6deg)'], [4600, 'none'], [DUR, 'none']]],
        ...[0, 1, 2].map(i => ['dr' + i, [[0, 'none', 0], [900 + i * 350, 'none', 1], [2300, 'translateY(14px)', 0], [DUR, 'none', 0]]]),
        ...[0, 1, 2].map(i => ['ln' + i, [[0, 'scale(0)', 0], [2700 + i * 80, 'scale(0)', 0], [2900 + i * 80, 'scale(1.2)', 1], [3500, 'none', 1], [3800, 'none', 0], [DUR, 'none', 0]]]),
        ...[0, 1, 2].map(i => ['sp' + i, [[0, 'scale(0)', 0], [3500 + i * 200, 'scale(0)', 0], [3750 + i * 200, 'scale(1.2) rotate(20deg)', 1], [5800, 'scale(1)', 1], [DUR, 'scale(0)', 0]]])],
      s: ['衝啊！', '我可以的！', '今天也要贏']
    }),
    sparkle: g => ({
      f: k('mir', `<g transform="translate(170 150)"><ellipse rx="16" ry="22" fill="#e7f5ff" ${sw}/><path d="M-6-10q4-6 10-4" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M0 22v12M-8 34h16" ${sw}/></g>`) +
        [0, 1, 2, 3].map(i => k('sp' + i, star([40, 160, 30, 100][i], [g.t + 4, g.t - 8, 150, Math.max(g.t - 24, 12)][i], [8, 9, 6, 7][i], '#fff3bf'))).join(''),
      t: [['mir', [[0, 'translateX(50px)', 0], [400, 'translateX(50px)', 0], [500, 'translateX(50px)', 1], [1100, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ['mc', [[0, 'none'], [1300, 'rotate(5deg)'], [2000, 'rotate(5deg) translateX(4px)'], [2400, 'rotate(-3deg)'], [2800, 'rotate(5deg)'], [3200, 'none'], [3500, 'translateY(-10px) rotate(-4deg)'], [3800, 'scale(1.06) rotate(-6deg)'], [5800, 'scale(1.06) rotate(-6deg)'], [DUR, 'none']]],
        ...[0, 1, 2, 3].map(i => ['sp' + i, [[0, 'scale(0)', 0], [3400 + i * 250, 'scale(0)', 0], [3650 + i * 250, 'scale(1.3) rotate(30deg)', 1], [4100 + i * 250, 'scale(.8)', 1], [4500 + i * 250, 'scale(1.2)', 1], [5800, 'scale(1)', 1], [DUR, 'scale(0)', 0]]])],
      s: ['今天也很美', '閃閃發亮', '我真不錯']
    }),
    rain: g => {
      const y = Math.max(g.t - 30, 14);
      return {
        b: k('sun', sun(160, y, 1)),
        f: k('cl', cloud(104, y, 1.6)) + [0, 1, 2, 3, 4].map(i => k('r' + i, drop(84 + i * 9, y + 16, .55))).join('') + k('note', note(150, g.t + 10, .9)) +
          k('umb', `<g transform="translate(100 ${y + 14})"><path d="M-40 10a40 26 0 0 1 80 0q-10-6-20 0-10-6-20 0-10-6-20 0-10-6-20 0z" fill="#ff8fab" ${sw}/><path d="M0 10v-30" ${sw}/></g>`, '50% 100%'),
        t: [['sun', [[0, 'scale(0)', 0], [200, 'none', 1], [2000, 'rotate(40deg)', 1], [2600, 'rotate(50deg)', 0], [DUR, 'none', 0]]],
          ['note', [[0, 'scale(0)', 0], [500, 'none', 1], [1800, 'translateY(-10px)', 1], [2100, 'translateY(-14px)', 0], [DUR, 'none', 0]]],
          ['mc', [[0, 'none'], [500, 'rotate(-5deg)'], [1000, 'rotate(5deg)'], [1500, 'rotate(-5deg)'], [2000, 'none'], [3000, 'scale(1.04,.9)'], [3800, 'scale(1.06,.86)'], [4200, 'none'], [4500, 'translateY(-8px)'], [4800, 'none'], [DUR, 'none']]],
          ['cl', [[0, 'translateX(-130px)', 0], [1600, 'translateX(-130px)', 0], [1700, 'translateX(-130px)', 1], [2500, 'none', 1], [4100, 'none', 1], [4500, 'translateX(80px)', 0], [DUR, 'none', 0]]],
          ...[0, 1, 2, 3, 4].map(i => ['r' + i, [[0, 'none', 0], [2600 + i * 120, 'none', 1], [3200 + i * 120, 'translateY(30px)', 0], [3300 + i * 120, 'none', 1], [3900 + i * 120, 'translateY(30px)', 0], [DUR, 'none', 0]]]),
          ['umb', [[0, 'scale(0)', 0], [4000, 'scale(0)', 0], [4300, 'scale(1.15)', 1], [4500, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]]],
        s: ['還好有帶傘', '雨總會停的', '今天先這樣']
      };
    },
    cry: g => ({
      f: [0, 1, 2, 3].map(i => k('t' + i, drop(i % 2 ? 122 : 78, g.f + 6, .75 + (i > 1 ? .15 : 0)))).join('') + k('cl', cloud(150, Math.max(g.t - 20, 16), .9, '#adb5bd')) +
        k('ht', heart(40, g.t + 30, 1.2)) + k('ht2', heart(160, g.t + 20, .8, '#ff8fab')),
      t: [['cl', [[0, 'scale(0)', 0], [400, 'none', 1], [3800, 'none', 1], [4200, 'scale(0)', 0], [DUR, 'none', 0]]],
        ['mc', [[0, 'none'], [800, 'scale(1.02,.96)'], [1600, 'scale(1.04,.9)'], ...Array.from({ length: 8 }, (_, i) => [1900 + i * 220, `scale(1.04,.9) translateX(${i % 2 ? 1.5 : -1.5}px)`]), [3900, 'scale(1.04,.9)'], [4500, 'translateY(-8px)'], [4800, 'none'], [DUR, 'none']]],
        ...[0, 1, 2, 3].map(i => ['t' + i, [[0, 'none', 0], [1300 + i * 500, 'scale(.4)', 0], [1500 + i * 500, 'none', 1], [2400 + i * 500, 'translateY(30px)', 0], [DUR, 'none', 0]]]),
        ['ht', [[0, 'translateX(-30px)', 0], [3700, 'translateX(-30px)', 0], [3800, 'translateX(-30px)', 1], [4300, 'none', 1], [4500, 'scale(1.2)', 1], [4700, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ['ht2', [[0, 'scale(0)', 0], [4400, 'scale(0)', 0], [4700, 'scale(1.2)', 1], [5800, 'translateY(-10px)', 1], [DUR, 'none', 0]]]],
      s: ['哭一下就好', '沒事的', '抱抱自己']
    }),
    angry: g => ({
      f: k('msg', `<g transform="translate(160 ${g.t + 10})"><rect x="-20" y="-14" width="40" height="26" rx="6" fill="#fff" ${sw}/>${txt(0, 5, 14, '!!', '#e5484d')}</g>`) +
        k('mk', `<path transform="translate(58 ${g.t + 4})" d="M-10-3q4-1 5-7M3-10q1 4 7 5M10 3q-4 1-5 7M-3 10q-1-4-7-5" fill="none" stroke="#e5484d" stroke-width="3.6" stroke-linecap="round"/>`) +
        [0, 1].map(i => k('pf' + i, cloud(i ? 156 : 44, g.t + 40, .5, '#fff'))).join(''),
      t: [['msg', [[0, 'scale(0)', 0], [800, 'scale(0)', 0], [1100, 'scale(1.2)', 1], [1250, 'none', 1], [1400, 'rotate(-8deg)', 1], [1550, 'rotate(8deg)', 1], [1700, 'none', 1], [3800, 'none', 1], [4100, 'scale(0)', 0], [DUR, 'none', 0]]],
        ['mc', [[0, 'none'], [1100, 'none'], [1400, 'translateY(-8px)'], [1700, 'none'], ...Array.from({ length: 10 }, (_, i) => [1900 + i * 180, `translateX(${i % 2 ? 3 : -3}px) scale(1.03,.97)`]), [3900, 'none'], [4500, 'scale(1.08,1.04)'], [5100, 'none'], [DUR, 'none']]],
        ['mk', [[0, 'scale(0)', 0], [1800, 'scale(0)', 0], [2000, 'scale(1.3)', 1], [2300, 'none', 1], [2600, 'scale(1.2)', 1], [2900, 'none', 1], [3800, 'none', 1], [4100, 'scale(0)', 0], [DUR, 'none', 0]]],
        ...[0, 1].map(i => ['pf' + i, [[0, 'none', 0], [2100 + i * 300, 'scale(.5)', 0], [2400 + i * 300, 'none', 1], [3400, 'translateY(-20px) scale(1.3)', 0], [DUR, 'none', 0]]])],
      s: ['深呼吸…', '收到（咬牙）', '好的呢～']
    }),
    think: g => ({
      f: [0, 1, 2].map(i => k('q' + i, txt([140, 158, 60][i], [g.t + 2, g.t - 14, g.t + 4][i], [18, 24, 20][i], '?', '#4dabf7'))).join('') +
        k('dts', `<g transform="translate(100 ${Math.max(g.t - 20, 14)})">${[-10, 0, 10].map(x => `<circle cx="${x}" r="3" fill="${K}"/>`).join('')}</g>`),
      t: [['mc', [[0, 'none'], [600, 'rotate(-6deg)'], [1600, 'rotate(-6deg)'], [2200, 'rotate(6deg)'], [3200, 'rotate(6deg)'], [3800, 'rotate(-3deg)'], [4300, 'scale(1.05,.95)'], [4600, 'translateY(-6px)'], [4900, 'none'], [DUR, 'none']]],
        ...[0, 1, 2].map(i => ['q' + i, [[0, 'scale(0)', 0], [700 + i * 900, 'scale(0)', 0], [950 + i * 900, 'scale(1.3)', 1], [1150 + i * 900, 'none', 1], [4100, 'none', 1], [4600, 'translateY(30px) rotate(40deg)', 0], [DUR, 'none', 0]]]),
        ['dts', [[0, 'none', 0], [4600, 'none', 0], [4800, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]]],
      s: ['算了，不想了', '好難喔', '想不出來…']
    }),
    idea: g => {
      const y = Math.max(g.t - 30, 18);
      return {
        f: [0, 1].map(i => k('q' + i, txt(i ? 150 : 56, g.t + 4, 20, '?', '#4dabf7'))).join('') +
          k('bulb', `<g transform="translate(100 ${y})"><path d="M-10 4a13 13 0 1 1 20 0q-3 4-3 8h-14q0-4-3-8z" fill="#fff" ${sw}/><path d="M-6 16h12M-4 21h8" ${sw}/></g>`) +
          k('lit', `<g transform="translate(100 ${y})"><path d="M-10 4a13 13 0 1 1 20 0q-3 4-3 8h-14q0-4-3-8z" fill="#ffe066" ${sw}/><path d="M-6 16h12M-4 21h8" ${sw}/><path d="M-24-8l-7-4M24-8l7-4M0-22v-8M-18-20l-5-5M18-20l5-5" stroke="#ffd43b" stroke-width="3.5" stroke-linecap="round"/></g>`) +
          [0, 1].map(i => k('sp' + i, star(i ? 164 : 36, g.t + 30, 7))).join(''),
        t: [['mc', [[0, 'none'], [500, 'rotate(-5deg)'], [1500, 'rotate(5deg)'], [2400, 'rotate(-5deg)'], [2900, 'none'], [3100, 'translateY(-20px) scale(.95,1.06)'], [3400, 'none'], [3700, 'translateY(-14px)'], [4000, 'none'], [DUR, 'none']]],
          ...[0, 1].map(i => ['q' + i, [[0, 'scale(0)', 0], [400 + i * 700, 'scale(1.3)', 1], [600 + i * 700, 'none', 1], [2700, 'none', 1], [2900, 'scale(0)', 0], [DUR, 'none', 0]]]),
          ['bulb', [[0, 'scale(0)', 0], [1800, 'scale(0)', 0], [2100, 'none', 1], [2700, 'none', 1], [2800, 'none', 0], [DUR, 'none', 0]]],
          ['lit', [[0, 'none', 0], [2700, 'none', 0], [2800, 'scale(1.25)', 1], [3000, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
          ...[0, 1].map(i => ['sp' + i, [[0, 'scale(0)', 0], [3100 + i * 200, 'scale(0)', 0], [3350 + i * 200, 'scale(1.2) rotate(20deg)', 1], [5800, 'none', 1], [DUR, 'scale(0)', 0]]])],
        s: ['我知道了！', '有靈感了', '就是這個！']
      };
    },
    clock: g => ({
      f: k('ck', `<g transform="translate(160 ${g.t + 6})"><circle r="17" fill="#fff" ${sw}/><path d="M0 0h8" ${sw}/><circle r="2" fill="${K}"/></g>`) +
        k('hand', `<path d="M160 ${g.t + 6}v-12" ${sw}/>`, `160px ${g.t + 6}px`) +
        k('ring', `<path d="M${136} ${g.t - 8}l-6-5M${184} ${g.t - 8}l6-5M${138} ${g.t + 22}l-6 3M${182} ${g.t + 22}l6 3" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/>`) +
        [0, 1].map(i => k('dr' + i, drop(i ? 146 : 58, g.t + 26, .8))).join(''),
      t: [['ck', show(300)], ['hand', [[0, 'none', 0], [300, 'none', 1], [2000, 'rotate(180deg)', 1], [3600, 'rotate(1260deg)', 1], [5800, 'rotate(1440deg)', 1], [DUR, 'rotate(1440deg)', 0]]],
        ['mc', [[0, 'none'], [800, 'rotate(4deg)'], [1600, 'none'], [2200, 'rotate(6deg)'], ...Array.from({ length: 6 }, (_, i) => [2600 + i * 200, `translateX(${i % 2 ? 3 : -3}px)`]), [3800, 'none'], [4000, 'translateY(-26px) scale(.94,1.08)'], [4300, 'none'], [4500, 'translateY(-12px)'], [4700, 'none'], [DUR, 'none']]],
        ['ring', [[0, 'none', 0], [3800, 'none', 0], [3900, 'scale(1.2)', 1], [4100, 'none', 0], [4200, 'scale(1.2)', 1], [4400, 'none', 0], [4500, 'scale(1.2)', 1], [4800, 'none', 0], [DUR, 'none', 0]]],
        ...[0, 1].map(i => ['dr' + i, [[0, 'none', 0], [2600 + i * 400, 'none', 1], [3600 + i * 400, 'translateY(24px)', 0], [DUR, 'none', 0]]])],
      s: ['來不及了！', '再一下下就好', '時間去哪了？']
    }),
    phone: g => ({
      f: k('ph', `<g transform="translate(164 ${g.t + 20}) rotate(10)"><rect x="-11" y="-18" width="22" height="36" rx="5" fill="#4dabf7" ${sw}/><rect x="-7" y="-12" width="14" height="20" rx="2" fill="#e7f5ff"/></g>`) +
        ['1', '5', '99+'].map((n, i) => k('bd' + i, `<g transform="translate(176 ${g.t + 2})"><rect x="${-8 - i * 4}" y="-8" width="${16 + i * 8}" height="16" rx="8" fill="#e5484d"/>${txt(0, 4, 11, n, '#fff')}</g>`)).join('') +
        k('vb', `<path d="M144 ${g.t + 8}l-6-3M144 ${g.t + 20}h-7M144 ${g.t + 32}l-6 3" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`),
      t: [['ph', [[0, 'scale(0)', 0], [400, 'scale(1.15)', 1], [600, 'none', 1], ...Array.from({ length: 8 }, (_, i) => [900 + i * 120, `rotate(${i % 2 ? 8 : -8}deg)`, 1]), [1900, 'none', 1], [4000, 'none', 1], [4600, 'translate(-40px,30px) rotate(-150deg) scale(.6)', 1], [5000, 'translate(-40px,34px) rotate(-180deg) scale(.6)', 0], [DUR, 'none', 0]]],
        ...[0, 1, 2].map(i => ['bd' + i, [[0, 'scale(0)', 0], [1000 + i * 900, 'scale(0)', 0], [1200 + i * 900, 'scale(1.3)', 1], [1400 + i * 900, 'none', 1], [i < 2 ? 1900 + i * 900 : 4000, 'none', 1], [i < 2 ? 2000 + i * 900 : 4200, 'none', 0], [DUR, 'none', 0]]]),
        ['vb', [[0, 'none', 0], [900, 'none', 1], [1900, 'none', 1], [2000, 'none', 0], [2100, 'none', 1], [3800, 'none', 1], [3900, 'none', 0], [DUR, 'none', 0]]],
        ['mc', [[0, 'none'], [1000, 'translateY(-6px)'], [1200, 'none'], [2100, 'rotate(4deg)'], [3000, 'rotate(6deg) scale(1.03,.95)'], [3800, 'rotate(6deg) scale(1.03,.95)'], [4300, 'rotate(-4deg)'], [4900, 'scale(1.1,.86)'], [5800, 'scale(1.1,.86)'], [DUR, 'none']]]],
      s: ['手機你休息', '先不要看', '已讀不回']
    }),
    battery: g => ({
      f: k('bat', `<g transform="translate(160 ${g.t + 6})"><rect x="-18" y="-10" width="34" height="20" rx="4" fill="#fff" ${sw}/><rect x="17" y="-4" width="4" height="8" rx="1" fill="${K}"/></g>`) +
        [0, 1, 2].map(i => k('lv' + i, `<rect x="${146 + i * 10}" y="${g.t + 1}" width="8" height="10" rx="1.5" fill="${['#e5484d', '#ffd43b', '#69db7c'][i]}"/>`)).join('') +
        k('plug', `<g transform="translate(160 ${g.t + 34})"><path d="M-4-8l-6 10h8l-4 10 12-14h-8l4-6z" fill="#ffd43b" ${sw}/></g>`),
      t: [['bat', show(300)],
        ...[0, 1, 2].map(i => ['lv' + i, [[0, 'none', 0], [400, 'none', 1], [i === 2 ? 1300 : i === 1 ? 2200 : 3000, 'none', 1], [i === 2 ? 1400 : i === 1 ? 2300 : 3100, 'none', i === 0 ? .2 : 0], ...(i === 0 ? [[3300, 'none', 1], [3500, 'none', .2], [3700, 'none', 1], [3900, 'none', .2]] : []), [i === 0 ? 4300 : 4600 + i * 400, 'none', i === 0 ? 1 : 0], [i === 0 ? 4400 : 4700 + i * 400, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]]),
        ['mc', [[0, 'none'], [1400, 'scale(1.03,.95)'], [2300, 'scale(1.06,.9)'], [3100, 'scale(1.1,.82) rotate(4deg)'], [4100, 'scale(1.1,.82) rotate(4deg)'], [5200, 'scale(1.02,.97)'], [5600, 'translateY(-6px)'], [5900, 'none'], [DUR, 'none']]],
        ['plug', [[0, 'scale(0)', 0], [3900, 'scale(0)', 0], [4200, 'scale(1.3)', 1], [4400, 'none', 1], [4700, 'scale(1.15)', 1], [5000, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]]],
      s: ['充電中…', '電量 1%', '讓我躺一下']
    }),
    melt: g => ({
      b: k('sun', sun(162, Math.max(g.t - 26, 18), .9)) + k('pud', `<ellipse cx="100" cy="186" rx="70" ry="8" fill="#d0ebff" stroke="${K}" stroke-width="2"/>`),
      f: [0, 1].map(i => k('dr' + i, drop(i ? 146 : 56, g.t + 30, .8))).join('') + k('wv', `<path d="M30 168q8-6 16 0t16 0M138 168q8-6 16 0t16 0" fill="none" stroke="#74c0fc" stroke-width="2.6" stroke-linecap="round"/>`),
      t: [['sun', [[0, 'scale(0)', 0], [300, 'none', 1], [5800, 'rotate(90deg)', 1], [DUR, 'rotate(90deg)', 0]]],
        ...[0, 1].map(i => ['dr' + i, [[0, 'none', 0], [700 + i * 400, 'none', 1], [1700 + i * 400, 'translateY(24px)', 0], [DUR, 'none', 0]]]),
        ['mc', [[0, 'none'], [1000, 'scale(1.02,.97)'], [2000, 'scale(1.08,.88)'], [3000, 'scale(1.16,.74)'], [3800, 'scale(1.26,.6)'], [5800, 'scale(1.28,.58)'], [DUR, 'none']]],
        ['pud', [[0, 'scaleX(.2)', 0], [2000, 'scaleX(.3)', 1], [3800, 'scaleX(1)', 1], [5800, 'scaleX(1.05)', 1], [DUR, 'none', 0]]],
        ['wv', [[0, 'none', 0], [3800, 'none', 0], [4200, 'none', 1], [4700, 'translateY(-4px)', 1], [5200, 'none', 1], [5800, 'translateY(-4px)', 1], [DUR, 'none', 0]]]],
      s: ['不想動…', '我融化了', '躺平最舒服']
    }),
    dizzy: g => {
      const cy = Math.max(g.t - 8, 20);
      return {
        f: `<g data-k="orb" style="transform-origin:100px ${cy}px;opacity:0">${[0, 1, 2].map(i => { const a = i * 2.094; return `<g transform="translate(${(100 + Math.cos(a) * 44).toFixed(1)} ${(cy + Math.sin(a) * 14).toFixed(1)})"><rect x="-8" y="-10" width="16" height="20" rx="2" fill="#fff" ${sw}/><path d="M-4-4h8M-4 1h6" stroke="#adb5bd" stroke-width="2"/></g>`; }).join('')}</g>` +
          `<g data-k="orb2" style="transform-origin:100px ${cy}px;opacity:0">${[0, 1, 2].map(i => { const a = i * 2.094; return star((100 + Math.cos(a) * 34).toFixed(1), (cy + Math.sin(a) * 10).toFixed(1), 7); }).join('')}</g>`,
        t: [['orb', [[0, 'none', 0], [300, 'none', 1], [1800, 'rotate(360deg)', 1], [3000, 'rotate(900deg)', 1], [3600, 'rotate(1260deg)', 1], [3800, 'rotate(1300deg) scale(1.3)', 0], [DUR, 'none', 0]]],
          ['mc', [[0, 'none'], [1000, 'rotate(-3deg)'], [1800, 'rotate(3deg)'], [2300, 'rotate(-8deg)'], [2800, 'rotate(8deg)'], [3300, 'rotate(-10deg)'], [3800, 'rotate(10deg)'], [4300, 'rotate(-8deg)'], [4900, 'rotate(6deg)'], [5500, 'rotate(-4deg)'], [DUR, 'none']]],
          ['orb2', [[0, 'none', 0], [3700, 'none', 0], [3900, 'none', 1], [5800, 'rotate(720deg)', 1], [DUR, 'rotate(760deg)', 0]]]],
        s: ['頭好暈…', '改到第五版了', '我是誰？']
      };
    },
    music: g => ({
      f: [0, 1, 2, 3].map(i => k('n' + i, note([150, 52, 168, 34][i], g.t + [16, 20, -4, 50][i], [1, .9, .85, .8][i], ['#845ef7', '#f06595', '#20c997', '#fab005'][i]))).join('') +
        [0, 1].map(i => k('sp' + i, star(i ? 170 : 30, i ? 150 : 140, 6))).join(''),
      t: [['mc', [[0, 'none'], [600, 'rotate(-4deg)'], [1200, 'rotate(4deg)'], [1800, 'rotate(-6deg)'], [2400, 'rotate(6deg)'], [2700, 'translateY(-12px) rotate(-6deg)'], [3000, 'none'], [3300, 'translateY(-12px) rotate(6deg)'], [3600, 'none'], [3900, 'translateY(-18px) rotate(-10deg)'], [4200, 'scaleX(-1) translateY(-18px)'], [4500, 'scaleX(-1)'], [4800, 'scaleX(-1) translateY(-10px)'], [5100, 'none'], [DUR, 'none']]],
        ...[0, 1, 2, 3].map(i => ['n' + i, [[0, 'translateY(8px)', 0], [300 + i * 700, 'translateY(8px)', 0], [600 + i * 700, 'none', 1], [5800, 'translateY(-20px) rotate(10deg)', 1], [DUR, 'translateY(-24px)', 0]]]),
        ...[0, 1].map(i => ['sp' + i, [[0, 'scale(0)', 0], [3900 + i * 300, 'scale(0)', 0], [4100 + i * 300, 'scale(1.2)', 1], [5800, 'none', 1], [DUR, 'scale(0)', 0]]])],
      s: ['下班囉～', '週末萬歲！', '啦啦啦～']
    }),
    sun: g => ({
      b: k('sun', sun(160, Math.max(g.t - 20, 22), 1.3)),
      f: [0, 1, 2].map(i => k('sp' + i, star([40, 120, 30][i], [g.t + 4, Math.max(g.t - 30, 14), 150][i], 7, '#fff3bf'))).join(''),
      t: [['sun', [[0, 'translateY(120px)', 0], [300, 'translateY(120px)', 0], [400, 'translateY(120px)', 1], [2200, 'none', 1], [2400, 'scale(1.1)', 1], [2600, 'none', 1], [5800, 'rotate(60deg)', 1], [DUR, 'rotate(60deg)', 0]]],
        ['mc', [[0, 'scale(1.02,.94)'], [1200, 'scale(1.03,.92)'], [2200, 'scale(1.03,.92)'], [2800, 'scale(.94,1.1)'], [3500, 'scale(.92,1.12)'], [3900, 'none'], [4200, 'translateY(-14px)'], [4500, 'none'], [4800, 'translateY(-10px)'], [5100, 'none'], [DUR, 'none']]],
        ...[0, 1, 2].map(i => ['sp' + i, [[0, 'scale(0)', 0], [2600 + i * 250, 'scale(0)', 0], [2850 + i * 250, 'scale(1.2) rotate(20deg)', 1], [5800, 'scale(1)', 1], [DUR, 'scale(0)', 0]]])],
      s: ['早安！', '新的一天', '今天會很好']
    }),
    grow: g => ({
      f: k('seed', `<ellipse cx="166" cy="182" rx="5" ry="3.5" fill="#a0522d" ${sw}/>`) +
        k('stem', `<path d="M166 184v-34" stroke="#2f9e44" stroke-width="3.5" stroke-linecap="round"/><path d="M166 168q-14-2-14-14 12 0 14 14zM166 162q12-2 13-14-12 1-13 14z" fill="#8ce99a" ${sw}/>`, '50% 100%') +
        k('flw', `<g transform="translate(166 146)">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.sin(a * Math.PI / 180) * 7).toFixed(1)}" cy="${(-Math.cos(a * Math.PI / 180) * 7).toFixed(1)}" r="5.5" fill="#ffb3c6" ${sw}/>`).join('')}<circle r="4.5" fill="#ffd43b" ${sw}/></g>`),
      f2: [0, 1, 2].map(i => k('w' + i, drop(160 + i * 6, 130, .55))).join('') + k('can', `<g transform="translate(150 118) rotate(-20)"><rect x="-12" y="-8" width="20" height="16" rx="3" fill="#74c0fc" ${sw}/><path d="M8-4l12-6" ${sw}/></g>`) +
        [0, 1].map(i => k('sp' + i, star(i ? 184 : 146, i ? 140 : 132, 6))).join(''),
      t: [['seed', [[0, 'translateY(-60px)', 0], [300, 'translateY(-60px)', 0], [400, 'translateY(-60px)', 1], [1000, 'none', 1], [2600, 'none', 1], [2700, 'none', 0], [DUR, 'none', 0]]],
        ['mc', [[0, 'none'], [400, 'rotate(6deg)'], [1100, 'rotate(6deg)'], [1400, 'none'], [3200, 'none'], [3600, 'rotate(4deg)'], [4200, 'none'], [4400, 'translateY(-16px)'], [4700, 'none'], [4900, 'translateY(-10px)'], [5100, 'none'], [DUR, 'none']]],
        ['can', [[0, 'scale(0)', 0], [1300, 'scale(0)', 0], [1600, 'none', 1], [2600, 'none', 1], [2900, 'scale(0)', 0], [DUR, 'none', 0]]],
        ...[0, 1, 2].map(i => ['w' + i, [[0, 'none', 0], [1700 + i * 200, 'none', 1], [2300 + i * 200, 'translateY(40px)', 0], [DUR, 'none', 0]]]),
        ['stem', [[0, 'scaleY(0)', 0], [2600, 'scaleY(0)', 1], [3600, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ['flw', [[0, 'scale(0)', 0], [3700, 'scale(0)', 0], [4000, 'scale(1.3) rotate(30deg)', 1], [4200, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ...[0, 1].map(i => ['sp' + i, [[0, 'scale(0)', 0], [4100 + i * 200, 'scale(0)', 0], [4300 + i * 200, 'scale(1.2)', 1], [5800, 'none', 1], [DUR, 'scale(0)', 0]]])],
      s: ['開花了！', '慢慢長大', '一點一點來']
    }),
    run: g => ({
      f: [0, 1, 2].map(i => k('ln' + i, `<path d="M${30 - i * 4} ${130 + i * 14}h-18" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`)).join('') +
        k('ds', dust(30, 178)) + [0, 1].map(i => k('dr' + i, drop(i ? 150 : 62, g.t + 24, .8))).join(''),
      t: [['mc', [[0, 'none'], [800, 'scale(1.06,.9) translateX(-6px)'], [1200, 'scale(1.06,.9) translateX(-6px)'],
          ...Array.from({ length: 10 }, (_, i) => [1400 + i * 170, `translateX(${10 + i * 1.5}px) rotate(-10deg) translateY(${i % 2 ? 0 : -8}px)`]), [3300, 'translateX(26px) rotate(-10deg)'], [3800, 'none'],
          ...Array.from({ length: 6 }, (_, i) => [4000 + i * 300, i % 2 ? 'scale(1.03,.96)' : 'none']), [DUR, 'none']]],
        ...[0, 1, 2].map(i => ['ln' + i, [[0, 'none', 0], [1400 + i * 100, 'translateX(10px)', 0], [1600 + i * 100, 'none', 1], [3300, 'translateX(-10px)', 1], [3500, 'translateX(-20px)', 0], [DUR, 'none', 0]]]),
        ['ds', [[0, 'none', 0], [1400, 'scale(.5)', 1], [2200, 'translateX(-20px) scale(1.4)', 0], [2300, 'scale(.5)', 1], [3200, 'translateX(-20px) scale(1.4)', 0], [DUR, 'none', 0]]],
        ...[0, 1].map(i => ['dr' + i, [[0, 'none', 0], [3900 + i * 400, 'none', 1], [4900 + i * 400, 'translateY(22px)', 0], [DUR, 'none', 0]]])],
      s: ['趕上了！', '呼…呼…', '繼續跑！']
    }),
    dots: g => ({
      f: k('qb', `<g transform="translate(44 ${g.t + 2})"><path d="M-18-14h36q6 0 6 6v12q0 6-6 6h-24l-8 7 1-7h-5q-6 0-6-6v-12q0-6 6-6z" fill="#fff" ${sw}/>${txt(0, 4, 14, '?', '#4dabf7')}</g>`) +
        k('bb', `<g transform="translate(158 ${g.t})"><path d="M-22-14h44q6 0 6 6v14q0 6-6 6h-30l-10 8 2-8h-6q-6 0-6-6v-14q0-6 6-6z" fill="#fff" ${sw}/></g>`) +
        [0, 1, 2].map(i => k('d' + i, `<circle cx="${148 + i * 10}" cy="${g.t - 1}" r="3" fill="${K}"/>`)).join('') + k('sd', drop(130, g.t + 6, .9)),
      t: [['qb', [[0, 'scale(0)', 0], [300, 'scale(1.2)', 1], [500, 'none', 1], [2000, 'none', 1], [2300, 'scale(0)', 0], [DUR, 'none', 0]]],
        ['mc', [[0, 'none'], [600, 'rotate(-4deg)'], [1400, 'rotate(-4deg)'], [2000, 'none'], [3400, 'none'], [3800, 'scale(1.02,.96)'], [5800, 'scale(1.02,.96)'], [DUR, 'none']]],
        ['bb', [[0, 'scale(0)', 0], [2200, 'scale(0)', 0], [2500, 'scale(1.1)', 1], [2700, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ...[0, 1, 2].map(i => ['d' + i, [[0, 'none', 0], [2900 + i * 500, 'scale(0)', 0], [3100 + i * 500, 'scale(1.3)', 1], [3300 + i * 500, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]]),
        ['sd', [[0, 'none', 0], [4500, 'translateY(-6px)', 0], [4700, 'none', 1], [5800, 'translateY(8px)', 1], [DUR, 'none', 0]]]],
      s: ['……收到', '我看一下', '嗯…好喔']
    }),
    fall: g => ({
      f2: k('peel', `<g transform="translate(150 182)"><path d="M-12 0q4-12 12-10 8-2 12 10q-6-4-12-4t-12 4z" fill="#ffe066" ${sw}/></g>`),
      f: [0, 1].map(i => k('st' + i, star(i ? 70 : 40, i ? 118 : 132, 6))).join('') + k('ds', dust(120, 178)) + k('cn', coin(164, 176, false)),
      t: [['peel', [[0, 'scale(0)', 0], [300, 'none', 1], [2400, 'none', 1], [2700, 'translate(20px,-10px) rotate(60deg)', 0], [DUR, 'none', 0]]],
        ['mc', [[0, 'none'], ...Array.from({ length: 6 }, (_, i) => [400 + i * 280, `translateX(${i * 3}px) translateY(${i % 2 ? 0 : -5}px)`]), [2200, 'translateX(18px)'], [2500, 'translateX(18px) rotate(-20deg) translateY(-14px)'], [2800, 'translateX(10px) rotate(-60deg)'], [3800, 'translateX(10px) rotate(-60deg)'], [4300, 'none'], [4600, 'rotate(8deg) translateY(4px)'], [5000, 'none'], [5300, 'translateY(-14px)'], [5600, 'none'], [DUR, 'none']]],
        ['ds', [[0, 'none', 0], [2800, 'scale(.4)', 0], [3000, 'scale(1.2)', 1], [3600, 'scale(1.4)', 0], [DUR, 'none', 0]]],
        ...[0, 1].map(i => ['st' + i, [[0, 'scale(0)', 0], [2900 + i * 200, 'scale(0)', 0], [3100 + i * 200, 'scale(1.2) rotate(30deg)', 1], [3800, 'rotate(90deg)', 1], [4000, 'scale(0)', 0], [DUR, 'none', 0]]]),
        ['cn', [[0, 'scale(0)', 0], [4500, 'scale(0)', 0], [4700, 'scale(1.3)', 1], [4900, 'none', 1], [5300, 'translateY(-30px)', 1], [5800, 'translateY(-34px)', 1], [DUR, 'translateY(-34px)', 0]]]],
      s: ['沒事沒事', '撿到錢了！', '再站起來']
    }),
    rise: g => ({
      b: k('steps', `<path d="M100 186h30v-12h24v-12h24v-12h14" fill="none" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`) +
        k('flag', `<g transform="translate(186 150)"><path d="M0 0v-30" ${sw}/><path d="M0-30h16l-5 6 5 6h-16z" fill="#ff6b6b" ${sw}/></g>`, '0 100%'),
      f: [0, 1, 2].map(i => k('sp' + i, star([40, 150, 120][i], [g.t + 10, g.t - 10, Math.max(g.t - 30, 14)][i], 7))).join('') + k('ar', `<path transform="translate(44 ${g.t + 40})" d="M0-14l11 12h-6v14h-10v-14h-6z" fill="#69db7c" ${sw}/>`),
      t: [['steps', [[0, 'translateX(40px)', 0], [400, 'translateX(40px)', 0], [500, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ['mc', [[0, 'none'], [900, 'scale(1.06,.92)'], [1200, 'translate(8px,-20px)'], [1400, 'translate(10px,-12px)'], [1900, 'translate(10px,-12px) scale(1.06,.92)'], [2200, 'translate(18px,-32px)'], [2400, 'translate(20px,-24px)'], [2900, 'translate(20px,-24px) scale(1.06,.92)'], [3200, 'translate(28px,-44px)'], [3400, 'translate(30px,-36px)'], [3800, 'translate(30px,-36px)'], [4100, 'translate(30px,-48px)'], [4400, 'translate(30px,-36px)'], [5800, 'translate(30px,-36px)'], [DUR, 'none']]],
        ['ar', [[0, 'none', 0], [900, 'translateY(10px)', 1], [3400, 'translateY(-20px)', 1], [3700, 'translateY(-26px)', 0], [DUR, 'none', 0]]],
        ['flag', [[0, 'scaleY(0)', 0], [3500, 'scaleY(0)', 1], [3900, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ...[0, 1, 2].map(i => ['sp' + i, [[0, 'scale(0)', 0], [3900 + i * 200, 'scale(0)', 0], [4150 + i * 200, 'scale(1.2) rotate(20deg)', 1], [5800, 'scale(1)', 1], [DUR, 'scale(0)', 0]]])],
      s: ['爬上來了！', '又進步了', '再一步！']
    }),
    night: g => ({
      b: k('sky', `<circle cx="100" cy="112" r="96" fill="#3d3560" fill-opacity=".22"/>`),
      f: k('moon', `<path transform="translate(158 ${Math.max(g.t - 14, 20)})" d="M4-16a17 17 0 1 0 11 27A13 13 0 0 1 4-16z" fill="#ffe066" ${sw}/>`) +
        [0, 1, 2, 3].map(i => k('s' + i, star([40, 128, 30, 182][i], [g.t, Math.max(g.t - 30, 12), 140, 100][i], [6, 5, 5, 6][i], '#fff'))).join('') +
        [0, 1].map(i => k('z' + i, txt(70 - i * 12, g.t + 10 - i * 12, 14 + i * 4, 'z', '#5b4f8a'))).join(''),
      t: [['sky', [[0, 'none', 0], [300, 'none', 0], [1800, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ['moon', [[0, 'translateY(30px)', 0], [600, 'translateY(30px)', 0], [1800, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ...[0, 1, 2, 3].map(i => ['s' + i, [[0, 'scale(0)', 0], [1800 + i * 300, 'scale(0)', 0], [2100 + i * 300, 'scale(1.2)', 1], [2600 + i * 300, 'scale(.7)', 1], [3100 + i * 300, 'scale(1.1)', 1], [5800, 'none', 1], [DUR, 'scale(0)', 0]]]),
        ['mc', [[0, 'none'], [2500, 'none'], [3000, 'scale(.96,1.08)'], [3500, 'none'], [4000, 'rotate(6deg) scale(1.03,.95)'], [5000, 'rotate(6deg) scale(1.05,.93)'], [5800, 'rotate(6deg) scale(1.03,.95)'], [DUR, 'none']]],
        ...[0, 1].map(i => ['z' + i, [[0, 'none', 0], [4000 + i * 400, 'translateY(6px)', 0], [4300 + i * 400, 'none', 1], [5800, 'translateY(-8px)', 1], [DUR, 'translateY(-10px)', 0]]])],
      s: ['晚安～', '明天見', '今天辛苦了']
    }),
    party: g => ({
      f: k('box', `<g transform="translate(160 170)"><rect x="-16" y="-14" width="32" height="26" rx="3" fill="#ff8fab" ${sw}/><path d="M0-14v26" stroke="#ffd43b" stroke-width="5"/></g>`) +
        k('lid', `<g transform="translate(160 154)"><rect x="-19" y="-6" width="38" height="10" rx="3" fill="#f06595" ${sw}/><path d="M0-6q-10-10-12-2t12 2q10-10 12-2t-12 2" fill="#ffd43b" ${sw}/></g>`) +
        [['#ff6b6b', 128], ['#ffd43b', 144], ['#4dabf7', 160], ['#69db7c', 176], ['#da77f2', 192], ['#ff922b', 112]].map(([c, x], i) => k('cf' + i, `<rect x="${x - 4}" y="146" width="7" height="11" rx="2" fill="${c}"/>`)).join('') +
        [0, 1].map(i => k('sp' + i, star(i ? 50 : 30, i ? g.t + 6 : g.t + 40, 7))).join(''),
      t: [['box', show(300)], ['lid', [[0, 'scale(0)', 0], [300, 'scale(1.15)', 1], [500, 'none', 1], ...Array.from({ length: 6 }, (_, i) => [900 + i * 200, `rotate(${i % 2 ? 6 : -6}deg)`, 1]), [2300, 'none', 1], [2600, 'translate(10px,-60px) rotate(40deg)', 1], [3000, 'translate(14px,-80px) rotate(60deg)', 0], [DUR, 'none', 0]]],
        ...[0, 1, 2, 3, 4, 5].map(i => ['cf' + i, [[0, 'none', 0], [2400, 'none', 0], [2500, 'none', 1], [3100, `translate(${(i - 2.5) * 22}px,-${70 + (i % 3) * 18}px) rotate(${i * 90}deg)`, 1], [4600, `translate(${(i - 2.5) * 28}px,${-10 + (i % 2) * 20}px) rotate(${i * 200}deg)`, 1], [5200, `translate(${(i - 2.5) * 30}px,20px)`, 0], [DUR, 'none', 0]]]),
        ['mc', [[0, 'none'], [800, 'rotate(4deg)'], [2300, 'rotate(4deg)'], [2600, 'translateY(-6px) scale(.96,1.04)'], [2900, 'none'], [3200, 'translateY(-18px)'], [3500, 'none'], [3800, 'translateY(-18px)'], [4100, 'none'], [4400, 'translateY(-12px)'], [4700, 'none'], [DUR, 'none']]],
        ...[0, 1].map(i => ['sp' + i, [[0, 'scale(0)', 0], [3000 + i * 300, 'scale(0)', 0], [3250 + i * 300, 'scale(1.2)', 1], [5800, 'none', 1], [DUR, 'scale(0)', 0]]])],
      s: ['恭喜！', '完成了！', '給自己掌聲']
    }),
    cold: g => ({
      f: [0, 1, 2, 3, 4].map(i => k('sn' + i, `<g transform="translate(${[40, 150, 82, 172, 120][i]} ${Math.max(g.t - 20, 10) + (i % 2) * 10})" stroke="#74c0fc" stroke-width="2.6" stroke-linecap="round"><path d="M0-7v14M-6-3.5l12 7M-6 3.5l12-7"/></g>`)).join('') +
        k('mug', `<g transform="translate(166 160)"><path d="M-12-10h24v18a6 6 0 0 1-6 6h-12a6 6 0 0 1-6-6z" fill="#ffc9c9" ${sw}/><path d="M12-6q8 0 7 7t-8 5" fill="none" ${sw}/></g>`) +
        [0, 1].map(i => k('st' + i, `<path d="M${160 + i * 10} 142q-4-6 0-10t0-10" fill="none" stroke="#adb5bd" stroke-width="2.6" stroke-linecap="round"/>`)).join('') + k('ht', heart(140, g.t + 4, .9)),
      t: [...[0, 1, 2, 3, 4].map(i => ['sn' + i, [[0, 'none', 0], [200 + i * 400, 'translateY(-10px)', 0], [400 + i * 400, 'none', 1], [2600 + i * 400, 'translateY(50px) rotate(160deg)', 1], [3000 + i * 400, 'translateY(60px) rotate(200deg)', 0], [DUR, 'none', 0]]]),
        ['mc', [[0, 'none'], [1000, 'scale(.97,1)'], ...Array.from({ length: 14 }, (_, i) => [1200 + i * 150, `scale(.95,.98) translateX(${i % 2 ? 2 : -2}px)`]), [3500, 'scale(.95,.98)'], [4200, 'none'], [4600, 'rotate(-4deg)'], [5200, 'rotate(4deg)'], [5800, 'none'], [DUR, 'none']]],
        ['mug', [[0, 'translateX(50px)', 0], [3200, 'translateX(50px)', 0], [3300, 'translateX(50px)', 1], [3900, 'none', 1], [5800, 'none', 1], [DUR, 'none', 0]]],
        ...[0, 1].map(i => ['st' + i, [[0, 'none', 0], [4000 + i * 300, 'translateY(6px)', 0], [4300 + i * 300, 'none', 1], [5600, 'translateY(-10px)', 0], [DUR, 'none', 0]]]),
        ['ht', [[0, 'scale(0)', 0], [4600, 'scale(0)', 0], [4900, 'scale(1.2)', 1], [5800, 'translateY(-10px)', 1], [DUR, 'none', 0]]]],
      s: ['好冷喔…', '喝點熱的', '被子是信仰']
    }),
    bubble: g => ({
      f: [0, 1, 2, 3].map(i => k('b' + i, `<circle cx="${[150, 128, 166, 140][i]}" cy="${g.f + [-4, -18, -26, -40][i]}" r="${[8, 9, 7, 10][i]}" fill="#e7f5ff" fill-opacity=".7" stroke="#74c0fc" stroke-width="2.4"/><circle cx="${[147, 125, 164, 137][i]}" cy="${g.f + [-7, -21, -28, -43][i]}" r="2" fill="#fff"/>`)).join('') +
        [0, 1, 2, 3].map(i => k('p' + i, `<g transform="translate(${[150, 128, 166, 140][i]} ${g.f + [-4, -18, -26, -40][i] - 40})" stroke="#74c0fc" stroke-width="2.4" stroke-linecap="round"><path d="M0-9v-4M0 9v4M-9 0h-4M9 0h4M-6-6l-3-3M6 6l3 3M6-6l3-3M-6 6l-3 3"/></g>`)).join(''),
      t: [['mc', [[0, 'none'], [400, 'rotate(4deg)'], [1000, 'rotate(4deg) scale(1.04,.98)'], [1400, 'rotate(4deg)'], [2000, 'rotate(4deg) scale(1.04,.98)'], [2600, 'none'], [3600, 'translateY(-8px)'], [3900, 'none'], [4500, 'translateY(-8px)'], [4800, 'none'], [DUR, 'none']]],
        ...[0, 1, 2, 3].map(i => ['b' + i, [[0, 'scale(0)', 0], [500 + i * 500, 'scale(0)', 0], [800 + i * 500, 'none', 1], [3200 + i * 300, 'translateY(-40px)', 1], [3300 + i * 300, 'translateY(-40px) scale(1.4)', 0], [DUR, 'none', 0]]]),
        ...[0, 1, 2, 3].map(i => ['p' + i, [[0, 'scale(.4)', 0], [3250 + i * 300, 'scale(.4)', 0], [3350 + i * 300, 'none', 1], [3700 + i * 300, 'scale(1.3)', 0], [DUR, 'none', 0]]])],
      s: ['啵！', '煩惱破掉了', '放下吧～']
    })
  };

  // 結尾對白泡泡（依語錄固定挑一句）
  function bubble(line, g) {
    const n = [...line].length;
    const w = Math.min(116, n * 13 + 20), x = Math.max(2, Math.min(52 - w / 2, 96 - w)) , y = Math.max(4, Math.min(g.t - 40, 60));
    return `<g data-k="say" style="transform-box:fill-box;transform-origin:80% 100%;opacity:0"><path d="M${x + 8} ${y}h${w - 16}q8 0 8 8v10q0 8-8 8h-6l-1 9-10-9h-${w - 33}q-8 0-8-8v-10q0-8 8-8z" fill="#fff" ${sw}/><text x="${x + w / 2}" y="${y + 18}" font-family="Huninn,'PingFang TC',sans-serif" font-size="13" fill="${K}" text-anchor="middle">${line}</text></g>`;
  }
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) >>> 0; return h; };

  const act = text => (typeof ACTS !== 'undefined' && ACTS[text]) || 'sparkle';
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 在角色 SVG 裡演出：art 是 .art 容器（data-act、data-cat、data-text）
  function play(art) {
    const svg = art && art.querySelector('svg');
    if (!svg || reduce()) return 0;
    stop(art);
    const a = art.dataset.act, g = GEO[art.dataset.cat] || GEO.gan;
    const st = (S[a] || S.sparkle)(g);
    const line = st.s[hash(art.dataset.text || '') % st.s.length];
    svg.querySelector('.pb').innerHTML = st.b || '';
    svg.querySelector('.pf').innerHTML = (st.f || '') + (st.f2 || '') + bubble(line, g);
    const anims = [];
    const run = (el, frames, opts) => { const an = el.animate(frames.map(f => ({ easing: 'ease-in-out', ...f })), { duration: DUR, fill: 'both', easing: 'linear', ...opts }); anims.push(an); };
    for (const [key, list] of st.t) {
      const el = key === 'mc' ? svg.querySelector('.mc') : svg.querySelector(`[data-k="${key}"]`);
      if (!el) continue;
      let tf = 'none', op = key === 'mc' ? 1 : 0;
      const frames = list.map(([ms, t, o]) => { if (t !== undefined) tf = t; if (o !== undefined) op = o; return { offset: Math.min(1, ms / DUR), transform: tf, opacity: op }; });
      if (frames[0].offset > 0) frames.unshift({ ...frames[0], offset: 0 });
      if (frames[frames.length - 1].offset < 1) frames.push({ ...frames[frames.length - 1], offset: 1 });
      if (key === 'mc') frames[frames.length - 1] = { offset: 1, transform: 'none', opacity: 1 };
      run(el, frames);
    }
    const say = svg.querySelector('[data-k="say"]');
    run(say, [{ offset: 0, transform: 'scale(0)', opacity: 0 }, { offset: 4300 / DUR, transform: 'scale(0)', opacity: 0 }, { offset: 4550 / DUR, transform: 'scale(1.15)', opacity: 1 }, { offset: 4700 / DUR, transform: 'none', opacity: 1 }, { offset: .96, transform: 'none', opacity: 1 }, { offset: 1, transform: 'scale(.9)', opacity: 0 }]);
    art._anims = anims;
    art.classList.add('playing');
    art._end = setTimeout(() => stop(art), DUR + 50);
    return DUR;
  }
  function stop(art) {
    if (!art) return;
    clearTimeout(art._end);
    (art._anims || []).forEach(a => a.cancel());
    art._anims = [];
    art.classList.remove('playing');
    const svg = art.querySelector('svg');
    if (svg) { svg.querySelectorAll('.pb,.pf').forEach(x => (x.innerHTML = '')); }
  }
  // 平常偶爾的小動作（不是完整劇情）
  function idle(art) {
    const mc = art && art.querySelector('.mc');
    if (!mc || reduce() || art.classList.contains('playing')) return;
    mc.animate([{ transform: 'none' }, { transform: 'scale(1.04,.95)' }, { transform: 'translateY(-6px)' }, { transform: 'none' }], { duration: 900, easing: 'ease-in-out' });
  }

  // 角色 SVG 的動畫分層：pb 在角色後面、pf 在前面
  const layers = { back: '<g class="pb"></g>', front: '<g class="pf"></g>' };
  return { act, play, stop, idle, layers, NAMES: Object.keys(S), STORIES: S, GEO };
})();
