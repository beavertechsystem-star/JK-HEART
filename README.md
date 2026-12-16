# JK-HEART｜建功心・社區情

## 系統分工

- GitHub Pages 提供前端：`index.html`、`config.js`、`api.js`。
- Apps Script 提供後端 API，負責登入驗證、權限判斷與資料操作。
- Google 試算表仍是資料來源；Google Drive 繼續保存照片、影片和 PDF。
- 試算表匯出檔、名單、活動紀錄、Drive 檔案與 Gemini 金鑰不放入 GitHub。

## 目前狀態

此分支準備將前端從 `google.script.run` 改為隱藏表單／iframe API 通訊。GAS 草稿使用 `doPost` 分派請求，`doGet` 只回傳服務狀態，並以獨立的 `Bridge.html` 傳回 API 結果；它不提供平台完整網頁。

Apps Script 專案尚未更新及重新部署，GitHub Pages 尚未啟用。校內帳號驗證與上傳／PDF 等操作需在原專案部署後確認，完成前請不要將此分支設為正式網站。

Apps Script 後端程式只保存在使用者的私人 Google Drive 專案資料夾，不納入本儲存庫。