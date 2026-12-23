import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  PLAYABLE_CLASSES,
  PLAYABLE_RACES,
  type PlayableClass,
  type PlayableRace,
} from '../data/atlyssItems';
import { useSmoothWheelScroll } from '../lib/smoothScroll';
import { RaceIcon } from './RaceIcon';

interface OpPresetDropdownProps {
  onSelect: (race: PlayableRace, classTag: PlayableClass) => void;
}

export function OpPresetDropdown({ onSelect }: OpPresetDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useSmoothWheelScroll(menuRef, open);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block text-start">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="OP Presets (Lv. 40)"
        onClick={() => setOpen((prev) => !prev)}
        className="ase-btn inline-flex items-center gap-2 rounded border border-ember-500/50 bg-parchment-100/90 hover:bg-parchment-200 px-3 py-2 text-sm font-bold text-parchment-900 focus:outline-none focus:border-ember-500 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span>OP Presets (Lv. 40)</span>
        <ChevronDown
          className={`w-4 h-4 text-parchment-700 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1.5 z-40">
          <div
            ref={menuRef}
            role="menu"
            className="ase-pop-menu scroll-smooth w-64 max-h-80 overflow-y-auto rounded-md border border-parchment-400 bg-[#fdf8ed] shadow-xl py-1.5 divide-y divide-parchment-300/60"
          >
            {PLAYABLE_RACES.map((race) => (
              <div key={race} className="py-1 first:pt-0.5 last:pb-0.5">
                <div className="flex items-center gap-2 px-3 py-1 text-xs font-bold uppercase tracking-wide text-parchment-700 bg-parchment-200/55">
                  <RaceIcon race={race} size="sm" />
                  <span>{race}</span>
                </div>
                <div className="py-0.5">
                  {PLAYABLE_CLASSES.map((classTag) => (
                    <button
                      key={`${race}|${classTag}`}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onSelect(race, classTag);
                        setOpen(false);
                      }}
                      className="group w-full flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-parchment-900 hover:bg-ember-500/15 hover:text-ember-800 text-start transition-all duration-150 hover:ps-3.5"
                    >
                      <RaceIcon
                        race={race}
                        size="xs"
                        className="group-hover:scale-110"
                      />
                      <span>
                        OP {race} {classTag} (Lv. 40)
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
