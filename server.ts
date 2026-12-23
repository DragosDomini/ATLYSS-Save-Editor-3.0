import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ATLYSS_APP_ID = 2768430;
const PATCH_CACHE_TTL_MS = 10 * 60 * 1000;
const ITEM_CACHE_TTL_MS = 30 * 60 * 1000;
const ITEM_REFRESH_COOLDOWN_MS = 60 * 1000;
const ICON_HIT_TTL_MS = 24 * 60 * 60 * 1000;
const ICON_MISS_TTL_MS = 60 * 60 * 1000;
const ICON_CACHE_MAX = 800;

const STEAM_NEWS_URL = `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${ATLYSS_APP_ID}&count=30&maxlength=0&format=json`;
const WIKI_USER_AGENT = 'ATLYSSSaveEditor/3.0 (live item catalog and icon sync)';
const WIKI_ITEMS_API_URL =
  'https://atlyss.wiki.gg/api.php?action=query&titles=Module:EquipmentItems/data|Module:ConsumableItems/data|Module:TradeItems/data|Module:EquipmentItems/data/version.json|Module:ConsumableItems/data/version.json|Module:TradeItems/data/version.json&prop=revisions&rvprop=content&rvslots=main&list=categorymembers&cmtitle=Category:Unobtainable_items&cmlimit=100&format=json';

interface SteamNewsItem {
  gid: string;
  title: string;
  url: string;
  contents: string;
  date: number;
  tags?: string[];
}

interface PatchNotePayload {
  version: string;
  date: string;
  title: string;
  highlights: string[];
  url: string;
}

interface LiveItemPayload {
  name: string;
  category: string;
  level: number | null;
}

interface LiveItemsCache {
  items: LiveItemPayload[];
  unobtainable: string[];
  wikiVersion: string | null;
  updatedAt: number;
}

interface IconCacheEntry {
  buffer: Buffer | null;
  contentType: string;
  expiresAt: number;
}

let cachedNotes: PatchNotePayload[] | null = null;
let patchCacheTimestamp = 0;

let cachedItems: LiveItemsCache | null = null;
let itemsInFlight: Promise<LiveItemsCache> | null = null;

const iconCache = new Map<string, IconCacheEntry>();
const iconInFlight = new Map<string, Promise<IconCacheEntry>>();

function extractVersion(title: string): string {
  const match = title.match(/\b(\d{5,6}\.[a-z0-9]+|Beta\s+\d+\.\d+\.\d+[a-z]?|\d+\.\d+\.\d+[a-z]?)\b/i);
  return match ? match[1] : title.slice(0, 24).trim();
}

function cleanSteamText(raw: string): string[] {
  const stripped = raw
    .replace(/\[list\]|\[\/list\]/gi, '\n')
    .replace(/\[\*\]/gi, '\n• ')
    .replace(/\[h[1-6]\](.*?)\[\/h[1-6]\]/gi, '\n$1\n')
    .replace(/\[url=[^\]]*\](.*?)\[\/url\]/gi, '$1')
    .replace(/\[img\][\s\S]*?\[\/img\]/gi, '')
    .replace(/\[\/?[a-z0-9]+(?:=[^\]]*)?\]/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

  const lines = stripped
    .split(/\r?\n/)
    .map((line) => line.replace(/^•\s*/, '').trim())
    .filter((line) => line.length > 0);

  return lines.slice(0, 18);
}

function formatDate(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function isSafeSteamUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // ignore invalid URL
  }
  return `https://store.steampowered.com/news/app/${ATLYSS_APP_ID}`;
}

