import { describe, it, expect } from 'vitest';
import { CURRICULUM_TOPICS, getTopicMeta } from '@/lib/curriculum';
import { getExerciseForTopic } from '@/lib/generators';
import { validateStepAnswer } from '@/lib/math-validator';
import { EXAM_PROBLEMS, getExamProblem } from '@/lib/bank/exam-problems';

describe('Catálogo Curricular y Generadores Híbridos', () => {
  it('incluye los 21 bloques curriculares (5 Mates 2ESO, 5 Mates 1BACH, 11 FyQ 1BACH)', () => {
    const mat2eso = CURRICULUM_TOPICS.filter((t) => t.courseId === '2ESO' && t.subjectId === 'MAT');
    const mat1bach = CURRICULUM_TOPICS.filter((t) => t.courseId === '1BACH' && t.subjectId === 'MAT');
    const fyq1bach = CURRICULUM_TOPICS.filter((t) => t.courseId === '1BACH' && t.subjectId === 'FYQ');

    expect(CURRICULUM_TOPICS.length).toBe(21);
    expect(new Set(CURRICULUM_TOPICS.map((t) => t.id)).size).toBe(21);
    expect(mat2eso.length).toBeGreaterThanOrEqual(5);
    expect(mat1bach.length).toBeGreaterThanOrEqual(5);
    expect(fyq1bach.length).toBeGreaterThanOrEqual(11);
  });

  it('genera ejercicios válidos con pasos coherentes y auto-verificables en todos los temas', () => {
    for (const topic of CURRICULUM_TOPICS) {
      const meta = getTopicMeta(topic.id);
      expect(meta).toBeDefined();

      for (const level of [1, 2, 3, 4] as const) {
        const ex = getExerciseForTopic(topic.id, level);
        expect(ex.topicId).toBe(topic.id);
        expect(ex.level).toBe(level);
        expect(ex.subjectId).toBe(meta!.subjectId);
        expect(ex.courseId).toBe(meta!.courseId);
        expect(ex.blockId).toBe(meta!.blockId);
        expect(ex.source).toBe('generator');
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
    }
  });

  it('banco de problemas: al menos 6, con source bank, pasos auto-verificables y búsqueda por tema', () => {
    expect(EXAM_PROBLEMS.length).toBeGreaterThanOrEqual(6);

    for (const problem of EXAM_PROBLEMS) {
      expect(problem.source).toBe('bank');
      const meta = getTopicMeta(problem.topicId);
      expect(meta).toBeDefined();
      expect(problem.subjectId).toBe(meta!.subjectId);
      expect(problem.courseId).toBe(meta!.courseId);
      expect(problem.blockId).toBe(meta!.blockId);

      for (const step of problem.steps) {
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

    const sample = EXAM_PROBLEMS[0];
    const found = getExamProblem(sample.topicId, sample.level);
    expect(found).toBeDefined();
    expect(found!.topicId).toBe(sample.topicId);
    expect(found!.level).toBe(sample.level);

    const bankTopicIds = new Set(EXAM_PROBLEMS.map((p) => p.topicId));
    const topicWithoutBank = CURRICULUM_TOPICS.find((t) => !bankTopicIds.has(t.id));
    expect(topicWithoutBank).toBeDefined();
    expect(getExamProblem(topicWithoutBank!.id, 4)).toBeUndefined();
  });
});
