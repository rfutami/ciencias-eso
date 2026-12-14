import { describe, it, expect } from 'vitest';
import { getTopicMeta } from '@/lib/curriculum';
import { getExerciseForTopic } from '@/lib/generators';
import { generateReacciones } from '@/lib/generators/reacciones';
import { validateStepAnswer } from '@/lib/math-validator';

describe('generador de reacciones, mol y disoluciones (FyQ 1.º Bach)', () => {
  it('el tema existe en el currículo', () => {
    const meta = getTopicMeta('fyq-1bach-reacciones');
    expect(meta).toBeDefined();
    expect(meta!.subjectId).toBe('FYQ');
    expect(meta!.courseId).toBe('1BACH');
  });

  it('genera ejercicios válidos y autoverificables en los 4 niveles', () => {
    for (const level of [1, 2, 3, 4] as const) {
      const exercise = generateReacciones(level);
      expect(exercise.topicId).toBe('fyq-1bach-reacciones');
      expect(exercise.source).toBe('generator');
      expect(exercise.level).toBe(level);
      expect(exercise.steps.length).toBeGreaterThanOrEqual(2);

      for (const step of exercise.steps) {
        expect(step.expectedAnswers.length).toBeGreaterThan(0);
        const firstExpected = step.expectedAnswers[0];
        const isValid = validateStepAnswer(
          firstExpected,
          step.expectedAnswers,
          step.unit,
          step.inputType,
          step.unit
        );
        expect(isValid).toBe(true);

        if (step.inputType === 'choice') {
          expect(step.choices).toBeDefined();
          expect(step.choices!.length).toBeGreaterThan(0);
          expect(step.choices).toContain(firstExpected);
        }
        if (step.inputType === 'value_with_unit') {
          expect(step.unit).toBeDefined();
          if (step.unitOptions) {
            expect(step.unitOptions).toContain(step.unit);
          }
        }
      }
    }
  });

  it('está conectado en getExerciseForTopic', () => {
    const exercise = getExerciseForTopic('fyq-1bach-reacciones', 3);
    expect(exercise.topicId).toBe('fyq-1bach-reacciones');
  });
});
