import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  BUILTIN_FIELD_CONFIG,
  CONFIG_PRESETS,
  DEMO_ATLYSS_SAVE,
  type ConfigPresetId,
  type EditorConfig,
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
import { PATCH_NOTES_LABELS } from './data/patchNotes';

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

  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const singleFileInputRef = useRef<HTMLInputElement | null>(null);
  const configInputRef = useRef<HTMLInputElement | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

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

      const parsedFiles: SaveFile[] = [];
      let skipped = 0;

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
    },
    [notify, t.loadedFilesNotice, t.loadedFilesSkippedNotice, t.noValidFilesNotice]
  );

  const handleLoadDemo = () => {
    const clone = JSON.parse(JSON.stringify(DEMO_ATLYSS_SAVE)) as Record<
      string,
      unknown
    >;
    const id = `demo-${Date.now()}`;
    const demo: SaveFile = {
      id,
      name: 'atl_characterProfile_0',
      path: 'profileCollections/atl_characterProfile_0',
      data: clone,
      originalSnapshot: JSON.stringify(clone, null, 4),
    };
    setFiles((prev) => [demo, ...prev.filter((f) => !f.id.startsWith('demo-'))]);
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

  return (
    <div
      className="min-h-screen w-full px-4 sm:px-6 py-8 sm:py-10 flex flex-col items-center"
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

      {/* Centered Combined Logo — faithful to ASE.html, transparent on parchment */}
      <header className="w-full max-w-4xl flex flex-col items-center text-center mb-6">
        <img
          src="/image/atlyss_save_editor_logo.png"
          alt={`ATLYSS ${t.title}`}
          referrerPolicy="no-referrer"
          className="w-[300px] sm:w-[420px] h-auto object-contain select-none"
        />
        <h1 id="title" className="sr-only">
          ATLYSS {t.title}
        </h1>
      </header>

      {/* Main Centered GUI — exact ASE.html vertical order inside a clean faded-glass parchment sheet */}
      <main
        className={`ase-panel w-full max-w-4xl rounded-lg p-6 sm:p-8 space-y-6 transition-colors ${
          isDragging ? 'ring-2 ring-ember-500' : ''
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
          <select
            id="language-selector"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            className="w-60 rounded border border-parchment-400 bg-white/95 px-3 py-1.5 text-sm text-parchment-900 focus:outline-none focus:border-ember-500"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.name}
              </option>
            ))}
          </select>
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
            <select
              id="config-preset"
              value={configPreset}
              onChange={(e) => {
                const v = e.target.value as ConfigPresetId;
                if (v === 'custom') {
                  configInputRef.current?.click();
                } else {
                  handlePresetChange(v);
                }
              }}
              className="rounded border border-parchment-400 bg-white/95 px-3 py-1.5 text-sm text-parchment-900 focus:outline-none focus:border-ember-500"
            >
              <option value="combined">
                {fmt(t.presetCombined, { count: CONFIG_PRESETS.combined.count })}
              </option>
              <option value="current">
                {fmt(t.presetCurrent, { count: CONFIG_PRESETS.current.count })}
              </option>
              <option value="legacy">
                {fmt(t.presetLegacy, { count: CONFIG_PRESETS.legacy.count })}
              </option>
              {configPreset === 'custom' && customConfigName && (
                <option value="custom">
                  {fmt(t.customConfigPrefix, { name: customConfigName })}
                </option>
              )}
            </select>
            <button
              type="button"
              onClick={() => configInputRef.current?.click()}
              className="rounded border border-parchment-400 bg-white/85 hover:bg-white px-3 py-1.5 text-xs font-bold text-parchment-900 transition-colors whitespace-nowrap shrink-0"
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
              className="rounded bg-ember-500 hover:bg-ember-600 px-4 py-2 text-sm font-bold text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.folderButton}
            </button>
            <button
              type="button"
              onClick={() => singleFileInputRef.current?.click()}
              className="rounded border border-parchment-400 bg-white/85 hover:bg-white px-3.5 py-2 text-sm font-bold text-parchment-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.loadSingleFile}
            </button>
            <button
              type="button"
              onClick={handleLoadDemo}
              className="rounded border border-parchment-300 bg-parchment-100/80 hover:bg-parchment-200 px-3.5 py-2 text-sm font-bold text-parchment-800 transition-colors whitespace-nowrap shrink-0"
            >
              {t.loadDemo}
            </button>
          </div>
          <p className="text-xs text-parchment-700">{t.dropHint}</p>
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
                return (
                  <li
                    key={file.id}
                    className={`flex items-center justify-between px-3 py-1.5 text-start text-xs ${
                      selected ? 'bg-parchment-200/80 font-bold' : 'hover:bg-parchment-100/70'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveFileId(file.id)}
                      className="flex-1 min-w-0 truncate text-parchment-900 text-start"
                    >
                      {file.name}
                      {dirty && <span className="ms-1.5 text-ember-600">*</span>}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(file.id)}
                      aria-label={`${t.removeLabel} ${file.name}`}
                      className="p-1 text-parchment-500 hover:text-red-700"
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
            <select
              id="file-selector"
              value={activeFileId}
              onChange={(e) => setActiveFileId(e.target.value)}
              className="min-w-[240px] max-w-full rounded border border-parchment-400 bg-white/95 px-3 py-1.5 text-sm text-parchment-900 focus:outline-none focus:border-ember-500"
            >
              <option value="">{t.selectFileOption}</option>
              {files.map((file) => (
                <option key={file.id} value={file.id}>
                  {file.name}
                </option>
              ))}
            </select>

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

          {activeFile && (
            <div
              id="editor-content"
              className="w-full text-start border border-parchment-300/80 rounded bg-white/70 p-4 sm:p-5 max-h-[540px] overflow-y-auto"
            >
              {editorMode === 'fields' ? (
                <RecursiveEditor
                  data={activeFile.data}
                  config={config}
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
                  className="inline-flex items-center gap-1.5 rounded border border-parchment-400 bg-white/85 hover:bg-white px-3.5 py-2 text-xs font-bold text-parchment-900 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.resetButton}</span>
                </button>
              )}
              {activeFile && (
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex items-center gap-1.5 rounded border border-parchment-400 bg-white/85 hover:bg-white px-3.5 py-2 text-xs font-bold text-parchment-900 transition-colors whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-2 rounded bg-ember-500 hover:bg-ember-600 px-5 py-2.5 text-sm font-bold text-white transition-colors whitespace-nowrap shrink-0"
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
              {showItems ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              )}
              <span>{t.itemListToggle}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowGuide((v) => !v)}
              className="inline-flex items-center gap-1 text-parchment-800 hover:text-ember-600 transition-colors"
            >
              {showGuide ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              )}
              <span>{t.guideToggle}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowPatchNotes((v) => !v)}
              className="inline-flex items-center gap-1 text-parchment-800 hover:text-ember-600 transition-colors"
            >
              {showPatchNotes ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              )}
              <span>{PATCH_NOTES_LABELS[language].toggle}</span>
            </button>
          </div>

          {showItems && (
            <div className="pt-4 border-t border-parchment-300/50">
              <ItemBrowser language={language} t={t} onNotify={notify} />
            </div>
          )}

          {showGuide && (
            <div className="pt-4 border-t border-parchment-300/50">
              <GuideView language={language} t={t} onNotify={notify} />
            </div>
          )}

          {showPatchNotes && (
            <div className="pt-4 border-t border-parchment-300/50">
              <PatchNotesView language={language} />
            </div>
          )}
        </section>
      </main>

      <footer className="w-full max-w-4xl mt-6 text-center text-xs text-parchment-900/80">
        Originally created by <span className="font-bold">JingShing</span> · Updated by{' '}
        <span className="font-bold">CyndyrAeternum/DragosDomini</span> · © 2026 · Save Editor v3.0 · ATLYSS 12026.a3
      </footer>

      {/* Notice toast */}
      {notice && (
        <div
          role="status"
          className="fixed bottom-5 end-5 z-50 rounded bg-parchment-900 text-parchment-50 px-4 py-2 text-xs font-bold shadow-lg"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
