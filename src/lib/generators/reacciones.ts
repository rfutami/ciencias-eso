import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { baseExercise, exerciseId, fmt, makeStep, pick } from './helpers';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const SUPERSCRIPT: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

function superscript(value: string): string {
  return value
    .split('')
    .map((ch) => SUPERSCRIPT[ch] ?? ch)
    .join('');
}

function formatParticles(nMol: number): string {
  let mantissa = nMol * 6.022;
  let exponent = 23;
  while (mantissa >= 10) {
    mantissa /= 10;
    exponent += 1;
  }
  while (mantissa < 1) {
    mantissa *= 10;
    exponent -= 1;
  }
  return `${fmt(mantissa, 4)}×10${superscript(String(exponent))}`;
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
    prompt: '¿Qué científico enunció la ley de conservación de la masa?',
    options: ['Lavoisier', 'Proust', 'Gay-Lussac', 'Dalton'],
    answer: 'Lavoisier',
    hint: 'Estudió la combustión y demostró que la masa total no cambia.',
    explanation: 'Lavoisier estableció que en una reacción química la masa de los reactivos es igual a la de los productos.',
  },
  {
    prompt: '¿Qué científico enunció la ley de las proporciones definidas?',
    options: ['Proust', 'Lavoisier', 'Gay-Lussac', 'Dalton'],
    answer: 'Proust',
    hint: 'Un compuesto siempre contiene los elementos en la misma proporción en masa.',
    explanation: 'La ley de Proust dice que un compuesto puro tiene siempre la misma composición en masa.',
  },
  {
    prompt: '¿Qué ley relaciona los volúmenes de gases que reaccionan en proporciones de números enteros?',
    options: [
      'Ley de los volúmenes de combinación (Gay-Lussac)',
      'Ley de conservación de la masa',
      'Ley de las proporciones definidas',
      'Ley de las proporciones múltiples',
    ],
    answer: 'Ley de los volúmenes de combinación (Gay-Lussac)',
    hint: 'Se refiere a gases medidos en las mismas condiciones de presión y temperatura.',
    explanation: 'Gay-Lussac observó que los volúmenes de gases que reaccionan están en proporciones de números enteros sencillos.',
  },
  {
    prompt: '¿Qué tipo de reacción es A + B → AB?',
    options: ['Síntesis', 'Descomposición', 'Desplazamiento', 'Combustión'],
    answer: 'Síntesis',
    hint: 'Dos sustancias se unen para formar una sola.',
    explanation: 'A + B → AB es una reacción de síntesis o combinación.',
  },
  {
    prompt: '¿Qué tipo de reacción es AB → A + B?',
    options: ['Descomposición', 'Síntesis', 'Neutralización', 'Combustión'],
    answer: 'Descomposición',
    hint: 'Una sola sustancia se separa en dos o más.',
    explanation: 'AB → A + B es una reacción de descomposición.',
  },
  {
    prompt: '¿Qué tipo de reacción es A + BC → AC + B?',
    options: ['Desplazamiento', 'Síntesis', 'Descomposición', 'Neutralización'],
    answer: 'Desplazamiento',
    hint: 'Un elemento sustituye a otro en un compuesto.',
    explanation: 'A + BC → AC + B es una reacción de desplazamiento o sustitución simple.',
  },
  {
    prompt: '¿Qué tipo de reacción es ácido + base → sal + agua?',
    options: ['Neutralización', 'Combustión', 'Síntesis', 'Descomposición'],
    answer: 'Neutralización',
    hint: 'Un ácido reacciona con una base y se produce agua y una sal.',
    explanation: 'Ácido + base → sal + agua es una reacción de neutralización.',
  },
  {
    prompt: '¿Qué tipo de reacción es un hidrocarburo + O₂ → CO₂ + H₂O?',
    options: ['Combustión', 'Neutralización', 'Descomposición', 'Desplazamiento'],
    answer: 'Combustión',
    hint: 'Reacciona con oxígeno desprendiendo energía.',
    explanation: 'Un hidrocarburo que reacciona con O₂ para dar CO₂ y H₂O es una combustión.',
  },
  {
    prompt: '¿Qué significa que una ecuación química esté ajustada?',
    options: [
      'Que hay el mismo número de átomos de cada elemento en reactivos y productos',
      'Que hay el mismo número de moléculas en ambos lados',
      'Que reaccionan masas iguales de reactivos y productos',
      'Que la reacción es reversible',
    ],
    answer: 'Que hay el mismo número de átomos de cada elemento en reactivos y productos',
    hint: 'Se basa en la conservación de los átomos.',
    explanation: 'Ajustar una ecuación consiste en igualar el número de átomos de cada elemento en ambos miembros.',
  },
  {
    prompt: 'Según la teoría cinética de los gases, las partículas de un gas...',
    options: [
      'Se mueven al azar y chocan elásticamente entre sí y con las paredes',
      'Están quietas en posiciones fijas',
      'Solo se mueven si se calientan a más de 1000 °C',
      'Forman enlaces covalentes con las paredes del recipiente',
    ],
    answer: 'Se mueven al azar y chocan elásticamente entre sí y con las paredes',
    hint: 'El movimiento es continuo y desordenado.',
    explanation: 'La teoría cinética describe las partículas de un gas en movimiento constante y aleatorio con choques elásticos.',
  },
];

