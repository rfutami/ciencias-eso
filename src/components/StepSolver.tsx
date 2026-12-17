'use client';

import { useRef, useState } from 'react';
import type { ExerciseInstance, StepAttemptRecord } from '@/types/exercise';
import { validateStepAnswer } from '@/lib/math-validator';
import { recordExerciseAttempt } from '@/lib/store/family-store';
import { recordAttemptInSupabase } from '@/lib/data/supabase-store';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import MathText from './MathText';
import MathInputBar from './MathInputBar';
import VisualCanvas from './VisualCanvas';
import KawaiiMascot from './KawaiiMascot';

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
    const attempt = {
      studentId,
      subjectId: exercise.subjectId,
      courseId: exercise.courseId,
      topicId: exercise.topicId,
      level: exercise.level,
      completed: true,
      earnedStar: star,
      durationSeconds,
      stepsLog,
    };
    if (isSupabaseConfigured()) {
      void recordAttemptInSupabase(attempt).catch(() => {});
    } else {
      recordExerciseAttempt(attempt);
    }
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
      <div className="kawaii-card p-6 text-center space-y-3">
        <div className="flex justify-center">
          <KawaiiMascot variant="cat" size={104} celebrating />
        </div>
        <h3 className="kawaii-title text-2xl text-emerald-700">¡Ejercicio completado!</h3>
        {earnedStar ? (
          <p className="font-semibold text-plum">
            ⭐ ¡Estrella conseguida! Completaste todos los pasos sin usar la explicación.
          </p>
        ) : (
          <p className="text-plum-soft">
            Completado sin estrella: usaste la explicación en algún paso. ¡Inténtalo de nuevo!
          </p>
        )}
        <p className="text-2xl">🎉 ✨ 🌸</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="kawaii-card relative p-4 space-y-2">
        <div className="flex items-start gap-3">
          {hideVisual ? null : <KawaiiMascot variant="cloud" size={56} className="hidden sm:block" />}
          <div className="space-y-1">
            <h2 className="kawaii-title text-lg text-purple-700">{exercise.title}</h2>
            <p className="text-plum">
              <MathText text={exercise.statementLatex} />
            </p>
          </div>
        </div>
      </div>
      {hideVisual ? null : (
        <VisualCanvas visualSpec={exercise.visualSpec} stepIndex={currentStepIdx} totalSteps={exercise.steps.length} />
      )}
      <ol className="space-y-3 list-none">
        {exercise.steps.map((step, idx) => {
          const st = stepStates[idx];
          if (st.status === 'locked') {
            return (
              <li key={step.stepNumber} className="rounded-2xl bg-white/60 border-2 border-purple-50 px-4 py-3 text-plum-soft/70">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-50 text-xs font-bold text-purple-300 mr-2">
                  {step.stepNumber}
                </span>
                🔒 Paso {step.stepNumber}
              </li>
            );
          }
          if (st.status === 'done') {
            return (
              <li key={step.stepNumber} className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 px-4 py-3 text-emerald-700 font-bold">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-200 text-xs font-bold text-emerald-800 mr-2">
                  {step.stepNumber}
                </span>
                ✓ Paso {step.stepNumber}
              </li>
            );
          }
          return (
            <li key={step.stepNumber} className="kawaii-card border-pink-100 p-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-purple-400 text-sm font-black text-white shadow-sm">
                  {step.stepNumber}
                </span>
                <p className="font-bold text-pink-600">Paso {step.stepNumber}</p>
              </div>
              <p className="text-plum">
                <MathText text={step.instruction} />
              </p>
              <p className="rounded-xl bg-purple-50/70 px-3 py-2 font-mono text-purple-800">
                <MathText text={step.expressionTemplateLatex} />
              </p>
              {step.inputType === 'choice' && Array.isArray(step.choices) ? (
                <div className="flex flex-wrap gap-2">
                  {step.choices.map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => updateStep(idx, { userInput: choice, errorMsg: null })}
                      className={`rounded-2xl border-2 px-3 py-2 text-sm font-semibold transition-all ${
                        st.userInput === choice
                          ? 'border-pink-400 bg-gradient-to-r from-pink-400 to-purple-400 text-white'
                          : 'border-purple-100 bg-white text-plum hover:border-pink-300 hover:bg-pink-50'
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
              {st.errorMsg ? (
                <p className="rounded-xl bg-rose-50 border-2 border-rose-200 px-3 py-2 text-rose-600 text-sm font-semibold">
                  {st.errorMsg}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => handleValidate(idx)} className="kawaii-btn px-4 py-2">
                  Validar paso
                </button>
                {!st.showHint ? (
                  <button type="button" onClick={() => handleHint(idx)} className="kawaii-btn-secondary px-3 py-2">
                    💡 Pista
                  </button>
                ) : null}
                {!st.showExplanation ? (
                  <button
                    type="button"
                    onClick={() => handleExplanation(idx)}
                    className="kawaii-btn-secondary px-3 py-2"
                  >
                    📖 Ver explicación de este paso
                  </button>
                ) : null}
              </div>
              {st.showHint ? (
                <p className="kawaii-note-hint px-3 py-2 text-sm">
                  💡 <MathText text={step.hintLatex} />
                </p>
              ) : null}
              {st.showExplanation ? (
                <div className="kawaii-note-ok px-3 py-2 space-y-1">
                  <p className="text-sm">
                    📖 <MathText text={step.explanationLatex} />
                  </p>
                  <p className="text-xs text-emerald-600/80">
                    Has usado la explicación: este paso no contará para la estrella.
                  </p>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
