# Diseño kawaii pastel — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rediseñar toda la interfaz de Insti con estética kawaii pastel y mascotas SVG, manteniendo la lógica y los tests existentes.

**Architecture:** Tokens y utilidades CSS en `globals.css`, componente `KawaiiMascot` reutilizable, y restilizado de páginas/componentes con clases semánticas pastel. La paleta de los SVG didácticos se centraliza en `COLORS` de `visuals/helpers.tsx`.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS v4, Vitest + Testing Library.

---

### Task 1: Tokens y utilidades CSS kawaii

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

- [ ] Definir variables pastel (fondo crema/rosa, texto ciruela, lavanda, rosa, menta, cielo, amarillo) y utilidades semánticas (`kawaii-card`, `kawaii-btn`, `kawaii-btn-secondary`, `kawaii-pill`, `kawaii-input`, `kawaii-note-hint`, `kawaii-note-ok`, `kawaii-title`) en `globals.css`.
- [ ] Aplicar tipografía redondeada y fondo pastel al `body` en `layout.tsx` y `globals.css`.
- [ ] Ejecutar `npm test` y `npm run lint`.

### Task 2: Componente de mascotas kawaii

**Files:**
- Create: `src/components/KawaiiMascot.tsx`
- Create: `tests/kawaii-mascot.test.tsx`

- [ ] Escribir test que renderice las variantes `cat`, `cloud` y `star` con `aria-hidden` y SVG, y que falle inicialmente.
- [ ] Implementar `KawaiiMascot` con SVG inline kawaii (ojos con brillo, mejillas rosadas, boca pequeña), variantes y prop `celebrating`.
- [ ] Ejecutar el test nuevo y el resto de tests.

### Task 3: Paleta clara para visuales didácticos

**Files:**
- Modify: `src/components/visuals/helpers.tsx`
- Modify: `src/components/VisualCanvas.tsx`

- [ ] Cambiar `COLORS` a fondo claro pastel, tarjetas blancas, bordes/grid lavanda claro, texto ciruela y acentos pastel vivos.
- [ ] Envolver `VisualCanvas` con marco blanco redondeado pastel.
- [ ] Ejecutar `npm test` para validar los smoke tests de visuales.

### Task 4: Inicio y dashboard del alumno

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/components/StudentDashboard.tsx`

- [ ] Inicio: cabecera con mascota, selector de perfil en tarjetas grandes con avatares kawaii y enlace al panel del padre en estilo pastel.
- [ ] Dashboard: cabecera con gatito, chapas de estrellas/racha, pestañas de asignatura en pills, misiones tipo tarjeta de regalo, temas en tarjetas pastel y botones de nivel redondeados.
- [ ] Mantener textos y roles esperados por `dashboard.test.tsx`.
- [ ] Ejecutar `npm test`.

### Task 5: Pantalla de estudio y solver

**Files:**
- Modify: `src/app/study/[topicId]/page.tsx`
- Modify: `src/components/StepSolver.tsx`
- Modify: `src/components/MathInputBar.tsx`

- [ ] Estudio: cabecera amigable, marco pastel, botones redondeados y celebración con mascota.
- [ ] StepSolver: enunciado en burbuja de diálogo, pasos con círculos numerados pastel, pista amarilla, explicación menta, completado con mascota festejando.
- [ ] MathInputBar: input y teclas rápidas pastel redondeadas.
- [ ] Mantener textos y roles esperados por `step-solver.test.tsx`.
- [ ] Ejecutar `npm test`.

### Task 6: Panel del padre

**Files:**
- Modify: `src/components/ParentDashboard.tsx`
- Modify: `src/app/parent/page.tsx`

- [ ] Aplicar la misma paleta pastel con tarjetas limpias y menos decoración, manteniendo etiquetas y flujos de misión/importador.
- [ ] Ejecutar `npm test` y `npm run lint`.
