# Especificación de Diseño: Bloque C · Química Orgánica (FyQ 1.º Bach)

**Fecha:** 2026-12-13
**Ámbito:** Física y Química, 1.º de Bachillerato (Comunitat Valenciana).
**Origen:** Alineación del catálogo con los saberes básicos del currículo oficial (bloque C).

---

## 1. Objetivo

Añadir a la app un tema nuevo de **Química Orgánica** que cubra la nomenclatura y formulación IUPAC de hidrocarburos, compuestos oxigenados y nitrogenados, manteniendo los cinco temas actuales de FyQ.

---

## 2. Alcance

**Incluye:**
- Tema nuevo `fyq-1bach-organica`.
- Generador paramétrico para los 4 niveles.
- Niveles 1-2 guiados con opciones y niveles 3-4 de respuesta libre (enfoque mixto aprobado).
- Validación tolerante a tildes, mayúsculas y variantes de fórmula.
- Visual reutilizando `chemistry_structure`.

**No incluye (por ahora):**
- Propiedades fisicoquímicas detalladas ni aplicaciones (combustibles, fármacos, polímeros) más allá de identificar el grupo funcional.
- Compuestos polifuncionales complejos.
- Reestructurar los temas existentes (decisión: mantener y añadir).

---

## 3. Tema nuevo

En `src/lib/curriculum.ts`:

```ts
{
  id: 'fyq-1bach-organica',
  subjectId: 'FYQ',
  courseId: '1BACH',
  blockId: 'b3-organica',
  name: 'Química Orgánica',
  description: 'Grupos funcionales, nomenclatura y formulación de hidrocarburos, compuestos oxigenados y nitrogenados.',
  levels: ALL_LEVELS,
}
```

Se inserta después de `fyq-1bach-estequiometria` para mantener el orden de bloques de Química.

---

## 4. Generador

Nuevo módulo `src/lib/generators/organica.ts` con:

- `interface OrganicCompound` con: `name`, `nameVariants[]`, `formula`, `formulaVariants[]`, `formulaLatex`, `family`, `carbons`.
- `type OrganicFamily`: `alcano | alqueno | alquino | alcohol | aldehido | cetona | acido | ester | amina | amida | nitrilo`.
- Tablas de etiquetas de familia y grupo funcional.
- Catálogo de compuestos (2-4 por familia).
- `generateOrganica(level: DifficultyLevel): ExerciseInstance`.

En `src/lib/generators/fyq-1bach.ts` se añade el caso:

```ts
case 'fyq-1bach-organica':
  return generateOrganica(level);
```

### 4.1. Familias y compuestos representativos

| Familia | Grupo | Ejemplos |
|---------|-------|----------|
| Alcano | Solo enlaces C–C | metano, etano, propano, butano |
| Alqueno | Doble enlace C=C | eteno, propeno, but-1-eno |
| Alquino | Triple enlace C≡C | etino, propino, but-1-ino |
| Alcohol | Hidroxilo (–OH) | metanol, etanol, propan-1-ol |
| Aldehído | Carbonilo terminal (–CHO) | metanal, etanal, propanal |
| Cetona | Carbonilo (–CO–) | propanona, butanona |
| Ácido carboxílico | Carboxilo (–COOH) | ácido metanoico, etanoico, propanoico |
| Éster | Éster (–COO–) | etanoato de metilo, etanoato de etilo |
| Amina | Amino (–NH₂) | metilamina, etilamina |
| Amida | Amida (–CONH₂) | metanamida, etanamida |
| Nitrilo | Ciano (–C≡N) | etanonitrilo, propanonitrilo |

Los nombres y fórmulas admiten variantes (p. ej. `ácido etanoico` / `ácido acético`; `CH3-CH2-OH` / `CH3CH2OH`; para triples enlaces `CH#CH`, `CH≡CH`).

---

## 5. Niveles

| Nivel | Tarea | Entradas |
|-------|-------|----------|
| 1 | Identificar el grupo funcional y contar carbonos | `choice` + `number` |
| 2 | Identificar el grupo y elegir el nombre IUPAC correcto | `choice` + `choice` |
| 3 | Contar carbonos y escribir la fórmula desarrollada a partir del nombre | `number` + `expression` libre |
| 4 | Identificar el grupo, contar carbonos y escribir el nombre IUPAC a partir de la fórmula | `choice` + `number` + `expression` libre |

Cada paso incluye `hintLatex`, `explanationLatex` y `errorTag` semántico (`grupo_funcional`, `numero_carbonos`, `nombre_iupac`, `formula_organica`).

El `visualSpec` usa `chemistry_structure` con:

```ts
{ type: 'chemistry_structure', config: { formula: 'CH₃-CH₂-OH', name: 'etanol' } }
```

---

## 6. Validación tolerante

En `src/lib/math-validator.ts`, ampliar `normalizeMathInput` para eliminar diacríticos:

```ts
.normalize('NFD')
.replace(/[\u0300-\u036f]/g, '')
```

Así `ácido etanoico` y `acido etanoico` coinciden. Se mantienen las reglas actuales (minúsculas, sin espacios, coma decimal).

Las respuestas con varios formatos válidos se resuelven con múltiples entradas en `expectedAnswers` (`formulaVariants` / `nameVariants`). No se eliminan guiones ni paréntesis, para no confundir estructuras ramificadas.

---

## 7. Visual

Se reutiliza `ChemistryStructure`. Se ajusta el tamaño de la fuente de la fórmula según su longitud para evitar desbordes en fórmulas largas (p. ej. ésteres).

---

## 8. Pruebas

- **Generador orgánico:** para cada nivel, el ejercicio tiene `topicId === 'fyq-1bach-organica'`, `source: 'generator'`, pasos autoverificables con `validateStepAnswer`, y `choices` coherentes con `expectedAnswers` en pasos `choice`.
- **Currículo:** actualizar `tests/generators.test.ts` a 16 temas y `fyq1bach.length >= 6`.
- **Visual:** incluir `fyq-1bach-organica` en `tests/visual-smoke.test.tsx` (o comprobar que el tipo `chemistry_structure` renderiza con la config orgánica).
- **Normalización:** test de que `ácido etanoico` y `acido etanoico` se consideran iguales; `CH3-CH2-OH` y `CH3CH2OH` también.

---

## 9. Archivos afectados

| Archivo | Cambio |
|---------|--------|
| `src/lib/curriculum.ts` | Nuevo tema `fyq-1bach-organica` |
| `src/lib/generators/organica.ts` | Nuevo generador + catálogo |
| `src/lib/generators/fyq-1bach.ts` | Caso en el `switch` |
| `src/lib/math-validator.ts` | Quitar diacríticos en la normalización |
| `src/components/visuals/ChemistryStructure.tsx` | Ajuste de tamaño de fuente |
| `tests/generators.test.ts` | 16 temas, FYQ ≥ 6 |
| `tests/organica.test.ts` | Nuevo test del generador orgánico |
| `tests/math-validator.test.ts` | Casos de tildes/fórmulas |
| `tests/visual-smoke.test.tsx` | Incluir el tema orgánico |
