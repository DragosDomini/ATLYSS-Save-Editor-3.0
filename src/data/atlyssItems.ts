import defaultItemConfigJson from './defaultItemConfig.json';
import legacyItemConfigJson from './legacyItemConfig.json';

export interface FieldOption {
  value: string | number;
  label: string;
}

export interface FieldConfig {
  displayName?: string;
  options?: string[];
  labeledOptions?: FieldOption[];
}

export type EditorConfig = Record<string, FieldConfig>;

/**
 * Items present in game data files that cannot be attained through normal gameplay
 * (developer test equipment and scrapped/unused items).
 */
export const UNOBTAINABLE_ITEMS = new Set<string>([
  'Test Chestpiece',
  'Test Pants',
  'Test Ring',
  'Bronze Arrows',
]);

const WEAPON_TAG_SUFFIX_RE =
  /\s+\((?:Melee|Heavy Melee|Ranged|Range Weapon|Katars|Polearm|Magic Bell|Magic Scepter|(?:Bow|Fist Weapons?|Great Weapon|Hammer|Mace|Magic Bell|Polearm|Scepter|Shotgun|Sword),\s*(?:Strength|Dexterity|Mind))\)$/i;

export function normalizeItemName(name: string): string {
  const trimmed = name.trim();
  if (trimmed === 'woodFishRod') return 'Wooden Rod';
  if (!/^skill scroll\b/i.test(trimmed)) {
    return trimmed.replace(WEAPON_TAG_SUFFIX_RE, '').trim();
  }
  return trimmed;
}

export function isObtainableItem(name: string): boolean {
  const normalized = normalizeItemName(name);
  if (!normalized) return false;
  return !UNOBTAINABLE_ITEMS.has(normalized);
}

function cleanConfig(raw: EditorConfig): EditorConfig {
  const result: EditorConfig = {};
  for (const [key, field] of Object.entries(raw)) {
    if (field.options) {
      const cleaned = Array.from(
        new Set(
          field.options
            .map((opt) => normalizeItemName(opt))
            .filter((opt) => (key === '_itemName' ? isObtainableItem(opt) : Boolean(opt)))
        )
      );
      result[key] = {
        ...field,
        options: ['', ...cleaned],
      };
    } else {
      result[key] = field;
    }
  }
  return result;
}

export const PLAYABLE_RACES = [
  'Byrdle',
  'Chang',
  'Imp',
  'Kubold',
  'Poon',
] as const;

export const PLAYABLE_CLASSES = [
  'Novice',
  'Fighter',
  'Mystic',
  'Bandit',
  'Paladin',
  'Magus',
  'Bishop',
] as const;

export const ENCHANTMENT_MODIFIERS: readonly FieldOption[] = [
  { value: 0, label: 'None (0)' },
  { value: 1, label: 'Guardian (1)' },
  { value: 2, label: 'Killer (2)' },
  { value: 3, label: 'Magical (3)' },
  { value: 4, label: 'Precise (4)' },
  { value: 5, label: 'Lively (5)' },
  { value: 6, label: 'Manafont (6)' },
  { value: 7, label: 'Energetic (7)' },
  { value: 8, label: 'Molten (8)' },
  { value: 9, label: 'Tidal (9)' },
  { value: 10, label: 'Druidic (10)' },
  { value: 11, label: 'Earthen (11)' },
  { value: 12, label: 'Divine (12)' },
  { value: 13, label: 'Eldritch (13)' },
];

export const ENCHANTMENT_TAGS = [
  '',
  'Guardian',
  'Killer',
  'Magical',
  'Precise',
  'Lively',
  'Manafont',
  'Energetic',
  'Molten',
  'Tidal',
  'Druidic',
  'Earthen',
  'Divine',
  'Eldritch',
] as const;

export const CLASS_ID_OPTIONS: readonly FieldOption[] = [
  { value: 0, label: 'Novice (0)' },
  { value: 1, label: 'Fighter (1)' },
  { value: 2, label: 'Mystic (2)' },
  { value: 3, label: 'Bandit (3)' },
];

