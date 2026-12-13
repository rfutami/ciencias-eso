import { StepInputType } from '@/types/exercise';

export function normalizeMathInput(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/^[a-zA-Z₁₂₀]+\s*=\s*/, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function parseNumericOrFraction(val: string): number | null {
  const clean = normalizeMathInput(val);
  if (/^-?\d+(\.\d+)?\/\d+(\.\d+)?$/.test(clean)) {
    const [num, den] = clean.split('/').map(Number);
    return den !== 0 ? num / den : null;
  }
  if (/^-?\d+(\.\d+)?$/.test(clean)) {
    return Number(clean);
  }
  return null;
}

export function validateStepAnswer(
  userInput: string,
  expectedAnswers: string[],
  expectedUnit?: string,
  inputType: StepInputType = 'expression',
  userUnit?: string
): boolean {
  if (!userInput || !userInput.trim()) return false;

  if (inputType === 'value_with_unit' && expectedUnit) {
    if (!userUnit || userUnit.trim() !== expectedUnit.trim()) {
      return false;
    }
  }

  if (inputType === 'multi_value') {
    const splitUser = userInput
      .split(/[;,]/)
      .map((s) => normalizeMathInput(s))
      .filter(Boolean)
      .sort();

    return expectedAnswers.some((exp) => {
      const splitExp = exp
        .split(/[;,]/)
        .map((s) => normalizeMathInput(s))
        .filter(Boolean)
        .sort();
      return (
        splitUser.length === splitExp.length &&
        splitUser.every((val, idx) => val === splitExp[idx])
      );
    });
  }

  const normalizedUser = normalizeMathInput(userInput);
  const userNum = parseNumericOrFraction(normalizedUser);

  return expectedAnswers.some((exp) => {
    const normalizedExp = normalizeMathInput(exp);
    if (normalizedUser === normalizedExp) return true;

    const expNum = parseNumericOrFraction(normalizedExp);
    if (userNum !== null && expNum !== null) {
      return Math.abs(userNum - expNum) < 1e-6;
    }
    return false;
  });
}
