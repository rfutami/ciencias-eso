import { DifficultyLevel, ExerciseInstance, ExerciseStep } from '@/types/exercise';
import {
  baseExercise,
  exerciseId,
  fmt,
  fracStr,
  gcd,
  lcm,
  linStr,
  makeStep,
  pick,
  reduceFraction,
  ri,
} from './helpers';

import { generateEstadistica } from './estadistica';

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
    case 'mat-2eso-estadistica':
      return generateEstadistica(level);
    default:
      throw new Error(`Tema de 2ESO desconocido: ${topicId}`);
  }
}

function generateNumeros(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-numeros';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const { a, b, c, d } = pick([
      { a: 1, b: 2, c: 1, d: 4 },
      { a: 1, b: 3, c: 1, d: 6 },
      { a: 2, b: 3, c: 1, d: 9 },
      { a: 1, b: 2, c: 1, d: 3 },
      { a: 3, b: 4, c: 1, d: 8 },
    ]);
    const common = lcm(b, d);
    const na = (a * common) / b;
    const nc = (c * common) / d;
    const num = na + nc;
    const reduced = reduceFraction(num, common);
    const sumAnswers = [`${num}/${common}`];
    if (reduced.d !== common) {
      sumAnswers.push(fracStr(reduced.n, reduced.d));
    }
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el denominador común de las dos fracciones.',
        String.raw`\(\mathrm{m.c.m.}(${b},\,${d}) = ?\)`,
        'number',
        [String(common)],
        'Busca el mínimo común múltiplo: el menor número que aparece en las dos tablas de multiplicar.',
        `Múltiplos de ${b} y de ${d}: el menor común es ${common}.`,
        'denominador_comun'
      ),
      makeStep(
        2,
        String.raw`Convierte \(\frac{${a}}{${b}}\) en una fracción equivalente con denominador ${common}.`,
        String.raw`\(\frac{${a}}{${b}} = \frac{?}{${common}}\)`,
        'expression',
        [`${na}/${common}`],
        'Multiplica el numerador y el denominador por el mismo número para que el denominador sea el nuevo.',
        String.raw`De ${b} a ${common} se multiplica por ${common / b}: \(\frac{${a}}{${b}}=\frac{${a}\cdot ${common / b}}{${b}\cdot ${common / b}}=\frac{${na}}{${common}}\).`,
        'fraccion_equivalente'
      ),
      makeStep(
        3,
        'Suma las dos fracciones con el mismo denominador.',
        String.raw`\(\frac{${na}}{${common}}+\frac{${nc}}{${common}} = ?\)`,
        'expression',
        sumAnswers,
        'Con el mismo denominador solo se suman los numeradores; el denominador se mantiene.',
        String.raw`\(${na}+${nc}=${num}\), así que \(\frac{${na}}{${common}}+\frac{${nc}}{${common}}=\frac{${num}}{${common}}${reduced.d !== common ? `=${fracStr(reduced.n, reduced.d)}` : ''}\).`,
        'suma_fracciones'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Suma de fracciones con distinto denominador',
      statementLatex: String.raw`Calcula la suma \(\frac{${a}}{${b}}+\frac{${c}}{${d}}\). Observa la barra de fracciones del lienzo.`,
      visualSpec: {
        type: 'fraction_bars',
        config: {
          fractions: [{ n: a, d: b }, { n: c, d: d }],
          commonDenominator: common,
          result: { n: reduced.n, d: reduced.d },
        },
      },
      steps,
    };
  }

  if (level === 2) {
    const { bn, bd, a1, b1, a2, b2 } = pick([
      { bn: 1, bd: 2, a1: 2, b1: 3, a2: 3, b2: 4 },
      { bn: 1, bd: 2, a1: 1, b1: 2, a2: 2, b2: 3 },
      { bn: 1, bd: 2, a1: 2, b1: 5, a2: 3, b2: 4 },
      { bn: 1, bd: 3, a1: 3, b1: 4, a2: 2, b2: 3 },
      { bn: 1, bd: 4, a1: 1, b1: 2, a2: 3, b2: 2 },
    ]);
    const prodN = a1 * a2;
    const prodD = b1 * b2;
    const prodG = gcd(prodN, prodD);
    const prodRed = reduceFraction(prodN, prodD);
    const productAnswers = [`${prodN}/${prodD}`];
    if (prodRed.d !== prodD) {
      productAnswers.push(fracStr(prodRed.n, prodRed.d));
    }
    const sumN = bn * prodRed.d + prodRed.n * bd;
    const sumD = bd * prodRed.d;
    const sumRed = reduceFraction(sumN, sumD);
    const sumAnswers = [`${sumN}/${sumD}`];
    if (sumRed.d !== sumD) {
      sumAnswers.push(fracStr(sumRed.n, sumRed.d));
    }
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula primero el producto de fracciones (la multiplicación tiene prioridad).',
        String.raw`\(\frac{${a1}}{${b1}}\cdot\frac{${a2}}{${b2}} = ?\)`,
        'expression',
        productAnswers,
        'Para multiplicar fracciones se multiplican los numeradores entre sí y los denominadores entre sí.',
        String.raw`\(\frac{${a1}}{${b1}}\cdot\frac{${a2}}{${b2}}=\frac{${a1}\cdot ${a2}}{${b1}\cdot ${b2}}=\frac{${prodN}}{${prodD}}\).`,
        'producto_fracciones'
      ),
      makeStep(
        2,
        `Simplifica la fracción obtenida dividiendo numerador y denominador entre ${prodG}.`,
        String.raw`\(\frac{${prodN}}{${prodD}} = ?\)`,
        'expression',
        [fracStr(prodRed.n, prodRed.d)],
        'Divide el numerador y el denominador por el mismo número (su máximo común divisor).',
        String.raw`\(${prodN}\) y \(${prodD}\) se dividen entre ${prodG}: \(\frac{${prodN}}{${prodD}}=\frac{${prodRed.n}}{${prodRed.d}}\).`,
        'simplificacion'
      ),
      makeStep(
        3,
        'Suma las dos fracciones.',
        String.raw`\(\frac{${bn}}{${bd}}+\frac{${prodRed.n}}{${prodRed.d}} = ?\)`,
        'expression',
        sumAnswers,
        'Pasa las dos fracciones a común denominador y suma los numeradores.',
        String.raw`\(\frac{${bn}}{${bd}}+\frac{${prodRed.n}}{${prodRed.d}}=\frac{${sumN}}{${sumD}}${sumRed.d !== sumD ? `=${fracStr(sumRed.n, sumRed.d)}` : ''}\).`,
        'suma_fracciones'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Operación combinada con fracciones',
      statementLatex: String.raw`Calcula paso a paso la operación combinada \(\frac{${bn}}{${bd}}+\frac{${a1}}{${b1}}\cdot\frac{${a2}}{${b2}}\).`,
      visualSpec: {
        type: 'fraction_bars',
        config: {
          expression: `${bn}/${bd} + (${a1}/${b1})·(${a2}/${b2})`,
          intermediate: { n: prodN, d: prodD },
          simplified: { n: prodRed.n, d: prodRed.d },
          result: { n: sumRed.n, d: sumRed.d },
        },
      },
      steps,
    };
  }

  if (level === 3) {
    const { a, b, c, d, e, f } = pick([
      { a: 3, b: 4, c: 1, d: 6, e: 2, f: 3 },
      { a: 2, b: 3, c: 2, d: 8, e: 1, f: 2 },
      { a: 4, b: 5, c: 1, d: 6, e: 3, f: 4 },
      { a: 5, b: 6, c: 2, d: 3, e: 1, f: 2 },
      { a: 2, b: 3, c: 1, d: 6, e: 2, f: 5 },
    ]);
    const prodN = c * e;
    const prodD = d * f;
    const prodG = gcd(prodN, prodD);
    const prodRed = reduceFraction(prodN, prodD);
    const productAnswers = [`${prodN}/${prodD}`];
    if (prodRed.d !== prodD) {
      productAnswers.push(fracStr(prodRed.n, prodRed.d));
    }
    const common = lcm(b, prodRed.d);
    const na = (a * common) / b;
    const np = (prodRed.n * common) / prodRed.d;
    const diffN = na - np;
    const diffRed = reduceFraction(diffN, common);
    const diffAnswers = [`${diffN}/${common}`];
    if (diffRed.d !== common) {
      diffAnswers.push(fracStr(diffRed.n, diffRed.d));
    }
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el producto de fracciones.',
        String.raw`\(\frac{${c}}{${d}}\cdot\frac{${e}}{${f}} = ?\)`,
        'expression',
        productAnswers,
        'Multiplica numeradores entre sí y denominadores entre sí.',
        String.raw`\(\frac{${c}}{${d}}\cdot\frac{${e}}{${f}}=\frac{${c}\cdot ${e}}{${d}\cdot ${f}}=\frac{${prodN}}{${prodD}}\).`,
        'producto_fracciones'
      ),
      makeStep(
        2,
        `Simplifica el resultado dividiendo entre ${prodG}.`,
        String.raw`\(\frac{${prodN}}{${prodD}} = ?\)`,
        'expression',
        [fracStr(prodRed.n, prodRed.d)],
        'Divide numerador y denominador por el máximo común divisor.',
        String.raw`\(\frac{${prodN}}{${prodD}}=\frac{${prodN}:${prodG}}{${prodD}:${prodG}}=\frac{${prodRed.n}}{${prodRed.d}}\).`,
        'simplificacion'
      ),
      makeStep(
        3,
        `Calcula el mínimo común múltiplo de ${b} y ${prodRed.d} para poder restar.`,
        String.raw`\(\mathrm{m.c.m.}(${b},\,${prodRed.d}) = ?\)`,
        'number',
        [String(common)],
        'Busca el menor número que sea a la vez múltiplo de ambos denominadores.',
        `El menor múltiplo común de ${b} y ${prodRed.d} es ${common}.`,
        'denominador_comun'
      ),
      makeStep(
        4,
        'Convierte las fracciones al denominador común y resta.',
        String.raw`\(\frac{${a}}{${b}}-\frac{${prodRed.n}}{${prodRed.d}} = ?\)`,
        'expression',
        diffAnswers,
        'Pasa cada fracción al denominador común y resta los numeradores.',
        String.raw`\(\frac{${a}}{${b}}=\frac{${na}}{${common}}\) y \(\frac{${prodRed.n}}{${prodRed.d}}=\frac{${np}}{${common}}\). Entonces \(\frac{${na}}{${common}}-\frac{${np}}{${common}}=\frac{${diffN}}{${common}}${diffRed.d !== common ? `=${fracStr(diffRed.n, diffRed.d)}` : ''}\).`,
        'resta_fracciones'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Operación combinada con resta y producto',
      statementLatex: String.raw`Calcula paso a paso \(\frac{${a}}{${b}}-\frac{${c}}{${d}}\cdot\frac{${e}}{${f}}\), simplificando el resultado.`,
      visualSpec: {
        type: 'fraction_bars',
        config: {
          expression: `${a}/${b} - (${c}/${d})·(${e}/${f})`,
          intermediate: { n: prodN, d: prodD },
          simplified: { n: prodRed.n, d: prodRed.d },
          result: { n: diffRed.n, d: diffRed.d },
        },
      },
      steps,
    };
  }

  const { a, b, c, d, m, n } = pick([
    { a: 1, b: 2, c: 1, d: 3, m: 6, n: 5 },
    { a: 2, b: 3, c: 1, d: 4, m: 12, n: 7 },
    { a: 1, b: 2, c: 1, d: 4, m: 4, n: 3 },
    { a: 3, b: 4, c: 1, d: 2, m: 8, n: 5 },
    { a: 2, b: 5, c: 1, d: 10, m: 5, n: 3 },
  ]);
  const common = lcm(b, d);
  const na = (a * common) / b;
  const nc = (c * common) / d;
  const innerN = na - nc;
  const innerRed = reduceFraction(innerN, common);
  const innerAnswers = [`${innerN}/${common}`];
  if (innerRed.d !== common) {
    innerAnswers.push(fracStr(innerRed.n, innerRed.d));
  }
  const prodN = innerN * m;
  const prodD = common * n;
  const prodRed = reduceFraction(prodN, prodD);
  const prodAnswers = [`${prodN}/${prodD}`];
  if (prodRed.d !== prodD) {
    prodAnswers.push(fracStr(prodRed.n, prodRed.d));
  }
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      `Calcula el mínimo común múltiplo de ${b} y ${d} para operar dentro del paréntesis.`,
      String.raw`\(\mathrm{m.c.m.}(${b},\,${d}) = ?\)`,
      'number',
      [String(common)],
      'El m.c.m. es el menor múltiplo común a los dos denominadores.',
      `El menor múltiplo común de ${b} y ${d} es ${common}.`,
      'denominador_comun'
    ),
    makeStep(
      2,
      `Convierte las fracciones a denominador ${common} y resta dentro del paréntesis.`,
      String.raw`\(\frac{${a}}{${b}}-\frac{${c}}{${d}} = ?\)`,
      'expression',
      innerAnswers,
      String.raw`\(\frac{${a}}{${b}}=\frac{${na}}{${common}}\) y \(\frac{${c}}{${d}}=\frac{${nc}}{${common}}\). Resta los numeradores.`,
      String.raw`\(\frac{${a}}{${b}}-\frac{${c}}{${d}}=\frac{${na}}{${common}}-\frac{${nc}}{${common}}=\frac{${innerN}}{${common}}\).`,
      'resta_fracciones'
    ),
    makeStep(
      3,
      'Multiplica el resultado del paréntesis por la fracción de fuera.',
      String.raw`\(\frac{${innerN}}{${common}}\cdot\frac{${m}}{${n}} = ?\)`,
      'expression',
      prodAnswers,
      String.raw`Multiplica numeradores y denominadores: \(${innerN}\cdot ${m} = ${prodN}\) y \(${common}\cdot ${n} = ${prodD}\).`,
      String.raw`\(\frac{${innerN}}{${common}}\cdot\frac{${m}}{${n}}=\frac{${prodN}}{${prodD}}\).`,
      'producto_fracciones'
    ),
    makeStep(
      4,
      'Simplifica el resultado final.',
      String.raw`\(\frac{${prodN}}{${prodD}} = ?\)`,
      'expression',
      [fracStr(prodRed.n, prodRed.d)],
      'Divide numerador y denominador por su máximo común divisor.',
      String.raw`\(\frac{${prodN}}{${prodD}}=\frac{${prodN}:${gcd(prodN, prodD)}}{${prodD}:${gcd(prodN, prodD)}}=\frac{${prodRed.n}}{${prodRed.d}}\).`,
      'simplificacion'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Operación combinada con paréntesis (tipo examen)',
    statementLatex: String.raw`Resuelve paso a paso \(\left(\frac{${a}}{${b}}-\frac{${c}}{${d}}\right)\cdot\frac{${m}}{${n}}\), simplificando el resultado final.`,
    visualSpec: {
      type: 'fraction_bars',
      config: {
        expression: `(${a}/${b} - ${c}/${d})·(${m}/${n})`,
        innerResult: { n: innerN, d: common },
        product: { n: prodN, d: prodD },
        result: { n: prodRed.n, d: prodRed.d },
      },
    },
    steps,
  };
}

