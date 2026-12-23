import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Crown,
  Droplet,
  Fish,
  FlaskConical,
  Gem,
  Package,
  Scroll,
  Shield,
  Shirt,
  Sparkles,
  Sword,
} from 'lucide-react';
import type { ItemCategoryKey } from '../data/atlyssItems';
import {
  getBackendIconUrl,
  getDirectWikiIconUrl,
  isStaticHostMode,
} from '../lib/liveDataApi';

interface ItemIconProps {
  name: string;
  category?: ItemCategoryKey;
  size?: 'sm' | 'md';
}

function getFallbackIcon(category?: ItemCategoryKey, className = 'w-3.5 h-3.5') {
  switch (category) {
    case 'weapon':
      return <Sword className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'helm':
      return <Crown className={className} />;
    case 'chest':
    case 'leggings':
    case 'cape':
    case 'armor':
      return <Shirt className={className} />;
    case 'ring':
      return <Gem className={className} />;
    case 'consumable':
    case 'statusConsumable':
      return <FlaskConical className={className} />;
    case 'dye':
      return <Droplet className={className} />;
    case 'skillScroll':
      return <Scroll className={className} />;
    case 'classTome':
      return <BookOpen className={className} />;
    case 'fishingRod':
      return <Fish className={className} />;
    case 'material':
      return <Sparkles className={className} />;
    default:
      return <Package className={className} />;
  }
}

export function ItemIcon({ name, category, size = 'md' }: ItemIconProps) {
  const [sourceStage, setSourceStage] = useState<'backend' | 'direct' | 'failed'>(() =>
    isStaticHostMode() ? 'direct' : 'backend'
  );

  useEffect(() => {
    setSourceStage(isStaticHostMode() ? 'direct' : 'backend');
  }, [name]);

  const trimmed = name.trim();
  const boxClass = size === 'sm' ? 'w-6 h-6' : 'w-7 h-7';
  const fallbackClass = size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5';

  const imgSrc =
    sourceStage === 'backend'
      ? getBackendIconUrl(trimmed)
      : sourceStage === 'direct'
        ? getDirectWikiIconUrl(trimmed)
        : '';

  return (
    <span
      className={`${boxClass} inline-flex items-center justify-center rounded border border-parchment-300/70 bg-parchment-100/70 text-parchment-500 shrink-0 overflow-hidden`}
      aria-hidden="true"
    >
      {!trimmed || sourceStage === 'failed' ? (
        getFallbackIcon(category, fallbackClass)
      ) : (
        <img
          src={imgSrc}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() =>
            setSourceStage((prev) => (prev === 'backend' ? 'direct' : 'failed'))
          }
          className="w-full h-full object-contain p-0.5"
        />
      )}
    </span>
  );
}
