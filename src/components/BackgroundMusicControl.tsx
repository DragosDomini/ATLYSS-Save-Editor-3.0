import React, { useEffect, useRef, useState } from 'react';
import { Volume1, Volume2, VolumeX } from 'lucide-react';
import characterSelectOgg from '../assets/audio/Character_Select.ogg';
import characterSelectMp3 from '../assets/audio/Character_Select.mp3';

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
  const [awaitingGesture, setAwaitingGesture] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const controlsRef = useRef<HTMLDivElement | null>(null);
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

    const removeGestureListeners = () => {
      window.removeEventListener('click', handleFirstGesture, true);
      window.removeEventListener('touchend', handleFirstGesture, true);
      window.removeEventListener('pointerup', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
    };

    const tryPlay = () => {
      if (mutedRef.current || volumeRef.current === 0) {
        setAwaitingGesture(false);
        return;
      }
      if (audio.readyState === 0 && audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        audio.load();
      }
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            unlocked = true;
            setAwaitingGesture(false);
            removeGestureListeners();
          })
          .catch(() => {
            // Browser autoplay policy waiting for first valid user activation
            setAwaitingGesture(true);
          });
      }
    };

    const handleFirstGesture = (event: Event) => {
      if (unlocked) {
        removeGestureListeners();
        return;
      }
      if (
        event.target instanceof Node &&
        controlsRef.current?.contains(event.target)
      ) {
        return;
      }
      tryPlay();
    };

    const handlePlay = () => {
      unlocked = true;
      setAwaitingGesture(false);
      removeGestureListeners();
    };

    audio.addEventListener('play', handlePlay);
    window.addEventListener('click', handleFirstGesture, true);
    window.addEventListener('touchend', handleFirstGesture, true);
    window.addEventListener('pointerup', handleFirstGesture, true);
    window.addEventListener('keydown', handleFirstGesture, true);
    tryPlay();

    return () => {
      audio.removeEventListener('play', handlePlay);
      removeGestureListeners();
      audio.pause();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted || volume === 0;
    if (muted || volume === 0) {
      setAwaitingGesture(false);
    } else if (audio.paused) {
      void audio.play().catch(() => {
        setAwaitingGesture(true);
      });
    }
  }, [volume, muted]);

  const effectiveMuted = muted || volume === 0;

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (effectiveMuted) {
      const nextVolume = volume === 0 ? 0.35 : volume;
      if (volume === 0) {
        setVolume(nextVolume);
      }
      setMuted(false);
      if (audio) {
        audio.muted = false;
        audio.volume = nextVolume;
        void audio.play().catch(() => {
          // ignore play rejection
        });
      }
    } else if (audio && audio.paused) {
      // Autoplay was blocked until now; single click starts playback cleanly
      audio.muted = false;
      audio.volume = volume;
      void audio.play().catch(() => {
        // ignore play rejection
      });
    } else {
      setMuted(true);
    }
  };

  const VolumeIcon = effectiveMuted ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const buttonTitle = effectiveMuted
    ? 'Unmute music'
    : awaitingGesture
      ? 'Click anywhere to start music'
      : 'Mute music';

  return (
    <div
      ref={controlsRef}
      className="ase-enter-fade absolute top-3.5 end-3.5 z-40 ase-panel rounded-md px-2.5 py-1.5 flex items-center gap-2"
      aria-label="Background music controls"
    >
      <audio ref={audioRef} loop preload="auto" className="hidden">
        <source src={characterSelectOgg} type="audio/ogg" />
        <source src={characterSelectMp3} type="audio/mpeg" />
      </audio>

      <button
        type="button"
        onClick={handleToggleMute}
        aria-label={buttonTitle}
        aria-pressed={effectiveMuted}
        title={buttonTitle}
        className="ase-btn relative inline-flex items-center justify-center w-7 h-7 rounded border border-parchment-400/70 bg-white/85 hover:bg-white text-parchment-900 cursor-pointer"
      >
        <VolumeIcon className="w-4 h-4" />
        {!effectiveMuted && awaitingGesture && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-ember-500 animate-pulse"
          />
        )}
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
          if (next > 0) {
            if (muted) setMuted(false);
            const audio = audioRef.current;
            if (audio && audio.paused) {
              audio.muted = false;
              audio.volume = next;
              void audio.play().catch(() => {
                // ignore play rejection
              });
            }
          }
        }}
        aria-label="Music volume"
        title={`Music volume: ${Math.round((effectiveMuted ? 0 : volume) * 100)}%`}
        className="ase-volume-slider w-20 sm:w-24 cursor-pointer"
      />
    </div>
  );
}
