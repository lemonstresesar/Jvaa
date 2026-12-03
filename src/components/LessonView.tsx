import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Lesson, Level } from '../types/curriculum';
import type { UserProgress } from '../utils/progression';
import { areMiniProjectsUnlocked, getLessonStats } from '../utils/progression';
import { LessonContentRenderer } from './LessonContentRenderer';
import { ExerciseCard } from './ExerciseCard';

interface LessonViewProps {
  level: Level;
  lesson: Lesson;
  progress: UserProgress;
  onBackToLevel: () => void;
  onSelectLesson: (lessonId: string) => void;
  onOpenProject: (projectId: string) => void;
  onAttemptExercise: (exerciseId: string, passed: boolean, revealedSolution?: boolean) => void;
  onChangePreferredOs: (os: 'windows' | 'linux' | 'macos') => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  level,
  lesson,
  progress,
  onBackToLevel,
  onSelectLesson,
  onOpenProject,
  onAttemptExercise,
  onChangePreferredOs,
}) => {
  const stats = getLessonStats(lesson, progress);
  const currentIdx = level.lessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? level.lessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx < level.lessons.length - 1
      ? level.lessons[currentIdx + 1]
      : null;
  const projectsUnlocked = areMiniProjectsUnlocked(level, progress);
  const firstProject = level.miniProjects[0] ?? null;

  return (
    <div className="space-y-12">
      <div>
        <button
          type="button"
          onClick={onBackToLevel}
          className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#555555] dark:text-[#a1a1aa] hover:text-[#111111] dark:hover:text-[#f4f3ef] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Niveau {level.number} · {level.title}</span>
        </button>

        <header className="mt-4 border-b border-black/10 dark:border-white/12 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#555555] dark:text-[#a1a1aa]">
            <span className="font-mono font-semibold text-[#8f6e33] dark:text-[#c9a96e]">
              Leçon {lesson.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {stats.passedCount}/{stats.totalCount} exercices réussis
            </span>
            {stats.isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#8f6e33] dark:text-[#c9a96e]">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Leçon validée
                </span>
              </>
            )}
          </div>

          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#111111] dark:text-[#f4f3ef] text-balance">
            {lesson.title}
          </h1>
          <p className="mt-2 text-sm text-[#555555] dark:text-[#a1a1aa]">
            Notion principale : {lesson.mainConcept}
          </p>
        </header>
      </div>

      {/* Corps pédagogique strict */}
      <LessonContentRenderer
        lesson={lesson}
        preferredOs={progress.osPreference}
        onChangePreferredOs={onChangePreferredOs}
      />

      {/* Exercices */}
      <section
        aria-labelledby="section-exercises"
        className="border-t border-black/10 dark:border-white/12 pt-10 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="section-exercises"
              className="font-display text-3xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
            >
              Exercices de la leçon
            </h2>
            <p className="mt-1 text-sm text-[#555555] dark:text-[#a1a1aa]">
              Réussis au moins 70 % des exercices pour valider cette leçon. Chaque erreur débloque un indice.
            </p>
          </div>
          <p className="font-mono text-sm font-semibold text-[#8f6e33] dark:text-[#c9a96e] tabular-nums">
            {stats.passedCount} / {stats.totalCount} ({stats.scorePercent} %)
          </p>
        </div>

        <div className="space-y-6">
          {lesson.exercises.map((exercise, idx) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              indexNumber={idx + 1}
              progressEntry={progress.exercises[exercise.id]}
              onAttempt={onAttemptExercise}
            />
          ))}
        </div>
      </section>

      {/* Footer navigation */}
      <nav
        aria-label="Navigation entre leçons"
        className="border-t border-black/10 dark:border-white/12 pt-6 flex flex-wrap items-center justify-between gap-4"
      >
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onSelectLesson(prevLesson.id)}
            className="inline-flex items-center gap-2 min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 px-4 py-2 text-sm font-medium hover:border-[#c9a96e] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Leçon {prevLesson.number}</span>
          </button>
        ) : (
          <div />
        )}

        {nextLesson ? (
          <button
            type="button"
            onClick={() => onSelectLesson(nextLesson.id)}
            className="inline-flex items-center gap-2 min-h-[44px] rounded-lg bg-[#c9a96e] px-5 py-2 text-sm font-semibold text-[#111111] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Leçon suivante ({nextLesson.number})</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : projectsUnlocked && firstProject ? (
          <button
            type="button"
            onClick={() => onOpenProject(firstProject.id)}
            className="inline-flex items-center gap-2 min-h-[44px] rounded-lg bg-[#c9a96e] px-5 py-2 text-sm font-semibold text-[#111111] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Passer au mini-projet {firstProject.number}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToLevel}
            className="inline-flex items-center gap-2 min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 px-4 py-2 text-sm font-medium hover:border-[#c9a96e] transition-colors cursor-pointer"
          >
            <span>Retour au niveau {level.number}</span>
          </button>
        )}
      </nav>
    </div>
  );
};
