import { describe, it, expect } from 'vitest';
import { parseStudentInput } from '@/lib/validation/student';

const valid = {
  name: '  Lucía  ',
  email: '  Lucia@Example.com ',
  password: 'secreto1',
  courseId: '2ESO',
  birthDate: '2012-05-20',
  avatarId: 'bunny',
};

describe('parseStudentInput', () => {
  it('normaliza un alta válida', () => {
    const result = parseStudentInput(valid);
    expect(result.errors).toEqual({});
    expect(result.data).toEqual({
      name: 'Lucía',
      email: 'lucia@example.com',
      password: 'secreto1',
      courseId: '2ESO',
      birthDate: '2012-05-20',
      avatarId: 'bunny',
    });
  });

  it('rechaza nombre vacío, email inválido y contraseña corta', () => {
    const result = parseStudentInput({
      ...valid,
      name: '  ',
      email: 'no-es-email',
      password: '123',
    });
    expect(result.data).toBeNull();
    expect(result.errors.name).toBeTruthy();
    expect(result.errors.email).toBeTruthy();
    expect(result.errors.password).toBeTruthy();
  });

  it('rechaza curso y avatar no permitidos', () => {
    const result = parseStudentInput({ ...valid, courseId: '3ESO', avatarId: 'dragon' });
    expect(result.data).toBeNull();
    expect(result.errors.courseId).toBeTruthy();
    expect(result.errors.avatarId).toBeTruthy();
  });

  it('rechaza fecha de nacimiento inválida o futura', () => {
    expect(parseStudentInput({ ...valid, birthDate: 'mañana' }).errors.birthDate).toBeTruthy();
    expect(parseStudentInput({ ...valid, birthDate: '2999-01-01' }).errors.birthDate).toBeTruthy();
  });
});
