import { DifficultyLevel, ExerciseInstance } from '@/types/exercise';
import { makeStep } from '@/lib/generators/helpers';

const mat2EsoEcuaciones: ExerciseInstance = {
  id: 'bank-mat-2eso-ecuaciones-4-a',
  subjectId: 'MAT',
  courseId: '2ESO',
  blockId: 'b3-algebra',
  topicId: 'mat-2eso-ecuaciones',
  level: 4,
  source: 'bank',
  title: 'Problema de números (tipo examen)',
  statementLatex:
    'Halla el número que verifica que el triple del número menos 7 es igual a ese mismo número más 9.',
  visualSpec: {
    type: 'function_plot',
    config: { left: { m: 3, n: -7 }, right: { m: 1, n: 9 }, solutionX: 8 },
  },
  steps: [
    makeStep(
      1,
      String.raw`Llama \(x\) al número desconocido y plantea la ecuación.`,
      String.raw`\(3x - 7 = x + 9\)`,
      'expression',
      ['3x-7=x+9'],
      String.raw`El triple del número es \(3x\); restarle 7 da \(3x-7\); el número más 9 es \(x+9\).`,
      String.raw`La ecuación es \(3x-7=x+9\).`,
      'planteamiento_ecuacion'
    ),
    makeStep(
      2,
      String.raw`Agrupa las \(x\) en un miembro y los números en el otro.`,
      String.raw`\(3x - x = 9 + 7 \Rightarrow ?\)`,
      'expression',
      ['2x=16'],
      String.raw`Pasa \(x\) restando a la izquierda y −7 sumando a la derecha.`,
      String.raw`\(3x-x=9+7\), es decir \(2x=16\).`,
      'transposicion_terminos'
    ),
    makeStep(
      3,
      String.raw`Despeja \(x\) dividiendo entre 2.`,
      String.raw`\(x = 16 \div 2 = ?\)`,
      'number',
      ['8'],
      String.raw`Divide los dos miembros entre el coeficiente de \(x\).`,
      String.raw`\(x=8\). Comprobación: \(3\cdot 8-7=17=8+9\).`,
      'despejar_incognita'
    ),
  ],
};

const mat2EsoGeometria: ExerciseInstance = {
  id: 'bank-mat-2eso-geometria-4-a',
  subjectId: 'MAT',
  courseId: '2ESO',
  blockId: 'b4-geometria',
  topicId: 'mat-2eso-geometria',
  level: 4,
  source: 'bank',
  title: 'La cometa (tipo examen)',
  statementLatex:
    'Una cometa está sujeta por una cuerda de 13 m. La persona que la sujeta se encuentra a 5 m, medidos en horizontal, del punto del suelo situado justo bajo la cometa. ¿A qué altura vuela la cometa?',
  visualSpec: {
    type: 'geometry_triangle',
    config: { type: 'kite', hypotenuse: 13, base: 5, height: 12 },
  },
  steps: [
    makeStep(
      1,
      String.raw`Plantea el teorema de Pitágoras: la cuerda es la hipotenusa. Calcula \(13^2\).`,
      String.raw`\(13^2 = ?\)`,
      'number',
      ['169'],
      'La cuerda, la altura de la cometa y la distancia horizontal forman un triángulo rectángulo.',
      String.raw`\(13^2=169\), así que \(169 = h^2 + 5^2\).`,
      'planteamiento_pitagoras'
    ),
    makeStep(
      2,
      'Calcula el cuadrado de la distancia horizontal.',
      String.raw`\(5^2 = ?\)`,
      'number',
      ['25'],
      'La distancia horizontal de 5 m es uno de los catetos del triángulo.',
      String.raw`\(5^2=25\).`,
      'cuadrado_cateto'
    ),
    makeStep(
      3,
      String.raw`Despeja el cuadrado de la altura: \(h^2 = 169 - 25\).`,
      String.raw`\(h^2 = 169 - 25 = ?\)`,
      'number',
      ['144'],
      String.raw`Para despejar \(h^2\) resta el cuadrado del cateto al cuadrado de la hipotenusa.`,
      String.raw`\(h^2=169-25=144\).`,
      'despejar_cateto'
    ),
    makeStep(
      4,
      'Calcula la altura como raíz cuadrada.',
      String.raw`\(h = \sqrt{144} = ?\)`,
      'number',
      ['12'],
      'La altura es el cateto vertical: la raíz cuadrada de 144.',
      String.raw`\(h=\sqrt{144}=12\) m. La cometa vuela a 12 m de altura.`,
      'raiz_cuadrada'
    ),
  ],
};

