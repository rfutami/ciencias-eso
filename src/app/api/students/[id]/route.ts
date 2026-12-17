import { NextResponse } from 'next/server';
import { createAdminSupabaseClient, createServerSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseAdminConfigured, isSupabaseConfigured } from '@/lib/supabase/config';
import { parseStudentUpdateInput } from '@/lib/validation/student';
import { adminAuthErrorMessage } from '@/lib/auth/admin-errors';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: studentId } = await params;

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
    return NextResponse.json({ error: 'Solo un padre puede editar alumnos.' }, { status: 403 });
  }

  const { data: studentProfile } = await supabase
    .from('profiles')
    .select('id')
    .eq('id', studentId)
    .eq('parent_id', user.id)
    .eq('role', 'student')
    .maybeSingle();
  if (!studentProfile) {
    return NextResponse.json({ error: 'Alumno no encontrado.' }, { status: 404 });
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

  const parsed = parseStudentUpdateInput(body as Record<string, unknown>);
  if (!parsed.data) {
    return NextResponse.json(
      { error: 'Revisa los campos del formulario.', errors: parsed.errors },
      { status: 400 }
    );
  }
  const input = parsed.data;

  const admin = createAdminSupabaseClient();
  const authUpdate: { email: string; email_confirm: boolean; password?: string } = {
    email: input.email,
    email_confirm: true,
  };
  if (input.password) {
    authUpdate.password = input.password;
  }
  const { error: authError } = await admin.auth.admin.updateUserById(studentId, authUpdate);
  if (authError) {
    return NextResponse.json(
      { error: adminAuthErrorMessage(authError.message) },
      { status: 400 }
    );
  }

  const { error: profileError } = await admin
    .from('profiles')
    .update({
      name: input.name,
      email: input.email,
      birth_date: input.birthDate,
      course_id: input.courseId,
      avatar_id: input.avatarId,
    })
    .eq('id', studentId)
    .eq('parent_id', user.id);
  if (profileError) {
    return NextResponse.json({ error: 'No se pudo actualizar la ficha del alumno.' }, { status: 500 });
  }

  return NextResponse.json({
    student: {
      id: studentId,
      name: input.name,
      email: input.email,
      birthDate: input.birthDate,
      courseId: input.courseId,
      avatarId: input.avatarId,
    },
  });
}
