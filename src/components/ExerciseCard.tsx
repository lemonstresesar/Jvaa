import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
} from 'lucide-react';
import type {
  Exercise,
  FillBlankExercise,
  FindErrorExercise,
  OrderLinesExercise,
  PredictOutputExercise,
  QcmExercise,
  VsCodeChallengeExercise,
} from '../types/curriculum';
import type { ExerciseProgressEntry } from '../utils/progression';
import {
  evaluateFillBlank,
  evaluateFindError,
  evaluateOrderLines,
  evaluatePredictOutput,
  evaluateQcm,
  evaluateVsCodeChallenge,
  type VsCodeEvaluationResult,
} from '../utils/evaluator';
import { renderInlineCode } from '../utils/inlineCode';
import { CodeBlock } from './CodeBlock';

interface ExerciseCardProps {
  exercise: Exercise;
  indexNumber?: number;
  progressEntry?: ExerciseProgressEntry;
  onAttempt: (exerciseId: string, passed: boolean, revealedSolution?: boolean) => void;
}

const EXERCISE_TYPE_LABELS: Record<Exercise['type'], string> = {
  qcm: 'Choix multiple',
  fill_blank: 'Code à trous',
  order_lines: 'Remettre dans l’ordre',
  predict_output: 'Prédire la sortie',
  find_error: 'Trouver l’erreur',
  vscode_challenge: 'Défi VS Code',
};

