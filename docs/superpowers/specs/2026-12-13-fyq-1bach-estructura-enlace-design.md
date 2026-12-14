# Especificación de Diseño: Bloque A · Estructura de la Materia y Enlace (FyQ 1.º Bach)

**Fecha:** 2026-12-13
**Ámbito:** Física y Química, 1.º de Bachillerato (Comunitat Valenciana).
**Origen:** Alineación con el bloque A del currículo oficial (enlace químico y estructura de la materia).

---

## 1. Objetivo

Añadir un tema nuevo que cubra los saberes del bloque A que faltan en la app: desarrollo histórico de la tabla periódica, modelos atómicos, estructura electrónica, número atómico/másico, isótopos, propiedades periódicas (radio atómico y energía de ionización) y predicción del enlace químico. La nomenclatura inorgánica se mantiene en el tema existente `fyq-1bach-formulacion`.

---

## 2. Alcance

**Incluye:**
- Tema `fyq-1bach-estructura` ("Estructura de la Materia y Enlace").
- Generador paramétrico para los 4 niveles.
- Nuevo tipo visual `atom` con modos `shells` y `bond`.

**No incluye:**
- Números cuánticos y formas de orbitales.
- Metales de transición.
- Estructuras de Lewis detalladas.
- Nomenclatura inorgánica (ya cubierta en Formulación).

---

## 3. Tema nuevo

En `src/lib/curriculum.ts`, antes de `fyq-1bach-formulacion`:

```ts
{
  id: 'fyq-1bach-estructura',
  subjectId: 'FYQ',
  courseId: '1BACH',
  blockId: 'b1-estructura',
  name: 'Estructura de la Materia y Enlace',
  description: 'Modelos atómicos, tabla periódica, configuración electrónica, isótopos, propiedades periódicas y enlace químico.',
  levels: ALL_LEVELS,
}
```

---

## 4. Generador

Nuevo módulo `src/lib/generators/estructura.ts` con `generateEstructura(level)` y caso en el `switch` de `fyq-1bach.ts`.

### 4.1. Nivel 1 — Modelos atómicos y tabla periódica

Banco de preguntas conceptuales (`choice`) sobre:
- Mendeleiev (orden por masa atómica y huecos), Meyer, Lavoisier.
- Modelos de Dalton, Thomson, Rutherford y Bohr.
- Definición de isótopo.

Cada ejercicio elige 2 preguntas distintas del banco, con 4 opciones y su explicación.

Visual: `chemistry_structure` con configuración neutra (`formula: '?'`, `name: 'Modelos atómicos'`) para no revelar la respuesta.

### 4.2. Nivel 2 — Estructura atómica e isótopos

Datos: `²³Na`, `³⁵Cl`, `¹²C`, `¹⁴C`, `²⁷Al`, `¹⁶O`, `⁴⁰Ca` (símbolo, Z, A, capas electrónicas).

Pasos (`number`):
1. Protones = `Z`.
2. Neutrones = `A − Z`.
3. Electrones del átomo neutro = `Z`.

Visual: `atom` modo `shells`.

### 4.3. Nivel 3 — Configuración electrónica y propiedades periódicas

Elementos con configuración conocida: Na, Mg, Al, C, O, Cl, K, Ca (configuración, capas, valence, periodo, grupo 1-18).

Pasos:
1. Electrones de valencia (`number`).
2. Periodo (`number`).
3. Grupo 1-18 (`number`).
4. Comparación de propiedades periódicas (`choice`): mayor radio atómico o mayor energía de ionización entre dos elementos (Na/Cl, K/Na, C/O, Mg/Ca).

Visual: `atom` modo `shells`.

### 4.4. Nivel 4 — Enlace químico

Casos de combinaciones: NaCl, MgO (iónico); HCl, H₂O, CO₂, NH₃, H₂, O₂ (covalente).

Pasos:
1. Clasificación de los elementos (`choice`: "metal y no metal", "dos no metales", "dos metales").
2. Tipo de enlace (`choice`: iónico, covalente, metálico).
3. Fórmula de la sustancia (`expression`, con variantes que normalizan subíndices/guiones).

Visual: `atom` modo `bond`.

---

## 5. Visual nuevo: `atom`

Se añade `'atom'` a `VisualSpecType` y un componente `AtomVisual` registrado en `VisualCanvas`.

### 5.1. Modo `shells`

```ts
{ mode: 'shells', symbol: 'Na', shells: [2, 8, 1] }
```

Dibuja el núcleo con el símbolo y círculos concéntricos con puntos para los electrones de cada capa.

### 5.2. Modo `bond`

```ts
{ mode: 'bond', left: { symbol: 'Na', valence: 1 }, right: { symbol: 'Cl', valence: 7 } }
```

Dibuja dos átomos con sus electrones de valencia (sin revelar tipo de enlace ni fórmula).

---

## 6. Pruebas

- `tests/estructura.test.ts`: tema en el currículo, 4 niveles válidos y autoverificables, conexión en `getExerciseForTopic`.
- `tests/estructura-visual.test.tsx`: ambos modos renderizan y no muestran texto de "no disponible".
- Actualizar `tests/generators.test.ts` a 18 temas y `fyq1bach.length >= 8`.
- `tests/visual-smoke.test.tsx`: incluir `fyq-1bach-estructura`.

---

## 7. Archivos afectados

| Archivo | Cambio |
|---------|--------|
| `src/lib/curriculum.ts` | Nuevo tema `fyq-1bach-estructura` |
| `src/lib/generators/estructura.ts` | Nuevo generador |
| `src/lib/generators/fyq-1bach.ts` | Caso en el `switch` |
| `src/types/exercise.ts` | Añadir `'atom'` a `VisualSpecType` |
| `src/components/visuals/AtomVisual.tsx` | Nuevo componente |
| `src/components/VisualCanvas.tsx` | Registrar `atom` |
| `tests/generators.test.ts` | 18 temas, FYQ ≥ 8 |
| `tests/estructura.test.ts` | Nuevo |
| `tests/estructura-visual.test.tsx` | Nuevo |
| `tests/visual-smoke.test.tsx` | Incluir el tema |
