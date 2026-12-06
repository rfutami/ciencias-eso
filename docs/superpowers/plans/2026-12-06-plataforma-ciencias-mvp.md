# Plataforma Interactiva de Ciencias (Matemáticas 2º ESO / 1º Bach y Física y Química 1º Bach) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir la aplicación web interactiva familiar para estudiar Matemáticas (2º ESO y 1º Bachillerato Ciencias) y Física y Química (1º Bachillerato) con resolución paso a paso, lienzo visual sincronizado, panel del padre y motor híbrido de ejercicios.

**Architecture:** Aplicación Next.js (App Router) con TypeScript y Tailwind CSS desplegable en Vercel, con persistencia en Supabase (y capa de almacenamiento local integrada para funcionar inmediatamente con o sin credenciales de nube). El motor de estudio utiliza un contrato universal `ExerciseInstance` alimentado por generadores paramétricos (números limpios inversos), banco JSON de problemas de examen e importador de hojas/Obsidian, sincronizando el estado del paso actual con componentes visuales SVG/KaTeX.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, KaTeX, Lucide React, Supabase JS, Vitest + React Testing Library.

---

## Mapa de Estructura de Archivos

```text
/home/rfutami/Proyectos/insti/
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── src/
│   ├── types/
│   │   └── exercise.ts                 # Contrato universal ExerciseInstance, perfiles, misiones y logs
│   ├── lib/
│   │   ├── math-validator.ts           # Validador tolerante de expresiones, fracciones, raíces y unidades S.I.
│   │   ├── curriculum.ts               # Árbol curricular completo (Mates 2º ESO, Mates 1º Bach, FyQ 1º Bach)
│   │   ├── generators/
│   │   │   ├── index.ts                # Registro central de generadores paramétricos
│   │   │   ├── mat-2eso.ts             # Generadores Mates 2º ESO (Fracciones, Ecuaciones 1er/2º grado, Pitágoras, Funciones)
│   │   │   ├── mat-1bach.ts            # Generadores Mates 1º Bach (Complejos/Logaritmos, Trigonometría, Vectores, Límites, Derivadas)
│   │   │   └── fyq-1bach.ts            # Generadores FyQ 1º Bach (Formulación, Estequiometría/Gases, Cinemática, Dinámica Plano Inclinado, Energía)
│   │   ├── bank/
│   │   │   └── exam-problems.ts        # Banco inicial de problemas de examen e importador JSON/Obsidian
│   │   └── store/
│   │       └── family-store.ts         # Persistencia híbrida (Supabase + LocalStorage) para perfiles, misiones y radar de atascos
│   ├── components/
│   │   ├── MathText.tsx                # Renderizador de texto mixto + fórmulas LaTeX con KaTeX
│   │   ├── MathInputBar.tsx            # Input con teclado matemático rápido (a/b, √, x², π, ±) y selector de unidades S.I.
│   │   ├── VisualCanvas.tsx            # Lienzo visual sincronizado (parábolas/tangentes, Pitágoras, circunferencia trig, plano inclinado, barras)
│   │   ├── StepSolver.tsx              # Motor interactivo paso a paso con pistas (💡) y explicaciones (📖)
│   │   ├── StudentDashboard.tsx        # Vista del alumno (Misiones de Papá, estrellas, rachas y catálogo niveles 1-4)
│   │   └── ParentDashboard.tsx         # Panel del padre (Actividad, Radar de Atascos por errorTag, Creador de Misiones e Importador)
│   └── app/
│       ├── layout.tsx
│       ├── page.tsx                    # Selector de perfil familiar + Dashboard principal
│       ├── study/[topicId]/page.tsx    # Pantalla de estudio interactivo dividida (VisualCanvas + StepSolver)
│       └── parent/page.tsx             # Panel de control del padre
└── tests/
    ├── math-validator.test.ts
    ├── generators.test.ts
    └── family-store.test.ts
```

---

