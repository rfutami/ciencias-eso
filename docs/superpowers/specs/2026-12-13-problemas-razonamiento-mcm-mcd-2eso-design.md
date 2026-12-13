# Especificación de Diseño: Problemas de razonamiento m.c.m./m.c.d. (2º ESO)

**Fecha:** 2026-12-13
**Ámbito:** Matemáticas 2º ESO, tema `mat-2eso-numeros`.
**Origen:** Petición de añadir problemas de enunciado tipo razonamiento (coincidencias y repartos) más allá de las operaciones de fracciones.

---

## 1. Objetivo

Incorporar problemas de razonamiento de **mínimo común múltiplo (m.c.m.)** y **máximo común divisor (m.c.d.)** en el tema de Números de 2º ESO, de modo que el **nivel 4** de ese tema muestre siempre un problema de examen de este tipo, y el nivel 3 alterne con los ejercicios de fracciones.

Se implementan como **problemas estáticos del banco** (`source: 'bank'`), sin generar variantes paramétricas.

---

## 2. Problemas nuevos (banco)

Todos se añaden a `src/lib/bank/exam-problems.ts` con `baseExercise('mat-2eso-numeros', nivel, id, 'bank')`.

### 2.1. Nivel 4 (6 problemas, se eligen al azar entre ellos)

| # | Tipo | Enunciado resumido | Respuestas clave | Pasos |
|---|------|--------------------|------------------|-------|
| 1 | m.c.m. | Autobús A cada 40 min, autobús B cada 25 min; coinciden a las 8:00. ¿Cada cuánto vuelven a coincidir y a qué hora? | m.c.m. = 200 min; 3 h 20 min | (1) m.c.m.(40,25)=200; (2) 200 min = `3;20` h/min con `multi_value` |
| 2 | m.c.m. | Dos semáforos parpadean cada 12 s y 18 s. Si coinciden, ¿cuándo vuelven a coincidir? | m.c.m. = 36 s | (1) m.c.m.(12,18)=36; (2) salidas del de 12 s en 36 s = 3; (3) del de 18 s = 2 |
| 3 | m.c.m. | Dos campanas suenan cada 18 y 24 min. ¿Cada cuánto coinciden? | m.c.m. = 72 min = 1 h 12 min | (1) m.c.m.(18,24)=72; (2) 72 min = `1;12` con `multi_value` |
| 4 | m.c.d. | Cintas de 48 cm y 36 cm cortadas en trozos iguales lo más largos posible. | m.c.d. = 12 cm; 4 y 3 trozos; 7 en total | (1) m.c.d.(48,36)=12; (2) trozos `4;3`; (3) total=7 |
| 5 | m.c.d. | 120 chicos y 80 chicas en grupos iguales máximos, sin mezclar. | m.c.d. = 40; 3 y 2 grupos; 5 en total | (1) m.c.d.(120,80)=40; (2) grupos `3;2`; (3) total=5 |
| 6 | m.c.d. | Cartón de 60×45 cm en cuadrados iguales lo más grandes posible. | m.c.d. = 15 cm; 4 y 3 lados; 12 cuadrados | (1) m.c.d.(60,45)=15; (2) cuadrados por lado `4;3`; (3) total=12 |

### 2.2. Nivel 3 (2 problemas, se muestran con la regla actual del 50%)

| # | Tipo | Enunciado resumido | Respuestas clave | Pasos |
|---|------|--------------------|------------------|-------|
| 7 | m.c.m. | Autobús cada 6 min y otro cada 8 min. ¿Cuándo coinciden? | m.c.m. = 24 min; 4 salidas | (1) m.c.m.(6,8)=24; (2) salidas del de 6 min = 4 |
| 8 | m.c.d. | Listones de 18 cm y 12 cm en trozos iguales máximos. | m.c.d. = 6 cm; 3 y 2 trozos | (1) m.c.d.(18,12)=6; (2) trozos `3;2` |

### 2.3. Convenciones de pasos

