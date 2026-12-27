// 每句語錄配一個小動畫（依語錄內容挑選），輸出 acts.js：{ 語錄文字: 動作 }
// 用法：node make_acts.js
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'quotes.js'), 'utf8');
const QUOTES = new Function(src + '; return QUOTES;')();

// 順序與 quotes.js 各分類一一對應
const LIST = {
  gan: `run melt money sleep dots eat cry dots melt battery
        idea melt dots phone money melt clock sweat clock eat
        think dots eat sparkle eat sparkle love money music dizzy
        clock sparkle melt sleep phone think cold think sleep dots
        money eat sleep eat phone eat sleep money money night
        eat eat angry eat run melt money run sparkle sweat
        money dots sleep cold eat rain think battery think battery
        run run sweat`,
  yan: `melt dots sleep clock eat battery sleep melt sweat sleep
        think melt battery dizzy dots sleep dots money cold sun
        fall money think sleep dots sweat clock dots rain sweat
        battery night run clock eat melt melt sleep run sweat
        rain eat melt night melt eat sleep coffee eat sleep
        sparkle melt clock melt eat cry rain fall sweat rain
        clock battery phone eat night melt dots dizzy sleep sleep
        sweat night battery`,
  zhi: `melt money dots dizzy music clock money sweat eat sweat
        run sleep dizzy sweat rain clock sweat dots money eat
        phone sweat angry run money sweat dizzy coffee dizzy think
        dots cheer clock dots music sweat clock clock dizzy dizzy
        coffee rain sleep sweat clock sweat angry sweat music coffee
        battery think cold clock battery love melt dizzy think sweat
        run money sweat sparkle eat money party eat dizzy music
        sleep idea clock`,
  nuan: `love grow sparkle sleep love eat love cold love sparkle
        sparkle eat sun phone sparkle grow cry night rain love
        love love love cheer sparkle love night sparkle coffee music
        love eat love rain love love sleep love eat rise
        grow grow love love party eat sun bubble music love
        night music sparkle sun sparkle eat love coffee sun melt
        eat cold love grow cheer night love sparkle sparkle love
        sun sleep party`,
  li: `rise run cheer cheer run fall run sun cheer cheer
       sweat cheer grow sparkle run sparkle fall grow idea clock
       rise cheer clock cheer sparkle run cheer rise eat rise
       idea clock grow night grow rise idea cheer sleep party
       battery sun rise grow think grow run cheer bubble grow
       run rise sparkle melt run sun rise cheer grow grow
       sparkle cheer run cheer idea sun party sun run grow
       sparkle cheer rise`
};

const VALID = 'sleep sweat coffee money eat love cheer sparkle rain cry angry think idea clock phone battery melt dizzy music sun grow run dots fall rise night party cold bubble'.split(' ');
const out = {};
const count = {};
for (const cat of Object.keys(QUOTES)) {
  const acts = LIST[cat].trim().split(/\s+/);
  if (acts.length !== QUOTES[cat].length) throw new Error(`${cat}: ${acts.length} 個動作，但有 ${QUOTES[cat].length} 句`);
  QUOTES[cat].forEach((q, i) => {
    if (!VALID.includes(acts[i])) throw new Error(`未知動作 ${acts[i]}（${cat}${i}）`);
    out[q] = acts[i];
    count[acts[i]] = (count[acts[i]] || 0) + 1;
  });
}
fs.writeFileSync(path.join(__dirname, 'acts.js'), `// 由 make_acts.js 產生：每句語錄搭配的小動畫\nconst ACTS = ${JSON.stringify(out)};\n`);
console.log(Object.keys(out).length, 'quotes');
console.log(Object.entries(count).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${v}`).join(' '));
