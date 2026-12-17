import { NextResponse } from 'next/server';
import { createAdminSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/config';
import { parseStudentInput } from '@/lib/validation/student';

function authErrorMessage(message: string): string {
  if (/already|registered|exists/i.test(message)) {
    return 'Ya existe una cuenta con ese email.';
  }
  return 'No se pudo crear el alumno. Revisa los datos e inténtalo de nuevo.';
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: 'Supabase no está configurado.' }, { status: 503 });
  }
  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      { error: 'Falta SUPABASE_SERVICE_ROLE_KEY en el servidor.' },
      { status: 503 }
    );
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'No has iniciado sesión.' }, { status: 401 });
  }
  const { data: parentProfile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();
  if ((parentProfile as { role?: string } | null)?.role !== 'parent') {
    return NextResponse.json({ error: 'Solo un padre puede crear alumnos.' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Datos inválidos.' }, { status: 400 });
  }
  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ error: 'Datos inválidos.' }, { status: 400 });
  }

  const parsed = parseStudentInput(body as Record<string, unknown>);
  if (!parsed.data) {
    return NextResponse.json(
      { error: 'Revisa los campos del formulario.', errors: parsed.errors },
      { status: 400 }
    );
  }
  const input = parsed.data;

  const admin = createAdminSupabaseClient();
  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email: input.email,
    password: input.password,
    email_confirm: true,
    user_metadata: { name: input.name, role: 'student' },
  });
  if (createError || !created.user) {
    return NextResponse.json(
      { error: authErrorMessage(createError?.message ?? '') },
      { status: 400 }
    );
  }

  const { error: profileError } = await admin.from('profiles').insert({
    id: created.user.id,
    role: 'student',
    name: input.name,
    email: input.email,
    birth_date: input.birthDate,
    course_id: input.courseId,
    avatar_id: input.avatarId,
    parent_id: user.id,
  });
  if (profileError) {
    await admin.auth.admin.deleteUser(created.user.id);
    return NextResponse.json({ error: 'No se pudo guardar el perfil del alumno.' }, { status: 500 });
  }

  return NextResponse.json(
    {
      student: {
        id: created.user.id,
        name: input.name,
        email: input.email,
        birthDate: input.birthDate,
        courseId: input.courseId,
        avatarId: input.avatarId,
      },
    },
    { status: 201 }
  );
}
