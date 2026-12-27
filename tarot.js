// 今日塔羅：22 張大阿爾克那，正位／逆位各一則今日提醒；牌面為原創插圖
const TAROT = (() => {
  const K = '#3a2f45';
  const sw = `stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const star = (x, y, r, fill = '#ffd43b') => `<path d="M${x} ${y - r}l${r * .3} ${r * .7} ${r * .7} ${r * .3}-${r * .7} ${r * .3}-${r * .3} ${r * .7}-${r * .3}-${r * .7}-${r * .7}-${r * .3} ${r * .7}-${r * .3}z" fill="${fill}" ${sw}/>`;

  // 牌面圖示：畫在 100×100 的框裡
  const ART = [
    // 0 愚者：綁著小包袱的手杖和小花
    `<path d="M26 82L66 26" ${sw} fill="none" stroke-width="4"/><path d="M58 22q14-8 22 4t-6 18q-14 6-18-6z" fill="#ff8fb8" ${sw}/><circle cx="28" cy="86" r="0"/><path d="M30 88q-6-12 4-16M30 88q8-8 14 0" fill="none" ${sw}/><circle cx="36" cy="70" r="5" fill="#ffd43b" ${sw}/>${star(78, 70, 7)}`,
    // I 魔術師：魔杖與無限符號
    `<path d="M30 40c10-12 20-12 20 0s10 12 20 0-10-12-20 0-10 12-20 0z" fill="none" ${sw} stroke="#7d5fb8" stroke-width="4"/><path d="M50 52v36" ${sw} stroke-width="5"/><circle cx="50" cy="52" r="6" fill="#fff" ${sw}/>${star(24, 74, 6)}${star(76, 78, 5)}`,
    // II 女祭司：彎月與書
    `<path d="M60 14a22 22 0 1 0 14 38A18 18 0 0 1 60 14z" fill="#d9d3f2" ${sw}/><path d="M24 66h24q2 0 2 2v20H26q-2 0-2-2zM76 66H52q-2 0-2 2v20h24q2 0 2-2z" fill="#fff" ${sw}/><path d="M30 74h14M56 74h14M30 80h12M56 80h12" stroke="#b8b0d8" stroke-width="2.4"/>`,
    // III 皇后：花與愛心
    `<path d="M50 88V54" stroke="#4caf50" stroke-width="4" stroke-linecap="round"/><path d="M50 72q-14-4-18-16 14 0 18 16zM50 66q12-6 18-16-14 0-18 16z" fill="#7bd389" ${sw}/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(50 + Math.sin(a * Math.PI / 180) * 11).toFixed(1)}" cy="${(34 - Math.cos(a * Math.PI / 180) * 11).toFixed(1)}" r="9" fill="#ffb3c6" ${sw}/>`).join('')}<circle cx="50" cy="34" r="7" fill="#ffd43b" ${sw}/>`,
    // IV 皇帝：方正的王冠
    `<path d="M22 70V36l14 14 14-22 14 22 14-14v34z" fill="#ffd23f" ${sw}/><rect x="20" y="70" width="60" height="12" rx="3" fill="#e5484d" ${sw}/><circle cx="50" cy="56" r="5" fill="#6cc4ff" ${sw}/>`,
    // V 教皇：交叉的鑰匙
    `<g fill="#ffd23f" ${sw}><circle cx="34" cy="28" r="10"/><circle cx="66" cy="28" r="10"/></g><path d="M40 36l32 48M60 36L28 84" ${sw} stroke-width="5"/><path d="M66 76l8-4M70 82l6-3M34 76l-8-4M30 82l-6-3" ${sw}/><circle cx="34" cy="28" r="3.5" fill="#fff"/><circle cx="66" cy="28" r="3.5" fill="#fff"/>`,
    // VI 戀人：兩顆心
    `<path d="M38 74C20 62 16 52 20 44c4-8 14-8 18 0 4-8 14-8 18 0 4 8 0 18-18 30z" fill="#ff6b81" ${sw}/><path d="M64 64C50 55 47 47 50 41c3-6 11-6 14 0 3-6 11-6 14 0 3 6 0 14-14 23z" fill="#ffb3c6" ${sw}/>${star(74, 24, 6)}`,
    // VII 戰車：小車與旗子
    `<rect x="24" y="44" width="52" height="26" rx="6" fill="#4dabf7" ${sw}/><circle cx="36" cy="76" r="10" fill="#fff" ${sw}/><circle cx="64" cy="76" r="10" fill="#fff" ${sw}/><circle cx="36" cy="76" r="3" fill="${K}"/><circle cx="64" cy="76" r="3" fill="${K}"/><path d="M50 44V16" ${sw}/><path d="M50 16h20l-6 7 6 7H50z" fill="#ff6b6b" ${sw}/>`,
    // VIII 力量：溫柔的獅子
    `<circle cx="50" cy="52" r="30" fill="#ffb347" ${sw}/><circle cx="50" cy="54" r="20" fill="#ffd79a" ${sw}/><circle cx="43" cy="50" r="2.8" fill="${K}"/><circle cx="57" cy="50" r="2.8" fill="${K}"/><path d="M47 58h6l-3 3z" fill="${K}"/><path d="M44 64q6 5 12 0" fill="none" ${sw}/><ellipse cx="38" cy="58" rx="4" ry="2.5" fill="#ff8fa3" opacity=".7"/><ellipse cx="62" cy="58" rx="4" ry="2.5" fill="#ff8fa3" opacity=".7"/>`,
    // IX 隱者：提燈
    `<path d="M50 10v10" ${sw}/><path d="M38 24h24l-4 8H42z" fill="#5b4f8a" ${sw}/><rect x="38" y="32" width="24" height="34" rx="4" fill="#fff3bf" ${sw}/>${star(50, 49, 8)}<path d="M36 66h28l-4 8H40z" fill="#5b4f8a" ${sw}/><path d="M26 40l-6-3M74 40l6-3M24 54h-7M76 54h7" stroke="#ffd43b" stroke-width="3" stroke-linecap="round"/>`,
    // X 命運之輪
    `<circle cx="50" cy="50" r="32" fill="#ffe8a3" ${sw}/><circle cx="50" cy="50" r="22" fill="none" ${sw}/>${[0, 45, 90, 135].map(a => `<path d="M${(50 + Math.cos(a * Math.PI / 180) * 32).toFixed(1)} ${(50 + Math.sin(a * Math.PI / 180) * 32).toFixed(1)}L${(50 - Math.cos(a * Math.PI / 180) * 32).toFixed(1)} ${(50 - Math.sin(a * Math.PI / 180) * 32).toFixed(1)}" ${sw}/>`).join('')}<circle cx="50" cy="50" r="7" fill="#ff6b81" ${sw}/>`,
    // XI 正義：天秤
    `<path d="M50 16v66M34 84h32M24 34h52" ${sw} stroke-width="3.5"/><circle cx="50" cy="16" r="4" fill="#ffd43b" ${sw}/><path d="M24 34l-10 22M24 34l10 22M76 34l-10 22M76 34l10 22" ${sw}/><path d="M12 56h24a12 8 0 0 1-24 0zM64 56h24a12 8 0 0 1-24 0z" fill="#ffd43b" ${sw}/>`,
    // XII 倒吊人：倒掛的小人與光環
    `<path d="M20 18h60M50 18v20" ${sw} stroke-width="4"/><path d="M50 38q-12 6-8 16M50 38q12 6 8 16" fill="none" ${sw}/><rect x="40" y="48" width="20" height="22" rx="8" fill="#74c0fc" ${sw}/><circle cx="50" cy="80" r="9" fill="#ffd79a" ${sw}/><circle cx="50" cy="80" r="15" fill="none" stroke="#ffd43b" stroke-width="3" stroke-dasharray="3 4"/>`,
    // XIII 死神（轉化）：破繭的蝴蝶
    `<path d="M50 34v44" ${sw} stroke-width="4"/><path d="M50 44C38 22 14 26 20 44c4 12 20 10 30 6zM50 44c12-22 36-18 30 0-4 12-20 10-30 6zM50 56c-10 2-24 6-20 18 4 8 16 2 20-10zM50 56c10 2 24 6 20 18-4 8-16 2-20-10z" fill="#b197fc" ${sw}/><path d="M48 34q-6-10-10-12M52 34q6-10 10-12" fill="none" ${sw}/>`,
    // XIV 節制：兩只杯子互相倒水
    `<path d="M16 30h26l-4 22H20z" fill="#fff" ${sw}/><path d="M58 50h26l-4 22H62z" fill="#fff" ${sw}/><path d="M40 34q16 4 22 18" fill="none" stroke="#74c0fc" stroke-width="5" stroke-linecap="round"/><path d="M62 58h18" stroke="#74c0fc" stroke-width="5"/><path d="M20 36h18" stroke="#74c0fc" stroke-width="5"/>${star(28, 76, 6)}`,
    // XV 惡魔：鎖鏈與小角
    `<path d="M30 30l8 14 12-8 12 8 8-14 2 26q-22 18-44 0z" fill="#ff6b6b" ${sw}/><circle cx="42" cy="52" r="3" fill="${K}"/><circle cx="58" cy="52" r="3" fill="${K}"/><path d="M44 62q6 4 12 0" fill="none" ${sw}/>${[0, 1, 2].map(i => `<ellipse cx="${30 + i * 20}" cy="82" rx="10" ry="6" fill="none" ${sw} stroke="#868e96" stroke-width="4"/>`).join('')}`,
    // XVI 高塔：閃電打中高塔
    `<path d="M36 88V36h28v52z" fill="#dee2e6" ${sw}/><path d="M32 36h36l-4-10H36z" fill="#ffd43b" ${sw}/><rect x="45" y="48" width="10" height="12" rx="5" fill="${K}"/><rect x="45" y="68" width="10" height="12" rx="5" fill="${K}"/><path d="M70 8L58 26h10L56 44" fill="none" stroke="#ffd43b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`,
    // XVII 星星
    `${star(50, 44, 26)}${star(20, 20, 7, '#fff')}${star(82, 24, 6, '#fff')}${star(22, 76, 6, '#fff')}${star(80, 78, 7, '#fff')}`,
    // XVIII 月亮：有臉的月亮與水滴
    `<path d="M58 12a34 34 0 1 0 22 52A28 28 0 0 1 58 12z" fill="#ffe066" ${sw}/><path d="M44 46q4-3 8 0" fill="none" ${sw}/><path d="M42 60q6 4 12 0" fill="none" ${sw}/><path d="M78 72q6 8 4 11a4 4 0 0 1-8 0q-1-3 4-11zM88 50q5 6 3 9a3.5 3.5 0 0 1-7 0q-1-3 4-9z" fill="#74c0fc" ${sw}/>`,
    // XIX 太陽：笑臉太陽
    `${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(50 + Math.cos(a) * 30).toFixed(1)} ${(50 + Math.sin(a) * 30).toFixed(1)}L${(50 + Math.cos(a) * 42).toFixed(1)} ${(50 + Math.sin(a) * 42).toFixed(1)}" stroke="#ff9f43" stroke-width="5" stroke-linecap="round"/>`; }).join('')}<circle cx="50" cy="50" r="24" fill="#ffd43b" ${sw}/><path d="M40 46q3-4 6 0M54 46q3-4 6 0" fill="none" ${sw}/><path d="M42 56q8 8 16 0" fill="none" ${sw}/><ellipse cx="38" cy="54" rx="4" ry="2.5" fill="#ff8fa3"/><ellipse cx="62" cy="54" rx="4" ry="2.5" fill="#ff8fa3"/>`,
    // XX 審判：號角與音符
    `<path d="M18 62l40-26v44z" fill="#ffd23f" ${sw}/><rect x="10" y="56" width="12" height="12" rx="3" fill="#ffd23f" ${sw}/><path d="M58 36q14 22 0 44" fill="#ffe8a3" ${sw}/><path d="M72 40q8 6 8 18M78 30q12 10 12 28" fill="none" stroke="#ff9f43" stroke-width="3.5" stroke-linecap="round"/>${star(30, 26, 6)}`,
    // XXI 世界：花環與地球
    `<circle cx="50" cy="50" r="34" fill="none" stroke="#7bd389" stroke-width="7"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<ellipse cx="${(50 + Math.cos(a) * 34).toFixed(1)}" cy="${(50 + Math.sin(a) * 34).toFixed(1)}" rx="5" ry="3" transform="rotate(${(i * 36 + 90)} ${(50 + Math.cos(a) * 34).toFixed(1)} ${(50 + Math.sin(a) * 34).toFixed(1)})" fill="#4caf50"/>`; }).join('')}<circle cx="50" cy="50" r="20" fill="#74c0fc" ${sw}/><path d="M38 44q6-6 12-2t6 8q-6 4-10 0t-8-6zM54 58q6 0 8 4-4 6-10 4z" fill="#7bd389"/>`
  ];

  const CARDS = [
    { n: '愚者', c: '#ffd8a8', up: ['新的開始', '勇敢嘗試', '輕鬆自在'], upM: '今天適合嘗試一件從沒做過的事：換條路上班、點一道沒吃過的菜。別想太多，跨出去就對了。', rv: ['太衝動', '猶豫不前'], rvM: '想做的事先停三秒想一想，避免衝動下決定；但也別因為怕失敗就完全不動。' },
    { n: '魔術師', c: '#d0bfff', up: ['行動力', '資源齊全', '表現自己'], upM: '你需要的東西其實都在手上了，今天把想法變成行動，會有不錯的成果。適合提案、開口爭取。', rv: ['分心', '只說不做'], rvM: '今天容易東摸西摸、什麼都碰一點。挑一件最重要的事先完成，比同時開十個分頁有用。' },
    { n: '女祭司', c: '#d9d3f2', up: ['直覺', '安靜', '內在智慧'], upM: '今天多聽自己的直覺。會議上少說一點、多觀察一點，你會看到別人沒注意的細節。', rv: ['想不清楚', '忽略感覺'], rvM: '心裡有點不踏實的事，別硬壓下去。找個安靜的時間寫下來，答案會比較清楚。' },
    { n: '皇后', c: '#ffc9d6', up: ['豐盛', '照顧', '享受生活'], upM: '今天適合好好犒賞自己：吃頓好的、買束花、對身邊的人溫柔一點。你給出的愛會回到你身上。', rv: ['付出太多', '忘了自己'], rvM: '照顧別人之餘，也記得照顧自己。今天可以說一次「不」，把一點時間留給自己。' },
    { n: '皇帝', c: '#ffe08a', up: ['秩序', '負責', '掌握局面'], upM: '今天適合整理計畫、訂規則、做決定。你的穩重會讓身邊的人安心，大膽拿出主導權吧。', rv: ['太固執', '控制太多'], rvM: '今天容易想事事都照自己的方式來。試著放手讓別人做一部分，結果可能比你想的好。' },
    { n: '教皇', c: '#fff3bf', up: ['學習', '請教前輩', '守住原則'], upM: '遇到卡關的事，今天很適合去請教有經驗的人。一句建議，可能省下你好幾天的摸索。', rv: ['想打破框架', '不想被說教'], rvM: '覺得規矩綁手綁腳？可以提出新做法，但先聽完別人的理由，再決定要不要改。' },
    { n: '戀人', c: '#ffb3c6', up: ['心意相通', '好的選擇', '和諧關係'], upM: '今天的人際運很好，適合約會、和朋友聊天、修復關係。面對選擇時，選讓你心裡踏實的那個。', rv: ['猶豫不決', '想法不合'], rvM: '和人意見不同時，先別急著說服對方。說出你真正在意的是什麼，比爭對錯更有用。' },
    { n: '戰車', c: '#a5d8ff', up: ['前進', '意志力', '勝利'], upM: '今天衝勁十足，適合處理拖很久的事、爭取想要的東西。專注目標，一路往前就會贏。', rv: ['方向亂了', '衝太快'], rvM: '今天容易急躁、橫衝直撞。先確認方向再出發，慢一點反而比較快到。' },
    { n: '力量', c: '#ffd79a', up: ['溫柔的力量', '耐心', '勇氣'], upM: '今天會遇到需要耐心的人或事。用溫柔代替硬碰硬，你會發現自己其實很有力量。', rv: ['沒自信', '情緒失控'], rvM: '覺得自己不夠好的時候，想想你已經撐過多少事。情緒上來時，先深呼吸再說話。' },
    { n: '隱者', c: '#c5c0e8', up: ['獨處', '反思', '找到答案'], upM: '今天適合安靜一點，給自己一段獨處的時間。關掉通知、散個步，心裡的答案會浮出來。', rv: ['太封閉', '一個人悶著'], rvM: '一個人想太久容易鑽牛角尖。今天找個信任的人聊聊，會輕鬆很多。' },
    { n: '命運之輪', c: '#ffe8a3', up: ['轉機', '好運', '順勢而為'], upM: '今天可能有意外的好消息或新機會出現。順著變化走，別錯過敲門的好運。', rv: ['時機未到', '小波折'], rvM: '事情沒照計畫走也沒關係，輪子總會轉。今天先做好準備，等待下一個好時機。' },
    { n: '正義', c: '#d3f9d8', up: ['公平', '做決定', '種什麼得什麼'], upM: '今天適合做重要決定、處理合約或談條件。保持公正，你的付出會得到該有的回報。', rv: ['不公平', '逃避責任'], rvM: '覺得被不公平對待時，先把事實整理清楚再溝通。自己該扛的部分，也大方承擔。' },
    { n: '倒吊人', c: '#d0ebff', up: ['換個角度', '暫停一下', '耐心等待'], upM: '卡住的事今天不必硬推。換個角度看，或乾脆先放一放，答案可能會自己出現。', rv: ['白費力氣', '一直卡住'], rvM: '同一個方法試了很多次都不行，今天就換一個吧。堅持很好，但不是在原地打轉。' },
    { n: '死神', c: '#e5dbff', up: ['結束與重生', '斷捨離', '翻開新頁'], upM: '這張牌不可怕，它代表舊的結束、新的開始。今天適合整理房間、刪掉舊檔案、放下一件該放的事。', rv: ['抗拒改變', '捨不得放手'], rvM: '明知道該結束的事卻一直拖著，只會更累。今天先放下一件小事，讓自己輕一點。' },
    { n: '節制', c: '#c3fae8', up: ['平衡', '剛剛好', '調和'], upM: '今天凡事剛剛好就好：吃八分飽、工作和休息都照顧到。你的平穩會讓事情順利。', rv: ['失去平衡', '太過頭'], rvM: '最近是不是吃太多、睡太少、或工作太滿？今天挑一件事調整回來就好。' },
    { n: '惡魔', c: '#ffc9c9', up: ['誘惑', '執著', '看見束縛'], upM: '今天特別容易被誘惑：衝動購物、熬夜追劇、吃宵夜。看見讓你停不下來的東西，就是掙脫的第一步。', rv: ['掙脫束縛', '戒掉壞習慣'], rvM: '好消息！今天很適合擺脫一個壞習慣，或離開讓你不舒服的關係。你比想像中更自由。' },
    { n: '高塔', c: '#e9ecef', up: ['突然的變化', '打破舊局'], upM: '今天可能有計畫外的變動。別慌，有時候舊的倒下，是為了蓋更好的新房子。', rv: ['危機減輕', '害怕改變'], rvM: '原本擔心的事，可能沒有想像中嚴重。該改變的地方，與其等它爆炸，不如自己先動手。' },
    { n: '星星', c: '#d0ebff', up: ['希望', '療癒', '靈感'], upM: '今天是充滿希望的一天。對未來許個小願望，做一件讓自己變好的小事，好運正在靠近。', rv: ['失去信心', '期待落空'], rvM: '如果覺得有點失望，別急著放棄。星星白天也在，只是你暫時看不到而已。' },
    { n: '月亮', c: '#fff3bf', up: ['不安', '迷霧', '想太多'], upM: '今天心情容易起伏，也容易想太多。重要的決定可以晚點再做，先別把猜測當成事實。', rv: ['真相浮現', '不安消散'], rvM: '困擾你一陣子的事，今天可能突然想通了。霧散了，路就清楚了。' },
    { n: '太陽', c: '#ffec99', up: ['快樂', '成功', '充滿活力'], upM: '超級好牌！今天做什麼都容易順利，心情也很好。把你的好心情分享出去，會讓整天更閃亮。', rv: ['小小低潮', '熱情降溫'], rvM: '今天電量稍微低一點也沒關係，太陽只是被雲遮住。曬曬太陽、吃點甜的，很快就會回來。' },
    { n: '審判', c: '#ffe8cc', up: ['覺醒', '重新出發', '好消息'], upM: '今天適合重新開始一件放下很久的事，或回覆一個等了很久的訊息。你會聽到想聽的消息。', rv: ['太苛責自己', '猶豫要不要'], rvM: '別一直回頭責怪過去的自己。今天原諒自己一次，給自己重新開始的機會。' },
    { n: '世界', c: '#d3f9d8', up: ['圓滿', '完成', '收穫'], upM: '今天適合收尾、完成、慶祝。一件努力很久的事將有好結果，記得好好獎勵自己。', rv: ['差臨門一腳', '還沒完成'], rvM: '只差最後一步了，別在這裡停下。今天把剩下的一小塊完成，就能看到完整的風景。' }
  ];
  const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

  // 同一個標籤裡重複的屬性只留最後一個（SVG 當圖片載入時對重複屬性很嚴格）
  const dedupe = svg => svg.replace(/<([a-z]+)((?:\s+[a-z-]+="[^"]*")+)\s*(\/?)>/gi, (m, tag, attrs, sl) => {
    const map = new Map();
    for (const [, k, v] of attrs.matchAll(/([a-z-]+)="([^"]*)"/gi)) { map.delete(k); map.set(k, v); }
    return `<${tag}${[...map].map(([k, v]) => ` ${k}="${v}"`).join('')}${sl ? '/' : ''}>`;
  });
  // 整張牌的 SVG（100×160）
  function face(i) {
    const c = CARDS[i];
    return dedupe(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 160">
      <rect x="2" y="2" width="96" height="156" rx="10" fill="#fffdf7" ${sw}/>
      <rect x="9" y="9" width="82" height="142" rx="6" fill="${c.c}" stroke="${K}" stroke-width="1.4" opacity=".9"/>
      <text x="50" y="27" text-anchor="middle" font-family="Fredoka,Georgia,serif" font-weight="700" font-size="13" fill="${K}">${ROMAN[i]}</text>
      <g transform="translate(8 33) scale(.84)">${ART[i]}</g>
      <rect x="18" y="122" width="64" height="22" rx="11" fill="#fffdf7" stroke="${K}" stroke-width="1.6"/>
      <text x="50" y="138" text-anchor="middle" font-family="Huninn,'PingFang TC',sans-serif" font-size="12.5" fill="${K}">${c.n}</text>
    </svg>`);
  }
  const back = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 160">
      <rect x="2" y="2" width="96" height="156" rx="10" fill="#3d3560" ${sw}/>
      <rect x="9" y="9" width="82" height="142" rx="6" fill="none" stroke="#ffd43b" stroke-width="1.6" stroke-dasharray="4 3"/>
      ${star(50, 80, 16)}${star(26, 34, 5, '#fff')}${star(74, 30, 4, '#fff')}${star(28, 126, 4, '#fff')}${star(74, 128, 5, '#fff')}
      <path d="M62 52a12 12 0 1 0 8 18 10 10 0 0 1-8-18z" fill="#fff3bf" opacity=".9"/>
    </svg>`;

  return { CARDS, ROMAN, face, back };
})();
