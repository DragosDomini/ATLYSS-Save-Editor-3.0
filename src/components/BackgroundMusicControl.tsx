import React, { useEffect, useRef, useState } from 'react';
import { Volume1, Volume2, VolumeX } from 'lucide-react';
import characterSelectAudio from '../assets/audio/Character_Select.ogg.ogx';

const STORAGE_VOLUME_KEY = 'atlyss_bgm_volume';
const STORAGE_MUTED_KEY = 'atlyss_bgm_muted';

function getInitialVolume(): number {
  try {
    const raw = localStorage.getItem(STORAGE_VOLUME_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return 0.35;
}

function getInitialMuted(): boolean {
  try {
    return localStorage.getItem(STORAGE_MUTED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function BackgroundMusicControl() {
  const [volume, setVolume] = useState<number>(getInitialVolume);
  const [muted, setMuted] = useState<boolean>(getInitialMuted);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mutedRef = useRef(muted);
  const volumeRef = useRef(volume);

  useEffect(() => {
    mutedRef.current = muted;
    try {
      localStorage.setItem(STORAGE_MUTED_KEY, String(muted));
    } catch {
      // ignore storage errors
    }
  }, [muted]);

  useEffect(() => {
    volumeRef.current = volume;
    try {
      localStorage.setItem(STORAGE_VOLUME_KEY, String(volume));
    } catch {
      // ignore storage errors
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volumeRef.current;
    audio.muted = mutedRef.current || volumeRef.current === 0;

    let unlocked = false;

    const tryPlay = () => {
      if (mutedRef.current || volumeRef.current === 0) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            unlocked = true;
            removeGestureListeners();
          })
          .catch(() => {
            // Browser autoplay policy waiting for first user interaction
          });
      }
    };

    const handleFirstGesture = () => {
      if (unlocked) {
        removeGestureListeners();
        return;
      }
      tryPlay();
    };

    const removeGestureListeners = () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    tryPlay();
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      removeGestureListeners();
      audio.pause();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted || volume === 0;
    if (!muted && volume > 0 && audio.paused) {
      void audio.play().catch(() => {
        // will start on user interaction
      });
    }
  }, [volume, muted]);

  const effectiveMuted = muted || volume === 0;

  const handleToggleMute = () => {
    if (effectiveMuted) {
      if (volume === 0) {
        setVolume(0.35);
      }
      setMuted(false);
      const audio = audioRef.current;
      if (audio) {
        audio.muted = false;
        audio.volume = volume === 0 ? 0.35 : volume;
        void audio.play().catch(() => {
          // ignore play rejection
        });
      }
    } else {
      setMuted(true);
    }
  };

  const VolumeIcon = effectiveMuted ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div
      className="ase-enter-fade absolute top-3.5 end-3.5 z-40 ase-panel rounded-md px-2.5 py-1.5 flex items-center gap-2"
      aria-label="Background music controls"
    >
      <audio ref={audioRef} loop preload="auto" className="hidden">
        <source src={characterSelectAudio} type="audio/ogg" />
      </audio>

      <button
        type="button"
        onClick={handleToggleMute}
        aria-label={effectiveMuted ? 'Unmute music' : 'Mute music'}
        aria-pressed={effectiveMuted}
        title={effectiveMuted ? 'Unmute music' : 'Mute music'}
        className="ase-btn inline-flex items-center justify-center w-7 h-7 rounded border border-parchment-400/70 bg-white/85 hover:bg-white text-parchment-900 cursor-pointer"
      >
        <VolumeIcon className="w-4 h-4" />
      </button>

      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={effectiveMuted ? 0 : volume}
        onChange={(e) => {
          const next = Number(e.target.value);
          setVolume(next);
          if (next > 0 && muted) {
            setMuted(false);
          }
        }}
        aria-label="Music volume"
        title={`Music volume: ${Math.round((effectiveMuted ? 0 : volume) * 100)}%`}
        className="ase-volume-slider w-20 sm:w-24 cursor-pointer"
      />
    </div>
  );
}
