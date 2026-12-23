import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronRight,
  Copy,
  Download,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  BUILTIN_FIELD_CONFIG,
  CONFIG_PRESETS,
  createOverpoweredSave,
  DEMO_ATLYSS_SAVE,
  isObtainableItem,
  normalizeItemName,
  type ConfigPresetId,
  type EditorConfig,
  type LiveItemsPayload,
  type PlayableClass,
  type PlayableRace,
} from './data/atlyssItems';
import {
  fmt,
  LANGUAGE_OPTIONS,
  RTL_LANGUAGES,
  TRANSLATIONS,
  type LanguageCode,
} from './data/translations';
import { RecursiveEditor } from './components/RecursiveEditor';
import { ItemBrowser } from './components/ItemBrowser';
import { GuideView } from './components/GuideView';
import { PatchNotesView } from './components/PatchNotesView';
import { OpPresetDropdown } from './components/OpPresetDropdown';
import { normalizeRaceName, RaceIcon } from './components/RaceIcon';
import { SmoothSelect } from './components/SmoothSelect';
import { AtlyssLoadingIcon } from './components/AtlyssLoadingIcon';
import { BackgroundMusicControl } from './components/BackgroundMusicControl';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  ATLYSS_PATCH_NOTES,
  PATCH_NOTES_LABELS,
  type PatchNoteEntry,
} from './data/patchNotes';

interface SaveFile {
  id: string;
  name: string;
  path: string;
  data: Record<string, unknown>;
  originalSnapshot: string;
}

const STORAGE_LANG_KEY = 'atlyss_save_editor_lang';

function getInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY) as LanguageCode | null;
    if (saved && saved in TRANSLATIONS) return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function stripJsonExtension(filename: string): string {
  return filename.toLowerCase().endsWith('.json')
    ? filename.slice(0, -5)
    : filename;
}

