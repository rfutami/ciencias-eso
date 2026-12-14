# Especificación de Diseño: Bloque F · Potencia, Rendimiento y Termodinámica (FyQ 1.º Bach)

**Fecha:** 2026-12-13
**Ámbito:** Física y Química, 1.º de Bachillerato (Comunitat Valenciana).
**Origen:** Alineación con el bloque F del currículo oficial (energía).

---

## 1. Objetivo

Añadir un tema nuevo que cubra los saberes del bloque F pendientes: trabajo y potencia, consumo energético y rendimiento, calor específico y equilibrio térmico. El tema existente `fyq-1bach-energia` se mantiene intacto.

---

## 2. Alcance

**Incluye:**
- Tema `fyq-1bach-termodinamica` ("Potencia, Rendimiento y Termodinámica").
- Generador paramétrico para los 4 niveles.
- Nuevos modos en `energy_bars`: `power`, `electric`, `heat`, `thermal_equilibrium`.

**No incluye:**
- Máquinas térmicas, entropía y ciclos termodinámicos.
- Energía no conservativa con rozamiento.

---

## 3. Tema nuevo

En `src/lib/curriculum.ts`, después de `fyq-1bach-energia`:

```ts
{
  id: 'fyq-1bach-termodinamica',
  subjectId: 'FYQ',
  courseId: '1BACH',
  blockId: 'b5-energia-ii',
  name: 'Potencia, Rendimiento y Termodinámica',
  description: 'Trabajo y potencia, consumo eléctrico y rendimiento, calor específico y equilibrio térmico.',
  levels: ALL_LEVELS,
}
```

---

## 4. Generador

Nuevo módulo `src/lib/generators/termodinamica.ts` con `generateTermodinamica(level)` y caso en el `switch` de `fyq-1bach.ts`.

### 4.1. Nivel 1 — Trabajo y potencia

Datos (F N, d m, t s): (100, 10, 5), (50, 20, 4), (200, 15, 10), (80, 25, 8), (150, 40, 20).

Pasos:
1. `W = F·d` (`value_with_unit`, J).
2. `P = W/t` (`value_with_unit`, W).

Visual: `energy_bars` modo `power`.

### 4.2. Nivel 2 — Consumo eléctrico y rendimiento

Datos (potencia kW, tiempo h, energía útil kWh): (2, 3, 4.8), (1.5, 4, 4.5), (0.5, 4, 1.6), (2, 5, 6), (0.8, 5, 3). Se usa `1 kWh = 3,6·10⁶ J`.

Pasos:
1. `E = P·t` (`value_with_unit`, kWh).
2. Energía en julios (`value_with_unit`, J).
3. Rendimiento `η = E_útil/E_total·100` (`value_with_unit`, %).

Visual: `energy_bars` modo `electric`.

### 4.3. Nivel 3 — Calor específico

Datos (masa kg, T inicial °C, T final °C): (2, 20, 80), (0.5, 25, 75), (1, 10, 60), (3, 15, 65), (0.2, 20, 70). Calor específico del agua `c = 4180 J/(kg·°C)`.

Pasos:
1. `ΔT = T_f − T_i` (`value_with_unit`, °C).
2. `Q = m·c·ΔT` (`value_with_unit`, J).

Visual: `energy_bars` modo `heat`.

### 4.4. Nivel 4 — Equilibrio térmico (tipo examen)

Datos (m1 kg, T1 °C, m2 kg, T2 °C): (2, 80, 2, 20), (1, 90, 3, 10), (3, 70, 1, 10), (2, 100, 3, 0).

Pasos:
1. Temperatura final `T_f = (m1·T1 + m2·T2)/(m1 + m2)` (`number`).
2. `ΔT` del agua caliente `T1 − T_f` (`number`).
3. Calor transferido `Q = m1·c·ΔT` (`value_with_unit`, J).

Visual: `energy_bars` modo `thermal_equilibrium`.

---

## 5. Visuales nuevos (modos de `energy_bars`)

### 5.1. `power`

```ts
{ type: 'power', workJ, timeS, powerW }
```

Barras de trabajo y potencia con sus fórmulas.

### 5.2. `electric`

```ts
{ type: 'electric', powerKw, timeH, energyKwh, usefulKwh, efficiencyPct }
```

Barras de energía consumida y útil, con el rendimiento.

### 5.3. `heat`

```ts
{ type: 'heat', massKg, initialC, finalC, deltaT, heatJ }
```

Barra de calor transferido con la fórmula `Q = m·c·ΔT`.

### 5.4. `thermal_equilibrium`

```ts
{ type: 'thermal_equilibrium', m1, t1, m2, t2, tf, heatJ }
```

Barras de temperatura de las dos masas y calor transferido en la leyenda.

---

## 6. Pruebas

- `tests/termodinamica.test.ts`: tema, 4 niveles válidos y autoverificables, conexión en `getExerciseForTopic`.
- `tests/termodinamica-visual.test.tsx`: los 4 modos renderizan sin "no disponible".
- Actualizar `tests/generators.test.ts` a 21 temas y `fyq1bach.length >= 11`.
- `tests/visual-smoke.test.tsx`: incluir `fyq-1bach-termodinamica`.

---

## 7. Archivos afectados

| Archivo | Cambio |
|---------|--------|
| `src/lib/curriculum.ts` | Nuevo tema `fyq-1bach-termodinamica` |
| `src/lib/generators/termodinamica.ts` | Nuevo generador |
| `src/lib/generators/fyq-1bach.ts` | Caso en el `switch` |
| `src/components/visuals/EnergyBars.tsx` | Modos `power`, `electric`, `heat`, `thermal_equilibrium` |
| `tests/generators.test.ts` | 21 temas, FYQ ≥ 11 |
| `tests/termodinamica.test.ts` | Nuevo |
| `tests/termodinamica-visual.test.tsx` | Nuevo |
| `tests/visual-smoke.test.tsx` | Incluir el tema |
