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

export function generateEstatica(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-estatica';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const { f1, f2 } = pick([
      { f1: 3, f2: 4 },
      { f1: 6, f2: 8 },
      { f1: 5, f2: 12 },
      { f1: 8, f2: 15 },
      { f1: 9, f2: 12 },
      { f1: 12, f2: 16 },
    ]);
    const r = Math.hypot(f1, f2);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Eleva al cuadrado la primera fuerza: \(${f1}^2\).`,
        String.raw`\(${f1}^2 = ?\)`,
        'number',
        [String(f1 * f1)],
        'La resultante de dos fuerzas perpendiculares se calcula con el teorema de Pitágoras.',
        String.raw`\(${f1}^2=${f1 * f1}\).`,
        'composicion_vectorial'
      ),
      makeStep(
        2,
        String.raw`Eleva al cuadrado la segunda fuerza: \(${f2}^2\).`,
        String.raw`\(${f2}^2 = ?\)`,
        'number',
        [String(f2 * f2)],
        'Eleva cada fuerza al cuadrado antes de sumarlas.',
        String.raw`\(${f2}^2=${f2 * f2}\).`,
        'composicion_vectorial'
      ),
      makeStep(
        3,
        String.raw`Suma los cuadrados y calcula la raíz: \(R=\sqrt{${f1 * f1}+${f2 * f2}}\).`,
        String.raw`\(R = \sqrt{${f1 * f1}+${f2 * f2}} = ?\)`,
        'value_with_unit',
        [fmt(r)],
        'La resultante es la hipotenusa del triángulo que forman las dos fuerzas.',
        String.raw`\(R=\sqrt{${f1 * f1 + f2 * f2}}=${fmt(r)}\) N.`,
        'composicion_vectorial',
        { unit: 'N', unitOptions: ['N', 'N·m', 'kg·m/s'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Resultante de dos fuerzas perpendiculares',
      statementLatex: `Dos fuerzas perpendiculares de ${f1} N y ${f2} N actúan sobre un mismo punto. Calcula la fuerza resultante.`,
      visualSpec: {
        type: 'vector_plane',
        config: {
          type: 'sum',
          u: { x: f1, y: 0 },
          v: { x: 0, y: f2 },
          resultant: { x: f1, y: f2 },
          magnitude: r,
        },
      },
      steps,
    };
  }

  if (level === 2) {
    const { force, distance, otherDistance } = pick([
      { force: 20, distance: 3, otherDistance: 4 },
      { force: 30, distance: 2, otherDistance: 5 },
      { force: 15, distance: 4, otherDistance: 3 },
      { force: 12, distance: 5, otherDistance: 4 },
    ]);
    const moment = force * distance;
    const otherForce = moment / otherDistance;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el momento de la fuerza: \(M = F\cdot d = ${force}\cdot ${distance}\).`,
        String.raw`\(M = ${force}\cdot ${distance} = ?\)`,
        'value_with_unit',
        [fmt(moment)],
        'El momento de una fuerza es fuerza por distancia al punto de apoyo.',
        String.raw`\(M=${force}\cdot ${distance}=${fmt(moment)}\) N·m.`,
        'momento_fuerza',
        { unit: 'N·m', unitOptions: ['N·m', 'N', 'J'] }
      ),
      makeStep(
        2,
        String.raw`Para equilibrarla a ${otherDistance} m, plantea \(M = F_2\cdot ${otherDistance}\) y despeja \(F_2\).`,
        String.raw`\(F_2 = \frac{${fmt(moment)}}{${otherDistance}} = ?\)`,
        'value_with_unit',
        [fmt(otherForce)],
        'En equilibrio, los momentos de las dos fuerzas son iguales.',
        String.raw`\(F_2=\frac{${fmt(moment)}}{${otherDistance}}=${fmt(otherForce)}\) N.`,
        'equilibrio_palanca',
        { unit: 'N', unitOptions: ['N', 'N·m', 'kg'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Momento de una fuerza y equilibrio',
      statementLatex: `Una fuerza de ${force} N actúa perpendicularmente a una palanca a ${distance} m del punto de apoyo. ¿Qué fuerza hay que aplicar a ${otherDistance} m para equilibrarla?`,
      visualSpec: {
        type: 'free_body_diagram',
        config: {
          type: 'lever',
          forceN: force,
          distanceM: distance,
          otherForceN: otherForce,
          otherDistanceM: otherDistance,
          momentNm: moment,
        },
      },
      steps,
    };
  }

  if (level === 3) {
    const { m1, m2, distance, coefficient } = pick([
      { m1: 4, m2: 9, distance: 3, coefficient: 4 },
      { m1: 2, m2: 8, distance: 2, coefficient: 4 },
      { m1: 3, m2: 12, distance: 3, coefficient: 4 },
      { m1: 6, m2: 6, distance: 2, coefficient: 9 },
      { m1: 2, m2: 9, distance: 3, coefficient: 2 },
      { m1: 5, m2: 20, distance: 10, coefficient: 1 },
    ]);
    const product = m1 * m2;
    const distanceSquared = distance * distance;
    const factorChoices = shuffle(['1/4', '1/2', '2', '4']);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Multiplica las dos masas.',
        String.raw`\(m_1\cdot m_2 = ${m1}\cdot ${m2} = ?\)`,
        'number',
        [String(product)],
        'La ley de gravitación usa el producto de las dos masas.',
        String.raw`\(m_1\cdot m_2=${m1}\cdot ${m2}=${product}\).`,
        'ley_gravitacion'
      ),
      makeStep(
        2,
        String.raw`Eleva al cuadrado la distancia: \(r^2 = ${distance}^2\).`,
        String.raw`\(r^2 = ${distance}^2 = ?\)`,
        'number',
        [String(distanceSquared)],
        'La fuerza disminuye con el cuadrado de la distancia.',
        String.raw`\(r^2=${distanceSquared}\).`,
        'ley_gravitacion'
      ),
      makeStep(
        3,
        String.raw`Calcula \(k = \frac{m_1 m_2}{r^2}\), de modo que \(F = k\cdot G\).`,
        String.raw`\(k = \frac{${product}}{${distanceSquared}} = ?\)`,
        'number',
        [String(coefficient)],
        'Sustituye el producto de masas y el cuadrado de la distancia.',
        String.raw`\(k=\frac{${product}}{${distanceSquared}}=${coefficient}\), luego \(F=${coefficient}\,G\).`,
        'ley_gravitacion'
      ),
      makeStep(
        4,
        'Si la distancia se duplica, ¿por qué factor se multiplica la fuerza gravitatoria?',
        String.raw`\(F \propto \frac{1}{r^2}\)`,
        'choice',
        ['1/4'],
        'Al duplicar la distancia, el denominador se multiplica por 4.',
        'La fuerza se divide entre 4: se multiplica por 1/4.',
        'ley_gravitacion',
        { choices: factorChoices }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Ley de gravitación universal',
      statementLatex: `Dos masas de ${m1} kg y ${m2} kg están separadas ${distance} m. Expresa la fuerza gravitatoria como $F = k\\cdot G$ y estudia cómo cambia al duplicar la distancia.`,
      visualSpec: {
        type: 'free_body_diagram',
        config: { type: 'gravity', m1, m2, distanceM: distance, coefficient },
      },
      steps,
    };
  }

  const { mass, speed, time } = pick([
    { mass: 0.5, speed: 4, time: 0.5 },
    { mass: 1, speed: 5, time: 1 },
    { mass: 2, speed: 6, time: 2 },
    { mass: 3, speed: 5, time: 0.5 },
    { mass: 4, speed: 10, time: 2 },
    { mass: 2, speed: 4, time: 1 },
  ]);
  const momentum = mass * speed;
  const force = momentum / time;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Calcula el momento lineal: \(p = m\cdot v = ${mass}\cdot ${speed}\).`,
      String.raw`\(p = ${mass}\cdot ${speed} = ?\)`,
      'value_with_unit',
      [fmt(momentum)],
      'El momento lineal es masa por velocidad.',
      String.raw`\(p=${mass}\cdot ${speed}=${fmt(momentum)}\) kg·m/s.`,
      'momento_lineal',
      { unit: 'kg·m/s', unitOptions: ['kg·m/s', 'N', 'J', 'm/s'] }
    ),
    makeStep(
      2,
      String.raw`Para detenerlo en ${time} s, usa \(F = \frac{\Delta p}{t} = \frac{${fmt(momentum)}}{${time}}\).`,
      String.raw`\(F = \frac{${fmt(momentum)}}{${time}} = ?\)`,
      'value_with_unit',
      [fmt(force)],
      'El impulso mecánico iguala la variación de momento lineal: F·t = Δp.',
      String.raw`\(F=\frac{${fmt(momentum)}}{${time}}=${fmt(force)}\) N de fuerza media.`,
      'impulso',
      { unit: 'N', unitOptions: ['N', 'kg·m/s', 'J', 'm/s²'] }
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Momento lineal e impulso (tipo examen)',
    statementLatex: `Un cuerpo de ${mass} kg se mueve a ${speed} m/s. Calcula su momento lineal y la fuerza media necesaria para detenerlo en ${time} s.`,
    visualSpec: {
      type: 'free_body_diagram',
      config: { type: 'impulse', massKg: mass, speed, momentum, timeS: time, forceN: force },
    },
    steps,
  };
}
