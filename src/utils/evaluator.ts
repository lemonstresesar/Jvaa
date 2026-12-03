import type {
  FillBlankExercise,
  FindErrorExercise,
  OrderLinesExercise,
  PredictOutputExercise,
  QcmExercise,
  VsCodeChallengeExercise,
} from '../types/curriculum';

export interface LineDiff {
  lineNumber: number;
  expected: string;
  actual: string;
  status: 'match' | 'mismatch' | 'missing' | 'extra';
}

export interface ConsoleComparisonResult {
  passed: boolean;
  diffs: LineDiff[];
}

export interface VsCodeEvaluationResult {
  passed: boolean;
  testResults: {
    testId: string;
    label: string;
    comparison: ConsoleComparisonResult;
  }[];
}

export function normalizeBlankAnswer(value: string, caseInsensitive = false): string {
  const noSpaces = value.replace(/\s+/g, '');
  return caseInsensitive ? noSpaces.toLowerCase() : noSpaces;
}

export function evaluateQcm(exercise: QcmExercise, selectedIndex: number | null): boolean {
  if (selectedIndex === null) return false;
  return selectedIndex === exercise.correctIndex;
}

export function evaluateFillBlank(
  exercise: FillBlankExercise,
  answers: Record<string, string>
): { passed: boolean; slotResults: Record<string, boolean> } {
  const slotResults: Record<string, boolean> = {};
  let allPassed = true;

  for (const blank of exercise.blanks) {
    const raw = answers[blank.id] ?? '';
    const normalizedUser = normalizeBlankAnswer(raw, blank.caseInsensitive);
    const matched =
      normalizedUser.length > 0 &&
      blank.accepted.some(
        (acceptedOption) =>
          normalizeBlankAnswer(acceptedOption, blank.caseInsensitive) === normalizedUser
      );
    slotResults[blank.id] = matched;
    if (!matched) {
      allPassed = false;
    }
  }

  return { passed: allPassed, slotResults };
}

export function evaluateOrderLines(
  exercise: OrderLinesExercise,
  selectedOrder: number[]
): boolean {
  if (selectedOrder.length !== exercise.correctOrder.length) return false;

  for (let i = 0; i < exercise.correctOrder.length; i++) {
    const expectedLine = (exercise.lines[exercise.correctOrder[i]] ?? '').trim();
    const actualLine = (exercise.lines[selectedOrder[i]] ?? '').trim();
    if (expectedLine !== actualLine) {
      return false;
    }
  }
  return true;
}

export function normalizeConsoleText(text: string): string[] {
  const normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = normalized.split('\n').map((line) => line.replace(/\s+$/g, ''));

  while (lines.length > 0 && lines[0].trim() === '') {
    lines.shift();
  }
  while (lines.length > 0 && lines[lines.length - 1].trim() === '') {
    lines.pop();
  }
  return lines;
}

export function evaluatePredictOutput(
  exercise: PredictOutputExercise,
  userOutput: string
): boolean {
  const actualLines = normalizeConsoleText(userOutput);
  if (actualLines.length === 0) return false;
  const actualJoined = actualLines.join('\n');

  return exercise.acceptedOutputs.some((accepted) => {
    const expectedJoined = normalizeConsoleText(accepted).join('\n');
    return expectedJoined === actualJoined;
  });
}

export function evaluateFindError(
  exercise: FindErrorExercise,
  selectedLineIndex: number | null,
  selectedFixIndex: number | null
): { passed: boolean; lineCorrect: boolean; fixCorrect: boolean } {
  const lineCorrect = selectedLineIndex === exercise.errorLineIndex;
  const fixCorrect = selectedFixIndex === exercise.correctFixIndex;
  return {
    passed: lineCorrect && fixCorrect,
    lineCorrect,
    fixCorrect,
  };
}

export function compareConsoleLines(expected: string, actual: string): ConsoleComparisonResult {
  const expectedLines = normalizeConsoleText(expected);
  const actualLines = normalizeConsoleText(actual);

  if (actualLines.length === 0) {
    return {
      passed: false,
      diffs: expectedLines.map((exp, idx) => ({
        lineNumber: idx + 1,
        expected: exp,
        actual: '',
        status: 'missing',
      })),
    };
  }

  const maxLen = Math.max(expectedLines.length, actualLines.length);
  const diffs: LineDiff[] = [];
  let passed = expectedLines.length === actualLines.length;

  for (let i = 0; i < maxLen; i++) {
    const exp = expectedLines[i];
    const act = actualLines[i];

    if (exp === undefined) {
      passed = false;
      diffs.push({
        lineNumber: i + 1,
        expected: '',
        actual: act ?? '',
        status: 'extra',
      });
    } else if (act === undefined) {
      passed = false;
      diffs.push({
        lineNumber: i + 1,
        expected: exp,
        actual: '',
        status: 'missing',
      });
    } else if (exp === act) {
      diffs.push({
        lineNumber: i + 1,
        expected: exp,
        actual: act,
        status: 'match',
      });
    } else {
      passed = false;
      diffs.push({
        lineNumber: i + 1,
        expected: exp,
        actual: act,
        status: 'mismatch',
      });
    }
  }

  return { passed, diffs };
}

export function evaluateVsCodeChallenge(
  exercise: VsCodeChallengeExercise,
  outputsByTestId: Record<string, string>
): VsCodeEvaluationResult {
  const testResults = exercise.tests.map((testCase) => {
    const actual = outputsByTestId[testCase.id] ?? '';
    const comparison = compareConsoleLines(testCase.expectedOutput, actual);
    return {
      testId: testCase.id,
      label: testCase.label,
      comparison,
    };
  });

  const passed =
    testResults.length > 0 && testResults.every((result) => result.comparison.passed);

  return { passed, testResults };
}
