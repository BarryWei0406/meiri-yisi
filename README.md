# 每日一撕

一本放在 iPhone 桌面上的撕頁日曆：每天一句原創語錄（幹話、厭世、職場、溫暖、勵志輪替），往下拉撕掉一頁，可愛角色每天換裝，節日自動換造型，還能把當天的頁面分享成圖片。

**打開：** https://barrywei0406.github.io/meiri-yisi/

## 放到 iPhone 桌面
- **App 圖示**：用 Safari 打開上面的網址 → 分享 →「加入主畫面」
- **桌面小工具**：App 裡按「放到桌面」→「桌面小工具」，照步驟用免費的 Scriptable 加入

## 檔案
| 檔案 | 內容 |
|---|---|
| `quotes.js` | 365 句語錄（五種風格各 73 句） |
| `days.js` | 每天對應哪一句（由 `build.js` 產生） |
| `mascots.js` | 五隻角色的 SVG |
| `dress.js` | 每日換裝與節日造型的規則 |
| `app.js`、`index.html` | App 本體 |
| `widget.template.js` → `widget.js` | Scriptable 桌面小工具 |

## 改內容之後
```
node make_widget_images.js && python3 make_widget_images.py   # 改了角色或配件才需要
node build.js https://barrywei0406.github.io/meiri-yisi/
```

## 每日三塊內容（v3）

| 區塊 | 內容 | 檔案 |
|---|---|---|
| 日曆頁 | 每天一句原創語錄＋換裝角色 | `days.js`、`dress.js` |
| 今日經句 | 102 句佛經原文（皆已對照 CBETA 校對）＋白話＋生活例子，固定順序循環 | `sutras.js` |
| 今日塔羅 | 22 張大牌，正逆位共 44 種提醒；撕開今天時隨機抽一張，當天固定 | `tarot.js` |

每天第一次打開會先停在昨天那頁，要自己撕掉才會看到今天，同時翻開今日塔羅。

## 分享預覽（每天一張）

按「分享連結」時，網址是 `d/YYYY-MM-DD.html`。LINE／FB 會讀這一頁的預覽資訊，顯示當天日曆頁的預覽圖（`img/og/YYYY-MM-DD.jpg`），使用者點開後會自動轉回首頁。

目前產生到 2027-12-31，超過範圍時改用 `img/og.png`。每年底補下一年：

```
node make_og.js 2026-12-01 2028-12-31 https://barrywei0406.github.io/meiri-yisi/
```

## 角色小劇場

每句語錄都配了一段約 6 秒的三幕小劇場（共 29 種，例如數錢→錢長翅膀飛走→跌倒「我的錢…」），結尾會冒一句小對白。撕開當天時演一次，點角色可以重播。對照表在 `acts.js`，由 `make_acts.js` 產生；劇情與對白在 `anim.js` 的 `S`。改了語錄或想換動作時，修改 `make_acts.js` 裡的清單後執行：

```
node make_acts.js
```
