import { CourseId, DifficultyLevel, SubjectId } from '@/types/exercise';

export interface CurriculumTopic {
  id: string;
  subjectId: SubjectId;
  courseId: CourseId;
  blockId: string;
  name: string;
  description: string;
  levels: DifficultyLevel[];
}

const ALL_LEVELS: DifficultyLevel[] = [1, 2, 3, 4];

export function getTopicMeta(topicId: string): CurriculumTopic | undefined {
  return CURRICULUM_TOPICS.find((t) => t.id === topicId);
}

export const CURRICULUM_TOPICS: CurriculumTopic[] = [
  {
    id: 'mat-2eso-numeros',
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b1-numeros',
    name: 'Números, Fracciones y Potencias',
    description: 'Operaciones combinadas con fracciones, m.c.m., simplificación y potencias.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-2eso-proporcionalidad',
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b2-proporcionalidad',
    name: 'Proporcionalidad y Porcentajes',
    description: 'Regla de tres directa e inversa, descuentos, IVA y porcentajes.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-2eso-ecuaciones',
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b3-algebra',
    name: 'Álgebra, Polinomios y Ecuaciones',
    description: 'Identidades notables, ecuaciones de primer grado y de segundo grado.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-2eso-geometria',
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b4-geometria',
    name: 'Geometría: Pitágoras, Tales y Cuerpos',
    description: 'Teorema de Pitágoras con triángulos rectángulos y problemas reales.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-2eso-funciones',
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b5-funciones',
    name: 'Funciones Lineales',
    description: 'Pendiente y ordenada en el origen de la recta y = mx + n.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-2eso-estadistica',
    subjectId: 'MAT',
    courseId: '2ESO',
    blockId: 'b6-estadistica',
    name: 'Estadística y Probabilidad',
    description:
      'Variables y frecuencias, gráficos, media/mediana/moda/rango y probabilidad con la regla de Laplace.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-1bach-algebra',
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b1-algebra',
    name: 'Álgebra Avanzada, Logaritmos y Complejos',
    description: 'Logaritmos, ecuaciones exponenciales y números complejos.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-1bach-trigonometria',
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b2-trigonometria',
    name: 'Trigonometría',
    description: 'Razones trigonométricas, identidades y resolución de triángulos.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-1bach-vectores',
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b3-vectores',
    name: 'Geometría Analítica y Vectores',
    description: 'Módulo, producto escalar, ángulo entre vectores y ecuación de la recta.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-1bach-limites',
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b4-limites',
    name: 'Funciones, Límites y Continuidad',
    description: 'Indeterminaciones 0/0 por factorización y límites en el infinito.',
    levels: ALL_LEVELS,
  },
  {
    id: 'mat-1bach-derivadas',
    subjectId: 'MAT',
    courseId: '1BACH',
    blockId: 'b5-derivadas',
    name: 'Derivadas y Aplicaciones',
    description: 'Reglas de derivación, regla del producto y recta tangente.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-estructura',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b1-estructura',
    name: 'Estructura de la Materia y Enlace',
    description:
      'Modelos atómicos, tabla periódica, configuración electrónica, isótopos, propiedades periódicas y enlace químico.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-formulacion',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b1-formulacion',
    name: 'Formulación y Nomenclatura',
    description: 'Óxidos, estados de oxidación y fórmulas por cruce de valencias.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-estequiometria',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b2-estequiometria',
    name: 'Estequiometría y Gases Ideales',
    description: 'Moles, masa molar, ecuación de los gases ideales y reactivo limitante.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-reacciones',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b2-reacciones',
    name: 'Reacciones, Mol y Disoluciones',
    description:
      'Leyes ponderales y volumétricas, clasificación de reacciones, mol y Avogadro, disoluciones y molaridad.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-organica',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b3-organica',
    name: 'Química Orgánica',
    description:
      'Grupos funcionales, nomenclatura y formulación de hidrocarburos, compuestos oxigenados y nitrogenados.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-cinematica',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b3-cinematica',
    name: 'Cinemática: MRU, MRUA y Tiro Parabólico',
    description: 'Movimiento rectilíneo, caída libre y descomposición del tiro parabólico.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-circular',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b3-cinematica-ii',
    name: 'Cinemática Circular y Vectorial',
    description:
      'Movimiento circular uniforme, magnitudes angulares, velocidad y aceleración centrípeta y cinemática vectorial.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-dinamica',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b4-dinamica',
    name: 'Dinámica: Leyes de Newton y Plano Inclinado',
    description: 'Leyes de Newton, peso y descomposición de fuerzas en planos inclinados.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-estatica',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b4-estatica',
    name: 'Estática, Gravitación e Impulso',
    description:
      'Composición vectorial de fuerzas, momento de una fuerza, gravitación universal y momento lineal e impulso.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-energia',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b5-energia',
    name: 'Trabajo, Energía y Termoquímica',
    description: 'Energía cinética y potencial, trabajo y conservación de la energía.',
    levels: ALL_LEVELS,
  },
  {
    id: 'fyq-1bach-termodinamica',
    subjectId: 'FYQ',
    courseId: '1BACH',
    blockId: 'b5-energia-ii',
    name: 'Potencia, Rendimiento y Termodinámica',
    description: 'Trabajo y potencia, consumo eléctrico y rendimiento, calor específico y equilibrio térmico.',
    levels: ALL_LEVELS,
  },
];
