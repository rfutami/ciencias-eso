# Especificación de Diseño: Plataforma Interactiva de Ciencias: Matemáticas (2º ESO y 1º Bach) y Física y Química (1º Bach)

**Fecha:** 2026-12-06  
**Propósito:** Aplicación web privada familiar para el estudio interactivo y visual de Matemáticas y Física y Química con resolución paso a paso, validación de unidades S.I., seguimiento parental y catálogo híbrido ilimitado.

---

## 1. Visión General y Alcance

La aplicación permite a dos estudiantes (**2º de ESO** y **1º de Bachillerato de Ciencias**) practicar matemáticas mediante ejercicios divididos en pasos interactivos sincronizados con representaciones visuales (gráficas de funciones, geometría, vectores, fracciones), mientras el padre/administrador dispone de un panel para monitorizar el progreso, detectar en qué pasos concretos se atascan y asignar "Misiones" (deberes o preparación de exámenes).

### Estrategia de Fases (Descomposición en Sub-proyectos)
Dado que el catálogo completo abarca dos cursos académicos enteros, el sistema se diseña con una arquitectura modular desacoplada:
1. **Fase 1 (Core MVP + Catálogo Inicial Funcional):**
   - Autenticación privada familiar (Padre + Hijo 2º ESO + Hijo 1º Bachillerato).
   - Dashboard de Alumno (Misiones asignadas, progreso por niveles 1-4 con estrellas y acceso libre).
   - Panel del Padre (Actividad diaria, detector de pasos con fallos y asignador de misiones).
   - **Motor de Estudio Interactivo Paso a Paso** con teclado matemático rápido, pistas graduales y **Lienzo Visual Sincronizado** (gráficas 2D, geometría y fracciones).
   - **Catálogo Semilla Completo** con al menos 1 generador paramétrico y problemas de examen para cada uno de los 5 bloques de 2º ESO y los 5 bloques de 1º Bachillerato Ciencias.
2. **Fase 2 (Expansión de Subtemas y Asistente de Creación):**
   - Ampliación progresiva de generadores paramétricos por subtema y herramienta en el panel del padre para importar lotes de problemas de examen en JSON.

---

## 2. Arquitectura Técnica

- **Frontend y Framework:** **Next.js (App Router) + React + TypeScript + Tailwind CSS**.
- **Renderizado Matemático:** **KaTeX** para fórmulas tipográficas instantáneas.
- **Motor Visual Interactivo:** Componentes SVG/Canvas reactivos (**Mafs** para coordenadas cartesianas, funciones, derivadas, asíntotas y vectores + componentes SVG a medida para triángulos, Pitágoras, circunferencia goniométrica y barras de fracciones).
- **Base de Datos y Autenticación:** **Supabase** (PostgreSQL + Supabase Auth) con modo de demostración/fallback local en SQLite/LocalStorage para desarrollo local inmediato sin depender de conexión externa inicial.
- **Hosting y Dominio:** **Vercel** (capa gratuita conectada a dominio personalizado).

---

## 3. Roles, Usuarios y Flujo de Navegación

### 3.1. Perfiles Privados
- Acceso cerrado mediante login (correo/contraseña o selección rápida de perfil familiar con PIN/contraseña).
- **3 perfiles preconfigurados:**
  1. **Alumno 2º ESO** (curso por defecto: `2ESO`, con posibilidad de explorar `1BACH`).
  2. **Alumno 1º Bachillerato Ciencias** (curso por defecto: `1BACH`, con posibilidad de repasar `2ESO`).
  3. **Padre / Administrador** (acceso al Panel de Control y vista previa de cualquier ejercicio).

### 3.2. Dashboard del Alumno
- **Cabecera de motivación:** Estrellas totales acumuladas y racha de días practicando.
- **Bloque "Misiones de Papá":** Tareas prioritarias asignadas por el padre con fecha objetivo y barra de progreso (ej. *"5 ejercicios de Ecuaciones de 2º Grado - Nivel 3"*).
- **Catálogo por Bloques y Niveles (Combinación Libre + Maestría):**
  - Cada bloque muestra sus temas y 4 niveles de dificultad:
    - **Nivel 1 (Base Visual):** Comprensión conceptual apoyada en el gráfico.
    - **Nivel 2 (Mecánica):** Agilidad de cálculo y despeje paso a paso.
    - **Nivel 3 (Avanzado):** Operaciones combinadas y casos especiales.
    - **Nivel 4 (Tipo Examen):** Problemas completos de evaluación real.
  - Todos los niveles están **abiertos** (sin bloqueo rígido por si tienen examen mañana), pero completalos sin pedir la solución final otorga la **Estrella del Nivel (⭐)**.

