import type {
  ItemCategoryKey,
  LiveCatalogItem,
  LiveItemsPayload,
} from '../data/atlyssItems';
import type { PatchNoteEntry } from '../data/patchNotes';

const WIKI_CORS_ITEMS_URL =
  'https://atlyss.wiki.gg/api.php?action=query&titles=Module:EquipmentItems/data|Module:ConsumableItems/data|Module:TradeItems/data|Module:EquipmentItems/data/version.json|Module:ConsumableItems/data/version.json|Module:TradeItems/data/version.json&prop=revisions&rvprop=content&rvslots=main&list=categorymembers&cmtitle=Category:Unobtainable_items&cmlimit=100&format=json&origin=*';

type BackendState = 'unknown' | 'express' | 'static';

let backendState: BackendState = 'unknown';

export function isStaticHostMode(): boolean {
  return backendState === 'static';
}

export function getDirectWikiIconUrl(itemName: string): string {
  const encodedName = encodeURIComponent(itemName.trim().replace(/ /g, '_') + '.png').replace(
    /'/g,
    '%27'
  );
  return `https://atlyss.wiki.gg/images/${encodedName}`;
}

export function getBackendIconUrl(itemName: string): string {
  return `/api/item-icon?name=${encodeURIComponent(itemName.trim())}`;
}

function mapWikiTypeToCategory(
  rawType: string,
  sourceModule: string,
  itemName: string
): ItemCategoryKey {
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

function parseLuaItemModule(
  lua: string,
  sourceModule: 'equipment' | 'consumable' | 'trade'
): LiveCatalogItem[] {
  const results: LiveCatalogItem[] = [];
  const entryRegex = /^\s{2}\["((?:\\.|[^"\\])+)"\]\s*=\s*\{/gm;
  let match: RegExpExecArray | null;

  while ((match = entryRegex.exec(lua)) !== null) {
    const keyName = unescapeLuaString(match[1]);
    const braceStart = match.index + match[0].length - 1;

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

async function fetchDirectFromWiki(signal?: AbortSignal): Promise<LiveItemsPayload | null> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return null;
  }
  const res = await fetch(WIKI_CORS_ITEMS_URL, {
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!res.ok) return null;

  const data = (await res.json()) as WikiApiResponse;
  const pages = Object.values(data.query?.pages ?? {});
  const unobtainable = (data.query?.categorymembers ?? [])
    .map((m) => (typeof m.title === 'string' ? m.title.trim() : ''))
    .filter((t) => t.length > 0 && !t.startsWith('Category:'));

  const unobtainableSet = new Set(unobtainable.map((n) => n.toLowerCase()));
  const merged = new Map<string, LiveCatalogItem>();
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
  if (items.length === 0) return null;

  return {
    items,
    unobtainable,
    wikiVersion,
    updatedAt: new Date().toISOString(),
    source: 'atlyss.wiki.gg',
  };
}

export async function fetchLiveItemsClient(
  force = false,
  signal?: AbortSignal
): Promise<LiveItemsPayload | null> {
  if (backendState !== 'static') {
    try {
      const res = await fetch(force ? '/api/items?refresh=1' : '/api/items', { signal });
      const contentType = res.headers.get('content-type') ?? '';
      if (res.ok && contentType.includes('application/json')) {
        backendState = 'express';
        const data = (await res.json()) as LiveItemsPayload;
        return Array.isArray(data.items) && data.items.length > 0 ? data : null;
      }
      if (res.status === 404 || !contentType.includes('application/json')) {
        backendState = 'static';
      }
    } catch {
      if (signal?.aborted) return null;
      // continue to direct wiki fallback if online
    }
  }

  try {
    return await fetchDirectFromWiki(signal);
  } catch {
    return null;
  }
}

export async function fetchPatchNotesClient(
  signal?: AbortSignal
): Promise<PatchNoteEntry[] | null> {
  if (backendState === 'static') {
    return null;
  }

  try {
    const res = await fetch('/api/patch-notes', { signal });
    const contentType = res.headers.get('content-type') ?? '';
    if (res.ok && contentType.includes('application/json')) {
      backendState = 'express';
      const data = (await res.json()) as { notes?: PatchNoteEntry[] };
      return Array.isArray(data.notes) && data.notes.length > 0 ? data.notes : null;
    }
    if (res.status === 404 || !contentType.includes('application/json')) {
      backendState = 'static';
    }
  } catch {
    // keep bundled fallback
  }

  return null;
}