async function fetchSteamPatchNotes(): Promise<PatchNotePayload[]> {
  if (cachedNotes && Date.now() - patchCacheTimestamp < PATCH_CACHE_TTL_MS) {
    return cachedNotes;
  }

  const res = await fetch(STEAM_NEWS_URL, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    throw new Error(`Steam API returned ${res.status}`);
  }

  const data = (await res.json()) as {
    appnews?: { newsitems?: SteamNewsItem[] };
  };

  const items = data.appnews?.newsitems ?? [];
  const patchItems = items.filter((item) => {
    const tags = item.tags ?? [];
    if (tags.includes('patchnotes')) return true;
    return /\b(patch|hotfix|version|\d{5,6}\.[a-z0-9]+)\b/i.test(item.title);
  });

  // Squash multiple announcements/hotfixes for the same version into one entry (newest first)
  const byVersion = new Map<string, PatchNotePayload>();
  for (const item of patchItems) {
    const version = extractVersion(item.title);
    const key = version.toLowerCase();
    const highlights = cleanSteamText(item.contents);
    const entryHighlights = highlights.length > 0 ? highlights : [item.title.trim()];

    const existing = byVersion.get(key);
    if (!existing) {
      byVersion.set(key, {
        version,
        date: formatDate(item.date),
        title: item.title.trim(),
        highlights: Array.from(new Set(entryHighlights)).slice(0, 24),
        url: isSafeSteamUrl(item.url),
      });
    } else {
      const seenHighlights = new Set(existing.highlights.map((h) => h.toLowerCase()));
      for (const line of entryHighlights) {
        if (!seenHighlights.has(line.toLowerCase())) {
          existing.highlights.push(line);
          seenHighlights.add(line.toLowerCase());
        }
        if (existing.highlights.length >= 24) break;
      }
    }
  }

  const formatted: PatchNotePayload[] = Array.from(byVersion.values()).slice(0, 15);

  if (formatted.length > 0) {
    cachedNotes = formatted;
    patchCacheTimestamp = Date.now();
  }

  return formatted;
}

function mapWikiTypeToCategory(rawType: string, sourceModule: string, itemName: string): string {
  const type = rawType.trim().toLowerCase();
  const nameLower = itemName.toLowerCase();

  if (sourceModule === 'equipment') {
    switch (type) {
      case 'helm':
        return 'helm';
      case 'cape':
        return 'cape';
      case 'chestpiece':
        return 'chest';
      case 'leggings':
        return 'leggings';
      case 'shield':
        return 'shield';
      case 'ring':
      case 'trinket':
        return 'ring';
      case 'bell':
      case 'blade':
      case 'sword':
      case 'bow':
      case 'greatblade':
      case 'hammer':
      case 'katars':
      case 'mace':
      case 'polearm':
      case 'scepter':
      case 'shotgun':
      case 'tome':
      case 'volwhip':
      case 'weapon':
        return 'weapon';
      default:
        return 'armor';
    }
  }

  if (sourceModule === 'consumable') {
    switch (type) {
      case 'class tome':
        return 'classTome';
      case 'dye':
        return 'dye';
      case 'skill scroll':
        return 'skillScroll';
      case 'status':
        return 'statusConsumable';
      case 'tool':
        return nameLower.includes('rod') ? 'fishingRod' : 'consumable';
      default:
        return 'consumable';
    }
  }

  if (sourceModule === 'trade') {
    return 'material';
  }

  return 'misc';
}

function unescapeLuaString(raw: string): string {
  return raw
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\\\/g, '\\')
    .trim();
}

/**
 * Parses top-level entries from MediaWiki Scribunto Lua data tables using
 * brace-depth tracking so fields never bleed between neighboring entries.
 */
function parseLuaItemModule(lua: string, sourceModule: 'equipment' | 'consumable' | 'trade'): LiveItemPayload[] {
  const results: LiveItemPayload[] = [];
  const entryRegex = /^\s{2}\["((?:\\.|[^"\\])+)"\]\s*=\s*\{/gm;
  let match: RegExpExecArray | null;

  while ((match = entryRegex.exec(lua)) !== null) {
    const keyName = unescapeLuaString(match[1]);
    const braceStart = match.index + match[0].length - 1;

    // Walk forward until matching closing brace for this entry block
    let depth = 0;
    let inString: '"' | "'" | null = null;
    let escaped = false;
    let braceEnd = lua.length;

    for (let i = braceStart; i < lua.length; i += 1) {
      const ch = lua[i];
      if (escaped) {
        escaped = false;
        continue;
      }
      if (inString) {
        if (ch === '\\') {
          escaped = true;
        } else if (ch === inString) {
          inString = null;
        }
        continue;
      }
      if (ch === '"' || ch === "'") {
        inString = ch;
      } else if (ch === '{') {
        depth += 1;
      } else if (ch === '}') {
        depth -= 1;
        if (depth === 0) {
          braceEnd = i;
          break;
        }
      }
    }

    const block = lua.slice(braceStart, braceEnd + 1);
    const nameMatch = block.match(/\["name"\]\s*=\s*"((?:\\.|[^"\\])+)"/);
    const typeMatch = block.match(/\["type"\]\s*=\s*"((?:\\.|[^"\\])+)"/);
    const levelMatch = block.match(/\["level"\]\s*=\s*(\d+)/);

    const name = nameMatch ? unescapeLuaString(nameMatch[1]) : keyName;
    if (!name) continue;

    const category = mapWikiTypeToCategory(typeMatch ? typeMatch[1] : '', sourceModule, name);
    const level = levelMatch ? Number(levelMatch[1]) : null;

    results.push({ name, category, level });
    entryRegex.lastIndex = braceEnd + 1;
  }

  return results;
}

