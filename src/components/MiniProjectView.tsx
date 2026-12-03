import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Level, MiniProject } from '../types/curriculum';
import type { UserProgress } from '../utils/progression';
import { isProjectCompleted } from '../utils/progression';
import { ExerciseCard } from './ExerciseCard';

interface MiniProjectViewProps {
  level: Level;
  project: MiniProject;
  nextLevel: Level | null;
  nextLevelUnlocked: boolean;
  progress: UserProgress;
  onBackToLevel: () => void;
  onOpenProject: (projectId: string) => void;
  onOpenLevel: (levelId: string) => void;
  onAttemptExercise: (exerciseId: string, passed: boolean, revealedSolution?: boolean) => void;
}

export const MiniProjectView: React.FC<MiniProjectViewProps> = ({
  level,
  project,
  nextLevel,
  nextLevelUnlocked,
  progress,
  onBackToLevel,
  onOpenProject,
  onOpenLevel,
  onAttemptExercise,
}) => {
  const done = isProjectCompleted(project, progress);
  const currentIdx = level.miniProjects.findIndex((p) => p.id === project.id);
  const nextProject =
    currentIdx >= 0 && currentIdx < level.miniProjects.length - 1
      ? level.miniProjects[currentIdx + 1]
      : null;

  return (
    <div className="space-y-10">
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
                  Validé
                </span>
              </>
            )}
          </div>

          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#111111] dark:text-[#f4f3ef]">
            {project.title}
          </h1>
          <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-[#555555] dark:text-[#a1a1aa]">
            {project.summary}
          </p>

          {project.competencies.length > 0 && (
            <div className="mt-5 rounded-xl border border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417] p-4">
              <p className="text-xs font-semibold text-[#8f6e33] dark:text-[#c9a96e]">
                Compétences travaillées dans ce mini-projet
              </p>
              <ul className="mt-2 space-y-1 text-sm text-[#111111] dark:text-[#f4f3ef] list-disc list-inside">
                {project.competencies.map((comp, idx) => (
                  <li key={idx}>{comp}</li>
                ))}
              </ul>
            </div>
          )}
        </header>
      </div>

      <ExerciseCard
        exercise={project.challenge}
        progressEntry={progress.exercises[project.challenge.id]}
        onAttempt={onAttemptExercise}
      />

      <nav
        aria-label="Navigation entre mini-projets"
        className="border-t border-black/10 dark:border-white/12 pt-6 flex flex-wrap items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={onBackToLevel}
          className="inline-flex items-center gap-2 min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 px-4 py-2 text-sm font-medium hover:border-[#c9a96e] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Liste du niveau {level.number}</span>
        </button>

        {nextProject ? (
          <button
            type="button"
            onClick={() => onOpenProject(nextProject.id)}
            className="inline-flex items-center gap-2 min-h-[44px] rounded-lg bg-[#c9a96e] px-5 py-2 text-sm font-semibold text-[#111111] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Mini-projet suivant ({nextProject.number})</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : nextLevel && nextLevelUnlocked ? (
          <button
            type="button"
            onClick={() => onOpenLevel(nextLevel.id)}
            className="inline-flex items-center gap-2 min-h-[44px] rounded-lg bg-[#c9a96e] px-5 py-2 text-sm font-semibold text-[#111111] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Passer au Niveau {nextLevel.number}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : null}
      </nav>
    </div>
  );
};
