import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ATLYSS_APP_ID = 2768430;
const CACHE_TTL_MS = 10 * 60 * 1000;
const STEAM_NEWS_URL = `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${ATLYSS_APP_ID}&count=30&maxlength=0&format=json`;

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

let cachedNotes: PatchNotePayload[] | null = null;
let cacheTimestamp = 0;

function extractVersion(title: string): string {
  const match = title.match(/\b(\d{5}\.[a-z0-9]+|Beta\s+\d+\.\d+\.\d+[a-z]?|\d+\.\d+\.\d+[a-z]?)\b/i);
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
  if (cachedNotes && Date.now() - cacheTimestamp < CACHE_TTL_MS) {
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
    return /\b(patch|hotfix|version|\d{5}\.[a-z0-9]+)\b/i.test(item.title);
  });

  const formatted: PatchNotePayload[] = patchItems
    .slice(0, 15)
    .map((item) => {
      const highlights = cleanSteamText(item.contents);
      return {
        version: extractVersion(item.title),
        date: formatDate(item.date),
        title: item.title.trim(),
        highlights: highlights.length > 0 ? highlights : [item.title.trim()],
        url: isSafeSteamUrl(item.url),
      };
    });

  if (formatted.length > 0) {
    cachedNotes = formatted;
    cacheTimestamp = Date.now();
  }

  return formatted;
}

const app = express();
const port = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

app.get('/api/patch-notes', async (_req: Request, res: Response) => {
  try {
    const notes = await fetchSteamPatchNotes();
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({ notes, updatedAt: new Date(cacheTimestamp || Date.now()).toISOString() });
  } catch {
    if (cachedNotes && cachedNotes.length > 0) {
      res.json({ notes: cachedNotes, updatedAt: new Date(cacheTimestamp).toISOString(), stale: true });
      return;
    }
    res.status(502).json({ error: 'Unable to reach Steam news feed.' });
  }
});

if (isProduction) {
  const distDir = path.join(__dirname, 'dist');
  app.use(express.static(distDir));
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