interface WikiApiPage {
  title?: string;
  revisions?: Array<{
    slots?: {
      main?: {
        '*'?: string;
      };
    };
  }>;
}

interface WikiApiResponse {
  query?: {
    pages?: Record<string, WikiApiPage>;
    categorymembers?: Array<{ title?: string }>;
  };
}

async function fetchWikiItems(forceRefresh = false): Promise<LiveItemsCache> {
  const now = Date.now();
  if (cachedItems) {
    const age = now - cachedItems.updatedAt;
    if (!forceRefresh && age < ITEM_CACHE_TTL_MS) {
      return cachedItems;
    }
    if (forceRefresh && age < ITEM_REFRESH_COOLDOWN_MS) {
      return cachedItems;
    }
  }

  if (itemsInFlight) {
    return itemsInFlight;
  }

  itemsInFlight = (async () => {
    const res = await fetch(WIKI_ITEMS_API_URL, {
      headers: {
        Accept: 'application/json',
        'User-Agent': WIKI_USER_AGENT,
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      throw new Error(`ATLYSS Wiki API returned ${res.status}`);
    }

    const data = (await res.json()) as WikiApiResponse;
    const pages = Object.values(data.query?.pages ?? {});
    const unobtainable = (data.query?.categorymembers ?? [])
      .map((m) => (typeof m.title === 'string' ? m.title.trim() : ''))
      .filter((t) => t.length > 0 && !t.startsWith('Category:'));

    const unobtainableSet = new Set(unobtainable.map((n) => n.toLowerCase()));
    const merged = new Map<string, LiveItemPayload>();
    let wikiVersion: string | null = null;

    for (const page of pages) {
      const title = page.title ?? '';
      const content = page.revisions?.[0]?.slots?.main?.['*'] ?? '';
      if (!content) continue;

      if (title.endsWith('/version.json')) {
        try {
          const parsed = JSON.parse(content) as { version?: unknown };
          if (typeof parsed.version === 'string' && parsed.version.trim()) {
            wikiVersion = parsed.version.trim();
          }
        } catch {
          // ignore malformed version JSON
        }
        continue;
      }

      let source: 'equipment' | 'consumable' | 'trade' | null = null;
      if (title === 'Module:EquipmentItems/data') source = 'equipment';
      else if (title === 'Module:ConsumableItems/data') source = 'consumable';
      else if (title === 'Module:TradeItems/data') source = 'trade';
      if (!source) continue;

      for (const item of parseLuaItemModule(content, source)) {
        const key = item.name.toLowerCase();
        if (unobtainableSet.has(key)) continue;
        if (!merged.has(key)) {
          merged.set(key, item);
        }
      }
    }

    const items = Array.from(merged.values()).sort((a, b) => a.name.localeCompare(b.name));
    if (items.length === 0) {
      throw new Error('Wiki response contained no item data');
    }

    const nextCache: LiveItemsCache = {
      items,
      unobtainable,
      wikiVersion,
      updatedAt: Date.now(),
    };
    cachedItems = nextCache;
    return nextCache;
  })();

  try {
    return await itemsInFlight;
  } finally {
    itemsInFlight = null;
  }
}

function setIconCache(key: string, entry: IconCacheEntry): void {
  if (iconCache.has(key)) {
    iconCache.delete(key);
  } else if (iconCache.size >= ICON_CACHE_MAX) {
    const oldestKey = iconCache.keys().next().value;
    if (oldestKey !== undefined) {
      iconCache.delete(oldestKey);
    }
  }
  iconCache.set(key, entry);
}

function sanitizeIconItemName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 100) return null;
  if (trimmed.includes('/') || trimmed.includes('\\') || trimmed.includes('..')) return null;
  if (/[\u0000-\u001f\u007f]/.test(trimmed)) return null;
  return trimmed;
}

