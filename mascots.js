// 饅頭家族：六個原創角色（SVG，viewBox 0 0 200 200）
// gan 肉包、yan 銀絲捲、zhi 小籠包、nuan 芋頭包、li 黑糖饅頭各負責一種語錄風格；bai 白饅頭在節日和每月 1 號出場
const INK = '#3a2f45';
const MASCOT_INFO = {
  bai:  { food: '白饅頭', name: '阿饅', motto: '什麼都不加，最淡定' },
  gan:  { food: '肉包', name: '包仔', motto: '嘴很油，肚子裡全是料' },
  yan:  { food: '銀絲捲', name: '捲捲', motto: '一碰就想捲回被窩' },
  zhi:  { food: '小籠包', name: '阿褶', motto: '凡事 18 摺才安心' },
  nuan: { food: '芋頭包', name: '芋芋', motto: '軟綿綿，抱一下就暖' },
  li:   { food: '黑糖饅頭', name: '黑糖', motto: '越嚼越有勁' }
};
const MASCOT_BODY = (() => {
  const s = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const blush = (y, x1 = 62, x2 = 138) => `<ellipse cx="${x1}" cy="${y}" rx="10" ry="6" fill="#ff8fa3" opacity=".7"/><ellipse cx="${x2}" cy="${y}" rx="10" ry="6" fill="#ff8fa3" opacity=".7"/>`;
  return {
    // 白饅頭「阿饅」：家族大哥，一臉滿足
    bai: `<ellipse cx="100" cy="180" rx="60" ry="8" fill="#000" opacity=".08"/>
<path d="M32 152C32 98 62 66 100 66s68 32 68 86c0 18-22 26-68 26s-68-8-68-26z" fill="#ffffff" ${s()}/>
<path d="M58 98q10-12 22-14M44 162q56 14 112 0" fill="none" stroke="#efe9df" stroke-width="5" stroke-linecap="round"/>
<path d="M74 124q7-7 14 0M112 124q7-7 14 0" fill="none" ${s()}/>
<path d="M92 138q4 5 8 0 4 5 8 0" fill="none" ${s(4)}/>${blush(136)}
<path d="M34 150q-14-2-12-16M166 150q14-2 12-16" fill="none" ${s()}/>`,
    // 肉包「包仔」：厚臉皮，嘴很油
    gan: `<ellipse cx="100" cy="180" rx="62" ry="8" fill="#000" opacity=".08"/>
<path d="M28 150C28 96 60 68 100 68s72 28 72 82c0 20-24 28-72 28s-72-8-72-28z" fill="#fff6e8" ${s()}/>
<path d="M100 74c-6-10-2-18 0-20 2 2 6 10 0 20zM82 84q10 8 18-10M118 84q-10 8-18-10M70 92q14 4 22-12M130 92q-14 4-22-12" fill="none" ${s(4)}/>
<path d="M64 116h24M112 116h24" ${s()}/><path d="M68 116a8 8 0 0 0 16 0zM116 116a8 8 0 0 0 16 0z" fill="${INK}"/>
<path d="M62 104l20-4M138 104l-18-6" ${s(4)}/><path d="M90 138q14 10 28-4" fill="none" ${s()}/>${blush(134, 58, 142)}
<path d="M30 148q-14-4-12-18M170 148q14-6 10-20" fill="none" ${s()}/>`,
    // 銀絲捲「捲捲」：攤平的厭世一條
    yan: `<ellipse cx="100" cy="180" rx="82" ry="7" fill="#000" opacity=".08"/>
<rect x="22" y="104" width="156" height="74" rx="34" fill="#fbf8f1" ${s()}/>
<path d="M46 118q18-6 36 0t36 0t30 0M40 130q20-6 40 0t40 0t34 0" fill="none" stroke="#d8d0c0" stroke-width="3" stroke-linecap="round"/>
<path d="M164 122a5 5 0 1 1-5-5 9 9 0 1 1-9 9" fill="none" stroke="#d8d0c0" stroke-width="3" stroke-linecap="round"/>
<path d="M100 104q-6-14 6-20" fill="none" ${s(4)}/>
<path d="M70 146h16M114 146h16" ${s()}/><path d="M72 146a6 5 0 0 0 12 0zM116 146a6 5 0 0 0 12 0z" fill="${INK}"/>
<path d="M92 160q4 3 8 0 4 3 8 0" fill="none" ${s(4)}/>${blush(158, 60, 140)}
<path d="M24 166q-12 2-14 12M176 166q12 2 14 12" fill="none" ${s()}/>`,
    // 小籠包「阿褶」：坐在蒸籠上的上班族
    zhi: `<ellipse cx="100" cy="182" rx="66" ry="7" fill="#000" opacity=".08"/>
<path d="M30 156h140v14q0 10-10 10H40q-10 0-10-10z" fill="#e8c48a" ${s()}/><path d="M30 164h140M56 164v16M84 164v16M116 164v16M144 164v16" stroke="#b88a4a" stroke-width="2.5"/>
<path d="M44 158C42 118 70 90 100 58c30 32 58 60 56 100z" fill="#fffaf3" ${s()}/>
<path d="M100 62q-16 14-28 32M100 62q-6 16-10 32M100 62q6 16 10 32M100 62q16 14 28 32" fill="none" stroke="#e3d8c6" stroke-width="3" stroke-linecap="round"/>
<path d="M100 60q-6-8 2-14" fill="none" ${s(4)}/>
<circle cx="82" cy="122" r="11" fill="#fff" ${s(3.5)}/><circle cx="118" cy="122" r="11" fill="#fff" ${s(3.5)}/><path d="M93 122h14" ${s(3.5)}/>
<circle cx="82" cy="123" r="4" fill="${INK}"/><circle cx="118" cy="123" r="4" fill="${INK}"/>
<path d="M94 140h12" ${s(4)}/>${blush(138, 64, 136)}
<path d="M96 146h8l-2 4 4 6-6 5-6-5 4-6z" fill="#ff5a5f" ${s(2.5)}/>
<path d="M46 146q-12 2-14-10M154 146q12 2 14-10" fill="none" ${s()}/>`,
    // 芋頭包「芋芋」：抱著一顆愛心
    nuan: `<ellipse cx="100" cy="180" rx="60" ry="8" fill="#000" opacity=".08"/>
<path d="M34 154C34 100 64 70 100 70s66 30 66 84c0 18-22 24-66 24s-66-6-66-24z" fill="#dccbf2" ${s()}/>
${[[60, 104], [132, 98], [146, 132], [52, 140], [118, 84], [82, 90], [150, 160], [44, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#a98bd6"/>`).join('')}
<path d="M100 72q-2-16 14-20q-2 16-14 20z" fill="#8ce99a" ${s(3.5)}/>
<path d="M74 120q7-8 14 0M112 120q7-8 14 0" fill="none" ${s()}/>
<path d="M90 134q10 10 20 0" fill="none" ${s()}/>${blush(132)}
<path transform="translate(100 162) scale(1.1)" d="M0 8C-11 0-12-7-7-10s8 0 7 2c-1-2 2-5 7-2s4 10-7 18z" fill="#ff6b81" ${s(3)}/>
<path d="M40 148q14 6 46 12M160 148q-14 6-46 12" fill="none" ${s()}/>`,
    // 黑糖饅頭「黑糖」：綁頭帶握拳
    li: `<ellipse cx="100" cy="180" rx="60" ry="8" fill="#000" opacity=".08"/>
<path d="M32 152C32 98 62 68 100 68s68 30 68 84c0 18-22 26-68 26s-68-8-68-26z" fill="#c78d5c" ${s()}/>
<path d="M50 124q20-8 30 2M124 126q14-8 28 0M44 156q24-8 40 2t40-4t34 6" fill="none" stroke="#a8703f" stroke-width="5" stroke-linecap="round"/>
<path d="M38 104q62-22 124 0v12q-62-20-124 0z" fill="#ff5a5f" ${s(4)}/><path d="M160 106l14-8M160 112l16 2" ${s(4)}/>
<path d="M68 122l18 4M132 122l-18 4" ${s(4.5)}/>
<circle cx="78" cy="134" r="6" fill="${INK}"/><circle cx="122" cy="134" r="6" fill="${INK}"/><circle cx="80" cy="132" r="2" fill="#fff"/><circle cx="124" cy="132" r="2" fill="#fff"/>
<path d="M88 146q12 14 24 0z" fill="#ff8a8a" ${s(4)}/>${blush(150, 60, 140)}
<path d="M34 150q-14-2-12-16M166 152q16-2 18-16" fill="none" ${s()}/><circle cx="185" cy="134" r="9" fill="#c78d5c" ${s(4)}/><path d="M181 131h7M181 136h7" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`
  };
})();
const MASCOTS = Object.fromEntries(Object.entries(MASCOT_BODY).map(([k, v]) =>
  [k, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${v}</svg>`]));
