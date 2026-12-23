import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RefreshCw, Search } from 'lucide-react';
import {
  DEFAULT_CONFIG,
  getItemAddedVersion,
  isObtainableItem,
  ITEM_UPDATE_VERSIONS,
  normalizeItemName,
  parseLevelItemText,
  type CatalogItem,
  type ItemCategoryKey,
  type ItemUpdateVersion,
  type LiveItemsPayload,
} from '../data/atlyssItems';
import { UPDATE_FILTER_LABELS } from '../data/updateLabels';
import { fmt, type LanguageCode, type TranslationSet } from '../data/translations';
import { ItemIcon } from './ItemIcon';
import { AtlyssLoadingIcon } from './AtlyssLoadingIcon';

interface ItemBrowserProps {
  language: LanguageCode;
  t: TranslationSet;
  onNotify: (msg: string) => void;
  liveData?: LiveItemsPayload | null;
  liveLoading?: boolean;
  onRefreshLive?: () => void;
}

export function ItemBrowser({
  language,
  t,
  onNotify,
  liveData,
  liveLoading = false,
  onRefreshLive,
}: ItemBrowserProps) {
  const [baseItems, setBaseItems] = useState<CatalogItem[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'ALL' | ItemCategoryKey>('ALL');
  const [updateFilter, setUpdateFilter] = useState<'ALL' | ItemUpdateVersion>('ALL');
  const [sortBy, setSortBy] = useState<'name' | 'level'>('name');
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const ul = UPDATE_FILTER_LABELS[language];

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/data/level_item.txt').then((res) => (res.ok ? res.text() : '')).catch(() => ''),
      fetch('/data/level_item_legacy.txt').then((res) => (res.ok ? res.text() : '')).catch(() => ''),
    ])
      .then(([currentText, legacyText]) => {
        if (!active) return;
        const currentItems = currentText ? parseLevelItemText(currentText, '72025.a3') : [];
        const legacyItems = legacyText ? parseLevelItemText(legacyText, 'Beta 1.5.8a') : [];

        const merged = new Map<string, CatalogItem>();
        // Add current 72025.a3 items first so their updated category/level win
        for (const item of currentItems) {
          merged.set(item.name.toLowerCase(), item);
        }
        // Add legacy Beta 1.5.8a items and mark items that existed since Beta 1.5.8a
        for (const item of legacyItems) {
          const key = item.name.toLowerCase();
          if (!merged.has(key)) {
            merged.set(key, { ...item, addedIn: 'Beta 1.5.8a' });
          } else {
            const existing = merged.get(key)!;
            merged.set(key, { ...existing, addedIn: 'Beta 1.5.8a' });
          }
        }

        if (merged.size > 0) {
          setBaseItems(Array.from(merged.values()));
        } else {
          const fallback = (DEFAULT_CONFIG._itemName?.options ?? [])
            .filter(isObtainableItem)
            .map((name) => ({
              name,
              category: 'item' as ItemCategoryKey,
              level: null,
              addedIn: getItemAddedVersion(name),
            }));
          setBaseItems(fallback);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Merge bundled baseline dumps with dynamically fetched live wiki items
  const items = useMemo(() => {
    const unobtainableSet = new Set(
      (liveData?.unobtainable ?? []).map((name) => normalizeItemName(name).toLowerCase())
    );
    const merged = new Map<string, CatalogItem>();

    for (const item of baseItems) {
      const key = normalizeItemName(item.name).toLowerCase();
      if (unobtainableSet.has(key) || !isObtainableItem(item.name)) continue;
      merged.set(key, item);
    }

    if (liveData?.items?.length) {
      const liveVersionLabel = liveData.wikiVersion?.trim() || 'Live';
      for (const liveItem of liveData.items) {
        const name = normalizeItemName(liveItem.name);
        const key = name.toLowerCase();
        if (!name || unobtainableSet.has(key) || !isObtainableItem(name)) continue;

        const existing = merged.get(key);
        if (existing) {
          merged.set(key, {
            ...existing,
            level: existing.level ?? liveItem.level,
            category: existing.category === 'misc' ? liveItem.category : existing.category,
          });
        } else {
          merged.set(key, {
            name,
            category: liveItem.category,
            level: liveItem.level,
            addedIn: liveVersionLabel,
          });
        }
      }
    }

    return Array.from(merged.values());
  }, [baseItems, liveData]);

  const availableUpdates = useMemo(() => {
    const set = new Set<string>(ITEM_UPDATE_VERSIONS);
    items.forEach((item) => {
      if (item.addedIn) set.add(item.addedIn);
    });
    return Array.from(set);
  }, [items]);

  const categories = useMemo(() => {
    const set = new Set<ItemCategoryKey>();
    items.forEach((item) => set.add(item.category));
    return ['ALL', ...Array.from(set).sort()] as ('ALL' | ItemCategoryKey)[];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((item) => {
      if (category !== 'ALL' && item.category !== category) return false;
      if (updateFilter !== 'ALL' && item.addedIn !== updateFilter) return false;
      const catLabel = t.categories[item.category] ?? item.category;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !catLabel.toLowerCase().includes(q) &&
        !item.addedIn.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'level') {
        const la = a.level ?? -1;
        const lb = b.level ?? -1;
        if (la !== lb) return lb - la;
      }
      return a.name.localeCompare(b.name);
    });
  }, [items, query, category, updateFilter, sortBy, t.categories]);

  const copyItemName = async (name: string) => {
    try {
      await navigator.clipboard.writeText(name);
      setCopiedName(name);
      onNotify(fmt(t.copiedItemNotice, { name }));
      setTimeout(() => setCopiedName((prev) => (prev === name ? null : prev)), 1800);
    } catch {
      onNotify(t.copyFailed);
    }
  };

  return (
    <div className="space-y-5 text-start">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-parchment-300/70 pb-4">
        <div>
          <h2 className="text-lg font-bold text-parchment-900">{t.itemCatalogTitle}</h2>
          <p className="text-xs text-parchment-700 mt-1">{t.itemCatalogSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-parchment-500 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchItemsPlaceholder}
              className="ps-9 pe-3 py-1.5 w-48 rounded border border-parchment-300 bg-white/95 text-sm text-parchment-900 placeholder:text-parchment-500 focus:outline-none focus:border-ember-500"
            />
          </div>

          <select
            aria-label={ul.colUpdate}
            value={updateFilter}
            onChange={(e) => setUpdateFilter(e.target.value as 'ALL' | ItemUpdateVersion)}
            className="px-2.5 py-1.5 rounded border border-parchment-300 bg-white/95 text-sm text-parchment-900 focus:outline-none focus:border-ember-500"
          >
            <option value="ALL">{ul.allUpdates}</option>
            {availableUpdates.map((ver) => (
              <option key={ver} value={ver}>
                {ver}
              </option>
            ))}
          </select>

          <select
            aria-label={t.colCategory}
            value={category}
            onChange={(e) => setCategory(e.target.value as 'ALL' | ItemCategoryKey)}
            className="px-2.5 py-1.5 rounded border border-parchment-300 bg-white/95 text-sm text-parchment-900 focus:outline-none focus:border-ember-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'ALL' ? t.allCategories : (t.categories[cat] ?? cat)}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'level')}
            className="px-2.5 py-1.5 rounded border border-parchment-300 bg-white/95 text-sm text-parchment-900 focus:outline-none focus:border-ember-500"
          >
            <option value="name">{t.sortName}</option>
            <option value="level">{t.sortLevel}</option>
          </select>

          {onRefreshLive && (
            <button
              type="button"
              onClick={onRefreshLive}
              disabled={liveLoading}
              aria-label={t.itemCatalogTitle}
              title={t.itemCatalogTitle}
              className="inline-flex items-center justify-center p-2 rounded border border-parchment-300 bg-white/85 hover:bg-white text-parchment-800 transition-colors disabled:opacity-50"
            >
              {liveLoading ? (
                <AtlyssLoadingIcon size="xs" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="py-10 text-center">
          <AtlyssLoadingIcon size="lg" label={t.loadingCatalog} />
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-10 text-center text-sm text-parchment-600">{t.noItemsMatch}</div>
      ) : (
        <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="border-b border-parchment-300 text-xs font-bold text-parchment-700">
                <th className="py-2 pe-4 text-start">{t.colItemName}</th>
                <th className="py-2 pe-4 text-start">{t.colCategory}</th>
                <th className="py-2 pe-4 text-start">{ul.colUpdate}</th>
                <th className="py-2 pe-4 text-end">{t.colLevel}</th>
                <th className="py-2 text-end w-24">{t.colAction}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr
                  key={`${item.category}-${item.name}`}
                  className="border-b border-parchment-300/50 hover:bg-parchment-100/60 transition-colors"
                >
                  <td className="py-1.5 pe-4 text-sm font-medium text-parchment-900">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ItemIcon name={item.name} category={item.category} />
                      <span className="truncate">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-1.5 pe-4 text-xs text-parchment-600">
                    {t.categories[item.category] ?? item.category}
                  </td>
                  <td className="py-1.5 pe-4 text-xs font-mono text-parchment-700 whitespace-nowrap">
                    {item.addedIn}
                  </td>
                  <td className="py-1.5 pe-4 text-xs font-mono tabular-nums text-end text-parchment-700">
                    {item.level !== null ? item.level : '—'}
                  </td>
                  <td className="py-1.5 text-end">
                    <button
                      type="button"
                      onClick={() => copyItemName(item.name)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-parchment-700 hover:text-parchment-900 hover:bg-parchment-200/80 rounded transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedName === item.name ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-700" />
                          <span>{t.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.copyButton}</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-parchment-600 mt-3 tabular-nums">
            {fmt(t.showingItems, { shown: filtered.length, total: items.length })}
          </p>
        </div>
      )}
    </div>
  );
}
