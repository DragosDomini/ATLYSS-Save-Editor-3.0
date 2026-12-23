import defaultItemConfigJson from './defaultItemConfig.json';
import legacyItemConfigJson from './legacyItemConfig.json';

export interface FieldConfig {
  displayName?: string;
  options?: string[];
}

export type EditorConfig = Record<string, FieldConfig>;

export const CONFIG_72025_A3: EditorConfig = defaultItemConfigJson as EditorConfig;
export const CONFIG_LEGACY: EditorConfig = legacyItemConfigJson as EditorConfig;

const combinedItems = Array.from(
  new Set([
    ...(CONFIG_72025_A3._itemName?.options ?? []).filter(Boolean),
    ...(CONFIG_LEGACY._itemName?.options ?? []).filter(Boolean),
  ])
).sort((a, b) => a.localeCompare(b));

export const COMBINED_CONFIG: EditorConfig = {
  _itemName: {
    displayName: 'item name',
    options: ['', ...combinedItems],
  },
};

export const DEFAULT_CONFIG: EditorConfig = COMBINED_CONFIG;

export type ConfigPresetId = 'combined' | '72025.a3' | 'legacy' | 'custom';

export const CONFIG_PRESETS: Record<
  Exclude<ConfigPresetId, 'custom'>,
  { label: string; config: EditorConfig; count: number }
> = {
  combined: {
    label: `All Items (72025.a3 + Legacy · ${combinedItems.length})`,
    config: COMBINED_CONFIG,
    count: combinedItems.length,
  },
  '72025.a3': {
    label: `72025.a3 (${(CONFIG_72025_A3._itemName?.options ?? []).filter(Boolean).length})`,
    config: CONFIG_72025_A3,
    count: (CONFIG_72025_A3._itemName?.options ?? []).filter(Boolean).length,
  },
  legacy: {
    label: `Legacy Beta (${(CONFIG_LEGACY._itemName?.options ?? []).filter(Boolean).length})`,
    config: CONFIG_LEGACY,
    count: (CONFIG_LEGACY._itemName?.options ?? []).filter(Boolean).length,
  },
};

export interface CatalogItem {
  name: string;
  category: string;
  level: number | null;
}

export function parseLevelItemText(raw: string): CatalogItem[] {
  const lines = raw.split(/\r?\n/);
  const items: CatalogItem[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const match = line.match(/^\(lv-(\d+)\)\s+([A-Z0-9]+)_(.+)$/);
    if (match) {
      items.push({
        level: Number(match[1]),
        category: formatCategory(match[2]),
        name: match[3].trim(),
      });
      continue;
    }

    const fallbackMatch = line.match(/^([A-Z0-9]+)_(.+)$/);
    if (fallbackMatch) {
      items.push({
        level: null,
        category: formatCategory(fallbackMatch[1]),
        name: fallbackMatch[2].trim(),
      });
      continue;
    }

    items.push({
      level: null,
      category: 'Misc',
      name: line,
    });
  }

  return items;
}

function formatCategory(code: string): string {
  const map: Record<string, string> = {
    HELM: 'Helm',
    CAPE: 'Cape',
    CHESTPIECE: 'Chest',
    LEGGINGS: 'Leggings',
    SHIELD: 'Shield',
    RING: 'Ring',
    WEAPON: 'Weapon',
    CONSUMABLE: 'Consumable',
    STATUSCONSUMABLE: 'Tome / Status',
    TRADE: 'Material',
    SKILLSCROLL: 'Skill Scroll',
    DYE: 'Dye',
    CLASS: 'Class Tome',
    FISHROD: 'Fishing Rod',
    ARMOR: 'Armor',
  };
  if (map[code]) return map[code];
  return code.charAt(0) + code.slice(1).toLowerCase();
}

export const DEMO_ATLYSS_SAVE = {
  _nickName: 'Pebble',
  _raceTag: 'Poon',
  _classTag: 'Mystic',
  _statsProfile: {
    _currentLevel: 16,
    _currentExp: 4820,
    _currency: 3250,
    _skillPoints: 4,
    _attributePoints: 8,
    _attributes: {
      _strength: 6,
      _mind: 28,
      _dexterity: 10,
      _vitality: 14,
    },
  },
  _inventoryProfile: {
    _heldItems: [
      { _itemName: 'Mithril Halo', _quantity: 1, _slotNumber: 0 },
      { _itemName: 'Witchlock Robe', _quantity: 1, _slotNumber: 1 },
      { _itemName: 'Slime Diva Baton', _quantity: 1, _slotNumber: 2 },
      { _itemName: 'Magiclove', _quantity: 12, _slotNumber: 3 },
      { _itemName: 'Tome of Greater Experience', _quantity: 2, _slotNumber: 4 },
    ],
  },
  _questProgress: {
    _completedQuests: 14,
    _activeQuest: 'Catacombs Clear',
  },
  _settings: {
    _helmVisible: true,
    _capeVisible: true,
  },
};
