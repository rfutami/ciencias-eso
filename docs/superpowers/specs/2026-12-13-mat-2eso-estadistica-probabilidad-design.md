# Especificación de Diseño: Estadística y Probabilidad (Matemáticas 2.º ESO)

**Fecha:** 2026-12-13
**Ámbito:** Matemáticas, 2.º de ESO (Comunitat Valenciana).
**Origen:** Alineación con el bloque 5 del currículo oficial (estadística y probabilidad), no cubierto en la app.

---

## 1. Objetivo

Añadir un tema nuevo de Estadística y Probabilidad para 2.º ESO que cubra frecuencias, tipos de variable, gráficos, parámetros de centralización y dispersión, y probabilidad mediante la regla de Laplace, incluyendo experimentos compuestos.

---

## 2. Alcance

**Incluye:**
- Tema `mat-2eso-estadistica` ("Estadística y Probabilidad").
- Generador paramétrico para los 4 niveles.
- Nuevo tipo visual `statistics` con modos `bar_chart`, `sectors` y `outcomes`.

**No incluye:**
- Varianza y desviación típica.
- Probabilidad condicional formal y técnicas de conteo avanzadas.
- Correlación y regresión.

---

## 3. Tema nuevo

En `src/lib/curriculum.ts`, después de `mat-2eso-funciones`:

```ts
{
  id: 'mat-2eso-estadistica',
  subjectId: 'MAT',
  courseId: '2ESO',
  blockId: 'b6-estadistica',
  name: 'Estadística y Probabilidad',
  description: 'Variables y frecuencias, gráficos, media/mediana/moda/rango y probabilidad con la regla de Laplace.',
  levels: ALL_LEVELS,
}
```

---

## 4. Generador

Nuevo módulo `src/lib/generators/estadistica.ts` con `generateEstadistica(level)` y caso en el `switch` de `mat-2eso.ts`.

### 4.1. Nivel 1 — Frecuencias y tipos de variable

Datos cualitativos con 20 encuestados:
- Deporte favorito: fútbol 8, baloncesto 5, tenis 3, natación 4.
- Color favorito: azul 7, rojo 5, verde 4, amarillo 4.
- Transporte al instituto: autobús 9, andando 6, bici 3, coche 2.

Pasos:
1. Tipo de variable (`choice`: cualitativa / cuantitativa discreta / cuantitativa continua).
2. Frecuencia absoluta de la primera categoría (`number`).
3. Frecuencia relativa de esa categoría (`expression`; se aceptan fracción sin simplificar, simplificada y decimal).

Visual: `statistics` modo `bar_chart` o `sectors` (se elige al azar).

### 4.2. Nivel 2 — Media, mediana, moda y rango

Conjuntos de 5 datos con moda única y media limpia o con un decimal: `[2,3,3,4,8]`, `[1,2,2,3,4]`, `[3,4,4,5,9]`, `[2,2,3,5,8]`, `[1,1,2,3,8]`, `[4,5,5,6,10]`.

Pasos (`number`): media, mediana, moda y rango.

Visual: `statistics` modo `bar_chart` con la tabla de frecuencias de los valores.

### 4.3. Nivel 3 — Regla de Laplace

Casos:
- Dado: número par (`3/6 = 1/2`), mayor que 4 (`2/6 = 1/3`), múltiplo de 3 (`2/6 = 1/3`).
- Moneda: cara (`1/2`).
- Urna: 5 bolas rojas y 3 azules, probabilidad de roja (`5/8`).
- Ruleta de 5 sectores: impar (`3/5`).

Pasos:
1. Casos posibles (`number`).
2. Casos favorables (`number`).
3. Probabilidad (`expression`; fracción y decimal).

Visual: `statistics` modo `outcomes`.

### 4.4. Nivel 4 — Probabilidad compuesta (tipo examen)

Dos monedas al aire (`CC`, `CX`, `XC`, `XX`); probabilidad de obtener al menos una cara.

Pasos:
1. Resultados posibles = 4 (`number`).
2. Resultados favorables = 3 (`number`).
3. Probabilidad = `3/4` (`expression`).
4. Frecuencia esperada en 200 lanzamientos = 150 (`number`).

Visual: `statistics` modo `outcomes` con los resultados favorables resaltados.

---

## 5. Visual nuevo: `statistics`

Se añade `'statistics'` a `VisualSpecType` y un componente `StatisticsVisual` registrado en `VisualCanvas`.

### 5.1. `bar_chart`

```ts
{ mode: 'bar_chart', labels: string[], counts: number[], title?: string }
```

Barras verticales proporcionales con etiquetas y valores.

### 5.2. `sectors`

```ts
{ mode: 'sectors', labels: string[], counts: number[], title?: string }
```

Diagrama de sectores circulares con leyenda.

### 5.3. `outcomes`

```ts
{ mode: 'outcomes', outcomes: string[], favorable: string[], title?: string }
```

Cuadrícula de resultados posibles con los favorables resaltados (sin mostrar recuentos).

---

## 6. Pruebas

- `tests/estadistica.test.ts`: tema, 4 niveles válidos y autoverificables, conexión en `getExerciseForTopic`.
- `tests/estadistica-visual.test.tsx`: los 3 modos renderizan sin "Visual no disponible".
- Actualizar `tests/generators.test.ts` a 22 temas y `mat2eso.length >= 6`.
- `tests/visual-smoke.test.tsx`: incluir `mat-2eso-estadistica`.

---

## 7. Archivos afectados

| Archivo | Cambio |
|---------|--------|
| `src/lib/curriculum.ts` | Nuevo tema `mat-2eso-estadistica` |
| `src/lib/generators/estadistica.ts` | Nuevo generador |
| `src/lib/generators/mat-2eso.ts` | Caso en el `switch` |
| `src/types/exercise.ts` | Añadir `'statistics'` a `VisualSpecType` |
| `src/components/visuals/StatisticsVisual.tsx` | Nuevo componente |
| `src/components/VisualCanvas.tsx` | Registrar `statistics` |
| `tests/generators.test.ts` | 22 temas, MAT 2ESO ≥ 6 |
| `tests/estadistica.test.ts` | Nuevo |
| `tests/estadistica-visual.test.tsx` | Nuevo |
| `tests/visual-smoke.test.tsx` | Incluir el tema |
