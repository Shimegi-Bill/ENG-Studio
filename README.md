# ENG Studio 砌英文

俾英文初學嘅成年人學砌句嘅網頁 App：7 條句型、3 種加料，用有顏色嘅磁石睇清楚每粒字做緊乜。由 Bill Chiu 開發。

試到有效果之後，會轉做 iOS App。

## 內容
- **學**：10 關、30 課、150 句。每課大約 5 分鐘：睇同聽 → 砌、上色、填、聽、揀 → 冇顏色再砌一次
- **溫習**：學過嘅句子隔 1、3、7、14、30、60 日再問；答錯就由頭計
- **砌句機**：7 條句型自由換字，可以轉平時／琴日／聽日、唔、問
- **成績**：10 題測試（每種句型一句，課堂冇出現過），比較第一次同最近一次

## 檔案
| 檔案 | 用途 |
|---|---|
| `index.html` | 介面同程式 |
| `data.js` | 全部教材（句子、解釋、測試卷），同介面分開，iOS App 可以直接用 |
| `tools/check.js` | 檢查教材格式同版本號：`node tools/check.js` |
| `tools/play.js` | 自動玩晒 30 課、兩份測試、溫習：`node tools/play.js`（要 Playwright） |
| `manifest.webmanifest`、`*.png` | 主畫面圖示 |

## 上載之前
1. 改版本號：`index.html` 入面 `window.__ENG_VER` 同最尾 `data.js?v=` 要一樣
2. 行 `node tools/check.js`
3. `data.js` 每課固定 5 句：可以改字，唔好掉轉次序或者加減句數（進度用「關-課-句」編號儲存）

## 放上網
GitHub：Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save

## 教材
句型用一般英文文法分類（SV、SVO、SVC、SVA、SVOO、SVOC、SVOA）。名稱、例句、解釋、圖都係原創，冇用任何課程嘅教材。進度只存喺用戶部機。