function generateProporcionalidad(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-proporcionalidad';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const price = pick([40, 80, 120, 200, 240]);
    const percent = pick([10, 20, 25, 50]);
    const discount = (price * percent) / 100;
    const finalPrice = price - discount;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `Calcula el descuento: el ${percent}% de ${price} €.`,
        String.raw`\(${price}\cdot\frac{${percent}}{100} = ?\)`,
        'number',
        [fmt(discount)],
        `El ${percent}% de una cantidad se calcula multiplicando la cantidad por ${percent}/100.`,
        String.raw`\(${price}\cdot\frac{${percent}}{100}=${fmt(discount)}\) € de descuento.`,
        'calculo_descuento'
      ),
      makeStep(
        2,
        'Resta el descuento al precio original para obtener el precio final.',
        String.raw`\(${price} - ${fmt(discount)} = ?\)`,
        'number',
        [fmt(finalPrice)],
        'El precio final es el precio original menos el descuento.',
        String.raw`\(${price}-${fmt(discount)}=${fmt(finalPrice)}\) € es el precio final del abrigo.`,
        'resta_descuento'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Descuento porcentual en una compra',
      statementLatex: `Un abrigo cuesta ${price} €. En rebajas tiene un descuento del ${percent}%. ¿Cuál es su precio final?`,
      visualSpec: {
        type: 'fraction_bars',
        config: { percent, total: price, part: discount, finalPrice },
      },
      steps,
    };
  }

  if (level === 2) {
    const kgKnown = pick([2, 3, 4, 5]);
    const unitPrice = pick([1.5, 2, 2.5, 3]);
    const kgAsked = pick([5, 6, 7, 8, 10]);
    const totalPrice = kgKnown * unitPrice;
    const result = kgAsked * unitPrice;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Reduce a la unidad: calcula el precio de 1 kg de manzanas.',
        String.raw`\(${fmt(totalPrice)} \div ${kgKnown} = ?\)`,
        'number',
        [fmt(unitPrice)],
        'Divide el precio total entre los kilogramos para saber cuánto cuesta 1 kg.',
        String.raw`\(\frac{${fmt(totalPrice)}}{${kgKnown}}=${fmt(unitPrice)}\) € cuesta 1 kg.`,
        'reduccion_unidad'
      ),
      makeStep(
        2,
        `Multiplica el precio de 1 kg por los ${kgAsked} kg pedidos.`,
        String.raw`\(${fmt(unitPrice)}\cdot ${kgAsked} = ?\)`,
        'number',
        [fmt(result)],
        'Como la proporción es directa, al comprar más kilos el precio crece en la misma proporción.',
        String.raw`\(${fmt(unitPrice)}\cdot ${kgAsked}=${fmt(result)}\) € cuestan los ${kgAsked} kg.`,
        'proporcion_directa'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Regla de tres directa',
      statementLatex: `${kgKnown} kg de manzanas cuestan ${fmt(totalPrice)} €. ¿Cuánto cuestan ${kgAsked} kg?`,
      visualSpec: {
        type: 'fraction_bars',
        config: { ratio: { known: [kgKnown, totalPrice], unknown: kgAsked }, result },
      },
      steps,
    };
  }

  if (level === 3) {
    const base = pick([200, 400, 500, 800, 1000]);
    const iva = pick([4, 10, 21]);
    const part = (base * iva) / 100;
    const finalPrice = base + part;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `Calcula el IVA: el ${iva}% de ${base} €.`,
        String.raw`\(${base}\cdot\frac{${iva}}{100} = ?\)`,
        'number',
        [fmt(part)],
        `El ${iva}% de ${base} se obtiene multiplicando por 0,${iva}.`,
        String.raw`\(${base}\cdot 0,${iva} = ${fmt(part)}\) € de IVA.`,
        'calculo_iva'
      ),
      makeStep(
        2,
        'Suma el IVA al precio sin IVA.',
        String.raw`\(${base} + ${fmt(part)} = ?\)`,
        'number',
        [fmt(finalPrice)],
        'El precio final con IVA es el precio original más el impuesto.',
        String.raw`\(${base}+${fmt(part)}=${fmt(finalPrice)}\) € con IVA incluido.`,
        'precio_final'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Aumento porcentual: IVA',
      statementLatex: `Un portátil cuesta ${base} € sin IVA. Si el IVA es del ${iva}%, ¿cuál es su precio final?`,
      visualSpec: {
        type: 'fraction_bars',
        config: { percent: iva, total: base, part, finalPrice },
      },
      steps,
    };
  }

  const grifos = pick([2, 3, 4, 6]);
  const horas = pick([6, 8, 10, 12]);
  const k = grifos * horas;
  const candidates = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24].filter(
    (g) => k % g === 0 && k / g !== horas
  );
  const unknown = pick(candidates);
  const result = k / unknown;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      'Calcula la constante de proporcionalidad inversa: grifos × horas.',
      String.raw`\(k = ${grifos}\cdot ${horas} = ?\)`,
      'number',
      [String(k)],
      'En la proporcionalidad inversa el producto de las dos magnitudes se mantiene constante.',
      String.raw`\(k=${grifos}\cdot ${horas}=${k}\) grifos·horas. El depósito se llena con ${k} "grifos·hora".`,
      'constante_inversa'
    ),
    makeStep(
      2,
      `Divide la constante entre los ${unknown} grifos para obtener el tiempo.`,
      String.raw`\(t = ${k} \div ${unknown} = ?\)`,
      'number',
      [String(result)],
      'Con más grifos el tiempo disminuye: divide la constante entre el nuevo número de grifos.',
      String.raw`\(t=\frac{${k}}{${unknown}}=${result}\) horas. Con ${unknown} grifos se llena en ese tiempo.`,
      'proporcion_inversa'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Proporcionalidad inversa (tipo examen)',
    statementLatex: `${grifos} grifos llenan un depósito en ${horas} horas. ¿Cuánto tardarían ${unknown} grifos en llenarlo?`,
    visualSpec: {
      type: 'fraction_bars',
      config: { inverse: true, pairs: [{ grifos, horas }], unknown, result },
    },
    steps,
  };
}