### 3.3. Panel del Padre (Administrador)
- **Tarjetas de Resumen por Hijo:** Tiempo de estudio hoy/semana, ejercicios completados y porcentaje de acierto al primer intento.
- **Radar de Atascos por Paso:** Lista los conceptos o pasos específicos donde el alumno ha fallado o ha tenido que abrir la explicación del paso (ej. *"Fallo frecuente en Paso 2: quitar denominadores con signo menos delante"*).
- **Gestor de Misiones:** Formulario rápido para seleccionar Hijo + Tema + Nivel + Número de ejercicios + Nota opcional (ej. *"Repaso para el examen del jueves"*).

---

## 4. El Motor de Estudio Interactivo (Pantalla de Ejercicio)

La pantalla de resolución se divide en dos paneles sincronizados:

### 4.1. Panel Izquierdo: Lienzo Visual Sincronizado (`VisualCanvas`)
Recibe el tipo de visualización (`function_plot`, `geometry_triangle`, `trigonometry_circle`, `vector_plane`, `fraction_bars`) y el índice del paso actual (`currentStepIndex`):
- A medida que el alumno resuelve pasos a la derecha, el gráfico resalta o añade elementos visuales (ej. muestra las raíces `x₁, x₂` al resolver la ecuación, dibuja la recta tangente al calcular la derivada `f'(x₀)`, o descompone el triángulo rectángulo en Pitágoras).
- Incluye controles interactivos cuando aplica (zoom, deslizador de punto `x₀` o inspección de coordenadas).

### 4.2. Panel Derecho: Resolución Guiada Paso a Paso (`StepSolver`)
Un ejercicio se compone de una lista ordenada de `Steps` (normalmente entre 2 y 4 pasos):
1. **Estado de los pasos:**
   - **Completados:** Marcados en verde con la expresión matemática resuelta.
   - **Paso Activo:** Muestra la instrucción del escalón actual, los campos de entrada estructurados y la barra de herramientas.
   - **Pasos Futuros:** Bloqueados visualmente hasta resolver el paso activo.
2. **Entrada Matemática Amigable (`MathInputBar`):**
   - Soporta respuestas numéricas, algebraicas simplificadas, múltiples raíces (`x₁`, `x₂`) o selección de planteamiento.
   - Incluye botones rápidos (`a/b`, `√`, `x²`, `π`, `±`, `∞`) y validación tolerante a espacios o formatos equivalentes (ej. `1/2` o `0.5` cuando proceda).
3. **Sistema de Ayuda Gradual en 2 Niveles:**
   - **Botón "💡 Pista":** Muestra un consejo conceptual sin regalar el resultado (ej. *"Para eliminar el denominador, multiplica todos los términos por el m.c.m. que es 6"*).
   - **Botón "📖 Ver explicación de este paso":** Despliega el desarrollo detallado del paso actual, rellena la respuesta correcta para que el alumno no se quede bloqueado y le permite intentar por sí mismo el siguiente paso (registrando en las métricas del padre que ese paso requirió ayuda).

---

## 5. Modelo de Datos y Esquema del Catálogo Híbrido

### 5.1. Contrato Universal de Ejercicio (`ExerciseInstance`)
Tanto los **Generadores Paramétricos** (en código TypeScript) como el **Banco de Problemas Estáticos** (en base de datos Supabase) devuelven exactamente la misma estructura JSON:

```typescript
export interface ExerciseInstance {
  id: string;
  courseId: '2ESO' | '1BACH';
  blockId: string;
  topicId: string;
  level: 1 | 2 | 3 | 4;
  source: 'generator' | 'bank';
  title: string;
  statementLatex: string; // Enunciado con soporte texto + LaTeX
  visualSpec: {
    type: 'function_plot' | 'geometry_triangle' | 'trig_circle' | 'vector_plane' | 'fraction_bars' | 'algebra_area';
    config: Record<string, any>; // Ecuaciones, puntos, vectores, lados a renderizar por cada paso
  };
  steps: Array<{
    stepNumber: number;
    instruction: string;
    expressionTemplateLatex: string;
    inputType: 'number' | 'expression' | 'multi_value' | 'choice';
    expectedAnswers: string[]; // Respuestas equivalentes válidas
    unit?: string;
    hintLatex: string;         // Pista conceptual
    explanationLatex: string;  // Guía detallada de resolución del paso
    errorTag: string;          // Etiqueta para el radar del padre (ej. "signo_menos_fraccion")
  }>;
}
```

### 5.2. Catálogo Curricular Inicial

#### Curso: 2º de ESO (`2ESO`)
1. **Bloque 1: Números, Fracciones y Potencias** (Operaciones combinadas con fracciones, potencias, raíces, barra visual de fracciones).
2. **Bloque 2: Proporcionalidad y Porcentajes** (Regla de tres directa/inversa, aumentos y descuentos porcentuales).
3. **Bloque 3: Álgebra y Ecuaciones** (Identidades notables como áreas, ecuaciones de 1er grado con denominadores, ecuaciones de 2º grado completas/incompletas, sistemas 2x2 con corte gráfico de rectas).
4. **Bloque 4: Geometría (Pitágoras, Tales y Volúmenes)** (Cálculo visual de hipotenusa/cateto, figuras semejantes, áreas y volúmenes).
5. **Bloque 5: Funciones Lineales y Estadística** (Pendiente `m` y ordenada `n` en `y = mx + n`, representación gráfica, media/mediana/moda).

