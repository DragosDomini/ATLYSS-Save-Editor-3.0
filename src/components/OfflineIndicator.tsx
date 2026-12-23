import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="ase-toast-in fixed bottom-5 start-5 z-40 inline-flex items-center gap-2 rounded-md border border-amber-700/35 bg-[#3d2b1f] px-3 py-1.5 text-xs font-bold text-parchment-100 shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-300 shrink-0" />
      <span>Offline Mode — Local editor ready</span>
    </div>
  );
}
