'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { AVATAR_OPTIONS } from '@/lib/avatars';
import StudentAvatar from './StudentAvatar';

export interface AddStudentFormProps {
  onCreated?: () => void;
}

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  courseId: '2ESO',
  birthDate: '',
  avatarId: AVATAR_OPTIONS[0].id,
};

export default function AddStudentForm({ onCreated }: AddStudentFormProps) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setOk(null);
    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        errors?: Record<string, string>;
      };
      if (!res.ok) {
        const details = data.errors ? Object.values(data.errors).join(' ') : '';
        setError([data.error ?? 'No se pudo crear el alumno.', details].filter(Boolean).join(' '));
        return;
      }
      setOk(`Alumno/a ${form.name} creado/a. Ya puede entrar con ${form.email}.`);
      setForm((prev) => ({ ...INITIAL_FORM, avatarId: prev.avatarId }));
      onCreated?.();
    } catch {
      setError('Error de conexión. Inténtalo de nuevo.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="student-name" className="text-sm font-bold text-plum-soft">
            Nombre
          </label>
          <input
            id="student-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="kawaii-input"
            placeholder="Nombre del alumno/a"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="student-email" className="text-sm font-bold text-plum-soft">
            Email
          </label>
          <input
            id="student-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="kawaii-input"
            placeholder="alumno@email.com"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="student-password" className="text-sm font-bold text-plum-soft">
            Contraseña inicial
          </label>
          <input
            id="student-password"
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="kawaii-input"
            placeholder="Mínimo 6 caracteres"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="student-course" className="text-sm font-bold text-plum-soft">
            Curso
          </label>
          <select
            id="student-course"
            value={form.courseId}
            onChange={(e) => setForm({ ...form, courseId: e.target.value })}
            className="kawaii-input"
          >
            <option value="2ESO">2º ESO</option>
            <option value="1BACH">1º Bachillerato</option>
          </select>
        </div>
        <div className="space-y-1">
          <label htmlFor="student-birthdate" className="text-sm font-bold text-plum-soft">
            Fecha de nacimiento
          </label>
          <input
            id="student-birthdate"
            type="date"
            required
            value={form.birthDate}
            onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
            className="kawaii-input"
          />
        </div>
        <div className="space-y-2">
          <span className="text-sm font-bold text-plum-soft">Avatar</span>
          <div className="flex flex-wrap gap-2">
            {AVATAR_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setForm({ ...form, avatarId: option.id })}
                aria-label={`Avatar ${option.label}`}
                aria-pressed={form.avatarId === option.id}
                className={`rounded-2xl p-1 transition-transform hover:-translate-y-0.5 ${
                  form.avatarId === option.id
                    ? 'bg-pink-100 ring-2 ring-pink-400'
                    : 'bg-white ring-2 ring-purple-50'
                }`}
              >
                <StudentAvatar avatarId={option.id} size="sm" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {error ? (
        <p className="rounded-xl border-2 border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600">
          {error}
        </p>
      ) : null}
      {ok ? (
        <p className="rounded-xl border-2 border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
          {ok}
        </p>
      ) : null}

      <button type="submit" disabled={pending} className="kawaii-btn px-5 py-2">
        {pending ? 'Creando alumno…' : '➕ Añadir alumno'}
      </button>
    </form>
  );
}
