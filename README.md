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
