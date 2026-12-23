import React, { useState } from 'react';
import { Check, Copy, Image as ImageIcon } from 'lucide-react';
import { GUIDE_TRANSLATIONS } from '../data/guideTranslations';
import type { LanguageCode, TranslationSet } from '../data/translations';
import { assetUrl } from '../lib/assetUrl';

interface GuideViewProps {
  language: LanguageCode;
  t: TranslationSet;
  onNotify: (msg: string) => void;
}

const STEAM_PATH = 'Steam\\steamapps\\common\\ATLYSS\\ATLYSS_Data\\profileCollections';

export function GuideView({ language, t, onNotify }: GuideViewProps) {
  const [copiedPath, setCopiedPath] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const g = GUIDE_TRANSLATIONS[language];

  const handleCopyPath = async () => {
    try {
      await navigator.clipboard.writeText(STEAM_PATH);
      setCopiedPath(true);
      onNotify(t.pathCopiedNotice);
      setTimeout(() => setCopiedPath(false), 1800);
    } catch {
      onNotify(t.copyFailed);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-start">
      <div className="lg:col-span-7 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-parchment-900">{g.title}</h2>
          <p className="text-xs text-parchment-700 mt-1">{g.subtitle}</p>
        </div>

        <ol className="space-y-3.5 text-sm text-parchment-800 leading-relaxed list-decimal list-outside ps-5">
          {g.steps.map((step, idx) => (
            <li key={idx}>
              <span className="font-bold text-parchment-900">{step.title}.</span>{' '}
              <span>{step.body}</span>
            </li>
          ))}
        </ol>

        <div className="pt-4 border-t border-parchment-300/70 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-parchment-700">
            {g.controlsTitle}
          </h3>
          <dl className="space-y-2 text-xs text-parchment-800 leading-relaxed">
            {g.controls.map((ctrl, idx) => (
              <div key={idx}>
                <dt className="inline font-bold text-parchment-900">{ctrl.name}: </dt>
                <dd className="inline">{ctrl.desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="pt-4 border-t border-parchment-300/70 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wide text-parchment-700">
            {g.tipsTitle}
          </h3>
          <ul className="space-y-1.5 text-xs text-parchment-800 leading-relaxed list-disc list-outside ps-5">
            {g.tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-parchment-300/70 space-y-2">
          <p className="text-xs font-bold text-parchment-700">{t.steamPathLabel}</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <code
              dir="ltr"
              className="flex-1 font-mono text-xs text-parchment-900 bg-parchment-100/90 border border-parchment-300 px-3 py-2 rounded break-all"
            >
              {STEAM_PATH}
            </code>
            <button
              type="button"
              onClick={handleCopyPath}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-parchment-800 bg-white/85 hover:bg-white border border-parchment-300 rounded transition-colors whitespace-nowrap shrink-0"
            >
              {copiedPath ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedPath ? t.copied : t.copyPathButton}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-2 lg:sticky lg:top-6">
        <p className="text-xs font-bold text-parchment-700">{t.dropdownRefLabel}</p>
        {imgFailed ? (
          <div className="rounded border border-parchment-300 bg-parchment-100/80 p-8 flex flex-col items-center justify-center text-center text-parchment-600">
            <ImageIcon className="w-6 h-6 mb-2 opacity-60" />
            <p className="text-xs">{t.dropdownRefUnavailable}</p>
          </div>
        ) : (
          <figure className="rounded border border-parchment-300/80 bg-white/85 p-3">
            <img
              src={assetUrl('image/item_config.png')}
              alt={t.dropdownRefLabel}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full max-h-[400px] object-contain rounded"
            />
            <figcaption className="text-xs text-parchment-600 mt-2">
              {t.dropdownRefCaption}
            </figcaption>
          </figure>
        )}
      </div>
    </div>
  );
}