async function fetchWikiItemIcon(itemName: string): Promise<IconCacheEntry> {
  const key = itemName.toLowerCase();
  const cached = iconCache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached;
  }

  const pending = iconInFlight.get(key);
  if (pending) {
    return pending;
  }

  const encodedName = encodeURIComponent(itemName.replace(/ /g, '_') + '.png').replace(/'/g, '%27');
  const upstreamUrl = `https://atlyss.wiki.gg/images/${encodedName}`;

  const task = (async (): Promise<IconCacheEntry> => {
    try {
      const res = await fetch(upstreamUrl, {
        headers: {
          Accept: 'image/png,image/webp,image/*;q=0.8',
          'User-Agent': WIKI_USER_AGENT,
        },
        signal: AbortSignal.timeout(7000),
      });

      const contentType = res.headers.get('content-type') ?? '';
      if (!res.ok || !contentType.startsWith('image/')) {
        const miss: IconCacheEntry = {
          buffer: null,
          contentType: '',
          expiresAt: Date.now() + (res.status === 429 ? 30 * 1000 : ICON_MISS_TTL_MS),
        };
        setIconCache(key, miss);
        return miss;
      }

      const buffer = Buffer.from(await res.arrayBuffer());
      const hit: IconCacheEntry = {
        buffer,
        contentType: contentType.split(';')[0].trim() || 'image/png',
        expiresAt: Date.now() + ICON_HIT_TTL_MS,
      };
      setIconCache(key, hit);
      return hit;
    } catch {
      const miss: IconCacheEntry = {
        buffer: null,
        contentType: '',
        expiresAt: Date.now() + 60 * 1000,
      };
      setIconCache(key, miss);
      return miss;
    }
  })();

  iconInFlight.set(key, task);
  try {
    return await task;
  } finally {
    iconInFlight.delete(key);
  }
}

const app = express();
const port = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

app.get('/api/patch-notes', async (_req: Request, res: Response) => {
  try {
    const notes = await fetchSteamPatchNotes();
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({ notes, updatedAt: new Date(patchCacheTimestamp || Date.now()).toISOString() });
  } catch {
    if (cachedNotes && cachedNotes.length > 0) {
      res.json({ notes: cachedNotes, updatedAt: new Date(patchCacheTimestamp).toISOString(), stale: true });
      return;
    }
    res.status(502).json({ error: 'Unable to reach Steam news feed.' });
  }
});

app.get('/api/items', async (req: Request, res: Response) => {
  const forceRefresh = req.query.refresh === '1';
  try {
    const data = await fetchWikiItems(forceRefresh);
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({
      items: data.items,
      unobtainable: data.unobtainable,
      wikiVersion: data.wikiVersion,
      updatedAt: new Date(data.updatedAt).toISOString(),
      source: 'atlyss.wiki.gg',
    });
  } catch {
    if (cachedItems) {
      res.json({
        items: cachedItems.items,
        unobtainable: cachedItems.unobtainable,
        wikiVersion: cachedItems.wikiVersion,
        updatedAt: new Date(cachedItems.updatedAt).toISOString(),
        source: 'atlyss.wiki.gg',
        stale: true,
      });
      return;
    }
    res.status(502).json({ error: 'Unable to reach ATLYSS Wiki item database.' });
  }
});

app.get('/api/item-icon', async (req: Request, res: Response) => {
  const itemName = sanitizeIconItemName(req.query.name);
  if (!itemName) {
    res.status(400).end();
    return;
  }

  const entry = await fetchWikiItemIcon(itemName);
  if (!entry.buffer) {
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.status(404).end();
    return;
  }

  res.setHeader('Content-Type', entry.contentType);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(entry.buffer);
});

app.use((req: Request, res: Response, next) => {
  if (req.path.endsWith('.ogx')) {
    res.type('audio/ogg');
  }
  next();
});

if (isProduction) {
  const distDir = path.join(__dirname, 'dist');
  app.use(
    express.static(distDir, {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.ogx')) {
          res.setHeader('Content-Type', 'audio/ogg');
        } else if (filePath.endsWith('.webmanifest')) {
          res.setHeader('Content-Type', 'application/manifest+json');
        } else if (filePath.endsWith('sw.js')) {
          res.setHeader('Cache-Control', 'no-cache');
        }
      },
    })
  );
  app.get('/{*splat}', (_req: Request, res: Response) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(port, '0.0.0.0', () => {
  console.log(`ATLYSS Save Editor listening on http://localhost:${port}`);
});
