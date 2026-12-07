import { describe, it, expect } from 'vitest';
import { CURRICULUM_TOPICS } from '@/lib/curriculum';
import { getExerciseForTopic } from '@/lib/generators';
import { validateStepAnswer } from '@/lib/math-validator';

describe('Catálogo Curricular y Generadores Híbridos', () => {
  it('incluye los 15 bloques curriculares (5 Mates 2ESO, 5 Mates 1BACH, 5 FyQ 1BACH)', () => {
    const mat2eso = CURRICULUM_TOPICS.filter((t) => t.courseId === '2ESO' && t.subjectId === 'MAT');
    const mat1bach = CURRICULUM_TOPICS.filter((t) => t.courseId === '1BACH' && t.subjectId === 'MAT');
    const fyq1bach = CURRICULUM_TOPICS.filter((t) => t.courseId === '1BACH' && t.subjectId === 'FYQ');

    expect(mat2eso.length).toBeGreaterThanOrEqual(5);
    expect(mat1bach.length).toBeGreaterThanOrEqual(5);
    expect(fyq1bach.length).toBeGreaterThanOrEqual(5);
  });

  it('genera ejercicios válidos con pasos coherentes y auto-verificables en todos los temas', () => {
    for (const topic of CURRICULUM_TOPICS) {
      for (const level of [1, 2, 3, 4] as const) {
        const ex = getExerciseForTopic(topic.id, level);
        expect(ex.topicId).toBe(topic.id);
        expect(ex.steps.length).toBeGreaterThanOrEqual(2);

        for (const step of ex.steps) {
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
        }
      }
    }
  });
});
