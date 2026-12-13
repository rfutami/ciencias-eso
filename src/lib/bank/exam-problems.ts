import { DifficultyLevel, ExerciseInstance } from '@/types/exercise';
import { baseExercise, makeStep } from '@/lib/generators/helpers';

const mat2EsoEcuaciones: ExerciseInstance = {
  ...baseExercise('mat-2eso-ecuaciones', 4, 'bank-mat-2eso-ecuaciones-4-a', 'bank'),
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
  ...baseExercise('mat-2eso-geometria', 4, 'bank-mat-2eso-geometria-4-a', 'bank'),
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
  ...baseExercise('mat-1bach-derivadas', 4, 'bank-mat-1bach-derivadas-4-a', 'bank'),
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
  ...baseExercise('mat-1bach-limites', 4, 'bank-mat-1bach-limites-4-a', 'bank'),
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
  ...baseExercise('fyq-1bach-cinematica', 4, 'bank-fyq-1bach-cinematica-4-a', 'bank'),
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
  ...baseExercise('fyq-1bach-estequiometria', 4, 'bank-fyq-1bach-estequiometria-4-a', 'bank'),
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

const numerosAutobusesMcm: ExerciseInstance = {
  ...baseExercise('mat-2eso-numeros', 4, 'bank-mat-2eso-numeros-4-a', 'bank'),
  title: 'Los autobuses que coinciden (tipo examen)',
  statementLatex:
    'Un autobús de la línea A pasa cada 40 minutos y otro de la línea B pasa cada 25 minutos. Si ambos coinciden en la parada a las 8:00, ¿cuánto tiempo pasará hasta que vuelvan a coincidir? ¿A qué hora será?',
  visualSpec: {
    type: 'divisibility',
    config: { mode: 'multiples', values: [40, 25], lcm: 200, unit: 'min' },
  },
  steps: [
    makeStep(
      1,
      'Calcula el m.c.m. de 40 y 25: es el menor número de minutos que es múltiplo de los dos.',
      String.raw`\(\mathrm{m.c.m.}(40,\,25) = ?\)`,
      'number',
      ['200'],
      'Descompón en factores primos: 40 = 2³·5 y 25 = 5². El m.c.m. toma cada factor con el mayor exponente.',
      String.raw`\(40=2^3\cdot 5\) y \(25=5^2\), luego \(\mathrm{m.c.m.}(40,25)=2^3\cdot 5^2=200\) minutos.`,
      'calculo_mcm'
    ),
    makeStep(
      2,
      'Expresa 200 minutos en horas y minutos.',
      String.raw`\(200\ \mathrm{min} = ?\)`,
      'multi_value',
      ['3;20'],
      'Cada hora tiene 60 minutos: divide 200 entre 60 y el resto son los minutos sobrantes.',
      String.raw`\(200=3\cdot 60+20\), es decir, 3 h y 20 min. Volverán a coincidir a las 11:20.`,
      'interpretacion_tiempo'
    ),
  ],
};

const numerosSemaforosMcm: ExerciseInstance = {
  ...baseExercise('mat-2eso-numeros', 4, 'bank-mat-2eso-numeros-4-b', 'bank'),
  title: 'Semáforos sincronizados (tipo examen)',
  statementLatex:
    'Dos semáforos parpadean cada 12 segundos y cada 18 segundos. Si en este momento parpadean a la vez, ¿cuántos segundos pasarán hasta que vuelvan a coincidir?',
  visualSpec: {
    type: 'divisibility',
    config: { mode: 'multiples', values: [12, 18], lcm: 36, unit: 's' },
  },
  steps: [
    makeStep(
      1,
      'Calcula el m.c.m. de 12 y 18.',
      String.raw`\(\mathrm{m.c.m.}(12,\,18) = ?\)`,
      'number',
      ['36'],
      'Escribe los múltiplos de 12 y de 18 hasta encontrar el primero que comparten.',
      String.raw`\(12=2^2\cdot 3\) y \(18=2\cdot 3^2\), luego \(\mathrm{m.c.m.}(12,18)=2^2\cdot 3^2=36\) segundos.`,
      'calculo_mcm'
    ),
    makeStep(
      2,
      'En esos 36 segundos, ¿cuántas veces parpadea el semáforo que va cada 12 segundos?',
      String.raw`\(36 \div 12 = ?\)`,
      'number',
      ['3'],
      'Divide el tiempo total entre el intervalo del semáforo.',
      String.raw`\(36\div 12=3\) parpadeos del primero.`,
      'conteo_mcm'
    ),
    makeStep(
      3,
      '¿Y el que va cada 18 segundos?',
      String.raw`\(36 \div 18 = ?\)`,
      'number',
      ['2'],
      'Divide el tiempo total entre el intervalo del segundo semáforo.',
      String.raw`\(36\div 18=2\) parpadeos del segundo.`,
      'conteo_mcm'
    ),
  ],
};

const numerosCampanasMcm: ExerciseInstance = {
  ...baseExercise('mat-2eso-numeros', 4, 'bank-mat-2eso-numeros-4-c', 'bank'),
  title: 'Las campanas (tipo examen)',
  statementLatex:
    'Dos campanas suenan cada 18 minutos y cada 24 minutos. Si acaban de sonar juntas, ¿cuánto tardarán en volver a sonar a la vez?',
  visualSpec: {
    type: 'divisibility',
    config: { mode: 'multiples', values: [18, 24], lcm: 72, unit: 'min' },
  },
  steps: [
    makeStep(
      1,
      'Calcula el m.c.m. de 18 y 24.',
      String.raw`\(\mathrm{m.c.m.}(18,\,24) = ?\)`,
      'number',
      ['72'],
      'Descompón: 18 = 2·3² y 24 = 2³·3. Toma cada factor con el mayor exponente.',
      String.raw`\(\mathrm{m.c.m.}(18,24)=2^3\cdot 3^2=72\) minutos.`,
      'calculo_mcm'
    ),
    makeStep(
      2,
      'Expresa 72 minutos en horas y minutos.',
      String.raw`\(72\ \mathrm{min} = ?\)`,
      'multi_value',
      ['1;12'],
      'Una hora son 60 minutos; el resto son los minutos adicionales.',
      String.raw`\(72=1\cdot 60+12\), es decir, 1 h y 12 min. Volverán a sonar juntas al cabo de 1 h 12 min.`,
      'interpretacion_tiempo'
    ),
  ],
};

const numerosCintasMcd: ExerciseInstance = {
  ...baseExercise('mat-2eso-numeros', 4, 'bank-mat-2eso-numeros-4-d', 'bank'),
  title: 'Cortar cintas en trozos iguales (tipo examen)',
  statementLatex:
    'Se quieren cortar una cinta de 48 cm y otra de 36 cm en trozos iguales y lo más largos posible, sin que sobre nada. ¿Cuánto medirá cada trozo?',
  visualSpec: {
    type: 'divisibility',
    config: { mode: 'segments', lengths: [48, 36], gcd: 12, counts: [4, 3], unit: 'cm' },
  },
  steps: [
    makeStep(
      1,
      'Calcula el m.c.d. de 48 y 36.',
      String.raw`\(\mathrm{m.c.d.}(48,\,36) = ?\)`,
      'number',
      ['12'],
      'Descompón en factores primos y toma los factores comunes con el menor exponente.',
      String.raw`\(48=2^4\cdot 3\) y \(36=2^2\cdot 3^2\), luego \(\mathrm{m.c.d.}(48,36)=2^2\cdot 3=12\) cm.`,
      'calculo_mcd'
    ),
    makeStep(
      2,
      '¿Cuántos trozos salen de la cinta de 48 cm y de la de 36 cm?',
      String.raw`\(48 \div 12,\quad 36 \div 12\)`,
      'multi_value',
      ['4;3'],
      'Divide cada longitud entre el tamaño de cada trozo.',
      String.raw`\(48\div 12=4\) trozos y \(36\div 12=3\) trozos.`,
      'reparto_trozos'
    ),
    makeStep(
      3,
      '¿Cuántos trozos se obtienen en total?',
      String.raw`\(4 + 3 = ?\)`,
      'number',
      ['7'],
      'Suma los trozos de las dos cintas.',
      String.raw`\(4+3=7\) trozos en total.`,
      'total_trozos'
    ),
  ],
};

const numerosRepartoMcd: ExerciseInstance = {
  ...baseExercise('mat-2eso-numeros', 4, 'bank-mat-2eso-numeros-4-e', 'bank'),
  title: 'Reparto en grupos iguales (tipo examen)',
  statementLatex:
    'En un colegio hay 120 chicos y 80 chicas. Se quieren formar grupos iguales lo más numerosos posible, sin mezclar chicos y chicas. ¿Cuántos alumnos tendrá cada grupo?',
  visualSpec: {
    type: 'divisibility',
    config: { mode: 'segments', lengths: [120, 80], gcd: 40, counts: [3, 2], unit: 'alumnos' },
  },
  steps: [
    makeStep(
      1,
      'Calcula el m.c.d. de 120 y 80.',
      String.raw`\(\mathrm{m.c.d.}(120,\,80) = ?\)`,
      'number',
      ['40'],
      'Descompón: 120 = 2³·3·5 y 80 = 2⁴·5. Toma los factores comunes con el menor exponente.',
      String.raw`\(\mathrm{m.c.d.}(120,80)=2^3\cdot 5=40\) alumnos por grupo.`,
      'calculo_mcd'
    ),
    makeStep(
      2,
      '¿Cuántos grupos de chicos y cuántos de chicas se forman?',
      String.raw`\(120 \div 40,\quad 80 \div 40\)`,
      'multi_value',
      ['3;2'],
      'Divide el número de chicos y de chicas entre el tamaño de cada grupo.',
      String.raw`\(120\div 40=3\) grupos de chicos y \(80\div 40=2\) grupos de chicas.`,
      'reparto_grupos'
    ),
    makeStep(
      3,
      '¿Cuántos grupos hay en total?',
      String.raw`\(3 + 2 = ?\)`,
      'number',
      ['5'],
      'Suma los grupos de chicos y de chicas.',
      String.raw`\(3+2=5\) grupos en total.`,
      'total_grupos'
    ),
  ],
};

const numerosCartonMcd: ExerciseInstance = {
  ...baseExercise('mat-2eso-numeros', 4, 'bank-mat-2eso-numeros-4-f', 'bank'),
  title: 'Cuadrados en un cartón (tipo examen)',
  statementLatex:
    'Un cartón mide 60 cm de largo y 45 cm de ancho. Se quiere dividir en cuadrados iguales lo más grandes posible, sin desperdiciar cartón. ¿Cuánto medirá el lado de cada cuadrado?',
  visualSpec: {
    type: 'divisibility',
    config: { mode: 'segments', lengths: [60, 45], gcd: 15, counts: [4, 3], unit: 'cm' },
  },
  steps: [
    makeStep(
      1,
      'Calcula el m.c.d. de 60 y 45.',
      String.raw`\(\mathrm{m.c.d.}(60,\,45) = ?\)`,
      'number',
      ['15'],
      'Descompón: 60 = 2²·3·5 y 45 = 3²·5. Toma los factores comunes con el menor exponente.',
      String.raw`\(\mathrm{m.c.d.}(60,45)=3\cdot 5=15\) cm de lado.`,
      'calculo_mcd'
    ),
    makeStep(
      2,
      '¿Cuántos cuadrados habrá a lo largo y cuántos a lo ancho?',
      String.raw`\(60 \div 15,\quad 45 \div 15\)`,
      'multi_value',
      ['4;3'],
      'Divide cada dimensión entre el lado del cuadrado.',
      String.raw`\(60\div 15=4\) cuadrados a lo largo y \(45\div 15=3\) a lo ancho.`,
      'reparto_cuadrados'
    ),
    makeStep(
      3,
      '¿Cuántos cuadrados salen en total?',
      String.raw`\(4 \cdot 3 = ?\)`,
      'number',
      ['12'],
      'Multiplica los cuadrados de cada fila por los de cada columna.',
      String.raw`\(4\cdot 3=12\) cuadrados en total.`,
      'total_cuadrados'
    ),
  ],
};

const numerosAutobusesMcmBase: ExerciseInstance = {
  ...baseExercise('mat-2eso-numeros', 3, 'bank-mat-2eso-numeros-3-a', 'bank'),
  title: 'Autobuses cada 6 y 8 minutos',
  statementLatex:
    'Un autobús pasa cada 6 minutos y otro cada 8 minutos. Si coinciden a las 9:00, ¿cuántos minutos pasarán hasta que vuelvan a coincidir?',
  visualSpec: {
    type: 'divisibility',
    config: { mode: 'multiples', values: [6, 8], lcm: 24, unit: 'min' },
  },
  steps: [
    makeStep(
      1,
      'Calcula el m.c.m. de 6 y 8.',
      String.raw`\(\mathrm{m.c.m.}(6,\,8) = ?\)`,
      'number',
      ['24'],
      'Escribe los múltiplos de 6 y de 8 hasta encontrar el primero que coincide.',
      String.raw`Múltiplos de 6: 6, 12, 18, 24…; de 8: 8, 16, 24… El menor común es 24 minutos.`,
      'calculo_mcm'
    ),
    makeStep(
      2,
      'En esos 24 minutos, ¿cuántas salidas hace el autobús que pasa cada 6 minutos?',
      String.raw`\(24 \div 6 = ?\)`,
      'number',
      ['4'],
      'Divide el tiempo total entre el intervalo del autobús.',
      String.raw`\(24\div 6=4\) salidas.`,
      'conteo_mcm'
    ),
  ],
};

const numerosListonesMcdBase: ExerciseInstance = {
  ...baseExercise('mat-2eso-numeros', 3, 'bank-mat-2eso-numeros-3-b', 'bank'),
  title: 'Listones en trozos iguales',
  statementLatex:
    'Se cortan dos listones de 18 cm y 12 cm en trozos iguales lo más largos posible, sin que sobre nada. ¿Cuánto medirá cada trozo?',
  visualSpec: {
    type: 'divisibility',
    config: { mode: 'segments', lengths: [18, 12], gcd: 6, counts: [3, 2], unit: 'cm' },
  },
  steps: [
    makeStep(
      1,
      'Calcula el m.c.d. de 18 y 12.',
      String.raw`\(\mathrm{m.c.d.}(18,\,12) = ?\)`,
      'number',
      ['6'],
      'Busca el mayor número que divide a la vez a 18 y a 12.',
      String.raw`Los divisores comunes de 18 y 12 son 1, 2, 3 y 6; el mayor es 6 cm.`,
      'calculo_mcd'
    ),
    makeStep(
      2,
      '¿Cuántos trozos salen de cada listón?',
      String.raw`\(18 \div 6,\quad 12 \div 6\)`,
      'multi_value',
      ['3;2'],
      'Divide cada longitud entre el tamaño de cada trozo.',
      String.raw`\(18\div 6=3\) trozos y \(12\div 6=2\) trozos.`,
      'reparto_trozos'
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
  numerosAutobusesMcm,
  numerosSemaforosMcm,
  numerosCampanasMcm,
  numerosCintasMcd,
  numerosRepartoMcd,
  numerosCartonMcd,
  numerosAutobusesMcmBase,
  numerosListonesMcdBase,
];

export function countExamProblems(topicId: string, level: DifficultyLevel): number {
  return EXAM_PROBLEMS.filter((problem) => problem.topicId === topicId && problem.level === level).length;
}

export function prefersBankProblem(topicId: string, level: DifficultyLevel): boolean {
  return level === 4 && countExamProblems(topicId, level) >= 2;
}

export function pickExamProblem(topicId: string, level: DifficultyLevel): ExerciseInstance | undefined {
  const matches = EXAM_PROBLEMS.filter((problem) => problem.topicId === topicId && problem.level === level);
  if (matches.length === 0) return undefined;
  return matches[Math.floor(Math.random() * matches.length)];
}

export function getExamProblem(topicId: string, level: DifficultyLevel): ExerciseInstance | undefined {
  return pickExamProblem(topicId, level);
}
