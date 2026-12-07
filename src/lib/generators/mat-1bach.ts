import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { exerciseId, makeStep, pick, ri } from './helpers';

export function generateMat1Bach(topicId: string, level: DifficultyLevel): ExerciseInstance {
  switch (topicId) {
    case 'mat-1bach-algebra':
      return generateAlgebra(level);
    case 'mat-1bach-trigonometria':
      return generateTrigonometria(level);
    case 'mat-1bach-vectores':
      return generateVectores(level);
    case 'mat-1bach-limites':
      return generateLimites(level);
    case 'mat-1bach-derivadas':
      return generateDerivadas(level);
    default:
      throw new Error(`Tema de 1BACH MAT desconocido: ${topicId}`);
  }
}

function generateAlgebra(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-1bach-algebra';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const base = pick([2, 3]);
    const exp = ri(2, 6);
    const value = Math.pow(base, exp);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `Expresa ${value} como potencia de ${base}.`,
        String.raw`\(${value} = ${base}^?\)`,
        'expression',
        [`${base}^${exp}`],
        `Multiplica ${base} por sí mismo hasta obtener ${value}.`,
        `${Array(exp).fill(base).join('·')} = ${value}, así que ${value} = ${base}^${exp}.`,
        'potencia_equivalente'
      ),
      makeStep(
        2,
        `Aplica la definición de logaritmo: \(\log_{${base}} ${value}\) es el exponente al que hay que elevar ${base}.`,
        String.raw`\(\log_{${base}} ${value} = ?\)`,
        'number',
        [String(exp)],
        `¿A qué exponente hay que elevar ${base} para obtener ${value}? Ese exponente es el logaritmo.`,
        `Como ${base}^${exp} = ${value}, entonces \(\log_{${base}} ${value} = ${exp}\).`,
        'definicion_logaritmo'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b1-algebra',
      topicId,
      level,
      source: 'generator',
      title: 'Definición de logaritmo',
      statementLatex: `Calcula el logaritmo \(\log_{${base}} ${value}\) usando su definición como exponente.`,
      visualSpec: {
        type: 'function_plot',
        config: { type: 'exponential', base, exponent: exp, target: value },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el primer logaritmo: \(\log_2 32\).`,
        String.raw`\(\log_2 32 = ?\)`,
        'number',
        ['5'],
        String.raw`Piensa en la potencia: \(2^5 = 32\).`,
        String.raw`\(2^5=32\), por tanto \(\log_2 32 = 5\).`,
        'logaritmo_potencia'
      ),
      makeStep(
        2,
        String.raw`Calcula el segundo logaritmo: \(\log_2 4\).`,
        String.raw`\(\log_2 4 = ?\)`,
        'number',
        ['2'],
        String.raw`Piensa en la potencia: \(2^2 = 4\).`,
        String.raw`\(2^2=4\), por tanto \(\log_2 4 = 2\).`,
        'logaritmo_potencia'
      ),
      makeStep(
        3,
        String.raw`Aplica la propiedad del producto: \(\log(a\cdot b) = \log a + \log b\).`,
        String.raw`\(\log_2 (32\cdot 4) = ?\)`,
        'number',
        ['7'],
        'El logaritmo de un producto es la suma de los logaritmos de los factores.',
        String.raw`\(\log_2(32\cdot 4)=\log_2 32+\log_2 4=5+2=7\). Comprobación: \(32\cdot 4=128=2^7\).`,
        'propiedad_producto'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b1-algebra',
      topicId,
      level,
      source: 'generator',
      title: 'Propiedad del logaritmo de un producto',
      statementLatex: String.raw`Calcula \(\log_2 32\), \(\log_2 4\) y, usando la propiedad del producto, \(\log_2(32\cdot 4)\).`,
      visualSpec: {
        type: 'function_plot',
        config: { type: 'exponential', base: 2, factors: [32, 4], sum: 7 },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula la suma de los cuadrados de la parte real e imaginaria: \(3^2 + 4^2\).`,
        String.raw`\(3^2 + 4^2 = ?\)`,
        'number',
        ['25'],
        String.raw`El módulo de \(z=a+bi\) es \(|z|=\sqrt{a^2+b^2}\). Empieza calculando \(a^2+b^2\).`,
        String.raw`\(3^2+4^2=9+16=25\).`,
        'modulo_cuadrados'
      ),
      makeStep(
        2,
        'Calcula la raíz cuadrada del resultado.',
        String.raw`\(|z| = \sqrt{25} = ?\)`,
        'number',
        ['5'],
        'El módulo es la distancia del punto (3,4) al origen en el plano de Argand.',
        String.raw`\(|z|=\sqrt{25}=5\). El número complejo \(3+4i\) está a distancia 5 del origen.`,
        'modulo_complejo'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b1-algebra',
      topicId,
      level,
      source: 'generator',
      title: 'Módulo de un número complejo',
      statementLatex: String.raw`Calcula el módulo del número complejo \(z = 3 + 4i\) y localízalo en el plano.`,
      visualSpec: {
        type: 'vector_plane',
        config: { type: 'complex', z: { re: 3, im: 4 }, modulus: 5 },
      },
      steps,
    };
  }

  const base = pick([2, 3]);
  const exp = ri(2, 6);
  const value = Math.pow(base, exp);
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      `Expresa ${value} como potencia de ${base} para igualar las bases.`,
      String.raw`\(${value} = ?\)`,
      'expression',
      [`${base}^${exp}`],
      `Busca el exponente que convierte ${base} en ${value}.`,
      `${Array(exp).fill(base).join('·')} = ${value}, así que ${value} = ${base}^${exp}.`,
      'potencia_equivalente'
    ),
    makeStep(
      2,
      'Iguala los exponentes de ambos miembros.',
      String.raw`\(x = ?\)`,
      'number',
      [String(exp)],
      'Si las bases son iguales, los exponentes deben ser iguales.',
      `\(${base}^x = ${base}^${exp} \Rightarrow x = ${exp}\).`,
      'igualar_exponentes'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b1-algebra',
    topicId,
    level,
    source: 'generator',
    title: 'Ecuación exponencial (tipo examen)',
    statementLatex: `Resuelve la ecuación exponencial \(${base}^x = ${value}\).`,
    visualSpec: {
      type: 'function_plot',
      config: { type: 'exponential', base, target: value, solution: exp },
    },
    steps,
  };
}

