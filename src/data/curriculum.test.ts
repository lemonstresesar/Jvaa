import test from 'node:test';
import assert from 'node:assert/strict';
import { curriculumLevels } from './curriculum';
import { competencies } from './competencies';

test('Curriculum contains 8 levels, with levels 1-6 fully authored and 7-8 planned', () => {
  assert.equal(curriculumLevels.length, 8);
  for (let i = 0; i < 6; i++) {
    assert.equal(curriculumLevels[i].status, 'available');
    assert.ok(curriculumLevels[i].lessons.length >= 4);
    assert.ok(curriculumLevels[i].miniProjects.length >= 1);
  }
  for (let i = 6; i < 8; i++) {
    assert.equal(curriculumLevels[i].status, 'coming_soon');
    assert.ok((curriculumLevels[i].plannedLessons?.length ?? 0) >= 4);
  }
});

test('Every authored lesson has 6 exercises, unique IDs, hints, explanation, and C’est-à-dire reformulations', () => {
  const seenIds = new Set<string>();

  for (const level of curriculumLevels.slice(0, 6)) {
    for (const lesson of level.lessons) {
      assert.ok(lesson.why.length > 10, `Missing why in ${lesson.id}`);
      assert.ok(
        lesson.exercises.length >= 6 && lesson.exercises.length <= 8,
        `Lesson ${lesson.id} must have 6-8 exercises`
      );

      const cEstADireCount = lesson.explanation.filter(
        (b) => b.kind === 'c_est_a_dire'
      ).length;
      assert.ok(
        cEstADireCount >= 2,
        `Lesson ${lesson.id} should have at least 2 C'est-à-dire blocks, got ${cEstADireCount}`
      );

      for (const ex of lesson.exercises) {
        assert.equal(seenIds.has(ex.id), false, `Duplicate exercise id ${ex.id}`);
        seenIds.add(ex.id);
        assert.ok(ex.hint1.length > 0, `Missing hint1 on ${ex.id}`);
        assert.ok(ex.hint2.length > 0, `Missing hint2 on ${ex.id}`);
        assert.ok(ex.explanation.length > 0, `Missing explanation on ${ex.id}`);
        assert.ok(ex.lessonRef.length > 0, `Missing lessonRef on ${ex.id}`);
      }
    }

    for (const mp of level.miniProjects) {
      assert.equal(seenIds.has(mp.challenge.id), false, `Duplicate project id ${mp.challenge.id}`);
      seenIds.add(mp.challenge.id);
      assert.ok(mp.challenge.tests.length >= 1);
      assert.ok(mp.challenge.solutionCode.length > 10);
    }
  }

  assert.ok(competencies.length >= 10);
});
