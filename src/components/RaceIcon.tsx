import React from 'react';
import type { PlayableRace } from '../data/atlyssItems';
import { assetUrl } from '../lib/assetUrl';

export function normalizeRaceName(raw: unknown): PlayableRace | null {
  if (typeof raw !== 'string') return null;
  const s = raw.trim().toLowerCase();
  if (s === 'poon') return 'Poon';
  if (s === 'kubold' || s === 'kobold') return 'Kubold';
  if (s === 'imp') return 'Imp';
  if (s === 'chang') return 'Chang';
  if (s === 'byrdle') return 'Byrdle';
  return null;
}

const RACE_ICON_PATHS: Record<PlayableRace, string> = {
  Poon: assetUrl('image/races/poon.png'),
  Kubold: assetUrl('image/races/kubold.png'),
  Imp: assetUrl('image/races/imp.png'),
  Chang: assetUrl('image/races/chang.png'),
  Byrdle: assetUrl('image/races/byrdle.png'),
};

const SIZE_CLASSES: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'w-4 h-4 rounded-[3px]',
  sm: 'w-5 h-5 rounded',
  md: 'w-7 h-7 rounded',
  lg: 'w-10 h-10 rounded-md',
};

interface RaceIconProps {
  race: unknown;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export function RaceIcon({ race, size = 'sm', className = '' }: RaceIconProps) {
  const normalized = normalizeRaceName(race);
  if (!normalized) return null;

  return (
    <img
      src={RACE_ICON_PATHS[normalized]}
      alt={normalized}
      title={normalized}
      loading="lazy"
      className={`${SIZE_CLASSES[size]} inline-block shrink-0 object-cover border border-parchment-400/80 bg-[#f6ebd3] transition-transform duration-150 ${className}`}
    />
  );
}
