import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { CURRICULUM_TOPICS } from '@/lib/curriculum';
import { getExerciseForTopic } from '@/lib/generators';
import VisualCanvas from '@/components/VisualCanvas';
import StepSolver from '@/components/StepSolver';

vi.mock('katex/dist/katex.min.css', () => ({}));

describe('visuals: todos los configs de los generadores renderizan sin fallar', () => {
  it('renderiza VisualCanvas para cada tipo visual en cada progreso de paso', () => {
    const seen = new Set<string>();
    for (const topic of CURRICULUM_TOPICS) {
      for (const level of [1, 2, 3, 4] as const) {
        const exercise = getExerciseForTopic(topic.id, level);
        seen.add(exercise.visualSpec.type);
        const n = exercise.steps.length;
        for (let i = 0; i < n; i += 1) {
          const html = renderToString(
            <VisualCanvas visualSpec={exercise.visualSpec} stepIndex={i} totalSteps={n} />
          );
          expect(html).toContain('<svg');
        }
      }
    }
    expect(seen.size).toBeGreaterThanOrEqual(11);
  });

  it('renderiza StepSolver con ejercicios reales (choice, value_with_unit, katex)', () => {
    for (const topicId of [
      'fyq-1bach-cinematica',
      'fyq-1bach-dinamica',
      'mat-2eso-ecuaciones',
      'mat-1bach-derivadas',
      'fyq-1bach-formulacion',
      'fyq-1bach-organica',
      'fyq-1bach-estatica',
      'fyq-1bach-estructura',
      'fyq-1bach-reacciones',
      'fyq-1bach-circular',
      'fyq-1bach-termodinamica',
      'mat-2eso-estadistica',
    ]) {
      for (const level of [1, 2, 3, 4] as const) {
        const exercise = getExerciseForTopic(topicId, level);
        const html = renderToString(<StepSolver exercise={exercise} studentId="smoke" />);
        expect(html).toContain('Validar paso');
        expect(html).toMatch(/Paso <!-- -->1/);
      }
    }
  });
});
