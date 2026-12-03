import React from 'react';
import { ArrowRight, Award, CheckCircle2, Lock } from 'lucide-react';
import type { Competency, Level } from '../types/curriculum';
import type { UserProgress } from '../utils/progression';
import {
  getLevelStats,
  isCompetencyAchieved,
  isLevelUnlocked,
  PASSING_THRESHOLD_PERCENT,
} from '../utils/progression';
import { PWAInstallButton } from './PWAInstallButton';

interface ParcoursViewProps {
  levels: Level[];
  competencies: Competency[];
  progress: UserProgress;
  onOpenLevel: (levelId: string) => void;
  onResumeLast: () => void;
  onOpenCompetencies: () => void;
}

export const ParcoursView: React.FC<ParcoursViewProps> = ({
  levels,
  competencies,
  progress,
  onOpenLevel,
  onResumeLast,
  onOpenCompetencies,
}) => {
  const availableLevels = levels.filter((l) => l.status === 'available');
  const validatedCount = availableLevels.filter(
    (l) => getLevelStats(l, progress).isValidated
  ).length;

  const totalPassed = Object.values(progress.exercises).filter((e) => e.passed).length;
  const totalExercisesAvailable = availableLevels.reduce(
    (acc, l) =>
      acc +
      l.lessons.reduce((la, le) => la + le.exercises.length, 0) +
      l.miniProjects.length,
    0
  );

  const achievedCompCount = competencies.filter((c) =>
    isCompetencyAchieved(c, levels, progress)
  ).length;

  const lastLabel = progress.lastOpened
    ? `Reprendre · ${progress.lastOpened.kind === 'lesson' ? 'Leçon' : 'Mini-projet'} ${progress.lastOpened.itemId.replace('mp-', '')}`
    : 'Commencer le niveau 1';

  return (
    <div className="space-y-14">
      {/* Hero */}
      <section className="border-b border-black/10 dark:border-white/12 pb-10">
        <p className="text-xs font-medium tracking-wide text-[#8f6e33] dark:text-[#c9a96e]">
          Parcours d’apprentissage Java · 8 niveaux progressifs
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#111111] dark:text-[#f4f3ef] text-balance max-w-3xl leading-[1.12]">
          Apprends les bases de Java, jusqu’à comparer, convertir et classer seul.
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#555555] dark:text-[#a1a1aa]">
          Des leçons courtes autour d’une seule notion, des exercices corrigés pas à pas et des défis réels à lancer sur ton ordinateur dans VS Code.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={progress.lastOpened ? onResumeLast : () => onOpenLevel('niveau-1')}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-lg bg-[#c9a96e] px-5 py-2.5 text-sm font-semibold text-[#111111] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <span>{lastLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <PWAInstallButton />
        </div>

        {/* Clean 3-column summary metrics */}
        <div className="mt-10 grid grid-cols-3 gap-4 border-t border-black/8 dark:border-white/10 pt-6 max-w-2xl">
          <div>
            <p className="text-xs text-[#555555] dark:text-[#a1a1aa]">Niveaux validés</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold tabular-nums">
              {validatedCount} / {levels.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#555555] dark:text-[#a1a1aa]">Exercices réussis</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold tabular-nums">
              {totalPassed} / {totalExercisesAvailable}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#555555] dark:text-[#a1a1aa]">Compétences acquises</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold tabular-nums">
              {achievedCompCount} / {competencies.length}
            </p>
          </div>
        </div>
      </section>

      {/* 8 Levels List */}
      <section aria-labelledby="parcours-levels-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h2
              id="parcours-levels-heading"
              className="font-display text-3xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
            >
              Programme en 8 niveaux
            </h2>
            <p className="mt-1 text-sm text-[#555555] dark:text-[#a1a1aa]">
              Chaque niveau se débloque dès que le précédent atteint au moins {PASSING_THRESHOLD_PERCENT} % de réussite.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {levels.map((level, idx) => {
            const unlocked = isLevelUnlocked(idx, levels, progress);
            const stats = getLevelStats(level, progress);
            const isComingSoon = level.status === 'coming_soon';

            return (
              <div
                key={level.id}
                className={`rounded-xl border p-6 flex flex-col justify-between transition-colors ${
                  unlocked
                    ? 'border-black/12 dark:border-white/15 bg-white dark:bg-[#0b0b0d]'
                    : 'border-black/8 dark:border-white/10 bg-[#f8f7f4]/70 dark:bg-[#141417]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#555555] dark:text-[#a1a1aa]">
                    <span className="font-mono font-medium text-[#8f6e33] dark:text-[#c9a96e] tabular-nums">
                      Niveau {level.number}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      {isComingSoon ? (
                        <>
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Verrouillé · Bientôt</span>
                        </>
                      ) : !unlocked ? (
                        <>
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Verrouillé (objectif {PASSING_THRESHOLD_PERCENT} % au N{level.number - 1})</span>
                        </>
                      ) : stats.isValidated ? (
                        <>
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#8f6e33] dark:text-[#c9a96e]"
                            aria-hidden="true"
                          />
                          <span className="font-medium text-[#8f6e33] dark:text-[#c9a96e] tabular-nums">
                            Validé · {stats.scorePercent} %
                          </span>
                        </>
                      ) : (
                        <span className="tabular-nums">
                          Ouvert · {stats.scorePercent} %
                        </span>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]">
                    {level.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#555555] dark:text-[#a1a1aa]">
                    {level.subtitle}
                  </p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#111111] dark:text-[#f4f3ef]">
                    {level.objective}
                  </p>

                  {/* Available level progress metadata */}
                  {!isComingSoon && (
                    <div className="mt-4 space-y-2">
                      <div className="h-1.5 w-full rounded-full bg-black/8 dark:bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-[#c9a96e] transition-all duration-300"
                          style={{ width: `${stats.scorePercent}%` }}
                        />
                      </div>
                      <p className="text-xs text-[#555555] dark:text-[#a1a1aa] tabular-nums">
                        {stats.completedLessonsCount}/{stats.totalLessonsCount} leçons ·{' '}
                        {stats.completedProjectsCount}/{stats.totalProjectsCount} mini-projets
                      </p>
                    </div>
                  )}

                  {/* Planned syllabus for Levels 4-8 */}
                  {isComingSoon && level.plannedLessons && (
                    <div className="mt-4 border-t border-black/8 dark:border-white/10 pt-3">
                      <p className="text-xs font-medium text-[#555555] dark:text-[#a1a1aa] mb-2">
                        Plan prévu ({level.plannedLessons.length} leçons,{' '}
                        {level.plannedProjects?.length ?? 0} projets) :
                      </p>
                      <ul className="space-y-1 text-xs text-[#555555] dark:text-[#a1a1aa]">
                        {level.plannedLessons.map((pl) => (
                          <li key={pl.number} className="truncate">
                            <span className="font-mono text-[#8f6e33] dark:text-[#c9a96e] mr-1.5">
                              {pl.number}
                            </span>{' '}
                            {pl.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-black/8 dark:border-white/10">
                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => onOpenLevel(level.id)}
                      className="inline-flex items-center justify-between w-full min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 px-4 py-2 text-sm font-medium text-[#111111] dark:text-[#f4f3ef] hover:border-[#c9a96e] transition-colors cursor-pointer"
                    >
                      <span>
                        {stats.scorePercent > 0 ? `Continuer le niveau ${level.number}` : `Ouvrir le niveau ${level.number}`}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#c9a96e]" aria-hidden="true" />
                    </button>
                  ) : (
                    <p className="text-xs text-[#555555] dark:text-[#a1a1aa] py-2">
                      {isComingSoon
                        ? 'Contenu en préparation — bientôt disponible.'
                        : `Atteins ${PASSING_THRESHOLD_PERCENT} % au niveau ${level.number - 1} pour débloquer.`}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Screen Card */}
      <section className="rounded-xl border border-[#c9a96e]/50 bg-[#f8f7f4] dark:bg-[#141417] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-[#8f6e33] dark:text-[#c9a96e]">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>Bilan final du parcours</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111111] dark:text-[#f4f3ef]">
            « Je sais écrire des algorithmes de comparaison, de classement et de conversion »
          </h2>
          <p className="text-sm text-[#555555] dark:text-[#a1a1aa]">
            Consulte ta liste de compétences cochées automatiquement selon tes réussites ({achievedCompCount} sur {competencies.length}).
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCompetencies}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-[#c9a96e] px-5 py-2.5 text-sm font-semibold text-[#111111] dark:text-[#f4f3ef] hover:bg-[#c9a96e]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Voir mes compétences</span>
          <ArrowRight className="w-4 h-4 text-[#c9a96e]" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
};
