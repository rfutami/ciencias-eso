import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { baseExercise, exerciseId, fmt, makeStep, pick, ri } from './helpers';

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
      ...baseExercise(topicId, level, id),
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
    const base = pick([2, 3]);
    const e1 = ri(1, 5);
    const e2 = ri(1, 5);
    const v1 = Math.pow(base, e1);
    const v2 = Math.pow(base, e2);
    const sum = e1 + e2;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el primer logaritmo: \(\log_${base} ${v1}\).`,
        String.raw`\(\log_${base} ${v1} = ?\)`,
        'number',
        [String(e1)],
        String.raw`Piensa en la potencia: \(${base}^${e1} = ${v1}\).`,
        String.raw`\(${base}^${e1}=${v1}\), por tanto \(\log_${base} ${v1} = ${e1}\).`,
        'logaritmo_potencia'
      ),
      makeStep(
        2,
        String.raw`Calcula el segundo logaritmo: \(\log_${base} ${v2}\).`,
        String.raw`\(\log_${base} ${v2} = ?\)`,
        'number',
        [String(e2)],
        String.raw`Piensa en la potencia: \(${base}^${e2} = ${v2}\).`,
        String.raw`\(${base}^${e2}=${v2}\), por tanto \(\log_${base} ${v2} = ${e2}\).`,
        'logaritmo_potencia'
      ),
      makeStep(
        3,
        String.raw`Aplica la propiedad del producto: \(\log(a\cdot b) = \log a + \log b\).`,
        String.raw`\(\log_${base} (${v1}\cdot ${v2}) = ?\)`,
        'number',
        [String(sum)],
        'El logaritmo de un producto es la suma de los logaritmos de los factores.',
        String.raw`\(\log_${base}(${v1}\cdot ${v2})=\log_${base} ${v1}+\log_${base} ${v2}=${e1}+${e2}=${sum}\). Comprobación: \(${v1}\cdot ${v2}=${v1 * v2}=${base}^${sum}\).`,
        'propiedad_producto'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Propiedad del logaritmo de un producto',
      statementLatex: String.raw`Calcula \(\log_${base} ${v1}\), \(\log_${base} ${v2}\) y, usando la propiedad del producto, \(\log_${base}(${v1}\cdot ${v2})\).`,
      visualSpec: {
        type: 'function_plot',
        config: { type: 'exponential', base, factors: [v1, v2], sum },
      },
      steps,
    };
  }

  if (level === 3) {
    const z = pick([
      { a: 3, b: 4 },
      { a: 5, b: 12 },
      { a: 8, b: 15 },
      { a: 6, b: 8 },
      { a: 9, b: 12 },
    ]);
    const sumSquares = z.a * z.a + z.b * z.b;
    const mod = Math.sqrt(sumSquares);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `Calcula la suma de los cuadrados de la parte real e imaginaria: \(${z.a}^2 + ${z.b}^2\).`,
        String.raw`\(${z.a}^2 + ${z.b}^2 = ?\)`,
        'number',
        [String(sumSquares)],
        String.raw`El módulo de \(z=a+bi\) es \(|z|=\sqrt{a^2+b^2}\). Empieza calculando \(a^2+b^2\).`,
        String.raw`\(${z.a}^2+${z.b}^2=${z.a * z.a}+${z.b * z.b}=${sumSquares}\).`,
        'modulo_cuadrados'
      ),
      makeStep(
        2,
        'Calcula la raíz cuadrada del resultado.',
        String.raw`\(|z| = \sqrt{${sumSquares}} = ?\)`,
        'number',
        [String(mod)],
        `El módulo es la distancia del punto (${z.a},${z.b}) al origen en el plano de Argand.`,
        String.raw`\(|z|=\sqrt{${sumSquares}}=${mod}\). El número complejo \(${z.a}+${z.b}i\) está a distancia ${mod} del origen.`,
        'modulo_complejo'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Módulo de un número complejo',
      statementLatex: String.raw`Calcula el módulo del número complejo \(z = ${z.a} + ${z.b}i\) y localízalo en el plano.`,
      visualSpec: {
        type: 'vector_plane',
        config: { type: 'complex', z: { re: z.a, im: z.b }, modulus: mod },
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
    ...baseExercise(topicId, level, id),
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
    const pair = pick([
      { a: 30, b: 60 },
      { a: 60, b: 30 },
      { a: 30, b: 90 },
      { a: 60, b: 90 },
      { a: 0, b: 90 },
      { a: 90, b: 0 },
    ]);
    const sinA = fmt(Math.sin((pair.a * Math.PI) / 180), 2);
    const cosB = fmt(Math.cos((pair.b * Math.PI) / 180), 2);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `Con la circunferencia goniométrica, calcula el seno de ${pair.a}°.`,
        String.raw`\(\sin ${pair.a}° = ?\)`,
        'number',
        [sinA],
        'El seno es la coordenada vertical (y) del punto de la circunferencia correspondiente al ángulo.',
        String.raw`El punto de la circunferencia a ${pair.a}° tiene coordenada vertical \(y=${sinA}\), así que \(\sin ${pair.a}° = ${sinA}\).`,
        'razones_angulos_notables'
      ),
      makeStep(
        2,
        `Calcula el coseno de ${pair.b}°.`,
        String.raw`\(\cos ${pair.b}° = ?\)`,
        'number',
        [cosB],
        'El coseno es la coordenada horizontal (x) del punto de la circunferencia.',
        String.raw`El punto de la circunferencia a ${pair.b}° tiene coordenada horizontal \(x=${cosB}\), así que \(\cos ${pair.b}° = ${cosB}\).`,
        'razones_angulos_notables'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Razones en la circunferencia goniométrica',
      statementLatex: String.raw`Usando la circunferencia goniométrica, calcula \(\sin ${pair.a}°\) y \(\cos ${pair.b}°\).`,
      visualSpec: {
        type: 'trig_circle',
        config: { angleDeg: pair.a, function: 'sine_cosine' },
      },
      steps,
    };
  }

  if (level === 2) {
    const t = pick([
      { o: 3, a: 4, h: 5 },
      { o: 6, a: 8, h: 10 },
      { o: 9, a: 12, h: 15 },
    ]);
    const sinDec = fmt(t.o / t.h, 2);
    const cosDec = fmt(t.a / t.h, 2);
    const tanDec = fmt(t.o / t.a, 2);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el seno de \(\alpha\): cateto opuesto entre hipotenusa.`,
        String.raw`\(\sin\alpha = \frac{${t.o}}{${t.h}} = ?\)`,
        'number',
        [`${t.o}/${t.h}`, sinDec],
        'El seno es opuesto/hipotenusa.',
        String.raw`\(\sin\alpha=\frac{${t.o}}{${t.h}}=${sinDec}\).`,
        'razon_seno'
      ),
      makeStep(
        2,
        String.raw`Calcula el coseno de \(\alpha\): cateto adyacente entre hipotenusa.`,
        String.raw`\(\cos\alpha = \frac{${t.a}}{${t.h}} = ?\)`,
        'number',
        [`${t.a}/${t.h}`, cosDec],
        'El coseno es adyacente/hipotenusa.',
        String.raw`\(\cos\alpha=\frac{${t.a}}{${t.h}}=${cosDec}\).`,
        'razon_coseno'
      ),
      makeStep(
        3,
        String.raw`Calcula la tangente de \(\alpha\): cateto opuesto entre cateto adyacente.`,
        String.raw`\(\tan\alpha = \frac{${t.o}}{${t.a}} = ?\)`,
        'number',
        [`${t.o}/${t.a}`, tanDec],
        'La tangente es opuesto/adyacente, o también seno entre coseno.',
        String.raw`\(\tan\alpha=\frac{${t.o}}{${t.a}}=${tanDec}\). Comprobación: \(\frac{\sin\alpha}{\cos\alpha}=\frac{${sinDec}}{${cosDec}}=${tanDec}\).`,
        'razon_tangente'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Razones trigonométricas en un triángulo rectángulo',
      statementLatex:
        String.raw`En un triángulo rectángulo, el cateto opuesto a \(\alpha\) mide ${t.o}, el adyacente ${t.a} y la hipotenusa ${t.h}. Calcula \(\sin\alpha\), \(\cos\alpha\) y \(\tan\alpha\).`,
      visualSpec: {
        type: 'geometry_triangle',
        config: { opposite: t.o, adjacent: t.a, hypotenuse: t.h, angle: 'alpha' },
      },
      steps,
    };
  }

  if (level === 3) {
    const sin = pick([0.6, 0.8, 0.28, 0.96]);
    const sin2 = fmt(sin * sin, 4);
    const cos2 = fmt(1 - Number(sin2), 4);
    const cos = fmt(Math.sqrt(Number(cos2)), 4);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula el cuadrado del seno: \(\sin^2 x = (${sin})^2\).`,
        String.raw`\(\sin^2 x = ?\)`,
        'number',
        [sin2],
        'Eleva al cuadrado el valor del seno dado en el enunciado.',
        String.raw`\(\sin^2 x = ${sin}\cdot ${sin} = ${sin2}\).`,
        'cuadrado_seno'
      ),
      makeStep(
        2,
        String.raw`Aplica la identidad fundamental \(\sin^2 x + \cos^2 x = 1\) para hallar \(\cos^2 x\).`,
        String.raw`\(\cos^2 x = 1 - ${sin2} = ?\)`,
        'number',
        [cos2],
        String.raw`Despeja \(\cos^2 x\) restando \(\sin^2 x\) a 1.`,
        String.raw`\(\cos^2 x = 1 - \sin^2 x = 1 - ${sin2} = ${cos2}\).`,
        'identidad_fundamental'
      ),
      makeStep(
        3,
        String.raw`Calcula \(\cos x\) como la raíz cuadrada positiva (el ángulo es agudo).`,
        String.raw`\(\cos x = \sqrt{${cos2}} = ?\)`,
        'number',
        [cos],
        String.raw`Como \(x\) es agudo, el coseno es positivo: toma la raíz positiva.`,
        String.raw`\(\cos x = \sqrt{${cos2}} = ${cos}\).`,
        'raiz_cos'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Identidad fundamental de la trigonometría',
      statementLatex: String.raw`Si \(\sin x = ${sin}\) y \(x\) es un ángulo agudo, calcula \(\cos x\) usando \(\sin^2 x + \cos^2 x = 1\).`,
      visualSpec: {
        type: 'trig_circle',
        config: { sin, cos: Number(cos) },
      },
      steps,
    };
  }

  const t = pick([
    { b: 5, c: 5, angle: 60, a: 5, cosA: '0.5' },
    { b: 4, c: 4, angle: 60, a: 4, cosA: '0.5' },
    { b: 6, c: 6, angle: 60, a: 6, cosA: '0.5' },
    { b: 3, c: 8, angle: 60, a: 7, cosA: '0.5' },
    { b: 5, c: 8, angle: 60, a: 7, cosA: '0.5' },
    { b: 3, c: 5, angle: 120, a: 7, cosA: '-0.5' },
    { b: 7, c: 8, angle: 120, a: 13, cosA: '-0.5' },
    { b: 3, c: 4, angle: 90, a: 5, cosA: '0' },
    { b: 5, c: 12, angle: 90, a: 13, cosA: '0' },
  ]);
  const cosVal = Number(t.cosA);
  const a2 = t.b * t.b + t.c * t.c - 2 * t.b * t.c * cosVal;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      `Calcula el coseno del ángulo de ${t.angle}°.`,
      String.raw`\(\cos ${t.angle}° = ?\)`,
      'number',
      [t.cosA],
      `El coseno de ${t.angle}° es un valor notable.`,
      String.raw`\(\cos ${t.angle}° = ${t.cosA}\).`,
      'razones_angulos_notables'
    ),
    makeStep(
      2,
      String.raw`Aplica el teorema del coseno: \(a^2 = b^2 + c^2 - 2bc\cos A\).`,
      String.raw`\(a^2 = ${t.b}^2 + ${t.c}^2 - 2\cdot ${t.b}\cdot ${t.c}\cdot ${t.cosA} = ?\)`,
      'number',
      [String(a2)],
      String.raw`Sustituye \(b=${t.b}\), \(c=${t.c}\) y \(\cos A = ${t.cosA}\) en la fórmula.`,
      String.raw`\(a^2=${t.b * t.b}+${t.c * t.c}${cosVal === 0 ? '' : cosVal > 0 ? `-${2 * t.b * t.c * cosVal}` : `+${-2 * t.b * t.c * cosVal}`}=${a2}\).`,
      'teorema_coseno'
    ),
    makeStep(
      3,
      'Calcula el tercer lado como raíz cuadrada.',
      String.raw`\(a = \sqrt{${a2}} = ?\)`,
      'number',
      [String(t.a)],
      'Extrae la raíz cuadrada del resultado anterior.',
      String.raw`\(a=\sqrt{${a2}}=${t.a}\) m. El tercer lado mide ${t.a} m.`,
      'raiz_cuadrada'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Teorema del coseno (tipo examen)',
    statementLatex:
      `Dos lados de un triángulo miden ${t.b} m y ${t.c} m y forman un ángulo de ${t.angle}°. Calcula la longitud del tercer lado.`,
    visualSpec: {
      type: 'geometry_triangle',
      config: { type: 'law_of_cosines', b: t.b, c: t.c, angleADeg: t.angle, a: t.a },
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
      { x: 6, y: 8 },
      { x: 8, y: 6 },
      { x: 5, y: 12 },
      { x: 12, y: 5 },
    ]);
    const sumSquares = v.x * v.x + v.y * v.y;
    const mod = Math.sqrt(sumSquares);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula la suma de los cuadrados de las componentes del vector.',
        String.raw`\(${v.x}^2 + ${v.y}^2 = ?\)`,
        'number',
        [String(sumSquares)],
        String.raw`El módulo es \(|v|=\sqrt{v_x^2+v_y^2}\). Empieza calculando lo que hay dentro de la raíz.`,
        `\(${v.x}^2+${v.y}^2=${v.x * v.x}+${v.y * v.y}=${sumSquares}\).`,
        'modulo_cuadrados'
      ),
      makeStep(
        2,
        'Calcula la raíz cuadrada del resultado.',
        String.raw`\(|v| = \sqrt{${sumSquares}} = ?\)`,
        'number',
        [String(mod)],
        'El módulo es la longitud del vector en el plano.',
        String.raw`\(|v|=\sqrt{${sumSquares}}=${mod}\).`,
        'modulo_vector'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Módulo de un vector',
      statementLatex: `Calcula el módulo del vector \(\vec{v} = (${v.x}, ${v.y})\).`,
      visualSpec: {
        type: 'vector_plane',
        config: { type: 'vector', v, modulus: mod },
      },
      steps,
    };
  }

  if (level === 2) {
    const pair = pick([
      { u: { x: 1, y: 2 }, v: { x: 3, y: -1 } },
      { u: { x: 2, y: 1 }, v: { x: 1, y: -3 } },
      { u: { x: 1, y: 3 }, v: { x: 2, y: 1 } },
      { u: { x: 2, y: -1 }, v: { x: 3, y: 2 } },
      { u: { x: 1, y: 1 }, v: { x: 2, y: -3 } },
      { u: { x: -1, y: 2 }, v: { x: 2, y: 3 } },
    ]);
    const p1 = pair.u.x * pair.v.x;
    const p2 = pair.u.y * pair.v.y;
    const dot = p1 + p2;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Multiplica las primeras coordenadas de los dos vectores.',
        String.raw`\(${pair.u.x}\cdot ${pair.v.x} = ?\)`,
        'number',
        [String(p1)],
        'El producto escalar suma los productos coordenada a coordenada.',
        String.raw`\(${pair.u.x}\cdot ${pair.v.x} = ${p1}\).`,
        'producto_componentes'
      ),
      makeStep(
        2,
        'Multiplica las segundas coordenadas (¡atención a los signos!).',
        String.raw`\(${pair.u.y}\cdot (${pair.v.y}) = ?\)`,
        'number',
        [String(p2)],
        'El producto de dos números con signos iguales es positivo y con signos distintos es negativo.',
        String.raw`\(${pair.u.y}\cdot (${pair.v.y}) = ${p2}\).`,
        'producto_componentes'
      ),
      makeStep(
        3,
        'Suma los dos productos para obtener el producto escalar.',
        String.raw`\(\vec{u}\cdot\vec{v} = ${p1} + (${p2}) = ?\)`,
        'number',
        [String(dot)],
        'El producto escalar es la suma de los productos de las componentes.',
        String.raw`\(\vec{u}\cdot\vec{v}=${p1}+(${p2})=${dot}\).`,
        'producto_escalar'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Producto escalar',
      statementLatex: String.raw`Calcula el producto escalar de \(\vec{u}=(${pair.u.x},${pair.u.y})\) y \(\vec{v}=(${pair.v.x},${pair.v.y})\).`,
      visualSpec: {
        type: 'vector_plane',
        config: { type: 'dot_product', u: pair.u, v: pair.v, dot },
      },
      steps,
    };
  }

  if (level === 3) {
    const pair = pick([
      { u: { x: 1, y: 0 }, v: { x: 1, y: 1 }, angle: 45 },
      { u: { x: 1, y: 0 }, v: { x: 0, y: 1 }, angle: 90 },
      { u: { x: 1, y: 0 }, v: { x: -1, y: 1 }, angle: 135 },
      { u: { x: 1, y: 0 }, v: { x: 1, y: 0 }, angle: 0 },
      { u: { x: 1, y: 0 }, v: { x: -1, y: 0 }, angle: 180 },
      { u: { x: 0, y: 1 }, v: { x: 1, y: 1 }, angle: 45 },
      { u: { x: 0, y: 1 }, v: { x: 1, y: -1 }, angle: 45 },
    ]);
    const dot = pair.u.x * pair.v.x + pair.u.y * pair.v.y;
    const uMod = Math.sqrt(pair.u.x * pair.u.x + pair.u.y * pair.u.y);
    const vMod = Math.sqrt(pair.v.x * pair.v.x + pair.v.y * pair.v.y);
    const vModLatex = vMod === 1 ? '1' : String.raw`\sqrt{${pair.v.x * pair.v.x + pair.v.y * pair.v.y}}`;
    const vModAnswers = vMod === 1 ? ['1'] : ['√2', '1.414', '1.4142'];
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el producto escalar de los dos vectores.',
        String.raw`\(\vec{u}\cdot\vec{v} = ${pair.u.x}\cdot ${pair.v.x} + ${pair.u.y}\cdot ${pair.v.y} = ?\)`,
        'number',
        [String(dot)],
        'Multiplica coordenada a coordenada y suma.',
        String.raw`\(\vec{u}\cdot\vec{v}=${pair.u.x}\cdot ${pair.v.x}+${pair.u.y}\cdot ${pair.v.y}=${dot}\).`,
        'producto_escalar'
      ),
      makeStep(
        2,
        String.raw`Calcula el módulo de \(\vec{u}=(${pair.u.x},${pair.u.y})\).`,
        String.raw`\(|\vec{u}| = ?\)`,
        'number',
        [String(uMod)],
        'El módulo es la raíz de la suma de los cuadrados de las componentes.',
        String.raw`\(|\vec{u}|=\sqrt{${pair.u.x}^2+${pair.u.y}^2}=${uMod}\).`,
        'modulo_vector'
      ),
      makeStep(
        3,
        String.raw`Calcula el módulo de \(\vec{v}=(${pair.v.x},${pair.v.y})\) (puedes dejar la raíz indicada).`,
        String.raw`\(|\vec{v}| = ?\)`,
        vMod === 1 ? 'number' : 'expression',
        vModAnswers,
        'El módulo es la raíz de la suma de los cuadrados de las componentes.',
        String.raw`\(|\vec{v}|=\sqrt{${pair.v.x}^2+${pair.v.y}^2}=${vModLatex}\).`,
        'modulo_vector'
      ),
      makeStep(
        4,
        String.raw`Calcula el ángulo: \(\cos\theta = \frac{\vec{u}\cdot\vec{v}}{|\vec{u}||\vec{v}|}\). Expresa \(\theta\) en grados.`,
        String.raw`\(\cos\theta = \frac{${dot}}{${uMod}\cdot ${vModLatex}} \Rightarrow \theta = ?°\)`,
        'number',
        [String(pair.angle)],
        String.raw`El ángulo cuyo coseno es ese cociente es un ángulo notable.`,
        String.raw`\(\cos\theta=\frac{${dot}}{${uMod}\cdot ${vModLatex}}\), que corresponde a \(\theta=${pair.angle}°\).`,
        'angulo_vectores'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Ángulo entre dos vectores',
      statementLatex: String.raw`Calcula el ángulo que forman los vectores \(\vec{u}=(${pair.u.x},${pair.u.y})\) y \(\vec{v}=(${pair.v.x},${pair.v.y})\).`,
      visualSpec: {
        type: 'vector_plane',
        config: { type: 'angle', u: pair.u, v: pair.v, angleDeg: pair.angle },
      },
      steps,
    };
  }

  const pool = pick([
    { direction: { x: 2, y: 1 }, point: { x: 1, y: 2 } },
    { direction: { x: 2, y: 1 }, point: { x: 3, y: 3 } },
    { direction: { x: 2, y: -1 }, point: { x: 1, y: 2 } },
    { direction: { x: 2, y: -1 }, point: { x: 2, y: 3 } },
    { direction: { x: 2, y: 3 }, point: { x: 1, y: 2 } },
    { direction: { x: 2, y: 3 }, point: { x: 3, y: 5 } },
  ]);
  const m = pool.direction.y / pool.direction.x;
  const n = pool.point.y - m * pool.point.x;
  const mAnswers = m === 0.5 ? ['0.5', '1/2'] : m === -0.5 ? ['-0.5', '-1/2'] : ['1.5', '3/2'];
  const nAnswers = n === 1.5 ? ['1.5', '3/2'] : n === 2.5 ? ['2.5', '5/2'] : n === 0.5 ? ['0.5', '1/2'] : [String(n)];
  const eqDecimal = `${fmt(m)}x${n >= 0 ? '+' : ''}${fmt(n)}`;
  const mFraction = `${Math.round(2 * m)}/2`;
  const nFraction = n % 1 !== 0 ? `${Math.round(2 * n)}/2` : String(n);
  const eqFraction = `${mFraction}x${n >= 0 ? '+' : ''}${nFraction}`;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Calcula la pendiente de la recta a partir del vector director: \(m = v_y/v_x\).`,
      String.raw`\(m = \frac{${pool.direction.y}}{${pool.direction.x}} = ?\)`,
      'number',
      mAnswers,
      'La pendiente es la segunda componente del vector director entre la primera.',
      String.raw`\(m=\frac{${pool.direction.y}}{${pool.direction.x}}=${fmt(m)}\).`,
      'pendiente_vector'
    ),
    makeStep(
      2,
      String.raw`Calcula la ordenada en el origen con el punto P: \(n = y - mx = ${pool.point.y} - ${fmt(m)}\cdot ${pool.point.x}\).`,
      String.raw`\(n = ${pool.point.y} - ${fmt(m)}\cdot ${pool.point.x} = ?\)`,
      'number',
      nAnswers,
      String.raw`Sustituye las coordenadas de P y la pendiente en \(y = mx + n\) y despeja \(n\).`,
      String.raw`\(n=${pool.point.y}-${fmt(m)}\cdot ${pool.point.x}=${fmt(n)}\).`,
      'ordenada_origen'
    ),
    makeStep(
      3,
      String.raw`Escribe la ecuación explícita de la recta \(y = mx + n\).`,
      String.raw`\(y = ${fmt(m)}x + ?\)`,
      'expression',
      [eqDecimal, eqFraction],
      'Sustituye la pendiente y la ordenada en la ecuación explícita.',
      String.raw`\(y=${fmt(m)}x+${fmt(n)}\).`,
      'ecuacion_explicita'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Ecuación explícita de la recta (tipo examen)',
    statementLatex:
      String.raw`Halla la ecuación explícita de la recta que pasa por el punto \(P(${pool.point.x},${pool.point.y})\) y tiene vector director \(\vec{v}=(${pool.direction.x},${pool.direction.y})\).`,
    visualSpec: {
      type: 'vector_plane',
      config: { type: 'line', point: pool.point, direction: pool.direction, m, n },
    },
    steps,
  };
}

