import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  Moon,
  RotateCcw,
  Sun,
  Upload,
} from 'lucide-react';
import type { Level } from '../types/curriculum';
import type { UserProgress } from '../utils/progression';
import {
  getLevelStats,
  parseAndValidateProgress,
  serializeProgress,
} from '../utils/progression';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsViewProps {
  levels: Level[];
  progress: UserProgress;
  onBack: () => void;
  onToggleTheme: () => void;
  onChangePreferredOs: (os: 'windows' | 'linux' | 'macos') => void;
  onImportProgress: (imported: UserProgress) => void;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  levels,
  progress,
  onBack,
  onToggleTheme,
  onChangePreferredOs,
  onImportProgress,
  onResetProgress,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const availableLevels = levels.filter((l) => l.status === 'available');
  const totalExercisesPassed = Object.values(progress.exercises).filter((e) => e.passed).length;

  const handleExport = () => {
    const json = serializeProgress(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `java-pas-a-pas-progression-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatusMsg({ kind: 'ok', text: 'Fichier de progression exporté avec succès.' });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const content = await file.text();
      const restored = parseAndValidateProgress(content);
      onImportProgress(restored);
      setStatusMsg({
        kind: 'ok',
        text: 'Progression importée et restaurée avec succès.',
      });
    } catch (err) {
      setStatusMsg({
        kind: 'err',
        text:
          err instanceof Error
            ? `Impossible d’importer ce fichier : ${err.message}`
            : 'Fichier JSON invalide.',
      });
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmReset(false);
    setStatusMsg({ kind: 'ok', text: 'Toute ta progression a été remise à zéro.' });
  };

  return (
    <div className="space-y-10 max-w-3xl">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#555555] dark:text-[#a1a1aa] hover:text-[#111111] dark:hover:text-[#f4f3ef] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Retour au parcours</span>
        </button>

        <header className="mt-4 border-b border-black/10 dark:border-white/12 pb-6">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111111] dark:text-[#f4f3ef]">
            Progression et préférences
          </h1>
          <p className="mt-2 text-sm text-[#555555] dark:text-[#a1a1aa]">
            Toutes tes données restent strictement privées sur cet appareil, sans compte ni serveur externe.
          </p>
        </header>
      </div>

      {/* Status banner */}
      {statusMsg && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm flex items-center gap-2.5 ${
            statusMsg.kind === 'ok'
              ? 'border-[#c9a96e] bg-[#c9a96e]/10 text-[#111111] dark:text-[#f4f3ef]'
              : 'border-red-500/50 bg-red-500/10 text-red-700 dark:text-red-400'
          }`}
        >
          {statusMsg.kind === 'ok' ? (
            <CheckCircle2 className="w-4 h-4 text-[#c9a96e] shrink-0" aria-hidden="true" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Bilan par niveau */}
      <section className="rounded-xl border border-black/10 dark:border-white/12 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">Résumé actuel</h2>
          <span className="font-mono text-sm font-semibold text-[#8f6e33] dark:text-[#c9a96e] tabular-nums">
            {totalExercisesPassed}{' '}
            {totalExercisesPassed <= 1 ? 'exercice réussi' : 'exercices réussis'}
          </span>
        </div>

        <div className="divide-y divide-black/8 dark:divide-white/10">
          {availableLevels.map((lvl) => {
            const st = getLevelStats(lvl, progress);
            return (
              <div key={lvl.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                <span>
                  <span className="font-mono text-[#8f6e33] dark:text-[#c9a96e] mr-2">
                    N{lvl.number}
                  </span>
                  {lvl.title}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#555555] dark:text-[#a1a1aa]">
                  {st.passedExercisesCount}/{st.totalExercisesCount} ({st.scorePercent} %)
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Préférences d'affichage et OS */}
      <section className="rounded-xl border border-black/10 dark:border-white/12 p-6 space-y-6">
        <h2 className="font-display text-2xl font-semibold">Affichage et environnement</h2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">Thème de l’interface</p>
            <p className="text-xs text-[#555555] dark:text-[#a1a1aa]">
              Basculer entre le fond blanc et le fond noir.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 px-4 py-2 text-sm font-medium hover:border-[#c9a96e] transition-colors cursor-pointer whitespace-nowrap"
          >
            {progress.theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-[#c9a96e]" aria-hidden="true" />
                <span>Passer au thème clair</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#c9a96e]" aria-hidden="true" />
                <span>Passer au thème sombre</span>
              </>
            )}
          </button>
        </div>

        <div className="border-t border-black/8 dark:border-white/10 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">Système d’exploitation par défaut</p>
            <p className="text-xs text-[#555555] dark:text-[#a1a1aa]">
              Onglet affiché en premier dans les guides d’installation.
            </p>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#f8f7f4] dark:bg-[#141417] p-1 border border-black/8 dark:border-white/10 self-start">
            {(['windows', 'linux', 'macos'] as const).map((os) => (
              <button
                key={os}
                type="button"
                onClick={() => onChangePreferredOs(os)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer min-h-[36px] ${
                  progress.osPreference === os
                    ? 'bg-[#c9a96e] text-[#111111]'
                    : 'text-[#555555] dark:text-[#a1a1aa] hover:text-[#111111] dark:hover:text-[#f4f3ef]'
                }`}
              >
                {os === 'windows' ? 'Windows' : os === 'linux' ? 'Linux' : 'macOS'}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-black/8 dark:border-white/10 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">Utilisation hors ligne (PWA)</p>
            <p className="text-xs text-[#555555] dark:text-[#a1a1aa]">
              L’application reste accessible sans connexion après ce premier chargement.
            </p>
          </div>
          <PWAInstallButton />
        </div>
      </section>

      {/* Sauvegarde JSON & Réinitialisation */}
      <section className="rounded-xl border border-black/10 dark:border-white/12 p-6 space-y-6">
        <h2 className="font-display text-2xl font-semibold">Sauvegarde et réinitialisation</h2>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 min-h-[44px] rounded-lg bg-[#c9a96e] px-4 py-2 text-sm font-semibold text-[#111111] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Exporter ma progression</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
            id="import-progress-file"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 px-4 py-2 text-sm font-medium hover:border-[#c9a96e] transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Importer</span>
          </button>
        </div>

        <div className="border-t border-black/8 dark:border-white/10 pt-5">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 min-h-[44px] rounded-lg border border-red-500/40 px-4 py-2 text-sm font-medium text-red-700 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Tout réinitialiser</span>
            </button>
          ) : (
            <div className="rounded-xl border border-red-500/50 bg-red-500/8 p-4 space-y-3">
              <p className="text-sm font-medium text-red-700 dark:text-red-400">
                Es-tu sûr de vouloir effacer tous tes scores et recommencer depuis le niveau 1 ?
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="min-h-[40px] rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors cursor-pointer"
                >
                  Oui, tout effacer
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[40px] rounded-lg border border-black/15 dark:border-white/15 px-4 py-2 text-sm font-medium hover:border-black/30 dark:hover:border-white/30 cursor-pointer"
                >
                  Annuler
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