const mat1BachDerivadas: ExerciseInstance = {
  id: 'bank-mat-1bach-derivadas-4-a',
  subjectId: 'MAT',
  courseId: '1BACH',
  blockId: 'b5-derivadas',
  topicId: 'mat-1bach-derivadas',
  level: 4,
  source: 'bank',
  title: 'Recta tangente a una cúbica (tipo examen)',
  statementLatex: String.raw`Halla la ecuación de la recta tangente a la curva \(f(x) = x^3\) en el punto de abscisa \(x_0 = 1\).`,
  visualSpec: {
    type: 'function_plot',
    config: { f: 'x^3', fp: '3x^2', x0: 1, fx0: 1, slope: 3, tangent: '3x-2' },
  },
  steps: [
    makeStep(
      1,
      'Calcula el valor de la función en el punto de tangencia.',
      String.raw`\(f(1) = 1^3 = ?\)`,
      'number',
      ['1'],
      String.raw`Sustituye \(x=1\) en \(f(x)=x^3\).`,
      String.raw`\(f(1)=1^3=1\). El punto de tangencia es \((1,1)\).`,
      'valor_funcion'
    ),
    makeStep(
      2,
      'Calcula la función derivada.',
      String.raw`\(f'(x) = ?\)`,
      'expression',
      ['3x^2'],
      'Aplica la regla de la potencia: baja el exponente y resta uno.',
      String.raw`\(f'(x)=3x^2\).`,
      'regla_potencia'
    ),
    makeStep(
      3,
      String.raw`Calcula la pendiente de la tangente: \(f'(1)\).`,
      String.raw`\(f'(1) = 3\cdot 1^2 = ?\)`,
      'number',
      ['3'],
      'La pendiente de la tangente es el valor de la derivada en el punto.',
      String.raw`\(f'(1)=3\cdot 1=3\).`,
      'pendiente_tangente'
    ),
    makeStep(
      4,
      String.raw`Escribe la ecuación de la recta tangente: \(y = f(1) + f'(1)(x-1)\).`,
      String.raw`\(y = 3(x-1) + 1 = ?\)`,
      'expression',
      ['3x-2'],
      'Sustituye el punto y la pendiente en la ecuación punto-pendiente.',
      String.raw`\(y=3(x-1)+1=3x-3+1=3x-2\).`,
      'ecuacion_tangente'
    ),
  ],
};

const mat1BachLimites: ExerciseInstance = {
  id: 'bank-mat-1bach-limites-4-a',
  subjectId: 'MAT',
  courseId: '1BACH',
  blockId: 'b4-limites',
  topicId: 'mat-1bach-limites',
  level: 4,
  source: 'bank',
  title: 'Límite por factorización de un trinomio (tipo examen)',
  statementLatex: String.raw`Calcula \(\lim_{x\to 2} \frac{x^2-5x+6}{x-2}\).`,
  visualSpec: {
    type: 'function_plot',
    config: { type: 'rational', holeX: 2, limitValue: -1 },
  },
  steps: [
    makeStep(
      1,
      'Factoriza el numerador buscando dos números que multiplicados den 6 y sumados den −5.',
      String.raw`\(x^2 - 5x + 6 = ?\)`,
      'expression',
      ['(x-2)(x-3)'],
      'Los números −2 y −3 cumplen: producto 6 y suma −5.',
      String.raw`\(x^2-5x+6=(x-2)(x-3)\).`,
      'factorizacion'
    ),
    makeStep(
      2,
      String.raw`Simplifica el factor común \((x-2)\).`,
      String.raw`\(\frac{(x-2)(x-3)}{x-2} = ?\)`,
      'expression',
      ['x-3'],
      String.raw`Cancela el factor \((x-2)\) que aparece en el numerador y en el denominador.`,
      String.raw`\(\frac{(x-2)(x-3)}{x-2}=x-3\).`,
      'simplificacion'
    ),
    makeStep(
      3,
      String.raw`Sustituye \(x=2\) en la expresión simplificada.`,
      String.raw`\(2 - 3 = ?\)`,
      'number',
      ['-1'],
      'Con la indeterminación eliminada, sustituye directamente.',
      String.raw`\(2-3=-1\). El límite vale −1.`,
      'sustitucion'
    ),
  ],
};