export const BUILTIN_FIELD_CONFIG: EditorConfig = {
  _raceTag: {
    options: [...PLAYABLE_RACES],
  },
  _classTag: {
    options: [...PLAYABLE_CLASSES],
  },
  _classID: {
    labeledOptions: [...CLASS_ID_OPTIONS],
  },
  _modifierID: {
    labeledOptions: [...ENCHANTMENT_MODIFIERS],
  },
  _modifierTag: {
    options: [...ENCHANTMENT_TAGS],
  },
};

export const CONFIG_CURRENT: EditorConfig = {
  ...BUILTIN_FIELD_CONFIG,
  ...cleanConfig(defaultItemConfigJson as EditorConfig),
};
export const CONFIG_LEGACY: EditorConfig = {
  ...BUILTIN_FIELD_CONFIG,
  ...cleanConfig(legacyItemConfigJson as EditorConfig),
};

const combinedItems = Array.from(
  new Set([
    ...(CONFIG_CURRENT._itemName?.options ?? []).filter(isObtainableItem),
    ...(CONFIG_LEGACY._itemName?.options ?? []).filter(isObtainableItem),
  ])
).sort((a, b) => a.localeCompare(b));

export const COMBINED_CONFIG: EditorConfig = {
  ...BUILTIN_FIELD_CONFIG,
  _itemName: {
    displayName: 'item name',
    options: ['', ...combinedItems],
  },
};

export const DEFAULT_CONFIG: EditorConfig = COMBINED_CONFIG;

export type ConfigPresetId = 'combined' | 'current' | 'legacy' | 'custom';

export const CONFIG_PRESETS: Record<
  Exclude<ConfigPresetId, 'custom'>,
  { config: EditorConfig; count: number }
> = {
  combined: {
    config: COMBINED_CONFIG,
    count: combinedItems.length,
  },
  current: {
    config: CONFIG_CURRENT,
    count: (CONFIG_CURRENT._itemName?.options ?? []).filter(isObtainableItem).length,
  },
  legacy: {
    config: CONFIG_LEGACY,
    count: (CONFIG_LEGACY._itemName?.options ?? []).filter(isObtainableItem).length,
  },
};

export type ItemCategoryKey =
  | 'helm'
  | 'cape'
  | 'chest'
  | 'leggings'
  | 'shield'
  | 'ring'
  | 'weapon'
  | 'consumable'
  | 'statusConsumable'
  | 'material'
  | 'skillScroll'
  | 'dye'
  | 'classTome'
  | 'fishingRod'
  | 'armor'
  | 'item'
  | 'misc';

export type ItemUpdateVersion = string;

export const ITEM_UPDATE_VERSIONS: readonly string[] = [
  'Beta 1.5.8a',
  '72025.a3',
];

export interface LiveCatalogItem {
  name: string;
  category: ItemCategoryKey;
  level: number | null;
}

export interface LiveItemsPayload {
  items: LiveCatalogItem[];
  unobtainable: string[];
  wikiVersion: string | null;
  updatedAt?: string;
  source?: string;
}

const legacyItemNameSet = new Set(
  (CONFIG_LEGACY._itemName?.options ?? [])
    .filter(isObtainableItem)
    .map((name) => normalizeItemName(name).toLowerCase())
);

export function getItemAddedVersion(name: string): ItemUpdateVersion {
  const normalized = normalizeItemName(name).toLowerCase();
  return legacyItemNameSet.has(normalized) ? 'Beta 1.5.8a' : '72025.a3';
}

export interface CatalogItem {
  name: string;
  category: ItemCategoryKey;
  level: number | null;
  addedIn: ItemUpdateVersion;
}

function mapCategoryCode(code: string): ItemCategoryKey {
  const map: Record<string, ItemCategoryKey> = {
    HELM: 'helm',
    CAPE: 'cape',
    CHESTPIECE: 'chest',
    LEGGINGS: 'leggings',
    SHIELD: 'shield',
    RING: 'ring',
    WEAPON: 'weapon',
    CONSUMABLE: 'consumable',
    STATUSCONSUMABLE: 'statusConsumable',
    TRADE: 'material',
    SKILLSCROLL: 'skillScroll',
    DYE: 'dye',
    CLASS: 'classTome',
    CLASSTOME: 'classTome',
    FISHROD: 'fishingRod',
    ARMOR: 'armor',
  };
  return map[code] ?? 'misc';
}

