import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { baseExercise, exerciseId, makeStep, pick } from './helpers';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface ConceptQuestion {
  prompt: string;
  options: string[];
  answer: string;
  hint: string;
  explanation: string;
}

const CONCEPT_QUESTIONS: ConceptQuestion[] = [
  {
    prompt: '¿Qué científico ordenó los elementos por masa atómica y dejó huecos para elementos aún no descubiertos?',
    options: ['Mendeleiev', 'Lavoisier', 'Rutherford', 'Bohr'],
    answer: 'Mendeleiev',
    hint: 'Su tabla periódica predijo las propiedades de elementos desconocidos.',
    explanation: 'Mendeleiev ordenó los elementos por masa atómica y predijo los que faltaban por descubrir.',
  },
  {
    prompt: '¿Qué científico propuso la ley de conservación de la masa?',
    options: ['Lavoisier', 'Dalton', 'Thomson', 'Mendeleiev'],
    answer: 'Lavoisier',
    hint: 'Sus trabajos sobre la combustión y el oxígeno fueron clave.',
    explanation: 'Lavoisier estableció que en una reacción química la masa se conserva.',
  },
  {
    prompt: '¿Qué modelo atómico describe el átomo como una esfera maciza e indivisible?',
    options: ['Dalton', 'Thomson', 'Rutherford', 'Bohr'],
    answer: 'Dalton',
    hint: 'Es el modelo más antiguo de los cuatro, del siglo XIX.',
    explanation: 'Dalton propuso que la materia está formada por esferas macizas e indivisibles.',
  },
  {
    prompt: '¿Qué modelo propone electrones incrustados en una esfera positiva (modelo del pudín)?',
    options: ['Thomson', 'Dalton', 'Rutherford', 'Bohr'],
    answer: 'Thomson',
    hint: 'Tras descubrir el electrón, se imaginó un átomo con carga positiva y electrones dentro.',
    explanation: 'El modelo de Thomson describe el átomo como una esfera positiva con electrones incrustados.',
  },
  {
    prompt: '¿Qué modelo introduce un núcleo central positivo con electrones orbitando alrededor?',
    options: ['Rutherford', 'Thomson', 'Dalton', 'Bohr'],
    answer: 'Rutherford',
    hint: 'Surgió del experimento de la lámina fina de oro.',
    explanation: 'Rutherford dedujo que casi toda la masa y carga positiva está en un núcleo central.',
  },
  {
    prompt: '¿Qué modelo propone órbitas cuantizadas con energías permitidas?',
    options: ['Bohr', 'Rutherford', 'Dalton', 'Thomson'],
    answer: 'Bohr',
    hint: 'Explica los espectros discontinuos de emisión del átomo de hidrógeno.',
    explanation: 'Bohr propuso que los electrones solo pueden ocupar órbitas con energías cuantizadas.',
  },
  {
    prompt: '¿Qué científico contribuyó a ordenar los elementos según sus propiedades periódicas de forma independiente a Mendeleiev?',
    options: ['Meyer', 'Lavoisier', 'Bohr', 'Dalton'],
    answer: 'Meyer',
    hint: 'Sus tablas relacionaban el volumen atómico con el peso atómico.',
    explanation: 'Meyer ordenó los elementos en función de sus propiedades periódicas de forma independiente.',
  },
  {
    prompt: '¿Qué son los isótopos?',
    options: [
      'Átomos del mismo elemento con distinto número de neutrones',
      'Átomos de distintos elementos con igual masa',
      'Átomos con distinto número de protones',
      'Moléculas con enlaces covalentes',
    ],
    answer: 'Átomos del mismo elemento con distinto número de neutrones',
    hint: 'Tienen el mismo número atómico Z pero distinto número másico A.',
    explanation: 'Los isótopos de un elemento tienen el mismo Z y distinto número de neutrones.',
  },
];

interface AtomIsotope {
  symbol: string;
  name: string;
  z: number;
  a: number;
  shells: number[];
}

const ISOTOPES: AtomIsotope[] = [
  { symbol: 'Na', name: 'sodio', z: 11, a: 23, shells: [2, 8, 1] },
  { symbol: 'Cl', name: 'cloro', z: 17, a: 35, shells: [2, 8, 7] },
  { symbol: 'C', name: 'carbono', z: 6, a: 12, shells: [2, 4] },
  { symbol: 'C', name: 'carbono', z: 6, a: 14, shells: [2, 4] },
  { symbol: 'Al', name: 'aluminio', z: 13, a: 27, shells: [2, 8, 3] },
  { symbol: 'O', name: 'oxígeno', z: 8, a: 16, shells: [2, 6] },
  { symbol: 'Ca', name: 'calcio', z: 20, a: 40, shells: [2, 8, 8, 2] },
];

