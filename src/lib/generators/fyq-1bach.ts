import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import {
  baseExercise,
  exerciseId,
  fmt,
  gcd,
  makeStep,
  pick,
  subscriptDigits,
} from './helpers';
import { generateOrganica } from './organica';
import { generateEstatica } from './estatica';
import { generateEstructura } from './estructura';
import { generateReacciones } from './reacciones';
import { generateCircular } from './circular';
import { generateTermodinamica } from './termodinamica';

export function generateFyq1Bach(topicId: string, level: DifficultyLevel): ExerciseInstance {
  switch (topicId) {
    case 'fyq-1bach-estructura':
      return generateEstructura(level);
    case 'fyq-1bach-formulacion':
      return generateFormulacion(level);
    case 'fyq-1bach-estequiometria':
      return generateEstequiometria(level);
    case 'fyq-1bach-reacciones':
      return generateReacciones(level);
    case 'fyq-1bach-organica':
      return generateOrganica(level);
    case 'fyq-1bach-cinematica':
      return generateCinematica(level);
    case 'fyq-1bach-circular':
      return generateCircular(level);
    case 'fyq-1bach-dinamica':
      return generateDinamica(level);
    case 'fyq-1bach-estatica':
      return generateEstatica(level);
    case 'fyq-1bach-energia':
      return generateEnergia(level);
    case 'fyq-1bach-termodinamica':
      return generateTermodinamica(level);
    default:
      throw new Error(`Tema de 1BACH FYQ desconocido: ${topicId}`);
  }
}

