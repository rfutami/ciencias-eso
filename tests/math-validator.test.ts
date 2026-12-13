import { describe, it, expect } from 'vitest';
import { validateStepAnswer, normalizeMathInput } from '@/lib/math-validator';

describe('math-validator', () => {
  it('normaliza espacios, comas decimales y signos', () => {
    expect(normalizeMathInput(' - 3,5 ')).toBe('-3.5');
    expect(normalizeMathInput('x = 4')).toBe('4');
  });

  it('valida equivalencia entre fracciones y decimales exactos', () => {
    expect(validateStepAnswer('1/2', ['0.5', '1/2'])).toBe(true);
    expect(validateStepAnswer('2/4', ['1/2'])).toBe(true);
    expect(validateStepAnswer('0,5', ['1/2'])).toBe(true);
  });

  it('valida múltiples raíces sin importar el orden (ej. x1=-2, x2=3)', () => {
    expect(validateStepAnswer('3, -2', ['-2, 3'], undefined, 'multi_value')).toBe(true);
    expect(validateStepAnswer('-2; 3', ['-2, 3'], undefined, 'multi_value')).toBe(true);
  });

  it('valida respuestas de Física y Química con unidades del S.I.', () => {
    expect(validateStepAnswer('20', ['20'], 'm/s', 'value_with_unit', 'm/s')).toBe(true);
    expect(validateStepAnswer('20', ['20'], 'm/s', 'value_with_unit', 'km/h')).toBe(false);
  });

  it('ignora tildes y mayúsculas en nombres de compuestos', () => {
    expect(normalizeMathInput('Ácido Etanoico')).toBe('acidoetanoico');
    expect(validateStepAnswer('acido etanoico', ['Ácido etanoico'])).toBe(true);
  });
});
