'use server';

import { redirect } from 'next/navigation';
import { createAdminSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/config';

export interface AuthFormState {
  error?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function translateAuthError(message: string): string {
  if (/already|registered|exists/i.test(message)) {
    return 'Ya existe una cuenta con ese email.';
  }
  return message;
}

export async function loginAction(
  _prevState: AuthFormState | undefined,
  formData: FormData
): Promise<AuthFormState> {
  if (!isSupabaseConfigured()) {
    return { error: 'Supabase no está configurado.' };
  }
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');
  if (!EMAIL_RE.test(email) || password.length === 0) {
    return { error: 'Introduce un email y una contraseña válidos.' };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: 'Email o contraseña incorrectos.' };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: 'No se pudo iniciar sesión. Inténtalo de nuevo.' };
  }
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();
  const role = (profile as { role?: string } | null)?.role;
  redirect(role === 'parent' ? '/parent' : '/');
}

export async function registerParentAction(
  _prevState: AuthFormState | undefined,
  formData: FormData
): Promise<AuthFormState> {
  if (!isSupabaseConfigured() || !isSupabaseAdminConfigured()) {
    return { error: 'El registro no está disponible en este momento.' };
  }
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');
  if (name.length < 2) {
    return { error: 'El nombre debe tener al menos 2 caracteres.' };
  }
  if (!EMAIL_RE.test(email)) {
    return { error: 'Introduce un email válido.' };
  }
  if (password.length < 6) {
    return { error: 'La contraseña debe tener al menos 6 caracteres.' };
  }

  const admin = createAdminSupabaseClient();
  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { name, role: 'parent' },
  });
  if (createError || !created.user) {
    return { error: translateAuthError(createError?.message ?? 'No se pudo crear la cuenta.') };
  }

  const { error: profileError } = await admin.from('profiles').insert({
    id: created.user.id,
    role: 'parent',
    name,
    email,
    avatar_id: 'cat',
  });
  if (profileError) {
    await admin.auth.admin.deleteUser(created.user.id);
    return { error: 'No se pudo guardar el perfil del padre.' };
  }

  const supabase = await createServerSupabaseClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
  if (signInError) {
    return { error: 'Cuenta creada. Ahora inicia sesión.' };
  }
  redirect('/parent');
}
