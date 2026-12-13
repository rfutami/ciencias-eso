import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { baseExercise, exerciseId, makeStep, pick, subscriptDigits } from './helpers';

export type OrganicFamily =
  | 'alcano'
  | 'alqueno'
  | 'alquino'
  | 'alcohol'
  | 'aldehido'
  | 'cetona'
  | 'acido'
  | 'ester'
  | 'amina'
  | 'amida'
  | 'nitrilo';

interface OrganicCompound {
  family: OrganicFamily;
  name: string;
  nameVariants: string[];
  formula: string;
  formulaVariants: string[];
  formulaLatex: string;
  carbons: number;
}

const FAMILY_GROUP: Record<OrganicFamily, string> = {
  alcano: 'Alcano (solo enlaces simples C–C)',
  alqueno: 'Alqueno (doble enlace C=C)',
  alquino: 'Alquino (triple enlace C≡C)',
  alcohol: 'Alcohol (grupo hidroxilo –OH)',
  aldehido: 'Aldehído (grupo carbonilo terminal –CHO)',
  cetona: 'Cetona (grupo carbonilo –CO–)',
  acido: 'Ácido carboxílico (grupo carboxilo –COOH)',
  ester: 'Éster (grupo éster –COO–)',
  amina: 'Amina (grupo amino –NH₂)',
  amida: 'Amida (grupo amida –CONH₂)',
  nitrilo: 'Nitrilo (grupo ciano –C≡N)',
};

function compound(
  family: OrganicFamily,
  name: string,
  formula: string,
  formulaLatex: string,
  carbons: number,
  extraNameVariants: string[] = [],
  extraFormulaVariants: string[] = []
): OrganicCompound {
  return {
    family,
    name,
    nameVariants: [name, ...extraNameVariants],
    formula,
    formulaVariants: [formula, formula.replace(/-/g, ''), ...extraFormulaVariants],
    formulaLatex,
    carbons,
  };
}