### Task 1: Inicialización del Proyecto Next.js, TypeScript, KaTeX y Vitest

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vitest.config.ts`
- Create: `next.config.ts`

- [ ] **Step 1: Inicializar repositorio Git y proyecto Next.js con dependencias de KaTeX y Vitest**

```bash
git init
npm init -y
npm install next react react-dom katex lucide-react @supabase/supabase-js clsx
npm install -D typescript @types/node @types/react @types/react-dom @types/katex tailwindcss @tailwindcss/postcss postcss vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 2: Configurar `vitest.config.ts` y `tsconfig.json`**

Create `vitest.config.ts`:
```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

- [ ] **Step 3: Verificar que Vitest arranca correctamente**

Run: `npx vitest run --passWithNoTests`
Expected: PASS (0 tests)

- [ ] **Step 4: Commit inicial**

```bash
git add .
git commit -m "chore: initialize Next.js, TypeScript, KaTeX and Vitest setup"
```

---

### Task 2: Contrato Universal de Datos (`ExerciseInstance`) y Validador Matemático + Unidades S.I.

**Files:**
- Create: `src/types/exercise.ts`
- Create: `src/lib/math-validator.ts`
- Test: `tests/math-validator.test.ts`

- [ ] **Step 1: Escribir el test de validación matemática y de unidades S.I.**

Create `tests/math-validator.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import { validateStepAnswer, normalizeMathInput } from '@/lib/math-validator';

describe('math-validator', () => {
  it('normaliza espacios, comas decimales y signos', () => {
    expect(normalizeMathInput(' - 3,5 ')).toBe('-3.5');
    expect(normalizeMathInput('x = 4')).toBe('4');
  });

  it('valida equivalencia entre fracciones y decimales exactos', () => {
    expect(validateStepAnswer('1/2', ['0.5', '1/2'])).toBe(true);
    expect(validateStepAnswer('2/4', ['1/2'])).toBe(true);
    expect(validateStepAnswer('0,5', ['1/2'])).toBe(true);
  });

  it('valida múltiples raíces sin importar el orden (ej. x1=-2, x2=3)', () => {
    expect(validateStepAnswer('3, -2', ['-2, 3'], undefined, 'multi_value')).toBe(true);
    expect(validateStepAnswer('-2; 3', ['-2, 3'], undefined, 'multi_value')).toBe(true);
  });

  it('valida respuestas de Física y Química con unidades del S.I.', () => {
    expect(validateStepAnswer('20', ['20'], 'm/s', 'value_with_unit', 'm/s')).toBe(true);
    expect(validateStepAnswer('20', ['20'], 'm/s', 'value_with_unit', 'km/h')).toBe(false);
  });
});
```

- [ ] **Step 2: Ejecutar el test para verificar que falla**

Run: `npx vitest run tests/math-validator.test.ts`
Expected: FAIL with module `@/lib/math-validator` not found.

- [ ] **Step 3: Crear `src/types/exercise.ts` y `src/lib/math-validator.ts`**

Create `src/types/exercise.ts`:
```typescript
export type SubjectId = 'MAT' | 'FYQ';
export type CourseId = '2ESO' | '1BACH';
export type DifficultyLevel = 1 | 2 | 3 | 4;

export type VisualSpecType =
  | 'function_plot'
  | 'geometry_triangle'
  | 'trig_circle'
  | 'vector_plane'
  | 'fraction_bars'
  | 'algebra_area'
  | 'free_body_diagram'
  | 'kinematics_sim'
  | 'chemistry_reaction'
  | 'chemistry_structure'
  | 'energy_bars';

export type StepInputType = 'number' | 'expression' | 'multi_value' | 'choice' | 'value_with_unit';

export interface ExerciseStep {
  stepNumber: number;
  instruction: string;
  expressionTemplateLatex: string;
  inputType: StepInputType;
  choices?: string[];
  expectedAnswers: string[];
  unit?: string;
  unitOptions?: string[];
  hintLatex: string;
  explanationLatex: string;
  errorTag: string;
}

