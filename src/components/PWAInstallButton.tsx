import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="ase-enter-fade ase-btn absolute top-3.5 start-3.5 z-40 inline-flex items-center gap-1.5 rounded-md border border-ember-500/50 bg-[#fdf7ef]/90 hover:bg-white px-3 py-1.5 text-xs font-bold text-parchment-900 shadow-sm cursor-pointer"
      >
        <Download className="w-3.5 h-3.5 text-ember-600" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="ase-enter-fade ase-btn absolute top-3.5 start-3.5 z-40 inline-flex items-center gap-1.5 rounded-md border border-parchment-400 bg-[#fdf7ef]/90 hover:bg-white px-3 py-1.5 text-xs font-bold text-parchment-900 shadow-sm cursor-pointer"
        >
          <Share className="w-3.5 h-3.5 text-ember-600" />
          <span>Install App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
            <div className="ase-pop-menu w-full max-w-sm rounded-lg border border-parchment-400 bg-[#fdf7ef] p-5 text-start shadow-xl">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-parchment-900">
                  Install ATLYSS Save Editor
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="p-1 text-parchment-600 hover:text-parchment-900"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-2.5 text-sm text-parchment-800 leading-relaxed">
                1. Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
                <br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="ase-btn mt-4 w-full rounded bg-ember-500 hover:bg-ember-600 py-2 text-xs font-bold text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
