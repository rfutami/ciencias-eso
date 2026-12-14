# Especificación de Diseño: Bloque B · Reacciones, Mol y Disoluciones (FyQ 1.º Bach)

**Fecha:** 2026-12-13
**Ámbito:** Física y Química, 1.º de Bachillerato (Comunitat Valenciana).
**Origen:** Alineación con el bloque B del currículo oficial (reacciones químicas).

---

## 1. Objetivo

Añadir un tema nuevo que cubra los saberes del bloque B aún ausentes: leyes ponderales y volumétricas, clasificación de reacciones, teoría cinética de los gases, mol y número de Avogadro, disoluciones (molaridad) y estequiometría con disoluciones. El tema existente `fyq-1bach-estequiometria` se mantiene intacto.

---

## 2. Alcance

**Incluye:**
- Tema `fyq-1bach-reacciones` ("Reacciones, Mol y Disoluciones").
- Generador paramétrico para los 4 niveles.
- Nuevos modos visuales en `chemistry_reaction`: `avogadro`, `dissolution`, `stoich_solution`.

**No incluye:**
- Ajuste automático de ecuaciones químicas.
- Rendimiento, pureza y valoraciones ácido-base.

---

## 3. Tema nuevo

En `src/lib/curriculum.ts`, después de `fyq-1bach-estequiometria`:

```ts
{
  id: 'fyq-1bach-reacciones',
  subjectId: 'FYQ',
  courseId: '1BACH',
  blockId: 'b2-reacciones',
  name: 'Reacciones, Mol y Disoluciones',
  description: 'Leyes ponderales y volumétricas, clasificación de reacciones, mol y Avogadro, disoluciones y molaridad.',
  levels: ALL_LEVELS,
}
```

---

## 4. Generador

Nuevo módulo `src/lib/generators/reacciones.ts` con `generateReacciones(level)` y caso en el `switch` de `fyq-1bach.ts`.

### 4.1. Nivel 1 — Leyes y clasificación de reacciones

Banco de preguntas conceptuales (`choice`), 3 por ejercicio:
- Ley de conservación de la masa (Lavoisier).
- Ley de las proporciones definidas (Proust).
- Ley de los volúmenes de combinación (Gay-Lussac).
- Tipos de reacción: síntesis, descomposición, desplazamiento, neutralización, combustión.
- Significado de una ecuación ajustada.
- Teoría cinética de los gases.

El enunciado incluye la primera pregunta para garantizar variedad.

Visual: `chemistry_structure` neutro (`formula: '?'`, `name: 'Reacciones químicas'`).

### 4.2. Nivel 2 — Mol y número de Avogadro

Constante `N_A = 6,022·10²³ partículas/mol`.

Pasos:
1. Elegir cuántas moléculas hay en `n` mol (`choice`, opciones con formato `×10²³`/`×10²⁴`).
2. Calcular los moles que hay en `N` moléculas (`number`).

Visual: `chemistry_reaction` modo `avogadro`.

### 4.3. Nivel 3 — Disoluciones y molaridad

Conjuntos con resultados limpios (soluto, M, masa, volumen):

| Soluto | M (g/mol) | m (g) | V (L) | n (mol) | Molaridad (mol/L) |
|--------|-----------|-------|-------|---------|-------------------|
| NaOH | 40 | 4 | 0.5 | 0.1 | 0.2 |
| NaOH | 40 | 8 | 1 | 0.2 | 0.2 |
| KOH | 56 | 5.6 | 0.5 | 0.1 | 0.2 |
| CaCO₃ | 100 | 10 | 1 | 0.1 | 0.1 |
| CaCO₃ | 100 | 20 | 0.5 | 0.2 | 0.4 |
| H₂SO₄ | 98 | 9.8 | 0.5 | 0.1 | 0.2 |

Pasos:
1. `n = m/M` (`value_with_unit`, mol).
2. `Molaridad = n/V` (`value_with_unit`, mol/L).

Visual: `chemistry_reaction` modo `dissolution`.

### 4.4. Nivel 4 — Estequiometría con disolución (tipo examen)

Reacción: `HCl + NaOH → NaCl + H₂O` (proporción 1:1). Masas molares: HCl = 36.5 g/mol, NaCl = 58.5 g/mol.

Conjuntos (molaridad HCl, volumen mL): (0.5, 200), (1, 100), (2, 250), (0.5, 400).

Pasos:
1. Convertir el volumen a litros (`number`).
2. Moles de HCl = `M·V` (`number`).
3. Masa de NaCl = moles · 58.5 (`value_with_unit`, g).

Visual: `chemistry_reaction` modo `stoich_solution`.

---

## 5. Visuales nuevos (modos de `chemistry_reaction`)

### 5.1. `avogadro`

```ts
{ type: 'avogadro', nMol: 2, substance: 'H2O' }
```

Tarjetas con `n mol`, `N_A = 6,022·10²³` y la relación `N = n·N_A`.

### 5.2. `dissolution`

```ts
{ type: 'dissolution', solute: 'NaOH', massG: 4, molarMass: 40, volumeL: 0.5, nMol: 0.1 }
```

Recipiente con volumen y masa de soluto; muestra `n = m/M` y `M = n/V` (el valor de `n` se revela al avanzar).

### 5.3. `stoich_solution`

```ts
{ type: 'stoich_solution', equation: 'HCl + NaOH → NaCl + H2O', molarity: 0.5, volumeMl: 200, nMol: 0.1, product: 'NaCl', massG: 5.85 }
```

Ecuación, datos de la disolución y producto; revela los pasos con el progreso.

---

## 6. Pruebas

- `tests/reacciones.test.ts`: tema, 4 niveles válidos y autoverificables, conexión en `getExerciseForTopic`.
- `tests/reacciones-visual.test.tsx`: los 3 modos renderizan sin "no disponible".
- Actualizar `tests/generators.test.ts` a 19 temas y `fyq1bach.length >= 9`.
- `tests/visual-smoke.test.tsx`: incluir `fyq-1bach-reacciones`.

---

## 7. Archivos afectados

| Archivo | Cambio |
|---------|--------|
| `src/lib/curriculum.ts` | Nuevo tema `fyq-1bach-reacciones` |
| `src/lib/generators/reacciones.ts` | Nuevo generador |
| `src/lib/generators/fyq-1bach.ts` | Caso en el `switch` |
| `src/components/visuals/ChemistryReaction.tsx` | Modos `avogadro`, `dissolution`, `stoich_solution` |
| `tests/generators.test.ts` | 19 temas, FYQ ≥ 9 |
| `tests/reacciones.test.ts` | Nuevo |
| `tests/reacciones-visual.test.tsx` | Nuevo |
| `tests/visual-smoke.test.tsx` | Incluir el tema |