export interface ExerciseInstance {
  id: string;
  subjectId: SubjectId;
  courseId: CourseId;
  blockId: string;
  topicId: string;
  level: DifficultyLevel;
  source: 'generator' | 'bank';
  title: string;
  statementLatex: string;
  visualSpec: {
    type: VisualSpecType;
    config: Record<string, any>;
  };
  steps: ExerciseStep[];
}

export interface StudentProfile {
  id: string;
  name: string;
  role: 'student' | 'parent';
  defaultCourse: CourseId;
  stars: number;
  streakDays: number;
}

export interface Mission {
  id: string;
  studentId: string;
  subjectId: SubjectId;
  courseId: CourseId;
  topicId: string;
  level: DifficultyLevel;
  targetCount: number;
  completedCount: number;
  dueDate: string;
  note: string;
  status: 'pending' | 'completed';
}

export interface StepAttemptRecord {
  stepNumber: number;
  failedAttempts: number;
  usedHint: boolean;
  usedExplanation: boolean;
  errorTag: string;
}

export interface ExerciseAttemptLog {
  id: string;
  studentId: string;
  subjectId: SubjectId;
  courseId: CourseId;
  topicId: string;
  level: DifficultyLevel;
  completed: boolean;
  earnedStar: boolean;
  stepsLog: StepAttemptRecord[];
  durationSeconds: number;
  createdAt: string;
}
```

Create `src/lib/math-validator.ts`:
```typescript
import { StepInputType } from '@/types/exercise';

export function normalizeMathInput(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/^[a-zA-Z₁₂₀]+\s*=\s*/, '')
    .toLowerCase();
}

function parseNumericOrFraction(val: string): number | null {
  const clean = normalizeMathInput(val);
  if (/^-?\d+(\.\d+)?\/\d+(\.\d+)?$/.test(clean)) {
    const [num, den] = clean.split('/').map(Number);
    return den !== 0 ? num / den : null;
  }
  if (/^-?\d+(\.\d+)?$/.test(clean)) {
    return Number(clean);
  }
  return null;
}

export function validateStepAnswer(
  userInput: string,
  expectedAnswers: string[],
  expectedUnit?: string,
  inputType: StepInputType = 'expression',
  userUnit?: string
): boolean {
  if (!userInput || !userInput.trim()) return false;

  if (inputType === 'value_with_unit' && expectedUnit) {
    if (!userUnit || userUnit.trim() !== expectedUnit.trim()) {
      return false;
    }
  }

  if (inputType === 'multi_value') {
    const splitUser = userInput
      .split(/[;,]/)
      .map((s) => normalizeMathInput(s))
      .filter(Boolean)
      .sort();

    return expectedAnswers.some((exp) => {
      const splitExp = exp
        .split(/[;,]/)
        .map((s) => normalizeMathInput(s))
        .filter(Boolean)
        .sort();
      return (
        splitUser.length === splitExp.length &&
        splitUser.every((val, idx) => val === splitExp[idx])
      );
    });
  }

  const normalizedUser = normalizeMathInput(userInput);
  const userNum = parseNumericOrFraction(normalizedUser);

  return expectedAnswers.some((exp) => {
    const normalizedExp = normalizeMathInput(exp);
    if (normalizedUser === normalizedExp) return true;

    const expNum = parseNumericOrFraction(normalizedExp);
    if (userNum !== null && expNum !== null) {
      return Math.abs(userNum - expNum) < 1e-6;
    }
    return false;
  });
}
```

- [ ] **Step 4: Ejecutar los tests para verificar que pasan**

Run: `npx vitest run tests/math-validator.test.ts`
Expected: PASS (4 tests)

- [ ] **Step 5: Commit**

```bash
git add src/types/exercise.ts src/lib/math-validator.ts tests/math-validator.test.ts
git commit -m "feat: add universal ExerciseInstance contract and math/SI unit validator"
```

---

### Task 3: Árbol Curricular y Motor de 15 Generadores Paramétricos (Mates 2º ESO, Mates 1º Bach y FyQ 1º Bach)

**Files:**
- Create: `src/lib/curriculum.ts`
- Create: `src/lib/generators/mat-2eso.ts`
- Create: `src/lib/generators/mat-1bach.ts`
- Create: `src/lib/generators/fyq-1bach.ts`
- Create: `src/lib/generators/index.ts`
- Create: `src/lib/bank/exam-problems.ts`
- Test: `tests/generators.test.ts`

- [ ] **Step 1: Escribir tests de verificación de todos los bloques y generadores**

Create `tests/generators.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import { CURRICULUM_TOPICS } from '@/lib/curriculum';
import { getExerciseForTopic } from '@/lib/generators';
import { validateStepAnswer } from '@/lib/math-validator';

