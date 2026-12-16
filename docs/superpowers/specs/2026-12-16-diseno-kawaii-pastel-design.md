# Diseño kawaii pastel para la plataforma Insti

## Objetivo

Hacer la aplicación más amigable para niños, pasando de una estética oscura y sobria a una estética kawaii anime pastel, sin cambiar la lógica de ejercicios, el almacenamiento ni los textos funcionales que usan los tests.

## Decisiones aprobadas

- Tema claro pastel con mascotas kawaii.
- Aplicar el estilo a toda la app; el panel del padre comparte la paleta pero con menos decoración.
- Mascotas dibujadas en SVG inline, sin recursos externos: gatito pastel, nube sonriente y estrella saltarina.

## Sistema visual

- Fondo general crema/rosa muy suave (`#fff7fb`) con degradados lavanda y menta.
- Tarjetas blancas con bordes redondeados grandes (`rounded-3xl`), sombras suaves y bordes pastel.
- Texto principal ciruela oscuro (`#4a3b5c`), secundario malva suave.
- Acentos: lavanda `#a78bfa`, rosa `#f472b6`, menta `#6ee7b7`, cielo `#7dd3fc`, amarillo `#fde68a`.
- Tipografía redondeada del sistema con fallback (`ui-rounded`, `"Nunito"`, `"Baloo 2"`, `"Comic Sans MS"`, `sans-serif`).

## Componentes

### Tokens y utilidades

En `src/app/globals.css` se definen variables/tokens de Tailwind v4 y clases semánticas reutilizables (`kawaii-card`, `kawaii-btn`, `kawaii-pill`, etc.). Las utilidades del fondo decorativo usan gradientes CSS suaves.

### Mascotas

Nuevo componente `src/components/KawaiiMascot.tsx` con un SVG kawaii (formas redondeadas, ojos grandes con brillo, mejillas rosadas, boquita pequeña) y variantes `cat`, `cloud`, `star`, además de estados normal/celebración. Es decorativo (`aria-hidden`).

### Pantallas

- **Inicio (`src/app/page.tsx`)**: selector de perfil con dos tarjetas grandes, avatar/mascota y colores diferenciados; enlace al panel del padre en estilo pastel.
- **Dashboard alumno (`StudentDashboard.tsx`)**: cabecera con mascota, saludo, chapas de estrellas/racha, pestañas de asignatura en pills, misiones tipo tarjeta de regalo, catálogo en tarjetas pastel y niveles como botones redondeados con estrellas.
- **Estudio (`src/app/study/[topicId]/page.tsx`)**: cabecera amigable, marco pastel para los visuales, botones redondeados y estado de completado celebratorio.
- **StepSolver (`StepSolver.tsx`)**: enunciado como burbuja de diálogo, pasos con círculos numerados pastel, pista como nota amarilla, explicación como nota menta y celebración final con mascota.
- **MathInputBar (`MathInputBar.tsx`)**: input y botones rápidos redondeados, foco lavanda.
- **ParentDashboard (`ParentDashboard.tsx`)**: misma paleta pastel, tarjetas limpias, estrellas y badges suaves, sin decoración excesiva.
- **Visuales (`src/components/visuals/helpers.tsx`)**: se actualiza la paleta `COLORS` a fondo claro pastel con ejes/textos legibles; el resto de la lógica de dibujo no cambia.

## Restricciones y pruebas

- Mantener textos, roles y estructura accesible que esperan `tests/dashboard.test.tsx`, `tests/step-solver.test.tsx` y `tests/visual-smoke.test.tsx`.
- No añadir dependencias ni fuentes externas que requieran red.
- Verificar con `npm test` y `npm run lint`.
