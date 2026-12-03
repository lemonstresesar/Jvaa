import { useEffect, useState } from 'react';
import { Award, BookOpen, Compass, Moon, Settings, Sun } from 'lucide-react';
import { curriculumLevels } from './data/curriculum';
import { competencies } from './data/competencies';
import {
  areMiniProjectsUnlocked,
  createEmptyProgress,
  isLevelUnlocked,
  parseAndValidateProgress,
  recordExerciseAttempt,
  STORAGE_KEY,
  type UserProgress,
} from './utils/progression';
import { ParcoursView } from './components/ParcoursView';
import { LevelView } from './components/LevelView';
import { LessonView } from './components/LessonView';
import { MiniProjectView } from './components/MiniProjectView';
import { CompetenciesView } from './components/CompetenciesView';
import { SettingsView } from './components/SettingsView';
import { OfflineIndicator } from './components/OfflineIndicator';

type RouteState =
  | { view: 'parcours' }
  | { view: 'level'; levelId: string }
  | { view: 'lesson'; levelId: string; lessonId: string }
  | { view: 'project'; levelId: string; projectId: string }
  | { view: 'competencies' }
  | { view: 'settings' };

function loadInitialProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return createEmptyProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    return parseAndValidateProgress(raw);
  } catch {
    return createEmptyProgress();
  }
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(loadInitialProgress);
  const [route, setRoute] = useState<RouteState>({ view: 'parcours' });

  // Sync dark mode class and theme-color meta tag
  useEffect(() => {
    const isDark = progress.theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0b0b0d' : '#ffffff');
    }
  }, [progress.theme]);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  const toggleTheme = () => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
      updatedAt: new Date().toISOString(),
    }));
  };

  const changePreferredOs = (os: 'windows' | 'linux' | 'macos') => {
    setProgress((prev) => ({
      ...prev,
      osPreference: os,
      updatedAt: new Date().toISOString(),
    }));
  };

  const openLevel = (levelId: string) => {
    const idx = curriculumLevels.findIndex((l) => l.id === levelId);
    if (idx === -1 || !isLevelUnlocked(idx, curriculumLevels, progress)) {
      return;
    }
    setRoute({ view: 'level', levelId });
  };

  const openLesson = (levelId: string, lessonId: string) => {
    const idx = curriculumLevels.findIndex((l) => l.id === levelId);
    if (idx === -1 || !isLevelUnlocked(idx, curriculumLevels, progress)) {
      return;
    }
    setProgress((prev) => ({
      ...prev,
      lastOpened: { levelId, kind: 'lesson', itemId: lessonId },
      updatedAt: new Date().toISOString(),
    }));
    setRoute({ view: 'lesson', levelId, lessonId });
  };

  const openProject = (levelId: string, projectId: string) => {
    const idx = curriculumLevels.findIndex((l) => l.id === levelId);
    if (idx === -1 || !isLevelUnlocked(idx, curriculumLevels, progress)) {
      return;
    }
    const level = curriculumLevels[idx];
    if (!areMiniProjectsUnlocked(level, progress)) {
      return;
    }
    setProgress((prev) => ({
      ...prev,
      lastOpened: { levelId, kind: 'project', itemId: projectId },
      updatedAt: new Date().toISOString(),
    }));
    setRoute({ view: 'project', levelId, projectId });
  };

  const resumeLast = () => {
    if (!progress.lastOpened) {
      openLevel('niveau-1');
      return;
    }
    const { levelId, kind, itemId } = progress.lastOpened;
    if (kind === 'lesson') {
      openLesson(levelId, itemId);
    } else {
      openProject(levelId, itemId);
    }
  };

  const handleAttemptExercise = (
    exerciseId: string,
    passed: boolean,
    revealedSolution = false
  ) => {
    setProgress((prev) =>
      recordExerciseAttempt(prev, exerciseId, passed, revealedSolution)
    );
  };

  const handleImportProgress = (imported: UserProgress) => {
    setProgress(imported);
    setRoute({ view: 'settings' });
  };

  const handleResetProgress = () => {
    setProgress((prev) => createEmptyProgress(prev.theme, prev.osPreference));
  };

  const activeLevel =
    route.view === 'level' || route.view === 'lesson' || route.view === 'project'
      ? curriculumLevels.find((l) => l.id === route.levelId) ?? null
      : null;

  const activeLesson =
    route.view === 'lesson' && activeLevel
      ? activeLevel.lessons.find((l) => l.id === route.lessonId) ?? null
      : null;

  const activeProject =
    route.view === 'project' && activeLevel
      ? activeLevel.miniProjects.find((p) => p.id === route.projectId) ?? null
      : null;

  const nextLevelObj = activeLevel
    ? curriculumLevels.find((l) => l.number === activeLevel.number + 1) ?? null
    : null;
  const nextLevelIdx = nextLevelObj
    ? curriculumLevels.findIndex((l) => l.id === nextLevelObj.id)
    : -1;
  const nextLevelUnlocked =
    nextLevelIdx >= 0 ? isLevelUnlocked(nextLevelIdx, curriculumLevels, progress) : false;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111] dark:bg-[#0b0b0d] dark:text-[#f4f3ef]">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-30 h-14 border-b border-black/10 dark:border-white/12 bg-white/95 dark:bg-[#0b0b0d]/95 backdrop-blur-md">
        <div className="mx-auto max-w-5xl h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setRoute({ view: 'parcours' })}
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#111111] dark:text-[#f4f3ef] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Java pas à pas
          </button>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#555555] dark:text-[#a1a1aa]"
          >
            <button
              type="button"
              onClick={() => setRoute({ view: 'parcours' })}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
                route.view === 'parcours' ||
                route.view === 'level' ||
                route.view === 'lesson' ||
                route.view === 'project'
                  ? 'border-[#c9a96e] text-[#111111] dark:text-[#f4f3ef]'
                  : 'border-transparent hover:text-[#111111] dark:hover:text-[#f4f3ef]'
              }`}
            >
              Parcours
            </button>
            <button
              type="button"
              onClick={() => setRoute({ view: 'competencies' })}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
                route.view === 'competencies'
                  ? 'border-[#c9a96e] text-[#111111] dark:text-[#f4f3ef]'
                  : 'border-transparent hover:text-[#111111] dark:hover:text-[#f4f3ef]'
              }`}
            >
              Compétences
            </button>
            <button
              type="button"
              onClick={() => setRoute({ view: 'settings' })}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
                route.view === 'settings'
                  ? 'border-[#c9a96e] text-[#111111] dark:text-[#f4f3ef]'
                  : 'border-transparent hover:text-[#111111] dark:hover:text-[#f4f3ef]'
              }`}
            >
              Progression
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                progress.theme === 'dark'
                  ? 'Passer au thème clair'
                  : 'Passer au thème sombre'
              }
              className="inline-flex items-center gap-2 min-h-[40px] rounded-lg border border-black/15 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-[#111111] dark:text-[#f4f3ef] hover:border-[#c9a96e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {progress.theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#c9a96e]" aria-hidden="true" />
                  <span>Clair</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#c9a96e]" aria-hidden="true" />
                  <span>Sombre</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 pt-8 pb-24 md:pb-16">
        {route.view === 'parcours' && (
          <ParcoursView
            levels={curriculumLevels}
            competencies={competencies}
            progress={progress}
            onOpenLevel={openLevel}
            onResumeLast={resumeLast}
            onOpenCompetencies={() => setRoute({ view: 'competencies' })}
          />
        )}

        {route.view === 'level' && activeLevel && (
          <LevelView
            level={activeLevel}
            progress={progress}
            onBack={() => setRoute({ view: 'parcours' })}
            onOpenLesson={(lessonId) => openLesson(activeLevel.id, lessonId)}
            onOpenProject={(projectId) => openProject(activeLevel.id, projectId)}
          />
        )}

        {route.view === 'lesson' && activeLevel && activeLesson && (
          <LessonView
            level={activeLevel}
            lesson={activeLesson}
            progress={progress}
            onBackToLevel={() => setRoute({ view: 'level', levelId: activeLevel.id })}
            onSelectLesson={(lessonId) => openLesson(activeLevel.id, lessonId)}
            onOpenProject={(projectId) => openProject(activeLevel.id, projectId)}
            onAttemptExercise={handleAttemptExercise}
            onChangePreferredOs={changePreferredOs}
          />
        )}

        {route.view === 'project' && activeLevel && activeProject && (
          <MiniProjectView
            level={activeLevel}
            project={activeProject}
            nextLevel={nextLevelObj}
            nextLevelUnlocked={nextLevelUnlocked}
            progress={progress}
            onBackToLevel={() => setRoute({ view: 'level', levelId: activeLevel.id })}
            onOpenProject={(projectId) => openProject(activeLevel.id, projectId)}
            onOpenLevel={openLevel}
            onAttemptExercise={handleAttemptExercise}
          />
        )}

        {route.view === 'competencies' && (
          <CompetenciesView
            levels={curriculumLevels}
            competencies={competencies}
            progress={progress}
            onBack={() => setRoute({ view: 'parcours' })}
            onOpenLevel={openLevel}
          />
        )}

        {route.view === 'settings' && (
          <SettingsView
            levels={curriculumLevels}
            progress={progress}
            onBack={() => setRoute({ view: 'parcours' })}
            onToggleTheme={toggleTheme}
            onChangePreferredOs={changePreferredOs}
            onImportProgress={handleImportProgress}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar (under 15% aggregate sticky cap: 56px top + 58px bottom = 114px < 126px at 844px) */}
      <nav
        aria-label="Navigation mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-[58px] border-t border-black/10 dark:border-white/12 bg-white/95 dark:bg-[#0b0b0d]/95 backdrop-blur-md grid grid-cols-4 items-center"
      >
        <button
          type="button"
          onClick={() => setRoute({ view: 'parcours' })}
          className={`flex flex-col items-center justify-center h-full text-[11px] font-medium cursor-pointer ${
            route.view === 'parcours' || route.view === 'level'
              ? 'text-[#8f6e33] dark:text-[#c9a96e]'
              : 'text-[#555555] dark:text-[#a1a1aa]'
          }`}
        >
          <Compass className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5">Parcours</span>
        </button>

        <button
          type="button"
          onClick={resumeLast}
          className={`flex flex-col items-center justify-center h-full text-[11px] font-medium cursor-pointer ${
            route.view === 'lesson' || route.view === 'project'
              ? 'text-[#8f6e33] dark:text-[#c9a96e]'
              : 'text-[#555555] dark:text-[#a1a1aa]'
          }`}
        >
          <BookOpen className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5">Leçon</span>
        </button>

        <button
          type="button"
          onClick={() => setRoute({ view: 'competencies' })}
          className={`flex flex-col items-center justify-center h-full text-[11px] font-medium cursor-pointer ${
            route.view === 'competencies'
              ? 'text-[#8f6e33] dark:text-[#c9a96e]'
              : 'text-[#555555] dark:text-[#a1a1aa]'
          }`}
        >
          <Award className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5">Bilan</span>
        </button>

        <button
          type="button"
          onClick={() => setRoute({ view: 'settings' })}
          className={`flex flex-col items-center justify-center h-full text-[11px] font-medium cursor-pointer ${
            route.view === 'settings'
              ? 'text-[#8f6e33] dark:text-[#c9a96e]'
              : 'text-[#555555] dark:text-[#a1a1aa]'
          }`}
        >
          <Settings className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5">Sauvegarde</span>
        </button>
      </nav>

      <OfflineIndicator />
    </div>
  );
}