const fyq1BachCinematica: ExerciseInstance = {
  id: 'bank-fyq-1bach-cinematica-4-a',
  subjectId: 'FYQ',
  courseId: '1BACH',
  blockId: 'b3-cinematica',
  topicId: 'fyq-1bach-cinematica',
  level: 4,
  source: 'bank',
  title: 'Frenada de un coche (tipo examen)',
  statementLatex:
    'Un coche circula a 72 km/h. Frena con aceleración constante de −2 m/s² hasta detenerse. Calcula: (a) la velocidad inicial en m/s, (b) el tiempo de frenada y (c) la distancia recorrida hasta parar.',
  visualSpec: {
    type: 'kinematics_sim',
    config: { type: 'braking', v0: 20, a: 2, t: 10, x: 100 },
  },
  steps: [
    makeStep(
      1,
      'Convierte la velocidad inicial a m/s dividiendo entre 3.6.',
      String.raw`\(v_0 = 72\,\mathrm{km/h} \div 3.6 = ?\)`,
      'value_with_unit',
      ['20'],
      'Para pasar de km/h a m/s divide entre 3.6.',
      String.raw`\(v_0=\frac{72}{3.6}=20\) m/s.`,
      'cambio_unidades',
      { unit: 'm/s', unitOptions: ['m/s', 'km/h'] }
    ),
    makeStep(
      2,
      String.raw`Calcula el tiempo de frenada: \(t = \frac{v_0}{|a|} = \frac{20}{2}\).`,
      String.raw`\(t = \frac{20}{2} = ?\)`,
      'value_with_unit',
      ['10'],
      String.raw`Como se detiene, \(v=0\): \(0 = v_0 - 2t\) da \(t = v_0/2\).`,
      String.raw`\(t=\frac{20}{2}=10\) s tarda en detenerse.`,
      'tiempo_frenado',
      { unit: 's', unitOptions: ['s', 'min'] }
    ),
    makeStep(
      3,
      String.raw`Calcula la distancia: \(x = v_0 t - \frac{1}{2}at^2 = 20\cdot 10 - \frac{1}{2}\cdot 2\cdot 10^2\).`,
      String.raw`\(x = 200 - 100 = ?\)`,
      'value_with_unit',
      ['100'],
      'Usa la ecuación de la posición del MRUA con la aceleración negativa.',
      String.raw`\(x=20\cdot 10-\frac{1}{2}\cdot 2\cdot 100=200-100=100\) m de distancia de frenado.`,
      'distancia_frenado',
      { unit: 'm', unitOptions: ['m', 'km'] }
    ),
  ],
};

const fyq1BachEstequiometria: ExerciseInstance = {
  id: 'bank-fyq-1bach-estequiometria-4-a',
  subjectId: 'FYQ',
  courseId: '1BACH',
  blockId: 'b2-estequiometria',
  topicId: 'fyq-1bach-estequiometria',
  level: 4,
  source: 'bank',
  title: 'Combustión del carbón (tipo examen)',
  statementLatex:
    String.raw`Al quemar carbón se produce dióxido de carbono según: \(\mathrm{C} + \mathrm{O_2} \to \mathrm{CO_2}\). Calcula la masa de \(\mathrm{CO_2}\) que se obtiene a partir de 12 g de C. Masas molares: \(M(\mathrm{C})=12\) g/mol, \(M(\mathrm{CO_2})=44\) g/mol.`,
  visualSpec: {
    type: 'chemistry_reaction',
    config: { type: 'combustion', nCMol: 1, massCO2G: 44 },
  },
  steps: [
    makeStep(
      1,
      String.raw`Calcula los moles de carbono: \(n = \frac{m}{M} = \frac{12}{12}\).`,
      String.raw`\(n(\mathrm{C}) = \frac{12}{12} = ?\)`,
      'value_with_unit',
      ['1'],
      'Divide la masa entre la masa molar para obtener los moles.',
      String.raw`\(n=\frac{12}{12}=1\) mol de C.`,
      'calculo_moles',
      { unit: 'mol', unitOptions: ['mol', 'g'] }
    ),
    makeStep(
      2,
      String.raw`Según la ecuación ajustada, ¿cuántos moles de \(\mathrm{CO_2}\) produce 1 mol de C?`,
      String.raw`\(\mathrm{C}:\mathrm{CO_2}\)`,
      'choice',
      ['1 mol de CO₂'],
      'La ecuación ya está ajustada: la proporción carbono–dióxido de carbono es 1:1.',
      String.raw`Como la proporción es 1:1, 1 mol de C produce 1 mol de \(\mathrm{CO_2}\).`,
      'proporcion_estequiometrica',
      { choices: ['1 mol de CO₂', '2 mol de CO₂', '0.5 mol de CO₂'] }
    ),
    makeStep(
      3,
      String.raw`Calcula la masa de \(\mathrm{CO_2}\): \(m = n\cdot M = 1\cdot 44\).`,
      String.raw`\(m = 1\cdot 44 = ?\)`,
      'value_with_unit',
      ['44'],
      'Multiplica los moles por la masa molar y añade la unidad de masa.',
      String.raw`\(m=1\cdot 44=44\) g de \(\mathrm{CO_2}\).`,
      'calculo_masa',
      { unit: 'g', unitOptions: ['g', 'kg', 'mol'] }
    ),
  ],
};

export const EXAM_PROBLEMS: ExerciseInstance[] = [
  mat2EsoEcuaciones,
  mat2EsoGeometria,
  mat1BachDerivadas,
  mat1BachLimites,
  fyq1BachCinematica,
  fyq1BachEstequiometria,
];

export function getExamProblem(topicId: string, level: DifficultyLevel): ExerciseInstance | undefined {
  const matches = EXAM_PROBLEMS.filter((problem) => problem.topicId === topicId && problem.level === level);
  if (matches.length === 0) return undefined;
  return matches[Math.floor(Math.random() * matches.length)];
}
