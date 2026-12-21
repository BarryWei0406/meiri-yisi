// 五隻原創角色（SVG，viewBox 0 0 200 200）
const INK = '#3a2f45';
const MASCOT_BODY = {
  // 幹話：厚臉皮包子「包仔」
  gan: `  <ellipse cx="100" cy="180" rx="62" ry="8" fill="#000" opacity=".08"/>
  <path d="M28 150C28 96 60 68 100 68s72 28 72 82c0 20-24 28-72 28s-72-8-72-28z" fill="#fffaf0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M100 74c-6-10-2-18 0-20 2 2 6 10 0 20zM82 84q10 8 18-10M118 84q-10 8-18-10" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <path d="M64 116h24M112 116h24" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M68 116a8 8 0 0 0 16 0zM116 116a8 8 0 0 0 16 0z" fill="${INK}"/>
  <path d="M62 104l20-4M138 104l-18-6" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <path d="M90 138q14 10 28-4" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="58" cy="134" rx="10" ry="6" fill="#ff8fa3" opacity=".7"/>
  <ellipse cx="142" cy="134" rx="10" ry="6" fill="#ff8fa3" opacity=".7"/>
  <path d="M30 148q-14-4-12-18M170 148q14-6 10-20" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
`,
  // 厭世：攤平的貓「攤攤」
  yan: `  <ellipse cx="100" cy="178" rx="84" ry="8" fill="#000" opacity=".08"/>
  <path d="M176 160q22-8 16-30" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
  <path d="M176 160q22-8 16-30" fill="none" stroke="#cdc6ec" stroke-width="7" stroke-linecap="round"/>
  <path d="M18 164c0-22 30-28 52-32 4-20 16-30 30-30s26 10 30 30c22 4 52 10 52 32 0 14-164 14-164 0z" fill="#cdc6ec" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M76 114l-6-26 24 16M124 114l6-26-24 16" fill="#cdc6ec" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M82 130h12M106 130h12" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M94 142q3 4 6 0 3 4 6 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M60 150q6 4 12 0M128 150q6 4 12 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <path d="M136 92q8 12 0 17-8-5 0-17z" fill="#8fd3ff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40 70h14l-14 14h14M58 48h10l-10 10h10" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
`,
  // 職場：打領帶的企鵝「企企」
  zhi: `  <ellipse cx="100" cy="182" rx="56" ry="7" fill="#000" opacity=".08"/>
  <ellipse cx="84" cy="176" rx="14" ry="7" fill="#ffb347" stroke="${INK}" stroke-width="4"/>
  <ellipse cx="116" cy="176" rx="14" ry="7" fill="#ffb347" stroke="${INK}" stroke-width="4"/>
  <path d="M52 112q-16 22-6 40" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
  <path d="M52 112q-16 22-6 40" fill="none" stroke="#3d5a73" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="100" cy="116" rx="54" ry="62" fill="#3d5a73" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="100" cy="128" rx="38" ry="46" fill="#fff"/>
  <circle cx="84" cy="98" r="6" fill="${INK}"/><circle cx="116" cy="98" r="6" fill="${INK}"/>
  <circle cx="86" cy="96" r="2" fill="#fff"/><circle cx="118" cy="96" r="2" fill="#fff"/>
  <path d="M76 108q8 5 16 0M108 108q8 5 16 0" fill="none" stroke="#9aa9c4" stroke-width="3" stroke-linecap="round"/>
  <path d="M92 112h16l-8 9z" fill="#ffb347" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M95 132h10l-2 6 6 26-9 8-9-8 6-26z" fill="#ff5a5f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M148 112q22 8 16 30" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
  <path d="M148 112q22 8 16 30" fill="none" stroke="#3d5a73" stroke-width="7" stroke-linecap="round"/>
  <path d="M150 124h26v26q0 8-8 8h-10q-8 0-8-8z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M176 130q10 0 10 8t-10 8" fill="none" stroke="${INK}" stroke-width="4"/>
  <path d="M154 134h18" stroke="#c8865a" stroke-width="5" stroke-linecap="round"/>
  <path d="M158 116q-4-6 0-12M168 116q-4-6 0-12" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
`,
  // 溫暖：抱著愛心的熊「熊熊」
  nuan: `  <ellipse cx="100" cy="184" rx="52" ry="7" fill="#000" opacity=".08"/>
  <ellipse cx="100" cy="156" rx="44" ry="28" fill="#e0a96d" stroke="${INK}" stroke-width="5"/>
  <circle cx="62" cy="54" r="16" fill="#e0a96d" stroke="${INK}" stroke-width="5"/>
  <circle cx="138" cy="54" r="16" fill="#e0a96d" stroke="${INK}" stroke-width="5"/>
  <circle cx="62" cy="54" r="7" fill="#f6c9a0"/><circle cx="138" cy="54" r="7" fill="#f6c9a0"/>
  <circle cx="100" cy="92" r="46" fill="#e0a96d" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="100" cy="106" rx="19" ry="14" fill="#f8e2c8"/>
  <ellipse cx="100" cy="99" rx="7" ry="5" fill="${INK}"/>
  <path d="M93 108q7 7 14 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <path d="M76 88q6-6 12 0M112 88q6-6 12 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="72" cy="104" rx="9" ry="6" fill="#ff8fa3" opacity=".75"/>
  <ellipse cx="128" cy="104" rx="9" ry="6" fill="#ff8fa3" opacity=".75"/>
  <path d="M100 172c-26-16-34-28-30-38 4-10 18-12 30 0 12-12 26-10 30 0 4 10-4 22-30 38z" fill="#ff6b81" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M84 140q4-4 8-2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="68" cy="150" rx="12" ry="16" fill="#e0a96d" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="132" cy="150" rx="12" ry="16" fill="#e0a96d" stroke="${INK}" stroke-width="5"/>
`,
  // 勵志：綁頭帶的小雞「啾啾」
  li: `  <ellipse cx="100" cy="182" rx="50" ry="7" fill="#000" opacity=".08"/>
  <path d="M84 168v12M78 182h12M116 168v12M110 182h12" stroke="#ff9f43" stroke-width="5" stroke-linecap="round"/>
  <circle cx="100" cy="118" r="54" fill="#ffd93d" stroke="${INK}" stroke-width="5"/>
  <path d="M92 66q4-16 10-12 2-10 10-4" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M50 102q50-26 100 0l-2 12q-48-22-96 0z" fill="#ff4d4d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M146 104l22-12-4 14 14 2-24 8" fill="#ff4d4d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M74 120l18 4M126 120l-18 4" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="84" cy="132" r="5.5" fill="${INK}"/><circle cx="116" cy="132" r="5.5" fill="${INK}"/>
  <path d="M92 142h16l-8 10z" fill="#ff9f43" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="70" cy="148" rx="8" ry="5" fill="#ff8fa3" opacity=".7"/>
  <ellipse cx="130" cy="148" rx="8" ry="5" fill="#ff8fa3" opacity=".7"/>
  <path d="M150 130q20-10 18-36" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
  <path d="M150 130q20-10 18-36" fill="none" stroke="#ffd93d" stroke-width="7" stroke-linecap="round"/>
  <circle cx="168" cy="88" r="11" fill="#ffd93d" stroke="${INK}" stroke-width="4"/>
`
};
const MASCOTS = Object.fromEntries(Object.entries(MASCOT_BODY).map(([k, v]) =>
  [k, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${v}</svg>`]));