describe('Catálogo Curricular y Generadores Híbridos', () => {
  it('incluye los 15 bloques curriculares (5 Mates 2ESO, 5 Mates 1BACH, 5 FyQ 1BACH)', () => {
    const mat2eso = CURRICULUM_TOPICS.filter((t) => t.courseId === '2ESO' && t.subjectId === 'MAT');
    const mat1bach = CURRICULUM_TOPICS.filter((t) => t.courseId === '1BACH' && t.subjectId === 'MAT');
    const fyq1bach = CURRICULUM_TOPICS.filter((t) => t.courseId === '1BACH' && t.subjectId === 'FYQ');

    expect(mat2eso.length).toBeGreaterThanOrEqual(5);
    expect(mat1bach.length).toBeGreaterThanOrEqual(5);
    expect(fyq1bach.length).toBeGreaterThanOrEqual(5);
  });

  it('genera ejercicios válidos con pasos coherentes y auto-verificables en todos los temas', () => {
    for (const topic of CURRICULUM_TOPICS) {
      for (const level of [1, 2, 3, 4] as const) {
        const ex = getExerciseForTopic(topic.id, level);
        expect(ex.topicId).toBe(topic.id);
        expect(ex.steps.length).toBeGreaterThanOrEqual(2);

        for (const step of ex.steps) {
          expect(step.expectedAnswers.length).toBeGreaterThan(0);
          const firstExpected = step.expectedAnswers[0];
          const isValid = validateStepAnswer(
            firstExpected,
            step.expectedAnswers,
            step.unit,
            step.inputType,
            step.unit
          );
          expect(isValid).toBe(true);
        }
      }
    }
  });
});
```

- [ ] **Step 2: Ejecutar el test para verificar que falla**

Run: `npx vitest run tests/generators.test.ts`
Expected: FAIL with module `@/lib/curriculum` not found.

- [ ] **Step 3: Implementar el currículo completo y los generadores paramétricos + banco de examen**

Create `src/lib/curriculum.ts`, `src/lib/generators/mat-2eso.ts`, `src/lib/generators/mat-1bach.ts`, `src/lib/generators/fyq-1bach.ts`, `src/lib/bank/exam-problems.ts`, and `src/lib/generators/index.ts` covering all 15 blocks with clean-number inverse generation and exam problems.

- [ ] **Step 4: Ejecutar los tests de generadores para verificar que pasan**

Run: `npx vitest run tests/generators.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/lib/ tests/generators.test.ts
git commit -m "feat: implement curriculum and 15 hybrid generators for 2ESO, 1BACH Math and Physics/Chemistry"
```

---

### Task 4: Almacén Familiar (Perfiles, Misiones del Padre y Radar de Atascos por `errorTag`)

**Files:**
- Create: `src/lib/store/family-store.ts`
- Test: `tests/family-store.test.ts`

- [ ] **Step 1: Escribir tests del almacén familiar (misiones, estrellas y detección de atascos)**

Create `tests/family-store.test.ts`:
```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import {
  getInitialFamilyState,
  recordExerciseAttempt,
  createParentMission,
  getStudentBottlenecks,
} from '@/lib/store/family-store';

