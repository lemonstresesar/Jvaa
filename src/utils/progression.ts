import type { Competency, Lesson, Level, MiniProject } from '../types/curriculum';

export const PASSING_THRESHOLD_PERCENT = 70;
export const STORAGE_KEY = 'java_pas_a_pas_progress_v1';

export interface ExerciseProgressEntry {
  passed: boolean;
  attempts: number;
  revealedSolution?: boolean;
}

export interface LastOpenedLocation {
  levelId: string;
  kind: 'lesson' | 'project';
  itemId: string;
}

export interface UserProgress {
  version: 1;
  theme: 'light' | 'dark';
  osPreference: 'windows' | 'linux' | 'macos';
  exercises: Record<string, ExerciseProgressEntry>;
  lastOpened: LastOpenedLocation | null;
  updatedAt: string;
}

export interface LessonStats {
  passedCount: number;
  totalCount: number;
  scorePercent: number;
  isCompleted: boolean;
}

export interface LevelStats {
  passedExercisesCount: number;
  totalExercisesCount: number;
  scorePercent: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  allLessonsCompleted: boolean;
  completedProjectsCount: number;
  totalProjectsCount: number;
  isValidated: boolean;
}

export function createEmptyProgress(
  theme: 'light' | 'dark' = 'light',
  osPreference: 'windows' | 'linux' | 'macos' = 'windows'
): UserProgress {
  return {
    version: 1,
    theme,
    osPreference,
    exercises: {},
    lastOpened: null,
    updatedAt: new Date().toISOString(),
  };
}

export function getLessonStats(lesson: Lesson, progress: UserProgress): LessonStats {
  const totalCount = lesson.exercises.length;
  if (totalCount === 0) {
    return { passedCount: 0, totalCount: 0, scorePercent: 100, isCompleted: true };
  }

  let passedCount = 0;
  for (const ex of lesson.exercises) {
    if (progress.exercises[ex.id]?.passed) {
      passedCount += 1;
    }
  }

  const scorePercent = Math.round((passedCount / totalCount) * 100);
  return {
    passedCount,
    totalCount,
    scorePercent,
    isCompleted: scorePercent >= PASSING_THRESHOLD_PERCENT,
  };
}

export function isProjectCompleted(project: MiniProject, progress: UserProgress): boolean {
  return Boolean(progress.exercises[project.challenge.id]?.passed);
}

export function getLevelStats(level: Level, progress: UserProgress): LevelStats {
  const totalLessonsCount = level.lessons.length;
  let completedLessonsCount = 0;
  let passedExercisesCount = 0;
  let totalExercisesCount = 0;

  for (const lesson of level.lessons) {
    const lStats = getLessonStats(lesson, progress);
    if (lStats.isCompleted) {
      completedLessonsCount += 1;
    }
    passedExercisesCount += lStats.passedCount;
    totalExercisesCount += lStats.totalCount;
  }

  const totalProjectsCount = level.miniProjects.length;
  let completedProjectsCount = 0;

  for (const project of level.miniProjects) {
    totalExercisesCount += 1;
    if (isProjectCompleted(project, progress)) {
      completedProjectsCount += 1;
      passedExercisesCount += 1;
    }
  }

  const scorePercent =
    totalExercisesCount === 0
      ? 0
      : Math.round((passedExercisesCount / totalExercisesCount) * 100);

  const allLessonsCompleted =
    totalLessonsCount > 0 && completedLessonsCount === totalLessonsCount;

  const isValidated =
    level.status === 'available' &&
    totalExercisesCount > 0 &&
    scorePercent >= PASSING_THRESHOLD_PERCENT;

  return {
    passedExercisesCount,
    totalExercisesCount,
    scorePercent,
    completedLessonsCount,
    totalLessonsCount,
    allLessonsCompleted,
    completedProjectsCount,
    totalProjectsCount,
    isValidated,
  };
}

