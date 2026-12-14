import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { baseExercise, exerciseId, fmt, makeStep, pick } from './helpers';

const C_WATER = 4180;
const J_PER_KWH = 3_600_000;

export function generateTermodinamica(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-termodinamica';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const item = pick([
      { forceN: 100, distanceM: 10, timeS: 5 },
      { forceN: 50, distanceM: 20, timeS: 4 },
      { forceN: 200, distanceM: 15, timeS: 10 },
      { forceN: 80, distanceM: 25, timeS: 8 },
      { forceN: 150, distanceM: 40, timeS: 20 },
    ]);
    const work = item.forceN * item.distanceM;
    const power = work / item.timeS;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el trabajo: \(W = F\cdot d = ${item.forceN}\cdot ${item.distanceM}\).`,
        String.raw`\(W = ${item.forceN}\cdot ${item.distanceM} = ?\)`,
        'value_with_unit',
        [fmt(work)],
        'El trabajo de una fuerza en la dirección del desplazamiento es fuerza por distancia.',
        String.raw`\(W = ${item.forceN}\cdot ${item.distanceM} = ${fmt(work)}\) J.`,
        'trabajo_mecanico',
        { unit: 'J', unitOptions: ['J', 'W', 'N', 'm/s'] }
      ),
      makeStep(
        2,
        String.raw`Calcula la potencia: \(P = \frac{W}{t} = \frac{${fmt(work)}}{${item.timeS}}\).`,
        String.raw`\(P = \frac{${fmt(work)}}{${item.timeS}} = ?\)`,
        'value_with_unit',
        [fmt(power)],
        'La potencia es el trabajo realizado por unidad de tiempo.',
        String.raw`\(P = \frac{${fmt(work)}}{${item.timeS}} = ${fmt(power)}\) W.`,
        'potencia',
        { unit: 'W', unitOptions: ['W', 'J', 'N', 'kWh'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Trabajo y potencia',
      statementLatex: `Una fuerza de ${item.forceN} N desplaza un cuerpo ${item.distanceM} m en su misma dirección. Si tarda ${item.timeS} s, calcula el trabajo realizado y la potencia desarrollada.`,
      visualSpec: {
        type: 'energy_bars',
        config: { type: 'power', workJ: work, timeS: item.timeS, powerW: power },
      },
      steps,
    };
  }

  if (level === 2) {
    const item = pick([
      { powerKw: 2, timeH: 3, usefulKwh: 4.8 },
      { powerKw: 1.5, timeH: 4, usefulKwh: 4.5 },
      { powerKw: 0.5, timeH: 4, usefulKwh: 1.6 },
      { powerKw: 2, timeH: 5, usefulKwh: 6 },
      { powerKw: 0.8, timeH: 5, usefulKwh: 3 },
    ]);
    const energyKwh = item.powerKw * item.timeH;
    const energyJ = energyKwh * J_PER_KWH;
    const efficiency = (item.usefulKwh / energyKwh) * 100;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula la energía consumida en kWh: \(E = P\cdot t = ${fmt(item.powerKw)}\cdot ${item.timeH}\).`,
        String.raw`\(E = ${fmt(item.powerKw)}\cdot ${item.timeH} = ?\)`,
        'value_with_unit',
        [fmt(energyKwh)],
        'Con la potencia en kW y el tiempo en horas, la energía sale directamente en kWh.',
        String.raw`\(E = ${fmt(item.powerKw)}\cdot ${item.timeH} = ${fmt(energyKwh)}\) kWh.`,
        'energia_electrica',
        { unit: 'kWh', unitOptions: ['kWh', 'J', 'W', 'h'] }
      ),
      makeStep(
        2,
        String.raw`Pasa la energía a julios: \(1\ \mathrm{kWh} = 3{,}6\cdot 10^6\ \mathrm{J}\).`,
        String.raw`\(${fmt(energyKwh)}\cdot 3{,}6\cdot 10^6 = ?\)`,
        'value_with_unit',
        [fmt(energyJ)],
        'Multiplica los kWh por 3.600.000 J.',
        String.raw`\(E = ${fmt(energyKwh)}\cdot 3{,}6\cdot 10^6 = ${fmt(energyJ)}\) J.`,
        'energia_electrica',
        { unit: 'J', unitOptions: ['J', 'kWh', 'W', 'W·h'] }
      ),
      makeStep(
        3,
        String.raw`Calcula el rendimiento: \(\eta = \frac{E_{\text{útil}}}{E_{\text{total}}}\cdot 100\).`,
        String.raw`\(\eta = \frac{${fmt(item.usefulKwh)}}{${fmt(energyKwh)}}\cdot 100 = ?\)`,
        'value_with_unit',
        [fmt(efficiency)],
        'Divide la energía útil entre la consumida y multiplica por 100.',
        String.raw`\(\eta = \frac{${fmt(item.usefulKwh)}}{${fmt(energyKwh)}}\cdot 100 = ${fmt(efficiency)}\ \%\).`,
        'rendimiento',
        { unit: '%', unitOptions: ['%', 'kWh', 'J', 'W'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Consumo eléctrico y rendimiento',
      statementLatex: `Un aparato de ${fmt(item.powerKw)} kW funciona durante ${fmt(item.timeH)} h y aprovecha ${fmt(item.usefulKwh)} kWh como energía útil. Calcula la energía consumida en kWh y en julios, y su rendimiento.`,
      visualSpec: {
        type: 'energy_bars',
        config: {
          type: 'electric',
          powerKw: item.powerKw,
          timeH: item.timeH,
          energyKwh,
          usefulKwh: item.usefulKwh,
          efficiencyPct: efficiency,
        },
      },
      steps,
    };
  }

  if (level === 3) {
    const item = pick([
      { massKg: 2, ti: 20, tf: 80 },
      { massKg: 0.5, ti: 25, tf: 75 },
      { massKg: 1, ti: 10, tf: 60 },
      { massKg: 3, ti: 15, tf: 65 },
      { massKg: 0.2, ti: 20, tf: 70 },
    ]);
    const deltaT = item.tf - item.ti;
    const heat = item.massKg * C_WATER * deltaT;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula la variación de temperatura: \(\Delta T = T_f - T_i = ${item.tf} - ${item.ti}\).`,
        String.raw`\(\Delta T = ${item.tf} - ${item.ti} = ?\)`,
        'value_with_unit',
        [fmt(deltaT)],
        'Resta la temperatura inicial a la final.',
        String.raw`\(\Delta T = ${item.tf} - ${item.ti} = ${fmt(deltaT)}\) °C.`,
        'variacion_temperatura',
        { unit: '°C', unitOptions: ['°C', 'J', 'kg', 'W'] }
      ),
      makeStep(
        2,
        String.raw`Calcula el calor absorbido: \(Q = m\cdot c\cdot \Delta T\) con \(c = 4180\ \mathrm{J/(kg\cdot °C)}\).`,
        String.raw`\(Q = ${fmt(item.massKg)}\cdot 4180\cdot ${fmt(deltaT)} = ?\)`,
        'value_with_unit',
        [fmt(heat)],
        'Multiplica la masa, el calor específico del agua y la variación de temperatura.',
        String.raw`\(Q = ${fmt(item.massKg)}\cdot 4180\cdot ${fmt(deltaT)} = ${fmt(heat)}\) J.`,
        'calor_especifico',
        { unit: 'J', unitOptions: ['J', '°C', 'W', 'kg'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Calor específico',
      statementLatex: `Se calientan ${fmt(item.massKg)} kg de agua desde ${item.ti} °C hasta ${item.tf} °C. Calcula la variación de temperatura y el calor absorbido (c = 4180 J/(kg·°C)).`,
      visualSpec: {
        type: 'energy_bars',
        config: {
          type: 'heat',
          massKg: item.massKg,
          initialC: item.ti,
          finalC: item.tf,
          deltaT,
          heatJ: heat,
        },
      },
      steps,
    };
  }

  const item = pick([
    { m1: 2, t1: 80, m2: 2, t2: 20 },
    { m1: 1, t1: 90, m2: 3, t2: 10 },
    { m1: 3, t1: 70, m2: 1, t2: 10 },
    { m1: 2, t1: 100, m2: 3, t2: 0 },
  ]);
  const finalT = (item.m1 * item.t1 + item.m2 * item.t2) / (item.m1 + item.m2);
  const deltaHot = item.t1 - finalT;
  const heat = item.m1 * C_WATER * deltaHot;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Calcula la temperatura final de equilibrio: \(T_f = \frac{m_1 T_1 + m_2 T_2}{m_1 + m_2}\).`,
      String.raw`\(T_f = \frac{${item.m1}\cdot ${item.t1} + ${item.m2}\cdot ${item.t2}}{${item.m1} + ${item.m2}} = ?\)`,
      'number',
      [fmt(finalT)],
      'El calor cedido por el agua caliente es igual al absorbido por la fría.',
      String.raw`\(T_f = \frac{${item.m1 * item.t1 + item.m2 * item.t2}}{${item.m1 + item.m2}} = ${fmt(finalT)}\) °C.`,
      'equilibrio_termico'
    ),
    makeStep(
      2,
      String.raw`Calcula cuánto se enfría el agua caliente: \(\Delta T = T_1 - T_f\).`,
      String.raw`\(\Delta T = ${item.t1} - ${fmt(finalT)} = ?\)`,
      'number',
      [fmt(deltaHot)],
      'Resta la temperatura final a la inicial del agua caliente.',
      String.raw`\(\Delta T = ${item.t1} - ${fmt(finalT)} = ${fmt(deltaHot)}\) °C.`,
      'equilibrio_termico'
    ),
    makeStep(
      3,
      String.raw`Calcula el calor transferido: \(Q = m_1\cdot c\cdot \Delta T\).`,
      String.raw`\(Q = ${item.m1}\cdot 4180\cdot ${fmt(deltaHot)} = ?\)`,
      'value_with_unit',
      [fmt(heat)],
      'Usa la masa y el enfriamiento del agua caliente.',
      String.raw`\(Q = ${item.m1}\cdot 4180\cdot ${fmt(deltaHot)} = ${fmt(heat)}\) J transferidos.`,
      'calor_transferido',
      { unit: 'J', unitOptions: ['J', '°C', 'W', 'kg'] }
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Equilibrio térmico (tipo examen)',
    statementLatex: `Se mezclan ${item.m1} kg de agua a ${item.t1} °C con ${item.m2} kg de agua a ${item.t2} °C en un recipiente aislado (c = 4180 J/(kg·°C)). Calcula la temperatura final de equilibrio, la variación de temperatura del agua caliente y el calor transferido.`,
    visualSpec: {
      type: 'energy_bars',
      config: {
        type: 'thermal_equilibrium',
        m1: item.m1,
        t1: item.t1,
        m2: item.m2,
        t2: item.t2,
        tf: finalT,
        heatJ: heat,
      },
    },
    steps,
  };
}
