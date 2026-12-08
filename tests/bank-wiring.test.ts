import { describe, it, expect } from 'vitest';
import { CURRICULUM_TOPICS } from '@/lib/curriculum';
import { EXAM_PROBLEMS, pickExamProblem } from '@/lib/bank/exam-problems';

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
    const levelsInBank = new Set(EXAM_PROBLEMS.map((p) => p.level));
    const levelWithoutBank = (levelsInBank.has(3) ? 4 : 3) as 3 | 4;
    expect(levelsInBank.has(levelWithoutBank)).toBe(false);

    expect(pickExamProblem(bankTopicId, levelWithoutBank)).toBeUndefined();
  });
});
