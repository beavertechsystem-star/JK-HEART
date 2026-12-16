# JK-HEART｜建功心・社區情

## 系統分工

- GitHub Pages 提供前端：`index.html`、`config.js`、`api.js`。
- Google Apps Script 提供 API、登入驗證與權限控制。
- 原 Google 試算表仍存放資料，Google Drive 繼續保存照片、影片與 PDF。
- 公開儲存庫只放前端與非機密文件，不放資料庫匯出檔、校內名單、成果紀錄或金鑰。

## API 與部署

- `config.js` 指向原 Apps Script Web App。
- 前端以隱藏表單和 iframe 傳送請求，GAS 回覆橋接頁只負責把 API 結果傳回前端。
- `backend/Code.gs` 與 `backend/Bridge.html` 是供 Apps Script 專案套用的後端版本；不要放入公開 GitHub。
- Apps Script 的公開入口不再提供完整網站頁面；GitHub Pages 是網站入口。
- 已建立獨立 API 測試部署，並確認 API 回覆及學校帳號登入可往返。正式入口要在 Pages 啟用後切換，避免網站中斷。

## 部署方式

1. GitHub Pages 指向 `main` 分支根目錄。
2. 確認 GitHub Pages 前端能載入，校內登入和公開展示頁面均正常。
3. 將正式 Apps Script Web App 更新到相同後端版本，維持原試算表與 Drive。
4. 舊的 Apps Script 網址改為 API 狀態回應；使用者改由 GitHub Pages 開啟網站。

此專案的資料仍只存在於 Google 試算表和 Drive，不會寫入 GitHub。
