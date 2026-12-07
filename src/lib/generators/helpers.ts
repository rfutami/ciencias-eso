import { ExerciseStep } from '@/types/exercise';

export function ri(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function fmt(n: number, decimals = 2): string {
  return String(Number(n.toFixed(decimals)));
}

export function exerciseId(topicId: string, level: number): string {
  return `gen-${topicId}-${level}-${Math.random().toString(36).slice(2, 8)}`;
}

export function makeStep(
  stepNumber: number,
  instruction: string,
  expressionTemplateLatex: string,
  inputType: ExerciseStep['inputType'],
  expectedAnswers: string[],
  hintLatex: string,
  explanationLatex: string,
  errorTag: string,
  extra: Partial<ExerciseStep> = {}
): ExerciseStep {
  return {
    stepNumber,
    instruction,
    expressionTemplateLatex,
    inputType,
    expectedAnswers,
    hintLatex,
    explanationLatex,
    errorTag,
    ...extra,
  };
}
