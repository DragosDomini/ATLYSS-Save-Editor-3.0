import React, { useEffect, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import {
  ATLYSS_PATCH_NOTES,
  PATCH_NOTES_LABELS,
  type PatchNoteEntry,
} from '../data/patchNotes';
import type { LanguageCode } from '../data/translations';
import { AtlyssLoadingIcon } from './AtlyssLoadingIcon';

interface PatchNotesViewProps {
  language: LanguageCode;
  initialNotes?: PatchNoteEntry[];
  onNotesLoaded?: (notes: PatchNoteEntry[]) => void;
}

export function PatchNotesView({
  language,
  initialNotes,
  onNotesLoaded,
}: PatchNotesViewProps) {
  const [notes, setNotes] = useState<PatchNoteEntry[]>(
    initialNotes && initialNotes.length > 0 ? initialNotes : ATLYSS_PATCH_NOTES
  );
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const labels = PATCH_NOTES_LABELS[language];

  useEffect(() => {
    if (initialNotes && initialNotes.length > 0) {
      setNotes(initialNotes);
    }
  }, [initialNotes]);

  const loadLiveNotes = async (signal?: AbortSignal) => {
    setLoading(true);
    try {
      const res = await fetch('/api/patch-notes', { signal });
      if (!res.ok) return;
      const data = (await res.json()) as { notes?: PatchNoteEntry[] };
      if (Array.isArray(data.notes) && data.notes.length > 0) {
        setNotes(data.notes);
        setSelectedIdx(0);
        onNotesLoaded?.(data.notes);
      }
    } catch {
      // keep bundled patch notes fallback
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    void loadLiveNotes(controller.signal);
    return () => controller.abort();
  }, []);

  const entry = notes[selectedIdx] ?? notes[0];

  return (
    <div className="space-y-4 text-start">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-parchment-300/70 pb-3">
        <div>
          <h2 className="text-lg font-bold text-parchment-900">{labels.title}</h2>
          <p className="text-xs text-parchment-700 mt-1">{labels.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 text-xs font-bold text-parchment-800">
            <span>{labels.versionLabel}</span>
            <select
              value={String(selectedIdx)}
              onChange={(e) => setSelectedIdx(Number(e.target.value) || 0)}
              className="max-w-[260px] rounded border border-parchment-300 bg-white/95 px-2.5 py-1.5 text-sm font-normal text-parchment-900 focus:outline-none focus:border-ember-500"
            >
              {notes.map((note, idx) => (
                <option key={`${note.version}-${note.date}-${idx}`} value={String(idx)}>
                  {note.version} ({note.date})
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => void loadLiveNotes()}
            disabled={loading}
            aria-label={labels.toggle}
            className="inline-flex items-center justify-center p-2 rounded border border-parchment-300 bg-white/85 hover:bg-white text-parchment-800 transition-colors disabled:opacity-50"
          >
            {loading ? (
              <AtlyssLoadingIcon size="xs" />
            ) : (
              <RefreshCw className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {entry && (
        <article className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-bold text-parchment-900">
              <span className="font-mono text-ember-600">{entry.version}</span>
              {entry.title !== entry.version && (
                <>
                  {' — '}
                  {entry.title}
                </>
              )}
            </h3>
            <span className="text-xs text-parchment-600">{entry.date}</span>
          </div>

          <p className="text-xs font-bold uppercase tracking-wide text-parchment-700 pt-1">
            {labels.highlightsLabel}
          </p>
          <ul className="space-y-1.5 text-sm text-parchment-800 leading-relaxed list-disc list-outside ps-5">
            {entry.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          {entry.url && (
            <div className="pt-2">
              <a
                href={entry.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-ember-600 hover:underline"
              >
                <span>Steam</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </article>
      )}
    </div>
  );
}