interface DissolutionCase {
  solute: string;
  formula: string;
  molarMass: number;
  massG: number;
  volumeL: number;
}

const DISSOLUTIONS: DissolutionCase[] = [
  { solute: 'hidróxido de sodio', formula: 'NaOH', molarMass: 40, massG: 4, volumeL: 0.5 },
  { solute: 'hidróxido de sodio', formula: 'NaOH', molarMass: 40, massG: 8, volumeL: 1 },
  { solute: 'hidróxido de potasio', formula: 'KOH', molarMass: 56, massG: 5.6, volumeL: 0.5 },
  { solute: 'carbonato de calcio', formula: 'CaCO₃', molarMass: 100, massG: 10, volumeL: 1 },
  { solute: 'carbonato de calcio', formula: 'CaCO₃', molarMass: 100, massG: 20, volumeL: 0.5 },
  { solute: 'ácido sulfúrico', formula: 'H₂SO₄', molarMass: 98, massG: 9.8, volumeL: 0.5 },
];

export function generateReacciones(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-reacciones';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const questions = shuffle(CONCEPT_QUESTIONS).slice(0, 3);
    const steps: ExerciseStep[] = questions.map((q, idx) =>
      makeStep(
        idx + 1,
        q.prompt,
        'Elige la opción correcta.',
        'choice',
        [q.answer],
        q.hint,
        q.explanation,
        'leyes_reacciones',
        { choices: shuffle(q.options) }
      )
    );
    return {
      ...baseExercise(topicId, level, id),
      title: 'Leyes y clasificación de reacciones',
      statementLatex: `Responde a las preguntas sobre leyes y tipos de reacciones. Empieza por: ${questions[0].prompt}`,
      visualSpec: {
        type: 'chemistry_structure',
        config: { formula: '?', name: 'Reacciones químicas' },
      },
      steps,
    };
  }

  if (level === 2) {
    const n = pick([1, 2, 3]);
    const substance = pick([
      { formula: 'H2O', latex: String.raw`\(\mathrm{H_2O}\)` },
      { formula: 'CO2', latex: String.raw`\(\mathrm{CO_2}\)` },
      { formula: 'O2', latex: String.raw`\(\mathrm{O_2}\)` },
      { formula: 'NH3', latex: String.raw`\(\mathrm{NH_3}\)` },
    ]);
    const correct = formatParticles(n);
    const optionValues = [n, n / 2, n * 2, n / 4];
    const choices = shuffle(optionValues.map(formatParticles));
    const moleculesCount = formatParticles(n);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `¿Cuántas moléculas hay en ${n} mol de ${substance.formula}?`,
        String.raw`\(N_A = 6{,}022\cdot 10^{23}\ \text{partículas/mol}\)`,
        'choice',
        [correct],
        'Multiplica los moles por el número de Avogadro.',
        String.raw`\(N = n\cdot N_A = ${n}\cdot 6{,}022\cdot 10^{23} = ${correct}\) moléculas.`,
        'numero_avogadro',
        { choices }
      ),
      makeStep(
        2,
        `¿Cuántos moles hay en ${moleculesCount} moléculas?`,
        String.raw`\(n = \frac{N}{N_A} = ?\)`,
        'number',
        [fmt(n)],
        'Divide el número de partículas entre el número de Avogadro.',
        String.raw`\(n = \frac{${moleculesCount}}{6{,}022\cdot 10^{23}} = ${fmt(n)}\) mol.`,
        'numero_avogadro'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Mol y número de Avogadro',
      statementLatex: `Trabaja con el número de Avogadro y ${substance.latex}. Calcula cuántas moléculas hay en ${n} mol y cuántos moles corresponden a una cantidad de partículas.`,
      visualSpec: {
        type: 'chemistry_reaction',
        config: { type: 'avogadro', nMol: n, substance: substance.formula },
      },
      steps,
    };
  }

  if (level === 3) {
    const item = pick(DISSOLUTIONS);
    const n = item.massG / item.molarMass;
    const molarity = n / item.volumeL;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula los moles de soluto: \(n = \frac{m}{M} = \frac{${fmt(item.massG)}}{${fmt(item.molarMass)}}\).`,
        String.raw`\(n = \frac{${fmt(item.massG)}}{${fmt(item.molarMass)}} = ?\)`,
        'value_with_unit',
        [fmt(n)],
        'Divide la masa entre la masa molar.',
        String.raw`\(n = \frac{${fmt(item.massG)}}{${fmt(item.molarMass)}} = ${fmt(n)}\) mol.`,
        'calculo_moles',
        { unit: 'mol', unitOptions: ['mol', 'g', 'mol/L', 'L'] }
      ),
      makeStep(
        2,
        String.raw`Calcula la concentración molar: \(M = \frac{n}{V} = \frac{${fmt(n)}}{${fmt(item.volumeL)}}\).`,
        String.raw`\(M = \frac{${fmt(n)}}{${fmt(item.volumeL)}} = ?\)`,
        'value_with_unit',
        [fmt(molarity)],
        'La molaridad es el número de moles de soluto por litro de disolución.',
        String.raw`\(M = \frac{${fmt(n)}}{${fmt(item.volumeL)}} = ${fmt(molarity)}\) mol/L.`,
        'molaridad',
        { unit: 'mol/L', unitOptions: ['mol/L', 'mol', 'g/L', 'L'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Disoluciones y molaridad',
      statementLatex: `Se disuelven ${fmt(item.massG)} g de ${item.solute} (${item.formula}, masa molar ${fmt(item.molarMass)} g/mol) en agua hasta completar ${fmt(item.volumeL)} L de disolución. Calcula su concentración molar.`,
      visualSpec: {
        type: 'chemistry_reaction',
        config: {
          type: 'dissolution',
          solute: item.solute,
          massG: item.massG,
          molarMass: item.molarMass,
          volumeL: item.volumeL,
          nMol: n,
        },
      },
      steps,
    };
  }

  const combination = pick([
    { molarity: 0.5, volumeMl: 200 },
    { molarity: 1, volumeMl: 100 },
    { molarity: 2, volumeMl: 250 },
    { molarity: 0.5, volumeMl: 400 },
  ]);
  const volumeL = combination.volumeMl / 1000;
  const molHcl = combination.molarity * volumeL;
  const massNacl = molHcl * 58.5;
  const equationPlain = 'HCl + NaOH → NaCl + H2O';
  const equationLatex = String.raw`\(\mathrm{HCl + NaOH \rightarrow NaCl + H_2O}\)`;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Convierte el volumen de la disolución a litros: ${combination.volumeMl} mL.`,
      String.raw`\(${combination.volumeMl}\ \mathrm{mL} = ?\ \mathrm{L}\)`,
      'number',
      [fmt(volumeL)],
      'Un litro equivale a 1000 mL: divide entre 1000.',
      String.raw`\(${combination.volumeMl}\ \mathrm{mL} = ${fmt(volumeL)}\ \mathrm{L}\).`,
      'cambio_unidades'
    ),
    makeStep(
      2,
      String.raw`Calcula los moles de HCl: \(n = M\cdot V = ${fmt(combination.molarity)}\cdot ${fmt(volumeL)}\).`,
      String.raw`\(n(\mathrm{HCl}) = ${fmt(combination.molarity)}\cdot ${fmt(volumeL)} = ?\)`,
      'value_with_unit',
      [fmt(molHcl)],
      'Multiplica la molaridad por el volumen en litros.',
      String.raw`\(n = ${fmt(combination.molarity)}\cdot ${fmt(volumeL)} = ${fmt(molHcl)}\) mol de HCl.`,
      'calculo_moles',
      { unit: 'mol', unitOptions: ['mol', 'g', 'mol/L', 'L'] }
    ),
    makeStep(
      3,
      String.raw`Según la ecuación (1:1), los moles de NaCl son los mismos. Calcula su masa con \(M(\mathrm{NaCl}) = 58{,}5\ \mathrm{g/mol}\).`,
      String.raw`\(m(\mathrm{NaCl}) = ${fmt(molHcl)}\cdot 58{,}5 = ?\)`,
      'value_with_unit',
      [fmt(massNacl)],
      'Multiplica los moles de NaCl por su masa molar.',
      String.raw`\(m = ${fmt(molHcl)}\cdot 58{,}5 = ${fmt(massNacl)}\) g de NaCl.`,
      'estequiometria_disolucion',
      { unit: 'g', unitOptions: ['g', 'mol', 'g/mol', 'L'] }
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Estequiometría con disolución (tipo examen)',
    statementLatex: `Al reaccionar ${combination.volumeMl} mL de HCl ${fmt(combination.molarity)} M con exceso de NaOH según ${equationLatex}, ¿qué masa de NaCl se obtiene? Masas molares: HCl = 36,5 g/mol, NaCl = 58,5 g/mol.`,
    visualSpec: {
      type: 'chemistry_reaction',
      config: {
        type: 'stoich_solution',
        equation: equationPlain,
        molarity: combination.molarity,
        volumeMl: combination.volumeMl,
        nMol: molHcl,
        product: 'NaCl',
        massG: massNacl,
      },
    },
    steps,
  };
}