function generateEcuaciones(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-ecuaciones';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const b = pick([2, 3, 4, 5]);
    const double = 2 * b;
    const independent = b * b;
    const expanded = `x^2+${double}x+${independent}`;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`En la identidad \((a+b)^2 = a^2 + 2ab + b^2\), calcula el doble producto \(2\cdot x\cdot ${b}\) y escribe su coeficiente.`,
        String.raw`\(2\cdot x\cdot ${b} = ?\,x\)`,
        'number',
        [String(double)],
        'El doble producto es 2 multiplicado por el primer término y por el segundo.',
        String.raw`\(2\cdot x\cdot ${b} = ${double}x\), así que el coeficiente del término en \(x\) es ${double}.`,
        'doble_producto'
      ),
      makeStep(
        2,
        'Calcula el término independiente: el cuadrado del segundo término.',
        String.raw`\(${b}^2 = ?\)`,
        'number',
        [String(independent)],
        'El cuadrado del segundo término se suma al final, siempre positivo.',
        String.raw`\(${b}^2=${independent}\).`,
        'termino_independiente'
      ),
      makeStep(
        3,
        String.raw`Escribe el desarrollo completo de \((x+${b})^2\).`,
        String.raw`\((x+${b})^2 = ?\)`,
        'expression',
        [expanded],
        'Une los tres términos: el cuadrado del primero, el doble producto y el cuadrado del segundo.',
        String.raw`\((x+${b})^2 = x^2 + 2\cdot x\cdot ${b} + ${b}^2 = ${expanded}\).`,
        'identidad_notable'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Identidad notable: cuadrado de una suma',
      statementLatex: String.raw`Desarrolla la identidad notable \((x+${b})^2\) usando la representación por áreas del lienzo.`,
      visualSpec: {
        type: 'algebra_area',
        config: { identity: 'square', a: 1, b, expanded },
      },
      steps,
    };
  }

  if (level === 2) {
    const a = pick([2, 3, 4, 5]);
    const c = pick([1, 2, 3, 4]);
    const x = pick([2, 3, 4, 5, 6]);
    const d = a * (x + c);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Aplica la propiedad distributiva y escribe la ecuación sin paréntesis.',
        String.raw`\(${a}(x+${c}) = ${d} \Rightarrow ?\)`,
        'expression',
        [`${a}x+${a * c}=${d}`],
        String.raw`Multiplica el ${a} por cada término del paréntesis: \(${a}\cdot x\) y \(${a}\cdot ${c}\).`,
        String.raw`\(${a}\cdot x + ${a}\cdot ${c} = ${a}x+${a * c}\), de modo que \(${a}x+${a * c}=${d}\).`,
        'propiedad_distributiva'
      ),
      makeStep(
        2,
        `Pasa el ${a * c} al otro miembro restando.`,
        String.raw`\(${a}x = ${d} - ${a * c} \Rightarrow ?\)`,
        'expression',
        [`${a}x=${a * x}`],
        'Lo que suma en un miembro pasa restando al otro.',
        String.raw`\(${a}x=${d}-${a * c}\), es decir \(${a}x=${a * x}\).`,
        'transposicion_terminos'
      ),
      makeStep(
        3,
        String.raw`Despeja \(x\) dividiendo los dos miembros entre ${a}.`,
        String.raw`\(x = ${a * x} \div ${a} = ?\)`,
        'number',
        [String(x)],
        String.raw`El ${a} multiplica a \(x\); para despejar divide ambos miembros entre ${a}.`,
        String.raw`\(x=\frac{${a * x}}{${a}}=${x}\). Comprobación: \(${a}(${x}+${c})=${a}\cdot ${x + c}=${d}\).`,
        'despejar_incognita'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Ecuación de primer grado con paréntesis',
      statementLatex: String.raw`Resuelve la ecuación \(${a}(x+${c})=${d}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { left: { m: a, n: a * c }, right: { m: 0, n: d }, solutionX: x },
      },
      steps,
    };
  }

  if (level === 3) {
    const { a, b, p, q, x0 } = pick([
      { a: 2, b: 3, p: 1, q: 3, x0: 15 },
      { a: 2, b: 3, p: 1, q: 3, x0: 9 },
      { a: 2, b: 3, p: 1, q: 1, x0: 7 },
      { a: 2, b: 3, p: 2, q: 2, x0: 8 },
      { a: 2, b: 3, p: 3, q: 1, x0: 7 },
      { a: 3, b: 2, p: 2, q: 1, x0: 1 },
      { a: 3, b: 2, p: 2, q: 2, x0: 4 },
      { a: 3, b: 2, p: 3, q: 1, x0: 3 },
      { a: 3, b: 2, p: 3, q: 2, x0: 6 },
    ]);
    const common = a * b;
    const r = (b * (x0 + p) - a * (x0 - q)) / common;
    const coef = b - a;
    const mid = b * p + a * q;
    const rhs = common * r;
    const coefExpr = coef === 1 ? `x+${mid}` : `-x+${mid}`;
    const xExpr = coef === 1 ? `${rhs} - ${mid}` : `${mid} - ${rhs}`;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        `Calcula el mínimo común múltiplo de los denominadores ${a} y ${b}.`,
        String.raw`\(\mathrm{m.c.m.}(${a},\,${b}) = ?\)`,
        'number',
        [String(common)],
        'Para quitar denominadores necesitas multiplicar toda la ecuación por el m.c.m.',
        String.raw`\(\mathrm{m.c.m.}(${a},${b})=${common}\).`,
        'denominador_comun'
      ),
      makeStep(
        2,
        `Multiplica toda la ecuación por ${common} y escribe la ecuación sin denominadores.`,
        String.raw`\(\frac{x+${p}}{${a}}-\frac{x-${q}}{${b}}=${r} \Rightarrow ?\)`,
        'expression',
        [`${b}(x+${p})-${a}(x-${q})=${rhs}`],
        String.raw`Multiplica cada término por ${common}: \(${common}\cdot\frac{x+${p}}{${a}}=${b}(x+${p})\) y \(${common}\cdot\frac{x-${q}}{${b}}=${a}(x-${q})\).`,
        String.raw`\(${common}\cdot\frac{x+${p}}{${a}}-${common}\cdot\frac{x-${q}}{${b}}=${common}\cdot ${r} \Rightarrow ${b}(x+${p})-${a}(x-${q})=${rhs}\).`,
        'quitar_denominadores'
      ),
      makeStep(
        3,
        'Desarrolla con cuidado el signo menos delante del paréntesis y simplifica.',
        String.raw`\(${b}(x+${p})-${a}(x-${q})=${rhs} \Rightarrow ?\)`,
        'expression',
        [`${coefExpr}=${rhs}`],
        String.raw`El signo menos cambia el signo de todos los términos del paréntesis: \(-${a}(x-${q}) = -${a}x+${a * q}\).`,
        String.raw`\(${b}x+${b * p}-${a}x+${a * q}=${rhs} \Rightarrow ${coefExpr}=${rhs}\).`,
        'signo_menos_delante_parentesis'
      ),
      makeStep(
        4,
        String.raw`Despeja \(x\).`,
        String.raw`\(x = ${xExpr} = ?\)`,
        'number',
        [String(x0)],
        'Pasa el término independiente al otro miembro.',
        String.raw`\(x=${xExpr}=${x0}\). Comprobación: \(\frac{${x0 + p}}{${a}}-\frac{${x0 - q}}{${b}}=${r}\).`,
        'despejar_incognita'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Ecuación con denominadores y signo negativo',
      statementLatex: String.raw`Resuelve la ecuación \(\frac{x+${p}}{${a}}-\frac{x-${q}}{${b}}=${r}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { solutionX: x0 },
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
    ...baseExercise(topicId, level, id),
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
      { a: 8, b: 15, h: 17 },
      { a: 6, b: 8, h: 10 },
      { a: 9, b: 12, h: 15 },
    ]);
    const sumSquares = triangle.a * triangle.a + triangle.b * triangle.b;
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
        [String(sumSquares)],
        'Eleva cada cateto al cuadrado y suma los resultados.',
        `\(${triangle.a}^2+${triangle.b}^2=${triangle.a * triangle.a}+${triangle.b * triangle.b}=${sumSquares}\).`,
        'suma_cuadrados'
      ),
      makeStep(
        3,
        'La hipotenusa es la raíz cuadrada de esa suma.',
        String.raw`\(c = \sqrt{${sumSquares}} = ?\)`,
        'number',
        [String(triangle.h)],
        'Busca el número que elevado al cuadrado da la suma anterior.',
        `\(\sqrt{${sumSquares}} = ${triangle.h}\), porque ${triangle.h}^2 = ${triangle.h * triangle.h}.`,
        'raiz_cuadrada'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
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
    const t = pick([
      { h: 13, knownLeg: 5, otherLeg: 12 },
      { h: 17, knownLeg: 8, otherLeg: 15 },
      { h: 15, knownLeg: 9, otherLeg: 12 },
      { h: 25, knownLeg: 7, otherLeg: 24 },
      { h: 10, knownLeg: 6, otherLeg: 8 },
    ]);
    const diff = t.h * t.h - t.knownLeg * t.knownLeg;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`En un triángulo rectángulo la hipotenusa mide ${t.h} m y un cateto ${t.knownLeg} m. Resta los cuadrados: \(${t.h}^2 - ${t.knownLeg}^2\).`,
        String.raw`\(${t.h}^2 - ${t.knownLeg}^2 = ?\)`,
        'number',
        [String(diff)],
        'Cuando se busca un cateto, se resta el cuadrado del cateto conocido al de la hipotenusa.',
        String.raw`\(${t.h}^2-${t.knownLeg}^2=${t.h * t.h}-${t.knownLeg * t.knownLeg}=${diff}\).`,
        'resta_cuadrados'
      ),
      makeStep(
        2,
        'El cateto desconocido es la raíz cuadrada del resultado.',
        String.raw`\(c = \sqrt{${diff}} = ?\)`,
        'number',
        [String(t.otherLeg)],
        'Busca el número que multiplicado por sí mismo da el resultado anterior.',
        String.raw`\(\sqrt{${diff}}=${t.otherLeg}\), porque \(${t.otherLeg}^2=${diff}\). El cateto mide ${t.otherLeg} m.`,
        'raiz_cuadrada'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Pitágoras: calcular un cateto',
      statementLatex: `La hipotenusa de un triángulo rectángulo mide ${t.h} m y un cateto ${t.knownLeg} m. Calcula el otro cateto.`,
      visualSpec: {
        type: 'geometry_triangle',
        config: { type: 'pythagoras', legA: t.knownLeg, legB: t.otherLeg, hypotenuse: t.h, find: 'leg' },
      },
      steps,
    };
  }

  if (level === 3) {
    const t = pick([
      { a: 8, b: 15, h: 17 },
      { a: 5, b: 12, h: 13 },
      { a: 7, b: 24, h: 25 },
      { a: 20, b: 21, h: 29 },
      { a: 9, b: 12, h: 15 },
    ]);
    const a2 = t.a * t.a;
    const b2 = t.b * t.b;
    const sum = a2 + b2;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        'Calcula el cuadrado del primer cateto.',
        String.raw`\(${t.a}^2 = ?\)`,
        'number',
        [String(a2)],
        'Eleva al cuadrado cada cateto por separado antes de sumar.',
        String.raw`\(${t.a}^2=${a2}\).`,
        'cuadrado_cateto'
      ),
      makeStep(
        2,
        'Calcula el cuadrado del segundo cateto.',
        String.raw`\(${t.b}^2 = ?\)`,
        'number',
        [String(b2)],
        String.raw`Recuerda: \(${t.b}\cdot ${t.b} = ${b2}\).`,
        String.raw`\(${t.b}^2=${b2}\).`,
        'cuadrado_cateto'
      ),
      makeStep(
        3,
        'Suma los dos cuadrados.',
        String.raw`\(${a2} + ${b2} = ?\)`,
        'number',
        [String(sum)],
        'La hipotenusa al cuadrado es la suma de los cuadrados de los catetos.',
        String.raw`\(${a2}+${b2}=${sum}\).`,
        'suma_cuadrados'
      ),
      makeStep(
        4,
        'Calcula la hipotenusa como raíz cuadrada del resultado.',
        String.raw`\(c = \sqrt{${sum}} = ?\)`,
        'number',
        [String(t.h)],
        'Busca el número que al cuadrado da el resultado anterior.',
        String.raw`\(\sqrt{${sum}}=${t.h}\), porque \(${t.h}^2=${sum}\).`,
        'raiz_cuadrada'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Pitágoras con números mayores',
      statementLatex: `Los catetos de un triángulo rectángulo miden ${t.a} cm y ${t.b} cm. Calcula la hipotenusa.`,
      visualSpec: {
        type: 'geometry_triangle',
        config: { type: 'pythagoras', legA: t.a, legB: t.b, hypotenuse: t.h, find: 'hypotenuse' },
      },
      steps,
    };
  }

  const ladder = pick([
    { h: 5, base: 3, height: 4 },
    { h: 13, base: 5, height: 12 },
    { h: 17, base: 8, height: 15 },
    { h: 25, base: 7, height: 24 },
  ]);
  const h2 = ladder.h * ladder.h;
  const base2 = ladder.base * ladder.base;
  const diff = h2 - base2;
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      String.raw`Plantea el teorema de Pitágoras con la escalera como hipotenusa: \(${ladder.h}^2 = h^2 + ${ladder.base}^2\). Calcula \(${ladder.h}^2\).`,
      String.raw`\(${ladder.h}^2 = ?\)`,
      'number',
      [String(h2)],
      'La escalera es la hipotenusa del triángulo rectángulo que forma con la pared y el suelo.',
      String.raw`\(${ladder.h}^2=${h2}\). La ecuación queda \(${h2} = h^2 + ${base2}\).`,
      'planteamiento_pitagoras'
    ),
    makeStep(
      2,
      'Calcula el cuadrado de la distancia de la base a la pared.',
      String.raw`\(${ladder.base}^2 = ?\)`,
      'number',
      [String(base2)],
      `La distancia horizontal de ${ladder.base} m es uno de los catetos.`,
      String.raw`\(${ladder.base}^2=${base2}\).`,
      'cuadrado_cateto'
    ),
    makeStep(
      3,
      String.raw`Despeja el cuadrado de la altura: \(h^2 = ${h2} - ${base2}\).`,
      String.raw`\(h^2 = ${h2} - ${base2} = ?\)`,
      'number',
      [String(diff)],
      String.raw`Para despejar \(h^2\) resta el cuadrado del cateto al de la hipotenusa.`,
      String.raw`\(h^2=${h2}-${base2}=${diff}\).`,
      'despejar_cateto'
    ),
    makeStep(
      4,
      String.raw`Calcula la altura \(h\) como raíz cuadrada.`,
      String.raw`\(h = \sqrt{${diff}} = ?\)`,
      'number',
      [String(ladder.height)],
      'La altura es el cateto vertical: raíz cuadrada del resultado.',
      String.raw`\(h=\sqrt{${diff}}=${ladder.height}\) m. La escalera llega a ${ladder.height} m de altura.`,
      'raiz_cuadrada'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Problema compuesto: escalera apoyada (tipo examen)',
    statementLatex:
      `Una escalera de ${ladder.h} m está apoyada en una pared y su base queda a ${ladder.base} m de la pared. ¿A qué altura sobre el suelo llega la escalera?`,
    visualSpec: {
      type: 'geometry_triangle',
      config: { type: 'ladder', hypotenuse: ladder.h, base: ladder.base, height: ladder.height },
    },
    steps,
  };
}

