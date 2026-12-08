import { describe, it, expect } from 'vitest';
import { CURRICULUM_TOPICS } from '@/lib/curriculum';
import { getExerciseForTopic } from '@/lib/generators';
import { validateStepAnswer } from '@/lib/math-validator';

const RUNS = 30;

describe('generadores paramétricos: catálogo ilimitado por tema y nivel', () => {
  it('cada tema×nivel produce ≥3 enunciados distintos y pasos auto-verificables en 30 ejecuciones', () => {
    for (const topic of CURRICULUM_TOPICS) {
      for (const level of [1, 2, 3, 4] as const) {
        const instances = Array.from({ length: RUNS }, () =>
          getExerciseForTopic(topic.id, level)
        );

        const statements = new Set(instances.map((e) => e.statementLatex));
        expect(
          statements.size,
          `variedad insuficiente en ${topic.id} nivel ${level}: ${statements.size} enunciado(s) distintos en ${RUNS} ejecuciones`
        ).toBeGreaterThanOrEqual(3);

        for (const ex of instances) {
          expect(ex.topicId).toBe(topic.id);
          expect(ex.level).toBe(level);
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
            expect(
              isValid,
              `paso ${step.stepNumber} inválido en ${topic.id} nivel ${level}: "${firstExpected}"`
            ).toBe(true);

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
    }
  });
});
