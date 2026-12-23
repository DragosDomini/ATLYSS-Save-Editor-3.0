English | [繁體中文](README_TCH.md)

<p align="center">
  <img src="public/image/atlyss_save_editor_logo.png" alt="ATLYSS Save Editor" width="400" />
</p>

<h1 align="center">ATLYSS Save Editor v3.0</h1>

<p align="center">
  A local browser save editor for <strong>ATLYSS</strong>. Runs offline as an installable PWA, pulls live item and patch info when you're connected, and exports ready-to-use save files.
</p>

Try it [Here](https://dragosdomini.github.io/ATLYSS-Save-Editor-3.0/)

---

## What it does

- Edit ATLYSS character saves directly in your browser (load your `profileCollections` folder, pick individual files, drag and drop, or test with the built-in demo save).
- Switch between structured **Fields** editing (with dropdowns for races, classes, modifiers, and searchable obtainable items) or **Raw JSON** editing.
- View race icons next to character profiles and race fields (`Poon`, `Kubold`, `Imp`, `Chang`, `Byrdle`).
- Browse the obtainable **Item Catalog** with category, update, and search filters. When online, it syncs from `atlyss.wiki.gg` and loads item icons; offline, it uses the bundled `72025.a3` and `Beta 1.5.8a` lists.
- Check recent **Patch Notes** pulled from Steam (`appid 2768430`), with the footer game version updating automatically and bundled notes available offline.
- Install on desktop or mobile as a **PWA** with full offline service worker caching for assets, audio, and local save editing.
- Includes 32 languages (all 31 Steam languages plus Hindi) and optional looping background music (`Character_Select.ogg.ogx`) with a mute button and volume slider.

---

## How to use

> Back up your `profileCollections` folder before replacing any save files.

1. Pick a language at the top if needed.
2. *(Optional)* Choose an item preset (`Combined`, `72025.a3`, or `Beta 1.5.8a`) or load your own `item_config.json`.
3. Load your save files from:
   ```text
   [Steam folder]\Steam\steamapps\common\ATLYSS\ATLYSS_Data\profileCollections
   ```
4. Select a file (like `atl_characterProfile_0`) and edit values in **Fields** or **Raw JSON**.
   - Hovering over a field label shows its original JSON key.
5. Click **Download Modified File**. Keep `.json` stripping checked so the exported filename matches what ATLYSS expects.
6. Drop the exported file back into `profileCollections` and launch the game.

If you're stuck, there's also a built-in guide at the bottom of the page.

![Item configuration preview](public/image/item_config.png)

---

## Running locally

Needs **Node.js** (v22+ recommended).

```bash
npm install
npm run dev      # dev server at http://localhost:3000
npm run lint     # typecheck
npm run build    # build dist/ + service worker
npm start        # serve production build on port 3000
```

### Server routes

`server.ts` handles the static/Vite app plus a few lightweight proxies so the browser doesn't run into CORS issues:

- `GET /api/items` — parses and caches obtainable items from `atlyss.wiki.gg`
- `GET /api/item-icon?name=...` — proxies and caches item icons from `atlyss.wiki.gg`
- `GET /api/patch-notes` — fetches and caches ATLYSS patch notes from Steam

Save files never leave your browser—all reading and editing happens locally.

---

## Credits

Originally made by **[JingShing](https://github.com/JingShing/ATLYSS-Save-Editor)**  
Updated by **CyndyrAeternum/DragosDomini** · © 2026

Released under the [BSD 3-Clause License](LICENSE).

---

## Disclaimer

I didnt create this version alone, I needed help translating every new language added so I used Ai to help me.

The Atlyss assets and audio used in the project are the respective property of Kiseff/KisSoft, aka the makers of atlyss, they should know this is a original fan project that doesnt intend to steal their work, only apply a tool the users can use to make the game (slightly) better.
