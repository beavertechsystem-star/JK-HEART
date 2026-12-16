# JK-HEART｜建功心・社區情

## 系統分工

- GitHub Pages 提供前端：https://beavertechsystem-star.github.io/JK-HEART/
- Google Apps Script 提供 API、登入驗證與權限控制。
- 原 Google 試算表仍存放資料，Google Drive 繼續保存照片、影片與 PDF。
- 公開儲存庫只放前端與非機密文件，不放資料庫匯出檔、校內名單、成果紀錄或金鑰。

## 部署狀態（2026-12-16）

- GitHub Pages 已指向 `main` 分支根目錄並完成建置。
- Apps Script 正式 Web App 已更新為 API 版本 34；原部署網址保持不變，`doGet()` 僅回傳服務狀態。
- 前端已透過 GAS API 讀取公開成果；校內帳號登入已確認可進入主任工作區。
- API 回覆經 HtmlService 隱藏 iframe 傳回 GitHub 頁面；前端會檢查回覆來源與隨機請求 ID。
- 原 Apps Script 版本 32 保留為回復版本。
- 本次確認首頁讀取與主任登入；尚未逐項操作資料寫入、照片上傳、PDF 產生及補助簽收流程。

## 維護原則

1. 前端只提交至 GitHub，不提交後端程式碼或試算表資料。
2. 後端程式與設定只維護在 Apps Script／指定的私人 Drive 資料夾。
3. GAS 執行時使用部署者權限存取原本的試算表及 Drive；登入要求核對實際校內 Google 帳號。
4. 若更新失敗，可在 Apps Script「管理部署」將正式部署回復至版本 32。