interface PeriodicElement {
  symbol: string;
  shells: number[];
  valence: number;
  period: number;
  group: number;
  configLatex: string;
}

const PERIODIC_ELEMENTS: PeriodicElement[] = [
  { symbol: 'Na', shells: [2, 8, 1], valence: 1, period: 3, group: 1, configLatex: String.raw`\(\mathrm{1s^2\,2s^2\,2p^6\,3s^1}\)` },
  { symbol: 'Mg', shells: [2, 8, 2], valence: 2, period: 3, group: 2, configLatex: String.raw`\(\mathrm{1s^2\,2s^2\,2p^6\,3s^2}\)` },
  { symbol: 'Al', shells: [2, 8, 3], valence: 3, period: 3, group: 13, configLatex: String.raw`\(\mathrm{1s^2\,2s^2\,2p^6\,3s^2\,3p^1}\)` },
  { symbol: 'C', shells: [2, 4], valence: 4, period: 2, group: 14, configLatex: String.raw`\(\mathrm{1s^2\,2s^2\,2p^2}\)` },
  { symbol: 'O', shells: [2, 6], valence: 6, period: 2, group: 16, configLatex: String.raw`\(\mathrm{1s^2\,2s^2\,2p^4}\)` },
  { symbol: 'Cl', shells: [2, 8, 7], valence: 7, period: 3, group: 17, configLatex: String.raw`\(\mathrm{1s^2\,2s^2\,2p^6\,3s^2\,3p^5}\)` },
  { symbol: 'K', shells: [2, 8, 8, 1], valence: 1, period: 4, group: 1, configLatex: String.raw`\(\mathrm{1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^1}\)` },
  { symbol: 'Ca', shells: [2, 8, 8, 2], valence: 2, period: 4, group: 2, configLatex: String.raw`\(\mathrm{1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2}\)` },
];

interface PropertyComparison {
  a: string;
  b: string;
  property: 'radio' | 'ionizacion';
  answer: string;
  explanation: string;
}

const COMPARISONS: PropertyComparison[] = [
  { a: 'Na', b: 'Cl', property: 'radio', answer: 'Na', explanation: 'En un mismo periodo el radio atómico disminuye hacia la derecha; Na está más a la izquierda que Cl.' },
  { a: 'Na', b: 'Cl', property: 'ionizacion', answer: 'Cl', explanation: 'En un mismo periodo la energía de ionización aumenta hacia la derecha; Cl está más a la derecha que Na.' },
  { a: 'K', b: 'Na', property: 'radio', answer: 'K', explanation: 'En un mismo grupo el radio atómico aumenta al bajar de periodo; K está en el periodo 4 y Na en el 3.' },
  { a: 'K', b: 'Na', property: 'ionizacion', answer: 'Na', explanation: 'En un mismo grupo la energía de ionización disminuye al bajar de periodo; Na está más arriba.' },
  { a: 'C', b: 'O', property: 'radio', answer: 'C', explanation: 'En el periodo 2 el radio atómico disminuye hacia la derecha; C está a la izquierda de O.' },
  { a: 'C', b: 'O', property: 'ionizacion', answer: 'O', explanation: 'En el periodo 2 la energía de ionización aumenta hacia la derecha; O está a la derecha de C.' },
  { a: 'Mg', b: 'Ca', property: 'radio', answer: 'Ca', explanation: 'En el grupo 2 el radio atómico aumenta al bajar de periodo; Ca está en el periodo 4.' },
  { a: 'Mg', b: 'Ca', property: 'ionizacion', answer: 'Mg', explanation: 'En el grupo 2 la energía de ionización disminuye al bajar de periodo; Mg está más arriba.' },
];

interface BondCase {
  left: string;
  right: string;
  leftValence: number;
  rightValence: number;
  pairKind: string;
  bond: string;
  formula: string;
  formulaVariants: string[];
  explanation: string;
}

