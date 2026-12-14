# Especificación de Diseño: Bloque D · Cinemática Circular y Vectorial (FyQ 1.º Bach)

**Fecha:** 2026-12-13
**Ámbito:** Física y Química, 1.º de Bachillerato (Comunitat Valenciana).
**Origen:** Alineación con el bloque D del currículo oficial (cinemática).

---

## 1. Objetivo

Añadir un tema nuevo que cubra los saberes del bloque D pendientes: magnitudes del movimiento circular uniforme (MCU), relación entre magnitudes angulares y lineales, aceleración centrípeta y cinemática vectorial. El tema existente `fyq-1bach-cinematica` se mantiene intacto.

---

## 2. Alcance

**Incluye:**
- Tema `fyq-1bach-circular` ("Cinemática Circular y Vectorial").
- Generador paramétrico para los 4 niveles.
- Nuevo modo `circular` en `kinematics_sim`.

**No incluye:**
- Movimiento circular uniformemente acelerado (MCUA).
- Aceleración tangencial.
- Gravitación orbital.

---

## 3. Tema nuevo

En `src/lib/curriculum.ts`, después de `fyq-1bach-cinematica`:

```ts
{
  id: 'fyq-1bach-circular',
  subjectId: 'FYQ',
  courseId: '1BACH',
  blockId: 'b3-cinematica-ii',
  name: 'Cinemática Circular y Vectorial',
  description: 'Movimiento circular uniforme, magnitudes angulares, velocidad y aceleración centrípeta y cinemática vectorial.',
  levels: ALL_LEVELS,
}
```

---

## 4. Generador

Nuevo módulo `src/lib/generators/circular.ts` con `generateCircular(level)` y caso en el `switch` de `fyq-1bach.ts`. Se usa π = 3,14.

### 4.1. Nivel 1 — MCU: magnitudes

Datos (rpm, radio): 120 (0.5 m), 150 (0.4 m), 240 (0.5 m), 300 (0.5 m), 600 (0.2 m).

Pasos:
1. Frecuencia `f = rpm/60` (`value_with_unit`, Hz).
2. Periodo `T = 1/f` (`value_with_unit`, s).
3. Velocidad angular `ω = 2·π·f` (`value_with_unit`, rad/s).

Visual: `kinematics_sim` modo `circular`.

### 4.2. Nivel 2 — Velocidad lineal y aceleración centrípeta

Datos (ω rad/s, r m): (4, 0.5), (2, 3), (5, 0.4), (10, 0.2), (3, 2).

Pasos:
1. `v = ω·r` (`value_with_unit`, m/s).
2. `a_c = v²/r` (`value_with_unit`, m/s²).

Visual: `kinematics_sim` modo `circular`.

### 4.3. Nivel 3 — Cinemática vectorial

Datos (vx, vy, t): (3, 4, 2), (6, 8, 1), (5, 12, 2), (8, 15, 1).

Pasos:
1. Módulo de la velocidad `|v| = √(vx² + vy²)` (`value_with_unit`, m/s).
2. Componente x del desplazamiento `dx = vx·t` (`value_with_unit`, m).
3. Componente y del desplazamiento `dy = vy·t` (`value_with_unit`, m).

Visual: `vector_plane` modo `vector`.

### 4.4. Nivel 4 — MCU tipo examen

Datos (ω rad/s, r m): (4, 0.5), (2, 3), (5, 0.4), (10, 0.2).

Pasos:
1. `v = ω·r` (`value_with_unit`, m/s).
2. `a_c = v²/r` (`value_with_unit`, m/s²).
3. `T = 2·π/ω` (`value_with_unit`, s).

Visual: `kinematics_sim` modo `circular`.

---

## 5. Visual nuevo: modo `circular` en `kinematics_sim`

```ts
{ type: 'circular', radiusM, omega }
```

Dibuja la trayectoria circular, el radio, un punto sobre la órbita, el vector velocidad tangencial y la aceleración centrípeta hacia el centro. No muestra valores numéricos que revelen las respuestas.

---

## 6. Pruebas

- `tests/circular.test.ts`: tema, 4 niveles válidos y autoverificables, conexión en `getExerciseForTopic`.
- `tests/circular-visual.test.tsx`: modo `circular` renderiza sin "no disponible".
- Actualizar `tests/generators.test.ts` a 20 temas y `fyq1bach.length >= 10`.
- `tests/visual-smoke.test.tsx`: incluir `fyq-1bach-circular`.

---

## 7. Archivos afectados

| Archivo | Cambio |
|---------|--------|
| `src/lib/curriculum.ts` | Nuevo tema `fyq-1bach-circular` |
| `src/lib/generators/circular.ts` | Nuevo generador |
| `src/lib/generators/fyq-1bach.ts` | Caso en el `switch` |
| `src/components/visuals/KinematicsSim.tsx` | Modo `circular` |
| `tests/generators.test.ts` | 20 temas, FYQ ≥ 10 |
| `tests/circular.test.ts` | Nuevo |
| `tests/circular-visual.test.tsx` | Nuevo |
| `tests/visual-smoke.test.tsx` | Incluir el tema |
