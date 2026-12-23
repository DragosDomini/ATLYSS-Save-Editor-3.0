import React from 'react';
import { assetUrl } from '../lib/assetUrl';

interface AtlyssLoadingIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AtlyssLoadingIconProps['size']>, string> = {
  xs: 'w-4 h-4',
  sm: 'w-5 h-5',
  md: 'w-10 h-10',
  lg: 'w-14 h-14',
};

export function AtlyssLoadingIcon({
  size = 'md',
  label,
  className = '',
}: AtlyssLoadingIconProps) {
  const icon = (
    <img
      src={assetUrl('image/atlyss_loading_icon.png')}
      alt={label ?? ''}
      aria-hidden={label ? undefined : true}
      className={`${SIZE_CLASSES[size]} object-contain select-none animate-spin ${className}`}
      style={{ animationDuration: '2.2s' }}
    />
  );

  if (!label) {
    return icon;
  }

  return (
    <div className="inline-flex flex-col items-center justify-center gap-2.5 text-center">
      {icon}
      <span className="text-xs font-medium text-parchment-700">{label}</span>
    </div>
  );
}
