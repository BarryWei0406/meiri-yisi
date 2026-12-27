// 角色小動畫：依當天語錄挑一個動作（acts.js），產生特效圖層與身體動作
const ANIM = (() => {
  const K = '#3a2f45';
  const sw = `stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  // 各角色頭頂（t）與臉（f）的大約高度，特效依此擺位
  const GEO = { gan: { t: 56, f: 112 }, yan: { t: 98, f: 126 }, zhi: { t: 56, f: 98 }, nuan: { t: 40, f: 88 }, li: { t: 50, f: 128 } };

  const it = (cls, d, svg, extra = '') => `<g class="${cls}" style="--d:${d}s${extra}">${svg}</g>`;
  const star = (x, y, r, fill = '#ffd43b') => `<path d="M${x} ${y - r}l${r * .3} ${r * .7} ${r * .7} ${r * .3}-${r * .7} ${r * .3}-${r * .3} ${r * .7}-${r * .3}-${r * .7}-${r * .7}-${r * .3} ${r * .7}-${r * .3}z" fill="${fill}" ${sw}/>`;
  const heart = (x, y, s, fill = '#ff6b81') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-9 0-10-6-6-9s7 0 6 2c-1-2 2-5 6-2s3 9-6 15z" fill="${fill}" ${sw}/>`;
  const drop = (x, y, s, fill = '#74c0fc') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-7q6 8 5 11a5 5 0 0 1-10 0q-1-3 5-11z" fill="${fill}" ${sw}/>`;
  const txt = (x, y, s, t, fill = K) => `<text x="${x}" y="${y}" font-family="Fredoka,Huninn,sans-serif" font-weight="700" font-size="${s}" fill="${fill}" text-anchor="middle">${t}</text>`;
  const cloud = (x, y, s, fill = '#dee2e6') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-18 8a8 8 0 0 1 2-15 11 11 0 0 1 21-3 9 9 0 0 1 13 8 7 7 0 0 1-1 10z" fill="${fill}" ${sw}/>`;
  const note = (x, y, s, fill = '#845ef7') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M4-12v14" ${sw}/><path d="M4-12l8 3v5l-8-3z" fill="${fill}" ${sw}/><ellipse cx="0" cy="3" rx="5" ry="4" fill="${fill}" ${sw}/></g>`;

  const FX = {
    sleep: g => [0, .5, 1].map((d, i) => it('fu', d, txt(140 + i * 10, g.t + 6 - i * 10, 14 + i * 4, 'z', '#5b4f8a'))).join(''),
    sweat: g => it('fd', 0, drop(150, g.t + 18, 1.1)) + it('fd', .5, drop(54, g.t + 26, .9)) + it('fd', 1, drop(158, g.t + 34, .8)),
    coffee: g => it('pp', 0, `<path d="M150 ${g.t + 48}h22l-3 20h-16z" fill="#fff" ${sw}/><path d="M172 ${g.t + 52}q8 0 7 7t-9 5" fill="none" ${sw}/>`) +
      [0, .4, .8].map((d, i) => it('fu', d, `<path d="M${155 + i * 6} ${g.t + 40}q-4-6 0-10t0-10" fill="none" stroke="#adb5bd" stroke-width="2.6" stroke-linecap="round"/>`)).join(''),
    money: g => [0, .35, .7].map((d, i) => it('ff', d, `<g transform="translate(${142 + i * 12} ${g.t + 20 - i * 6})"><path d="M-14-2q-6-8-12-4 6 2 8 8zM14-2q6-8 12-4-6 2-8 8z" fill="#fff" ${sw}/><circle r="9" fill="#ffd43b" ${sw}/>${txt(0, 4, 11, '$', '#8a6500')}</g>`)).join(''),
    eat: g => it('pp', 0, `<g transform="translate(160 ${g.t + 20})"><path d="M-9-10h18l-3 26h-12z" fill="#e8c39e" ${sw}/><path d="M2-10l4-12" ${sw} stroke-width="3.5"/><circle cx="-3" cy="10" r="2" fill="${K}"/><circle cx="3" cy="12" r="2" fill="${K}"/><circle cx="0" cy="6" r="2" fill="${K}"/></g>`) +
      it('tw', .6, star(178, g.t, 6)) + it('tw', .9, star(140, g.t - 4, 5)),
    love: g => [0, .4, .8, 1.2].map((d, i) => it('fu', d, heart([146, 60, 160, 48][i], g.t + [10, 20, 30, 4][i], [1, .8, .7, .9][i]))).join(''),
    cheer: g => [[100, g.t - 22], [58, g.t - 8], [142, g.t - 8]].map(([x, y], i) => it('tw', i * .15, `<path d="M${x} ${y}l0-12" stroke="#ff922b" stroke-width="4" stroke-linecap="round"/>`)).join('') +
      it('tw', .3, star(40, g.t + 20, 7)) + it('tw', .5, star(164, g.t + 16, 8)),
    sparkle: g => [[44, g.t, 8], [160, g.t - 6, 9], [168, g.t + 50, 6], [36, g.t + 56, 6]].map(([x, y, r], i) => it('tw', i * .3, star(x, y, r, '#fff3bf'))).join(''),
    rain: g => it('pp', 0, cloud(104, g.t - 22, 1.5)) + [0, .3, .6, .9, 1.2].map((d, i) => it('fd', d, drop(84 + i * 9, g.t - 6, .55))).join(''),
    cry: g => [0, .6].map(d => it('fd', d, drop(80, g.f + 4, .7) + drop(120, g.f + 4, .7))).join(''),
    angry: g => it('pp', 0, `<path transform="translate(156 ${g.t + 2})" d="M-10-3q4-1 5-7M3-10q1 4 7 5M10 3q-4 1-5 7M-3 10q-1-4-7-5" fill="none" stroke="#e5484d" stroke-width="3.6" stroke-linecap="round"/>`) +
      [0, .4].map((d, i) => it('fu', d, cloud(48 + i * 104, g.t + 10, .55, '#fff'))).join(''),
    think: g => [0, .4, .8].map((d, i) => it('pp', d, txt(140 + i * 14, g.t + 4 - i * 12, 18 + i * 4, '?', '#4dabf7'))).join(''),
    idea: g => it('pp', 0, `<g transform="translate(100 ${g.t - 28})"><path d="M-10 4a13 13 0 1 1 20 0q-3 4-3 8h-14q0-4-3-8z" fill="#ffe066" ${sw}/><path d="M-6 16h12M-4 21h8" ${sw}/></g>`) +
      it('tw', .4, `<path d="M${100 - 24} ${g.t - 36}l-7-4M${100 + 24} ${g.t - 36}l7-4M100 ${g.t - 50}v-8" stroke="#ffd43b" stroke-width="3.5" stroke-linecap="round"/>`),
    clock: g => it('pp', 0, `<g transform="translate(160 ${g.t + 6})"><circle r="15" fill="#fff" ${sw}/><g class="sp"><path d="M0 0v-10" ${sw}/></g><path d="M0 0h7" ${sw}/><circle r="2" fill="${K}"/></g>`),
    phone: g => it('pp vib', 0, `<g transform="translate(160 ${g.t + 14}) rotate(12)"><rect x="-9" y="-15" width="18" height="30" rx="4" fill="#4dabf7" ${sw}/><circle cx="6" cy="-12" r="4" fill="#e5484d"/></g>`) +
      it('tw', .3, `<path d="M${142} ${g.t + 4}l-5-3M${142} ${g.t + 14}h-6M${180} ${g.t + 2}l5-3" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`),
    battery: g => it('pp', 0, `<g transform="translate(158 ${g.t + 8})"><rect x="-16" y="-9" width="30" height="18" rx="4" fill="#fff" ${sw}/><rect x="15" y="-4" width="4" height="8" rx="1" fill="${K}"/><rect class="bl" x="-12" y="-5" width="6" height="10" rx="1.5" fill="#e5484d"/></g>`),
    melt: g => it('gx', 0, `<ellipse cx="100" cy="186" rx="64" ry="7" fill="#d0ebff" stroke="${K}" stroke-width="2"/>`) + it('fd', .6, drop(44, 168, .6)) + it('fd', 1, drop(156, 170, .6)),
    dizzy: g => `<g class="orb" style="transform-origin:100px ${g.t - 6}px">${[0, 120, 240].map(a => star((100 + Math.cos(a * Math.PI / 180) * 38).toFixed(1), (g.t - 6 + Math.sin(a * Math.PI / 180) * 12).toFixed(1), 8)).join('')}</g>`,
    music: g => [0, .45, .9].map((d, i) => it('fu', d, note([148, 52, 166][i], g.t + [16, 20, -2][i], [1, .85, .8][i], ['#845ef7', '#f06595', '#20c997'][i]))).join(''),
    sun: g => it('pp', 0, `<g transform="translate(164 ${g.t - 8})"><g class="sp">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(Math.cos(a) * 15).toFixed(1)} ${(Math.sin(a) * 15).toFixed(1)}L${(Math.cos(a) * 22).toFixed(1)} ${(Math.sin(a) * 22).toFixed(1)}" stroke="#ff922b" stroke-width="3.5" stroke-linecap="round"/>`; }).join('')}</g><circle r="11" fill="#ffd43b" ${sw}/></g>`),
    grow: g => it('gy', 0, `<g transform="translate(166 184)"><path d="M0 0v-26" stroke="#2f9e44" stroke-width="3.5" stroke-linecap="round"/><path d="M0-14q-14-2-14-14 12 0 14 14zM0-20q12-2 13-14-12 1-13 14z" fill="#8ce99a" ${sw}/></g>`) + it('tw', 1, `<circle cx="166" cy="146" r="5" fill="#ff8fab" ${sw}/>`),
    run: g => [0, .2, .4].map((d, i) => it('dl', d, `<path d="M${30 - i * 4} ${130 + i * 14}h-18" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`)).join('') +
      it('fu', .5, `<circle cx="44" cy="178" r="6" fill="#dee2e6"/><circle cx="32" cy="180" r="4" fill="#dee2e6"/>`),
    dots: g => it('pp', 0, `<g transform="translate(160 ${g.t})"><path d="M-22-14h44q6 0 6 6v14q0 6-6 6h-30l-10 8 2-8h-6q-6 0-6-6v-14q0-6 6-6z" fill="#fff" ${sw}/>${[-10, 0, 10].map((x, i) => `<circle class="bk" style="--d:${.3 + i * .25}s" cx="${x}" cy="0" r="3" fill="${K}"/>`).join('')}</g>`),
    fall: g => it('tw', .5, star(150, g.t + 60, 6)) + it('tw', .6, star(170, g.t + 40, 5)) + it('fu', .7, `<circle cx="168" cy="178" r="6" fill="#dee2e6"/><circle cx="182" cy="176" r="4" fill="#dee2e6"/>`),
    rise: g => [0, .25, .5].map((d, i) => it('fd', d, `<path d="M${80 + i * 20} 178v8" stroke="#ffd43b" stroke-width="4" stroke-linecap="round"/>`)).join('') +
      it('pp', .3, `<path transform="translate(162 ${g.t + 10})" d="M0-14l11 12h-6v14h-10v-14h-6z" fill="#69db7c" ${sw}/>`),
    night: g => it('pp', 0, `<path transform="translate(158 ${g.t - 6})" d="M4-14a15 15 0 1 0 10 24A12 12 0 0 1 4-14z" fill="#ffe066" ${sw}/>`) + it('tw', .4, star(130, g.t - 18, 5, '#fff')) + it('tw', .8, star(42, g.t + 4, 6, '#fff')),
    party: g => [['#ff6b6b', 40], ['#ffd43b', 70], ['#4dabf7', 100], ['#69db7c', 130], ['#da77f2', 160]].map(([c, x], i) => it('fd cf', i * .15, `<rect x="${x}" y="${g.t - 26 + (i % 2) * 10}" width="7" height="11" rx="2" fill="${c}" transform="rotate(${i * 37} ${x} ${g.t - 20})"/>`)).join('') +
      it('pp', 0, `<path transform="translate(168 ${g.t + 30}) rotate(-30)" d="M-6 14l6-28 6 28z" fill="#ff922b" ${sw}/>`),
    cold: g => [0, .4, .8, 1.2].map((d, i) => it('fd sn', d, `<g transform="translate(${[46, 150, 82, 172][i]} ${g.t - 12 + (i % 2) * 8})" stroke="#74c0fc" stroke-width="2.6" stroke-linecap="round"><path d="M0-7v14M-6-3.5l12 7M-6 3.5l12-7"/></g>`)).join('') +
      it('tw', .2, `<path d="M${30} ${g.t + 50}q-4 6 0 12M${170} ${g.t + 50}q4 6 0 12" fill="none" stroke="#74c0fc" stroke-width="2.6" stroke-linecap="round"/>`),
    bubble: g => [0, .4, .8, 1.2].map((d, i) => it('fu bb', d, `<circle cx="${[150, 52, 166, 136][i]}" cy="${g.t + [20, 30, 0, -8][i]}" r="${[9, 7, 6, 5][i]}" fill="#e7f5ff" fill-opacity=".7" stroke="#74c0fc" stroke-width="2.4"/><circle cx="${[147, 50, 164, 134][i]}" cy="${g.t + [17, 28, -2, -10][i]}" r="2" fill="#fff"/>`)).join('')
  };

  // 身體動作
  const BODY = {
    sleep: 'breathe', sweat: 'shake', coffee: 'nod', money: 'sway', eat: 'hop', love: 'sway', cheer: 'hop', sparkle: 'nod',
    rain: 'droop', cry: 'droop', angry: 'shake', think: 'nod', idea: 'hop', clock: 'nod', phone: 'shake', battery: 'droop',
    melt: 'squash', dizzy: 'wobble', music: 'sway', sun: 'sway', grow: 'nod', run: 'run', dots: 'nod', fall: 'fall',
    rise: 'rise', night: 'breathe', party: 'hop', cold: 'shiver', bubble: 'sway'
  };

  const act = text => (typeof ACTS !== 'undefined' && ACTS[text]) || 'sparkle';
  const fx = (name, cat) => `<g class="fx">${(FX[name] || FX.sparkle)(GEO[cat] || GEO.gan)}</g>`;
  return { act, fx, BODY, NAMES: Object.keys(FX) };
})();
