import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areMiniProjectsUnlocked,
  createEmptyProgress,
  getLevelStats,
  isCompetencyAchieved,
  isLevelUnlocked,
  parseAndValidateProgress,
  recordExerciseAttempt,
  serializeProgress,
} from './progression';
import type { Competency, Level } from '../types/curriculum';

function makeDummyLevels(): Level[] {
  const mkQcm = (id: string) => ({
    id,
    type: 'qcm' as const,
    prompt: 'Q',
    options: ['A', 'B'],
    correctIndex: 0,
    hint1: 'h1',
    hint2: 'h2',
    explanation: 'e',
    lessonRef: '1.1',
  });

  return [
    {
      id: 'n1',
      number: 1,
      title: 'Niveau 1',
      subtitle: 'Atelier',
      objective: 'Obj 1',
      status: 'available',
      lessons: [
        {
          id: 'l1-1',
          number: '1.1',
          title: 'L1',
          mainConcept: 'C1',
          why: 'W',
          explanation: [],
          codeExample: { title: 'T', filename: 'A.java', language: 'java', code: '', lineByLine: [] },
          exercises: [mkQcm('ex1'), mkQcm('ex2'), mkQcm('ex3')],
        },
        {
          id: 'l1-2',
          number: '1.2',
          title: 'L2',
          mainConcept: 'C2',
          why: 'W',
          explanation: [],
          codeExample: { title: 'T', filename: 'B.java', language: 'java', code: '', lineByLine: [] },
          exercises: [mkQcm('ex4'), mkQcm('ex5'), mkQcm('ex6')],
        },
      ],
      miniProjects: [
        {
          id: 'mp1',
          number: '1.1',
          title: 'MP1',
          summary: 'S',
          competencies: [],
          challenge: {
            id: 'mp1-c',
            type: 'vscode_challenge',
            title: 'MP1',
            prompt: 'P',
            filename: 'M.java',
            skeletonCode: '',
            tests: [{ id: 't1', label: 'T1', input: '-', expectedOutput: 'OK' }],
            hint1: 'h1',
            hint2: 'h2',
            explanation: 'e',
            solutionCode: 's',
            solutionExplanation: 'se',
            lessonRef: '1.1',
          },
        },
      ],
    },
    {
      id: 'n2',
      number: 2,
      title: 'Niveau 2',
      subtitle: 'Types',
      objective: 'Obj 2',
      status: 'available',
      lessons: [],
      miniProjects: [],
    },
    {
      id: 'n4',
      number: 4,
      title: 'Niveau 4',
      subtitle: 'Boucles',
      objective: 'Obj 4',
      status: 'coming_soon',
      lessons: [],
      miniProjects: [],
    },
  ];
}

test('Level locking requires >= 70% exercises succeeded in previous level and keeps coming_soon locked', () => {
  const levels = makeDummyLevels();
  let progress = createEmptyProgress();

  assert.equal(isLevelUnlocked(0, levels, progress), true);
  assert.equal(isLevelUnlocked(1, levels, progress), false);
  assert.equal(isLevelUnlocked(2, levels, progress), false);
  assert.equal(areMiniProjectsUnlocked(levels[0], progress), false);

  // Pass 4 out of 7 exercises in level 1 (57%) -> still < 70%, level 2 locked
  progress = recordExerciseAttempt(progress, 'ex1', true);
  progress = recordExerciseAttempt(progress, 'ex2', true);
  progress = recordExerciseAttempt(progress, 'ex3', true);
  progress = recordExerciseAttempt(progress, 'ex4', true);
  assert.equal(getLevelStats(levels[0], progress).scorePercent, 57);
  assert.equal(isLevelUnlocked(1, levels, progress), false);
  assert.equal(areMiniProjectsUnlocked(levels[0], progress), false);

  // Pass 1 more in lesson 1.2 (2/3 = 67%, still < 70%) -> mini-projects still locked
  progress = recordExerciseAttempt(progress, 'ex5', true);
  assert.equal(getLevelStats(levels[0], progress).scorePercent, 71);
  assert.equal(areMiniProjectsUnlocked(levels[0], progress), false);
  assert.equal(isLevelUnlocked(1, levels, progress), true);

  // Pass ex6 (3/3 in l1-2 = 100%) -> all lessons completed -> mini-projects unlocked
  progress = recordExerciseAttempt(progress, 'ex6', true);
  assert.equal(areMiniProjectsUnlocked(levels[0], progress), true);
});

test('JSON serialization and validation round-trips progress and rejects invalid payloads', () => {
  let progress = createEmptyProgress('dark', 'linux');
  progress = recordExerciseAttempt(progress, 'ex1', true);
  const raw = serializeProgress(progress);
  const restored = parseAndValidateProgress(raw);

  assert.equal(restored.theme, 'dark');
  assert.equal(restored.osPreference, 'linux');
  assert.equal(restored.exercises['ex1']?.passed, true);
  assert.throws(() => parseAndValidateProgress('{"version": 999}'));
});

test('Competency auto-check validates based on required lessons and projects', () => {
  const levels = makeDummyLevels();
  const comp: Competency = {
    id: 'c1',
    category: 'conversion',
    title: 'Test comp',
    description: 'Desc',
    levelNumber: 1,
    requiredLessonIds: ['l1-1'],
    requiredProjectIds: ['mp1'],
  };

  let progress = createEmptyProgress();
  assert.equal(isCompetencyAchieved(comp, levels, progress), false);

  progress = recordExerciseAttempt(progress, 'ex1', true);
  progress = recordExerciseAttempt(progress, 'ex2', true);
  progress = recordExerciseAttempt(progress, 'ex3', true);
  assert.equal(isCompetencyAchieved(comp, levels, progress), false);

  progress = recordExerciseAttempt(progress, 'mp1-c', true);
  assert.equal(isCompetencyAchieved(comp, levels, progress), true);
});