export function isLevelUnlocked(
  levelIndex: number,
  levels: Level[],
  progress: UserProgress
): boolean {
  const level = levels[levelIndex];
  if (!level) return false;
  if (level.status !== 'available') return false;
  if (levelIndex === 0) return true;

  const previousLevel = levels[levelIndex - 1];
  if (!previousLevel) return false;
  return getLevelStats(previousLevel, progress).isValidated;
}

export function areMiniProjectsUnlocked(level: Level, progress: UserProgress): boolean {
  if (level.status !== 'available') return false;
  return getLevelStats(level, progress).allLessonsCompleted;
}

export function recordExerciseAttempt(
  progress: UserProgress,
  exerciseId: string,
  passed: boolean,
  revealedSolution = false
): UserProgress {
  const prev = progress.exercises[exerciseId];
  const nextEntry: ExerciseProgressEntry = {
    passed: Boolean(prev?.passed) || passed,
    attempts: (prev?.attempts ?? 0) + 1,
    revealedSolution: Boolean(prev?.revealedSolution) || revealedSolution,
  };

  return {
    ...progress,
    exercises: {
      ...progress.exercises,
      [exerciseId]: nextEntry,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function isCompetencyAchieved(
  competency: Competency,
  levels: Level[],
  progress: UserProgress
): boolean {
  const level = levels.find((l) => l.number === competency.levelNumber);
  if (!level || level.status !== 'available') {
    return false;
  }

  if (competency.requiredLessonIds && competency.requiredLessonIds.length > 0) {
    const allLessonsOk = competency.requiredLessonIds.every((lessonId) => {
      const lesson = level.lessons.find((l) => l.id === lessonId);
      return lesson ? getLessonStats(lesson, progress).isCompleted : false;
    });
    if (!allLessonsOk) return false;
  }

  if (competency.requiredProjectIds && competency.requiredProjectIds.length > 0) {
    const allProjectsOk = competency.requiredProjectIds.every((projectId) => {
      const project = level.miniProjects.find((p) => p.id === projectId);
      return project ? isProjectCompleted(project, progress) : false;
    });
    if (!allProjectsOk) return false;
  }

  return true;
}

export function serializeProgress(progress: UserProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function parseAndValidateProgress(rawJson: string): UserProgress {
  const parsed: unknown = JSON.parse(rawJson);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Fichier JSON invalide.');
  }

  const record = parsed as Record<string, unknown>;
  if (record.version !== 1) {
    throw new Error('Version de sauvegarde non reconnue.');
  }

  const theme = record.theme === 'dark' ? 'dark' : 'light';
  const osPreference =
    record.osPreference === 'linux' || record.osPreference === 'macos'
      ? record.osPreference
      : 'windows';

  const exercises: Record<string, ExerciseProgressEntry> = {};
  if (record.exercises && typeof record.exercises === 'object') {
    for (const [id, entry] of Object.entries(record.exercises as Record<string, unknown>)) {
      if (entry && typeof entry === 'object') {
        const e = entry as Record<string, unknown>;
        exercises[id] = {
          passed: Boolean(e.passed),
          attempts: typeof e.attempts === 'number' && e.attempts >= 0 ? Math.floor(e.attempts) : 0,
          revealedSolution: Boolean(e.revealedSolution),
        };
      }
    }
  }

  let lastOpened: LastOpenedLocation | null = null;
  if (record.lastOpened && typeof record.lastOpened === 'object') {
    const loc = record.lastOpened as Record<string, unknown>;
    if (
      typeof loc.levelId === 'string' &&
      (loc.kind === 'lesson' || loc.kind === 'project') &&
      typeof loc.itemId === 'string'
    ) {
      lastOpened = {
        levelId: loc.levelId,
        kind: loc.kind,
        itemId: loc.itemId,
      };
    }
  }

  return {
    version: 1,
    theme,
    osPreference,
    exercises,
    lastOpened,
    updatedAt:
      typeof record.updatedAt === 'string' ? record.updatedAt : new Date().toISOString(),
  };
}
