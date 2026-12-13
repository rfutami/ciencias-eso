import { describe, it, expect } from 'vitest';
import { CURRICULUM_TOPICS } from '@/lib/curriculum';
import {
  EXAM_PROBLEMS,
  pickExamProblem,
  countExamProblems,
  prefersBankProblem,
} from '@/lib/bank/exam-problems';
import { validateStepAnswer } from '@/lib/math-validator';

function numerosProblems(level: 3 | 4) {
  return EXAM_PROBLEMS.filter((p) => p.topicId === 'mat-2eso-numeros' && p.level === level);
}

describe('problemas de razonamiento m.c.m./m.c.d. en 2º ESO', () => {
  it('incluye al menos 6 problemas de nivel 4 y 2 de nivel 3', () => {
    expect(numerosProblems(4).length).toBeGreaterThanOrEqual(6);
    expect(numerosProblems(3).length).toBeGreaterThanOrEqual(2);
  });

  it('todos son del banco y con pasos auto-verificables', () => {
    for (const problem of [...numerosProblems(4), ...numerosProblems(3)]) {
      expect(problem.source).toBe('bank');
      for (const step of problem.steps) {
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
  });
});

describe('pickExamProblem (conexión con el banco de exámenes)', () => {
  it('devuelve un problema del banco cuando existe para el tema y el nivel', () => {
    const sample = EXAM_PROBLEMS[0];
    const problem = pickExamProblem(sample.topicId, sample.level);

    expect(problem).toBeDefined();
    expect(problem!.topicId).toBe(sample.topicId);
    expect(problem!.level).toBe(sample.level);
    expect(problem!.source).toBe('bank');
  });

  it('devuelve undefined cuando el banco no tiene problemas para ese tema', () => {
    const bankTopicIds = new Set(EXAM_PROBLEMS.map((p) => p.topicId));
    const topicWithoutBank = CURRICULUM_TOPICS.find((t) => !bankTopicIds.has(t.id));
    expect(topicWithoutBank).toBeDefined();

    expect(pickExamProblem(topicWithoutBank!.id, 4)).toBeUndefined();
  });

  it('devuelve undefined cuando el banco no tiene problemas para ese nivel', () => {
    const bankTopicId = EXAM_PROBLEMS[0].topicId;
    const levelWithoutBank = ([1, 2, 3, 4] as const).find(
      (level) => !EXAM_PROBLEMS.some((p) => p.topicId === bankTopicId && p.level === level)
    );
    expect(levelWithoutBank).toBeDefined();

    expect(pickExamProblem(bankTopicId, levelWithoutBank!)).toBeUndefined();
  });
});

describe('selección de nivel 4 con varios problemas de banco', () => {
  it('countExamProblems cuenta los problemas por tema y nivel', () => {
    expect(countExamProblems('mat-2eso-numeros', 4)).toBeGreaterThanOrEqual(2);
    expect(countExamProblems('mat-2eso-numeros', 1)).toBe(0);
  });

  it('prefersBankProblem exige nivel 4 y al menos 2 problemas del banco', () => {
    expect(prefersBankProblem('mat-2eso-numeros', 4)).toBe(true);
    expect(prefersBankProblem('mat-2eso-numeros', 3)).toBe(false);

    const unico = EXAM_PROBLEMS.find(
      (p) => p.level === 4 && countExamProblems(p.topicId, 4) === 1
    );
    expect(unico).toBeDefined();
    expect(prefersBankProblem(unico!.topicId, 4)).toBe(false);
  });
});