function generateFormulacion(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-formulacion';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const item = pick([
      { metal: 'Na', val: 1, formula: 'Na2O', name: 'óxido de sodio' },
      { metal: 'K', val: 1, formula: 'K2O', name: 'óxido de potasio' },
      { metal: 'Li', val: 1, formula: 'Li2O', name: 'óxido de litio' },
      { metal: 'Ca', val: 2, formula: 'CaO', name: 'óxido de calcio' },
      { metal: 'Mg', val: 2, formula: 'MgO', name: 'óxido de magnesio' },
      { metal: 'Al', val: 3, formula: 'Al2O3', name: 'óxido de aluminio' },
    ]);
    const choices = [String(item.val), ...['1', '2', '3'].filter((v) => v !== String(item.val))];
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `¿Qué valencia usa el ${item.metal} en sus compuestos?`,
        String.raw`\(\mathrm{${item.metal}}\)`,
        'choice',
        [String(item.val)],
        `El ${item.metal} actúa con valencia ${item.val} en sus compuestos.`,
        `El ${item.metal} actúa con valencia ${item.val}.`,
        'valencia_elemento',
        { choices }
      ),
      makeStep(
        2,
        `Cruza las valencias (${item.metal}: ${item.val}, O: 2) y escribe la fórmula del ${item.name}.`,
        String.raw`\(\mathrm{${item.metal}}?\,\mathrm{O}?\)`,
        'expression',
        [item.formula, subscriptDigits(item.formula)],
        'Cada valencia se convierte en el subíndice del otro elemento y se simplifica si se puede.',
        String.raw`La valencia del ${item.metal} (${item.val}) pasa como subíndice del O y la valencia 2 del O pasa como subíndice del ${item.metal}: \(\mathrm{${item.formula}}\).`,
        'cruce_valencias'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Fórmula de un óxido por cruce de valencias',
      statementLatex: `El ${item.metal} forma un óxido con el oxígeno. Sabiendo que el ${item.metal} tiene valencia ${item.val} y el O valencia 2, escribe la fórmula del ${item.name}.`,
      visualSpec: {
        type: 'chemistry_structure',
        config: { formula: item.formula, name: item.name },
      },
      steps,
    };
  }

  if (level === 2) {
    const item = pick([
      { formula: 'Fe2O3', metal: 'Fe', metalCount: 2, oCount: 3, ox: 3, label: 'hierro(III)' },
      { formula: 'CuO', metal: 'Cu', metalCount: 1, oCount: 1, ox: 2, label: 'cobre(II)' },
      { formula: 'Cu2O', metal: 'Cu', metalCount: 2, oCount: 1, ox: 1, label: 'cobre(I)' },
      { formula: 'FeO', metal: 'Fe', metalCount: 1, oCount: 1, ox: 2, label: 'hierro(II)' },
      { formula: 'PbO2', metal: 'Pb', metalCount: 1, oCount: 2, ox: 4, label: 'plomo(IV)' },
      { formula: 'SnO2', metal: 'Sn', metalCount: 1, oCount: 2, ox: 4, label: 'estaño(IV)' },
    ]);
    const oTotal = -2 * item.oCount;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `Calcula la aportación total de los ${item.oCount} oxígenos (cada O actúa con −2).`,
        String.raw`\(${item.oCount}\cdot(-2) = ?\)`,
        'number',
        [String(oTotal)],
        String.raw`Suma el número de oxidación de cada átomo: \(${item.oCount}\times(-2)\).`,
        String.raw`\(${item.oCount}\cdot(-2)=${oTotal}\). Los oxígenos aportan ${oTotal}.`,
        'aportacion_oxigeno'
      ),
      makeStep(
        2,
        `Los ${item.metalCount} átomo(s) de ${item.metal} deben compensar ese ${oTotal}. Calcula el estado de oxidación de cada ${item.metal}.`,
        String.raw`\(${item.metalCount}x + (${oTotal}) = 0 \Rightarrow x = ?\)`,
        'number',
        [String(item.ox)],
        'En un compuesto neutro la suma total de estados de oxidación es 0.',
        String.raw`\(${item.metalCount}x${oTotal >= 0 ? '+' : ''}${oTotal}=0 \Rightarrow ${item.metalCount}x=${-oTotal} \Rightarrow x=${item.ox}\). El ${item.metal} actúa con +${item.ox} (por eso es óxido de ${item.label}).`,
        'compensar_cargas'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Estado de oxidación en un óxido',
      statementLatex: String.raw`En el compuesto \(\mathrm{${item.formula}}\), calcula el estado de oxidación del ${item.metal} sabiendo que el O actúa con −2.`,
      visualSpec: {
        type: 'chemistry_structure',
        config: {
          formula: item.formula,
          elements: [
            { symbol: item.metal, oxidation: item.ox, count: item.metalCount },
            { symbol: 'O', oxidation: -2, count: item.oCount },
          ],
        },
      },
      steps,
    };
  }

  if (level === 3) {
    const item = pick([
      { metal: 'Na', val: 1 },
      { metal: 'K', val: 1 },
      { metal: 'Ca', val: 2 },
      { metal: 'Mg', val: 2 },
      { metal: 'Al', val: 3 },
      { metal: 'Zn', val: 2 },
    ]);
    const g = gcd(item.val, 2);
    const mSub = 2 / g;
    const oSub = item.val / g;
    const formula = `${item.metal}${mSub > 1 ? mSub : ''}O${oSub > 1 ? oSub : ''}`;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `¿Qué valencia usa el ${item.metal} en sus compuestos?`,
        String.raw`\(\mathrm{${item.metal}}\)`,
        'number',
        [String(item.val)],
        `El ${item.metal} actúa con valencia ${item.val}.`,
        `El ${item.metal} actúa con valencia ${item.val}.`,
        'valencia_elemento'
      ),
      makeStep(
        2,
        '¿Qué valencia usa el oxígeno en los óxidos?',
        String.raw`\(\mathrm{O}\)`,
        'number',
        ['2'],
        'El oxígeno gana 2 electrones: actúa con valencia 2.',
        'El oxígeno actúa con valencia 2 en los óxidos.',
        'valencia_elemento'
      ),
      makeStep(
        3,
        'Cruza las valencias y escribe la fórmula del óxido.',
        String.raw`\(\mathrm{${item.metal}}?\,\mathrm{O}?\)`,
        'expression',
        [formula, subscriptDigits(formula)],
        `La valencia del ${item.metal} (${item.val}) pasa como subíndice del O y la del O (2) como subíndice del ${item.metal}, simplificando si se puede.`,
        String.raw`Cruzando valencias y simplificando: \(\mathrm{${formula}}\).`,
        'cruce_valencias'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Formulación de un óxido metálico',
      statementLatex: `Escribe la fórmula del óxido de ${item.metal.toLowerCase()} sabiendo que el ${item.metal} tiene valencia ${item.val} y el O valencia 2.`,
      visualSpec: {
        type: 'chemistry_structure',
        config: { formula, name: `óxido de ${item.metal.toLowerCase()}` },
      },
      steps,
    };
  }

  const item = pick([
    { formula: 'H2SO4', central: 'S', hCount: 2, oCount: 4, ox: 6, label: 'azufre' },
    { formula: 'HNO3', central: 'N', hCount: 1, oCount: 3, ox: 5, label: 'nitrógeno' },
    { formula: 'H2CO3', central: 'C', hCount: 2, oCount: 3, ox: 4, label: 'carbono' },
    { formula: 'HClO3', central: 'Cl', hCount: 1, oCount: 3, ox: 5, label: 'cloro' },
    { formula: 'H3PO4', central: 'P', hCount: 3, oCount: 4, ox: 5, label: 'fósforo' },
    { formula: 'H2SO3', central: 'S', hCount: 2, oCount: 3, ox: 4, label: 'azufre' },
  ]);
  const oTotal = -2 * item.oCount;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      `Calcula la aportación de los ${item.hCount} hidrógenos (cada H actúa con +1).`,
      String.raw`\(${item.hCount}\cdot(+1) = ?\)`,
      'number',
      [String(item.hCount)],
      'Suma el número de oxidación de cada hidrógeno.',
      String.raw`\(${item.hCount}\cdot(+1)=+${item.hCount}\).`,
      'aportacion_hidrogeno'
    ),
    makeStep(
      2,
      `Calcula la aportación de los ${item.oCount} oxígenos (cada O actúa con −2).`,
      String.raw`\(${item.oCount}\cdot(-2) = ?\)`,
      'number',
      [String(oTotal)],
      'Suma el número de oxidación de cada oxígeno.',
      String.raw`\(${item.oCount}\cdot(-2)=${oTotal}\).`,
      'aportacion_oxigeno'
    ),
    makeStep(
      3,
      String.raw`La molécula es neutra: \(+${item.hCount} ${oTotal} + x = 0\). Despeja el estado de oxidación del ${item.label} \(x\).`,
      String.raw`\(${item.hCount} ${oTotal} + x = 0 \Rightarrow x = ?\)`,
      'number',
      [String(item.ox)],
      'La suma de todos los estados de oxidación de un compuesto neutro es 0.',
      String.raw`\(${item.hCount - item.oCount * 2}+x=0 \Rightarrow x=${item.ox}\). El ${item.label} actúa con +${item.ox}.`,
      'compensar_cargas'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Estado de oxidación en un oxoácido (tipo examen)',
    statementLatex: String.raw`En el \(\mathrm{${item.formula}}\), calcula el estado de oxidación del ${item.label}. El H actúa con +1 y el O con −2.`,
    visualSpec: {
      type: 'chemistry_structure',
      config: {
        formula: item.formula,
        elements: [
          { symbol: 'H', oxidation: 1, count: item.hCount },
          { symbol: item.central, oxidation: item.ox, count: 1 },
          { symbol: 'O', oxidation: -2, count: item.oCount },
        ],
      },
    },
    steps,
  };
}