describe('family-store', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('crea los 3 perfiles familiares por defecto (Hijo 2º ESO, Hijo 1º Bach, Padre)', () => {
    const state = getInitialFamilyState();
    expect(state.profiles).toHaveLength(3);
  });

  it('actualiza el progreso de una misión asignada por el padre y otorga estrellas', () => {
    createParentMission({
      studentId: 'hijo-1bach',
      subjectId: 'FYQ',
      courseId: '1BACH',
      topicId: 'fyq-1bach-dinamica',
      level: 2,
      targetCount: 2,
      dueDate: '2026-12-10',
      note: 'Repaso plano inclinado',
    });

    const updated = recordExerciseAttempt({
      studentId: 'hijo-1bach',
      subjectId: 'FYQ',
      courseId: '1BACH',
      topicId: 'fyq-1bach-dinamica',
      level: 2,
      completed: true,
      earnedStar: true,
      durationSeconds: 95,
      stepsLog: [
        { stepNumber: 1, failedAttempts: 2, usedHint: true, usedExplanation: false, errorTag: 'descomposicion_px_seno' },
      ],
    });

    const mission = updated.missions.find((m) => m.topicId === 'fyq-1bach-dinamica');
    expect(mission?.completedCount).toBe(1);

    const bottlenecks = getStudentBottlenecks('hijo-1bach');
    expect(bottlenecks[0].errorTag).toBe('descomposicion_px_seno');
  });
});
```

- [ ] **Step 2: Ejecutar el test para verificar que falla**

Run: `npx vitest run tests/family-store.test.ts`
Expected: FAIL

- [ ] **Step 3: Implementar `src/lib/store/family-store.ts` con sincronización LocalStorage + cliente Supabase opcional**

- [ ] **Step 4: Ejecutar el test para verificar que pasa**

Run: `npx vitest run tests/family-store.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/lib/store/family-store.ts tests/family-store.test.ts
git commit -m "feat: add family store with parent missions, stars and step bottleneck radar"
```

---

### Task 5: Componentes Visuales Interactivos (`MathText`, `MathInputBar`, `VisualCanvas` y `StepSolver`)

**Files:**
- Create: `src/components/MathText.tsx`
- Create: `src/components/MathInputBar.tsx`
- Create: `src/components/VisualCanvas.tsx`
- Create: `src/components/StepSolver.tsx`

- [ ] **Step 1: Implementar `MathText.tsx` con KaTeX para renderizar fórmulas inline y en bloque**
- [ ] **Step 2: Implementar `MathInputBar.tsx` con teclado rápido (`a/b`, `√`, `x²`, `π`, `±`) y selector de unidades S.I.**
- [ ] **Step 3: Implementar `VisualCanvas.tsx` con soporte sincronizado por paso para parábolas/rectas/tangentes, Pitágoras, circunferencia trigonométrica, plano inclinado con fuerzas ($P, P_x, P_y, N, F_r$), cinemática, barras de fracciones y estequiometría**
- [ ] **Step 4: Implementar `StepSolver.tsx` con desbloqueo secuencial de escalones, botón 💡 Pista, botón 📖 Explicación del paso y registro automático de métricas para el padre**
- [ ] **Step 5: Commit**

```bash
git add src/components/
git commit -m "feat: build synchronized VisualCanvas, StepSolver, MathText and MathInputBar components"
```

---

### Task 6: Dashboards (Alumno y Panel del Padre con Importador) y Rutas de la Aplicación

**Files:**
- Create: `src/components/StudentDashboard.tsx`
- Create: `src/components/ParentDashboard.tsx`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/study/[topicId]/page.tsx`
- Create: `src/app/parent/page.tsx`

- [ ] **Step 1: Implementar `StudentDashboard.tsx` (Selector de asignatura Matemáticas / Física y Química, Misiones de Papá, niveles 1-4 con estrellas y acceso directo)**
- [ ] **Step 2: Implementar `ParentDashboard.tsx` (Resumen por hijo, Radar de Atascos con etiquetas comprensibles, formulario para asignar Misiones e Importador de ejercicios JSON/Obsidian)**
- [ ] **Step 3: Conectar las páginas en `src/app/` y verificar el build de producción**

Run: `npx vitest run && npm run build`
Expected: All tests PASS and Next.js production build succeeds with zero errors.

- [ ] **Step 4: Commit final**

```bash
git add src/
git commit -m "feat: complete student dashboard, parent control panel and interactive study pages"
```
