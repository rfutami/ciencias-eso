'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import StepSolver from '@/components/StepSolver';
import VisualCanvas from '@/components/VisualCanvas';
import KawaiiMascot from '@/components/KawaiiMascot';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/config';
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
  const [student, setStudent] = useState(() => searchParams.get('student') ?? readDefaultStudent());

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    let active = true;
    getSupabaseBrowserClient()
      .auth.getUser()
      .then(({ data: { user } }) => {
        if (active && user) setStudent(user.id);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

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
      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="kawaii-card mx-auto max-w-xl p-8 text-center space-y-4">
          <div className="flex justify-center">
            <KawaiiMascot variant="cloud" size={96} />
          </div>
          <h1 className="kawaii-title text-2xl text-rose-600">Tema no encontrado</h1>
          <p className="text-plum-soft">
            No existe ningún tema con el identificador «{topicId}» para generar ejercicios.
          </p>
          <Link href="/" className="kawaii-btn-secondary text-sm">
            ← Volver al catálogo
          </Link>
        </div>
      </main>
    );
  }

  if (!mounted || !exercise) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="flex flex-col items-center gap-3 text-plum-soft">
          <KawaiiMascot variant="cloud" size={96} celebrating />
          <p className="font-semibold">Cargando ejercicio…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <header className="kawaii-card relative overflow-hidden p-5">
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-purple-100/70" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <Link href="/" className="kawaii-btn-secondary px-3 py-1 text-xs">
              ← Volver al catálogo
            </Link>
            <h1 className="kawaii-title text-2xl text-plum sm:text-3xl">{topic.name}</h1>
            <div className="flex flex-wrap items-center gap-2">
              <span className="kawaii-pill bg-purple-100 text-purple-700">
                Nivel {level} · {'⭐'.repeat(level)}
              </span>
              {exercise.source === 'bank' ? (
                <span className="kawaii-pill bg-amber-100 text-amber-700">
                  📚 Problema de examen
                </span>
              ) : null}
            </div>
          </div>
          <KawaiiMascot variant="star" size={78} celebrating />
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
        <div className="kawaii-card flex flex-col items-center gap-3 p-6 text-center">
          <KawaiiMascot variant="cat" size={88} celebrating />
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={regenerate} className="kawaii-btn">
              Otro ejercicio 🔄
            </button>
            <Link href="/" className="kawaii-btn-secondary">
              🏠 Ir al inicio
            </Link>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default function StudyPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center gap-3 px-4 py-16 text-plum-soft">
          <KawaiiMascot variant="cloud" size={88} celebrating />
          <p className="font-semibold">Cargando ejercicio…</p>
        </div>
      }
    >
      <StudyContent />
    </Suspense>
  );
}
