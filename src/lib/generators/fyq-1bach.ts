import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { exerciseId, makeStep } from './helpers';

export function generateFyq1Bach(topicId: string, level: DifficultyLevel): ExerciseInstance {
  switch (topicId) {
    case 'fyq-1bach-formulacion':
      return generateFormulacion(level);
    case 'fyq-1bach-estequiometria':
      return generateEstequiometria(level);
    case 'fyq-1bach-cinematica':
      return generateCinematica(level);
    case 'fyq-1bach-dinamica':
      return generateDinamica(level);
    case 'fyq-1bach-energia':
      return generateEnergia(level);
    default:
      throw new Error(`Tema de 1BACH FYQ desconocido: ${topicId}`);
  }
}

function generateFormulacion(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-formulacion';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué valencia usa el sodio (Na), del grupo 1, en sus compuestos?',
        String.raw`\(\mathrm{Na} = \text{grupo } 1\)`,
        'choice',
        ['1'],
        'Los elementos del grupo 1 pierden 1 electrón y actúan con valencia 1.',
        'El sodio está en el grupo 1, así que su valencia es 1.',
        'valencia_elemento',
        { choices: ['1', '2', '3'] }
      ),
      makeStep(
        2,
        'Cruza las valencias (Na: 1, O: 2) y escribe la fórmula del óxido de sodio.',
        String.raw`\(\mathrm{Na}?\,\mathrm{O}?\)`,
        'expression',
        ['Na2O', 'Na₂O'],
        'Cada valencia se convierte en el subíndice del otro elemento y se simplifica si se puede.',
        String.raw`La valencia 1 del Na pasa como subíndice del O y la valencia 2 del O pasa como subíndice del Na: \(\mathrm{Na_2O}\).`,
        'cruce_valencias'
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b1-formulacion',
      topicId,
      level,
      source: 'generator',
      title: 'Fórmula de un óxido por cruce de valencias',
      statementLatex:
        'El sodio forma un óxido con el oxígeno. Sabiendo que el Na tiene valencia 1 y el O valencia 2, escribe la fórmula del óxido de sodio.',
      visualSpec: {
        type: 'chemistry_structure',
        config: { formula: 'Na2O', name: 'óxido de sodio' },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula la aportación total de los 3 oxígenos (cada O actúa con −2).',
        String.raw`\(3\cdot(-2) = ?\)`,
        'number',
        ['-6'],
        String.raw`Suma el número de oxidación de cada átomo: \(3\times(-2)\).`,
        String.raw`\(3\cdot(-2)=-6\). Los tres oxígenos aportan −6.`,
        'aportacion_oxigeno'
      ),
      makeStep(
        2,
        'Los 2 átomos de Fe deben compensar ese −6. Calcula el estado de oxidación de cada Fe.',
        String.raw`\(2x + (-6) = 0 \Rightarrow x = ?\)`,
        'number',
        ['3'],
        'En un compuesto neutro la suma total de estados de oxidación es 0.',
        String.raw`\(2x-6=0 \Rightarrow 2x=6 \Rightarrow x=3\). El hierro actúa con +3 (por eso es óxido de hierro(III)).`,
        'compensar_cargas'
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b1-formulacion',
      topicId,
      level,
      source: 'generator',
      title: 'Estado de oxidación en un óxido',
      statementLatex: String.raw`En el compuesto \(\mathrm{Fe_2O_3}\), calcula el estado de oxidación del hierro sabiendo que el O actúa con −2.`,
      visualSpec: {
        type: 'chemistry_structure',
        config: {
          formula: 'Fe2O3',
          elements: [
            { symbol: 'Fe', oxidation: 3, count: 2 },
            { symbol: 'O', oxidation: -2, count: 3 },
          ],
        },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué valencia usa el aluminio (Al), del grupo 13?',
        String.raw`\(\mathrm{Al} = \text{grupo } 13\)`,
        'number',
        ['3'],
        'Los elementos del grupo 13 pierden 3 electrones: valencia 3.',
        'El aluminio actúa con valencia 3.',
        'valencia_elemento'
      ),
      makeStep(
        2,
        '¿Qué valencia usa el oxígeno en los óxidos?',
        String.raw`\(\mathrm{O} = \text{grupo } 16\)`,
        'number',
        ['2'],
        'El oxígeno gana 2 electrones: actúa con valencia 2.',
        'El oxígeno actúa con valencia 2 en los óxidos.',
        'valencia_elemento'
      ),
      makeStep(
        3,
        'Cruza las valencias y escribe la fórmula del óxido de aluminio.',
        String.raw`\(\mathrm{Al}?\,\mathrm{O}?\)`,
        'expression',
        ['Al2O3', 'Al₂O₃'],
        'La valencia del Al (3) pasa como subíndice del O y la del O (2) como subíndice del Al.',
        String.raw`Cruzando valencias: \(\mathrm{Al_2O_3}\).`,
        'cruce_valencias'
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b1-formulacion',
      topicId,
      level,
      source: 'generator',
      title: 'Formulación de un óxido metálico',
      statementLatex: 'Escribe la fórmula del óxido de aluminio sabiendo que el Al tiene valencia 3 y el O valencia 2.',
      visualSpec: {
        type: 'chemistry_structure',
        config: { formula: 'Al2O3', name: 'óxido de aluminio' },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      'Calcula la aportación de los 2 hidrógenos (cada H actúa con +1).',
      String.raw`\(2\cdot(+1) = ?\)`,
      'number',
      ['2'],
      'Suma el número de oxidación de cada hidrógeno.',
      String.raw`\(2\cdot(+1)=+2\).`,
      'aportacion_hidrogeno'
    ),
    makeStep(
      2,
      'Calcula la aportación de los 4 oxígenos (cada O actúa con −2).',
      String.raw`\(4\cdot(-2) = ?\)`,
      'number',
      ['-8'],
      'Suma el número de oxidación de cada oxígeno.',
      String.raw`\(4\cdot(-2)=-8\).`,
      'aportacion_oxigeno'
    ),
    makeStep(
      3,
      String.raw`La molécula es neutra: \(+2 - 8 + x = 0\). Despeja el estado de oxidación del azufre \(x\).`,
      String.raw`\(2 - 8 + x = 0 \Rightarrow x = ?\)`,
      'number',
      ['6'],
      'La suma de todos los estados de oxidación de un compuesto neutro es 0.',
      String.raw`\(-6+x=0 \Rightarrow x=6\). El azufre actúa con +6 (ácido sulfúrico: ácido del azufre(VI)).`,
      'compensar_cargas'
    ),
  ];
  return {
    id,
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b1-formulacion',
    topicId,
    level,
    source: 'generator',
    title: 'Estado de oxidación en un oxoácido (tipo examen)',
    statementLatex: String.raw`En el \(\mathrm{H_2SO_4}\) (ácido sulfúrico), calcula el estado de oxidación del azufre. El H actúa con +1 y el O con −2.`,
    visualSpec: {
      type: 'chemistry_structure',
      config: {
        formula: 'H2SO4',
        elements: [
          { symbol: 'H', oxidation: 1, count: 2 },
          { symbol: 'S', oxidation: 6, count: 1 },
          { symbol: 'O', oxidation: -2, count: 4 },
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
        String.raw`Sustituye: \(n = 36 / 18\).`,
        String.raw`\(n = \frac{36\,\mathrm{g}}{18\,\mathrm{g/mol}} = ?\)`,
        'value_with_unit',
        ['2'],
        'Divide la masa entre la masa molar y añade la unidad mol.',
        String.raw`\(n=\frac{36}{18}=2\) mol de agua.`,
        'calculo_moles',
        { unit: 'mol', unitOptions: ['mol', 'g'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b2-estequiometria',
      topicId,
      level,
      source: 'generator',
      title: 'Moles a partir de la masa',
      statementLatex: String.raw`Calcula los moles que hay en 36 g de agua, sabiendo que su masa molar es \(M = 18\) g/mol.`,
      visualSpec: {
        type: 'chemistry_reaction',
        config: { type: 'moles', massG: 36, molarMass: 18, nMol: 2 },
      },
      steps,
    };
  }

  if (level === 2) {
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
        String.raw`Sustituye: \(m = 2\cdot 44\).`,
        String.raw`\(m = 2\,\mathrm{mol}\cdot 44\,\mathrm{g/mol} = ?\)`,
        'value_with_unit',
        ['88'],
        'Multiplica moles por masa molar y añade la unidad de masa.',
        String.raw`\(m=2\cdot 44=88\) g de \(\mathrm{CO_2}\).`,
        'calculo_masa',
        { unit: 'g', unitOptions: ['g', 'kg', 'mol'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b2-estequiometria',
      topicId,
      level,
      source: 'generator',
      title: 'Masa a partir de los moles',
      statementLatex: String.raw`Calcula la masa de 2 mol de \(\mathrm{CO_2}\), sabiendo que su masa molar es \(M = 44\) g/mol.`,
      visualSpec: {
        type: 'chemistry_reaction',
        config: { type: 'mass', nMol: 2, molarMass: 44, massG: 88 },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el producto \(P\cdot V\) con \(P = 2\) atm y \(V = 12.3\) L.`,
        String.raw`\(P\cdot V = 2\cdot 12.3 = ?\)`,
        'number',
        ['24.6'],
        String.raw`Multiplica la presión por el volumen, tal y como pide la ecuación \(PV=nRT\).`,
        String.raw`\(P\cdot V=2\cdot 12.3=24.6\) atm·L.`,
        'producto_pv'
      ),
      makeStep(
        2,
        String.raw`Calcula el producto \(R\cdot T\) con \(R = 0.082\) atm·L/(mol·K) y \(T = 300\) K.`,
        String.raw`\(R\cdot T = 0.082\cdot 300 = ?\)`,
        'number',
        ['24.6'],
        'Multiplica la constante de los gases por la temperatura absoluta.',
        String.raw`\(R\cdot T=0.082\cdot 300=24.6\) atm·L/mol.`,
        'producto_rt'
      ),
      makeStep(
        3,
        String.raw`Despeja \(n = \frac{PV}{RT}\) y calcula los moles.`,
        String.raw`\(n = \frac{24.6}{24.6} = ?\)`,
        'value_with_unit',
        ['1'],
        'Divide el resultado del paso 1 entre el del paso 2 y añade la unidad mol.',
        String.raw`\(n=\frac{24.6}{24.6}=1\) mol de gas.`,
        'despejar_n',
        { unit: 'mol', unitOptions: ['mol', 'g', 'L'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b2-estequiometria',
      topicId,
      level,
      source: 'generator',
      title: 'Ecuación de los gases ideales',
      statementLatex:
        String.raw`Calcula los moles de un gas ideal sabiendo que \(P = 2\) atm, \(V = 12.3\) L y \(T = 300\) K. Usa \(R = 0.082\) atm·L/(mol·K).`,
      visualSpec: {
        type: 'chemistry_reaction',
        config: { type: 'ideal_gas', pAtm: 2, vL: 12.3, tK: 300, r: 0.082, nMol: 1 },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Según la ecuación \(2\,\mathrm{H_2} + \mathrm{O_2} \to 2\,\mathrm{H_2O}\), calcula los moles de \(\mathrm{O_2}\) que necesitan 4 mol de \(\mathrm{H_2}\).`,
      String.raw`\(4\,\mathrm{mol\,H_2}\cdot\frac{1\,\mathrm{mol\,O_2}}{2\,\mathrm{mol\,H_2}} = ?\)`,
      'value_with_unit',
      ['2'],
      'Usa la proporción de la ecuación: por cada 2 mol de hidrógeno se necesita 1 mol de oxígeno.',
      String.raw`\(4\cdot\frac{1}{2}=2\) mol de \(\mathrm{O_2}\) serían necesarios.`,
      'proporcion_estequiometrica',
      { unit: 'mol', unitOptions: ['mol', 'g'] }
    ),
    makeStep(
      2,
      String.raw`Hay 3 mol de \(\mathrm{O_2}\) y solo se necesitan 2. ¿Cuál es el reactivo limitante?`,
      String.raw`\(\mathrm{H_2}\) o \(\mathrm{O_2}\)`,
      'choice',
      ['H₂'],
      'El reactivo limitante es el que se agota primero: el que se necesita en proporción mayor de la que hay.',
      String.raw`El hidrógeno se agota antes (necesitaría 2 mol de O₂ y le sobran), así que el reactivo limitante es el \(\mathrm{H_2}\).`,
      'reactivo_limitante',
      { choices: ['H₂', 'O₂', 'Ninguno'] }
    ),
    makeStep(
      3,
      String.raw`Calcula los moles de agua que se forman a partir de 4 mol de \(\mathrm{H_2}\).`,
      String.raw`\(4\,\mathrm{mol\,H_2}\cdot\frac{2\,\mathrm{mol\,H_2O}}{2\,\mathrm{mol\,H_2}} = ?\)`,
      'value_with_unit',
      ['4'],
      'La proporción hidrógeno:agua es 2:2, es decir 1:1.',
      String.raw`\(4\cdot\frac{2}{2}=4\) mol de \(\mathrm{H_2O}\).`,
      'moles_producto',
      { unit: 'mol', unitOptions: ['mol', 'g'] }
    ),
  ];
  return {
    id,
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b2-estequiometria',
    topicId,
    level,
    source: 'generator',
    title: 'Reactivo limitante (tipo examen)',
    statementLatex:
      String.raw`En la reacción \(2\,\mathrm{H_2} + \mathrm{O_2} \to 2\,\mathrm{H_2O}\) se hacen reaccionar 4 mol de \(\mathrm{H_2}\) con 3 mol de \(\mathrm{O_2}\). Determina el reactivo limitante y los moles de agua que se forman.`,
    visualSpec: {
      type: 'chemistry_reaction',
      config: { type: 'limiting', nH2Mol: 4, nO2Mol: 3, limiting: 'H2', waterMol: 4 },
    },
    steps,
  };
}

function generateCinematica(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-cinematica';
  const id = exerciseId(topicId, level);

  if (level === 1) {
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
        String.raw`Aplica la fórmula del MRU: \(x = v\cdot t = 20\cdot 5\).`,
        String.raw`\(x = 20\,\mathrm{m/s}\cdot 5\,\mathrm{s} = ?\)`,
        'value_with_unit',
        ['100'],
        'En el MRU la distancia es velocidad por tiempo.',
        String.raw`\(x=20\cdot 5=100\) m.`,
        'mru_distancia',
        { unit: 'm', unitOptions: ['m', 'km'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b3-cinematica',
      topicId,
      level,
      source: 'generator',
      title: 'MRU: distancia recorrida',
      statementLatex: 'Un coche circula a 20 m/s con velocidad constante. ¿Qué distancia recorre en 5 s?',
      visualSpec: {
        type: 'kinematics_sim',
        config: { type: 'mru', v: 20, t: 5, x: 100 },
      },
      steps,
    };
  }

  if (level === 2) {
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
        String.raw`Sustituye: parte del reposo (\(v_0 = 0\)), \(a = 3\) m/s² y \(t = 4\) s.`,
        String.raw`\(v = 0 + 3\cdot 4 = ?\)`,
        'value_with_unit',
        ['12'],
        'Multiplica la aceleración por el tiempo y añade la unidad m/s.',
        String.raw`\(v=0+3\cdot 4=12\) m/s.`,
        'mrua_velocidad',
        { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b3-cinematica',
      topicId,
      level,
      source: 'generator',
      title: 'MRUA: velocidad final',
      statementLatex: 'Un coche parte del reposo y acelera a 3 m/s². ¿Qué velocidad alcanza a los 4 s?',
      visualSpec: {
        type: 'kinematics_sim',
        config: { type: 'mrua', v0: 0, a: 3, t: 4, v: 12 },
      },
      steps,
    };
  }

  if (level === 3) {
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
        String.raw`Aplica \(v = g\cdot t = 10\cdot 3\).`,
        String.raw`\(v = 10\cdot 3 = ?\)`,
        'value_with_unit',
        ['30'],
        String.raw`Partiendo del reposo, la velocidad en caída libre es \(v = g\cdot t\).`,
        String.raw`\(v=10\cdot 3=30\) m/s.`,
        'caida_libre',
        { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b3-cinematica',
      topicId,
      level,
      source: 'generator',
      title: 'Caída libre',
      statementLatex: String.raw`Se deja caer una piedra desde lo alto de un edificio. ¿Qué velocidad lleva a los 3 s de caída? Usa \(g = 10\) m/s².`,
      visualSpec: {
        type: 'kinematics_sim',
        config: { type: 'free_fall', g: 10, t: 3, v: 30 },
      },
      steps,
    };
  }

  const v0 = 20;
  const angleDeg = 30;
  const g = 10;
  const v0x = v0 * Math.cos((angleDeg * Math.PI) / 180);
  const v0y = v0 * Math.sin((angleDeg * Math.PI) / 180);
  const timeFlight = (2 * v0y) / g;
  const range = v0x * timeFlight;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Descompón la velocidad inicial: calcula la componente horizontal \(v_{0x} = v_0\cdot\cos 30°\).`,
      String.raw`\(v_{0x} = 20\cdot 0.866 = ?\)`,
      'value_with_unit',
      ['17.32'],
      'La componente horizontal se calcula con el coseno del ángulo.',
      String.raw`\(v_{0x}=20\cdot\cos 30°=20\cdot 0.866=17.32\) m/s.`,
      'componente_horizontal',
      { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
    ),
    makeStep(
      2,
      String.raw`Calcula la componente vertical \(v_{0y} = v_0\cdot\sin 30°\).`,
      String.raw`\(v_{0y} = 20\cdot 0.5 = ?\)`,
      'value_with_unit',
      ['10'],
      'La componente vertical se calcula con el seno del ángulo.',
      String.raw`\(v_{0y}=20\cdot\sin 30°=20\cdot 0.5=10\) m/s.`,
      'componente_vertical',
      { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
    ),
    makeStep(
      3,
      String.raw`Calcula el tiempo total de vuelo: \(t = \frac{2v_{0y}}{g}\).`,
      String.raw`\(t = \frac{2\cdot 10}{10} = ?\)`,
      'value_with_unit',
      ['2'],
      String.raw`El tiempo total de vuelo es el doble del tiempo de subida: \(t = 2v_{0y}/g\).`,
      String.raw`\(t=\frac{2\cdot 10}{10}=2\) s.`,
      'tiempo_vuelo',
      { unit: 's', unitOptions: ['s', 'min'] }
    ),
    makeStep(
      4,
      String.raw`Calcula el alcance horizontal: \(x = v_{0x}\cdot t\).`,
      String.raw`\(x = 17.32\cdot 2 = ?\)`,
      'value_with_unit',
      ['34.64'],
      'El alcance es la componente horizontal multiplicada por el tiempo total de vuelo.',
      String.raw`\(x=17.32\cdot 2=34.64\) m.`,
      'alcance',
      { unit: 'm', unitOptions: ['m', 'km'] }
    ),
  ];
  return {
    id,
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b3-cinematica',
    topicId,
    level,
    source: 'generator',
    title: 'Tiro parabólico: descomposición de la velocidad (tipo examen)',
    statementLatex:
      String.raw`Se lanza un proyectil desde el suelo a 20 m/s con un ángulo de 30° sobre la horizontal (\(g = 10\) m/s²). Calcula \(v_{0x}\), \(v_{0y}\), el tiempo total de vuelo y el alcance.`,
    visualSpec: {
      type: 'kinematics_sim',
      config: { type: 'projectile', v0, angleDeg, g, v0x: 17.32, v0y: 10, timeFlight: 2, range: 34.64 },
    },
    steps,
  };
}

function generateDinamica(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'fyq-1bach-dinamica';
  const id = exerciseId(topicId, level);

  if (level === 1) {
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
        String.raw`Sustituye: \(P = 5\cdot 10\).`,
        String.raw`\(P = 5\,\mathrm{kg}\cdot 10\,\mathrm{m/s^2} = ?\)`,
        'value_with_unit',
        ['50'],
        'Multiplica la masa por la gravedad y añade la unidad de fuerza.',
        String.raw`\(P=5\cdot 10=50\) N.`,
        'calculo_peso',
        { unit: 'N', unitOptions: ['N', 'kg', 'J'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b4-dinamica',
      topicId,
      level,
      source: 'generator',
      title: 'Peso de un cuerpo',
      statementLatex: String.raw`Calcula el peso de un cuerpo de 5 kg (\(g = 10\) m/s²).`,
      visualSpec: {
        type: 'free_body_diagram',
        config: { type: 'weight', massKg: 5, g: 10, weightN: 50 },
      },
      steps,
    };
  }

  if (level === 2) {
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
        String.raw`Sustituye: \(F = 4\cdot 2\).`,
        String.raw`\(F = 4\,\mathrm{kg}\cdot 2\,\mathrm{m/s^2} = ?\)`,
        'value_with_unit',
        ['8'],
        'Multiplica la masa por la aceleración y añade la unidad N.',
        String.raw`\(F=4\cdot 2=8\) N.`,
        'calculo_fuerza',
        { unit: 'N', unitOptions: ['N', 'kg', 'J'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b4-dinamica',
      topicId,
      level,
      source: 'generator',
      title: 'Segunda ley de Newton',
      statementLatex: 'Una fuerza horizontal actúa sobre un cuerpo de 4 kg y le produce una aceleración de 2 m/s². Calcula la fuerza.',
      visualSpec: {
        type: 'free_body_diagram',
        config: { type: 'second_law', massKg: 4, a: 2, forceN: 8 },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el peso del cuerpo: \(P = m\cdot g = 2\cdot 9.8\).`,
        String.raw`\(P = 2\cdot 9.8 = ?\)`,
        'value_with_unit',
        ['19.6'],
        String.raw`El peso es masa por gravedad. En este nivel usamos \(g = 9.8\) m/s².`,
        String.raw`\(P=2\cdot 9.8=19.6\) N.`,
        'calculo_peso',
        { unit: 'N', unitOptions: ['N', 'kg'] }
      ),
      makeStep(
        2,
        String.raw`Descompón el peso: la componente paralela al plano es \(P_x = P\cdot\sin 30°\).`,
        String.raw`\(P_x = 19.6\cdot 0.5 = ?\)`,
        'value_with_unit',
        ['9.8'],
        String.raw`En el plano inclinado, la componente que tira del cuerpo hacia abajo es \(P_x = P\cdot\sin\alpha\).`,
        String.raw`\(P_x=19.6\cdot\sin 30°=19.6\cdot 0.5=9.8\) N.`,
        'descomposicion_peso',
        { unit: 'N', unitOptions: ['N', 'kg'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b4-dinamica',
      topicId,
      level,
      source: 'generator',
      title: 'Plano inclinado: descomposición del peso',
      statementLatex:
        String.raw`Un cuerpo de 2 kg está sobre un plano inclinado 30° sin rozamiento (\(g = 9.8\) m/s²). Calcula su peso y la componente del peso paralela al plano \(P_x\).`,
      visualSpec: {
        type: 'free_body_diagram',
        config: { type: 'inclined_plane', massKg: 2, angleDeg: 30, mu: 0, g: 9.8, weightN: 19.6, pxN: 9.8, pyN: 16.97 },
      },
      steps,
    };
  }

  const massKg = 4;
  const angleDeg = 30;
  const mu = 0.2;
  const g = 9.8;
  const weight = massKg * g;
  const px = weight * 0.5;
  const py = Number((weight * 0.866).toFixed(2));
  const friction = Number((mu * py).toFixed(2));
  const acceleration = Number(((px - friction) / massKg).toFixed(2));
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Calcula el peso del bloque: \(P = m\cdot g = 4\cdot 9.8\).`,
      String.raw`\(P = 4\cdot 9.8 = ?\)`,
      'value_with_unit',
      ['39.2'],
      String.raw`El peso es la fuerza total debida a la gravedad: \(P = m\cdot g\).`,
      String.raw`\(P=4\cdot 9.8=39.2\) N.`,
      'calculo_peso',
      { unit: 'N', unitOptions: ['N', 'kg'] }
    ),
    makeStep(
      2,
      String.raw`Componente paralela al plano: \(P_x = P\cdot\sin 30° = 39.2\cdot 0.5\).`,
      String.raw`\(P_x = 39.2\cdot 0.5 = ?\)`,
      'value_with_unit',
      ['19.6'],
      String.raw`La componente que arrastra al bloque cuesta abajo es \(P_x = P\cdot\sin\alpha\).`,
      String.raw`\(P_x=39.2\cdot 0.5=19.6\) N.`,
      'descomposicion_peso',
      { unit: 'N', unitOptions: ['N', 'kg'] }
    ),
    makeStep(
      3,
      String.raw`Componente perpendicular: \(P_y = P\cdot\cos 30° = 39.2\cdot 0.866\). Redondea a 2 decimales.`,
      String.raw`\(P_y = 39.2\cdot 0.866 = ?\)`,
      'value_with_unit',
      ['33.95'],
      String.raw`La componente perpendicular coincide con la normal: \(N = P_y = P\cdot\cos\alpha\).`,
      String.raw`\(P_y=39.2\cdot 0.866=33.95\) N. Como no hay otras fuerzas verticales al plano, \(N=P_y=33.95\) N.`,
      'descomposicion_peso',
      { unit: 'N', unitOptions: ['N', 'kg'] }
    ),
    makeStep(
      4,
      String.raw`Aplica la 2ª ley: \(a = \frac{P_x - \mu\cdot N}{m}\). Con \(\mu = 0.2\): \(a = \frac{19.6 - 0.2\cdot 33.95}{4}\). Redondea a 2 decimales.`,
      String.raw`\(a = \frac{19.6 - 6.79}{4} = ?\)`,
      'value_with_unit',
      ['3.20'],
      String.raw`Resta la fuerza de rozamiento (\(F_r = \mu N\)) a \(P_x\) y divide entre la masa.`,
      String.raw`\(F_r=0.2\cdot 33.95=6.79\) N. Entonces \(a=\frac{19.6-6.79}{4}=\frac{12.81}{4}=3.20\) m/s².`,
      'aceleracion_plano',
      { unit: 'm/s²', unitOptions: ['m/s²', 'm/s', 'N'] }
    ),
  ];
  return {
    id,
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b4-dinamica',
    topicId,
    level,
    source: 'generator',
    title: 'Plano inclinado con rozamiento (tipo examen)',
    statementLatex:
      String.raw`Un bloque de 4 kg desciende por un plano inclinado 30° con coeficiente de rozamiento \(\mu = 0.2\) (\(g = 9.8\) m/s²). Calcula \(P\), \(P_x\), \(P_y\) y la aceleración del bloque (redondea a 2 decimales).`,
    visualSpec: {
      type: 'free_body_diagram',
      config: {
        type: 'inclined_plane',
        massKg,
        angleDeg,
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
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el cuadrado de la velocidad.',
        String.raw`\(v^2 = 3^2 = ?\)`,
        'number',
        ['9'],
        'La energía cinética depende de la velocidad al cuadrado.',
        String.raw`\(v^2=3\cdot 3=9\).`,
        'cuadrado_velocidad'
      ),
      makeStep(
        2,
        String.raw`Aplica \(E_c = \frac{1}{2}mv^2 = \frac{1}{2}\cdot 2\cdot 9\).`,
        String.raw`\(E_c = \frac{1}{2}\cdot 2\cdot 9 = ?\)`,
        'value_with_unit',
        ['9'],
        'Multiplica la mitad de la masa por la velocidad al cuadrado y añade la unidad de energía.',
        String.raw`\(E_c=\frac{1}{2}\cdot 2\cdot 9=9\) J.`,
        'energia_cinetica',
        { unit: 'J', unitOptions: ['J', 'kJ', 'N'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b5-energia',
      topicId,
      level,
      source: 'generator',
      title: 'Energía cinética',
      statementLatex: 'Calcula la energía cinética de un cuerpo de 2 kg que se mueve a 3 m/s.',
      visualSpec: {
        type: 'energy_bars',
        config: { type: 'kinetic', massKg: 2, v: 3, energyJ: 9 },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el peso: \(m\cdot g = 3\cdot 10\).`,
        String.raw`\(m\cdot g = 3\cdot 10 = ?\)`,
        'value_with_unit',
        ['30'],
        String.raw`La energía potencial es peso por altura: \(E_p = m\cdot g\cdot h\).`,
        String.raw`\(m\cdot g=3\cdot 10=30\) N.`,
        'calculo_peso',
        { unit: 'N', unitOptions: ['N', 'J'] }
      ),
      makeStep(
        2,
        String.raw`Multiplica por la altura: \(E_p = 30\cdot 4\).`,
        String.raw`\(E_p = 30\cdot 4 = ?\)`,
        'value_with_unit',
        ['120'],
        'Multiplica el peso por la altura y añade la unidad de energía.',
        String.raw`\(E_p=30\cdot 4=120\) J.`,
        'energia_potencial',
        { unit: 'J', unitOptions: ['J', 'kJ', 'N'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b5-energia',
      topicId,
      level,
      source: 'generator',
      title: 'Energía potencial gravitatoria',
      statementLatex: String.raw`Calcula la energía potencial de un cuerpo de 3 kg situado a 4 m de altura (\(g = 10\) m/s²).`,
      visualSpec: {
        type: 'energy_bars',
        config: { type: 'potential', massKg: 3, h: 4, g: 10, energyJ: 120 },
      },
      steps,
    };
  }

  if (level === 3) {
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
        String.raw`\(F\cdot d = 20\cdot 3 = ?\)`,
        'number',
        ['60'],
        String.raw`El trabajo sin ángulo sería \(F\cdot d\); falta multiplicar por el coseno.`,
        String.raw`\(F\cdot d=20\cdot 3=60\) N·m.`,
        'fuerza_distancia'
      ),
      makeStep(
        3,
        String.raw`Aplica \(W = F\cdot d\cdot\cos\alpha = 60\cdot 0.5\).`,
        String.raw`\(W = 60\cdot 0.5 = ?\)`,
        'value_with_unit',
        ['30'],
        'Multiplica el resultado anterior por el coseno del ángulo y añade la unidad de energía.',
        String.raw`\(W=60\cdot 0.5=30\) J.`,
        'trabajo',
        { unit: 'J', unitOptions: ['J', 'kJ', 'N'] }
      ),
    ];
    return {
      id,
      subjectId: 'FYQ',
      courseId: '1BACH',
      blockId: 'b5-energia',
      topicId,
      level,
      source: 'generator',
      title: 'Trabajo de una fuerza con ángulo',
      statementLatex:
        'Una fuerza de 20 N desplaza un cuerpo 3 m formando un ángulo de 60° con el desplazamiento. Calcula el trabajo realizado.',
      visualSpec: {
        type: 'energy_bars',
        config: { type: 'work', fN: 20, dM: 3, angleDeg: 60, workJ: 30 },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Calcula la energía potencial inicial en lo alto: \(E_p = m\cdot g\cdot h = 2\cdot 10\cdot 5\).`,
      String.raw`\(E_p = 2\cdot 10\cdot 5 = ?\)`,
      'value_with_unit',
      ['100'],
      'En lo alto toda la energía es potencial; en el suelo toda se ha convertido en cinética.',
      String.raw`\(E_p=2\cdot 10\cdot 5=100\) J.`,
      'energia_potencial',
      { unit: 'J', unitOptions: ['J', 'kJ'] }
    ),
    makeStep(
      2,
      String.raw`Conserva la energía: \(\frac{1}{2}mv^2 = E_p\). Despeja \(v^2 = \frac{2E_p}{m} = \frac{2\cdot 100}{2}\).`,
      String.raw`\(v^2 = \frac{200}{2} = ?\)`,
      'number',
      ['100'],
      String.raw`Sin rozamiento, la energía mecánica se conserva: \(E_p\) arriba = \(E_c\) abajo.`,
      String.raw`\(v^2=\frac{2\cdot 100}{2}=100\).`,
      'conservacion_energia'
    ),
    makeStep(
      3,
      String.raw`Calcula la velocidad final: \(v = \sqrt{100}\).`,
      String.raw`\(v = \sqrt{100} = ?\)`,
      'value_with_unit',
      ['10'],
      'Extrae la raíz cuadrada y añade la unidad de velocidad.',
      String.raw`\(v=\sqrt{100}=10\) m/s.`,
      'velocidad_final',
      { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
    ),
  ];
  return {
    id,
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b5-energia',
    topicId,
    level,
    source: 'generator',
    title: 'Conservación de la energía mecánica (tipo examen)',
    statementLatex:
      String.raw`Un cuerpo de 2 kg cae desde una altura de 5 m (\(g = 10\) m/s²). Despreciando el rozamiento, ¿con qué velocidad llega al suelo?`,
    visualSpec: {
      type: 'energy_bars',
      config: { type: 'conservation', massKg: 2, h: 5, g: 10, v: 10 },
    },
    steps,
  };
}