function generateFunciones(level: DifficultyLevel): ExerciseInstance {
  const topicId = 'mat-2eso-funciones';
  const id = exerciseId(topicId, level);

  if (level === 1) {
    const m = pick([1, 2, 3, -2, -3]);
    const n = pick([0, 1, 2, -1]);
    const eq = linStr(m, n);
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`En la recta \(y = ${eq}\), ¿cuánto vale la pendiente \(m\)?`,
        String.raw`\(y = ${eq} \Rightarrow m = ?\)`,
        'number',
        [String(m)],
        String.raw`La pendiente es el número que multiplica a la \(x\).`,
        String.raw`En \(y=${eq}\) el coeficiente de \(x\) es ${m}, así que \(m=${m}\).`,
        'pendiente'
      ),
      makeStep(
        2,
        String.raw`¿Cuánto vale la ordenada en el origen \(n\)?`,
        String.raw`\(y = ${eq} \Rightarrow n = ?\)`,
        'number',
        [String(n)],
        String.raw`La ordenada en el origen es el punto donde la recta corta al eje Y (cuando \(x=0\)).`,
        String.raw`Si \(x=0\), entonces \(y=${n}\). La recta corta al eje Y en \(y=${n}\), así que \(n=${n}\).`,
        'ordenada_origen'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Elementos de la recta',
      statementLatex: String.raw`Dada la recta \(y = ${eq}\), identifica su pendiente y su ordenada en el origen usando la gráfica.`,
      visualSpec: {
        type: 'function_plot',
        config: { m, n },
      },
      steps,
    };
  }

  if (level === 2) {
    const m = pick([2, 3, 4, 5]);
    const n = pick([-2, -1, 1, 2]);
    const x = pick([3, 4, 5, 6]);
    const y = m * x + n;
    const eq = linStr(m, n);
    const sign = n > 0 ? '+' : '-';
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Sustituye \(x=${x}\) en \(y = ${eq}\) y calcula \(${m}\cdot ${x}\).`,
        String.raw`\(${m}\cdot ${x} = ?\)`,
        'number',
        [String(m * x)],
        String.raw`Para calcular \(y\) sustituye la \(x\) por su valor en la fórmula.`,
        String.raw`\(${m}\cdot ${x} = ${m * x}\).`,
        'sustitucion'
      ),
      makeStep(
        2,
        `Termina el cálculo: \(y = ${m * x} ${sign} ${Math.abs(n)}\).`,
        String.raw`\(y = ${m * x} ${sign} ${Math.abs(n)} = ?\)`,
        'number',
        [String(y)],
        'Suma o resta la ordenada en el origen al resultado anterior.',
        String.raw`\(y=${m * x} ${sign} ${Math.abs(n)}=${y}\). El punto \((${x},${y})\) pertenece a la recta.`,
        'calculo_valor'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Calcular la imagen de un punto',
      statementLatex: String.raw`Dada la función \(y = ${eq}\), calcula el valor de \(y\) cuando \(x = ${x}\).`,
      visualSpec: {
        type: 'function_plot',
        config: { m, n, point: { x, y } },
      },
      steps,
    };
  }

  if (level === 3) {
    const m = pick([2, 3]);
    const n = pick([0, 1, 2]);
    const x1 = pick([1, 2]);
    const x2 = x1 + pick([1, 2, 3]);
    const y1 = m * x1 + n;
    const y2 = m * x2 + n;
    const steps: ExerciseStep[] = [
      makeStep(
        1,
        String.raw`Calcula la pendiente con los dos puntos: \(m = \frac{y_2-y_1}{x_2-x_1}\).`,
        String.raw`\(m = \frac{${y2}-${y1}}{${x2}-${x1}} = ?\)`,
        'number',
        [String(m)],
        String.raw`La pendiente es la variación de \(y\) dividida entre la variación de \(x\).`,
        String.raw`\(m=\frac{${y2}-${y1}}{${x2}-${x1}}=\frac{${y2 - y1}}{${x2 - x1}}=${m}\).`,
        'pendiente_dos_puntos'
      ),
      makeStep(
        2,
        String.raw`Calcula la ordenada en el origen con el punto A: \(n = y - mx = ${y1} - ${m}\cdot ${x1}\).`,
        String.raw`\(n = ${y1} - ${m}\cdot ${x1} = ?\)`,
        'number',
        [String(n)],
        String.raw`Sustituye las coordenadas de un punto y la pendiente en \(y = mx + n\) para despejar \(n\).`,
        String.raw`\(n=${y1}-${m * x1}=${n}\).`,
        'ordenada_origen'
      ),
      makeStep(
        3,
        String.raw`Escribe la ecuación de la recta \(y = mx + n\).`,
        String.raw`\(y = ${m}x + ?\)`,
        'expression',
        [linStr(m, n)],
        String.raw`Sustituye \(m\) y \(n\) en la ecuación explícita.`,
        String.raw`\(y=${linStr(m, n)}\). Comprobación con B: \(y=${m}\cdot ${x2}+${n}=${y2}\).`,
        'ecuacion_recta'
      ),
    ];
    return {
      ...baseExercise(topicId, level, id),
      title: 'Ecuación de la recta por dos puntos',
      statementLatex: String.raw`Halla la ecuación de la recta que pasa por los puntos \(A(${x1},${y1})\) y \(B(${x2},${y2})\).`,
      visualSpec: {
        type: 'function_plot',
        config: { points: [{ x: x1, y: y1 }, { x: x2, y: y2 }], m, n },
      },
      steps,
    };
  }

  const base = pick([2, 3, 4]);
  const rate = pick([0.5, 1, 1.5, 2]);
  const trip = pick([10, 12, 15, 20]);
  const cost = Number((rate * trip + base).toFixed(2));
  const steps: ExerciseStep[] = [
    makeStep(
      1,
      'Identifica la pendiente: el coste por cada kilómetro recorrido.',
      String.raw`\(m = ?\)`,
      'number',
      [fmt(rate)],
      'La pendiente es lo que aumenta el coste por cada kilómetro, es decir, la tarifa por km.',
      String.raw`Cada km añade ${fmt(rate)} €, así que \(m=${fmt(rate)}\).`,
      'pendiente_contexto'
    ),
    makeStep(
      2,
      'Identifica la ordenada en el origen: la bajada de bandera.',
      String.raw`\(n = ?\)`,
      'number',
      [String(base)],
      String.raw`La ordenada en el origen es el coste inicial cuando \(x=0\) km.`,
      String.raw`Aunque no recorras distancia, pagas la bajada de bandera: \(n=${base}\).`,
      'ordenada_contexto'
    ),
    makeStep(
      3,
      String.raw`Escribe la función del coste \(y = mx + n\).`,
      String.raw`\(y = ${fmt(rate)}x + ?\)`,
      'expression',
      [linStr(rate, base)],
      'Sustituye la pendiente y la ordenada en la ecuación de la recta.',
      String.raw`\(y=${fmt(rate)}x+${base}\), donde \(x\) son los km y \(y\) el coste en euros.`,
      'ecuacion_recta'
    ),
    makeStep(
      4,
      `Calcula el coste de un trayecto de ${trip} km.`,
      String.raw`\(y = ${fmt(rate)}\cdot ${trip} + ${base} = ?\)`,
      'number',
      [fmt(cost)],
      String.raw`Sustituye \(x=${trip}\) en la función del coste.`,
      String.raw`\(y=${fmt(rate)}\cdot ${trip}+${base}=${fmt(rate * trip)}+${base}=${fmt(cost)}\) €.`,
      'calculo_valor'
    ),
  ];
  return {
    ...baseExercise(topicId, level, id),
    title: 'Función lineal en un contexto real (tipo examen)',
    statementLatex:
      String.raw`Un taxi cobra ${base} € de bajada de bandera y ${fmt(rate)} € por kilómetro. Escribe la función del coste \(y\) según los km \(x\) y calcula cuánto cuesta un trayecto de ${trip} km.`,
    visualSpec: {
      type: 'function_plot',
      config: { m: rate, n: base, point: { x: trip, y: cost } },
    },
    steps,
  };
}
