'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CURRICULUM_TOPICS, getTopicMeta } from '@/lib/curriculum';
import { getState, type FamilyState } from '@/lib/store/family-store';
import type { CurriculumTopic } from '@/lib/curriculum';
import type { DifficultyLevel, SubjectId } from '@/types/exercise';

interface StudentDashboardProps {
  studentId: string;
}

const LEVELS: Array<{ level: DifficultyLevel; label: string }> = [
  { level: 1, label: '1 ⭐ Nivel Base' },
  { level: 2, label: '2 ⭐⭐ Nivel Medio' },
  { level: 3, label: '3 ⭐⭐⭐ Nivel Avanzado' },
  { level: 4, label: '4 ⭐⭐⭐⭐ Nivel Experto' },
];

const SUBJECT_LABELS: Record<SubjectId, string> = {
  MAT: 'Matemáticas',
  FYQ: 'Física y Química',
};

function TopicCard({ topic, studentId }: { topic: CurriculumTopic; studentId: string }) {
  return (
    <div className="rounded-xl bg-slate-800 border border-slate-700 p-4 space-y-2 hover:border-sky-700 transition-colors">
      <h3 className="font-semibold text-sky-300">{topic.name}</h3>
      <p className="text-sm text-slate-400">{topic.description}</p>
      <div className="flex flex-wrap gap-2 pt-1">
        {LEVELS.map(({ level, label }) => (
          <Link
            key={level}
            href={`/study/${topic.id}?level=${level}&student=${studentId}`}
            className="rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-emerald-500 hover:text-emerald-300 transition-colors"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function StudentDashboard({ studentId }: StudentDashboardProps) {
  const [state, setState] = useState<FamilyState>(() => getState());
  const [subjectFilter, setSubjectFilter] = useState<SubjectId>('MAT');

  function refresh() {
    setState(getState());
  }

  const profile = state.profiles.find((p) => p.id === studentId);
  const studentName = profile?.name ?? studentId;
  const isBach = studentId === 'hijo-1bach';
  const chips: SubjectId[] = isBach ? ['MAT', 'FYQ'] : ['MAT'];

  const mainTopics = CURRICULUM_TOPICS.filter(
    (t) =>
      t.subjectId === subjectFilter &&
      (isBach ? t.courseId === '1BACH' : t.courseId === '2ESO')
  );
  const repasoTopicos =
    isBach && subjectFilter === 'MAT'
      ? CURRICULUM_TOPICS.filter((t) => t.subjectId === 'MAT' && t.courseId === '2ESO')
      : [];

  const missions = state.missions
    .filter((m) => m.studentId === studentId && (m.status === 'pending' || m.status === 'completed'))
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === 'pending' ? -1 : 1;
      return a.dueDate.localeCompare(b.dueDate);
    });

  return (
    <div className="space-y-8">
      <header className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="text-3xl font-bold text-sky-300">{studentName}</h1>
          <span className="rounded-full bg-amber-500/10 border border-amber-700/50 px-3 py-1 text-sm font-semibold text-amber-300">
            ⭐ {profile?.stars ?? 0} estrellas
          </span>
          <span className="rounded-full bg-orange-500/10 border border-orange-700/50 px-3 py-1 text-sm font-semibold text-orange-300">
            🔥 {profile?.streakDays ?? 0} días de racha
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {chips.map((subject) => (
            <button
              key={subject}
              type="button"
              onClick={() => setSubjectFilter(subject)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                subjectFilter === subject
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-800 border border-slate-700 text-slate-300 hover:border-sky-600'
              }`}
            >
              {SUBJECT_LABELS[subject]}
            </button>
          ))}
        </div>
      </header>

      {missions.length > 0 ? (
        <section className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-emerald-700/50 p-6 space-y-4">
          <h2 className="text-xl font-bold text-emerald-300">🎯 Misiones de Papá</h2>
          <ul className="space-y-3">
            {missions.map((mission) => {
              const topicName = getTopicMeta(mission.topicId)?.name ?? mission.topicId;
              return (
                <li
                  key={mission.id}
                  className="rounded-xl bg-slate-900/80 border border-slate-700 p-4 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-100">
                      {topicName}
                      {mission.status === 'completed' ? (
                        <span className="ml-2 text-xs font-bold text-emerald-400">✓ COMPLETADA</span>
                      ) : null}
                    </p>
                    <p className="text-sm text-slate-400">
                      Nivel {mission.level} · Progreso:{' '}
                      <span className="font-mono text-sky-300">
                        {mission.completedCount}/{mission.targetCount}
                      </span>{' '}
                      ejercicios
                    </p>
                    {mission.dueDate ? (
                      <p className="text-sm text-slate-400">Fecha límite: {mission.dueDate}</p>
                    ) : null}
                    {mission.note ? <p className="text-sm text-amber-300">📝 {mission.note}</p> : null}
                  </div>
                  <Link
                    href={`/study/${mission.topicId}?level=${mission.level}&student=${studentId}`}
                    className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-sm font-bold text-white transition-colors"
                  >
                    Continuar
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100">
          {SUBJECT_LABELS[subjectFilter]} · {isBach ? '1º Bachillerato' : '2º ESO'}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {mainTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} studentId={studentId} />
          ))}
        </div>
      </section>

      {repasoTopicos.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-300">📚 Repaso 2º ESO</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {repasoTopicos.map((topic) => (
              <TopicCard key={topic.id} topic={topic} studentId={studentId} />
            ))}
          </div>
        </section>
      ) : null}

      <button
        type="button"
        onClick={refresh}
        className="text-xs text-slate-500 hover:text-slate-300 underline"
      >
        Actualizar progreso
      </button>
    </div>
  );
}
