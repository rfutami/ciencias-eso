'use client';

import { useRef, useState } from 'react';
import type { ExerciseInstance, StepAttemptRecord } from '@/types/exercise';
import { validateStepAnswer } from '@/lib/math-validator';
import { recordExerciseAttempt } from '@/lib/store/family-store';
import MathText from './MathText';
import MathInputBar from './MathInputBar';
import VisualCanvas from './VisualCanvas';

interface StepState {
  status: 'locked' | 'active' | 'done';
  userInput: string;
  userUnit: string;
  showHint: boolean;
  showExplanation: boolean;
  failedAttempts: number;
  usedHint: boolean;
  usedExplanation: boolean;
  errorMsg: string | null;
}

export interface StepSolverProps {
  exercise: ExerciseInstance;
  studentId: string;
  onCompleted?: (earnedStar: boolean) => void;
  onStepChange?: (stepIndex: number) => void;
  hideVisual?: boolean;
}

function computeDurationSeconds(startMs: number): number {
  return Math.max(1, Math.round((Date.now() - startMs) / 1000));
}

export default function StepSolver({
  exercise,
  studentId,
  onCompleted,
  onStepChange,
  hideVisual = false,
}: StepSolverProps) {
  const [stepStates, setStepStates] = useState<StepState[]>(() =>
    exercise.steps.map((step, i) => ({
      status: i === 0 ? 'active' : 'locked',
      userInput: '',
      userUnit: step.inputType === 'value_with_unit' ? (step.unit ?? '') : '',
      showHint: false,
      showExplanation: false,
      failedAttempts: 0,
      usedHint: false,
      usedExplanation: false,
      errorMsg: null,
    }))
  );
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [finished, setFinished] = useState(false);
  const [earnedStar, setEarnedStar] = useState(false);
  const [exerciseStartMs] = useState(() => Date.now());
  const finishedRef = useRef(false);

  function updateStep(idx: number, patch: Partial<StepState>) {
    setStepStates((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  }

  function finish() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const stepsLog: StepAttemptRecord[] = exercise.steps.map((step, i) => ({
      stepNumber: step.stepNumber,
      failedAttempts: stepStates[i].failedAttempts,
      usedHint: stepStates[i].usedHint,
      usedExplanation: stepStates[i].usedExplanation,
      errorTag: step.errorTag,
    }));
    const star = stepStates.every((s) => !s.usedExplanation);
    const durationSeconds = computeDurationSeconds(exerciseStartMs);
    recordExerciseAttempt({
      studentId,
      subjectId: exercise.subjectId,
      courseId: exercise.courseId,
      topicId: exercise.topicId,
      level: exercise.level,
      completed: true,
      earnedStar: star,
      durationSeconds,
      stepsLog,
    });
    setEarnedStar(star);
    setFinished(true);
    onCompleted?.(star);
  }

  function handleValidate(idx: number) {
    const step = exercise.steps[idx];
    const st = stepStates[idx];
    if (st.status !== 'active') return;
    const correct = validateStepAnswer(st.userInput, step.expectedAnswers, step.unit, step.inputType, st.userUnit);
    if (!correct) {
      updateStep(idx, {
        failedAttempts: st.failedAttempts + 1,
        errorMsg: 'Esa no es la respuesta correcta. Revisa los signos o pide una pista 💡',
      });
      return;
    }
    if (idx >= exercise.steps.length - 1) {
      updateStep(idx, { status: 'done', errorMsg: null });
      onStepChange?.(idx);
      finish();
      return;
    }
    setStepStates((prev) =>
      prev.map((s, i) => {
        if (i === idx) return { ...s, status: 'done', errorMsg: null };
        if (i === idx + 1) return { ...s, status: 'active' };
        return s;
      })
    );
    setCurrentStepIdx(idx + 1);
    onStepChange?.(idx + 1);
  }

  function handleHint(idx: number) {
    updateStep(idx, { showHint: true, usedHint: true, errorMsg: null });
  }

  function handleExplanation(idx: number) {
    const step = exercise.steps[idx];
    updateStep(idx, {
      showExplanation: true,
      usedExplanation: true,
      userInput: step.expectedAnswers[0] ?? '',
      userUnit: step.unit ?? '',
      errorMsg: null,
    });
  }

  if (finished) {
    return (
      <div className="rounded-xl bg-slate-800 border border-slate-700 p-6 text-center space-y-3">
        <h3 className="text-xl font-bold text-emerald-400">¡Ejercicio completado!</h3>
        {earnedStar ? (
          <p className="text-slate-200">⭐ ¡Estrella conseguida! Completaste todos los pasos sin usar la explicación.</p>
        ) : (
          <p className="text-slate-300">Completado sin estrella: usaste la explicación en algún paso. ¡Inténtalo de nuevo!</p>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4 space-y-2">
        <h2 className="text-lg font-semibold text-sky-300">{exercise.title}</h2>
        <p className="text-slate-200">
          <MathText text={exercise.statementLatex} />
        </p>
      </div>
      {hideVisual ? null : (
        <VisualCanvas visualSpec={exercise.visualSpec} stepIndex={currentStepIdx} totalSteps={exercise.steps.length} />
      )}
      <ol className="space-y-3 list-none">
        {exercise.steps.map((step, idx) => {
          const st = stepStates[idx];
          if (st.status === 'locked') {
            return (
              <li key={step.stepNumber} className="rounded-xl bg-slate-800/40 border border-slate-700 px-4 py-3 text-slate-400">
                🔒 Paso {step.stepNumber}
              </li>
            );
          }
          if (st.status === 'done') {
            return (
              <li key={step.stepNumber} className="rounded-xl bg-slate-800/40 border border-emerald-800/60 px-4 py-3 text-emerald-400 font-semibold">
                ✓ Paso {step.stepNumber}
              </li>
            );
          }
          return (
            <li key={step.stepNumber} className="rounded-xl bg-slate-800 border border-sky-700/50 p-4 space-y-3">
              <p className="text-sky-300 font-semibold">Paso {step.stepNumber}</p>
              <p className="text-slate-200">
                <MathText text={step.instruction} />
              </p>
              <p className="text-slate-300 font-mono">
                <MathText text={step.expressionTemplateLatex} />
              </p>
              {step.inputType === 'choice' && Array.isArray(step.choices) ? (
                <div className="flex flex-wrap gap-2">
                  {step.choices.map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => updateStep(idx, { userInput: choice, errorMsg: null })}
                      className={`rounded-lg border px-3 py-2 text-sm ${
                        st.userInput === choice
                          ? 'bg-sky-600 border-sky-500 text-white'
                          : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-sky-600'
                      }`}
                    >
                      <MathText text={choice} />
                    </button>
                  ))}
                </div>
              ) : (
                <MathInputBar
                  value={st.userInput}
                  onChange={(v) => updateStep(idx, { userInput: v, errorMsg: null })}
                  onEnter={() => handleValidate(idx)}
                  inputType={step.inputType}
                  unit={step.unit}
                  unitOptions={step.unitOptions}
                  unitValue={st.userUnit}
                  onUnitChange={(u) => updateStep(idx, { userUnit: u, errorMsg: null })}
                  placeholder={step.inputType === 'multi_value' ? 'Separa valores con ; o ,' : undefined}
                />
              )}
              {st.errorMsg ? <p className="text-rose-400 text-sm font-medium">{st.errorMsg}</p> : null}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleValidate(idx)}
                  className="rounded-lg bg-sky-600 hover:bg-sky-500 px-4 py-2 font-semibold text-white"
                >
                  Validar paso
                </button>
                {!st.showHint ? (
                  <button
                    type="button"
                    onClick={() => handleHint(idx)}
                    className="rounded-lg bg-slate-900 border border-slate-700 hover:border-amber-500 px-3 py-2 text-slate-200"
                  >
                    💡 Pista
                  </button>
                ) : null}
                {!st.showExplanation ? (
                  <button
                    type="button"
                    onClick={() => handleExplanation(idx)}
                    className="rounded-lg bg-slate-900 border border-slate-700 hover:border-emerald-500 px-3 py-2 text-slate-200"
                  >
                    📖 Ver explicación de este paso
                  </button>
                ) : null}
              </div>
              {st.showHint ? (
                <p className="text-amber-300 bg-amber-500/10 border border-amber-700/40 rounded-lg px-3 py-2 text-sm">
                  💡 <MathText text={step.hintLatex} />
                </p>
              ) : null}
              {st.showExplanation ? (
                <div className="bg-emerald-500/10 border border-emerald-700/40 rounded-lg px-3 py-2 space-y-1">
                  <p className="text-emerald-300 text-sm">
                    📖 <MathText text={step.explanationLatex} />
                  </p>
                  <p className="text-slate-400 text-xs">Has usado la explicación: este paso no contará para la estrella.</p>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
