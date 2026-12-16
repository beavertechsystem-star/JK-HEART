# JK-HEART｜建功心・社區情

本儲存庫只放網站前端原始碼。Google 試算表、Drive 檔案、教師名單與其他業務資料仍留在原有 Google 服務，不放進 GitHub。

## 目前狀態

- `index.html`：由使用者提供的前端 V2.2.9 原始碼整理而來。
- 前端目前仍呼叫 `google.script.run`，需要 Apps Script 的 HtmlService 頁面環境。
- 獨立 GitHub Pages 前端所需的 GAS API 串接尚未完成；目前不應將此版本當作已可獨立運作的網站。
- 下一階段需先改造前端 API client，並在 Apps Script 加上供前端呼叫的後端介面，同時保留資料在原試算表與 Drive。

目前先保存前端程式碼與版本；未包含後端 `Code.gs`、試算表資料、Drive 檔案或 API 金鑰。