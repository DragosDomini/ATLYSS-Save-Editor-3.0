[English](README.md) | 繁體中文

<p align="center">
  <img src="public/image/atlyss_save_editor_logo.png" alt="ATLYSS Save Editor" width="400" />
</p>

<h1 align="center">ATLYSS 存檔修改器 v3.0</h1>

<p align="center">
  給 <strong>ATLYSS</strong> 用的本地瀏覽器存檔修改工具。可安裝成離線 PWA 使用，連線時會自動同步最新物品資料與 Steam 更新日誌。
</p>

---

## 功能簡介

- 直接在瀏覽器編輯 ATLYSS 角色存檔（載入整個 `profileCollections` 資料夾、單選檔案、拖曳檔案，或先用內建範例存檔測試）。
- 可切換視覺化**欄位編輯**（內建種族、職業、詞綴與可搜尋物品下拉選單）或**原始 JSON** 編輯模式。
- 在存檔列表、角色資訊列與種族選項中顯示對應的種族圖示（`Poon`、`Kubold`、`Imp`、`Chang`、`Byrdle`）。
- 內建可搜尋的**物品目錄**（含分類與版本篩選）；有網路時會從 `atlyss.wiki.gg` 同步最新物品與圖示，離線時自動改用內建的 `72025.a3` 與 `Beta 1.5.8a` 資料。
- 可查看從 Steam（`appid 2768430`）抓取的**更新日誌**，頁尾的遊戲版本號也會自動更新。
- 支援 PWA 安裝與 Service Worker 離線快取，斷網也能完整編輯與匯出存檔。
- 支援 32 種語言（Steam 官方 31 種語言加上印地語），並附帶可靜音與調整音量的背景音樂控制。

---

## 使用步驟

> 覆蓋遊戲存檔前，請先備份整個 `profileCollections` 資料夾。

1. 需要時可先在上方切換介面語言。
2. *（選用）* 選擇物品設定預設集（合併、`72025.a3`、`Beta 1.5.8a`），或上傳自訂的 `item_config.json`。
3. 從以下路徑載入存檔：
   ```text
   [Steam 安裝路徑]\Steam\steamapps\common\ATLYSS\ATLYSS_Data\profileCollections
   ```
4. 選取要修改的角色存檔（例如 `atl_characterProfile_0`），在**欄位**或**原始 JSON** 中修改數值。
   - 滑鼠停在欄位名稱上可看到原本的 JSON 鍵名。
5. 點擊**下載修改後的檔案**（保留預設移除 `.json` 副檔名即可直接替換）。
6. 把下載的檔案放回 `profileCollections` 資料夾，再開遊戲。

![物品設定預覽](public/image/item_config.png)

---

## 本地啟動

需要 **Node.js**（建議 v22 以上）。

```bash
npm install
npm run dev      # 開發模式 (http://localhost:3000)
npm run lint     # TypeScript 型別檢查
npm run build    # 打包 dist/ 與 Service Worker
npm start        # 啟動正式版伺服器 (port 3000)
```

### 後端路由

`server.ts` 除了提供頁面外，也代理了幾個公開 API 以免瀏覽器遇到 CORS 阻擋：

- `GET /api/items` — 從 `atlyss.wiki.gg` 解析並快取可取得物品清單
- `GET /api/item-icon?name=...` — 代理並快取物品圖示
- `GET /api/patch-notes` — 從 Steam 抓取並快取 ATLYSS 更新日誌

存檔本身全程都在你的瀏覽器本地處理，不會上傳到伺服器。

---

## 致謝與授權

原作者：**JingShing**  
更新維護：**CyndyrAeternum/DragosDomini** · © 2026

依據 [BSD 3-Clause License](LICENSE) 釋出。