export function parseLevelItemText(
  raw: string,
  defaultUpdate?: ItemUpdateVersion
): CatalogItem[] {
  const lines = raw.split(/\r?\n/);
  const items: CatalogItem[] = [];
  const seen = new Set<string>();

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;
    const line = trimmed.includes('\\')
      ? trimmed.split('\\').pop()!.trim()
      : trimmed;
    if (!line) continue;
    // Skip stray internal Unity asset entries present in level_item.txt
    if (
      line.startsWith('weaponProjectileSet_') ||
      line.startsWith('_animOverride_') ||
      line.startsWith('_coldgeist_bell_') ||
      line.includes('CONDITION_')
    ) {
      continue;
    }

    let name = line;
    let level: number | null = null;
    let category: ItemCategoryKey = 'misc';

    const match = line.match(/^\(lv-(\d+)\)\s+([A-Z0-9]+)_(.+)$/);
    if (match) {
      level = Number(match[1]);
      category = mapCategoryCode(match[2]);
      name = normalizeItemName(match[3]);
    } else {
      const fallbackMatch = line.match(/^([A-Z0-9]+)_(.+)$/);
      if (fallbackMatch) {
        category = mapCategoryCode(fallbackMatch[1]);
        name = normalizeItemName(fallbackMatch[2]);
      } else {
        name = normalizeItemName(line);
      }
    }

    if (!isObtainableItem(name)) continue;
    const dedupeKey = `${category}:${name.toLowerCase()}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    items.push({
      name,
      category,
      level,
      addedIn:
        defaultUpdate === 'Beta 1.5.8a' || legacyItemNameSet.has(name.toLowerCase())
          ? 'Beta 1.5.8a'
          : '72025.a3',
    });
  }

  return items;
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

export type PlayableRace = (typeof PLAYABLE_RACES)[number];
export type PlayableClass = (typeof PLAYABLE_CLASSES)[number];

export const CLASS_ID_BY_CLASS: Record<PlayableClass, number> = {
  Novice: 0,
  Fighter: 1,
  Mystic: 2,
  Bandit: 3,
  Paladin: 1,
  Magus: 2,
  Bishop: 2,
};

function isLikelyStackable(name: string): boolean {
  return /\b(potion|tonic|clove|magiclove|tome|scroll|dye|ore|ingot|log|stick|cluster|gem|core|pearl|badge|ear|ears|eye|fang|spine|nail|wing|foot|head|hide|dust|fern|rose|boot|rock|coal|fish|shrimp|eel|sugeel|sugshrimp|bonefish|carrot|note|pg\.|bond|stone|drive|gear|pouch|gland|beard|tooth|antennae)\b/i.test(
    name
  );
}

/**
 * Generates a max-level (Lv. 40) overpowered save file for any playable race and class,
 * stocked with the provided obtainable item list (defaults to the combined catalog).
 */
export function createOverpoweredSave(options?: {
  race?: PlayableRace;
  classTag?: PlayableClass;
  itemNames?: string[];
}) {
  const race: PlayableRace = options?.race ?? 'Kubold';
  const classTag: PlayableClass = options?.classTag ?? 'Paladin';
  const source =
    options?.itemNames && options.itemNames.length > 0
      ? options.itemNames
      : (COMBINED_CONFIG._itemName?.options ?? []).filter(isObtainableItem);

  const uniqueItems = Array.from(
    new Set(source.map((n) => normalizeItemName(n)).filter(isObtainableItem))
  );

  return {
    _nickName: '',
    _raceTag: race,
    _classTag: classTag,
    _classID: CLASS_ID_BY_CLASS[classTag],
    _statsProfile: {
      _currentLevel: 40,
      _currentExp: 9999999,
      _currency: 9999999,
      _skillPoints: 99,
      _attributePoints: 99,
      _attributes: {
        _strength: 99,
        _mind: 99,
        _dexterity: 99,
        _vitality: 99,
      },
    },
    _inventoryProfile: {
      _heldItems: uniqueItems.map((itemName, index) => ({
        _itemName: itemName,
        _quantity: isLikelyStackable(itemName) ? 99 : 1,
        _slotNumber: index,
      })),
    },
    _questProgress: {
      _completedQuests: 99,
      _activeQuest: '',
    },
    _settings: {
      _helmVisible: true,
      _capeVisible: true,
    },
  };
}
