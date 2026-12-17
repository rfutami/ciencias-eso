import { isValidAvatarId } from '@/lib/avatars';

export type StudentField = 'name' | 'email' | 'password' | 'courseId' | 'birthDate' | 'avatarId';

export interface StudentInput {
  name: string;
  email: string;
  password: string;
  courseId: '2ESO' | '1BACH';
  birthDate: string;
  avatarId: string;
}

export interface StudentUpdateInput {
  name: string;
  email: string;
  password?: string;
  courseId: '2ESO' | '1BACH';
  birthDate: string;
  avatarId: string;
}

export interface StudentParseResult<T = StudentInput> {
  data: T | null;
  errors: Partial<Record<StudentField, string>>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidPastDate(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return false;
  }
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  return value <= todayStr;
}

interface BaseFields {
  name: string;
  email: string;
  courseId: '2ESO' | '1BACH';
  birthDate: string;
  avatarId: string;
}

function parseBase(input: Record<string, unknown>): {
  base: BaseFields | null;
  errors: Partial<Record<StudentField, string>>;
} {
  const errors: Partial<Record<StudentField, string>> = {};

  const name = typeof input.name === 'string' ? input.name.trim() : '';
  if (name.length < 2) errors.name = 'El nombre debe tener al menos 2 caracteres.';

  const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : '';
  if (!EMAIL_RE.test(email)) errors.email = 'Introduce un email válido.';

  const courseId = input.courseId;
  if (courseId !== '2ESO' && courseId !== '1BACH') {
    errors.courseId = 'El curso debe ser 2ESO o 1BACH.';
  }

  const birthDate = typeof input.birthDate === 'string' ? input.birthDate.trim() : '';
  if (!isValidPastDate(birthDate)) {
    errors.birthDate = 'Introduce una fecha de nacimiento válida y no futura.';
  }

  const avatarId = typeof input.avatarId === 'string' ? input.avatarId : '';
  if (!isValidAvatarId(avatarId)) {
    errors.avatarId = 'Elige un avatar de la galería.';
  }

  if (Object.keys(errors).length > 0) {
    return { base: null, errors };
  }

  return {
    base: {
      name,
      email,
      courseId: courseId as '2ESO' | '1BACH',
      birthDate,
      avatarId,
    },
    errors,
  };
}

export function parseStudentInput(input: Record<string, unknown>): StudentParseResult {
  const { base, errors } = parseBase(input);
  const password = typeof input.password === 'string' ? input.password : '';
  if (password.length < 6) {
    errors.password = 'La contraseña inicial debe tener al menos 6 caracteres.';
  }
  if (!base || Object.keys(errors).length > 0) {
    return { data: null, errors };
  }
  return { data: { ...base, password }, errors };
}

export function parseStudentUpdateInput(
  input: Record<string, unknown>
): StudentParseResult<StudentUpdateInput> {
  const { base, errors } = parseBase(input);
  const rawPassword = typeof input.password === 'string' ? input.password : '';
  const password = rawPassword.length > 0 ? rawPassword : undefined;
  if (password !== undefined && password.length < 6) {
    errors.password = 'La nueva contraseña debe tener al menos 6 caracteres.';
  }
  if (!base || Object.keys(errors).length > 0) {
    return { data: null, errors };
  }
  return { data: { ...base, password }, errors };
}