function generateLimites(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-1bach-limites';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const a = pick([2, 3, 4, 5]);
    const limitValue = 1 / (2 * a);
    const decStr = fmt(limitValue, 4);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Factoriza el denominador usando suma por diferencia.',
        String.raw`\(x^2 - ${a * a} = ?\)`,
        'expression',
        [`(x-${a})(x+${a})`],
        String.raw`\(x^2-${a * a}\) es una diferencia de cuadrados: \(a^2-b^2=(a-b)(a+b)\).`,
        String.raw`\(x^2-${a * a}=x^2-${a}^2=(x-${a})(x+${a})\).`,
        'factorizacion'
      ),
      makeStep(
        2,
        String.raw`Simplifica el factor común \((x-${a})\) del numerador y del denominador.`,
        String.raw`\(\frac{x-${a}}{(x-${a})(x+${a})} = ?\)`,
        'expression',
        [`1/(x+${a})`],
        String.raw`Puedes cancelar \((x-${a})\) porque \(x\) tiende a ${a} pero no es exactamente ${a}.`,
        String.raw`\(\frac{x-${a}}{(x-${a})(x+${a})}=\frac{1}{x+${a}}\).`,
        'simplificacion'
      ),
      makeStep(
        3,
        String.raw`Sustituye \(x=${a}\) en la expresión simplificada.`,
        String.raw`\(\frac{1}{${a}+${a}} = ?\)`,
        'number',
        [`1/${2 * a}`, decStr],
        String.raw`Una vez eliminada la indeterminación, sustituye el valor de \(x\).`,
        String.raw`\(\frac{1}{${a}+${a}}=\frac{1}{${2 * a}}=${decStr}\). El límite vale \(${decStr}\).`,
        'sustitucion'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Límite con indeterminación 0/0',
      statementLatex: String.raw`Calcula \(\lim_{x\to ${a}} \frac{x-${a}}{x^2-${a * a}}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { type: 'rational', holeX: a, limitValue },
      },
      steps,
    };
  }

  if (level === 2) {
    const a = pick([2, 3, 4, 5]);
    const limitValue = 2 * a;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Factoriza el numerador.',
        String.raw`\(x^2 - ${a * a} = ?\)`,
        'expression',
        [`(x-${a})(x+${a})`],
        'El numerador es una diferencia de cuadrados.',
        String.raw`\(x^2-${a * a}=(x-${a})(x+${a})\).`,
        'factorizacion'
      ),
      makeStep(
        2,
        String.raw`Simplifica el factor común \((x-${a})\).`,
        String.raw`\(\frac{(x-${a})(x+${a})}{x-${a}} = ?\)`,
        'expression',
        [`x+${a}`],
        String.raw`Cancela el factor \((x-${a})\) que aparece en numerador y denominador.`,
        String.raw`\(\frac{(x-${a})(x+${a})}{x-${a}}=x+${a}\).`,
        'simplificacion'
      ),
      makeStep(
        3,
        String.raw`Sustituye \(x=${a}\) en la expresión simplificada.`,
        String.raw`\(${a} + ${a} = ?\)`,
        'number',
        [String(limitValue)],
        'Con la indeterminación resuelta, sustituye directamente.',
        String.raw`\(${a}+${a}=${limitValue}\). El límite vale ${limitValue}.`,
        'sustitucion'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Límite por factorización',
      statementLatex: String.raw`Calcula \(\lim_{x\to ${a}} \frac{x^2-${a * a}}{x-${a}}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { type: 'rational', holeX: a, limitValue },
      },
      steps,
    };
  }

  if (level === 3) {
    const A = pick([2, 3, 4, 5]);
    const B = pick([1, 2, 3]);
    const C = pick([1, 2, 3]);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Divide cada término del numerador entre \(x^2\) (el mayor grado del denominador).`,
        String.raw`\(\frac{${A}x^2+${B}x+${C}}{x^2} = ?\)`,
        'expression',
        [`${A}+${B}/x+${C}/x^2`],
        String.raw`Divide término a término: \(${A}x^2/x^2\), \(${B}x/x^2\) y \(${C}/x^2\).`,
        String.raw`\(\frac{${A}x^2}{x^2}+\frac{${B}x}{x^2}+\frac{${C}}{x^2}=${A}+\frac{${B}}{x}+\frac{${C}}{x^2}\).`,
        'division_terminos'
      ),
      makeStep(
        2,
        String.raw`Calcula el límite de \(${B}/x\) cuando \(x\to\infty\).`,
        String.raw`\(\lim_{x\to\infty} \frac{${B}}{x} = ?\)`,
        'number',
        ['0'],
        'Al dividir un número fijo entre cantidades cada vez más grandes, el resultado tiende a 0.',
        String.raw`\(\lim_{x\to\infty}\frac{${B}}{x}=0\). Lo mismo ocurre con \(${C}/x^2\).`,
        'limite_infinito'
      ),
      makeStep(
        3,
        String.raw`Calcula el límite completo: \(${A} + 0 + 0\).`,
        String.raw`\(\lim_{x\to\infty} \frac{${A}x^2+${B}x+${C}}{x^2} = ?\)`,
        'number',
        [String(A)],
        'Cuando numerador y denominador tienen el mismo grado, el límite es el cociente de los coeficientes principales.',
        String.raw`El límite vale \(${A}+0+0=${A}\), el cociente de los coeficientes de \(x^2\).`,
        'coeficientes_grados'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Límite en el infinito de una función racional',
      statementLatex: String.raw`Calcula \(\lim_{x\to\infty} \frac{${A}x^2+${B}x+${C}}{x^2}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { type: 'rational_limit', value: A },
      },
      steps,
    };
  }

  const a = pick([2, 3, 4, 5]);
  const a3 = a * a * a;
  const limitValue = 3 * a * a;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Factoriza el numerador usando la diferencia de cubos: \(a^3-b^3=(a-b)(a^2+ab+b^2)\).`,
      String.raw`\(x^3 - ${a3} = ?\)`,
      'expression',
      [`(x-${a})(x^2+${a}x+${a * a})`],
      String.raw`Con \(a=x\) y \(b=${a}\): \(x^3-${a}^3=(x-${a})(x^2+x\cdot ${a}+${a}^2)\).`,
      String.raw`\(x^3-${a3}=(x-${a})(x^2+${a}x+${a * a})\).`,
      'factorizacion'
    ),
    makeStep(
      2,
      String.raw`Simplifica el factor común \((x-${a})\).`,
      String.raw`\(\frac{(x-${a})(x^2+${a}x+${a * a})}{x-${a}} = ?\)`,
      'expression',
      [`x^2+${a}x+${a * a}`],
      String.raw`Cancela \((x-${a})\) en numerador y denominador.`,
      String.raw`\(\frac{(x-${a})(x^2+${a}x+${a * a})}{x-${a}}=x^2+${a}x+${a * a}\).`,
      'simplificacion'
    ),
    makeStep(
      3,
      String.raw`Sustituye \(x=${a}\) en la expresión simplificada.`,
      String.raw`\(${a}^2 + ${a}\cdot ${a} + ${a * a} = ?\)`,
      'number',
      [String(limitValue)],
      String.raw`Sustituye \(x=${a}\) directamente.`,
      String.raw`\(${a}^2+${a}^2+${a * a}=${limitValue}\). El límite vale ${limitValue}.`,
      'sustitucion'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Límite con diferencia de cubos (tipo examen)',
    statementLatex: String.raw`Calcula \(\lim_{x\to ${a}} \frac{x^3-${a3}}{x-${a}}\).`,
    visualSpec: {
      type: 'function_plot',
      config: { type: 'rational', holeX: a, limitValue },
    },
    steps,
  };
}

function generateDerivadas(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-1bach-derivadas';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const n = pick([2, 3, 4]);
    const x0 = pick([2, 3, 4]);
    const slope = n * Math.pow(x0, n - 1);
    const fpStr = n === 2 ? '2x' : `${n}x^${n - 1}`;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Aplica la regla de la potencia: baja el exponente y resta uno.',
        String.raw`\(f(x) = x^${n} \Rightarrow f'(x) = ?\)`,
        'expression',
        [fpStr],
        String.raw`La regla es \((x^n)' = n\cdot x^{n-1}\).`,
        String.raw`\(f'(x)=${n}\cdot x^{${n - 1}}=${fpStr}\).`,
        'regla_potencia'
      ),
      makeStep(
        2,
        String.raw`Evalúa la derivada en \(x=${x0}\): la pendiente de la curva en ese punto.`,
        String.raw`\(f'(${x0}) = ${n}\cdot ${x0}${n - 1 === 1 ? '' : `^${n - 1}`} = ?\)`,
        'number',
        [String(slope)],
        String.raw`Sustituye \(x=${x0}\) en la función derivada.`,
        String.raw`\(f'(${x0})=${n}\cdot ${Math.pow(x0, n - 1)}=${slope}\). La recta tangente en \(x=${x0}\) tiene pendiente ${slope}.`,
        'evaluar_derivada'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Derivada de una potencia',
      statementLatex: String.raw`Deriva \(f(x) = x^${n}\) y calcula la pendiente de la curva en \(x=${x0}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { f: `x^${n}`, fp: fpStr, point: { x: x0, slope } },
      },
      steps,
    };
  }

  if (level === 2) {
    const a = pick([2, 3, 4]);
    const b = pick([1, 2, 3]);
    const c = pick([2, 3, 4, 5]);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Deriva el primer término: \(${a}x^2\).`,
        String.raw`\((${a}x^2)' = ?\)`,
        'expression',
        [`${2 * a}x`],
        String.raw`Baja el exponente y multiplica por el coeficiente: \(2\cdot ${a} = ${2 * a}\).`,
        String.raw`\((${a}x^2)'=${a}\cdot 2x=${2 * a}x\).`,
        'derivada_potencia'
      ),
      makeStep(
        2,
        String.raw`Deriva el segundo término: \(${b}x\).`,
        String.raw`\((${b}x)' = ?\)`,
        'expression',
        [String(b)],
        String.raw`La derivada de \(ax\) es \(a\).`,
        String.raw`\((${b}x)'=${b}\).`,
        'derivada_lineal'
      ),
      makeStep(
        3,
        `Escribe la derivada completa (la derivada de la constante −${c} es 0).`,
        String.raw`\(f'(x) = ?\)`,
        'expression',
        [`${2 * a}x+${b}`],
        'La derivada de una suma es la suma de las derivadas; las constantes derivan 0.',
        String.raw`\(f'(x)=${2 * a}x+${b}+0=${2 * a}x+${b}\).`,
        'derivada_suma'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Derivada de un polinomio',
      statementLatex: String.raw`Calcula la derivada de \(f(x) = ${a}x^2 + ${b}x - ${c}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { f: `${a}x^2+${b}x-${c}`, fp: `${2 * a}x+${b}` },
      },
      steps,
    };
  }

  if (level === 3) {
    const { p, q } = pick([
      { p: 1, q: 2 },
      { p: 2, q: 1 },
      { p: 1, q: 3 },
      { p: 3, q: 1 },
      { p: 1, q: 1 },
      { p: 2, q: 3 },
      { p: 3, q: 2 },
    ]);
    const coeff = p - q;
    const fpStr = coeff === 0 ? '2x' : coeff > 0 ? `2x+${coeff}` : `2x-${-coeff}`;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Identifica \(u = x+${p}\) y \(v = x-${q}\). Calcula \(u'\).`,
        String.raw`\(u' = ?\)`,
        'number',
        ['1'],
        String.raw`La derivada de \(x+${p}\) es 1 (la constante deriva 0).`,
        String.raw`\(u'=1\).`,
        'derivada_factores'
      ),
      makeStep(
        2,
        String.raw`Calcula \(v'\).`,
        String.raw`\(v' = ?\)`,
        'number',
        ['1'],
        String.raw`La derivada de \(x-${q}\) es 1.`,
        String.raw`\(v'=1\).`,
        'derivada_factores'
      ),
      makeStep(
        3,
        String.raw`Aplica la regla del producto: \(f' = u'v + uv'\).`,
        String.raw`\(f'(x) = 1\cdot(x-${q}) + (x+${p})\cdot 1 = ?\)`,
        'expression',
        [fpStr],
        String.raw`La regla del producto es \((u\cdot v)' = u'v + uv'\). Desarrolla y agrupa términos semejantes.`,
        String.raw`\(f'(x)=(x-${q})+(x+${p})=${fpStr}\).`,
        'regla_producto'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Regla del producto',
      statementLatex: String.raw`Deriva \(f(x) = (x+${p})(x-${q})\) usando la regla del producto.`,
      visualSpec: {
        type: 'function_plot',
        config: { f: `(x+${p})(x-${q})`, fp: fpStr },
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
    ...baseExercise(topicId, level, id),
    title: 'Recta tangente a una curva (tipo examen)',
    statementLatex: `Halla la ecuación de la recta tangente a la curva \(f(x)=x^2\) en el punto de abscisa \(x_0=${x0}\).`,
    visualSpec: {
      type: 'function_plot',
      config: { a: 1, b: 0, c: 0, x0, fx0, slope, tangent: `${slope}x-${fx0}` },
    },
    steps,
  };
}