#### Curso: 1º de Bachillerato de Ciencias (`1BACH` - Matemáticas I)
1. **Bloque 1: Álgebra, Reales y Números Complejos** (Logaritmos, ecuaciones exponenciales, factorización/Ruffini, números complejos en forma binómica y polar en el plano de Argand).
2. **Bloque 2: Trigonometría** (Razones en la circunferencia goniométrica, identidades, ecuaciones trigonométricas, teorema del seno y del coseno).
3. **Bloque 3: Geometría Analítica y Vectores** (Módulo, producto escalar, ángulo entre vectores, ecuaciones de la recta: vectorial, paramétrica, continua, explícita, distancias).
4. **Bloque 4: Funciones, Límites y Continuidad** (Dominios, límites con indeterminación `0/0` y `∞/∞`, asíntotas verticales, horizontales y oblicuas en gráfica).
5. **Bloque 5: Derivadas y Aplicaciones** (Reglas de derivación, regla de la cadena, ecuación de la recta tangente visualizada sobre la curva, máximos/mínimos y optimización).

#### Curso: 1º de Bachillerato de Ciencias (`1BACH` - Física y Química)
1. **Bloque 1: Formulación y Nomenclatura (Inorgánica y Orgánica)** (Óxidos, hidruros, oxoácidos, sales y cadenas carbonadas con grupos funcionales resaltados en `chemistry_structure`).
2. **Bloque 2: Estequiometría, Disoluciones y Gases Ideales** (Ajuste de reacciones, $PV=nRT$, molaridad, reactivo limitante, pureza y rendimiento con barras molares en `chemistry_reaction`).
3. **Bloque 3: Cinemática (MRU, MRUA, Tiro Parabólico y MCU)** (Cruces de móviles, tiro horizontal/parabólico descomponiendo $v_{0x}, v_{0y}$ y movimiento circular con visualización en `kinematics_sim`).
4. **Bloque 4: Dinámica (Leyes de Newton, Planos Inclinados, Poleas y Momento Lineal)** (Diagrama de sólido libre interactivo `free_body_diagram` con descomposición de $\vec{P}$ en ejes rotados $P_x, P_y$, normal, rozamiento, tensión y choques).
5. **Bloque 5: Trabajo, Energía Mecánica y Termoquímica** (Conservación de la energía mecánica con/sin rozamiento, potencia, entalpías de reacción y Ley de Hess en `energy_bars`).

### 5.3. Tablas en Base de Datos (Supabase PostgreSQL)
- `profiles`: `id`, `name`, `role` (`student` | `parent`), `default_course` (`2ESO` | `1BACH`), `stars`, `streak_days`.
- `exercise_bank`: Problemas estáticos de nivel examen almacenados en formato `ExerciseInstance`.
- `attempt_logs`: `id`, `student_id`, `topic_id`, `level`, `completed`, `steps_log` (JSON con aciertos, fallos, pistas usadas y `errorTag`), `duration_seconds`, `created_at`.
- `missions`: `id`, `student_id`, `topic_id`, `level`, `target_count`, `completed_count`, `due_date`, `note`, `status`.

### 5.4. Flujo de Alimentación del Catálogo (4 Vías)
1. **Generadores Paramétricos en TypeScript:** 15 generadores iniciales (5 para Matemáticas 2º ESO, 5 para Matemáticas 1º Bach y 5 para Física y Química 1º Bach) con generación inversa de números limpios.
2. **Lotes Masivos JSON (`seed/exercise-bank.json`):** Problemas complejos de texto y nivel examen precargados y ampliables por lotes mediante CLI.
3. **Ingesta de PDFs/Fotos del Instituto (`scripts/import-exam`):** Flujo para convertir hojas de ejercicios o exámenes reales del profesor en instancias paso a paso `ExerciseInstance` asignables como Misión.
4. **Importador desde Obsidian / Panel del Padre:** Utilidad para importar ejercicios desde notas Markdown en el Vault local de Obsidian o pegando JSON/texto en el panel de administración.

---

## 6. Manejo de Errores y Estrategia de Pruebas

- **Validación Matemática Tolerante:** Normalización de entradas del alumno (eliminación de espacios, cambio de coma decimal `,` por punto `.`, equivalencia de fracciones simplificadas y orden indistinto en raíces `x₁, x₂`).
- **Tests Unitarios de Generadores (Vitest):** Cada generador paramétrico tendrá tests automatizados que verifican que 100 ejecuciones aleatorias producen siempre soluciones finitas, números limpios (enteros o fracciones exactas) y pasos coherentes.
- **Tests de Componentes e Integración:** Verificación del flujo paso a paso, desbloqueo de pistas, registro de errores para el panel del padre y progreso de misiones.
