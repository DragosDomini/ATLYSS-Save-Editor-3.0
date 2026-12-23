import React, { useMemo, useState } from 'react';
import { ChevronRight, Plus, Trash2 } from 'lucide-react';
import type { EditorConfig, FieldConfig } from '../data/atlyssItems';
import { fmt, type TranslationSet } from '../data/translations';
import { ItemIcon } from './ItemIcon';
import { RaceIcon } from './RaceIcon';

interface RecursiveEditorProps {
  data: Record<string, unknown>;
  config: EditorConfig;
  t: TranslationSet;
  onChange: (next: Record<string, unknown>) => void;
}

function formatFieldLabel(key: string): string {
  return key.replace(/^_+/, '') || key;
}

interface SearchableOptionProps {
  value: string;
  config: FieldConfig;
  searchPlaceholder: string;
  emptyOption: string;
  onChange: (val: string) => void;
}

function SearchableOptionSelect({
  value,
  config,
  searchPlaceholder,
  emptyOption,
  onChange,
}: SearchableOptionProps) {
  const [filter, setFilter] = useState('');
  const options = useMemo(() => config.options ?? [], [config.options]);
  const allowsEmpty = useMemo(() => options.includes(''), [options]);
  const nonEmptyOptions = useMemo(() => options.filter((opt) => opt !== ''), [options]);
  const isCompact = nonEmptyOptions.length <= 20;

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list =
      !isCompact && q
        ? nonEmptyOptions.filter((opt) => opt.toLowerCase().includes(q))
        : nonEmptyOptions;
    if (value && !list.includes(value)) {
      return [value, ...list];
    }
    return list;
  }, [nonEmptyOptions, filter, value, isCompact]);

  if (isCompact) {
    return (
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full sm:w-44 rounded border border-parchment-300 bg-white/95 px-2.5 py-1.5 text-sm text-parchment-900 focus:outline-none focus:border-ember-500 focus:ring-1 focus:ring-ember-500/30"
      >
        {(allowsEmpty || !value) && <option value="">{emptyOption}</option>}
        {filtered.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto sm:min-w-[340px]">
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder={searchPlaceholder}
        className="w-full sm:w-36 rounded border border-parchment-300 bg-parchment-50/90 px-2.5 py-1.5 text-sm text-parchment-900 placeholder:text-parchment-500 focus:outline-none focus:border-ember-500 focus:ring-1 focus:ring-ember-500/30"
      />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full sm:flex-1 rounded border border-parchment-300 bg-white/95 px-2.5 py-1.5 text-sm text-parchment-900 focus:outline-none focus:border-ember-500 focus:ring-1 focus:ring-ember-500/30"
      >
        {(allowsEmpty || !value) && <option value="">{emptyOption}</option>}
        {filtered.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

interface NodeEditorProps {
  label: string;
  fieldKey: string;
  value: unknown;
  config: EditorConfig;
  t: TranslationSet;
  depth: number;
  onUpdate: (nextValue: unknown) => void;
  onDelete?: () => void;
}

function NodeEditor({
  label,
  fieldKey,
  value,
  config,
  t,
  depth,
  onUpdate,
  onDelete,
}: NodeEditorProps) {
  const [collapsed, setCollapsed] = useState(depth >= 2);
  const fieldConfig = config[fieldKey];
  const cleanLabel = formatFieldLabel(label);
  const displayLabel = fieldConfig?.displayName
    ? `${fieldConfig.displayName} (${cleanLabel})`
    : cleanLabel;

  if (
    fieldConfig?.labeledOptions &&
    (typeof value === 'number' || typeof value === 'string' || value === null || value === undefined)
  ) {
    const isNumeric =
      typeof value === 'number' ||
      fieldConfig.labeledOptions.every((opt) => typeof opt.value === 'number');
    const currentKey = value === null || value === undefined ? '' : String(value);
    const hasMatch = fieldConfig.labeledOptions.some((opt) => String(opt.value) === currentKey);
    const opts = hasMatch || currentKey === ''
      ? fieldConfig.labeledOptions
      : [{ value: value as string | number, label: currentKey }, ...fieldConfig.labeledOptions];

    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2.5 border-b border-parchment-300/60">
        <div className="min-w-0">
          <span className="text-sm font-medium text-parchment-800" title={label}>{displayLabel}</span>
        </div>
        <select
          value={currentKey}
          onChange={(e) => {
            const raw = e.target.value;
            if (isNumeric) {
              const num = Number(raw);
              onUpdate(Number.isNaN(num) ? 0 : num);
            } else {
              onUpdate(raw);
            }
          }}
          className="w-full sm:w-44 rounded border border-parchment-300 bg-white/95 px-2.5 py-1.5 text-sm text-parchment-900 focus:outline-none focus:border-ember-500 focus:ring-1 focus:ring-ember-500/30"
        >
          {currentKey === '' && <option value="">{t.emptyOption}</option>}
          {opts.map((opt) => (
            <option key={String(opt.value)} value={String(opt.value)}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (fieldConfig?.options && (typeof value === 'string' || value === null || value === undefined)) {
    const strValue = typeof value === 'string' ? value : '';
    const showItemIcon = fieldKey === '_itemName' && strValue.trim().length > 0;
    const showRaceIcon = fieldKey === '_raceTag' && strValue.trim().length > 0;
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2.5 border-b border-parchment-300/60">
        <div className="min-w-0 flex items-center gap-2">
          {showItemIcon && <ItemIcon name={strValue} size="sm" />}
          {showRaceIcon && <RaceIcon race={strValue} size="sm" />}
          <span className="text-sm font-medium text-parchment-800 truncate" title={label}>{displayLabel}</span>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {showRaceIcon && <RaceIcon race={strValue} size="sm" />}
          <SearchableOptionSelect
            value={strValue}
            config={fieldConfig}
            searchPlaceholder={t.searchPlaceholder}
            emptyOption={t.emptyOption}
            onChange={onUpdate}
          />
        </div>
      </div>
    );
  }

  if (typeof value === 'boolean') {
    return (
      <div className="flex items-center justify-between gap-4 py-2.5 border-b border-parchment-300/60">
        <label className="text-sm font-medium text-parchment-800 select-none flex-1" title={label}>
          {displayLabel}
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onUpdate(!value)}
            className={`px-3 py-1 rounded text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
              value
                ? 'bg-ember-500 border-ember-600 text-white'
                : 'bg-parchment-100 border-parchment-300 text-parchment-700 hover:bg-parchment-200'
            }`}
          >
            {value ? 'true' : 'false'}
          </button>
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="p-1 text-parchment-500 hover:text-red-700 transition-colors"
              aria-label={`${t.removeLabel} ${label}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (typeof value === 'number') {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2.5 border-b border-parchment-300/60">
        <label className="text-sm font-medium text-parchment-800 truncate" title={label}>{displayLabel}</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={Number.isNaN(value) ? 0 : value}
            onChange={(e) => {
              const parsed = e.target.value === '' ? 0 : Number(e.target.value);
              onUpdate(Number.isNaN(parsed) ? 0 : parsed);
            }}
            className="w-full sm:w-44 rounded border border-parchment-300 bg-white/95 px-2.5 py-1.5 text-sm font-mono tabular-nums text-end text-parchment-900 focus:outline-none focus:border-ember-500 focus:ring-1 focus:ring-ember-500/30"
          />
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="p-1 text-parchment-500 hover:text-red-700 transition-colors"
              aria-label={`${t.removeLabel} ${label}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (typeof value === 'string' || value === null) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2.5 border-b border-parchment-300/60">
        <label className="text-sm font-medium text-parchment-800 truncate" title={label}>{displayLabel}</label>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input
            type="text"
            value={value ?? ''}
            onChange={(e) => onUpdate(e.target.value)}
            placeholder={value === null ? 'null' : ''}
            className="w-full sm:w-72 rounded border border-parchment-300 bg-white/95 px-2.5 py-1.5 text-sm text-parchment-900 focus:outline-none focus:border-ember-500 focus:ring-1 focus:ring-ember-500/30"
          />
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="p-1 text-parchment-500 hover:text-red-700 transition-colors"
              aria-label={`${t.removeLabel} ${label}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (Array.isArray(value)) {
    const addEntry = () => {
      if (value.length > 0 && typeof value[0] === 'object' && value[0] !== null) {
        const template = JSON.parse(JSON.stringify(value[0]));
        onUpdate([...value, template]);
      } else if (value.length > 0 && typeof value[0] === 'number') {
        onUpdate([...value, 0]);
      } else {
        onUpdate([...value, '']);
      }
    };

    return (
      <div className="border-b border-parchment-300/70">
        <div className="flex items-center justify-between py-2.5">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center gap-1.5 text-sm font-bold text-parchment-900 hover:text-ember-600 transition-colors"
          >
            <ChevronRight
              className={`w-4 h-4 text-parchment-500 transition-transform duration-200 ${
                collapsed ? 'rtl:rotate-180' : 'rotate-90'
              }`}
            />
            <span title={label}>{displayLabel}</span>
            <span className="text-xs font-normal text-parchment-500 tabular-nums ms-1">
              ({value.length})
            </span>
          </button>
          <button
            type="button"
            onClick={addEntry}
            className="ase-btn inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-parchment-700 hover:text-parchment-900 hover:bg-parchment-200/70 rounded whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.addEntry}</span>
          </button>
        </div>

        {!collapsed && (
          <div className="ase-reveal ps-5 pb-2 space-y-1">
            {value.length === 0 ? (
              <p className="text-xs text-parchment-500 py-2">{t.noEntries}</p>
            ) : (
              value.map((item, idx) => (
                <NodeEditor
                  key={idx}
                  label={`#${idx + 1}`}
                  fieldKey={`${fieldKey}_${idx}`}
                  value={item}
                  config={config}
                  t={t}
                  depth={depth + 1}
                  onUpdate={(nextItem) => {
                    const copy = [...value];
                    copy[idx] = nextItem;
                    onUpdate(copy);
                  }}
                  onDelete={() => {
                    const copy = value.filter((_, i) => i !== idx);
                    onUpdate(copy);
                  }}
                />
              ))
            )}
          </div>
        )}
      </div>
    );
  }

  if (typeof value === 'object' && value !== null) {
    const obj = value as Record<string, unknown>;
    const entries = Object.entries(obj);
    return (
      <div className="border-b border-parchment-300/70">
        <div className="flex items-center justify-between py-2.5">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center gap-1.5 text-sm font-bold text-parchment-900 hover:text-ember-600 transition-colors"
          >
            <ChevronRight
              className={`w-4 h-4 text-parchment-500 transition-transform duration-200 ${
                collapsed ? 'rtl:rotate-180' : 'rotate-90'
              }`}
            />
            <span title={label}>{displayLabel}</span>
            <span className="text-xs font-normal text-parchment-500 tabular-nums ms-1">
              ({entries.length})
            </span>
          </button>
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="p-1 text-parchment-500 hover:text-red-700 transition-colors"
              aria-label={`${t.removeLabel} ${label}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {!collapsed && (
          <div className="ase-reveal ps-5 pb-2">
            {entries.map(([k, v]) => (
              <NodeEditor
                key={k}
                label={k}
                fieldKey={k}
                value={v}
                config={config}
                t={t}
                depth={depth + 1}
                onUpdate={(nextVal) => {
                  onUpdate({ ...obj, [k]: nextVal });
                }}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
}

export function RecursiveEditor({
  data,
  config,
  t,
  onChange,
}: RecursiveEditorProps) {
  const [filterKey, setFilterKey] = useState('');

  const entries = useMemo(() => {
    const q = filterKey.trim().toLowerCase();
    const all = Object.entries(data);
    if (!q) return all;

    const matchesDeep = (k: string, v: unknown): boolean => {
      if (k.toLowerCase().includes(q)) return true;
      if (typeof v === 'string') return v.toLowerCase().includes(q);
      if (typeof v === 'number') return String(v).includes(q);
      if (Array.isArray(v)) return v.some((item, i) => matchesDeep(String(i), item));
      if (typeof v === 'object' && v !== null) {
        return Object.entries(v as Record<string, unknown>).some(([ck, cv]) =>
          matchesDeep(ck, cv)
        );
      }
      return false;
    };

    return all.filter(([k, v]) => matchesDeep(k, v));
  }, [data, filterKey]);

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
        <input
          type="text"
          value={filterKey}
          onChange={(e) => setFilterKey(e.target.value)}
          placeholder={t.filterFieldsPlaceholder}
          className="w-full sm:w-72 rounded border border-parchment-300 bg-white/90 px-3 py-1.5 text-sm text-parchment-900 placeholder:text-parchment-500 focus:outline-none focus:border-ember-500 focus:ring-1 focus:ring-ember-500/30"
        />
        <span className="text-xs text-parchment-600 tabular-nums">
          {fmt(t.topLevelFields, { count: entries.length })}
        </span>
      </div>

      {entries.length === 0 ? (
        <p className="text-sm text-parchment-600 py-8 text-center">
          {fmt(t.noFieldsMatch, { query: filterKey })}
        </p>
      ) : (
        <div>
          {entries.map(([key, value]) => (
            <NodeEditor
              key={key}
              label={key}
              fieldKey={key}
              value={value}
              config={config}
              t={t}
              depth={0}
              onUpdate={(nextVal) => onChange({ ...data, [key]: nextVal })}
            />
          ))}
        </div>
      )}
    </div>
  );
}