const BOND_CASES: BondCase[] = [
  {
    left: 'Na',
    right: 'Cl',
    leftValence: 1,
    rightValence: 7,
    pairKind: 'metal y no metal',
    bond: 'iónico',
    formula: 'NaCl',
    formulaVariants: ['NaCl'],
    explanation: 'El Na es un metal y el Cl un no metal: el metal cede un electrón al no metal y se forma un enlace iónico.',
  },
  {
    left: 'Mg',
    right: 'O',
    leftValence: 2,
    rightValence: 6,
    pairKind: 'metal y no metal',
    bond: 'iónico',
    formula: 'MgO',
    formulaVariants: ['MgO'],
    explanation: 'El Mg cede dos electrones al O; la proporción 1:1 da la fórmula MgO.',
  },
  {
    left: 'H',
    right: 'Cl',
    leftValence: 1,
    rightValence: 7,
    pairKind: 'dos no metales',
    bond: 'covalente',
    formula: 'HCl',
    formulaVariants: ['HCl'],
    explanation: 'Dos no metales comparten electrones mediante enlace covalente.',
  },
  {
    left: 'H',
    right: 'O',
    leftValence: 1,
    rightValence: 6,
    pairKind: 'dos no metales',
    bond: 'covalente',
    formula: 'H2O',
    formulaVariants: ['H2O'],
    explanation: 'El O comparte un par de electrones con cada H; por eso la fórmula es H2O.',
  },
  {
    left: 'C',
    right: 'O',
    leftValence: 4,
    rightValence: 6,
    pairKind: 'dos no metales',
    bond: 'covalente',
    formula: 'CO2',
    formulaVariants: ['CO2'],
    explanation: 'El C comparte dos pares de electrones con cada O; la fórmula es CO2.',
  },
  {
    left: 'N',
    right: 'H',
    leftValence: 5,
    rightValence: 1,
    pairKind: 'dos no metales',
    bond: 'covalente',
    formula: 'NH3',
    formulaVariants: ['NH3'],
    explanation: 'El N comparte un electrón con cada H; la fórmula es NH3.',
  },
  {
    left: 'H',
    right: 'H',
    leftValence: 1,
    rightValence: 1,
    pairKind: 'dos no metales',
    bond: 'covalente',
    formula: 'H2',
    formulaVariants: ['H2'],
    explanation: 'Dos átomos de H comparten un par de electrones; la fórmula es H2.',
  },
  {
    left: 'O',
    right: 'O',
    leftValence: 6,
    rightValence: 6,
    pairKind: 'dos no metales',
    bond: 'covalente',
    formula: 'O2',
    formulaVariants: ['O2'],
    explanation: 'Dos átomos de O comparten dos pares de electrones; la fórmula es O2.',
  },
];

