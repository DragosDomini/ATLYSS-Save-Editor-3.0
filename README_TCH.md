[English](README.md) | 繁體中文

<p align="center">
  <img src="public/image/atlyss_save_editor_logo.png" alt="ATLYSS Save Editor" width="420" />
</p>

<h1 align="center">ATLYSS 存檔修改器 — v3.0</h1>

<p align="center">
  專為 <strong>ATLYSS</strong> 打造的瀏覽器存檔修改器，已對應 <strong>12026.a3</strong> 更新，內建智慧下拉選單、可搜尋物品目錄、32 種語言與即時 Steam 更新日誌。
</p>

---

## v3.0 更新內容

- **即時 ATLYSS 更新日誌** — 在頁面底部與**物品目錄**、**使用教學**並列的 **Patch Notes** 折疊面板。透過內建的 `/api/patch-notes` 端點自動抓取官方 Steam 公告（App ID `2768430`，快取 10 分鐘），支援版本下拉選單、手動重新整理、外部 Steam 連結，以及離線內建備援資料（`12026.a3` 至 `Beta 1.5.8a`）。
- **12026.a3 校對與全新標誌** — 已比對 **ATLYSS `12026.a3`** 裝備與介面名稱變更（例如 *Sword → Blade* 與 *Main Hand / Off Hand* 欄位），並換上全新的透明背景 **ATLYSS Save Editor** 標誌與整合頁尾版權標示。
- **智慧欄位下拉選單與更清晰的標籤** — 內建 `_raceTag`、`_classTag`、`_classID`、`_modifierID`、`_modifierTag` 下拉選單，以及僅顯示可取得物品的可搜尋 `_itemName` 選單。顯示時隱藏開頭底線方便閱讀，滑鼠懸停與匯出時仍完整保留原始 JSON 鍵名。
- **升級版物品目錄** — 將分類按鈕整合為精簡的分類下拉選單，合併 `72025.a3` 與 `Beta 1.5.8a` 物品資料並新增**更新版本**篩選與欄位，同時過濾內部 Unity 資源項目與無法取得的測試物品。
- **32 種語言支援** — 完整支援全部 31 種 Steam 官方平台語言（含 `es-419`、`pt-PT`、`da`、`no`、`bg`、`ms` 及 `Español (España)`）與印地語（`hi`），支援 RTL 版面配置，並涵蓋編輯器、教學、物品目錄與更新日誌。
- **完整內建使用教學** — 6 步驟操作說明、控制項圖例、疑難排解提示、一鍵複製 Steam 存檔路徑按鈕與 `item_config.png` 預覽圖。

---

## 主要功能

- **彈性載入存檔** — 支援載入整個 `profileCollections` 資料夾、選取單一存檔、拖曳檔案至頁面，或直接試用內建範例存檔（`atl_characterProfile_0`）。
- **雙編輯模式** — 可在結構化**欄位編輯**與具即時驗證的**原始 JSON** 編輯模式間自由切換。
- **自訂設定檔支援** — 可選上傳自訂 `item_config.json`，並自動與內建欄位下拉選單合併。
- **版本預設集** — 支援切換合併、`72025.a3` 與 `Beta 1.5.8a` 預設設定。
- **安全匯出** — 預設自動移除 `.json` 副檔名，方便直接覆蓋 ATLYSS 存檔。
- **本地端存檔處理** — 存檔僅在瀏覽器本地解析與修改，不會上傳至伺服器；後端僅提供應用程式靜態檔與公開 Steam 更新日誌代理。

---

## 如何使用

> **替換任何檔案前，請務必先備份您的存檔資料夾。**

1. 透過 **Select Language** 下拉選單選擇語言。
2. *（選用）* 選擇物品**預設版本**或上傳自訂的 `item_config.json` 設定檔。
3. 點擊**載入資料夾**、**載入檔案**、拖曳存檔至頁面，或載入範例存檔。
   - Steam 預設存檔路徑：
     ```text
     [您的 Steam 安裝路徑]\Steam\steamapps\common\ATLYSS\ATLYSS_Data\profileCollections
     ```
4. 從列表中選擇要修改的存檔（例如 `atl_characterProfile_0`）。
5. 在視覺化**欄位**檢視中修改數值（懸停標籤可查看原始 JSON 鍵名），或切換至**原始 JSON**。
6. 點擊**下載修改後的檔案**（保持自動移除 `.json` 副檔名），替換 `profileCollections` 中的檔案後啟動 **ATLYSS**。

![物品設定預覽](public/image/item_config.png)

---

## 本地執行

需要 **Node.js**（建議 v22 以上以原生執行 `node server.ts`）。

```bash
# 安裝依賴
npm install

# 啟動開發伺服器（Express + Vite，http://localhost:3000）
npm run dev

# 型別檢查
npm run lint

# 建置正式版
npm run build

# 啟動正式版伺服器
npm start
```

---

## 致謝與授權

Originally created by **JingShing** · Updated by **CyndyrAeternum/DragosDomini** · © 2026  
Save Editor **v3.0** · 支援 **ATLYSS `12026.a3`**

本專案採用 [BSD 3-Clause License](LICENSE) 授權。
