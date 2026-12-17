'use client';

import { useActionState } from 'react';
import { loginAction, type AuthFormState } from '@/lib/auth/actions';

export default function LoginForm() {
  const [state, formAction, pending] = useActionState<AuthFormState | undefined, FormData>(
    loginAction,
    undefined
  );

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="login-email" className="text-sm font-bold text-plum-soft">
          Email
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="kawaii-input"
          placeholder="tu@email.com"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="login-password" className="text-sm font-bold text-plum-soft">
          Contraseña
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="kawaii-input"
          placeholder="••••••••"
        />
      </div>
      {state?.error ? (
        <p className="rounded-xl border-2 border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="kawaii-btn w-full">
        {pending ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  );
}
