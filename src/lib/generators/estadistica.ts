import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { baseExercise, exerciseId, fmt, gcd, makeStep, pick } from './helpers';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function fractionVariants(numerator: number, denominator: number): string[] {
  const g = gcd(numerator, denominator);
  return Array.from(
    new Set([
      `${numerator}/${denominator}`,
      `${numerator / g}/${denominator / g}`,
      fmt(numerator / denominator),
    ])
  );
}

const QUALITATIVE_DATASETS = [
  {
    question: '¿Cuál es tu deporte favorito?',
    labels: ['fútbol', 'baloncesto', 'tenis', 'natación'],
    counts: [8, 5, 3, 4],
  },
  {
    question: '¿Cuál es tu color favorito?',
    labels: ['azul', 'rojo', 'verde', 'amarillo'],
    counts: [7, 5, 4, 4],
  },
  {
    question: '¿Cómo vienes al instituto?',
    labels: ['autobús', 'andando', 'bici', 'coche'],
    counts: [9, 6, 3, 2],
  },
];

const NUMERIC_DATASETS: number[][] = [
  [2, 3, 3, 4, 8],
  [1, 2, 2, 3, 4],
  [3, 4, 4, 5, 9],
  [2, 2, 3, 5, 8],
  [1, 1, 2, 3, 8],
  [4, 5, 5, 6, 10],
];

interface ProbabilityCase {
  prompt: string;
  outcomes: string[];
  favorable: string[];
}

const PROBABILITY_CASES: ProbabilityCase[] = [
  {
    prompt: 'Se lanza un dado de seis caras. ¿Cuál es la probabilidad de obtener un número par?',
    outcomes: ['1', '2', '3', '4', '5', '6'],
    favorable: ['2', '4', '6'],
  },
  {
    prompt: 'Se lanza un dado de seis caras. ¿Cuál es la probabilidad de obtener un número mayor que 4?',
    outcomes: ['1', '2', '3', '4', '5', '6'],
    favorable: ['5', '6'],
  },
  {
    prompt: 'Se lanza un dado de seis caras. ¿Cuál es la probabilidad de obtener un múltiplo de 3?',
    outcomes: ['1', '2', '3', '4', '5', '6'],
    favorable: ['3', '6'],
  },
  {
    prompt: 'Se lanza una moneda. ¿Cuál es la probabilidad de obtener cara?',
    outcomes: ['cara', 'cruz'],
    favorable: ['cara'],
  },
  {
    prompt: 'En una bolsa hay 5 bolas rojas y 3 azules. ¿Cuál es la probabilidad de sacar una bola roja?',
    outcomes: ['roja', 'roja', 'roja', 'roja', 'roja', 'azul', 'azul', 'azul'],
    favorable: ['roja'],
  },
  {
    prompt: 'Una ruleta tiene 5 sectores iguales numerados del 1 al 5. ¿Cuál es la probabilidad de obtener un número impar?',
    outcomes: ['1', '2', '3', '4', '5'],
    favorable: ['1', '3', '5'],
  },
];

