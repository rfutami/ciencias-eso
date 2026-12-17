'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CURRICULUM_TOPICS, getTopicMeta } from '@/lib/curriculum';
import { getState, type FamilyState } from '@/lib/store/family-store';
import { fetchStudentState } from '@/lib/data/supabase-store';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import type { CurriculumTopic } from '@/lib/curriculum';
import type { DifficultyLevel, SubjectId } from '@/types/exercise';
import KawaiiMascot from '@/components/KawaiiMascot';
import StudentAvatar from '@/components/StudentAvatar';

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
    <div className="kawaii-card-soft p-5 space-y-3 transition-transform hover:-translate-y-0.5 hover:border-pink-200">
      <h3 className="kawaii-title text-lg text-plum">{topic.name}</h3>
      <p className="text-sm text-plum-soft">{topic.description}</p>
      <div className="flex flex-wrap gap-2 pt-1">
        {LEVELS.map(({ level, label }) => (
          <Link
            key={level}
            href={`/study/${topic.id}?level=${level}&student=${studentId}`}
            className="kawaii-btn-secondary px-3 py-1.5 text-xs"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function StudentDashboard({ studentId }: StudentDashboardProps) {
  const supabaseMode = isSupabaseConfigured();
  const [state, setState] = useState<FamilyState>(() =>
    supabaseMode ? { profiles: [], missions: [], attemptLogs: [] } : getState()
  );
  const [subjectFilter, setSubjectFilter] = useState<SubjectId>('MAT');

  useEffect(() => {
    if (!supabaseMode) return;
    let active = true;
    fetchStudentState(studentId)
      .then((loaded) => {
        if (active) setState(loaded);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [supabaseMode, studentId]);

  function refresh() {
    if (supabaseMode) {
      fetchStudentState(studentId)
        .then((loaded) => setState(loaded))
        .catch(() => {});
      return;
    }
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
      <header className="kawaii-card relative overflow-hidden p-6 space-y-4">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-pink-100/70" />
        <div className="pointer-events-none absolute -left-8 -bottom-10 h-32 w-32 rounded-full bg-purple-100/70" />
        <div className="relative flex flex-wrap items-center gap-4">
          <StudentAvatar avatarId={profile?.avatarId} size="lg" />
          <div className="space-y-1">
            <p className="text-sm font-bold text-pink-500">¡Hola de nuevo! 💕</p>
            <h1 className="kawaii-title text-3xl text-plum sm:text-4xl">{studentName}</h1>
          </div>
          <KawaiiMascot
            variant="cat"
            size={72}
            celebrating
            className="ml-auto hidden drop-shadow-sm sm:block"
          />
          <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
            <span className="kawaii-pill bg-amber-100 text-amber-700 border-2 border-amber-200">
              ⭐ {profile?.stars ?? 0} estrellas
            </span>
            <span className="kawaii-pill bg-orange-100 text-orange-700 border-2 border-orange-200">
              🔥 {profile?.streakDays ?? 0} días de racha
            </span>
          </div>
        </div>
        <div className="relative flex flex-wrap gap-2">
          {chips.map((subject) => (
            <button
              key={subject}
              type="button"
              onClick={() => setSubjectFilter(subject)}
              className={`kawaii-pill px-4 py-2 text-sm transition-all ${
                subjectFilter === subject
                  ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-[0_4px_0_-1px_rgba(167,139,250,0.4)]'
                  : 'bg-white text-plum-soft border-2 border-purple-100 hover:border-purple-300'
              }`}
            >
              {SUBJECT_LABELS[subject]}
            </button>
          ))}
        </div>
      </header>

      {missions.length > 0 ? (
        <section className="kawaii-card relative overflow-hidden p-6 space-y-4">
          <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-100/70" />
          <h2 className="kawaii-title relative text-xl text-emerald-700">🎯 Misiones de Papá</h2>
          <ul className="relative space-y-3">
            {missions.map((mission) => {
              const topicName = getTopicMeta(mission.topicId)?.name ?? mission.topicId;
              return (
                <li
                  key={mission.id}
                  className="rounded-2xl bg-white/85 border-2 border-emerald-100 p-4 flex flex-wrap items-center justify-between gap-4 shadow-[0_8px_20px_-18px_rgba(16,185,129,0.7)]"
                >
                  <div className="space-y-1">
                    <p className="font-bold text-plum">
                      {topicName}
                      {mission.status === 'completed' ? (
                        <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
                          ✓ COMPLETADA
                        </span>
                      ) : null}
                    </p>
                    <p className="text-sm text-plum-soft">
                      Nivel {mission.level} · Progreso:{' '}
                      <span className="font-mono font-bold text-pink-600">
                        {mission.completedCount}/{mission.targetCount}
                      </span>{' '}
                      ejercicios
                    </p>
                    {mission.dueDate ? (
                      <p className="text-sm text-plum-soft">📅 Fecha límite: {mission.dueDate}</p>
                    ) : null}
                    {mission.note ? (
                      <p className="text-sm text-amber-700">📝 {mission.note}</p>
                    ) : null}
                  </div>
                  <Link
                    href={`/study/${mission.topicId}?level=${mission.level}&student=${studentId}`}
                    className="kawaii-btn text-sm"
                  >
                    Continuar 🚀
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="space-y-6">
        <h2 className="kawaii-title text-2xl text-plum">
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
          <h2 className="kawaii-title text-lg text-plum-soft">📚 Repaso 2º ESO</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {repasoTopicos.map((topic) => (
              <TopicCard key={topic.id} topic={topic} studentId={studentId} />
            ))}
          </div>
        </section>
      ) : null}

      <div className="text-center">
        <button type="button" onClick={refresh} className="text-xs font-semibold text-plum-soft hover:text-pink-500 underline underline-offset-4">
          🔄 Actualizar progreso
        </button>
      </div>
    </div>
  );
}
