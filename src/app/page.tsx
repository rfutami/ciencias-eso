'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import StudentDashboard from '@/components/StudentDashboard';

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
          <button
            type="button"
            onClick={changeProfile}
            className="rounded-lg bg-slate-900 border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 hover:border-sky-600 transition-colors"
          >
            Cambiar de perfil
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 space-y-10">
      <header className="text-center space-y-3">
        <h1 className="text-4xl font-bold text-sky-300">Matemáticas y FyQ Insti</h1>
        <p className="text-slate-400">Elige un perfil para empezar a practicar</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 max-w-2xl mx-auto">
        <button
          type="button"
          onClick={() => pickStudent('hijo-2eso')}
          className="rounded-2xl bg-slate-900 border border-slate-700 p-8 text-xl font-bold text-slate-100 hover:border-emerald-500 hover:bg-slate-800 transition-colors"
        >
          👦 Hijo 2º ESO
        </button>
        <button
          type="button"
          onClick={() => pickStudent('hijo-1bach')}
          className="rounded-2xl bg-slate-900 border border-slate-700 p-8 text-xl font-bold text-slate-100 hover:border-sky-500 hover:bg-slate-800 transition-colors"
        >
          🧑 Hijo 1º Bach
        </button>
      </div>
      <p className="text-center">
        <Link href="/parent" className="text-slate-400 hover:text-sky-300 underline underline-offset-4">
          👨 Panel del Padre →
        </Link>
      </p>
    </main>
  );
}