export function generateEstadistica(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-estadistica';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const dataset = pick(QUALITATIVE_DATASETS);
    const total = dataset.counts.reduce((acc, v) => acc + v, 0);
    const label = dataset.labels[0];
    const count = dataset.counts[0];
    const visualMode = pick(['bar_chart', 'sectors'] as const);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `En la encuesta "${dataset.question}" se recogen respuestas como "${dataset.labels.join('", "')}". ¿Qué tipo de variable es?`,
        'Tipo de variable',
        'choice',
        ['Cualitativa'],
        'Los valores son categorías o cualidades, no números.',
        'Es una variable cualitativa porque sus valores son cualidades, no cantidades numéricas.',
        'tipo_variable',
        { choices: shuffle(['Cualitativa', 'Cuantitativa discreta', 'Cuantitativa continua']) }
      ),
      makeStep(
        2,
        `Participaron ${total} personas. ¿Cuántas eligieron "${label}"?`,
        'Frecuencia absoluta',
        'number',
        [String(count)],
        'La frecuencia absoluta es el número de veces que aparece un valor.',
        `La frecuencia absoluta de "${label}" es ${count}.`,
        'frecuencia_absoluta'
      ),
      makeStep(
        3,
        `Calcula la frecuencia relativa de "${label}". Puedes escribir la fracción o el decimal.`,
        'Frecuencia relativa',
        'expression',
        fractionVariants(count, total),
        'Divide la frecuencia absoluta entre el total de datos.',
        `La frecuencia relativa es ${count}/${total} = ${fmt(count / total)}.`,
        'frecuencia_relativa'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Frecuencias y tipos de variable',
      statementLatex: `En una encuesta se preguntó: "${dataset.question}". Los resultados fueron: ${dataset.labels
        .map((l, i) => `${l}: ${dataset.counts[i]}`)
        .join(', ')}. Analiza la variable y calcula frecuencias.`,
      visualSpec: {
        type: 'statistics',
        config: {
          mode: visualMode,
          labels: dataset.labels,
          counts: dataset.counts,
          title: dataset.question,
        },
      },
      steps,
    };
  }

  if (level === 2) {
    const data = pick(NUMERIC_DATASETS);
    const sorted = [...data].sort((a, b) => a - b);
    const n = data.length;
    const mean = data.reduce((acc, v) => acc + v, 0) / n;
    const median = sorted[Math.floor(n / 2)];
    const frequency = new Map<number, number>();
    for (const value of data) {
      frequency.set(value, (frequency.get(value) ?? 0) + 1);
    }
    let mode = data[0];
    let maxFreq = 0;
    for (const [value, freq] of frequency) {
      if (freq > maxFreq) {
        maxFreq = freq;
        mode = value;
      }
    }
    const range = sorted[sorted.length - 1] - sorted[0];
    const uniqueLabels = sorted.filter((v, i) => i === 0 || sorted[i - 1] !== v).map(String);
    const counts = uniqueLabels.map((label) => frequency.get(Number(label)) ?? 0);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula la media aritmética: suma todos los datos y divide entre el número de datos.',
        String.raw`\(\bar{x} = ?\)`,
        'number',
        [fmt(mean)],
        'Suma los datos y divide entre 5.',
        `Media = ${data.reduce((acc, v) => acc + v, 0)} / ${n} = ${fmt(mean)}.`,
        'media'
      ),
      makeStep(
        2,
        'Calcula la mediana: ordena los datos y toma el valor central.',
        String.raw`\(\mathrm{mediana} = ?\)`,
        'number',
        [String(median)],
        'Con 5 datos ordenados, la mediana es el tercero.',
        `Datos ordenados: ${sorted.join(', ')}. Mediana = ${median}.`,
        'mediana'
      ),
      makeStep(
        3,
        'Calcula la moda: el valor que más veces se repite.',
        String.raw`\(\mathrm{moda} = ?\)`,
        'number',
        [String(mode)],
        'Busca el dato con mayor frecuencia absoluta.',
        `El valor que más se repite es ${mode} (${maxFreq} veces).`,
        'moda'
      ),
      makeStep(
        4,
        'Calcula el rango: resta el valor mínimo al máximo.',
        String.raw`\(\mathrm{rango} = ?\)`,
        'number',
        [String(range)],
        'Rango = dato máximo − dato mínimo.',
        `Rango = ${sorted[sorted.length - 1]} − ${sorted[0]} = ${range}.`,
        'rango'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Media, mediana, moda y rango',
      statementLatex: `Se han recogido estos datos: ${data.join(', ')}. Calcula su media, mediana, moda y rango.`,
      visualSpec: {
        type: 'statistics',
        config: {
          mode: 'bar_chart',
          labels: uniqueLabels,
          counts,
          title: 'Frecuencias de los datos',
        },
      },
      steps,
    };
  }

  if (level === 3) {
    const item = pick(PROBABILITY_CASES);
    const possible = item.outcomes.length;
    const favorable = item.favorable.length;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Cuántos casos posibles hay en el experimento? (espacio muestral)',
        'Casos posibles',
        'number',
        [String(possible)],
        'Cuenta todos los resultados distintos que pueden salir.',
        `Hay ${possible} casos posibles.`,
        'espacio_muestral'
      ),
      makeStep(
        2,
        '¿Cuántos casos son favorables?',
        'Casos favorables',
        'number',
        [String(favorable)],
        'Cuenta los resultados que cumplen la condición del enunciado.',
        `Hay ${favorable} casos favorables.`,
        'casos_favorables'
      ),
      makeStep(
        3,
        'Calcula la probabilidad con la regla de Laplace: P = casos favorables / casos posibles.',
        String.raw`\(P = \frac{\text{favorables}}{\text{posibles}} = ?\)`,
        'expression',
        fractionVariants(favorable, possible),
        'Divide los casos favorables entre los posibles.',
        `P = ${favorable}/${possible} = ${fmt(favorable / possible)}.`,
        'regla_laplace'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Probabilidad: regla de Laplace',
      statementLatex: `${item.prompt} Usa la regla de Laplace.`,
      visualSpec: {
        type: 'statistics',
        config: {
          mode: 'outcomes',
          outcomes: item.outcomes,
          favorable: item.favorable,
          title: 'Resultados posibles',
        },
      },
      steps,
    };
  }

  const outcomes = ['CC', 'CX', 'XC', 'XX'];
  const compoundCase = pick([
    { condition: 'al menos una cara', favorable: ['CC', 'CX', 'XC'] },
    { condition: 'exactamente una cara', favorable: ['CX', 'XC'] },
    { condition: 'dos caras', favorable: ['CC'] },
  ]);
  const repetitions = pick([100, 200, 400]);
  const favorable = compoundCase.favorable;
  const possible = outcomes.length;
  const favCount = favorable.length;
  const expected = repetitions * (favCount / possible);
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      'Al lanzar dos monedas, ¿cuántos resultados posibles hay?',
      'Espacio muestral',
      'number',
      [String(possible)],
      'Haz un diagrama de árbol: para cada moneda hay cara (C) o cruz (X).',
      'Los resultados son CC, CX, XC y XX: 4 casos posibles.',
      'espacio_muestral'
    ),
    makeStep(
      2,
      `¿Cuántos resultados son favorables: ${compoundCase.condition}?`,
      'Casos favorables',
      'number',
      [String(favCount)],
      'Cuenta los resultados que cumplen la condición.',
      `Son favorables ${favorable.join(', ')}: ${favCount} casos.`,
      'casos_favorables'
    ),
    makeStep(
      3,
      `Calcula la probabilidad de obtener ${compoundCase.condition}.`,
      String.raw`\(P = \frac{?}{?}\)`,
      'expression',
      fractionVariants(favCount, possible),
      'Aplica la regla de Laplace: favorables entre posibles.',
      `P = ${favCount}/${possible} = ${fmt(favCount / possible)}.`,
      'regla_laplace'
    ),
    makeStep(
      4,
      `Si se repite el experimento ${repetitions} veces, ¿cuántas veces se espera obtener ${compoundCase.condition}?`,
      String.raw`\(${repetitions}\cdot \frac{${favCount}}{${possible}} = ?\)`,
      'number',
      [String(expected)],
      'Multiplica el número de repeticiones por la probabilidad.',
      `Se esperan ${expected} veces con ${compoundCase.condition}.`,
      'frecuencia_esperada'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Probabilidad compuesta (tipo examen)',
    statementLatex: `Se lanzan dos monedas al aire. Calcula la probabilidad de obtener ${compoundCase.condition} y la frecuencia esperada en ${repetitions} lanzamientos. Puedes ayudarte de un diagrama de árbol.`,
    visualSpec: {
      type: 'statistics',
      config: {
        mode: 'outcomes',
        outcomes,
        favorable,
        title: 'Dos monedas',
      },
    },
    steps,
  };
}
