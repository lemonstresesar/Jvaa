import test from 'node:test';
import assert from 'node:assert/strict';
import {
  compareConsoleLines,
  evaluateFillBlank,
  evaluateFindError,
  evaluateOrderLines,
  evaluatePredictOutput,
  evaluateQcm,
  evaluateVsCodeChallenge,
} from './evaluator';
import type {
  FillBlankExercise,
  FindErrorExercise,
  OrderLinesExercise,
  PredictOutputExercise,
  QcmExercise,
  VsCodeChallengeExercise,
} from '../types/curriculum';

test('QCM evaluation accepts exact option index and rejects others', () => {
  const qcm: QcmExercise = {
    id: 'q1',
    type: 'qcm',
    prompt: 'Quel mot-clé ?',
    options: ['var', 'int', 'num'],
    correctIndex: 1,
    hint1: 'Indice 1',
    hint2: 'Indice 2',
    explanation: 'int déclare un entier.',
    lessonRef: 'Leçon 2.1',
  };

  assert.equal(evaluateQcm(qcm, 1), true);
  assert.equal(evaluateQcm(qcm, 0), false);
  assert.equal(evaluateQcm(qcm, null), false);
});

test('Fill-in-the-blank ignores whitespace and supports multiple accepted answers', () => {
  const fill: FillBlankExercise = {
    id: 'f1',
    type: 'fill_blank',
    prompt: 'Complète la ligne.',
    template: '___1___ prix = 500___2___',
    blanks: [
      { id: '1', accepted: ['int', 'long'] },
      { id: '2', accepted: [';'] },
    ],
    hint1: 'Type entier',
    hint2: 'Point-virgule',
    explanation: 'int ou long convient ici.',
    lessonRef: 'Leçon 2.1',
  };

  const resOk = evaluateFillBlank(fill, { '1': '  long  ', '2': ' ; ' });
  assert.equal(resOk.passed, true);

  const resCase = evaluateFillBlank(fill, { '1': 'INT', '2': ';' });
  assert.equal(resCase.passed, false);
  assert.equal(resCase.slotResults['1'], false);
  assert.equal(resCase.slotResults['2'], true);
});

test('Order lines compares line text so duplicate closing braces match properly', () => {
  const order: OrderLinesExercise = {
    id: 'o1',
    type: 'order_lines',
    prompt: 'Remets dans l’ordre.',
    lines: [
      '}',
      'public class Test {',
      '  public static void main(String[] args) {',
      '    System.out.println("Bonjour");',
      '  }',
    ],
    correctOrder: [1, 2, 3, 4, 0],
    hint1: 'Commence par class',
    hint2: 'Termine par }',
    explanation: 'Structure standard.',
    lessonRef: 'Leçon 1.4',
  };

  assert.equal(evaluateOrderLines(order, [1, 2, 3, 4, 0]), true);
  assert.equal(evaluateOrderLines(order, [1, 3, 2, 4, 0]), false);
});

test('Predict output normalizes CRLF and trailing spaces', () => {
  const predict: PredictOutputExercise = {
    id: 'p1',
    type: 'predict_output',
    prompt: 'Que s’affiche-t-il ?',
    code: 'System.out.println(5 / 2);',
    acceptedOutputs: ['2'],
    hint1: 'Division entière',
    hint2: 'Partie décimale coupée',
    explanation: '5 / 2 donne 2.',
    lessonRef: 'Leçon 2.2',
  };

  assert.equal(evaluatePredictOutput(predict, '2  \r\n'), true);
  assert.equal(evaluatePredictOutput(predict, '2.5'), false);
});

test('Find error verifies both faulty line and fix option', () => {
  const err: FindErrorExercise = {
    id: 'e1',
    type: 'find_error',
    prompt: 'Trouve la ligne fautive.',
    lines: ['int a = 10;', 'System.out.println(a)'],
    errorLineIndex: 1,
    fixOptions: [
      'System.out.println(a);',
      'System.out.println("a");',
      'int a == 10;',
    ],
    correctFixIndex: 0,
    hint1: 'Ponctuation',
    hint2: 'Ligne 2',
    explanation: 'Il manque ;',
    lessonRef: 'Leçon 1.5',
  };

  assert.deepEqual(evaluateFindError(err, 1, 0), {
    passed: true,
    lineCorrect: true,
    fixCorrect: true,
  });
  assert.deepEqual(evaluateFindError(err, 1, 2), {
    passed: false,
    lineCorrect: true,
    fixCorrect: false,
  });
});

test('Console line-by-line diff detects match, mismatch, missing, and extra lines', () => {
  const match = compareConsoleLines('Ligne 1\nLigne 2', 'Ligne 1  \r\nLigne 2\n');
  assert.equal(match.passed, true);
  assert.equal(match.diffs.every((d) => d.status === 'match'), true);

  const mismatch = compareConsoleLines('Total : 1500 FCFA\nMerci', 'Total : 1500\nMerci\nExtra');
  assert.equal(mismatch.passed, false);
  assert.equal(mismatch.diffs[0].status, 'mismatch');
  assert.equal(mismatch.diffs[1].status, 'match');
  assert.equal(mismatch.diffs[2].status, 'extra');

  const challenge: VsCodeChallengeExercise = {
    id: 'v1',
    type: 'vscode_challenge',
    title: 'Défi test',
    prompt: 'Teste',
    filename: 'Test.java',
    skeletonCode: 'class Test {}',
    tests: [
      { id: 't1', label: 'Cas 1', input: '10', expectedOutput: '10 FCFA' },
      { id: 't2', label: 'Cas 2', input: '20', expectedOutput: '20 FCFA' },
    ],
    hint1: 'h1',
    hint2: 'h2',
    explanation: 'exp',
    solutionCode: 'sol',
    solutionExplanation: 'solexp',
    lessonRef: 'Leçon 2.1',
  };

  assert.equal(
    evaluateVsCodeChallenge(challenge, { t1: '10 FCFA', t2: '20 FCFA' }).passed,
    true
  );
  assert.equal(
    evaluateVsCodeChallenge(challenge, { t1: '10 FCFA', t2: '25 FCFA' }).passed,
    false
  );
});
