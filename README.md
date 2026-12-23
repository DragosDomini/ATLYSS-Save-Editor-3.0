English | [繁體中文](README_TCH.md)

<p align="center">
  <img src="public/image/atlyss_save_editor_logo.png" alt="ATLYSS Save Editor" width="420" />
</p>

<h1 align="center">ATLYSS Save Editor — v3.0</h1>

<p align="center">
  A browser-based save editor for <strong>ATLYSS</strong>, updated for <strong>12026.a3</strong> with smart dropdowns, a searchable item catalog, 32 languages, and live Steam patch notes.
</p>

---

## What's New in v3.0

- **Live ATLYSS Patch Notes** — Collapsible **Patch Notes** panel at the bottom alongside **Item Catalog** and **How to Use Guide**. Automatically pulls official Steam announcements (App ID `2768430`) through the built-in `/api/patch-notes` server endpoint (cached 10 minutes), complete with a version selector, manual refresh button, external Steam link, and bundled offline fallback notes (`12026.a3` through `Beta 1.5.8a`).
- **12026.a3 Cross-Reference & Branding** — Cross-referenced against **ATLYSS `12026.a3`** (UI renames such as *Sword → Blade* and *Main Hand / Off Hand* slots) and refreshed with a new transparent **ATLYSS Save Editor** logo and unified footer credits.
- **Smart Field Dropdowns & Cleaner Labels** — Built-in dropdown menus for `_raceTag`, `_classTag`, `_classID`, `_modifierID`, `_modifierTag`, and a searchable `_itemName` selector covering obtainable items only. Leading underscores are hidden visually for readability while preserving the exact JSON key names on hover and export.
- **Upgraded Item Catalog** — Replaced wrapping category buttons with a compact Category dropdown, merged `72025.a3` and `Beta 1.5.8a` item dumps with an **Update** filter and column, and filtered out internal Unity asset entries and unobtainable test items.
- **32 Languages (Full Steam Set + Hindi)** — Supports all 31 official Steam platform languages (including `es-419`, `pt-PT`, `da`, `no`, `bg`, `ms`, and `Español (España)`) plus Hindi (`hi`), with RTL layout support and localized labels across the editor, guide, item catalog, and patch notes.
- **Expanded Built-In Guide** — Accurate 6-step walkthrough, controls legend, troubleshooting tips, one-click Steam save path copy button, and `item_config.png` preview.

---

## Features

- **Flexible File Loading** — Load your entire `profileCollections` folder, pick a single save file, drag and drop files directly onto the page, or try the built-in sample save (`atl_characterProfile_0`).
- **Dual Editing Modes** — Switch between the structured **Fields** editor (with smart dropdowns and collapsible sections) and **Raw JSON** editing with live validation.
- **Custom Config Support** — Optionally upload a custom `item_config.json` file; built-in field dropdowns stay merged underneath your custom config.
- **Preset Game Versions** — Switch between combined, `72025.a3`, and `Beta 1.5.8a` item presets.
- **Safe Exporting** — Downloads edited files with `.json` stripping enabled by default so they match ATLYSS save filenames immediately.
- **Local Save Processing** — Save files are parsed and edited entirely in your browser; the backend server only serves the app and proxies public Steam patch notes.

---

## How to Use

> **Always back up your save folder before replacing any files.**

1. **Choose your language** using the **Select Language** dropdown.
2. *(Optional)* Select an item **preset** or upload a custom `item_config.json` configuration file.
3. **Load your save** by clicking **Load Folder**, **Load File**, dragging and dropping a save file, or trying the demo save.
   - Default Steam save path:
     ```text
     [Your Steam installation path]\Steam\steamapps\common\ATLYSS\ATLYSS_Data\profileCollections
     ```
4. **Pick a character/profile file** from the loaded list (e.g., `atl_characterProfile_0`).
5. **Edit values** in the visual **Fields** view (hover any label to see the raw JSON key) or switch to **Raw JSON**.
6. **Download Modified File** (keep `.json` extension stripping enabled for direct replacement), replace the backed-up file in `profileCollections`, and launch **ATLYSS**.

For a full visual walkthrough, open the **How to Use Guide** dropdown at the bottom of the app.

![Item configuration preview](public/image/item_config.png)

---

## Running Locally

Requires **Node.js** (v22+ recommended for native `node server.ts` execution).

```bash
# Install dependencies
npm install

# Start development server (Express + Vite on http://localhost:3000)
npm run dev

# Type-check / lint
npm run lint

# Build for production
npm run build

# Run production server
npm start
```

### API Endpoint

| Route | Description |
| :--- | :--- |
| `GET /api/patch-notes` | Fetches and caches official ATLYSS Steam patch notes (App ID `2768430`) for 10 minutes as plain-text JSON highlights. |

---

## Project Structure

- `server.ts` — Express 5 server hosting the Vite dev middleware / `dist/` bundle and `/api/patch-notes` proxy.
- `src/App.tsx` — Main editor interface, file handling, language switcher, and collapsible bottom tools.
- `src/components/RecursiveEditor.tsx` — Visual JSON field editor with smart dropdowns and formatted labels.
- `src/components/ItemBrowser.tsx` — Searchable Item Catalog with Category and Update filters.
- `src/components/GuideView.tsx` — Localized 6-step How to Use Guide and troubleshooting reference.
- `src/components/PatchNotesView.tsx` — Live patch notes viewer with version dropdown and refresh button.
- `src/data/` — Item definitions, translations (32 languages), guide copy, update labels, and bundled patch notes fallback.
- `public/data/` — Bundled `72025.a3` (`level_item.txt`) and `Beta 1.5.8a` (`level_item_legacy.txt`) item dumps.

---

## Credits & License

Originally created by **JingShing** · Updated by **CyndyrAeternum/DragosDomini** · © 2026  
Save Editor **v3.0** · Compatible with **ATLYSS `12026.a3`**

Released under the [BSD 3-Clause License](LICENSE).
