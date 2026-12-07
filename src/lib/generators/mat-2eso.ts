import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import { exerciseId, fmt, makeStep, pick, ri } from './helpers';

export function generateMat2Eso(topicId: string, level: DifficultyLevel): ExerciseInstance {
  switch (topicId) {
    case 'mat-2eso-numeros':
      return generateNumeros(level);
    case 'mat-2eso-proporcionalidad':
      return generateProporcionalidad(level);
    case 'mat-2eso-ecuaciones':
      return generateEcuaciones(level);
    case 'mat-2eso-geometria':
      return generateGeometria(level);
    case 'mat-2eso-funciones':
      return generateFunciones(level);
    default:
      throw new Error(`Tema de 2ESO desconocido: ${topicId}`);
  }
}

function generateNumeros(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-numeros';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el denominador común de las dos fracciones.',
        String.raw`\(\mathrm{m.c.m.}(2,\,4) = ?\)`,
        'number',
        ['4'],
        'Busca el mínimo común múltiplo de 2 y 4: el menor número que aparece en las dos tablas de multiplicar.',
        String.raw`Los múltiplos de 2 son 2, 4, 6… y los de 4 son 4, 8, 12… El menor común es \(4\).`,
        'denominador_comun'
      ),
      makeStep(
        2,
        String.raw`Convierte \(1/2\) en una fracción equivalente con denominador 4.`,
        String.raw`\(\frac{1}{2} = \frac{?}{4}\)`,
        'expression',
        ['2/4'],
        'Multiplica el numerador y el denominador por el mismo número para que el denominador sea 4.',
        String.raw`De 2 a 4 se multiplica por 2: \(\frac{1}{2}=\frac{1\cdot 2}{2\cdot 2}=\frac{2}{4}\).`,
        'fraccion_equivalente'
      ),
      makeStep(
        3,
        'Suma las dos fracciones con el mismo denominador.',
        String.raw`\(\frac{2}{4}+\frac{1}{4} = ?\)`,
        'expression',
        ['3/4'],
        'Con el mismo denominador solo se suman los numeradores; el denominador se mantiene.',
        String.raw`\(2+1=3\), así que \(\frac{2}{4}+\frac{1}{4}=\frac{3}{4}\).`,
        'suma_fracciones'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b1-numeros',
      topicId,
      level,
      source: 'generator',
      title: 'Suma de fracciones con distinto denominador',
      statementLatex: String.raw`Calcula la suma \(\frac{1}{2}+\frac{1}{4}\). Observa la barra de fracciones del lienzo.`,
      visualSpec: {
        type: 'fraction_bars',
        config: {
          fractions: [{ n: 1, d: 2 }, { n: 1, d: 4 }],
          commonDenominator: 4,
          result: { n: 3, d: 4 },
        },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula primero el producto de fracciones (la multiplicación tiene prioridad).',
        String.raw`\(\frac{2}{3}\cdot\frac{3}{4} = ?\)`,
        'expression',
        ['6/12', '1/2'],
        'Para multiplicar fracciones se multiplican los numeradores entre sí y los denominadores entre sí.',
        String.raw`\(\frac{2}{3}\cdot\frac{3}{4}=\frac{2\cdot 3}{3\cdot 4}=\frac{6}{12}\).`,
        'producto_fracciones'
      ),
      makeStep(
        2,
        'Simplifica la fracción obtenida dividiendo numerador y denominador entre 6.',
        String.raw`\(\frac{6}{12} = ?\)`,
        'expression',
        ['1/2'],
        'Divide el numerador y el denominador por el mismo número (su máximo común divisor).',
        String.raw`\(6\) y \(12\) se dividen entre 6: \(\frac{6}{12}=\frac{1}{2}\).`,
        'simplificacion'
      ),
      makeStep(
        3,
        'Suma las dos fracciones.',
        String.raw`\(\frac{1}{2}+\frac{1}{2} = ?\)`,
        'expression',
        ['1', '2/2'],
        'Mismo denominador: suma los numeradores y conserva el denominador.',
        String.raw`\(\frac{1}{2}+\frac{1}{2}=\frac{2}{2}=1\).`,
        'suma_fracciones'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b1-numeros',
      topicId,
      level,
      source: 'generator',
      title: 'Operación combinada con fracciones',
      statementLatex: String.raw`Calcula paso a paso la operación combinada \(\frac{1}{2}+\frac{2}{3}\cdot\frac{3}{4}\).`,
      visualSpec: {
        type: 'fraction_bars',
        config: {
          expression: '1/2 + (2/3)·(3/4)',
          intermediate: { n: 6, d: 12 },
          simplified: { n: 1, d: 2 },
          result: { n: 1, d: 1 },
        },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el producto de fracciones.',
        String.raw`\(\frac{1}{6}\cdot\frac{2}{3} = ?\)`,
        'expression',
        ['2/18'],
        'Multiplica numeradores entre sí y denominadores entre sí.',
        String.raw`\(\frac{1}{6}\cdot\frac{2}{3}=\frac{1\cdot 2}{6\cdot 3}=\frac{2}{18}\).`,
        'producto_fracciones'
      ),
      makeStep(
        2,
        'Simplifica el resultado dividiendo entre 2.',
        String.raw`\(\frac{2}{18} = ?\)`,
        'expression',
        ['1/9'],
        'Divide numerador y denominador por el máximo común divisor, que es 2.',
        String.raw`\(\frac{2}{18}=\frac{2:2}{18:2}=\frac{1}{9}\).`,
        'simplificacion'
      ),
      makeStep(
        3,
        'Calcula el mínimo común múltiplo de 4 y 9 para poder restar.',
        String.raw`\(\mathrm{m.c.m.}(4,\,9) = ?\)`,
        'number',
        ['36'],
        'Busca el menor número que sea a la vez múltiplo de 4 y de 9.',
        'Múltiplos de 4: 4, 8, 12, 16, 20, 24, 28, 32, 36… Múltiplos de 9: 9, 18, 27, 36… El menor común es 36.',
        'denominador_comun'
      ),
      makeStep(
        4,
        'Convierte las fracciones al denominador común y resta.',
        String.raw`\(\frac{3}{4}-\frac{1}{9} = ?\)`,
        'expression',
        ['23/36'],
        'Pasa cada fracción a denominador 36 y resta los numeradores.',
        String.raw`\(\frac{3}{4}=\frac{27}{36}\) y \(\frac{1}{9}=\frac{4}{36}\). Entonces \(\frac{27}{36}-\frac{4}{36}=\frac{23}{36}\).`,
        'resta_fracciones'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b1-numeros',
      topicId,
      level,
      source: 'generator',
      title: 'Operación combinada con resta y producto',
      statementLatex: String.raw`Calcula paso a paso \(\frac{3}{4}-\frac{1}{6}\cdot\frac{2}{3}\), simplificando el resultado.`,
      visualSpec: {
        type: 'fraction_bars',
        config: {
          expression: '3/4 - (1/6)·(2/3)',
          intermediate: { n: 2, d: 18 },
          simplified: { n: 1, d: 9 },
          result: { n: 23, d: 36 },
        },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      'Calcula el mínimo común múltiplo de 2 y 3 para operar dentro del paréntesis.',
      String.raw`\(\mathrm{m.c.m.}(2,\,3) = ?\)`,
      'number',
      ['6'],
      'El m.c.m. es el menor múltiplo común a 2 y a 3.',
      'Múltiplos de 2: 2, 4, 6… Múltiplos de 3: 3, 6… El menor común es 6.',
      'denominador_comun'
    ),
    makeStep(
      2,
      'Convierte las fracciones a denominador 6 y resta dentro del paréntesis.',
      String.raw`\(\frac{1}{2}-\frac{1}{3} = ?\)`,
      'expression',
      ['1/6'],
      String.raw`\(\frac{1}{2}=\frac{3}{6}\) y \(\frac{1}{3}=\frac{2}{6}\). Resta los numeradores.`,
      String.raw`\(\frac{1}{2}-\frac{1}{3}=\frac{3}{6}-\frac{2}{6}=\frac{1}{6}\).`,
      'resta_fracciones'
    ),
    makeStep(
      3,
      'Multiplica el resultado del paréntesis por la fracción de fuera.',
      String.raw`\(\frac{1}{6}\cdot\frac{6}{5} = ?\)`,
      'expression',
      ['6/30'],
      String.raw`Multiplica numeradores y denominadores: \(1\cdot 6 = 6\) y \(6\cdot 5 = 30\).`,
      String.raw`\(\frac{1}{6}\cdot\frac{6}{5}=\frac{6}{30}\).`,
      'producto_fracciones'
    ),
    makeStep(
      4,
      'Simplifica el resultado final.',
      String.raw`\(\frac{6}{30} = ?\)`,
      'expression',
      ['1/5'],
      'Divide numerador y denominador por su máximo común divisor, 6.',
      String.raw`\(\frac{6}{30}=\frac{6:6}{30:6}=\frac{1}{5}\).`,
      'simplificacion'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b1-numeros',
    topicId,
    level,
    source: 'generator',
    title: 'Operación combinada con paréntesis (tipo examen)',
    statementLatex: String.raw`Resuelve paso a paso \(\left(\frac{1}{2}-\frac{1}{3}\right)\cdot\frac{6}{5}\), simplificando el resultado final.`,
    visualSpec: {
      type: 'fraction_bars',
      config: {
        expression: '(1/2 - 1/3)·(6/5)',
        innerResult: { n: 1, d: 6 },
        product: { n: 6, d: 30 },
        result: { n: 1, d: 5 },
      },
    },
    steps,
  };
}

function generateProporcionalidad(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-proporcionalidad';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el descuento: el 20% de 80 €.',
        String.raw`\(80\cdot\frac{20}{100} = ?\)`,
        'number',
        ['16'],
        'El 20% de una cantidad se calcula multiplicando la cantidad por 20/100.',
        String.raw`\(80\cdot\frac{20}{100}=\frac{1600}{100}=16\) € de descuento.`,
        'calculo_descuento'
      ),
      makeStep(
        2,
        'Resta el descuento al precio original para obtener el precio final.',
        String.raw`\(80 - 16 = ?\)`,
        'number',
        ['64'],
        'El precio final es el precio original menos el descuento.',
        String.raw`\(80-16=64\) € es el precio final del abrigo.`,
        'resta_descuento'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b2-proporcionalidad',
      topicId,
      level,
      source: 'generator',
      title: 'Descuento porcentual en una compra',
      statementLatex: 'Un abrigo cuesta 80 €. En rebajas tiene un descuento del 20%. ¿Cuál es su precio final?',
      visualSpec: {
        type: 'fraction_bars',
        config: { percent: 20, total: 80, part: 16, finalPrice: 64 },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Reduce a la unidad: calcula el precio de 1 kg de manzanas.',
        String.raw`\(4.50 \div 3 = ?\)`,
        'number',
        ['1.5'],
        'Divide el precio total entre los kilogramos para saber cuánto cuesta 1 kg.',
        String.raw`\(\frac{4.50}{3}=1.50\) € cuesta 1 kg.`,
        'reduccion_unidad'
      ),
      makeStep(
        2,
        'Multiplica el precio de 1 kg por los 5 kg pedidos.',
        String.raw`\(1.5\cdot 5 = ?\)`,
        'number',
        ['7.5'],
        'Como la proporción es directa, al comprar más kilos el precio crece en la misma proporción.',
        String.raw`\(1.50\cdot 5=7.50\) € cuestan los 5 kg.`,
        'proporcion_directa'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b2-proporcionalidad',
      topicId,
      level,
      source: 'generator',
      title: 'Regla de tres directa',
      statementLatex: '3 kg de manzanas cuestan 4,50 €. ¿Cuánto cuestan 5 kg?',
      visualSpec: {
        type: 'fraction_bars',
        config: { ratio: { known: [3, 4.5], unknown: 5 }, result: 7.5 },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el IVA: el 21% de 500 €.',
        String.raw`\(500\cdot\frac{21}{100} = ?\)`,
        'number',
        ['105'],
        'El 21% de 500 se obtiene multiplicando por 0,21.',
        String.raw`\(500\cdot 0.21 = 105\) € de IVA.`,
        'calculo_iva'
      ),
      makeStep(
        2,
        'Suma el IVA al precio sin IVA.',
        String.raw`\(500 + 105 = ?\)`,
        'number',
        ['605'],
        'El precio final con IVA es el precio original más el impuesto.',
        String.raw`\(500+105=605\) € con IVA incluido.`,
        'precio_final'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b2-proporcionalidad',
      topicId,
      level,
      source: 'generator',
      title: 'Aumento porcentual: IVA',
      statementLatex: 'Un portátil cuesta 500 € sin IVA. Si el IVA es del 21%, ¿cuál es su precio final?',
      visualSpec: {
        type: 'fraction_bars',
        config: { percent: 21, total: 500, part: 105, finalPrice: 605 },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      'Calcula la constante de proporcionalidad inversa: grifos × horas.',
      String.raw`\(k = 3\cdot 6 = ?\)`,
      'number',
      ['18'],
      'En la proporcionalidad inversa el producto de las dos magnitudes se mantiene constante.',
      String.raw`\(k=3\cdot 6=18\) grifos·horas. El depósito se llena con 18 "grifos·hora".`,
      'constante_inversa'
    ),
    makeStep(
      2,
      'Divide la constante entre los 9 grifos para obtener el tiempo.',
      String.raw`\(t = 18 \div 9 = ?\)`,
      'number',
      ['2'],
      'Con más grifos el tiempo disminuye: divide la constante entre el nuevo número de grifos.',
      String.raw`\(t=\frac{18}{9}=2\) horas. Con 9 grifos se llena en la tercera parte del tiempo.`,
      'proporcion_inversa'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b2-proporcionalidad',
    topicId,
    level,
    source: 'generator',
    title: 'Proporcionalidad inversa (tipo examen)',
    statementLatex: '3 grifos llenan un depósito en 6 horas. ¿Cuánto tardarían 9 grifos en llenarlo?',
    visualSpec: {
      type: 'fraction_bars',
      config: { inverse: true, pairs: [{ grifos: 3, horas: 6 }], unknown: 9, result: 2 },
    },
    steps,
  };
}

function generateEcuaciones(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-ecuaciones';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`En la identidad \((a+b)^2 = a^2 + 2ab + b^2\), calcula el doble producto \(2\cdot x\cdot 3\) y escribe su coeficiente.`,
        String.raw`\(2\cdot x\cdot 3 = ?\,x\)`,
        'number',
        ['6'],
        'El doble producto es 2 multiplicado por el primer término y por el segundo.',
        String.raw`\(2\cdot x\cdot 3 = 6x\), así que el coeficiente del término en \(x\) es 6.`,
        'doble_producto'
      ),
      makeStep(
        2,
        'Calcula el término independiente: el cuadrado del segundo término.',
        String.raw`\(3^2 = ?\)`,
        'number',
        ['9'],
        'El cuadrado del segundo término se suma al final, siempre positivo.',
        String.raw`\(3^2=9\).`,
        'termino_independiente'
      ),
      makeStep(
        3,
        String.raw`Escribe el desarrollo completo de \((x+3)^2\).`,
        String.raw`\((x+3)^2 = ?\)`,
        'expression',
        ['x^2+6x+9'],
        'Une los tres términos: el cuadrado del primero, el doble producto y el cuadrado del segundo.',
        String.raw`\((x+3)^2 = x^2 + 2\cdot x\cdot 3 + 3^2 = x^2+6x+9\).`,
        'identidad_notable'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b3-algebra',
      topicId,
      level,
      source: 'generator',
      title: 'Identidad notable: cuadrado de una suma',
      statementLatex: String.raw`Desarrolla la identidad notable \((x+3)^2\) usando la representación por áreas del lienzo.`,
      visualSpec: {
        type: 'algebra_area',
        config: { identity: 'square', a: 1, b: 3, expanded: 'x^2+6x+9' },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Aplica la propiedad distributiva y escribe la ecuación sin paréntesis.',
        String.raw`\(3(x+2) = 21 \Rightarrow ?\)`,
        'expression',
        ['3x+6=21'],
        String.raw`Multiplica el 3 por cada término del paréntesis: \(3\cdot x\) y \(3\cdot 2\).`,
        String.raw`\(3\cdot x + 3\cdot 2 = 3x+6\), de modo que \(3x+6=21\).`,
        'propiedad_distributiva'
      ),
      makeStep(
        2,
        'Pasa el 6 al otro miembro restando.',
        String.raw`\(3x = 21 - 6 \Rightarrow ?\)`,
        'expression',
        ['3x=15'],
        'Lo que suma en un miembro pasa restando al otro.',
        String.raw`\(3x=21-6\), es decir \(3x=15\).`,
        'transposicion_terminos'
      ),
      makeStep(
        3,
        String.raw`Despeja \(x\) dividiendo los dos miembros entre 3.`,
        String.raw`\(x = 15 \div 3 = ?\)`,
        'number',
        ['5'],
        String.raw`El 3 multiplica a \(x\); para despejar divide ambos miembros entre 3.`,
        String.raw`\(x=\frac{15}{3}=5\). Comprobación: \(3(5+2)=3\cdot 7=21\).`,
        'despejar_incognita'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b3-algebra',
      topicId,
      level,
      source: 'generator',
      title: 'Ecuación de primer grado con paréntesis',
      statementLatex: String.raw`Resuelve la ecuación \(3(x+2)=21\).`,
      visualSpec: {
        type: 'function_plot',
        config: { left: { m: 3, n: 6 }, right: { m: 0, n: 21 }, solutionX: 5 },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el mínimo común múltiplo de los denominadores 2 y 3.',
        String.raw`\(\mathrm{m.c.m.}(2,\,3) = ?\)`,
        'number',
        ['6'],
        'Para quitar denominadores necesitas multiplicar toda la ecuación por el m.c.m.',
        String.raw`\(\mathrm{m.c.m.}(2,3)=6\).`,
        'denominador_comun'
      ),
      makeStep(
        2,
        'Multiplica toda la ecuación por 6 y escribe la ecuación sin denominadores.',
        String.raw`\(\frac{x+1}{2}-\frac{x-3}{3}=4 \Rightarrow ?\)`,
        'expression',
        ['3(x+1)-2(x-3)=24'],
        String.raw`Multiplica cada término por 6: \(6\cdot\frac{x+1}{2}=3(x+1)\) y \(6\cdot\frac{x-3}{3}=2(x-3)\).`,
        String.raw`\(6\cdot\frac{x+1}{2}-6\cdot\frac{x-3}{3}=6\cdot 4 \Rightarrow 3(x+1)-2(x-3)=24\).`,
        'quitar_denominadores'
      ),
      makeStep(
        3,
        'Desarrolla con cuidado el signo menos delante del paréntesis y simplifica.',
        String.raw`\(3(x+1)-2(x-3)=24 \Rightarrow ?\)`,
        'expression',
        ['x+9=24'],
        String.raw`El signo menos cambia el signo de todos los términos del paréntesis: \(-2(x-3) = -2x+6\).`,
        String.raw`\(3x+3-2x+6=24 \Rightarrow x+9=24\).`,
        'signo_menos_delante_parentesis'
      ),
      makeStep(
        4,
        String.raw`Despeja \(x\).`,
        String.raw`\(x = 24 - 9 = ?\)`,
        'number',
        ['15'],
        'Pasa el 9 al otro miembro restando.',
        String.raw`\(x=24-9=15\). Comprobación: \(\frac{16}{2}-\frac{12}{3}=8-4=4\).`,
        'despejar_incognita'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b3-algebra',
      topicId,
      level,
      source: 'generator',
      title: 'Ecuación con denominadores y signo negativo',
      statementLatex: String.raw`Resuelve la ecuación \(\frac{x+1}{2}-\frac{x-3}{3}=4\).`,
      visualSpec: {
        type: 'function_plot',
        config: { solutionX: 15 },
      },
      steps,
    };
  }

  const x1 = ri(-5, -1);
  const x2 = ri(1, 5);
  const b = -(x1 + x2);
  const c = x1 * x2;
  const disc = b * b - 4 * c;
  const sqrtDisc = x2 - x1;
  const bxTerm = b === 0 ? '' : b === 1 ? '+x' : b === -1 ? '-x' : b > 0 ? `+${b}x` : `${b}x`;
  const cTerm = c === 0 ? '' : c > 0 ? `+${c}` : `${c}`;
  const equationLatex = ['x^2', bxTerm, cTerm].filter(Boolean).join(' ') + ' = 0';

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Identifica los coeficientes y calcula el discriminante \(\Delta = b^2 - 4ac\).`,
      String.raw`\(\Delta = (${b})^2 - 4\cdot 1\cdot (${c}) = ?\)`,
      'number',
      [fmt(disc, 0)],
      String.raw`Con \(a=1\), el discriminante vale \(\Delta = b^2 - 4c\).`,
      `\(\Delta = (${b})^2 - 4\cdot 1\cdot (${c}) = ${b * b} - ${4 * c} = ${disc}\).`,
      'discriminante'
    ),
    makeStep(
      2,
      'Calcula la raíz cuadrada del discriminante.',
      String.raw`\(\sqrt{\Delta} = \sqrt{${disc}} = ?\)`,
      'number',
      [fmt(sqrtDisc, 0)],
      'Busca un número que multiplicado por sí mismo dé el valor del discriminante.',
      `\(\sqrt{${disc}} = ${sqrtDisc}\), porque ${sqrtDisc}^2 = ${disc}.`,
      'raiz_discriminante'
    ),
    makeStep(
      3,
      String.raw`Aplica la fórmula \(x = \frac{-b \pm \sqrt{\Delta}}{2a}\) y escribe las dos soluciones separadas por coma.`,
      String.raw`\(x = \frac{${fmt(-b, 0)} \pm ${sqrtDisc}}{2} = ?\)`,
      'multi_value',
      [`${x1}, ${x2}`],
      String.raw`Una solución se obtiene sumando la raíz y la otra restándola: \((-b+\sqrt{\Delta})/2a\) y \((-b-\sqrt{\Delta})/2a\).`,
      `\(x_1 = \frac{${-b}-${sqrtDisc}}{2} = ${x1}\) y \(x_2 = \frac{${-b}+${sqrtDisc}}{2} = ${x2}\).`,
      'formula_cuadratica'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b3-algebra',
    topicId,
    level,
    source: 'generator',
    title: 'Ecuación de segundo grado completa (tipo examen)',
    statementLatex: `Resuelve la ecuación de segundo grado \(${equationLatex}\) y comprueba las soluciones en la gráfica.`,
    visualSpec: {
      type: 'function_plot',
      config: {
        a: 1,
        b,
        c,
        x1,
        x2,
        vertexX: (x1 + x2) / 2,
        vertexY: -disc / 4,
      },
    },
    steps,
  };
}

function generateGeometria(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-geometria';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const triangle = pick([
      { a: 3, b: 4, h: 5 },
      { a: 5, b: 12, h: 13 },
    ]);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        '¿Qué teorema relaciona los tres lados de un triángulo rectángulo?',
        String.raw`\(a^2 + b^2 = c^2\)`,
        'choice',
        ['Teorema de Pitágoras'],
        'Recuerda: el teorema del seno se usa en triángulos cualesquiera y el de Tales con rectas paralelas.',
        String.raw`El teorema de Pitágoras afirma que \(a^2+b^2=c^2\), donde \(c\) es la hipotenusa.`,
        'seleccion_teorema',
        { choices: ['Teorema de Pitágoras', 'Teorema de Tales', 'Teorema del seno'] }
      ),
      makeStep(
        2,
        'Calcula la suma de los cuadrados de los catetos.',
        String.raw`\(${triangle.a}^2 + ${triangle.b}^2 = ?\)`,
        'number',
        [String(triangle.a * triangle.a + triangle.b * triangle.b)],
        'Eleva cada cateto al cuadrado y suma los resultados.',
        `\(${triangle.a}^2+${triangle.b}^2=${triangle.a * triangle.a}+${triangle.b * triangle.b}=${triangle.a * triangle.a + triangle.b * triangle.b}\).`,
        'suma_cuadrados'
      ),
      makeStep(
        3,
        'La hipotenusa es la raíz cuadrada de esa suma.',
        String.raw`\(c = \sqrt{${triangle.a * triangle.a + triangle.b * triangle.b}} = ?\)`,
        'number',
        [String(triangle.h)],
        'Busca el número que elevado al cuadrado da la suma anterior.',
        `\(\sqrt{${triangle.a * triangle.a + triangle.b * triangle.b}} = ${triangle.h}\), porque ${triangle.h}^2 = ${triangle.h * triangle.h}.`,
        'raiz_cuadrada'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b4-geometria',
      topicId,
      level,
      source: 'generator',
      title: 'Pitágoras: calcular la hipotenusa',
      statementLatex: `En un triángulo rectángulo los catetos miden ${triangle.a} cm y ${triangle.b} cm. Calcula la hipotenusa.`,
      visualSpec: {
        type: 'geometry_triangle',
        config: { type: 'pythagoras', legA: triangle.a, legB: triangle.b, hypotenuse: triangle.h, find: 'hypotenuse' },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`En un triángulo rectángulo la hipotenusa mide 13 m y un cateto 5 m. Resta los cuadrados: \(13^2 - 5^2\).`,
        String.raw`\(13^2 - 5^2 = ?\)`,
        'number',
        ['144'],
        'Cuando se busca un cateto, se resta el cuadrado del cateto conocido al de la hipotenusa.',
        String.raw`\(13^2-5^2=169-25=144\).`,
        'resta_cuadrados'
      ),
      makeStep(
        2,
        'El cateto desconocido es la raíz cuadrada del resultado.',
        String.raw`\(c = \sqrt{144} = ?\)`,
        'number',
        ['12'],
        'Busca el número que multiplicado por sí mismo da 144.',
        String.raw`\(\sqrt{144}=12\), porque \(12^2=144\). El cateto mide 12 m.`,
        'raiz_cuadrada'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b4-geometria',
      topicId,
      level,
      source: 'generator',
      title: 'Pitágoras: calcular un cateto',
      statementLatex: 'La hipotenusa de un triángulo rectángulo mide 13 m y un cateto 5 m. Calcula el otro cateto.',
      visualSpec: {
        type: 'geometry_triangle',
        config: { type: 'pythagoras', legA: 5, legB: 12, hypotenuse: 13, find: 'leg' },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el cuadrado del primer cateto.',
        String.raw`\(8^2 = ?\)`,
        'number',
        ['64'],
        'Eleva al cuadrado cada cateto por separado antes de sumar.',
        String.raw`\(8^2=64\).`,
        'cuadrado_cateto'
      ),
      makeStep(
        2,
        'Calcula el cuadrado del segundo cateto.',
        String.raw`\(15^2 = ?\)`,
        'number',
        ['225'],
        String.raw`Recuerda: \(15\cdot 15 = 225\).`,
        String.raw`\(15^2=225\).`,
        'cuadrado_cateto'
      ),
      makeStep(
        3,
        'Suma los dos cuadrados.',
        String.raw`\(64 + 225 = ?\)`,
        'number',
        ['289'],
        'La hipotenusa al cuadrado es la suma de los cuadrados de los catetos.',
        String.raw`\(64+225=289\).`,
        'suma_cuadrados'
      ),
      makeStep(
        4,
        'Calcula la hipotenusa como raíz cuadrada del resultado.',
        String.raw`\(c = \sqrt{289} = ?\)`,
        'number',
        ['17'],
        'Busca el número que al cuadrado da 289.',
        String.raw`\(\sqrt{289}=17\), porque \(17^2=289\).`,
        'raiz_cuadrada'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b4-geometria',
      topicId,
      level,
      source: 'generator',
      title: 'Pitágoras con números mayores',
      statementLatex: 'Los catetos de un triángulo rectángulo miden 8 cm y 15 cm. Calcula la hipotenusa.',
      visualSpec: {
        type: 'geometry_triangle',
        config: { type: 'pythagoras', legA: 8, legB: 15, hypotenuse: 17, find: 'hypotenuse' },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Plantea el teorema de Pitágoras con la escalera como hipotenusa: \(5^2 = h^2 + 3^2\). Calcula \(5^2\).`,
      String.raw`\(5^2 = ?\)`,
      'number',
      ['25'],
      'La escalera es la hipotenusa del triángulo rectángulo que forma con la pared y el suelo.',
      String.raw`\(5^2=25\). La ecuación queda \(25 = h^2 + 9\).`,
      'planteamiento_pitagoras'
    ),
    makeStep(
      2,
      'Calcula el cuadrado de la distancia de la base a la pared.',
      String.raw`\(3^2 = ?\)`,
      'number',
      ['9'],
      'La distancia horizontal de 3 m es uno de los catetos.',
      String.raw`\(3^2=9\).`,
      'cuadrado_cateto'
    ),
    makeStep(
      3,
      String.raw`Despeja el cuadrado de la altura: \(h^2 = 25 - 9\).`,
      String.raw`\(h^2 = 25 - 9 = ?\)`,
      'number',
      ['16'],
      String.raw`Para despejar \(h^2\) resta el cuadrado del cateto al de la hipotenusa.`,
      String.raw`\(h^2=25-9=16\).`,
      'despejar_cateto'
    ),
    makeStep(
      4,
      String.raw`Calcula la altura \(h\) como raíz cuadrada.`,
      String.raw`\(h = \sqrt{16} = ?\)`,
      'number',
      ['4'],
      'La altura es el cateto vertical: raíz cuadrada de 16.',
      String.raw`\(h=\sqrt{16}=4\) m. La escalera llega a 4 m de altura.`,
      'raiz_cuadrada'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b4-geometria',
    topicId,
    level,
    source: 'generator',
    title: 'Problema compuesto: escalera apoyada (tipo examen)',
    statementLatex:
      'Una escalera de 5 m está apoyada en una pared y su base queda a 3 m de la pared. ¿A qué altura sobre el suelo llega la escalera?',
    visualSpec: {
      type: 'geometry_triangle',
      config: { type: 'ladder', hypotenuse: 5, base: 3, height: 4 },
    },
    steps,
  };
}

function generateFunciones(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-funciones';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`En la recta \(y = 2x + 1\), ¿cuánto vale la pendiente \(m\)?`,
        String.raw`\(y = 2x + 1 \Rightarrow m = ?\)`,
        'number',
        ['2'],
        String.raw`La pendiente es el número que multiplica a la \(x\).`,
        String.raw`En \(y=2x+1\) el coeficiente de \(x\) es 2, así que \(m=2\).`,
        'pendiente'
      ),
      makeStep(
        2,
        String.raw`¿Cuánto vale la ordenada en el origen \(n\)?`,
        String.raw`\(y = 2x + 1 \Rightarrow n = ?\)`,
        'number',
        ['1'],
        String.raw`La ordenada en el origen es el punto donde la recta corta al eje Y (cuando \(x=0\)).`,
        String.raw`Si \(x=0\), entonces \(y=2\cdot 0 + 1 = 1\). La recta corta al eje Y en \(y=1\), así que \(n=1\).`,
        'ordenada_origen'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b5-funciones',
      topicId,
      level,
      source: 'generator',
      title: 'Elementos de la recta',
      statementLatex: String.raw`Dada la recta \(y = 2x + 1\), identifica su pendiente y su ordenada en el origen usando la gráfica.`,
      visualSpec: {
        type: 'function_plot',
        config: { m: 2, n: 1 },
      },
      steps,
    };
  }

  if (level === 2) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Sustituye \(x=4\) en \(y = 3x - 2\) y calcula \(3\cdot 4\).`,
        String.raw`\(3\cdot 4 = ?\)`,
        'number',
        ['12'],
        String.raw`Para calcular \(y\) sustituye la \(x\) por su valor en la fórmula.`,
        String.raw`\(3\cdot 4 = 12\).`,
        'sustitucion'
      ),
      makeStep(
        2,
        String.raw`Termina el cálculo: \(y = 12 - 2\).`,
        String.raw`\(y = 12 - 2 = ?\)`,
        'number',
        ['10'],
        'Resta la ordenada en el origen al resultado anterior.',
        String.raw`\(y=12-2=10\). El punto \((4,10)\) pertenece a la recta.`,
        'calculo_valor'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b5-funciones',
      topicId,
      level,
      source: 'generator',
      title: 'Calcular la imagen de un punto',
      statementLatex: String.raw`Dada la función \(y = 3x - 2\), calcula el valor de \(y\) cuando \(x = 4\).`,
      visualSpec: {
        type: 'function_plot',
        config: { m: 3, n: -2, point: { x: 4, y: 10 } },
      },
      steps,
    };
  }

  if (level === 3) {
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula la pendiente con los dos puntos: \(m = \frac{y_2-y_1}{x_2-x_1}\).`,
        String.raw`\(m = \frac{5-3}{2-1} = ?\)`,
        'number',
        ['2'],
        String.raw`La pendiente es la variación de \(y\) dividida entre la variación de \(x\).`,
        String.raw`\(m=\frac{5-3}{2-1}=\frac{2}{1}=2\).`,
        'pendiente_dos_puntos'
      ),
      makeStep(
        2,
        String.raw`Calcula la ordenada en el origen con el punto A: \(n = y - mx = 3 - 2\cdot 1\).`,
        String.raw`\(n = 3 - 2\cdot 1 = ?\)`,
        'number',
        ['1'],
        String.raw`Sustituye las coordenadas de un punto y la pendiente en \(y = mx + n\) para despejar \(n\).`,
        String.raw`\(n=3-2=1\).`,
        'ordenada_origen'
      ),
      makeStep(
        3,
        String.raw`Escribe la ecuación de la recta \(y = mx + n\).`,
        String.raw`\(y = 2x + ?\)`,
        'expression',
        ['2x+1'],
        String.raw`Sustituye \(m\) y \(n\) en la ecuación explícita.`,
        String.raw`\(y=2x+1\). Comprobación con B: \(y=2\cdot 2+1=5\).`,
        'ecuacion_recta'
      ),
    ];
    return {
      id,
      subjectId: 'MAT',
      courseId: '2ESO',
      blockId: 'b5-funciones',
      topicId,
      level,
      source: 'generator',
      title: 'Ecuación de la recta por dos puntos',
      statementLatex: String.raw`Halla la ecuación de la recta que pasa por los puntos \(A(1,3)\) y \(B(2,5)\).`,
      visualSpec: {
        type: 'function_plot',
        config: { points: [{ x: 1, y: 3 }, { x: 2, y: 5 }], m: 2, n: 1 },
      },
      steps,
    };
  }

  const steps: ExerciseStep[] = [
    makeStep(
      1,
      'Identifica la pendiente: el coste por cada kilómetro recorrido.',
      String.raw`\(m = ?\)`,
      'number',
      ['1.5'],
      'La pendiente es lo que aumenta el coste por cada kilómetro, es decir, la tarifa por km.',
      String.raw`Cada km añade 1,5 €, así que \(m=1.5\).`,
      'pendiente_contexto'
    ),
    makeStep(
      2,
      'Identifica la ordenada en el origen: la bajada de bandera.',
      String.raw`\(n = ?\)`,
      'number',
      ['2'],
      String.raw`La ordenada en el origen es el coste inicial cuando \(x=0\) km.`,
      String.raw`Aunque no recorras distancia, pagas la bajada de bandera: \(n=2\).`,
      'ordenada_contexto'
    ),
    makeStep(
      3,
      String.raw`Escribe la función del coste \(y = mx + n\).`,
      String.raw`\(y = 1.5x + ?\)`,
      'expression',
      ['1.5x+2'],
      'Sustituye la pendiente y la ordenada en la ecuación de la recta.',
      String.raw`\(y=1.5x+2\), donde \(x\) son los km y \(y\) el coste en euros.`,
      'ecuacion_recta'
    ),
    makeStep(
      4,
      'Calcula el coste de un trayecto de 10 km.',
      String.raw`\(y = 1.5\cdot 10 + 2 = ?\)`,
      'number',
      ['17'],
      String.raw`Sustituye \(x=10\) en la función del coste.`,
      String.raw`\(y=1.5\cdot 10+2=15+2=17\) €.`,
      'calculo_valor'
    ),
  ];
  return {
    id,
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b5-funciones',
    topicId,
    level,
    source: 'generator',
    title: 'Función lineal en un contexto real (tipo examen)',
    statementLatex:
      String.raw`Un taxi cobra 2 € de bajada de bandera y 1,5 € por kilómetro. Escribe la función del coste \(y\) según los km \(x\) y calcula cuánto cuesta un trayecto de 10 km.`,
    visualSpec: {
      type: 'function_plot',
      config: { m: 1.5, n: 2, point: { x: 10, y: 17 } },
    },
    steps,
  };
}