function getExactAnswerLabel(exercise: Exercise): string {
  switch (exercise.type) {
    case 'qcm':
      return exercise.options[exercise.correctIndex] ?? '';
    case 'fill_blank':
      return exercise.blanks.map((b, i) => `Trou ${i + 1} : ${b.accepted[0]}`).join(' · ');
    case 'order_lines':
      return exercise.correctOrder.map((idx) => exercise.lines[idx]).join('\n');
    case 'predict_output':
      return exercise.acceptedOutputs[0] ?? '';
    case 'find_error':
      return `Ligne ${exercise.errorLineIndex + 1} → ${exercise.fixOptions[exercise.correctFixIndex]}`;
    case 'vscode_challenge':
      return 'Voir la solution commentée ci-dessous.';
  }
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  indexNumber,
  progressEntry,
  onAttempt,
}) => {
  const isPassed = Boolean(progressEntry?.passed);
  const attempts = progressEntry?.attempts ?? 0;
  const [sessionFails, setSessionFails] = useState(0);
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);

  // State per exercise type
  const [qcmChoice, setQcmChoice] = useState<number | null>(null);
  const [blankAnswers, setBlankAnswers] = useState<Record<string, string>>({});
  const [blankSlotsStatus, setBlankSlotsStatus] = useState<Record<string, boolean> | null>(null);

  const initialOrder = useMemo(
    () => (exercise.type === 'order_lines' ? exercise.lines.map((_, i) => i) : []),
    [exercise]
  );
  const [lineOrder, setLineOrder] = useState<number[]>(initialOrder);
  const [predictedText, setPredictedText] = useState('');
  const [selectedErrLine, setSelectedErrLine] = useState<number | null>(null);
  const [selectedFixIdx, setSelectedFixIdx] = useState<number | null>(null);
  const [findErrorFeedback, setFindErrorFeedback] = useState<{
    lineCorrect: boolean;
    fixCorrect: boolean;
  } | null>(null);

  const [vsOutputs, setVsOutputs] = useState<Record<string, string>>({});
  const [vsResult, setVsResult] = useState<VsCodeEvaluationResult | null>(null);

  const effectiveFails = Math.max(sessionFails, isPassed ? 0 : attempts);
  const showHint1 = !isPassed && effectiveFails >= 1;
  const showHint2 = !isPassed && effectiveFails >= 2;
  const showFullSolution = isPassed || effectiveFails >= 3;

  const canSubmit = (): boolean => {
    switch (exercise.type) {
      case 'qcm':
        return qcmChoice !== null;
      case 'fill_blank':
        return exercise.blanks.some((b) => (blankAnswers[b.id] ?? '').trim().length > 0);
      case 'order_lines':
        return lineOrder.length > 0;
      case 'predict_output':
        return predictedText.trim().length > 0;
      case 'find_error':
        return selectedErrLine !== null && selectedFixIdx !== null;
      case 'vscode_challenge':
        return exercise.tests.some((t) => (vsOutputs[t.id] ?? '').trim().length > 0);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let passed = false;

    switch (exercise.type) {
      case 'qcm': {
        passed = evaluateQcm(exercise as QcmExercise, qcmChoice);
        break;
      }
      case 'fill_blank': {
        const res = evaluateFillBlank(exercise as FillBlankExercise, blankAnswers);
        passed = res.passed;
        setBlankSlotsStatus(res.slotResults);
        break;
      }
      case 'order_lines': {
        passed = evaluateOrderLines(exercise as OrderLinesExercise, lineOrder);
        break;
      }
      case 'predict_output': {
        passed = evaluatePredictOutput(exercise as PredictOutputExercise, predictedText);
        break;
      }
      case 'find_error': {
        const res = evaluateFindError(
          exercise as FindErrorExercise,
          selectedErrLine,
          selectedFixIdx
        );
        passed = res.passed;
        setFindErrorFeedback({ lineCorrect: res.lineCorrect, fixCorrect: res.fixCorrect });
        break;
      }
      case 'vscode_challenge': {
        const res = evaluateVsCodeChallenge(exercise as VsCodeChallengeExercise, vsOutputs);
        passed = res.passed;
        setVsResult(res);
        break;
      }
    }

    setHasSubmittedOnce(true);
    if (!passed) {
      setSessionFails((prev) => prev + 1);
    }
    const willReveal = passed || effectiveFails + (passed ? 0 : 1) >= 3;
    onAttempt(exercise.id, passed, willReveal);
  };

  const handleResetInputs = () => {
    setQcmChoice(null);
    setBlankAnswers({});
    setBlankSlotsStatus(null);
    setLineOrder(initialOrder);
    setPredictedText('');
    setSelectedErrLine(null);
    setSelectedFixIdx(null);
    setFindErrorFeedback(null);
    setVsResult(null);
    setHasSubmittedOnce(false);
  };

  const moveLine = (pos: number, direction: -1 | 1) => {
    const target = pos + direction;
    if (target < 0 || target >= lineOrder.length) return;
    const copy = [...lineOrder];
    const tmp = copy[pos];
    copy[pos] = copy[target];
    copy[target] = tmp;
    setLineOrder(copy);
  };

  return (
    <article
      className={`rounded-xl border p-5 sm:p-6 transition-colors ${
        isPassed
          ? 'border-[#c9a96e] bg-[#c9a96e]/5 dark:bg-[#c9a96e]/8'
          : 'border-black/10 dark:border-white/12 bg-white dark:bg-[#0b0b0d]'
      }`}
    >
      {/* Clean unboxed metadata header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#555555] dark:text-[#a1a1aa]">
        <div className="flex items-center gap-2">
          {indexNumber !== undefined && (
            <span className="font-mono font-semibold text-[#111111] dark:text-[#f4f3ef] tabular-nums">
              Exercice {indexNumber}
            </span>
          )}
          {indexNumber !== undefined && <span aria-hidden="true">·</span>}
          <span>{EXERCISE_TYPE_LABELS[exercise.type]}</span>
        </div>

        <div className="flex items-center gap-2">
          {isPassed ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-[#8f6e33] dark:text-[#c9a96e]">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Réussi</span>
            </span>
          ) : attempts > 0 ? (
            <span className="tabular-nums">
              {attempts} {attempts > 1 ? 'essais' : 'essai'}
            </span>
          ) : (
            <span>À faire</span>
          )}
        </div>
      </div>

      <h3 className="mt-3 text-[16px] font-medium leading-relaxed text-[#111111] dark:text-[#f4f3ef]">
        {renderInlineCode(exercise.prompt)}
      </h3>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        {/* 1. QCM */}
        {exercise.type === 'qcm' && (
          <div className="space-y-3">
            {exercise.codeSnippet && (
              <CodeBlock code={exercise.codeSnippet} showLineNumbers={false} />
            )}
            <div className="space-y-2" role="radiogroup" aria-label={exercise.prompt}>
              {exercise.options.map((option, idx) => {
                const selected = qcmChoice === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setQcmChoice(idx)}
                    className={`w-full text-left rounded-lg border px-4 py-3 text-[14.5px] transition-colors flex items-start gap-3 min-h-[44px] cursor-pointer ${
                      selected
                        ? 'border-[#c9a96e] bg-[#c9a96e]/12 text-[#111111] dark:text-[#f4f3ef]'
                        : 'border-black/10 dark:border-white/12 text-[#111111] dark:text-[#f4f3ef] hover:border-black/25 dark:hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-mono ${
                        selected
                          ? 'border-[#c9a96e] bg-[#c9a96e] text-[#111111] font-semibold'
                          : 'border-black/25 dark:border-white/25 text-[#555555] dark:text-[#a1a1aa]'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-snug">{renderInlineCode(option)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. FILL BLANK */}
        {exercise.type === 'fill_blank' && (
          <div className="space-y-4">
            <pre className="rounded-lg border border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417] p-4 font-mono text-[13.5px] leading-7 overflow-x-auto text-[#111111] dark:text-[#f4f3ef]">
              {exercise.template}
            </pre>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {exercise.blanks.map((blank, idx) => {
                const slotOk = blankSlotsStatus?.[blank.id];
                return (
                  <div key={blank.id} className="space-y-1.5">
                    <label
                      htmlFor={`${exercise.id}-blank-${blank.id}`}
                      className="block text-xs font-medium text-[#555555] dark:text-[#a1a1aa]"
                    >
                      Trou ___{idx + 1}___
                    </label>
                    <input
                      id={`${exercise.id}-blank-${blank.id}`}
                      type="text"
                      autoComplete="off"
                      spellCheck={false}
                      value={blankAnswers[blank.id] ?? ''}
                      onChange={(e) =>
                        setBlankAnswers((prev) => ({ ...prev, [blank.id]: e.target.value }))
                      }
                      placeholder={blank.placeholder ?? 'Ta réponse'}
                      className={`w-full min-h-[44px] rounded-lg border px-3.5 py-2 font-mono text-sm bg-white dark:bg-[#0b0b0d] text-[#111111] dark:text-[#f4f3ef] focus:outline-none focus:ring-2 focus:ring-[#c9a96e] ${
                        slotOk === false
                          ? 'border-red-500/70'
                          : slotOk === true
                            ? 'border-[#c9a96e]'
                            : 'border-black/15 dark:border-white/15'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. ORDER LINES */}
        {exercise.type === 'order_lines' && (
          <div className="space-y-2">
            {lineOrder.map((lineIndex, position) => (
              <div
                key={`${lineIndex}-${position}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417] px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs text-[#888888] tabular-nums w-4 shrink-0">
                    {position + 1}.
                  </span>
                  <code className="font-mono text-[13px] text-[#111111] dark:text-[#f4f3ef] overflow-x-auto whitespace-pre">
                    {exercise.lines[lineIndex]}
                  </code>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveLine(position, -1)}
                    disabled={position === 0}
                    aria-label={`Monter la ligne ${position + 1}`}
                    className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-md border border-black/10 dark:border-white/12 bg-white dark:bg-[#0b0b0d] text-[#111111] dark:text-[#f4f3ef] disabled:opacity-30 hover:border-[#c9a96e] cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveLine(position, 1)}
                    disabled={position === lineOrder.length - 1}
                    aria-label={`Descendre la ligne ${position + 1}`}
                    className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-md border border-black/10 dark:border-white/12 bg-white dark:bg-[#0b0b0d] text-[#111111] dark:text-[#f4f3ef] disabled:opacity-30 hover:border-[#c9a96e] cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. PREDICT OUTPUT */}
        {exercise.type === 'predict_output' && (
          <div className="space-y-3">
            <CodeBlock code={exercise.code} filename="LectureCode.java" />
            <div>
              <label
                htmlFor={`${exercise.id}-predict`}
                className="block text-xs font-medium text-[#555555] dark:text-[#a1a1aa] mb-1.5"
              >
                Sortie exacte affichée en console (respecte les retours à la ligne)
              </label>
              <textarea
                id={`${exercise.id}-predict`}
                rows={3}
                spellCheck={false}
                value={predictedText}
                onChange={(e) => setPredictedText(e.target.value)}
                placeholder="Tape ici ce que le programme affiche..."
                className="w-full rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#0b0b0d] p-3 font-mono text-sm text-[#111111] dark:text-[#f4f3ef] focus:outline-none focus:ring-2 focus:ring-[#c9a96e]"
              />
            </div>
          </div>
        )}

        {/* 5. FIND ERROR */}
        {exercise.type === 'find_error' && (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-[#555555] dark:text-[#a1a1aa] mb-2">
                Étape 1 · Clique sur la ligne fautive :
              </p>
              <div className="rounded-lg border border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417] overflow-x-auto py-2">
                {exercise.lines.map((line, idx) => {
                  const selected = selectedErrLine === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedErrLine(idx)}
                      className={`w-full text-left flex items-center px-3 py-1.5 font-mono text-[13px] transition-colors min-h-[38px] cursor-pointer ${
                        selected
                          ? 'bg-[#c9a96e]/25 text-[#111111] dark:text-[#f4f3ef] font-medium'
                          : 'text-[#111111] dark:text-[#f4f3ef] hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <span className="w-7 text-right pr-3 text-[#888888] tabular-nums shrink-0">
                        {idx + 1}
                      </span>
                      <span className="whitespace-pre">{line}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-[#555555] dark:text-[#a1a1aa] mb-2">
                Étape 2 · Choisis la bonne correction pour cette ligne :
              </p>
              <div className="space-y-2" role="radiogroup" aria-label="Correction proposée">
                {exercise.fixOptions.map((fix, idx) => {
                  const selected = selectedFixIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSelectedFixIdx(idx)}
                      className={`w-full text-left rounded-lg border px-4 py-2.5 font-mono text-[13px] transition-colors min-h-[44px] overflow-x-auto whitespace-pre cursor-pointer ${
                        selected
                          ? 'border-[#c9a96e] bg-[#c9a96e]/12 text-[#111111] dark:text-[#f4f3ef]'
                          : 'border-black/10 dark:border-white/12 text-[#111111] dark:text-[#f4f3ef] hover:border-black/25 dark:hover:border-white/25'
                      }`}
                    >
                      {fix.trimStart()}
                    </button>
                  );
                })}
              </div>
            </div>

            {findErrorFeedback && !isPassed && hasSubmittedOnce && (
              <p className="text-xs text-[#555555] dark:text-[#a1a1aa]">
                Diagnostic :{' '}
                {findErrorFeedback.lineCorrect
                  ? 'Ligne repérée correctement'
                  : 'Mauvaise ligne sélectionnée'}
                {' · '}
                {findErrorFeedback.fixCorrect
                  ? 'Bonne correction'
                  : 'Correction à revoir'}
              </p>
            )}
          </div>
        )}

        {/* 6. VS CODE CHALLENGE */}
        {exercise.type === 'vscode_challenge' && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-medium text-[#555555] dark:text-[#a1a1aa] mb-2">
                1. Squelette à copier dans VS Code ({exercise.filename})
              </p>
              <CodeBlock
                code={exercise.skeletonCode}
                filename={exercise.filename}
                language="java"
              />
            </div>

            <div>
              <p className="text-xs font-medium text-[#555555] dark:text-[#a1a1aa] mb-2">
                2. Tableau des tests attendus (Entrées → Sortie console attendue)
              </p>
              <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/12">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417]">
                      <th className="px-4 py-2.5 font-semibold">Jeu d’essai</th>
                      <th className="px-4 py-2.5 font-semibold">Entrées clavier</th>
                      <th className="px-4 py-2.5 font-semibold">Sortie attendue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/8 dark:divide-white/10">
                    {exercise.tests.map((testCase) => (
                      <tr key={testCase.id}>
                        <td className="px-4 py-3 text-xs font-medium text-[#8f6e33] dark:text-[#c9a96e] align-top">
                          {testCase.label}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs whitespace-pre align-top">
                          {testCase.input}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs whitespace-pre align-top">
                          {testCase.expectedOutput}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-medium text-[#555555] dark:text-[#a1a1aa]">
                3. Lance ton programme dans VS Code et colle ici la sortie de ta console pour chaque test :
              </p>
              {exercise.tests.map((testCase) => (
                <div key={testCase.id} className="space-y-1.5">
                  <label
                    htmlFor={`${exercise.id}-vs-${testCase.id}`}
                    className="block text-xs font-medium text-[#111111] dark:text-[#f4f3ef]"
                  >
                    Sortie obtenue pour : {testCase.label}
                  </label>
                  <textarea
                    id={`${exercise.id}-vs-${testCase.id}`}
                    rows={Math.max(2, testCase.expectedOutput.split('\n').length)}
                    spellCheck={false}
                    value={vsOutputs[testCase.id] ?? ''}
                    onChange={(e) =>
                      setVsOutputs((prev) => ({ ...prev, [testCase.id]: e.target.value }))
                    }
                    placeholder="Colle ici le texte affiché par ta console VS Code..."
                    className="w-full rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#0b0b0d] p-3 font-mono text-xs leading-6 text-[#111111] dark:text-[#f4f3ef] focus:outline-none focus:ring-2 focus:ring-[#c9a96e]"
                  />
                </div>
              ))}
            </div>

            {/* Diff ligne par ligne */}
            {vsResult && (
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#111111] dark:text-[#f4f3ef]">
                  Comparaison ligne par ligne (Attendu / Obtenu)
                </p>
                {vsResult.testResults.map((res) => (
                  <div
                    key={res.testId}
                    className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/12"
                  >
                    <div className="flex items-center justify-between px-4 py-2 bg-[#f8f7f4] dark:bg-[#141417] border-b border-black/8 dark:border-white/10 text-xs">
                      <span className="font-medium">{res.label}</span>
                      <span
                        className={
                          res.comparison.passed
                            ? 'font-semibold text-[#8f6e33] dark:text-[#c9a96e]'
                            : 'font-semibold text-red-700 dark:text-red-400'
                        }
                      >
                        {res.comparison.passed ? 'Conforme' : 'Différences détectées'}
                      </span>
                    </div>
                    <table className="w-full text-left text-xs font-mono border-collapse">
                      <thead>
                        <tr className="border-b border-black/8 dark:border-white/10 text-[#555555] dark:text-[#a1a1aa]">
                          <th className="px-3 py-2 w-12">Ligne</th>
                          <th className="px-3 py-2">Attendu</th>
                          <th className="px-3 py-2">Obtenu</th>
                          <th className="px-3 py-2 w-24">État</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/6 dark:divide-white/8">
                        {res.comparison.diffs.map((diff) => (
                          <tr key={diff.lineNumber}>
                            <td className="px-3 py-2 tabular-nums text-[#888888]">
                              {diff.lineNumber}
                            </td>
                            <td className="px-3 py-2 whitespace-pre">
                              {diff.expected || '—'}
                            </td>
                            <td className="px-3 py-2 whitespace-pre">
                              {diff.actual || '—'}
                            </td>
                            <td className="px-3 py-2 font-sans font-medium">
                              {diff.status === 'match' && (
                                <span className="text-[#8f6e33] dark:text-[#c9a96e]">Identique</span>
                              )}
                              {diff.status === 'mismatch' && (
                                <span className="text-red-700 dark:text-red-400">Différent</span>
                              )}
                              {diff.status === 'missing' && (
                                <span className="text-red-700 dark:text-red-400">Manquant</span>
                              )}
                              {diff.status === 'extra' && (
                                <span className="text-amber-700 dark:text-amber-400">En trop</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={!canSubmit()}
            className="min-h-[44px] rounded-lg bg-[#c9a96e] px-5 py-2 text-sm font-semibold text-[#111111] transition-opacity hover:opacity-90 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
          >
            {exercise.type === 'vscode_challenge' ? 'Comparer ma sortie' : 'Vérifier'}
          </button>

          {hasSubmittedOnce && !isPassed && (
            <button
              type="button"
              onClick={handleResetInputs}
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-lg border border-black/15 dark:border-white/15 px-4 py-2 text-sm font-medium text-[#111111] dark:text-[#f4f3ef] hover:border-[#c9a96e] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Réessayer</span>
            </button>
          )}
        </div>
      </form>

      {/* Progressive feedback & hints */}
      {!isPassed && effectiveFails > 0 && (
        <div className="mt-5 space-y-3 border-t border-black/8 dark:border-white/10 pt-4">
          <div className="flex items-center gap-2 text-sm font-medium text-red-700 dark:text-red-400">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Pas tout à fait — voici de l’aide pour corriger (essai {effectiveFails}) :
            </span>
          </div>

          {showHint1 && (
            <div className="rounded-lg border border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417] p-3.5 text-sm">
              <p className="inline-flex items-center gap-1.5 font-semibold text-[#8f6e33] dark:text-[#c9a96e]">
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>Indice 1</span>
              </p>
              <p className="mt-1 text-[#111111] dark:text-[#f4f3ef]">
                {renderInlineCode(exercise.hint1)}
              </p>
            </div>
          )}

          {showHint2 && (
            <div className="rounded-lg border border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417] p-3.5 text-sm">
              <p className="inline-flex items-center gap-1.5 font-semibold text-[#8f6e33] dark:text-[#c9a96e]">
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>Indice 2</span>
              </p>
              <p className="mt-1 text-[#111111] dark:text-[#f4f3ef]">
                {renderInlineCode(exercise.hint2)}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Full explained solution (after success OR after 3 failed attempts) */}
      {showFullSolution && (
        <div className="mt-5 space-y-3 border-t border-black/8 dark:border-white/10 pt-4">
          {exercise.type !== 'vscode_challenge' && (
            <div className="rounded-lg border border-[#c9a96e]/50 bg-[#c9a96e]/10 p-4 text-sm space-y-2">
              <p className="font-semibold text-[#111111] dark:text-[#f4f3ef]">
                {isPassed ? 'Explication de la réponse' : 'Bonne réponse expliquée'}
              </p>
              {!isPassed && (
                <pre className="font-mono text-xs bg-white dark:bg-[#0b0b0d] rounded p-2.5 border border-black/10 dark:border-white/12 overflow-x-auto">
                  {getExactAnswerLabel(exercise)}
                </pre>
              )}
              <p className="text-[#111111] dark:text-[#f4f3ef] leading-relaxed">
                {renderInlineCode(exercise.explanation)}
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-[#8f6e33] dark:text-[#c9a96e]">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Renvoi dans le cours : {exercise.lessonRef}</span>
              </p>
            </div>
          )}

          {exercise.type === 'vscode_challenge' && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#111111] dark:text-[#f4f3ef]">
                Solution commentée ({exercise.filename})
              </p>
              <CodeBlock
                code={exercise.solutionCode}
                filename={`Solution — ${exercise.filename}`}
                language="java"
              />
              <p className="text-sm text-[#555555] dark:text-[#a1a1aa] leading-relaxed">
                {renderInlineCode(exercise.solutionExplanation)}
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-[#8f6e33] dark:text-[#c9a96e]">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Renvoi dans le cours : {exercise.lessonRef}</span>
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  );
};