function generateTrigonometria(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-1bach-trigonometria';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Con la circunferencia goniométrica, calcula el seno de 30°.',
        String.raw`\(\sin 30° = ?\)`,
        'number',
        ['0.5'],
        'El seno es la coordenada vertical (y) del punto de la circunferencia correspondiente al ángulo.',
        String.raw`El punto de la circunferencia a 30° tiene coordenada vertical \(y=0.5\), así que \(\sin 30° = 0.5\).`,
        'razones_angulos_notables'
      ),
      makeStep(
        2,
        'Calcula el coseno de 60°.',
        String.raw`\(\cos 60° = ?\)`,
        'number',
        ['0.5'],
        'El coseno es la coordenada horizontal (x) del punto de la circunferencia.',
        String.raw`El punto de la circunferencia a 60° tiene coordenada horizontal \(x=0.5\), así que \(\cos 60° = 0.5\).`,
        'razones_angulos_notables'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b2-trigonometria',
      topicId,
      level,
      source: 'generator',
      title: 'Razones en la circunferencia goniométrica',
      statementLatex: String.raw`Usando la circunferencia goniométrica, calcula \(\sin 30°\) y \(\cos 60°\).`,
      visualSpec: {
        type: 'trig_circle',
        config: { angleDeg: 30, function: 'sine_cosine' },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el seno de \(\alpha\): cateto opuesto entre hipotenusa.`,
        String.raw`\(\sin\alpha = \frac{3}{5} = ?\)`,
        'number',
        ['3/5', '0.6'],
        'El seno es opuesto/hipotenusa: divide 3 entre 5.',
        String.raw`\(\sin\alpha=\frac{3}{5}=0.6\).`,
        'razon_seno'
      ),
      makeStep(
        2,
        String.raw`Calcula el coseno de \(\alpha\): cateto adyacente entre hipotenusa.`,
        String.raw`\(\cos\alpha = \frac{4}{5} = ?\)`,
        'number',
        ['4/5', '0.8'],
        'El coseno es adyacente/hipotenusa: divide 4 entre 5.',
        String.raw`\(\cos\alpha=\frac{4}{5}=0.8\).`,
        'razon_coseno'
      ),
      makeStep(
        3,
        String.raw`Calcula la tangente de \(\alpha\): cateto opuesto entre cateto adyacente.`,
        String.raw`\(\tan\alpha = \frac{3}{4} = ?\)`,
        'number',
        ['3/4', '0.75'],
        'La tangente es opuesto/adyacente, o también seno entre coseno.',
        String.raw`\(\tan\alpha=\frac{3}{4}=0.75\). Comprobación: \(\frac{\sin\alpha}{\cos\alpha}=\frac{0.6}{0.8}=0.75\).`,
        'razon_tangente'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b2-trigonometria',
      topicId,
      level,
      source: 'generator',
      title: 'Razones trigonométricas en un triángulo rectángulo',
      statementLatex:
        String.raw`En un triángulo rectángulo, el cateto opuesto a \(\alpha\) mide 3, el adyacente 4 y la hipotenusa 5. Calcula \(\sin\alpha\), \(\cos\alpha\) y \(\tan\alpha\).`,
      visualSpec: {
        type: 'geometry_triangle',
        config: { opposite: 3, adjacent: 4, hypotenuse: 5, angle: 'alpha' },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el cuadrado del seno: \(\sin^2 x = (0.6)^2\).`,
        String.raw`\(\sin^2 x = ?\)`,
        'number',
        ['0.36'],
        'Eleva al cuadrado el valor del seno dado en el enunciado.',
        String.raw`\(\sin^2 x = 0.6\cdot 0.6 = 0.36\).`,
        'cuadrado_seno'
      ),
      makeStep(
        2,
        String.raw`Aplica la identidad fundamental \(\sin^2 x + \cos^2 x = 1\) para hallar \(\cos^2 x\).`,
        String.raw`\(\cos^2 x = 1 - 0.36 = ?\)`,
        'number',
        ['0.64'],
        String.raw`Despeja \(\cos^2 x\) restando \(\sin^2 x\) a 1.`,
        String.raw`\(\cos^2 x = 1 - \sin^2 x = 1 - 0.36 = 0.64\).`,
        'identidad_fundamental'
      ),
      makeStep(
        3,
        String.raw`Calcula \(\cos x\) como la raíz cuadrada positiva (el ángulo es agudo).`,
        String.raw`\(\cos x = \sqrt{0.64} = ?\)`,
        'number',
        ['0.8'],
        String.raw`Como \(x\) es agudo, el coseno es positivo: toma la raíz positiva.`,
        String.raw`\(\cos x = \sqrt{0.64} = 0.8\).`,
        'raiz_cos'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b2-trigonometria',
      topicId,
      level,
      source: 'generator',
      title: 'Identidad fundamental de la trigonometría',
      statementLatex: String.raw`Si \(\sin x = 0.6\) y \(x\) es un ángulo agudo, calcula \(\cos x\) usando \(\sin^2 x + \cos^2 x = 1\).`,
      visualSpec: {
        type: 'trig_circle',
        config: { sin: 0.6, cos: 0.8 },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      'Calcula el coseno del ángulo de 60°.',
      String.raw`\(\cos 60° = ?\)`,
      'number',
      ['0.5'],
      'El coseno de 60° es un valor notable: vale 1/2.',
      String.raw`\(\cos 60° = 0.5\).`,
      'razones_angulos_notables'
    ),
    makeStep(
      2,
      String.raw`Aplica el teorema del coseno: \(a^2 = b^2 + c^2 - 2bc\cos A\).`,
      String.raw`\(a^2 = 5^2 + 5^2 - 2\cdot 5\cdot 5\cdot 0.5 = ?\)`,
      'number',
      ['25'],
      String.raw`Sustituye \(b=5\), \(c=5\) y \(\cos A = 0.5\) en la fórmula.`,
      String.raw`\(a^2=25+25-50\cdot 0.5=50-25=25\).`,
      'teorema_coseno'
    ),
    makeStep(
      3,
      'Calcula el tercer lado como raíz cuadrada.',
      String.raw`\(a = \sqrt{25} = ?\)`,
      'number',
      ['5'],
      'Extrae la raíz cuadrada del resultado anterior.',
      String.raw`\(a=\sqrt{25}=5\) m. Los tres lados miden 5 m: es un triángulo equilátero.`,
      'raiz_cuadrada'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b2-trigonometria',
    topicId,
    level,
    source: 'generator',
    title: 'Teorema del coseno (tipo examen)',
    statementLatex:
      'Dos lados de un triángulo miden 5 m cada uno y forman un ángulo de 60°. Calcula la longitud del tercer lado.',
    visualSpec: {
      type: 'geometry_triangle',
      config: { type: 'law_of_cosines', b: 5, c: 5, angleADeg: 60, a: 5 },
    },
    steps,
  };
}

function generateVectores(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-1bach-vectores';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const v = pick([
      { x: 3, y: 4 },
      { x: 4, y: 3 },
    ]);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula la suma de los cuadrados de las componentes del vector.',
        String.raw`\(${v.x}^2 + ${v.y}^2 = ?\)`,
        'number',
        ['25'],
        String.raw`El módulo es \(|v|=\sqrt{v_x^2+v_y^2}\). Empieza calculando lo que hay dentro de la raíz.`,
        `\(${v.x}^2+${v.y}^2=${v.x * v.x}+${v.y * v.y}=25\).`,
        'modulo_cuadrados'
      ),
      makeStep(
        2,
        'Calcula la raíz cuadrada del resultado.',
        String.raw`\(|v| = \sqrt{25} = ?\)`,
        'number',
        ['5'],
        'El módulo es la longitud del vector en el plano.',
        String.raw`\(|v|=\sqrt{25}=5\).`,
        'modulo_vector'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b3-vectores',
      topicId,
      level,
      source: 'generator',
      title: 'Módulo de un vector',
      statementLatex: `Calcula el módulo del vector \(\vec{v} = (${v.x}, ${v.y})\).`,
      visualSpec: {
        type: 'vector_plane',
        config: { type: 'vector', v, modulus: 5 },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Multiplica las primeras coordenadas de los dos vectores.',
        String.raw`\(1\cdot 3 = ?\)`,
        'number',
        ['3'],
        'El producto escalar suma los productos coordenada a coordenada.',
        String.raw`\(1\cdot 3 = 3\).`,
        'producto_componentes'
      ),
      makeStep(
        2,
        'Multiplica las segundas coordenadas (¡atención al signo negativo!).',
        String.raw`\(2\cdot (-1) = ?\)`,
        'number',
        ['-2'],
        'El producto de un número positivo por uno negativo es negativo.',
        String.raw`\(2\cdot (-1) = -2\).`,
        'producto_componentes'
      ),
      makeStep(
        3,
        'Suma los dos productos para obtener el producto escalar.',
        String.raw`\(\vec{u}\cdot\vec{v} = 3 + (-2) = ?\)`,
        'number',
        ['1'],
        'El producto escalar es la suma de los productos de las componentes.',
        String.raw`\(\vec{u}\cdot\vec{v}=3+(-2)=1\).`,
        'producto_escalar'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b3-vectores',
      topicId,
      level,
      source: 'generator',
      title: 'Producto escalar',
      statementLatex: String.raw`Calcula el producto escalar de \(\vec{u}=(1,2)\) y \(\vec{v}=(3,-1)\).`,
      visualSpec: {
        type: 'vector_plane',
        config: { type: 'dot_product', u: { x: 1, y: 2 }, v: { x: 3, y: -1 }, dot: 1 },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el producto escalar de los dos vectores.',
        String.raw`\(\vec{u}\cdot\vec{v} = 1\cdot 1 + 0\cdot 1 = ?\)`,
        'number',
        ['1'],
        'Multiplica coordenada a coordenada y suma.',
        String.raw`\(\vec{u}\cdot\vec{v}=1\cdot 1+0\cdot 1=1\).`,
        'producto_escalar'
      ),
      makeStep(
        2,
        String.raw`Calcula el módulo de \(\vec{u}=(1,0)\).`,
        String.raw`\(|\vec{u}| = ?\)`,
        'number',
        ['1'],
        'El módulo es la raíz de la suma de los cuadrados de las componentes.',
        String.raw`\(|\vec{u}|=\sqrt{1^2+0^2}=1\).`,
        'modulo_vector'
      ),
      makeStep(
        3,
        String.raw`Calcula el módulo de \(\vec{v}=(1,1)\) (puedes dejar la raíz indicada).`,
        String.raw`\(|\vec{v}| = ?\)`,
        'expression',
        ['√2', '1.414', '1.4142'],
        'El módulo es la raíz de la suma de los cuadrados de las componentes.',
        String.raw`\(|\vec{v}|=\sqrt{1^2+1^2}=\sqrt{2}\approx 1.4142\).`,
        'modulo_vector'
      ),
      makeStep(
        4,
        String.raw`Calcula el ángulo: \(\cos\theta = \frac{\vec{u}\cdot\vec{v}}{|\vec{u}||\vec{v}|}\). Expresa \(\theta\) en grados.`,
        String.raw`\(\cos\theta = \frac{1}{1\cdot\sqrt{2}} \Rightarrow \theta = ?°\)`,
        'number',
        ['45'],
        String.raw`El ángulo cuyo coseno es \(1/\sqrt{2}\) es un ángulo notable.`,
        String.raw`\(\cos\theta=\frac{1}{\sqrt{2}}=\frac{\sqrt{2}}{2}\), que corresponde a \(\theta=45°\).`,
        'angulo_vectores'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b3-vectores',
      topicId,
      level,
      source: 'generator',
      title: 'Ángulo entre dos vectores',
      statementLatex: String.raw`Calcula el ángulo que forman los vectores \(\vec{u}=(1,0)\) y \(\vec{v}=(1,1)\).`,
      visualSpec: {
        type: 'vector_plane',
        config: { type: 'angle', u: { x: 1, y: 0 }, v: { x: 1, y: 1 }, angleDeg: 45 },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Calcula la pendiente de la recta a partir del vector director: \(m = v_y/v_x\).`,
      String.raw`\(m = \frac{1}{2} = ?\)`,
      'number',
      ['0.5', '1/2'],
      'La pendiente es la segunda componente del vector director entre la primera.',
      String.raw`\(m=\frac{1}{2}=0.5\).`,
      'pendiente_vector'
    ),
    makeStep(
      2,
      String.raw`Calcula la ordenada en el origen con el punto P: \(n = y - mx = 2 - 0.5\cdot 1\).`,
      String.raw`\(n = 2 - 0.5\cdot 1 = ?\)`,
      'number',
      ['1.5', '3/2'],
      String.raw`Sustituye las coordenadas de P y la pendiente en \(y = mx + n\) y despeja \(n\).`,
      String.raw`\(n=2-0.5=1.5\).`,
      'ordenada_origen'
    ),
    makeStep(
      3,
      String.raw`Escribe la ecuación explícita de la recta \(y = mx + n\).`,
      String.raw`\(y = 0.5x + ?\)`,
      'expression',
      ['0.5x+1.5', '1/2x+3/2'],
      'Sustituye la pendiente y la ordenada en la ecuación explícita.',
      String.raw`\(y=0.5x+1.5\), es decir \(y=\frac{1}{2}x+\frac{3}{2}\).`,
      'ecuacion_explicita'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b3-vectores',
    topicId,
    level,
    source: 'generator',
    title: 'Ecuación explícita de la recta (tipo examen)',
    statementLatex:
      String.raw`Halla la ecuación explícita de la recta que pasa por el punto \(P(1,2)\) y tiene vector director \(\vec{v}=(2,1)\).`,
    visualSpec: {
      type: 'vector_plane',
      config: { type: 'line', point: { x: 1, y: 2 }, direction: { x: 2, y: 1 }, m: 0.5, n: 1.5 },
    },
    steps,
  };
}

function generateLimites(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-1bach-limites';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Factoriza el denominador usando suma por diferencia.',
        String.raw`\(x^2 - 4 = ?\)`,
        'expression',
        ['(x-2)(x+2)'],
        String.raw`\(x^2-4\) es una diferencia de cuadrados: \(a^2-b^2=(a-b)(a+b)\).`,
        String.raw`\(x^2-4=x^2-2^2=(x-2)(x+2)\).`,
        'factorizacion'
      ),
      makeStep(
        2,
        String.raw`Simplifica el factor común \((x-2)\) del numerador y del denominador.`,
        String.raw`\(\frac{x-2}{(x-2)(x+2)} = ?\)`,
        'expression',
        ['1/(x+2)'],
        String.raw`Puedes cancelar \((x-2)\) porque \(x\) tiende a 2 pero no es exactamente 2.`,
        String.raw`\(\frac{x-2}{(x-2)(x+2)}=\frac{1}{x+2}\).`,
        'simplificacion'
      ),
      makeStep(
        3,
        String.raw`Sustituye \(x=2\) en la expresión simplificada.`,
        String.raw`\(\frac{1}{2+2} = ?\)`,
        'number',
        ['1/4', '0.25'],
        String.raw`Una vez eliminada la indeterminación, sustituye el valor de \(x\).`,
        String.raw`\(\frac{1}{2+2}=\frac{1}{4}=0.25\). El límite vale \(0.25\).`,
        'sustitucion'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b4-limites',
      topicId,
      level,
      source: 'generator',
      title: 'Límite con indeterminación 0/0',
      statementLatex: String.raw`Calcula \(\lim_{x\to 2} \frac{x-2}{x^2-4}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { type: 'rational', holeX: 2, limitValue: 0.25 },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Factoriza el numerador.',
        String.raw`\(x^2 - 9 = ?\)`,
        'expression',
        ['(x-3)(x+3)'],
        'El numerador es una diferencia de cuadrados.',
        String.raw`\(x^2-9=(x-3)(x+3)\).`,
        'factorizacion'
      ),
      makeStep(
        2,
        String.raw`Simplifica el factor común \((x-3)\).`,
        String.raw`\(\frac{(x-3)(x+3)}{x-3} = ?\)`,
        'expression',
        ['x+3'],
        String.raw`Cancela el factor \((x-3)\) que aparece en numerador y denominador.`,
        String.raw`\(\frac{(x-3)(x+3)}{x-3}=x+3\).`,
        'simplificacion'
      ),
      makeStep(
        3,
        String.raw`Sustituye \(x=3\) en la expresión simplificada.`,
        String.raw`\(3 + 3 = ?\)`,
        'number',
        ['6'],
        'Con la indeterminación resuelta, sustituye directamente.',
        String.raw`\(3+3=6\). El límite vale 6.`,
        'sustitucion'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b4-limites',
      topicId,
      level,
      source: 'generator',
      title: 'Límite por factorización',
      statementLatex: String.raw`Calcula \(\lim_{x\to 3} \frac{x^2-9}{x-3}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { type: 'rational', holeX: 3, limitValue: 6 },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Divide cada término del numerador entre \(x^2\) (el mayor grado del denominador).`,
        String.raw`\(\frac{3x^2+2x+1}{x^2} = ?\)`,
        'expression',
        ['3+2/x+1/x^2'],
        String.raw`Divide término a término: \(3x^2/x^2\), \(2x/x^2\) y \(1/x^2\).`,
        String.raw`\(\frac{3x^2}{x^2}+\frac{2x}{x^2}+\frac{1}{x^2}=3+\frac{2}{x}+\frac{1}{x^2}\).`,
        'division_terminos'
      ),
      makeStep(
        2,
        String.raw`Calcula el límite de \(2/x\) cuando \(x\to\infty\).`,
        String.raw`\(\lim_{x\to\infty} \frac{2}{x} = ?\)`,
        'number',
        ['0'],
        'Al dividir un número fijo entre cantidades cada vez más grandes, el resultado tiende a 0.',
        String.raw`\(\lim_{x\to\infty}\frac{2}{x}=0\). Lo mismo ocurre con \(1/x^2\).`,
        'limite_infinito'
      ),
      makeStep(
        3,
        String.raw`Calcula el límite completo: \(3 + 0 + 0\).`,
        String.raw`\(\lim_{x\to\infty} \frac{3x^2+2x+1}{x^2} = ?\)`,
        'number',
        ['3'],
        'Cuando numerador y denominador tienen el mismo grado, el límite es el cociente de los coeficientes principales.',
        String.raw`El límite vale \(3+0+0=3\), el cociente de los coeficientes de \(x^2\).`,
        'coeficientes_grados'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b4-limites',
      topicId,
      level,
      source: 'generator',
      title: 'Límite en el infinito de una función racional',
      statementLatex: String.raw`Calcula \(\lim_{x\to\infty} \frac{3x^2+2x+1}{x^2}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { type: 'rational_limit', value: 3 },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Factoriza el numerador usando la diferencia de cubos: \(a^3-b^3=(a-b)(a^2+ab+b^2)\).`,
      String.raw`\(x^3 - 1 = ?\)`,
      'expression',
      ['(x-1)(x^2+x+1)'],
      String.raw`Con \(a=x\) y \(b=1\): \(x^3-1=(x-1)(x^2+x\cdot 1+1^2)\).`,
      String.raw`\(x^3-1=(x-1)(x^2+x+1)\).`,
      'factorizacion'
    ),
    makeStep(
      2,
      String.raw`Simplifica el factor común \((x-1)\).`,
      String.raw`\(\frac{(x-1)(x^2+x+1)}{x-1} = ?\)`,
      'expression',
      ['x^2+x+1'],
      String.raw`Cancela \((x-1)\) en numerador y denominador.`,
      String.raw`\(\frac{(x-1)(x^2+x+1)}{x-1}=x^2+x+1\).`,
      'simplificacion'
    ),
    makeStep(
      3,
      String.raw`Sustituye \(x=1\) en la expresión simplificada.`,
      String.raw`\(1^2 + 1 + 1 = ?\)`,
      'number',
      ['3'],
      String.raw`Sustituye \(x=1\) directamente.`,
      String.raw`\(1^2+1+1=3\). El límite vale 3.`,
      'sustitucion'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b4-limites',
    topicId,
    level,
    source: 'generator',
    title: 'Límite con diferencia de cubos (tipo examen)',
    statementLatex: String.raw`Calcula \(\lim_{x\to 1} \frac{x^3-1}{x-1}\).`,
    visualSpec: {
      type: 'function_plot',
      config: { type: 'rational', holeX: 1, limitValue: 3 },
    },
    steps,
  };
}

function generateDerivadas(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-1bach-derivadas';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Aplica la regla de la potencia: baja el exponente y resta uno.',
        String.raw`\(f(x) = x^2 \Rightarrow f'(x) = ?\)`,
        'expression',
        ['2x'],
        String.raw`La regla es \((x^n)' = n\cdot x^{n-1}\).`,
        String.raw`\(f'(x)=2\cdot x^{2-1}=2x\).`,
        'regla_potencia'
      ),
      makeStep(
        2,
        String.raw`Evalúa la derivada en \(x=3\): la pendiente de la curva en ese punto.`,
        String.raw`\(f'(3) = 2\cdot 3 = ?\)`,
        'number',
        ['6'],
        String.raw`Sustituye \(x=3\) en la función derivada.`,
        String.raw`\(f'(3)=2\cdot 3=6\). La recta tangente en \(x=3\) tiene pendiente 6.`,
        'evaluar_derivada'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b5-derivadas',
      topicId,
      level,
      source: 'generator',
      title: 'Derivada de una potencia',
      statementLatex: String.raw`Deriva \(f(x) = x^2\) y calcula la pendiente de la curva en \(x=3\).`,
      visualSpec: {
        type: 'function_plot',
        config: { f: 'x^2', fp: '2x', point: { x: 3, slope: 6 } },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Deriva el primer término: \(3x^2\).`,
        String.raw`\((3x^2)' = ?\)`,
        'expression',
        ['6x'],
        String.raw`Baja el exponente y multiplica por el coeficiente: \(2\cdot 3 = 6\).`,
        String.raw`\((3x^2)'=3\cdot 2x=6x\).`,
        'derivada_potencia'
      ),
      makeStep(
        2,
        String.raw`Deriva el segundo término: \(2x\).`,
        String.raw`\((2x)' = ?\)`,
        'expression',
        ['2'],
        String.raw`La derivada de \(ax\) es \(a\).`,
        String.raw`\((2x)'=2\).`,
        'derivada_lineal'
      ),
      makeStep(
        3,
        'Escribe la derivada completa (la derivada de la constante −5 es 0).',
        String.raw`\(f'(x) = ?\)`,
        'expression',
        ['6x+2'],
        'La derivada de una suma es la suma de las derivadas; las constantes derivan 0.',
        String.raw`\(f'(x)=6x+2+0=6x+2\).`,
        'derivada_suma'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b5-derivadas',
      topicId,
      level,
      source: 'generator',
      title: 'Derivada de un polinomio',
      statementLatex: String.raw`Calcula la derivada de \(f(x) = 3x^2 + 2x - 5\).`,
      visualSpec: {
        type: 'function_plot',
        config: { f: '3x^2+2x-5', fp: '6x+2' },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Identifica \(u = x+1\) y \(v = x-2\). Calcula \(u'\).`,
        String.raw`\(u' = ?\)`,
        'number',
        ['1'],
        String.raw`La derivada de \(x+1\) es 1 (la constante deriva 0).`,
        String.raw`\(u'=1\).`,
        'derivada_factores'
      ),
      makeStep(
        2,
        String.raw`Calcula \(v'\).`,
        String.raw`\(v' = ?\)`,
        'number',
        ['1'],
        String.raw`La derivada de \(x-2\) es 1.`,
        String.raw`\(v'=1\).`,
        'derivada_factores'
      ),
      makeStep(
        3,
        String.raw`Aplica la regla del producto: \(f' = u'v + uv'\).`,
        String.raw`\(f'(x) = 1\cdot(x-2) + (x+1)\cdot 1 = ?\)`,
        'expression',
        ['2x-1'],
        String.raw`La regla del producto es \((u\cdot v)' = u'v + uv'\). Desarrolla y agrupa términos semejantes.`,
        String.raw`\(f'(x)=(x-2)+(x+1)=2x-1\).`,
        'regla_producto'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '1BACH',
      blockId: 'b5-derivadas',
      topicId,
      level,
      source: 'generator',
      title: 'Regla del producto',
      statementLatex: String.raw`Deriva \(f(x) = (x+1)(x-2)\) usando la regla del producto.`,
      visualSpec: {
        type: 'function_plot',
        config: { f: '(x+1)(x-2)', fp: '2x-1' },
      },
      steps,
    };
  }

  const x0 = ri(2, 4);
  const fx0 = x0 * x0;
  const slope = 2 * x0;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      `Calcula el valor de la función en el punto de tangencia: \(f(${x0})\).`,
      String.raw`\(f(${x0}) = ${x0}^2 = ?\)`,
      'number',
      [String(fx0)],
      String.raw`Sustituye \(x\) por el punto de tangencia en \(f(x)=x^2\).`,
      `\(f(${x0})=${x0}^2=${fx0}\).`,
      'valor_funcion'
    ),
    makeStep(
      2,
      'Calcula la función derivada.',
      String.raw`\(f'(x) = ?\)`,
      'expression',
      ['2x'],
      String.raw`Aplica la regla de la potencia a \(x^2\).`,
      String.raw`\(f'(x)=2x\).`,
      'regla_potencia'
    ),
    makeStep(
      3,
      `Calcula la pendiente de la tangente: \(f'(${x0})\).`,
      String.raw`\(f'(${x0}) = 2\cdot ${x0} = ?\)`,
      'number',
      [String(slope)],
      'La pendiente de la recta tangente en un punto es la derivada en ese punto.',
      `\(f'(${x0})=2\cdot ${x0}=${slope}\).`,
      'pendiente_tangente'
    ),
    makeStep(
      4,
      String.raw`Escribe la ecuación de la recta tangente: \(y = f(x_0) + f'(x_0)(x-x_0)\).`,
      String.raw`\(y = ${slope}(x-${x0}) + ${fx0} = ?\)`,
      'expression',
      [`${slope}x-${fx0}`],
      'La recta tangente pasa por el punto de tangencia con la pendiente de la derivada.',
      `\(y=${slope}(x-${x0})+${fx0}=${slope}x-${fx0}\).`,
      'ecuacion_tangente'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b5-derivadas',
    topicId,
    level,
    source: 'generator',
    title: 'Recta tangente a una curva (tipo examen)',
    statementLatex: `Halla la ecuación de la recta tangente a la curva \(f(x)=x^2\) en el punto de abscisa \(x_0=${x0}\).`,
    visualSpec: {
      type: 'function_plot',
      config: { a: 1, b: 0, c: 0, x0, fx0, slope, tangent: `${slope}x-${fx0}` },
    },
    steps,
  };
}