function ensureJsonExtension(filename: string): string {
  return filename.toLowerCase().endsWith('.json') ? filename : `${filename}.json`;
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(getInitialLanguage);
  const [configPreset, setConfigPreset] = useState<ConfigPresetId>('combined');
  const [config, setConfig] = useState<EditorConfig>(CONFIG_PRESETS.combined.config);
  const [customConfigName, setCustomConfigName] = useState<string>('');
  const [files, setFiles] = useState<SaveFile[]>([]);
  const [activeFileId, setActiveFileId] = useState<string>('');
  const [editorMode, setEditorMode] = useState<'fields' | 'json'>('fields');
  const [rawText, setRawText] = useState('');
  const [rawError, setRawError] = useState<string | null>(null);
  const [stripJsonExt, setStripJsonExt] = useState(true);
  const [showItems, setShowItems] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showPatchNotes, setShowPatchNotes] = useState(false);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [liveItemsData, setLiveItemsData] = useState<LiveItemsPayload | null>(null);
  const [liveItemsLoading, setLiveItemsLoading] = useState(false);
  const [patchNotes, setPatchNotes] = useState<PatchNoteEntry[]>(ATLYSS_PATCH_NOTES);
  const [isReadingFiles, setIsReadingFiles] = useState(false);
  const [opPresetsUnlocked, setOpPresetsUnlocked] = useState(false);

  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const singleFileInputRef = useRef<HTMLInputElement | null>(null);
  const configInputRef = useRef<HTMLInputElement | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const logoStreakRef = useRef(0);
  const lastLogoClickRef = useRef(0);

  const t = TRANSLATIONS[language];

  // Sync document lang, RTL direction, and persist user preference
  useEffect(() => {
    document.documentElement.lang = language === 'jp' ? 'ja' : language;
    document.documentElement.dir = RTL_LANGUAGES.has(language) ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  const notify = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setNotice(null), 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  const fetchLiveItems = useCallback(async (force = false, signal?: AbortSignal) => {
    setLiveItemsLoading(true);
    try {
      const res = await fetch(force ? '/api/items?refresh=1' : '/api/items', { signal });
      if (!res.ok) return;
      const data = (await res.json()) as LiveItemsPayload;
      if (Array.isArray(data.items) && data.items.length > 0) {
        setLiveItemsData(data);
      }
    } catch {
      // silent fallback to bundled item presets
    } finally {
      if (!signal?.aborted) setLiveItemsLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchLiveItems(false, controller.signal);
    return () => controller.abort();
  }, [fetchLiveItems]);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/patch-notes', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { notes?: PatchNoteEntry[] } | null) => {
        if (data && Array.isArray(data.notes) && data.notes.length > 0) {
          setPatchNotes(data.notes);
        }
      })
      .catch(() => {
        // keep bundled patch notes fallback
      });
    return () => controller.abort();
  }, []);

  const latestGameVersion = useMemo(() => {
    const versionPattern = /^(?:\d{5,6}\.[a-z0-9]+|Beta\s+\d+\.\d+\.\d+[a-z]?|\d+\.\d+\.\d+[a-z]?)$/i;
    const match = patchNotes.find((note) => versionPattern.test(note.version.trim()));
    return match ? match.version.trim() : ATLYSS_PATCH_NOTES[0].version;
  }, [patchNotes]);

  const combinedLiveOptions = useMemo(() => {
    const base = CONFIG_PRESETS.combined.config._itemName?.options ?? [];
    const unobtainable = new Set(
      (liveItemsData?.unobtainable ?? []).map((n) => normalizeItemName(n).toLowerCase())
    );
    const merged = new Set<string>();
    for (const opt of base) {
      const name = normalizeItemName(opt);
      if (name && isObtainableItem(name) && !unobtainable.has(name.toLowerCase())) {
        merged.add(name);
      }
    }
    for (const live of liveItemsData?.items ?? []) {
      const name = normalizeItemName(live.name);
      if (name && isObtainableItem(name) && !unobtainable.has(name.toLowerCase())) {
        merged.add(name);
      }
    }
    return Array.from(merged).sort((a, b) => a.localeCompare(b));
  }, [liveItemsData]);

  const effectiveConfig = useMemo<EditorConfig>(() => {
    if (configPreset !== 'combined' || !liveItemsData?.items?.length) {
      return config;
    }
    return {
      ...config,
      _itemName: {
        displayName: config._itemName?.displayName ?? 'item name',
        options: ['', ...combinedLiveOptions],
      },
    };
  }, [config, configPreset, liveItemsData, combinedLiveOptions]);

  useEffect(() => {
    if (folderInputRef.current) {
      folderInputRef.current.setAttribute('webkitdirectory', '');
      folderInputRef.current.setAttribute('directory', '');
    }
  }, []);

  const activeFile = files.find((f) => f.id === activeFileId) ?? null;

  useEffect(() => {
    if (activeFile) {
      setRawText(JSON.stringify(activeFile.data, null, 4));
      setRawError(null);
    } else {
      setRawText('');
      setRawError(null);
    }
  }, [activeFileId]);

  const handlePresetChange = (preset: Exclude<ConfigPresetId, 'custom'>) => {
    setConfigPreset(preset);
    setConfig(CONFIG_PRESETS[preset].config);
    setCustomConfigName('');
    notify(t.loadConfigSuccess);
  };

  const handleConfigUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const content = await file.text();
      const parsed = JSON.parse(content);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        setConfig({
          ...BUILTIN_FIELD_CONFIG,
          ...(parsed as EditorConfig),
        });
        setConfigPreset('custom');
        setCustomConfigName(file.name);
        notify(t.loadConfigSuccess);
      } else {
        notify(t.loadConfigError);
      }
    } catch {
      notify(t.loadConfigError);
    }
  };

  const ingestFiles = useCallback(
    async (fileList: FileList | File[]) => {
      const incoming = Array.from(fileList);
      if (incoming.length === 0) return;

      setIsReadingFiles(true);
      const parsedFiles: SaveFile[] = [];
      let skipped = 0;

      try {
        for (const file of incoming) {
          try {
            const text = await file.text();
            const parsed = JSON.parse(text);
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
              const relPath =
                (file as File & { webkitRelativePath?: string }).webkitRelativePath ||
                file.name;
              parsedFiles.push({
                id: `${relPath}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                name: file.name,
                path: relPath,
                data: parsed as Record<string, unknown>,
                originalSnapshot: JSON.stringify(parsed, null, 4),
              });
            } else {
              skipped += 1;
            }
          } catch {
            skipped += 1;
          }
        }

        if (parsedFiles.length > 0) {
          setFiles((prev) => [...prev, ...parsedFiles]);
          setActiveFileId(parsedFiles[0].id);
          setEditorMode('fields');
          notify(
            skipped > 0
              ? fmt(t.loadedFilesSkippedNotice, { count: parsedFiles.length, skipped })
              : fmt(t.loadedFilesNotice, { count: parsedFiles.length })
          );
        } else if (skipped > 0) {
          notify(t.noValidFilesNotice);
        }
      } finally {
        setIsReadingFiles(false);
      }
    },
    [notify, t.loadedFilesNotice, t.loadedFilesSkippedNotice, t.noValidFilesNotice]
  );

  const handleLoadDemo = () => {
    const clone = JSON.parse(JSON.stringify(DEMO_ATLYSS_SAVE)) as Record<
      string,
      unknown
    >;
    const id = `demo-pebble-${Date.now()}`;
    const demo: SaveFile = {
      id,
      name: 'atl_characterProfile_0',
      path: 'profileCollections/atl_characterProfile_0',
      data: clone,
      originalSnapshot: JSON.stringify(clone, null, 4),
    };
    setFiles((prev) => [demo, ...prev.filter((f) => !f.id.startsWith('demo-pebble-'))]);
    setActiveFileId(id);
    setEditorMode('fields');
    notify(t.demoLoadedNotice);
  };

  const handleLoadOverpoweredDemo = (race: PlayableRace, classTag: PlayableClass) => {
    const opSave = createOverpoweredSave({
      race,
      classTag,
      itemNames: combinedLiveOptions,
    }) as Record<string, unknown>;
    const key = `${race.toLowerCase()}-${classTag.toLowerCase()}`;
    const id = `demo-op-${key}-${Date.now()}`;
    const filename = `atl_characterProfile_${race.toLowerCase()}_${classTag.toLowerCase()}`;
    const demo: SaveFile = {
      id,
      name: filename,
      path: `profileCollections/${filename}`,
      data: opSave,
      originalSnapshot: JSON.stringify(opSave, null, 4),
    };
    setFiles((prev) => [
      demo,
      ...prev.filter((f) => !f.id.startsWith(`demo-op-${key}-`)),
    ]);
    setActiveFileId(id);
    setEditorMode('fields');
    notify(t.demoLoadedNotice);
  };

  const updateActiveData = (nextData: Record<string, unknown>) => {
    if (!activeFileId) return;
    setFiles((prev) =>
      prev.map((f) => (f.id === activeFileId ? { ...f, data: nextData } : f))
    );
    setRawText(JSON.stringify(nextData, null, 4));
    setRawError(null);
  };

  const handleRawJsonChange = (text: string) => {
    setRawText(text);
    if (!activeFileId) return;
    try {
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        setRawError(null);
        setFiles((prev) =>
          prev.map((f) =>
            f.id === activeFileId
              ? { ...f, data: parsed as Record<string, unknown> }
              : f
          )
        );
      } else {
        setRawError(t.jsonRootObjectError);
      }
    } catch (err) {
      setRawError(err instanceof Error ? err.message : t.jsonErrorPrefix);
    }
  };

  const handleRevert = () => {
    if (!activeFile) return;
    updateActiveData(JSON.parse(activeFile.originalSnapshot) as Record<string, unknown>);
    notify(t.revertedNotice);
  };

  const handleRemoveFile = (id: string) => {
    setFiles((prev) => {
      const next = prev.filter((f) => f.id !== id);
      if (activeFileId === id) {
        setActiveFileId(next.length > 0 ? next[0].id : '');
      }
      return next;
    });
  };

  const handleCopyJson = async () => {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(activeFile.data, null, 4));
      setCopied(true);
      notify(t.copied);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      notify(t.copyFailed);
    }
  };

  const handleDownload = () => {
    if (!activeFile) {
      notify(t.noFileSelected);
      return;
    }
    if (editorMode === 'json' && rawError) {
      notify(t.fixJsonBeforeDownload);
      return;
    }
    const blob = new Blob([JSON.stringify(activeFile.data, null, 4)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = stripJsonExt
      ? stripJsonExtension(activeFile.name)
      : ensureJsonExtension(activeFile.name);
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notify(fmt(t.downloadedNotice, { name: a.download }));
  };

  const isDirty = activeFile
    ? JSON.stringify(activeFile.data, null, 4) !== activeFile.originalSnapshot
    : false;

  const handleLogoClick = () => {
    if (opPresetsUnlocked) return;
    const now = Date.now();
    const isRapid = now - lastLogoClickRef.current <= 800;
    lastLogoClickRef.current = now;
    const nextStreak = isRapid ? logoStreakRef.current + 1 : 1;
    logoStreakRef.current = nextStreak;

    if (nextStreak === 2) {
      notify('something powerful beckons..');
    } else if (nextStreak === 3) {
      notify('the emblem hums with faint energy..');
    } else if (nextStreak === 4) {
      notify('ancient power stirs closer..');
    } else if (nextStreak === 5) {
      notify('just one more strike..');
    } else if (nextStreak >= 6) {
      setOpPresetsUnlocked(true);
      notify('OP Presets unlocked!');
    }
  };

  return (
    <div
      className="relative min-h-screen w-full px-4 sm:px-6 py-8 sm:py-10 flex flex-col items-center"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setIsDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files?.length) void ingestFiles(e.dataTransfer.files);
      }}
    >
      {/* Hidden native inputs matching ASE.html */}
      <input
        ref={configInputRef}
        id="config-input"
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleConfigUpload}
      />
      <input
        ref={folderInputRef}
        id="folder-input"
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files) void ingestFiles(e.target.files);
          e.target.value = '';
        }}
      />
      <input
        ref={singleFileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files) void ingestFiles(e.target.files);
          e.target.value = '';
        }}
      />

      <PWAInstallButton />
      <BackgroundMusicControl />

      {/* Centered Combined Logo — faithful to ASE.html, transparent on parchment */}
      <header className="w-full max-w-4xl flex flex-col items-center text-center mb-6 pt-6 sm:pt-2">
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label={`ATLYSS ${t.title}`}
          className="inline-flex items-center justify-center bg-transparent border-0 p-0 focus:outline-none active:scale-95 transition-transform duration-150 cursor-pointer"
        >
          <img
            src="/image/atlyss_save_editor_logo.png"
            alt={`ATLYSS ${t.title}`}
            referrerPolicy="no-referrer"
            className="ase-float-logo w-[300px] sm:w-[420px] h-auto object-contain select-none"
          />
        </button>
        <h1 id="title" className="sr-only">
          ATLYSS {t.title}
        </h1>
      </header>

      {/* Main Centered GUI — exact ASE.html vertical order inside a clean faded-glass parchment sheet */}
      <main
        className={`ase-panel ase-enter-fade w-full max-w-4xl rounded-lg p-6 sm:p-8 space-y-6 transition-all duration-200 ${
          isDragging ? 'ring-2 ring-ember-500 scale-[1.005]' : ''
        }`}
      >
        {/* 1. Select Language */}
        <section className="flex flex-col items-center text-center gap-1.5">
          <label
            id="language-label"
            htmlFor="language-selector"
            className="text-sm font-bold text-parchment-900"
          >
            {t.languageLabel}
          </label>
          <SmoothSelect
            id="language-selector"
            ariaLabel={t.languageLabel}
            value={language}
            align="center"
            onChange={(val) => setLanguage(val as LanguageCode)}
            options={LANGUAGE_OPTIONS.map((opt) => ({
              value: opt.code,
              label: opt.name,
            }))}
            className="w-60"
          />
        </section>

        {/* 2. Load Configuration File (JSON) */}
        <section className="flex flex-col items-center text-center gap-2 pt-4 border-t border-parchment-300/70">
          <label
            id="config-label"
            htmlFor="config-preset"
            className="text-sm font-bold text-parchment-900"
          >
            {t.configLabel}
          </label>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <SmoothSelect
              id="config-preset"
              ariaLabel={t.configLabel}
              value={configPreset}
              align="center"
              onChange={(val) => {
                const v = val as ConfigPresetId;
                if (v === 'custom') {
                  configInputRef.current?.click();
                } else {
                  handlePresetChange(v);
                }
              }}
              options={[
                {
                  value: 'combined',
                  label: fmt(t.presetCombined, { count: combinedLiveOptions.length }),
                },
                {
                  value: 'current',
                  label: fmt(t.presetCurrent, { count: CONFIG_PRESETS.current.count }),
                },
                {
                  value: 'legacy',
                  label: fmt(t.presetLegacy, { count: CONFIG_PRESETS.legacy.count }),
                },
                ...(configPreset === 'custom' && customConfigName
                  ? [
                      {
                        value: 'custom',
                        label: fmt(t.customConfigPrefix, { name: customConfigName }),
                      },
                    ]
                  : []),
              ]}
              className="min-w-[230px]"
            />
            <button
              type="button"
              onClick={() => configInputRef.current?.click()}
              className="ase-btn rounded border border-parchment-400 bg-white/85 hover:bg-white px-3 py-1.5 text-xs font-bold text-parchment-900 whitespace-nowrap shrink-0"
            >
              {t.chooseJson}
            </button>
          </div>
        </section>

        {/* 3. Load Folder */}
        <section className="flex flex-col items-center text-center gap-2 pt-4 border-t border-parchment-300/70">
          <label
            id="folder-label"
            htmlFor="folder-input"
            className="text-sm font-bold text-parchment-900"
          >
            {t.folderLabel}
          </label>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => folderInputRef.current?.click()}
              className="ase-btn rounded bg-ember-500 hover:bg-ember-600 px-4 py-2 text-sm font-bold text-white whitespace-nowrap shrink-0"
            >
              {t.folderButton}
            </button>
            <button
              type="button"
              onClick={() => singleFileInputRef.current?.click()}
              className="ase-btn rounded border border-parchment-400 bg-white/85 hover:bg-white px-3.5 py-2 text-sm font-bold text-parchment-900 whitespace-nowrap shrink-0"
            >
              {t.loadSingleFile}
            </button>
            <button
              type="button"
              onClick={handleLoadDemo}
              className="ase-btn rounded border border-parchment-300 bg-parchment-100/80 hover:bg-parchment-200 px-3.5 py-2 text-sm font-bold text-parchment-800 whitespace-nowrap shrink-0"
            >
              {t.loadDemo}
            </button>
            {opPresetsUnlocked && (
              <div className="ase-reveal inline-block">
                <OpPresetDropdown onSelect={handleLoadOverpoweredDemo} />
              </div>
            )}
          </div>
          <p className="text-xs text-parchment-700">{t.dropHint}</p>
          {isReadingFiles && (
            <div className="pt-1">
              <AtlyssLoadingIcon size="sm" />
            </div>
          )}
        </section>

        {/* 4. Selected Files */}
        <section className="file-list flex flex-col items-center text-center gap-2 pt-4 border-t border-parchment-300/70">
          <h3 id="file-list-title" className="text-sm font-bold text-parchment-900">
            {t.fileListTitle}{' '}
            <span className="font-normal text-parchment-600 tabular-nums">
              ({files.length})
            </span>
          </h3>
          {files.length === 0 ? (
            <p className="text-xs text-parchment-600">—</p>
          ) : (
            <ul
              id="file-list"
              className="w-full max-w-lg divide-y divide-parchment-300/60 border border-parchment-300/80 rounded bg-white/75 overflow-hidden"
            >
              {files.map((file) => {
                const selected = file.id === activeFileId;
                const dirty =
                  JSON.stringify(file.data, null, 4) !== file.originalSnapshot;
                const fileRace = normalizeRaceName(file.data._raceTag);
                return (
                  <li
                    key={file.id}
                    className={`ase-reveal group flex items-center justify-between px-3 py-1.5 text-start text-xs transition-colors duration-150 ${
                      selected ? 'bg-parchment-200/80 font-bold' : 'hover:bg-parchment-100/70'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveFileId(file.id)}
                      className="flex-1 min-w-0 flex items-center gap-2 text-parchment-900 text-start"
                    >
                      {fileRace && (
                        <RaceIcon
                          race={fileRace}
                          size="xs"
                          className="group-hover:scale-110"
                        />
                      )}
                      <span className="truncate">{file.name}</span>
                      {fileRace && (
                        <span className="shrink-0 text-[11px] font-medium text-parchment-600">
                          {fileRace}
                        </span>
                      )}
                      {dirty && <span className="text-ember-600">*</span>}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(file.id)}
                      aria-label={`${t.removeLabel} ${file.name}`}
                      className="p-1 text-parchment-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* 5. Edit File Content */}
        <section className="editor flex flex-col items-center gap-4 pt-4 border-t border-parchment-300/70">
          <h3 id="editor-title" className="text-sm font-bold text-parchment-900">
            {t.editorTitle}
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            <SmoothSelect
              id="file-selector"
              ariaLabel={t.editorTitle}
              value={activeFileId}
              align="center"
              placeholder={t.selectFileOption}
              onChange={setActiveFileId}
              options={[
                { value: '', label: t.selectFileOption },
                ...files.map((file) => {
                  const race = normalizeRaceName(file.data._raceTag);
                  return {
                    value: file.id,
                    label: file.name,
                    icon: race ? <RaceIcon race={race} size="xs" /> : undefined,
                  };
                }),
              ]}
              className="min-w-[240px] max-w-full"
            />

            {activeFile && (
              <div className="inline-flex items-center gap-1 p-0.5 rounded border border-parchment-300 bg-parchment-100/80">
                <button
                  type="button"
                  onClick={() => setEditorMode('fields')}
                  className={`px-3 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    editorMode === 'fields'
                      ? 'bg-white text-parchment-900 shadow-sm'
                      : 'text-parchment-700 hover:text-parchment-900'
                  }`}
                >
                  {t.fieldsTab}
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode('json')}
                  className={`px-3 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    editorMode === 'json'
                      ? 'bg-white text-parchment-900 shadow-sm'
                      : 'text-parchment-700 hover:text-parchment-900'
                  }`}
                >
                  {t.rawJsonTab}
                </button>
              </div>
            )}
          </div>

          {activeFile && (() => {
            const activeRace = normalizeRaceName(activeFile.data._raceTag);
            const activeClass =
              typeof activeFile.data._classTag === 'string'
                ? activeFile.data._classTag.trim()
                : '';
            const activeNick =
              typeof activeFile.data._nickName === 'string'
                ? activeFile.data._nickName.trim()
                : '';
            const statsObj =
              activeFile.data._statsProfile &&
              typeof activeFile.data._statsProfile === 'object'
                ? (activeFile.data._statsProfile as Record<string, unknown>)
                : null;
            const activeLevel = statsObj && typeof statsObj._currentLevel === 'number'
              ? statsObj._currentLevel
              : null;

            if (!activeRace && !activeClass && !activeNick) return null;

            return (
              <div
                key={`${activeFile.id}-${activeRace ?? 'none'}`}
                className="ase-reveal w-full flex items-center justify-between gap-3 rounded border border-parchment-300/80 bg-parchment-100/75 px-3.5 py-2 text-start"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {activeRace && <RaceIcon race={activeRace} size="md" />}
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-parchment-900 truncate">
                      {activeNick || activeFile.name}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-parchment-700">
                      {activeRace && <span>{activeRace}</span>}
                      {activeRace && activeClass && <span>·</span>}
                      {activeClass && <span>{activeClass}</span>}
                      {activeLevel !== null && <span>· Lv. {activeLevel}</span>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {activeFile && (
            <div
              key={activeFile.id}
              id="editor-content"
              className="ase-reveal w-full text-start border border-parchment-300/80 rounded bg-white/70 p-4 sm:p-5 max-h-[540px] overflow-y-auto"
            >
              {editorMode === 'fields' ? (
                <RecursiveEditor
                  data={activeFile.data}
                  config={effectiveConfig}
                  t={t}
                  onChange={updateActiveData}
                />
              ) : (
                <div className="space-y-2">
                  {rawError && (
                    <p className="text-xs font-bold text-red-700">
                      {t.jsonErrorPrefix} {rawError}
                    </p>
                  )}
                  <textarea
                    dir="ltr"
                    value={rawText}
                    onChange={(e) => handleRawJsonChange(e.target.value)}
                    spellCheck={false}
                    className="w-full min-h-[380px] rounded border border-parchment-300 bg-white/95 p-3 font-mono text-xs leading-relaxed text-parchment-900 focus:outline-none focus:border-ember-500"
                  />
                </div>
              )}
            </div>
          )}

          {/* 6. Download Modified File */}
          <div className="flex flex-col items-center gap-3 pt-2">
            <label className="inline-flex items-center gap-2 text-xs text-parchment-800 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={stripJsonExt}
                onChange={(e) => setStripJsonExt(e.target.checked)}
                className="rounded border-parchment-400 text-ember-500 focus:ring-ember-500"
              />
              <span>{t.stripJsonLabel}</span>
            </label>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {activeFile && isDirty && (
                <button
                  type="button"
                  onClick={handleRevert}
                  className="ase-btn inline-flex items-center gap-1.5 rounded border border-parchment-400 bg-white/85 hover:bg-white px-3.5 py-2 text-xs font-bold text-parchment-900 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.resetButton}</span>
                </button>
              )}
              {activeFile && (
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="ase-btn inline-flex items-center gap-1.5 rounded border border-parchment-400 bg-white/85 hover:bg-white px-3.5 py-2 text-xs font-bold text-parchment-900 whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-green-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? t.copied : t.copyJson}</span>
                </button>
              )}
              <button
                id="save-button"
                type="button"
                onClick={handleDownload}
                className="ase-btn inline-flex items-center gap-2 rounded bg-ember-500 hover:bg-ember-600 px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>{t.saveButton}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Quiet collapsible extras: Item Catalog & Guide */}
        <section className="pt-4 border-t border-parchment-300/70 space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold">
            <button
              type="button"
              onClick={() => setShowItems((v) => !v)}
              className="inline-flex items-center gap-1 text-parchment-800 hover:text-ember-600 transition-colors"
            >
              <ChevronRight
                className={`w-4 h-4 transition-transform duration-200 ${
                  showItems ? 'rotate-90' : 'rtl:rotate-180'
                }`}
              />
              <span>{t.itemListToggle}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowGuide((v) => !v)}
              className="inline-flex items-center gap-1 text-parchment-800 hover:text-ember-600 transition-colors"
            >
              <ChevronRight
                className={`w-4 h-4 transition-transform duration-200 ${
                  showGuide ? 'rotate-90' : 'rtl:rotate-180'
                }`}
              />
              <span>{t.guideToggle}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowPatchNotes((v) => !v)}
              className="inline-flex items-center gap-1 text-parchment-800 hover:text-ember-600 transition-colors"
            >
              <ChevronRight
                className={`w-4 h-4 transition-transform duration-200 ${
                  showPatchNotes ? 'rotate-90' : 'rtl:rotate-180'
                }`}
              />
              <span>{PATCH_NOTES_LABELS[language].toggle}</span>
            </button>
          </div>

          {showItems && (
            <div className="ase-reveal pt-4 border-t border-parchment-300/50">
              <ItemBrowser
                language={language}
                t={t}
                onNotify={notify}
                liveData={liveItemsData}
                liveLoading={liveItemsLoading}
                onRefreshLive={() => void fetchLiveItems(true)}
              />
            </div>
          )}

          {showGuide && (
            <div className="ase-reveal pt-4 border-t border-parchment-300/50">
              <GuideView language={language} t={t} onNotify={notify} />
            </div>
          )}

          {showPatchNotes && (
            <div className="ase-reveal pt-4 border-t border-parchment-300/50">
              <PatchNotesView
                language={language}
                initialNotes={patchNotes}
                onNotesLoaded={setPatchNotes}
              />
            </div>
          )}
        </section>
      </main>

      <footer className="w-full max-w-4xl mt-6 text-center text-xs text-parchment-900/80">
        Originally created by <span className="font-bold">JingShing</span> · Updated by{' '}
        <span className="font-bold">CyndyrAeternum/DragosDomini</span> · © 2026 · Save Editor v3.0 · ATLYSS {latestGameVersion}
      </footer>

      <OfflineIndicator />

      {/* Notice toast */}
      {notice && (
        <div
          role="status"
          className="ase-toast-in fixed bottom-5 end-5 z-50 rounded bg-parchment-900 text-parchment-50 px-4 py-2 text-xs font-bold shadow-lg"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
