'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import StepSolver from '@/components/StepSolver';
import VisualCanvas from '@/components/VisualCanvas';
import { getTopicMeta } from '@/lib/curriculum';
import { getExerciseForTopic } from '@/lib/generators';
import { pickExamProblem, prefersBankProblem } from '@/lib/bank/exam-problems';
import type { DifficultyLevel, ExerciseInstance } from '@/types/exercise';

function parseLevel(raw: string | null): DifficultyLevel {
  const n = Number(raw);
  return n === 2 || n === 3 || n === 4 ? n : 1;
}

function readDefaultStudent(): string {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('insti-active-student');
    if (stored) return stored;
  }
  return 'hijo-2eso';
}

function generateExercise(topicId: string, level: DifficultyLevel): ExerciseInstance | null {
  try {
    if (prefersBankProblem(topicId, level)) {
      const bankProblem = pickExamProblem(topicId, level);
      if (bankProblem) return bankProblem;
    }
    if (level >= 3 && Math.random() < 0.5) {
      const bankProblem = pickExamProblem(topicId, level);
      if (bankProblem) return bankProblem;
    }
    return getExerciseForTopic(topicId, level);
  } catch {
    return null;
  }
}

function StudyContent() {
  const params = useParams<{ topicId: string | string[] }>();
  const searchParams = useSearchParams();
  const rawTopicId = params?.topicId;
  const topicId = Array.isArray(rawTopicId) ? (rawTopicId[0] ?? '') : (rawTopicId ?? '');
  const level = parseLevel(searchParams.get('level'));
  const student = searchParams.get('student') ?? readDefaultStudent();

  const [mounted, setMounted] = useState(false);
  const [exercise, setExercise] = useState<ExerciseInstance | null>(null);
  const [visualStep, setVisualStep] = useState(0);
  const [finished, setFinished] = useState(false);

  const topic = getTopicMeta(topicId);

  useEffect(() => {
    if (!mounted) {
      // Generación solo en montaje: Math.random durante SSR/hidratación
      // desincronizaría el marcado del servidor y del cliente.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setExercise(generateExercise(topicId, level));
      setMounted(true);
    }
  }, [mounted, topicId, level]);

  function regenerate() {
    setExercise(generateExercise(topicId, level));
    setVisualStep(0);
    setFinished(false);
  }

  if (!topic) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-rose-400">Tema no encontrado</h1>
        <p className="text-slate-400">
          No existe ningún tema con el identificador «{topicId}» para generar ejercicios.
        </p>
        <Link href="/" className="text-sky-300 underline underline-offset-4">
          ← Volver al catálogo
        </Link>
      </main>
    );
  }

  if (!mounted || !exercise) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center text-slate-400">
        Cargando ejercicio…
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link href="/" className="text-sm text-slate-400 hover:text-sky-300">
            ← Volver al catálogo
          </Link>
          <h1 className="text-2xl font-bold text-sky-300">{topic.name}</h1>
          <p className="text-sm text-slate-400">
            Nivel {level} · {'⭐'.repeat(level)}
          </p>
          {exercise.source === 'bank' ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-600/40 px-3 py-1 text-xs font-semibold text-amber-300">
              📚 Problema de examen
            </span>
          ) : null}
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2 items-start">
        <div className="lg:sticky lg:top-6">
          <VisualCanvas
            visualSpec={exercise.visualSpec}
            stepIndex={visualStep}
            totalSteps={exercise.steps.length}
          />
        </div>
        <StepSolver
          key={exercise.id}
          exercise={exercise}
          studentId={student}
          hideVisual
          onStepChange={(idx) => setVisualStep(idx)}
          onCompleted={() => setFinished(true)}
        />
      </div>

      {finished ? (
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={regenerate}
            className="rounded-lg bg-sky-600 hover:bg-sky-500 px-5 py-2.5 font-bold text-white transition-colors"
          >
            Otro ejercicio 🔄
          </button>
          <Link
            href="/"
            className="rounded-lg bg-slate-900 border border-slate-700 px-5 py-2.5 font-semibold text-slate-200 hover:border-emerald-500 transition-colors"
          >
            🏠 Ir al inicio
          </Link>
        </div>
      ) : null}
    </main>
  );
}

export default function StudyPage() {
  return (
    <Suspense fallback={<div className="px-4 py-16 text-center text-slate-400">Cargando ejercicio…</div>}>
      <StudyContent />
    </Suspense>
  );
}
