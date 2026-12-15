import { describe, it, expect } from 'vitest';
import { getTopicMeta } from '@/lib/curriculum';
import { getExerciseForTopic } from '@/lib/generators';
import { generateEstadistica } from '@/lib/generators/estadistica';
import { validateStepAnswer } from '@/lib/math-validator';

describe('generador de estadística y probabilidad (Matemáticas 2.º ESO)', () => {
  it('el tema existe en el currículo', () => {
    const meta = getTopicMeta('mat-2eso-estadistica');
    expect(meta).toBeDefined();
    expect(meta!.subjectId).toBe('MAT');
    expect(meta!.courseId).toBe('2ESO');
  });

  it('genera ejercicios válidos y autoverificables en los 4 niveles', () => {
    for (const level of [1, 2, 3, 4] as const) {
      const exercise = generateEstadistica(level);
      expect(exercise.topicId).toBe('mat-2eso-estadistica');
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
      }
    }
  });

  it('está conectado en getExerciseForTopic', () => {
    const exercise = getExerciseForTopic('mat-2eso-estadistica', 2);
    expect(exercise.topicId).toBe('mat-2eso-estadistica');
  });
});