const COMPOUNDS: OrganicCompound[] = [
  compound('alcano', 'metano', 'CH4', String.raw`\(\mathrm{CH_4}\)`, 1),
  compound('alcano', 'etano', 'CH3-CH3', String.raw`\(\mathrm{CH_3-CH_3}\)`, 2),
  compound('alcano', 'propano', 'CH3-CH2-CH3', String.raw`\(\mathrm{CH_3-CH_2-CH_3}\)`, 3),
  compound('alcano', 'butano', 'CH3-CH2-CH2-CH3', String.raw`\(\mathrm{CH_3-CH_2-CH_2-CH_3}\)`, 4),

  compound('alqueno', 'eteno', 'CH2=CH2', String.raw`\(\mathrm{CH_2=CH_2}\)`, 2, ['etileno']),
  compound('alqueno', 'propeno', 'CH2=CH-CH3', String.raw`\(\mathrm{CH_2=CH-CH_3}\)`, 3, ['propileno']),
  compound('alqueno', 'but-1-eno', 'CH2=CH-CH2-CH3', String.raw`\(\mathrm{CH_2=CH-CH_2-CH_3}\)`, 4, ['1-buteno']),

  compound('alquino', 'etino', 'CH≡CH', String.raw`\(\mathrm{CH\equiv CH}\)`, 2, ['acetileno'], ['CH#CH', 'HC#CH', 'HC≡CH', 'C2H2']),
  compound('alquino', 'propino', 'CH≡C-CH3', String.raw`\(\mathrm{CH\equiv C-CH_3}\)`, 3, [], ['CH#C-CH3', 'CH3-C#CH']),
  compound('alquino', 'but-1-ino', 'CH≡C-CH2-CH3', String.raw`\(\mathrm{CH\equiv C-CH_2-CH_3}\)`, 4, ['1-butino'], ['CH#C-CH2-CH3']),

  compound('alcohol', 'metanol', 'CH3-OH', String.raw`\(\mathrm{CH_3-OH}\)`, 1, ['alcohol metílico']),
  compound('alcohol', 'etanol', 'CH3-CH2-OH', String.raw`\(\mathrm{CH_3-CH_2-OH}\)`, 2, ['alcohol etílico']),
  compound('alcohol', 'propan-1-ol', 'CH3-CH2-CH2-OH', String.raw`\(\mathrm{CH_3-CH_2-CH_2-OH}\)`, 3, ['1-propanol']),

  compound('aldehido', 'metanal', 'HCHO', String.raw`\(\mathrm{HCHO}\)`, 1, ['formaldehído']),
  compound('aldehido', 'etanal', 'CH3-CHO', String.raw`\(\mathrm{CH_3-CHO}\)`, 2, ['acetaldehído']),
  compound('aldehido', 'propanal', 'CH3-CH2-CHO', String.raw`\(\mathrm{CH_3-CH_2-CHO}\)`, 3),

  compound('cetona', 'propanona', 'CH3-CO-CH3', String.raw`\(\mathrm{CH_3-CO-CH_3}\)`, 3, ['acetona']),
  compound('cetona', 'butanona', 'CH3-CO-CH2-CH3', String.raw`\(\mathrm{CH_3-CO-CH_2-CH_3}\)`, 4, ['butan-2-ona', '2-butanona']),

  compound('acido', 'ácido metanoico', 'HCOOH', String.raw`\(\mathrm{HCOOH}\)`, 1, ['ácido fórmico']),
  compound('acido', 'ácido etanoico', 'CH3-COOH', String.raw`\(\mathrm{CH_3-COOH}\)`, 2, ['ácido acético']),
  compound('acido', 'ácido propanoico', 'CH3-CH2-COOH', String.raw`\(\mathrm{CH_3-CH_2-COOH}\)`, 3, ['ácido propiónico']),

  compound('ester', 'etanoato de metilo', 'CH3-COO-CH3', String.raw`\(\mathrm{CH_3-COO-CH_3}\)`, 2),
  compound('ester', 'etanoato de etilo', 'CH3-COO-CH2-CH3', String.raw`\(\mathrm{CH_3-COO-CH_2-CH_3}\)`, 3, ['acetato de etilo']),
  compound('ester', 'propanoato de metilo', 'CH3-CH2-COO-CH3', String.raw`\(\mathrm{CH_3-CH_2-COO-CH_3}\)`, 3),

  compound('amina', 'metilamina', 'CH3-NH2', String.raw`\(\mathrm{CH_3-NH_2}\)`, 1, ['metanamina']),
  compound('amina', 'etilamina', 'CH3-CH2-NH2', String.raw`\(\mathrm{CH_3-CH_2-NH_2}\)`, 2, ['etanamina']),
  compound('amina', 'propilamina', 'CH3-CH2-CH2-NH2', String.raw`\(\mathrm{CH_3-CH_2-CH_2-NH_2}\)`, 3, ['propan-1-amina', '1-propanamina']),

  compound('amida', 'metanamida', 'HCONH2', String.raw`\(\mathrm{HCONH_2}\)`, 1, ['formamida']),
  compound('amida', 'etanamida', 'CH3-CONH2', String.raw`\(\mathrm{CH_3-CONH_2}\)`, 2, ['acetamida']),

  compound('nitrilo', 'etanonitrilo', 'CH3-CN', String.raw`\(\mathrm{CH_3-CN}\)`, 2, ['acetonitrilo']),
  compound('nitrilo', 'propanonitrilo', 'CH3-CH2-CN', String.raw`\(\mathrm{CH_3-CH_2-CN}\)`, 3, ['propionitrilo']),
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const ALL_FAMILIES = Object.keys(FAMILY_GROUP) as OrganicFamily[];

function groupChoices(family: OrganicFamily): string[] {
  const correct = FAMILY_GROUP[family];
  const others = ALL_FAMILIES.filter((f) => f !== family).map((f) => FAMILY_GROUP[f]);
  return shuffle([correct, ...shuffle(others).slice(0, 3)]);
}

function nameChoices(compoundItem: OrganicCompound): string[] {
  const otherNames = Array.from(
    new Set(COMPOUNDS.filter((c) => c.name !== compoundItem.name).map((c) => c.name))
  );
  return shuffle([compoundItem.name, ...shuffle(otherNames).slice(0, 3)]);
}

function formulaVisual(compoundItem: OrganicCompound): ExerciseInstance['visualSpec'] {
  return {
    type: 'chemistry_structure',
    config: { formula: subscriptDigits(compoundItem.formula) },
  };
}

function nameVisual(compoundItem: OrganicCompound): ExerciseInstance['visualSpec'] {
  return {
    type: 'chemistry_structure',
    config: { name: compoundItem.name },
  };
}

export function generateOrganica(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-organica';
  const id = exerciseId(topicId, level);
  const compoundItem = pick(COMPOUNDS);

  if (level === 1) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿A qué grupo funcional pertenece el compuesto?',
        compoundItem.formulaLatex,
        'choice',
        [FAMILY_GROUP[compoundItem.family]],
        'Fíjate en los heteroátomos (O, N) y en los enlaces múltiples C=C o C≡C.',
        `El compuesto es un ${FAMILY_GROUP[compoundItem.family]}.`,
        'grupo_funcional',
        { choices: groupChoices(compoundItem.family) }
      ),
      makeStep(
        2,
        '¿Cuántos átomos de carbono tiene la molécula?',
        compoundItem.formulaLatex,
        'number',
        [String(compoundItem.carbons)],
        'Cuenta todos los átomos de C, incluidos los del grupo funcional.',
        `Tiene ${compoundItem.carbons} átomo(s) de carbono.`,
        'numero_carbonos'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Química orgánica: grupo funcional',
      statementLatex: `Observa la fórmula ${compoundItem.formulaLatex}. Identifica su grupo funcional y cuenta los carbonos.`,
      visualSpec: formulaVisual(compoundItem),
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿A qué grupo funcional pertenece el compuesto?',
        compoundItem.formulaLatex,
        'choice',
        [FAMILY_GROUP[compoundItem.family]],
        'Fíjate en el átomo característico unido a la cadena de carbono.',
        `El compuesto es un ${FAMILY_GROUP[compoundItem.family]}.`,
        'grupo_funcional',
        { choices: groupChoices(compoundItem.family) }
      ),
      makeStep(
        2,
        '¿Cuál es su nombre IUPAC?',
        compoundItem.formulaLatex,
        'choice',
        [compoundItem.name],
        'Combina el prefijo de la cadena (met-, et-, prop-…) con el sufijo del grupo funcional.',
        `El nombre correcto es ${compoundItem.name}.`,
        'nombre_iupac',
        { choices: nameChoices(compoundItem) }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Química orgánica: nombre IUPAC',
      statementLatex: `Observa la fórmula ${compoundItem.formulaLatex}. ¿Cuál es su nombre IUPAC?`,
      visualSpec: formulaVisual(compoundItem),
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `¿Cuántos átomos de carbono tiene el ${compoundItem.name}?`,
        compoundItem.name,
        'number',
        [String(compoundItem.carbons)],
        'Cuenta la cadena principal, incluido el carbono del grupo funcional.',
        `El ${compoundItem.name} tiene ${compoundItem.carbons} átomo(s) de carbono.`,
        'numero_carbonos'
      ),
      makeStep(
        2,
        `Escribe la fórmula desarrollada del ${compoundItem.name}.`,
        compoundItem.name,
        'expression',
        compoundItem.formulaVariants,
        'Une los carbonos con guiones y coloca el grupo funcional al final. Puedes escribir la fórmula con o sin guiones.',
        `La fórmula es ${compoundItem.formula}.`,
        'formula_organica'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Química orgánica: fórmula',
      statementLatex: `Escribe la fórmula desarrollada del ${compoundItem.name}.`,
      visualSpec: nameVisual(compoundItem),
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      '¿A qué grupo funcional pertenece el compuesto?',
      compoundItem.formulaLatex,
      'choice',
      [FAMILY_GROUP[compoundItem.family]],
      'Localiza el grupo característico: hidroxilo, carbonilo, carboxilo, éster, amino, amida o ciano.',
      `El compuesto es un ${FAMILY_GROUP[compoundItem.family]}.`,
      'grupo_funcional',
      { choices: groupChoices(compoundItem.family) }
    ),
    makeStep(
      2,
      '¿Cuántos átomos de carbono tiene la molécula?',
      compoundItem.formulaLatex,
      'number',
      [String(compoundItem.carbons)],
      'Cuenta todos los átomos de C, incluidos los del grupo funcional.',
      `Tiene ${compoundItem.carbons} átomo(s) de carbono.`,
      'numero_carbonos'
    ),
    makeStep(
      3,
      'Escribe el nombre IUPAC del compuesto.',
      compoundItem.formulaLatex,
      'expression',
      compoundItem.nameVariants,
      'Usa el prefijo de la cadena y el sufijo del grupo funcional; si hace falta, indica la posición del grupo.',
      `El nombre es ${compoundItem.name}.`,
      'nombre_iupac'
    ),
  ];

  return {
    ...baseExercise(topicId, level, id),
    title: 'Química orgánica: problema tipo examen',
    statementLatex: `Observa la fórmula ${compoundItem.formulaLatex}. Identifica el grupo, cuenta los carbonos y escribe su nombre IUPAC.`,
    visualSpec: formulaVisual(compoundItem),
    steps,
  };
}
