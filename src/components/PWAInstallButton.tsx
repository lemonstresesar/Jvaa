import React, { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'default' | 'compact';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'default' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center justify-center gap-2 border border-[#c9a96e] bg-[#c9a96e]/15 text-[#8f6e33] dark:text-[#c9a96e] font-medium transition-colors hover:bg-[#c9a96e]/25 whitespace-nowrap shrink-0 cursor-pointer ${
          variant === 'compact'
            ? 'px-3 py-2 text-xs min-h-[40px] rounded-lg'
            : 'px-4 py-2.5 text-sm min-h-[44px] rounded-lg'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Installer l’application</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-2 border border-black/15 dark:border-white/15 text-[#111111] dark:text-[#f4f3ef] font-medium transition-colors hover:border-[#c9a96e] whitespace-nowrap shrink-0 cursor-pointer ${
            variant === 'compact'
              ? 'px-3 py-2 text-xs min-h-[40px] rounded-lg'
              : 'px-4 py-2.5 text-sm min-h-[44px] rounded-lg'
          }`}
        >
          <Download className="w-4 h-4 shrink-0 text-[#c9a96e]" aria-hidden="true" />
          <span>Installer sur iPhone / iPad</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141417] p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="ios-install-title"
                  className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
                >
                  Installer sur iOS
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Fermer le guide d’installation iOS"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#555555] dark:text-[#a1a1aa] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="mt-4 space-y-2 text-sm text-[#555555] dark:text-[#a1a1aa] list-decimal list-inside">
                <li>
                  Appuie sur le bouton <strong className="text-[#111111] dark:text-[#f4f3ef]">Partager</strong> dans la barre de Safari.
                </li>
                <li>
                  Fais défiler et touche <strong className="text-[#111111] dark:text-[#f4f3ef]">Sur l’écran d’accueil</strong>.
                </li>
                <li>
                  Touche <strong className="text-[#111111] dark:text-[#f4f3ef]">Ajouter</strong> en haut à droite.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full min-h-[44px] rounded-lg bg-[#c9a96e] px-4 py-2 text-sm font-medium text-[#111111] hover:opacity-90 transition-opacity cursor-pointer"
              >
                Compris
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
