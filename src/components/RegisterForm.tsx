'use client';

import { useActionState } from 'react';
import { registerParentAction, type AuthFormState } from '@/lib/auth/actions';

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState<AuthFormState | undefined, FormData>(
    registerParentAction,
    undefined
  );

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="register-name" className="text-sm font-bold text-plum-soft">
          Nombre
        </label>
        <input
          id="register-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="kawaii-input"
          placeholder="Tu nombre"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="register-email" className="text-sm font-bold text-plum-soft">
          Email
        </label>
        <input
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="kawaii-input"
          placeholder="tu@email.com"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="register-password" className="text-sm font-bold text-plum-soft">
          Contraseña
        </label>
        <input
          id="register-password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={6}
          className="kawaii-input"
          placeholder="Mínimo 6 caracteres"
        />
      </div>
      {state?.error ? (
        <p className="rounded-xl border-2 border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="kawaii-btn w-full">
        {pending ? 'Creando cuenta…' : 'Crear cuenta de padre'}
      </button>
    </form>
  );
}
