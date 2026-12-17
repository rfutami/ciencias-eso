'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import StudentDashboard from '@/components/StudentDashboard';
import KawaiiMascot from '@/components/KawaiiMascot';
import SupabaseHome from '@/components/SupabaseHome';
import { isSupabaseConfigured } from '@/lib/supabase/config';

const STUDENT_KEY = 'insti-active-student';
const STUDENT_EVENT = 'insti-student-changed';

function subscribe(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(STUDENT_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STUDENT_EVENT, callback);
  };
}

function getSnapshot(): string | null {
  return localStorage.getItem(STUDENT_KEY);
}

function getServerSnapshot(): string | null {
  return null;
}

export default function HomePage() {
  if (isSupabaseConfigured()) {
    return <SupabaseHome />;
  }
  return <DemoHomePage />;
}

function DemoHomePage() {
  const studentId = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function pickStudent(id: string) {
    localStorage.setItem(STUDENT_KEY, id);
    window.dispatchEvent(new Event(STUDENT_EVENT));
  }

  function changeProfile() {
    localStorage.removeItem(STUDENT_KEY);
    window.dispatchEvent(new Event(STUDENT_EVENT));
  }

  if (studentId) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
        <StudentDashboard studentId={studentId} />
        <div className="text-center">
          <button type="button" onClick={changeProfile} className="kawaii-btn-secondary text-sm">
            🔄 Cambiar de perfil
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 space-y-10">
      <header className="kawaii-card relative overflow-hidden px-6 py-10 text-center space-y-4">
        <div className="pointer-events-none absolute -left-6 -top-6 h-28 w-28 rounded-full bg-pink-100/80" />
        <div className="pointer-events-none absolute -right-8 -bottom-8 h-36 w-36 rounded-full bg-purple-100/80" />
        <div className="relative flex justify-center">
          <KawaiiMascot variant="cat" size={120} celebrating className="drop-shadow-sm" />
        </div>
        <div className="relative space-y-2">
          <h1 className="kawaii-title text-4xl text-plum sm:text-5xl">
            Matemáticas y FyQ Insti
          </h1>
          <p className="text-lg font-semibold text-plum-soft">
            ✨ Elige tu perfil y ¡a aprender jugando! ✨
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => pickStudent('hijo-2eso')}
          className="group kawaii-card flex flex-col items-center gap-3 p-8 text-center transition-transform hover:-translate-y-1 hover:border-pink-200"
        >
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-pink-200 via-rose-100 to-amber-100 text-5xl shadow-inner">
            👦
          </span>
          <span className="kawaii-title text-2xl text-plum">Hijo 2º ESO</span>
          <span className="kawaii-pill bg-pink-100 text-pink-700">🌸 Nivel principiante</span>
        </button>
        <button
          type="button"
          onClick={() => pickStudent('hijo-1bach')}
          className="group kawaii-card flex flex-col items-center gap-3 p-8 text-center transition-transform hover:-translate-y-1 hover:border-purple-200"
        >
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-purple-200 via-sky-100 to-mint text-5xl shadow-inner">
            🧑‍🎓
          </span>
          <span className="kawaii-title text-2xl text-plum">Hijo 1º Bach</span>
          <span className="kawaii-pill bg-purple-100 text-purple-700">🌟 Nivel avanzado</span>
        </button>
      </div>

      <div className="flex justify-center">
        <Link href="/parent" className="kawaii-btn-secondary text-sm">
          👨 Panel del Padre →
        </Link>
      </div>
    </main>
  );
}