- Tipos de entrada permitidos por el validador actual: `number` y `multi_value` (separador `;` o `,`).
- No se usan respuestas de hora con `:` para evitar formatos frágiles.
- Cada paso incluye `hintLatex`, `explanationLatex` y `errorTag` con nombres semánticos (`calculo_mcm`, `calculo_mcd`, `interpretacion_tiempo`, `reparto_trozos`, etc.).
- Cada problema incluye `visualSpec` de tipo `divisibility` (ver sección 4).
- `expectedAnswers[0]` debe autovalidarse con `validateStepAnswer`.

---

## 3. Selección: nivel 4 siempre desde el banco

En `src/app/study/[topicId]/page.tsx`, función `generateExercise`:

1. Añadir `countExamProblems(topicId, level)` y `prefersBankProblem(topicId, level)` en `exam-problems.ts`.
2. `prefersBankProblem` devuelve `true` si `level === 4` y existen **≥ 2** problemas de banco para ese tema y nivel.
3. Si `prefersBankProblem` es `true`, devolver siempre un problema del banco elegido al azar entre ellos.
4. En caso contrario, mantener la lógica actual: en niveles ≥ 3, 50% banco (si existe) y 50% generador; niveles 1-2 siempre generador.

Esto hace que Números nivel 4 siempre sea razonamiento, sin alterar el comportamiento de temas que solo tienen un problema de banco (seguirán alternando).

---

## 4. Lienzo visual: tipo `divisibility`

Se añade un nuevo `VisualSpecType` `'divisibility'` y un componente `DivisibilityVisual`.

### 4.1. Modo `multiples` (m.c.m.)

```ts
{ mode: 'multiples', values: [40, 25], lcm: 200, unit: 'min' }
```

Muestra una fila por valor con sus múltiplos hasta `lcm`; resalta la columna final como punto de coincidencia.

### 4.2. Modo `segments` (m.c.d.)

```ts
{ mode: 'segments', lengths: [48, 36], gcd: 12, counts: [4, 3], unit: 'cm' }
```

Muestra una barra por longitud, dividida en `counts[i]` tramos iguales de tamaño `gcd`.

### 4.3. Integración

- Añadir `'divisibility'` a `VisualSpecType` en `src/types/exercise.ts`.
- Registrar el componente en `REGISTRY` de `src/components/VisualCanvas.tsx`.
- El componente debe renderizar SVG mediante `CanvasSvg`/`COLORS` de `visuals/helpers.tsx` y tolerar configs incompletas.

---

## 5. Pruebas

- **Banco:** `countExamProblems('mat-2eso-numeros', 4) >= 2` y `>= 2` en nivel 3.
- **Autoverificación:** todos los problemas nuevos pasan la comprobación de `validateStepAnswer` ya existente en `tests/generators.test.ts`.
- **Selección:** prueba de que, para un tema con ≥2 problemas de nivel 4, la generación devuelve un `source: 'bank'` de forma determinista (inyectando el `Math.random` o comprobando varias ejecuciones no es fiable; se extrae la decisión a una función pura `prefersBankProblem(topicId, level)` que devuelve `true` cuando hay ≥2 y el nivel es 4).
- **Visual:** render de `VisualCanvas` con `divisibility` en ambos modos sin errores y conteniendo `<svg>`.

---

## 6. Fuera de alcance

- Generadores paramétricos de m.c.m./m.c.d.
- Nuevos temas curriculares.
- Persistencia en Supabase.
- Cambios en el panel del padre más allá de que los nuevos intentos se registren con el `topicId` existente.

---

## 7. Cambios por archivo

| Archivo | Cambio |
|---------|--------|
| `src/lib/bank/exam-problems.ts` | 8 problemas nuevos + `countExamProblems` + `prefersBankProblem` |
| `src/app/study/[topicId]/page.tsx` | Usar `prefersBankProblem` para el nivel 4 |
| `src/lib/generators/helpers.ts` | (sin cambios) |
| `src/types/exercise.ts` | Añadir `'divisibility'` a `VisualSpecType` |
| `src/components/visuals/DivisibilityVisual.tsx` | Nuevo componente |
| `src/components/VisualCanvas.tsx` | Registrar el nuevo visual |
| `tests/generators.test.ts` | Ampliar comprobaciones del banco |
| `tests/bank-wiring.test.ts` | Comprobar `countExamProblems` y preferencia de nivel 4 |
| `tests/visual-smoke.test.tsx` o nuevo test | Render de `divisibility` |