export function generateEstructura(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-estructura';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const questions = shuffle(CONCEPT_QUESTIONS).slice(0, 2);
    const steps: ExerciseStep[] = questions.map((q, idx) =>
      makeStep(
        idx + 1,
        q.prompt,
        'Elige la opción correcta.',
        'choice',
        [q.answer],
        q.hint,
        q.explanation,
        'modelos_atomicos',
        { choices: shuffle(q.options) }
      )
    );
    return {
      ...baseExercise(topicId, level, id),
      title: 'Modelos atómicos y tabla periódica',
      statementLatex: `Responde a las preguntas sobre modelos atómicos y tabla periódica. Empieza por: ${questions[0].prompt}`,
      visualSpec: {
        type: 'chemistry_structure',
        config: { formula: '?', name: 'Modelos atómicos' },
      },
      steps,
    };
  }

  if (level === 2) {
    const item = pick(ISOTOPES);
    const neutrons = item.a - item.z;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el número de protones: coincide con el número atómico Z.',
        String.raw`\(\mathrm{protones} = ?\)`,
        'number',
        [String(item.z)],
        'El número atómico Z es el número de protones del núcleo.',
        `El ${item.name} tiene Z = ${item.z}, luego ${item.z} protones.`,
        'estructura_atomica'
      ),
      makeStep(
        2,
        String.raw`Calcula el número de neutrones: \(A - Z = ${item.a} - ${item.z}\).`,
        String.raw`\(${item.a} - ${item.z} = ?\)`,
        'number',
        [String(neutrons)],
        'El número másico A es la suma de protones y neutrones.',
        `Neutrones = ${item.a} − ${item.z} = ${neutrons}.`,
        'estructura_atomica'
      ),
      makeStep(
        3,
        '¿Cuántos electrones tiene el átomo neutro?',
        String.raw`\(\mathrm{electrones} = ?\)`,
        'number',
        [String(item.z)],
        'En un átomo neutro el número de electrones es igual al de protones.',
        `Un átomo neutro de ${item.name} tiene ${item.z} electrones.`,
        'estructura_atomica'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Estructura atómica e isótopos',
      statementLatex: String.raw`Un átomo de ${item.name} se representa como \(^{${item.a}}_{${item.z}}\mathrm{${item.symbol}}\). Calcula sus partículas subatómicas.`,
      visualSpec: {
        type: 'atom',
        config: { mode: 'shells', symbol: item.symbol, shells: item.shells },
      },
      steps,
    };
  }

  if (level === 3) {
    const element = pick(PERIODIC_ELEMENTS);
    const comparison = pick(COMPARISONS);
    const propertyQuestion =
      comparison.property === 'radio'
        ? `¿Qué elemento tiene mayor radio atómico: ${comparison.a} o ${comparison.b}?`
        : `¿Qué elemento tiene mayor energía de ionización: ${comparison.a} o ${comparison.b}?`;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Cuántos electrones de valencia tiene el elemento?',
        String.raw`\(\mathrm{electrones\ de\ valencia} = ?\)`,
        'number',
        [String(element.valence)],
        'Los electrones de valencia son los de la última capa (la más externa).',
        `La última capa tiene ${element.valence} electrones de valencia.`,
        'configuracion_electronica'
      ),
      makeStep(
        2,
        '¿En qué periodo de la tabla periódica está?',
        String.raw`\(\mathrm{periodo} = ?\)`,
        'number',
        [String(element.period)],
        'El periodo coincide con el número de capas electrónicas ocupadas.',
        `Tiene ${element.period} capas, así que está en el periodo ${element.period}.`,
        'configuracion_electronica'
      ),
      makeStep(
        3,
        '¿A qué grupo pertenece (numeración 1-18)?',
        String.raw`\(\mathrm{grupo} = ?\)`,
        'number',
        [String(element.group)],
        'Usa los electrones de valencia para situarlo en la numeración 1-18.',
        `Con ${element.valence} electrones de valencia, pertenece al grupo ${element.group}.`,
        'configuracion_electronica'
      ),
      makeStep(
        4,
        propertyQuestion,
        `${comparison.a} o ${comparison.b}`,
        'choice',
        [comparison.answer],
        'Recuerda: el radio atómico disminuye hacia la derecha y aumenta hacia abajo; la energía de ionización hace lo contrario.',
        comparison.explanation,
        'propiedades_periodicas',
        { choices: shuffle([comparison.a, comparison.b]) }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Configuración electrónica y propiedades periódicas',
      statementLatex: `Un elemento tiene la configuración electrónica ${element.configLatex}. Determina su posición en la tabla periódica y compara sus propiedades.`,
      visualSpec: {
        type: 'atom',
        config: { mode: 'shells', symbol: element.symbol, shells: element.shells },
      },
      steps,
    };
  }

  const bondCase = pick(BOND_CASES);
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      `¿Cómo son los elementos que se unen: ${bondCase.left} y ${bondCase.right}?`,
      `${bondCase.left} y ${bondCase.right}`,
      'choice',
      [bondCase.pairKind],
      'Los metales están a la izquierda de la tabla y los no metales a la derecha.',
      bondCase.pairKind === 'metal y no metal'
        ? 'Uno es metal y el otro no metal.'
        : 'Los dos son no metales.',
      'enlace_quimico',
      { choices: shuffle(['metal y no metal', 'dos no metales', 'dos metales']) }
    ),
    makeStep(
      2,
      '¿Qué tipo de enlace se forma entre ellos?',
      `${bondCase.left}–${bondCase.right}`,
      'choice',
      [bondCase.bond],
      'Metal + no metal → iónico; no metal + no metal → covalente.',
      bondCase.explanation,
      'enlace_quimico',
      { choices: shuffle(['iónico', 'covalente', 'metálico']) }
    ),
    makeStep(
      3,
      'Escribe la fórmula de la sustancia que se forma.',
      `${bondCase.left} y ${bondCase.right}`,
      'expression',
      bondCase.formulaVariants,
      'Escribe los símbolos y los subíndices con números normales (por ejemplo, H2O).',
      `La fórmula es ${bondCase.formula}.`,
      'formula_quimica'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Enlace químico y fórmula',
    statementLatex: `Se unen un átomo de ${bondCase.left} y un átomo de ${bondCase.right}. Predice el tipo de enlace y escribe la fórmula de la sustancia.`,
    visualSpec: {
      type: 'atom',
      config: {
        mode: 'bond',
        left: { symbol: bondCase.left, valence: bondCase.leftValence },
        right: { symbol: bondCase.right, valence: bondCase.rightValence },
      },
    },
    steps,
  };
}
