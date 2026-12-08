import { CurriculumTopic, getTopicMeta } from '@/lib/curriculum';
import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';

export function ri(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function fmt(n: number, decimals = 2): string {
  return String(Number(n.toFixed(decimals)));
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

export function reduceFraction(n: number, d: number): { n: number; d: number } {
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

export function fracStr(n: number, d: number): string {
  return d === 1 ? String(n) : `${n}/${d}`;
}

export function linStr(m: number, n: number): string {
  const mx = m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`;
  return n === 0 ? mx : `${mx}${n > 0 ? '+' : '-'}${Math.abs(n)}`;
}

const SUBSCRIPT_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];

export function subscriptDigits(s: string): string {
  return s.replace(/\d/g, (d) => SUBSCRIPT_DIGITS[Number(d)]);
}

export function exerciseId(topicId: string, level: number): string {
  return `gen-${topicId}-${level}-${Math.random().toString(36).slice(2, 8)}`;
}

export function topicMetaOrThrow(topicId: string): CurriculumTopic {
  const meta = getTopicMeta(topicId);
  if (!meta) {
    throw new Error(`Tema desconocido: ${topicId}`);
  }
  return meta;
}

export function baseExercise(
  topicId: string,
  level: DifficultyLevel,
  id: string,
  source: ExerciseInstance['source'] = 'generator'
): Pick<
  ExerciseInstance,
  'id' | 'subjectId' | 'courseId' | 'blockId' | 'topicId' | 'level' | 'source'
> {
  const meta = topicMetaOrThrow(topicId);
  return {
    id,
    subjectId: meta.subjectId,
    courseId: meta.courseId,
    blockId: meta.blockId,
    topicId: meta.id,
    level,
    source,
  };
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
