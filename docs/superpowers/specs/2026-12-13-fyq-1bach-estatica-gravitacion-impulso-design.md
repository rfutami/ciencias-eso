# Especificación de Diseño: Bloque E · Estática, Gravitación e Impulso (FyQ 1.º Bach)

**Fecha:** 2026-12-13
**Ámbito:** Física y Química, 1.º de Bachillerato (Comunitat Valenciana).
**Origen:** Alineación con el bloque E del currículo oficial (estática y dinámica).

---

## 1. Objetivo

Añadir un tema nuevo que cubra los saberes del bloque E que aún no están en la app: composición vectorial de fuerzas, momento de una fuerza y equilibrio, ley de gravitación universal y momento lineal/impulso. Se mantiene intacto el tema actual `fyq-1bach-dinamica`.

---

## 2. Alcance

**Incluye:**
- Tema `fyq-1bach-estatica` ("Estática, Gravitación e Impulso").
- Generador paramétrico para los 4 niveles.
- Nuevos modos visuales en componentes existentes.

**No incluye:**
- Sólido rígido con varias fuerzas y ejes.
- Gravitación orbital.
- Choques elásticos/inelásticos.

---

## 3. Tema nuevo

En `src/lib/curriculum.ts`, después de `fyq-1bach-dinamica`:

```ts
{
  id: 'fyq-1bach-estatica',
  subjectId: 'FYQ',
  courseId: '1BACH',
  blockId: 'b4-estatica',
  name: 'Estática, Gravitación e Impulso',
  description: 'Composición vectorial de fuerzas, momento de una fuerza, gravitación universal y momento lineal e impulso.',
  levels: ALL_LEVELS,
}
```

---

## 4. Generador

Nuevo módulo `src/lib/generators/estatica.ts` con `generateEstatica(level)` y caso en el `switch` de `fyq-1bach.ts`.

### 4.1. Nivel 1 — Composición vectorial

Dos fuerzas perpendiculares `F1` y `F2` (ternas pitagóricas: 3-4-5, 6-8-10, 5-12-13, 8-15-17, 9-12-15, 12-16-20).

Pasos:
1. `F1²` (`number`).
2. `F2²` (`number`).
3. `R = √(F1² + F2²)` (`value_with_unit`, unidad `N`).

Visual: `vector_plane` modo `sum`.

### 4.2. Nivel 2 — Momento de una fuerza y equilibrio

Una fuerza `F` actúa perpendicularmente a una palanca a distancia `d` del fulcro: `M = F·d`. Para equilibrarla con otra fuerza a distancia `d2`: `F2 = M/d2`.

Conjuntos con `M = 60 N·m`: (F, d, d2) = (20, 3, 4), (30, 2, 5), (15, 4, 3), (12, 5, 4).

Pasos:
1. `M = F·d` (`value_with_unit`, unidad `N·m`).
2. `F2 = M/d2` (`value_with_unit`, unidad `N`).

Visual: `free_body_diagram` modo `lever`.

### 4.3. Nivel 3 — Gravitación universal

Se expresa la fuerza como `F = k·G`, con `k = m1·m2/r²`. Conjuntos con `k` entero: (4, 9, 3)→4, (2, 8, 2)→4, (3, 12, 3)→4, (6, 6, 2)→9, (2, 9, 3)→2, (5, 20, 10)→1.

Pasos:
1. `m1·m2` (`number`).
2. `r²` (`number`).
3. `k = m1·m2/r²` (`number`), interpretado como `F = k·G`.
4. Si la distancia se duplica, ¿por qué factor se multiplica la fuerza? (`choice`: `1/4`, `1/2`, `2`, `4`; correcta `1/4`).

Visual: `free_body_diagram` modo `gravity`.

### 4.4. Nivel 4 — Momento lineal e impulso (tipo examen)

Un cuerpo de masa `m` viaja a velocidad `v`. `p = m·v`; para detenerlo en tiempo `t`, la fuerza media es `F = Δp/t`.

Conjuntos: `m ∈ {0.5, 1, 2, 3, 4}`, `v ∈ {4, 5, 6, 10}`, `t ∈ {0.5, 1, 2}`.

Pasos:
1. `p = m·v` (`value_with_unit`, unidad `kg·m/s`).
2. `F = p/t` (`value_with_unit`, unidad `N`).

Visual: `free_body_diagram` modo `impulse`.

### 4.5. Convenciones

- `hintLatex`, `explanationLatex` y `errorTag` semánticos (`composicion_vectorial`, `momento_fuerza`, `equilibrio_palanca`, `ley_gravitacion`, `momento_lineal`, `impulso`).
- `value_with_unit` con `unit` y `unitOptions` coherentes.
- `expectedAnswers[0]` autovalidable con `validateStepAnswer`.

---

## 5. Visuales nuevos (modos)

Sin crear nuevos `VisualSpecType`; se amplían dos componentes:

### 5.1. `vector_plane` → `sum`

```ts
{ type: 'sum', u: { x: F1, y: 0 }, v: { x: 0, y: F2 }, resultant: { x: F1, y: F2 }, magnitude: R }
```

Dibuja `u`, `v` y la resultante (discontinua) con etiqueta `R = … N`.

### 5.2. `free_body_diagram` → `lever`

```ts
{ type: 'lever', forceN, distanceM, otherForceN, otherDistanceM, momentNm }
```

Barra horizontal con fulcro y dos fuerzas perpendiculares a distancias proporcionales.

### 5.3. `free_body_diagram` → `gravity`

```ts
{ type: 'gravity', m1, m2, distanceM, coefficient }
```

Dos masas separadas `r`, con flechas de fuerza y etiqueta `F = k·G`.

### 5.4. `free_body_diagram` → `impulse`

```ts
{ type: 'impulse', massKg, speed, momentum, timeS, forceN }
```

Cuerpo con vector `p` y fuerza media durante `t`, con etiquetas `p = m·v` y `F = Δp/t`.

---

## 6. Pruebas

- `tests/estatica.test.ts`: tema en el currículo, 4 niveles válidos y autoverificables, conexión en `getExerciseForTopic`.
- `tests/estatica-visual.test.tsx`: los 4 modos renderizan y no muestran el texto de "no disponible".
- Actualizar `tests/generators.test.ts` a 17 temas y `fyq1bach.length >= 7`.
- `tests/visual-smoke.test.tsx`: incluir `fyq-1bach-estatica` en la lista de StepSolver.

---

## 7. Archivos afectados

| Archivo | Cambio |
|---------|--------|
| `src/lib/curriculum.ts` | Nuevo tema `fyq-1bach-estatica` |
| `src/lib/generators/estatica.ts` | Nuevo generador |
| `src/lib/generators/fyq-1bach.ts` | Caso en el `switch` |
| `src/components/visuals/VectorPlane.tsx` | Modo `sum` |
| `src/components/visuals/FreeBodyDiagram.tsx` | Modos `lever`, `gravity`, `impulse` |
| `tests/generators.test.ts` | 17 temas, FYQ ≥ 7 |
| `tests/estatica.test.ts` | Nuevo |
| `tests/estatica-visual.test.tsx` | Nuevo |
| `tests/visual-smoke.test.tsx` | Incluir el tema |