function generateEstequiometria(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-estequiometria';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const molarMass = pick([18, 44, 32, 17, 2]);
    const n = pick([2, 3, 4]);
    const massG = n * molarMass;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué fórmula relaciona la masa, los moles y la masa molar?',
        String.raw`\(n = \frac{m}{M}\)`,
        'choice',
        ['n = m/M'],
        'Los moles se obtienen dividiendo la masa entre la masa molar.',
        String.raw`La fórmula correcta es \(n = m/M\).`,
        'formula_moles',
        { choices: ['n = m/M', 'n = M/m', 'n = m·M'] }
      ),
      makeStep(
        2,
        String.raw`Sustituye: \(n = ${massG} / ${molarMass}\).`,
        String.raw`\(n = \frac{${massG}\,\mathrm{g}}{${molarMass}\,\mathrm{g/mol}} = ?\)`,
        'value_with_unit',
        [String(n)],
        'Divide la masa entre la masa molar y añade la unidad mol.',
        String.raw`\(n=\frac{${massG}}{${molarMass}}=${n}\) mol.`,
        'calculo_moles',
        { unit: 'mol', unitOptions: ['mol', 'g'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Moles a partir de la masa',
      statementLatex: String.raw`Calcula los moles que hay en ${massG} g de una sustancia, sabiendo que su masa molar es \(M = ${molarMass}\) g/mol.`,
      visualSpec: {
        type: 'chemistry_reaction',
        config: { type: 'moles', massG, molarMass, nMol: n },
      },
      steps,
    };
  }

  if (level === 2) {
    const molarMass = pick([18, 44, 32, 17, 2]);
    const n = pick([2, 3, 4]);
    const massG = n * molarMass;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué fórmula usas para pasar de moles a masa?',
        String.raw`\(m = n\cdot M\)`,
        'choice',
        ['m = n·M'],
        'La masa se obtiene multiplicando los moles por la masa molar.',
        String.raw`La fórmula correcta es \(m = n\cdot M\).`,
        'formula_masa',
        { choices: ['m = n·M', 'm = n/M', 'm = M/n'] }
      ),
      makeStep(
        2,
        String.raw`Sustituye: \(m = ${n}\cdot ${molarMass}\).`,
        String.raw`\(m = ${n}\,\mathrm{mol}\cdot ${molarMass}\,\mathrm{g/mol} = ?\)`,
        'value_with_unit',
        [String(massG)],
        'Multiplica moles por masa molar y añade la unidad de masa.',
        String.raw`\(m=${n}\cdot ${molarMass}=${massG}\) g.`,
        'calculo_masa',
        { unit: 'g', unitOptions: ['g', 'kg', 'mol'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Masa a partir de los moles',
      statementLatex: String.raw`Calcula la masa de ${n} mol de una sustancia, sabiendo que su masa molar es \(M = ${molarMass}\) g/mol.`,
      visualSpec: {
        type: 'chemistry_reaction',
        config: { type: 'mass', nMol: n, molarMass, massG },
      },
      steps,
    };
  }

  if (level === 3) {
    const item = pick([
      { n: 1, p: 2, v: 12.3 },
      { n: 1, p: 3, v: 8.2 },
      { n: 1, p: 4, v: 6.15 },
      { n: 1, p: 6, v: 4.1 },
      { n: 2, p: 4, v: 12.3 },
      { n: 2, p: 6, v: 8.2 },
    ]);
    const r = 0.082;
    const t = 300;
    const pv = Number((item.p * item.v).toFixed(2));
    const rt = Number((r * t).toFixed(2));
    const n = Math.round(pv / rt);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el producto \(P\cdot V\) con \(P = ${item.p}\) atm y \(V = ${item.v}\) L.`,
        String.raw`\(P\cdot V = ${item.p}\cdot ${item.v} = ?\)`,
        'number',
        [fmt(pv)],
        String.raw`Multiplica la presión por el volumen, tal y como pide la ecuación \(PV=nRT\).`,
        String.raw`\(P\cdot V=${item.p}\cdot ${item.v}=${fmt(pv)}\) atm·L.`,
        'producto_pv'
      ),
      makeStep(
        2,
        String.raw`Calcula el producto \(R\cdot T\) con \(R = 0.082\) atm·L/(mol·K) y \(T = ${t}\) K.`,
        String.raw`\(R\cdot T = 0.082\cdot ${t} = ?\)`,
        'number',
        [fmt(rt)],
        'Multiplica la constante de los gases por la temperatura absoluta.',
        String.raw`\(R\cdot T=0.082\cdot ${t}=${fmt(rt)}\) atm·L/mol.`,
        'producto_rt'
      ),
      makeStep(
        3,
        String.raw`Despeja \(n = \frac{PV}{RT}\) y calcula los moles.`,
        String.raw`\(n = \frac{${fmt(pv)}}{${fmt(rt)}} = ?\)`,
        'value_with_unit',
        [String(n)],
        'Divide el resultado del paso 1 entre el del paso 2 y añade la unidad mol.',
        String.raw`\(n=\frac{${fmt(pv)}}{${fmt(rt)}}=${n}\) mol de gas.`,
        'despejar_n',
        { unit: 'mol', unitOptions: ['mol', 'g', 'L'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Ecuación de los gases ideales',
      statementLatex:
        String.raw`Calcula los moles de un gas ideal sabiendo que \(P = ${item.p}\) atm, \(V = ${item.v}\) L y \(T = ${t}\) K. Usa \(R = 0.082\) atm·L/(mol·K).`,
      visualSpec: {
        type: 'chemistry_reaction',
        config: { type: 'ideal_gas', pAtm: item.p, vL: item.v, tK: t, r, nMol: n },
      },
      steps,
    };
  }

  const item = pick([
    { nH2: 4, nO2: 3 },
    { nH2: 2, nO2: 3 },
    { nH2: 6, nO2: 2 },
    { nH2: 8, nO2: 3 },
    { nH2: 5, nO2: 3 },
    { nH2: 3, nO2: 1 },
  ]);
  const oNeeded = item.nH2 / 2;
  const h2Limiting = item.nO2 >= oNeeded;
  const limiting = h2Limiting ? 'H₂' : 'O₂';
  const water = h2Limiting ? item.nH2 : 2 * item.nO2;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Según la ecuación \(2\,\mathrm{H_2} + \mathrm{O_2} \to 2\,\mathrm{H_2O}\), calcula los moles de \(\mathrm{O_2}\) que necesitan ${item.nH2} mol de \(\mathrm{H_2}\).`,
      String.raw`\(${item.nH2}\,\mathrm{mol\,H_2}\cdot\frac{1\,\mathrm{mol\,O_2}}{2\,\mathrm{mol\,H_2}} = ?\)`,
      'value_with_unit',
      [fmt(oNeeded)],
      'Usa la proporción de la ecuación: por cada 2 mol de hidrógeno se necesita 1 mol de oxígeno.',
      String.raw`\(${item.nH2}\cdot\frac{1}{2}=${fmt(oNeeded)}\) mol de \(\mathrm{O_2}\) serían necesarios.`,
      'proporcion_estequiometrica',
      { unit: 'mol', unitOptions: ['mol', 'g'] }
    ),
    makeStep(
      2,
      `Hay ${item.nO2} mol de \(\mathrm{O_2}\). ¿Cuál es el reactivo limitante?`,
      String.raw`\(\mathrm{H_2}\) o \(\mathrm{O_2}\)`,
      'choice',
      [limiting],
      'El reactivo limitante es el que se agota primero: el que se necesita en proporción mayor de la que hay.',
      h2Limiting
        ? String.raw`El hidrógeno se agota antes (necesita ${fmt(oNeeded)} mol de O₂ y hay ${item.nO2}), así que el reactivo limitante es el \(\mathrm{H_2}\).`
        : String.raw`El oxígeno se agota antes (se necesitan ${fmt(oNeeded)} mol de O₂ y solo hay ${item.nO2}), así que el reactivo limitante es el \(\mathrm{O_2}\).`,
      'reactivo_limitante',
      { choices: ['H₂', 'O₂'] }
    ),
    makeStep(
      3,
      String.raw`Calcula los moles de agua que se forman.`,
      String.raw`\(${h2Limiting ? `${item.nH2}\,\mathrm{mol\,H_2}\cdot\frac{2\,\mathrm{mol\,H_2O}}{2\,\mathrm{mol\,H_2}}` : `${item.nO2}\,\mathrm{mol\,O_2}\cdot\frac{2\,\mathrm{mol\,H_2O}}{1\,\mathrm{mol\,O_2}}`} = ?\)`,
      'value_with_unit',
      [String(water)],
      'El agua se forma a partir del reactivo limitante según la proporción de la ecuación.',
      h2Limiting
        ? String.raw`\(${item.nH2}\cdot\frac{2}{2}=${water}\) mol de \(\mathrm{H_2O}\).`
        : String.raw`\(${item.nO2}\cdot\frac{2}{1}=${water}\) mol de \(\mathrm{H_2O}\).`,
      'moles_producto',
      { unit: 'mol', unitOptions: ['mol', 'g'] }
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Reactivo limitante (tipo examen)',
    statementLatex:
      String.raw`En la reacción \(2\,\mathrm{H_2} + \mathrm{O_2} \to 2\,\mathrm{H_2O}\) se hacen reaccionar ${item.nH2} mol de \(\mathrm{H_2}\) con ${item.nO2} mol de \(\mathrm{O_2}\). Determina el reactivo limitante y los moles de agua que se forman.`,
    visualSpec: {
      type: 'chemistry_reaction',
      config: { type: 'limiting', nH2Mol: item.nH2, nO2Mol: item.nO2, limiting: h2Limiting ? 'H2' : 'O2', waterMol: water },
    },
    steps,
  };
}

function generateCinematica(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-cinematica';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const v = pick([10, 15, 20, 25, 30]);
    const t = pick([3, 4, 5, 6]);
    const x = v * t;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué tipo de movimiento describe el coche?',
        String.raw`\(v = \text{constante}\)`,
        'choice',
        ['MRU (velocidad constante)'],
        'El enunciado dice que la velocidad es constante: es un movimiento rectilíneo uniforme.',
        'Con velocidad constante el movimiento es MRU.',
        'tipo_movimiento',
        { choices: ['MRU (velocidad constante)', 'MRUA (aceleración constante)', 'MCU (movimiento circular)'] }
      ),
      makeStep(
        2,
        String.raw`Aplica la fórmula del MRU: \(x = v\cdot t = ${v}\cdot ${t}\).`,
        String.raw`\(x = ${v}\,\mathrm{m/s}\cdot ${t}\,\mathrm{s} = ?\)`,
        'value_with_unit',
        [String(x)],
        'En el MRU la distancia es velocidad por tiempo.',
        String.raw`\(x=${v}\cdot ${t}=${x}\) m.`,
        'mru_distancia',
        { unit: 'm', unitOptions: ['m', 'km'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'MRU: distancia recorrida',
      statementLatex: `Un coche circula a ${v} m/s con velocidad constante. ¿Qué distancia recorre en ${t} s?`,
      visualSpec: {
        type: 'kinematics_sim',
        config: { type: 'mru', v, t, x },
      },
      steps,
    };
  }

  if (level === 2) {
    const a = pick([2, 3, 4, 5]);
    const t = pick([2, 3, 4, 5]);
    const v = a * t;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué ecuación del MRUA relaciona la velocidad inicial, la aceleración y el tiempo?',
        String.raw`\(v_0, a, t\)`,
        'choice',
        ['v = v₀ + a·t'],
        'En el MRUA la velocidad crece linealmente con el tiempo.',
        String.raw`La ecuación correcta es \(v = v_0 + a\cdot t\).`,
        'ecuacion_mrua',
        { choices: ['v = v₀ + a·t', 'v = v₀ + 2·a·t', 'v = a·t²'] }
      ),
      makeStep(
        2,
        String.raw`Sustituye: parte del reposo (\(v_0 = 0\)), \(a = ${a}\) m/s² y \(t = ${t}\) s.`,
        String.raw`\(v = 0 + ${a}\cdot ${t} = ?\)`,
        'value_with_unit',
        [String(v)],
        'Multiplica la aceleración por el tiempo y añade la unidad m/s.',
        String.raw`\(v=0+${a}\cdot ${t}=${v}\) m/s.`,
        'mrua_velocidad',
        { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'MRUA: velocidad final',
      statementLatex: `Un coche parte del reposo y acelera a ${a} m/s². ¿Qué velocidad alcanza a los ${t} s?`,
      visualSpec: {
        type: 'kinematics_sim',
        config: { type: 'mrua', v0: 0, a, t, v },
      },
      steps,
    };
  }

  if (level === 3) {
    const g = 10;
    const t = pick([2, 3, 4, 5]);
    const v = g * t;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué aceleración actúa sobre la piedra durante la caída libre?',
        String.raw`\(\vec{g}\)`,
        'choice',
        ['g = 10 m/s² hacia abajo'],
        'En caída libre solo actúa la gravedad, dirigida hacia abajo.',
        String.raw`La aceleración es la de la gravedad: \(g=10\) m/s² hacia abajo.`,
        'aceleracion_gravedad',
        { choices: ['g = 10 m/s² hacia abajo', '0 m/s²', 'g = 10 m/s² hacia arriba'] }
      ),
      makeStep(
        2,
        String.raw`Aplica \(v = g\cdot t = 10\cdot ${t}\).`,
        String.raw`\(v = 10\cdot ${t} = ?\)`,
        'value_with_unit',
        [String(v)],
        String.raw`Partiendo del reposo, la velocidad en caída libre es \(v = g\cdot t\).`,
        String.raw`\(v=10\cdot ${t}=${v}\) m/s.`,
        'caida_libre',
        { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Caída libre',
      statementLatex: String.raw`Se deja caer una piedra desde lo alto de un edificio. ¿Qué velocidad lleva a los ${t} s de caída? Usa \(g = 10\) m/s².`,
      visualSpec: {
        type: 'kinematics_sim',
        config: { type: 'free_fall', g, t, v },
      },
      steps,
    };
  }

  const v0 = pick([10, 20, 30, 40]);
  const angleDeg = pick([30, 60]);
  const g = 10;
  const rad = (angleDeg * Math.PI) / 180;
  const cosDeg = fmt(Math.cos(rad), 3);
  const sinDeg = fmt(Math.sin(rad), 3);
  const v0x = Number((v0 * Math.cos(rad)).toFixed(2));
  const v0y = Number((v0 * Math.sin(rad)).toFixed(2));
  const timeFlight = Number(((2 * v0y) / g).toFixed(2));
  const range = Number((v0x * timeFlight).toFixed(2));
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Descompón la velocidad inicial: calcula la componente horizontal \(v_{0x} = v_0\cdot\cos ${angleDeg}°\).`,
      String.raw`\(v_{0x} = ${v0}\cdot ${cosDeg} = ?\)`,
      'value_with_unit',
      [String(v0x)],
      'La componente horizontal se calcula con el coseno del ángulo.',
      String.raw`\(v_{0x}=${v0}\cdot\cos ${angleDeg}°=${v0}\cdot ${cosDeg}=${v0x}\) m/s.`,
      'componente_horizontal',
      { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
    ),
    makeStep(
      2,
      String.raw`Calcula la componente vertical \(v_{0y} = v_0\cdot\sin ${angleDeg}°\).`,
      String.raw`\(v_{0y} = ${v0}\cdot ${sinDeg} = ?\)`,
      'value_with_unit',
      [String(v0y)],
      'La componente vertical se calcula con el seno del ángulo.',
      String.raw`\(v_{0y}=${v0}\cdot\sin ${angleDeg}°=${v0}\cdot ${sinDeg}=${v0y}\) m/s.`,
      'componente_vertical',
      { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
    ),
    makeStep(
      3,
      String.raw`Calcula el tiempo total de vuelo: \(t = \frac{2v_{0y}}{g}\).`,
      String.raw`\(t = \frac{2\cdot ${v0y}}{${g}} = ?\)`,
      'value_with_unit',
      [String(timeFlight)],
      String.raw`El tiempo total de vuelo es el doble del tiempo de subida: \(t = 2v_{0y}/g\).`,
      String.raw`\(t=\frac{2\cdot ${v0y}}{${g}}=${timeFlight}\) s.`,
      'tiempo_vuelo',
      { unit: 's', unitOptions: ['s', 'min'] }
    ),
    makeStep(
      4,
      String.raw`Calcula el alcance horizontal: \(x = v_{0x}\cdot t\).`,
      String.raw`\(x = ${v0x}\cdot ${timeFlight} = ?\)`,
      'value_with_unit',
      [String(range)],
      'El alcance es la componente horizontal multiplicada por el tiempo total de vuelo.',
      String.raw`\(x=${v0x}\cdot ${timeFlight}=${range}\) m.`,
      'alcance',
      { unit: 'm', unitOptions: ['m', 'km'] }
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Tiro parabólico: descomposición de la velocidad (tipo examen)',
    statementLatex:
      String.raw`Se lanza un proyectil desde el suelo a ${v0} m/s con un ángulo de ${angleDeg}° sobre la horizontal (\(g = 10\) m/s²). Calcula \(v_{0x}\), \(v_{0y}\), el tiempo total de vuelo y el alcance.`,
    visualSpec: {
      type: 'kinematics_sim',
      config: { type: 'projectile', v0, angleDeg, g, v0x, v0y, timeFlight, range },
    },
    steps,
  };
}

function generateDinamica(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-dinamica';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const g = 10;
    const m = pick([2, 3, 4, 5, 6, 7, 8, 10]);
    const P = m * g;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué fórmula da el peso de un cuerpo?',
        String.raw`\(P\)`,
        'choice',
        ['P = m·g'],
        'El peso es la fuerza con la que la Tierra atrae al cuerpo: masa por gravedad.',
        String.raw`La fórmula correcta es \(P = m\cdot g\).`,
        'formula_peso',
        { choices: ['P = m·g', 'P = m/g', 'P = g/m'] }
      ),
      makeStep(
        2,
        String.raw`Sustituye: \(P = ${m}\cdot 10\).`,
        String.raw`\(P = ${m}\,\mathrm{kg}\cdot 10\,\mathrm{m/s^2} = ?\)`,
        'value_with_unit',
        [String(P)],
        'Multiplica la masa por la gravedad y añade la unidad de fuerza.',
        String.raw`\(P=${m}\cdot 10=${P}\) N.`,
        'calculo_peso',
        { unit: 'N', unitOptions: ['N', 'kg', 'J'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Peso de un cuerpo',
      statementLatex: String.raw`Calcula el peso de un cuerpo de ${m} kg (\(g = 10\) m/s²).`,
      visualSpec: {
        type: 'free_body_diagram',
        config: { type: 'weight', massKg: m, g, weightN: P },
      },
      steps,
    };
  }

  if (level === 2) {
    const m = pick([2, 3, 4, 5]);
    const a = pick([2, 3, 4, 5]);
    const F = m * a;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué ley relaciona la fuerza, la masa y la aceleración?',
        String.raw`\(\vec{F} = m\cdot\vec{a}\)`,
        'choice',
        ['F = m·a (2ª ley de Newton)'],
        'La segunda ley de Newton afirma que la fuerza es el producto de masa por aceleración.',
        String.raw`La 2ª ley de Newton: \(F = m\cdot a\).`,
        'leyes_newton',
        { choices: ['F = m·a (2ª ley de Newton)', 'F = m·v', 'F = m/a'] }
      ),
      makeStep(
        2,
        String.raw`Sustituye: \(F = ${m}\cdot ${a}\).`,
        String.raw`\(F = ${m}\,\mathrm{kg}\cdot ${a}\,\mathrm{m/s^2} = ?\)`,
        'value_with_unit',
        [String(F)],
        'Multiplica la masa por la aceleración y añade la unidad N.',
        String.raw`\(F=${m}\cdot ${a}=${F}\) N.`,
        'calculo_fuerza',
        { unit: 'N', unitOptions: ['N', 'kg', 'J'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Segunda ley de Newton',
      statementLatex: `Una fuerza horizontal actúa sobre un cuerpo de ${m} kg y le produce una aceleración de ${a} m/s². Calcula la fuerza.`,
      visualSpec: {
        type: 'free_body_diagram',
        config: { type: 'second_law', massKg: m, a, forceN: F },
      },
      steps,
    };
  }

  if (level === 3) {
    const g = 9.8;
    const item = pick([
      { m: 2, angle: 30 },
      { m: 3, angle: 30 },
      { m: 4, angle: 30 },
      { m: 5, angle: 30 },
      { m: 2, angle: 60 },
      { m: 4, angle: 60 },
    ]);
    const rad = (item.angle * Math.PI) / 180;
    const sinDeg = fmt(Math.sin(rad), 3);
    const P = Number((item.m * g).toFixed(2));
    const px = Number((P * Math.sin(rad)).toFixed(2));
    const py = Number((P * Math.cos(rad)).toFixed(2));
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el peso del cuerpo: \(P = m\cdot g = ${item.m}\cdot 9.8\).`,
        String.raw`\(P = ${item.m}\cdot 9.8 = ?\)`,
        'value_with_unit',
        [fmt(P)],
        String.raw`El peso es masa por gravedad. En este nivel usamos \(g = 9.8\) m/s².`,
        String.raw`\(P=${item.m}\cdot 9.8=${fmt(P)}\) N.`,
        'calculo_peso',
        { unit: 'N', unitOptions: ['N', 'kg'] }
      ),
      makeStep(
        2,
        String.raw`Descompón el peso: la componente paralela al plano es \(P_x = P\cdot\sin ${item.angle}°\).`,
        String.raw`\(P_x = ${fmt(P)}\cdot ${sinDeg} = ?\)`,
        'value_with_unit',
        [fmt(px)],
        String.raw`En el plano inclinado, la componente que tira del cuerpo hacia abajo es \(P_x = P\cdot\sin\alpha\).`,
        String.raw`\(P_x=${fmt(P)}\cdot\sin ${item.angle}°=${fmt(P)}\cdot ${sinDeg}=${fmt(px)}\) N.`,
        'descomposicion_peso',
        { unit: 'N', unitOptions: ['N', 'kg'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Plano inclinado: descomposición del peso',
      statementLatex:
        String.raw`Un cuerpo de ${item.m} kg está sobre un plano inclinado ${item.angle}° sin rozamiento (\(g = 9.8\) m/s²). Calcula su peso y la componente del peso paralela al plano \(P_x\).`,
      visualSpec: {
        type: 'free_body_diagram',
        config: { type: 'inclined_plane', massKg: item.m, angleDeg: item.angle, mu: 0, g, weightN: P, pxN: px, pyN: py },
      },
      steps,
    };
  }

  const g = 9.8;
  const mu = 0.2;
  const item = pick([
    { m: 2, angle: 30 },
    { m: 3, angle: 30 },
    { m: 4, angle: 30 },
    { m: 5, angle: 30 },
    { m: 2, angle: 60 },
    { m: 4, angle: 60 },
  ]);
  const rad = (item.angle * Math.PI) / 180;
  const sinDeg = fmt(Math.sin(rad), 3);
  const cosDeg = fmt(Math.cos(rad), 3);
  const weight = Number((item.m * g).toFixed(2));
  const px = Number((weight * Math.sin(rad)).toFixed(2));
  const py = Number((weight * Math.cos(rad)).toFixed(2));
  const friction = Number((mu * py).toFixed(2));
  const acceleration = Number(((px - friction) / item.m).toFixed(2));
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Calcula el peso del bloque: \(P = m\cdot g = ${item.m}\cdot 9.8\).`,
      String.raw`\(P = ${item.m}\cdot 9.8 = ?\)`,
      'value_with_unit',
      [fmt(weight)],
      String.raw`El peso es la fuerza total debida a la gravedad: \(P = m\cdot g\).`,
      String.raw`\(P=${item.m}\cdot 9.8=${fmt(weight)}\) N.`,
      'calculo_peso',
      { unit: 'N', unitOptions: ['N', 'kg'] }
    ),
    makeStep(
      2,
      String.raw`Componente paralela al plano: \(P_x = P\cdot\sin ${item.angle}° = ${fmt(weight)}\cdot ${sinDeg}\).`,
      String.raw`\(P_x = ${fmt(weight)}\cdot ${sinDeg} = ?\)`,
      'value_with_unit',
      [fmt(px)],
      String.raw`La componente que arrastra al bloque cuesta abajo es \(P_x = P\cdot\sin\alpha\).`,
      String.raw`\(P_x=${fmt(weight)}\cdot ${sinDeg}=${fmt(px)}\) N.`,
      'descomposicion_peso',
      { unit: 'N', unitOptions: ['N', 'kg'] }
    ),
    makeStep(
      3,
      String.raw`Componente perpendicular: \(P_y = P\cdot\cos ${item.angle}° = ${fmt(weight)}\cdot ${cosDeg}\). Redondea a 2 decimales.`,
      String.raw`\(P_y = ${fmt(weight)}\cdot ${cosDeg} = ?\)`,
      'value_with_unit',
      [fmt(py)],
      String.raw`La componente perpendicular coincide con la normal: \(N = P_y = P\cdot\cos\alpha\).`,
      String.raw`\(P_y=${fmt(weight)}\cdot ${cosDeg}=${fmt(py)}\) N. Como no hay otras fuerzas verticales al plano, \(N=P_y=${fmt(py)}\) N.`,
      'descomposicion_peso',
      { unit: 'N', unitOptions: ['N', 'kg'] }
    ),
    makeStep(
      4,
      String.raw`Aplica la 2ª ley: \(a = \frac{P_x - \mu\cdot N}{m}\). Con \(\mu = ${mu}\): \(a = \frac{${fmt(px)} - ${mu}\cdot ${fmt(py)}}{${item.m}}\). Redondea a 2 decimales.`,
      String.raw`\(a = \frac{${fmt(px)} - ${fmt(friction)}}{${item.m}} = ?\)`,
      'value_with_unit',
      [fmt(acceleration)],
      String.raw`Resta la fuerza de rozamiento (\(F_r = \mu N\)) a \(P_x\) y divide entre la masa.`,
      String.raw`\(F_r=${mu}\cdot ${fmt(py)}=${fmt(friction)}\) N. Entonces \(a=\frac{${fmt(px)}-${fmt(friction)}}{${item.m}}=\frac{${fmt(px - friction)}}{${item.m}}=${fmt(acceleration)}\) m/s².`,
      'aceleracion_plano',
      { unit: 'm/s²', unitOptions: ['m/s²', 'm/s', 'N'] }
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Plano inclinado con rozamiento (tipo examen)',
    statementLatex:
      String.raw`Un bloque de ${item.m} kg desciende por un plano inclinado ${item.angle}° con coeficiente de rozamiento \(\mu = ${mu}\) (\(g = 9.8\) m/s²). Calcula \(P\), \(P_x\), \(P_y\) y la aceleración del bloque (redondea a 2 decimales).`,
    visualSpec: {
      type: 'free_body_diagram',
      config: {
        type: 'inclined_plane',
        massKg: item.m,
        angleDeg: item.angle,
        mu,
        g,
        weightN: weight,
        pxN: px,
        pyN: py,
        frictionN: friction,
        acceleration,
      },
    },
    steps,
  };
}

function generateEnergia(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-energia';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const v = pick([2, 3, 4, 5]);
    const m = pick([1, 2, 3, 4].filter((mi) => (mi * v * v) % 2 === 0));
    const v2 = v * v;
    const Ec = 0.5 * m * v2;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el cuadrado de la velocidad.',
        String.raw`\(v^2 = ${v}^2 = ?\)`,
        'number',
        [String(v2)],
        'La energía cinética depende de la velocidad al cuadrado.',
        String.raw`\(v^2=${v}\cdot ${v}=${v2}\).`,
        'cuadrado_velocidad'
      ),
      makeStep(
        2,
        String.raw`Aplica \(E_c = \frac{1}{2}mv^2 = \frac{1}{2}\cdot ${m}\cdot ${v2}\).`,
        String.raw`\(E_c = \frac{1}{2}\cdot ${m}\cdot ${v2} = ?\)`,
        'value_with_unit',
        [fmt(Ec)],
        'Multiplica la mitad de la masa por la velocidad al cuadrado y añade la unidad de energía.',
        String.raw`\(E_c=\frac{1}{2}\cdot ${m}\cdot ${v2}=${fmt(Ec)}\) J.`,
        'energia_cinetica',
        { unit: 'J', unitOptions: ['J', 'kJ', 'N'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Energía cinética',
      statementLatex: `Calcula la energía cinética de un cuerpo de ${m} kg que se mueve a ${v} m/s.`,
      visualSpec: {
        type: 'energy_bars',
        config: { type: 'kinetic', massKg: m, v, energyJ: Ec },
      },
      steps,
    };
  }

  if (level === 2) {
    const g = 10;
    const m = pick([1, 2, 3, 4, 5]);
    const h = pick([2, 3, 4, 5, 6]);
    const mg = m * g;
    const Ep = mg * h;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el peso: \(m\cdot g = ${m}\cdot 10\).`,
        String.raw`\(m\cdot g = ${m}\cdot 10 = ?\)`,
        'value_with_unit',
        [String(mg)],
        String.raw`La energía potencial es peso por altura: \(E_p = m\cdot g\cdot h\).`,
        String.raw`\(m\cdot g=${m}\cdot 10=${mg}\) N.`,
        'calculo_peso',
        { unit: 'N', unitOptions: ['N', 'J'] }
      ),
      makeStep(
        2,
        String.raw`Multiplica por la altura: \(E_p = ${mg}\cdot ${h}\).`,
        String.raw`\(E_p = ${mg}\cdot ${h} = ?\)`,
        'value_with_unit',
        [String(Ep)],
        'Multiplica el peso por la altura y añade la unidad de energía.',
        String.raw`\(E_p=${mg}\cdot ${h}=${Ep}\) J.`,
        'energia_potencial',
        { unit: 'J', unitOptions: ['J', 'kJ', 'N'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Energía potencial gravitatoria',
      statementLatex: String.raw`Calcula la energía potencial de un cuerpo de ${m} kg situado a ${h} m de altura (\(g = 10\) m/s²).`,
      visualSpec: {
        type: 'energy_bars',
        config: { type: 'potential', massKg: m, h, g, energyJ: Ep },
      },
      steps,
    };
  }

  if (level === 3) {
    const F = pick([10, 20, 30, 40]);
    const d = pick([2, 3, 4, 5]);
    const angleDeg = 60;
    const Fd = F * d;
    const W = Fd * 0.5;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el coseno del ángulo entre la fuerza y el desplazamiento.',
        String.raw`\(\cos 60° = ?\)`,
        'number',
        ['0.5'],
        'El trabajo depende de la componente de la fuerza en la dirección del movimiento.',
        String.raw`\(\cos 60°=0.5\).`,
        'coseno_angulo'
      ),
      makeStep(
        2,
        'Multiplica la fuerza por el desplazamiento.',
        String.raw`\(F\cdot d = ${F}\cdot ${d} = ?\)`,
        'number',
        [String(Fd)],
        String.raw`El trabajo sin ángulo sería \(F\cdot d\); falta multiplicar por el coseno.`,
        String.raw`\(F\cdot d=${F}\cdot ${d}=${Fd}\) N·m.`,
        'fuerza_distancia'
      ),
      makeStep(
        3,
        String.raw`Aplica \(W = F\cdot d\cdot\cos\alpha = ${Fd}\cdot 0.5\).`,
        String.raw`\(W = ${Fd}\cdot 0.5 = ?\)`,
        'value_with_unit',
        [String(W)],
        'Multiplica el resultado anterior por el coseno del ángulo y añade la unidad de energía.',
        String.raw`\(W=${Fd}\cdot 0.5=${W}\) J.`,
        'trabajo',
        { unit: 'J', unitOptions: ['J', 'kJ', 'N'] }
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Trabajo de una fuerza con ángulo',
      statementLatex:
        `Una fuerza de ${F} N desplaza un cuerpo ${d} m formando un ángulo de ${angleDeg}° con el desplazamiento. Calcula el trabajo realizado.`,
      visualSpec: {
        type: 'energy_bars',
        config: { type: 'work', fN: F, dM: d, angleDeg, workJ: W },
      },
      steps,
    };
  }

  const g = 10;
  const item = pick([
    { h: 5, v: 10 },
    { h: 20, v: 20 },
    { h: 45, v: 30 },
  ]);
  const m = pick([1, 2, 3, 4]);
  const Ep = m * g * item.h;
  const v2 = 2 * g * item.h;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Calcula la energía potencial inicial en lo alto: \(E_p = m\cdot g\cdot h = ${m}\cdot 10\cdot ${item.h}\).`,
      String.raw`\(E_p = ${m}\cdot 10\cdot ${item.h} = ?\)`,
      'value_with_unit',
      [String(Ep)],
      'En lo alto toda la energía es potencial; en el suelo toda se ha convertido en cinética.',
      String.raw`\(E_p=${m}\cdot 10\cdot ${item.h}=${Ep}\) J.`,
      'energia_potencial',
      { unit: 'J', unitOptions: ['J', 'kJ'] }
    ),
    makeStep(
      2,
      String.raw`Conserva la energía: \(\frac{1}{2}mv^2 = E_p\). Despeja \(v^2 = \frac{2E_p}{m} = \frac{2\cdot ${Ep}}{${m}}\).`,
      String.raw`\(v^2 = \frac{${2 * Ep}}{${m}} = ?\)`,
      'number',
      [String(v2)],
      String.raw`Sin rozamiento, la energía mecánica se conserva: \(E_p\) arriba = \(E_c\) abajo.`,
      String.raw`\(v^2=\frac{2\cdot ${Ep}}{${m}}=${v2}\).`,
      'conservacion_energia'
    ),
    makeStep(
      3,
      String.raw`Calcula la velocidad final: \(v = \sqrt{${v2}}\).`,
      String.raw`\(v = \sqrt{${v2}} = ?\)`,
      'value_with_unit',
      [String(item.v)],
      'Extrae la raíz cuadrada y añade la unidad de velocidad.',
      String.raw`\(v=\sqrt{${v2}}=${item.v}\) m/s.`,
      'velocidad_final',
      { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Conservación de la energía mecánica (tipo examen)',
    statementLatex:
      String.raw`Un cuerpo de ${m} kg cae desde una altura de ${item.h} m (\(g = 10\) m/s²). Despreciando el rozamiento, ¿con qué velocidad llega al suelo?`,
    visualSpec: {
      type: 'energy_bars',
      config: { type: 'conservation', massKg: m, h: item.h, g, v: item.v },
    },
    steps,
  };
}
