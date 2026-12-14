import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { baseExercise, exerciseId, fmt, makeStep, pick } from './helpers';

const PI = 3.14;

export function generateCircular(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-circular';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const item = pick([
      { rpm: 120, radiusM: 0.5 },
      { rpm: 150, radiusM: 0.4 },
      { rpm: 240, radiusM: 0.5 },
      { rpm: 300, radiusM: 0.5 },
      { rpm: 600, radiusM: 0.2 },
    ]);
    const frequency = item.rpm / 60;
    const period = 1 / frequency;
    const omega = 2 * PI * frequency;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Convierte las revoluciones por minuto a hercios: \(f = ${item.rpm}/60\).`,
        String.raw`\(f = \frac{${item.rpm}}{60} = ?\)`,
        'value_with_unit',
        [fmt(frequency)],
        'Un hercio es una vuelta por segundo; divide los rpm entre 60.',
        String.raw`\(f = \frac{${item.rpm}}{60} = ${fmt(frequency)}\) Hz.`,
        'frecuencia',
        { unit: 'Hz', unitOptions: ['Hz', 's', 'rad/s', 'rpm'] }
      ),
      makeStep(
        2,
        String.raw`Calcula el periodo: \(T = 1/f\).`,
        String.raw`\(T = \frac{1}{${fmt(frequency)}} = ?\)`,
        'value_with_unit',
        [fmt(period)],
        'El periodo es el tiempo que tarda en dar una vuelta completa.',
        String.raw`\(T = \frac{1}{${fmt(frequency)}} = ${fmt(period)}\) s.`,
        'periodo',
        { unit: 's', unitOptions: ['s', 'Hz', 'rad/s', 'm/s'] }
      ),
      makeStep(
        3,
        String.raw`Calcula la velocidad angular: \(\omega = 2\pi f\) con \(\pi = 3{,}14\).`,
        String.raw`\(\omega = 2\cdot 3{,}14\cdot ${fmt(frequency)} = ?\)`,
        'value_with_unit',
        [fmt(omega)],
        'Cada vuelta son 2π radianes; multiplica por la frecuencia en Hz.',
        String.raw`\(\omega = 2\cdot 3{,}14\cdot ${fmt(frequency)} = ${fmt(omega)}\) rad/s.`,
        'velocidad_angular',
        { unit: 'rad/s', unitOptions: ['rad/s', 'Hz', 's', 'm/s'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Movimiento circular uniforme: magnitudes',
      statementLatex: `Una rueda de radio ${fmt(item.radiusM)} m gira a ${item.rpm} rpm. Calcula su frecuencia, su periodo y su velocidad angular (usa π = 3,14).`,
      visualSpec: {
        type: 'kinematics_sim',
        config: { type: 'circular', radiusM: item.radiusM, omega },
      },
      steps,
    };
  }

  if (level === 2) {
    const item = pick([
      { omega: 4, radiusM: 0.5 },
      { omega: 2, radiusM: 3 },
      { omega: 5, radiusM: 0.4 },
      { omega: 10, radiusM: 0.2 },
      { omega: 3, radiusM: 2 },
    ]);
    const speed = item.omega * item.radiusM;
    const centripetal = (speed * speed) / item.radiusM;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula la velocidad lineal: \(v = \omega\cdot r\).`,
        String.raw`\(v = ${fmt(item.omega)}\cdot ${fmt(item.radiusM)} = ?\)`,
        'value_with_unit',
        [fmt(speed)],
        'La velocidad lineal es la velocidad angular por el radio.',
        String.raw`\(v = ${fmt(item.omega)}\cdot ${fmt(item.radiusM)} = ${fmt(speed)}\) m/s.`,
        'velocidad_lineal',
        { unit: 'm/s', unitOptions: ['m/s', 'rad/s', 'm/s²', 'm'] }
      ),
      makeStep(
        2,
        String.raw`Calcula la aceleración centrípeta: \(a_c = \frac{v^2}{r}\).`,
        String.raw`\(a_c = \frac{${fmt(speed)}^2}{${fmt(item.radiusM)}} = ?\)`,
        'value_with_unit',
        [fmt(centripetal)],
        'Eleva la velocidad al cuadrado y divide entre el radio.',
        String.raw`\(a_c = \frac{${fmt(speed * speed)}}{${fmt(item.radiusM)}} = ${fmt(centripetal)}\) m/s².`,
        'aceleracion_centripeta',
        { unit: 'm/s²', unitOptions: ['m/s²', 'm/s', 'rad/s', 'N'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Velocidad lineal y aceleración centrípeta',
      statementLatex: `Un móvil recorre una circunferencia de radio ${fmt(item.radiusM)} m con velocidad angular ${fmt(item.omega)} rad/s. Calcula su velocidad lineal y su aceleración centrípeta.`,
      visualSpec: {
        type: 'kinematics_sim',
        config: { type: 'circular', radiusM: item.radiusM, omega: item.omega },
      },
      steps,
    };
  }

  if (level === 3) {
    const item = pick([
      { vx: 3, vy: 4, t: 2 },
      { vx: 6, vy: 8, t: 1 },
      { vx: 5, vy: 12, t: 2 },
      { vx: 8, vy: 15, t: 1 },
    ]);
    const speed = Math.hypot(item.vx, item.vy);
    const dx = item.vx * item.t;
    const dy = item.vy * item.t;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el módulo de la velocidad: \(|\vec{v}| = \sqrt{v_x^2 + v_y^2}\).`,
        String.raw`\(|\vec{v}| = \sqrt{${item.vx}^2 + ${item.vy}^2} = ?\)`,
        'value_with_unit',
        [fmt(speed)],
        'El módulo de un vector es la raíz de la suma de los cuadrados de sus componentes.',
        String.raw`\(|\vec{v}| = \sqrt{${item.vx * item.vx} + ${item.vy * item.vy}} = ${fmt(speed)}\) m/s.`,
        'modulo_vector',
        { unit: 'm/s', unitOptions: ['m/s', 'm', 'm/s²', 'rad/s'] }
      ),
      makeStep(
        2,
        String.raw`Calcula la componente x del desplazamiento: \(d_x = v_x\cdot t\).`,
        String.raw`\(d_x = ${item.vx}\cdot ${item.t} = ?\)`,
        'value_with_unit',
        [fmt(dx)],
        'Multiplica la componente de la velocidad por el tiempo.',
        String.raw`\(d_x = ${item.vx}\cdot ${item.t} = ${fmt(dx)}\) m.`,
        'desplazamiento_vectorial',
        { unit: 'm', unitOptions: ['m', 'm/s', 'm/s²', 's'] }
      ),
      makeStep(
        3,
        String.raw`Calcula la componente y del desplazamiento: \(d_y = v_y\cdot t\).`,
        String.raw`\(d_y = ${item.vy}\cdot ${item.t} = ?\)`,
        'value_with_unit',
        [fmt(dy)],
        'Multiplica la componente y de la velocidad por el tiempo.',
        String.raw`\(d_y = ${item.vy}\cdot ${item.t} = ${fmt(dy)}\) m.`,
        'desplazamiento_vectorial',
        { unit: 'm', unitOptions: ['m', 'm/s', 'm/s²', 's'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Cinemática vectorial: velocidad y desplazamiento',
      statementLatex: String.raw`Un móvil se mueve con velocidad \(\vec{v} = (${item.vx}, ${item.vy})\) m/s. Calcula el módulo de la velocidad y las componentes del desplazamiento en ${item.t} s.`,
      visualSpec: {
        type: 'vector_plane',
        config: { type: 'vector', v: { x: item.vx, y: item.vy }, modulus: speed },
      },
      steps,
    };
  }

  const item = pick([
    { omega: 4, radiusM: 0.5 },
    { omega: 2, radiusM: 3 },
    { omega: 5, radiusM: 0.4 },
    { omega: 10, radiusM: 0.2 },
  ]);
  const speed = item.omega * item.radiusM;
  const centripetal = (speed * speed) / item.radiusM;
  const period = (2 * PI) / item.omega;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Calcula la velocidad lineal: \(v = \omega\cdot r\).`,
      String.raw`\(v = ${fmt(item.omega)}\cdot ${fmt(item.radiusM)} = ?\)`,
      'value_with_unit',
      [fmt(speed)],
      'Multiplica la velocidad angular por el radio de la trayectoria.',
      String.raw`\(v = ${fmt(item.omega)}\cdot ${fmt(item.radiusM)} = ${fmt(speed)}\) m/s.`,
      'velocidad_lineal',
      { unit: 'm/s', unitOptions: ['m/s', 'rad/s', 'm/s²', 'm'] }
    ),
    makeStep(
      2,
      String.raw`Calcula la aceleración centrípeta: \(a_c = \frac{v^2}{r}\).`,
      String.raw`\(a_c = \frac{${fmt(speed)}^2}{${fmt(item.radiusM)}} = ?\)`,
      'value_with_unit',
      [fmt(centripetal)],
      'La aceleración centrípeta apunta siempre al centro de la trayectoria.',
      String.raw`\(a_c = \frac{${fmt(speed * speed)}}{${fmt(item.radiusM)}} = ${fmt(centripetal)}\) m/s².`,
      'aceleracion_centripeta',
      { unit: 'm/s²', unitOptions: ['m/s²', 'm/s', 'rad/s', 'N'] }
    ),
    makeStep(
      3,
      String.raw`Calcula el periodo: \(T = \frac{2\pi}{\omega}\) con \(\pi = 3{,}14\).`,
      String.raw`\(T = \frac{2\cdot 3{,}14}{${fmt(item.omega)}} = ?\)`,
      'value_with_unit',
      [fmt(period)],
      'El periodo es el tiempo de una vuelta completa: 2π radianes entre la velocidad angular.',
      String.raw`\(T = \frac{6{,}28}{${fmt(item.omega)}} = ${fmt(period)}\) s.`,
      'periodo',
      { unit: 's', unitOptions: ['s', 'Hz', 'rad/s', 'm/s'] }
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Movimiento circular: problema tipo examen',
    statementLatex: `Un ventilador gira con velocidad angular ${fmt(item.omega)} rad/s y sus aspas tienen un radio de ${fmt(item.radiusM)} m. Calcula la velocidad lineal, la aceleración centrípeta y el periodo (usa π = 3,14).`,
    visualSpec: {
      type: 'kinematics_sim',
      config: { type: 'circular', radiusM: item.radiusM, omega: item.omega },
    },
    steps,
  };
}
