import React from 'react';
import { ArrowLeft, CheckSquare, Square } from 'lucide-react';
import type { Competency, Level } from '../types/curriculum';
import type { UserProgress } from '../utils/progression';
import { isCompetencyAchieved } from '../utils/progression';

interface CompetenciesViewProps {
  levels: Level[];
  competencies: Competency[];
  progress: UserProgress;
  onBack: () => void;
  onOpenLevel: (levelId: string) => void;
}

const CATEGORY_TITLES: Record<Competency['category'], { label: string; intro: string }> = {
  comparaison: {
    label: 'Algorithmes de comparaison',
    intro: 'Comparer des nombres, des décimaux avec tolérance et des chaînes de texte.',
  },
  conversion: {
    label: 'Algorithmes de conversion',
    intro: 'Convertir entre types Java, devises, unités physiques et bases numériques.',
  },
  classement: {
    label: 'Algorithmes de classement',
    intro: 'Trier des séries, gérer les rangs, les ex æquo et le podium Top N.',
  },
};

export const CompetenciesView: React.FC<CompetenciesViewProps> = ({
  levels,
  competencies,
  progress,
  onBack,
  onOpenLevel,
}) => {
  const achievedCount = competencies.filter((c) =>
    isCompetencyAchieved(c, levels, progress)
  ).length;
  const percent =
    competencies.length > 0 ? Math.round((achievedCount / competencies.length) * 100) : 0;

  const categories: Competency['category'][] = ['comparaison', 'conversion', 'classement'];

  return (
    <div className="space-y-10">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#555555] dark:text-[#a1a1aa] hover:text-[#111111] dark:hover:text-[#f4f3ef] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Retour au parcours</span>
        </button>

        <header className="mt-4 border-b border-black/10 dark:border-white/12 pb-8">
          <p className="text-xs font-medium tracking-wide text-[#8f6e33] dark:text-[#c9a96e]">
            Objectif final · Bilan automatique
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#111111] dark:text-[#f4f3ef] text-balance leading-tight">
            « Je sais écrire des algorithmes de comparaison, de classement et de conversion »
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] text-[#555555] dark:text-[#a1a1aa]">
            Chaque case se coche automatiquement dès que tu réussis les leçons et mini-projets correspondants.
          </p>

          <div className="mt-6 max-w-md space-y-2">
            <div className="flex items-center justify-between text-xs font-medium tabular-nums">
              <span>{achievedCount} sur {competencies.length} compétences validées</span>
              <span className="font-mono text-[#8f6e33] dark:text-[#c9a96e]">{percent} %</span>
            </div>
            <div className="h-2 w-full rounded-full bg-black/8 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#c9a96e] transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </header>
      </div>

      <div className="space-y-10">
        {categories.map((cat) => {
          const items = competencies.filter((c) => c.category === cat);
          const meta = CATEGORY_TITLES[cat];
          return (
            <section key={cat} aria-labelledby={`cat-${cat}`}>
              <h2
                id={`cat-${cat}`}
                className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
              >
                {meta.label}
              </h2>
              <p className="mt-1 text-sm text-[#555555] dark:text-[#a1a1aa]">{meta.intro}</p>

              <div className="mt-4 divide-y divide-black/10 dark:divide-white/12 rounded-xl border border-black/10 dark:border-white/12">
                {items.map((comp) => {
                  const achieved = isCompetencyAchieved(comp, levels, progress);
                  const targetLevel = levels.find((l) => l.number === comp.levelNumber);
                  const levelAvailable = targetLevel?.status === 'available';

                  return (
                    <div
                      key={comp.id}
                      className="p-5 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        {achieved ? (
                          <CheckSquare
                            className="w-5 h-5 mt-0.5 text-[#c9a96e] shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="w-5 h-5 mt-0.5 text-[#888888] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#555555] dark:text-[#a1a1aa]">
                            <span className="font-mono text-[#8f6e33] dark:text-[#c9a96e]">
                              Niveau {comp.levelNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {achieved
                                ? 'Compétence validée'
                                : levelAvailable
                                  ? 'En cours d’acquisition'
                                  : 'Bientôt disponible'}
                            </span>
                          </div>
                          <h3 className="mt-1 text-[16px] font-semibold text-[#111111] dark:text-[#f4f3ef]">
                            {comp.title}
                          </h3>
                          <p className="mt-0.5 text-sm text-[#555555] dark:text-[#a1a1aa]">
                            {comp.description}
                          </p>
                        </div>
                      </div>

                      {levelAvailable && targetLevel && !achieved && (
                        <button
                          type="button"
                          onClick={() => onOpenLevel(targetLevel.id)}
                          className="min-h-[40px] rounded-lg border border-black/15 dark:border-white/15 px-3 py-1.5 text-xs font-medium hover:border-[#c9a96e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Aller au N{comp.levelNumber}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
