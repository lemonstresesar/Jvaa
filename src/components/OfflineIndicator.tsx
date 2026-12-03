import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-lg border border-[#c9a96e]/50 bg-white dark:bg-[#141417] px-3.5 py-2 text-xs font-medium text-[#111111] dark:text-[#f4f3ef] shadow-md"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#c9a96e] shrink-0" aria-hidden="true" />
      <span>Mode hors ligne — contenu disponible sans connexion</span>
    </div>
  );
};
