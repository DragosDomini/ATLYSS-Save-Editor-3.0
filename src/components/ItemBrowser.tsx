import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { DEFAULT_CONFIG, parseLevelItemText, type CatalogItem } from '../data/atlyssItems';
import { fmt, type TranslationSet } from '../data/translations';

interface ItemBrowserProps {
  t: TranslationSet;
  onNotify: (msg: string) => void;
}

export function ItemBrowser({ t, onNotify }: ItemBrowserProps) {
  const [items, setItems] = useState<CatalogItem[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'name' | 'level'>('name');
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/data/level_item.txt')
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => {
        if (!active) return;
        const parsed = text ? parseLevelItemText(text) : [];
        if (parsed.length > 0) {
          setItems(parsed);
        } else {
          const fallback = (DEFAULT_CONFIG._itemName?.options ?? [])
            .filter(Boolean)
            .map((name) => ({ name, category: 'Item', level: null }));
          setItems(fallback);
        }
      })
      .catch(() => {
        if (!active) return;
        const fallback = (DEFAULT_CONFIG._itemName?.options ?? [])
          .filter(Boolean)
          .map((name) => ({ name, category: 'Item', level: null }));
        setItems(fallback);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => set.add(item.category));
    return ['ALL', ...Array.from(set).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((item) => {
      if (category !== 'ALL' && item.category !== category) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) {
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
  }, [items, query, category, sortBy]);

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
              className="ps-9 pe-3 py-1.5 w-56 rounded border border-parchment-300 bg-white/95 text-sm text-parchment-900 placeholder:text-parchment-500 focus:outline-none focus:border-ember-500"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'level')}
            className="px-2.5 py-1.5 rounded border border-parchment-300 bg-white/95 text-sm text-parchment-900 focus:outline-none focus:border-ember-500"
          >
            <option value="name">{t.sortName}</option>
            <option value="level">{t.sortLevel}</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-2.5 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              category === cat
                ? 'bg-ember-500 text-white'
                : 'bg-parchment-100/80 text-parchment-700 hover:bg-parchment-200/90'
            }`}
          >
            {cat === 'ALL' ? t.allCategories : cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-10 text-center text-sm text-parchment-600">{t.loadingCatalog}</div>
      ) : filtered.length === 0 ? (
        <div className="py-10 text-center text-sm text-parchment-600">{t.noItemsMatch}</div>
      ) : (
        <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="border-b border-parchment-300 text-xs font-bold text-parchment-700">
                <th className="py-2 pe-4 text-start">{t.colItemName}</th>
                <th className="py-2 pe-4 text-start">{t.colCategory}</th>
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
                  <td className="py-2 pe-4 text-sm font-medium text-parchment-900">
                    {item.name}
                  </td>
                  <td className="py-2 pe-4 text-xs text-parchment-600">{item.category}</td>
                  <td className="py-2 pe-4 text-xs font-mono tabular-nums text-end text-parchment-700">
                    {item.level !== null ? item.level : '—'}
                  </td>
                  <td className="py-2 text-end">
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
