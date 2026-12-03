import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import type { Level } from '../types/curriculum';
import type { UserProgress } from '../utils/progression';
import {
  areMiniProjectsUnlocked,
  getLessonStats,
  getLevelStats,
  isProjectCompleted,
  PASSING_THRESHOLD_PERCENT,
} from '../utils/progression';

interface LevelViewProps {
  level: Level;
  progress: UserProgress;
  onBack: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenProject: (projectId: string) => void;
}

export const LevelView: React.FC<LevelViewProps> = ({
  level,
  progress,
  onBack,
  onOpenLesson,
  onOpenProject,
}) => {
  const stats = getLevelStats(level, progress);
  const projectsUnlocked = areMiniProjectsUnlocked(level, progress);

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

        <div className="mt-4 border-b border-black/10 dark:border-white/12 pb-8">
          <p className="font-mono text-xs font-medium text-[#8f6e33] dark:text-[#c9a96e]">
            Niveau {level.number} · {stats.scorePercent} % réussi
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#111111] dark:text-[#f4f3ef]">
            {level.title}
          </h1>
          <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-[#555555] dark:text-[#a1a1aa]">
            {level.objective}
          </p>

          <div className="mt-5 max-w-md space-y-2">
            <div className="h-1.5 w-full rounded-full bg-black/8 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#c9a96e] transition-all duration-300"
                style={{ width: `${stats.scorePercent}%` }}
              />
            </div>
            <p className="text-xs text-[#555555] dark:text-[#a1a1aa] tabular-nums">
              {stats.passedExercisesCount} / {stats.totalExercisesCount} réussis · Seuil de validation du niveau : {PASSING_THRESHOLD_PERCENT} %
            </p>
          </div>
        </div>
      </div>

      {/* Welcome message on Level 1 */}
      {level.welcomeMessage && (
        <section className="rounded-xl border border-[#c9a96e]/45 bg-[#f8f7f4] dark:bg-[#141417] p-6 space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]">
            {level.welcomeMessage.title}
          </h2>
          {level.welcomeMessage.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-[15px] leading-relaxed text-[#111111] dark:text-[#f4f3ef]"
            >
              {p}
            </p>
          ))}
        </section>
      )}

      {/* Lessons */}
      <section aria-labelledby="lessons-list-heading">
        <h2
          id="lessons-list-heading"
          className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
        >
          Leçons ({stats.completedLessonsCount} / {stats.totalLessonsCount} validées)
        </h2>

        <div className="mt-4 divide-y divide-black/10 dark:divide-white/12 rounded-xl border border-black/10 dark:border-white/12">
          {level.lessons.map((lesson) => {
            const lStats = getLessonStats(lesson, progress);
            return (
              <div
                key={lesson.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#555555] dark:text-[#a1a1aa]">
                    <span className="font-mono font-semibold text-[#8f6e33] dark:text-[#c9a96e]">
                      Leçon {lesson.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {lStats.passedCount}/{lStats.totalCount} exercices
                    </span>
                    {lStats.isCompleted && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#8f6e33] dark:text-[#c9a96e]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Validée
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#111111] dark:text-[#f4f3ef]">
                    {lesson.title}
                  </h3>
                  <p className="text-sm text-[#555555] dark:text-[#a1a1aa]">
                    {lesson.mainConcept}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenLesson(lesson.id)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 px-4 py-2 text-sm font-medium text-[#111111] dark:text-[#f4f3ef] hover:border-[#c9a96e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{lStats.passedCount > 0 ? 'Revoir' : 'Ouvrir'}</span>
                  <ArrowRight className="w-4 h-4 text-[#c9a96e]" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mini-projects */}
      <section aria-labelledby="projects-list-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2
            id="projects-list-heading"
            className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
          >
            Mini-projets VS Code ({stats.completedProjectsCount} / {stats.totalProjectsCount})
          </h2>
          {!projectsUnlocked && (
            <p className="inline-flex items-center gap-1.5 text-xs text-[#555555] dark:text-[#a1a1aa]">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Valide toutes les leçons de ce niveau pour les débloquer</span>
            </p>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4">
          {level.miniProjects.map((project) => {
            const done = isProjectCompleted(project, progress);
            return (
              <div
                key={project.id}
                className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  projectsUnlocked
                    ? 'border-black/12 dark:border-white/15 bg-white dark:bg-[#0b0b0d]'
                    : 'border-black/8 dark:border-white/10 bg-[#f8f7f4]/70 dark:bg-[#141417]/60 opacity-80'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#555555] dark:text-[#a1a1aa]">
                    <span className="font-mono font-semibold text-[#8f6e33] dark:text-[#c9a96e]">
                      Mini-projet {project.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Défi VS Code</span>
                    {done && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#8f6e33] dark:text-[#c9a96e]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Réussi
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#111111] dark:text-[#f4f3ef]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#555555] dark:text-[#a1a1aa]">
                    {project.summary}
                  </p>
                </div>

                {projectsUnlocked ? (
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg bg-[#c9a96e] px-4 py-2 text-sm font-semibold text-[#111111] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{done ? 'Revoir le défi' : 'Relever le défi'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555555] dark:text-[#a1a1aa] whitespace-nowrap shrink-0">
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    <span>Verrouillé</span>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
