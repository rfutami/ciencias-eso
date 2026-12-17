export function adminAuthErrorMessage(message: string): string {
  if (/already|registered|exists/i.test(message)) {
    return 'Ya existe una cuenta con ese email.';
  }
  return 'No se pudo guardar el acceso del alumno. Revisa los datos e inténtalo de nuevo.';
}
