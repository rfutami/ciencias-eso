# Gestión de usuarios con Supabase — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Añadir login real con Supabase para padre y alumnos, alta de alumnos desde el panel del padre y persistencia en Supabase manteniendo el modo demo local.

**Architecture:** Clientes Supabase (browser/server/admin) con `@supabase/ssr`; esquema SQL con RLS; store asíncrono para Supabase junto al store local `family-store`; proxy de Next.js 16 para sesión; formularios kawaii y Route Handler admin para crear alumnos.

**Tech Stack:** Next.js 16, React 19, Supabase Auth/Postgres, `@supabase/ssr`, Tailwind v4, Vitest.

---

### Task 1: Dependencia, entorno y configuración Supabase

**Files:**
- Modify: `package.json`
- Modify: `.env.example`
- Create: `src/lib/supabase/config.ts`
- Create: `src/lib/supabase/client.ts`
- Create: `src/lib/supabase/server.ts`

- [ ] Instalar `@supabase/ssr`.
- [ ] Añadir `SUPABASE_SERVICE_ROLE_KEY` a `.env.example`.
- [ ] Implementar detección de modo Supabase y clientes browser/server/admin.

### Task 2: Esquema SQL y RLS

**Files:**
- Create: `supabase/schema.sql`

- [ ] Crear tablas `profiles`, `missions`, `attempt_logs` con restricciones, índices y políticas RLS por rol/padre/alumno.

### Task 3: Tipos, avatares y validación (TDD)

**Files:**
- Modify: `src/types/exercise.ts`
- Create: `src/lib/avatars.ts`
- Create: `src/lib/validation/student.ts`
- Create: `src/components/StudentAvatar.tsx`
- Create: `tests/student-validation.test.ts`
- Create: `tests/student-avatar.test.tsx`

- [ ] Escribir tests fallidos de validación (nombre, email, contraseña, curso, fecha, avatar) e implementarlos.
- [ ] Escribir test de `StudentAvatar` y implementar galería de 6 avatares kawaii.

### Task 4: Capa de datos Supabase

**Files:**
- Create: `src/lib/data/supabase-store.ts`
- Modify: `src/lib/store/family-store.ts`

- [ ] Mapear filas Supabase a tipos de la app.
- [ ] Implementar lectura de estado de padre/alumno, creación de misiones y registro de intentos (misiones, estrellas, racha).
- [ ] Extraer cálculo puro de atascos reutilizable en ambos modos.

### Task 5: Autenticación, proxy y alta de alumnos

**Files:**
- Create: `src/lib/auth/actions.ts`
- Create: `src/proxy.ts`
- Create: `src/app/login/page.tsx`
- Create: `src/app/register/page.tsx`
- Create: `src/components/LoginForm.tsx`
- Create: `src/components/RegisterForm.tsx`
- Create: `src/components/LogoutButton.tsx`
- Create: `src/app/api/students/route.ts`

- [ ] Server actions de login, registro de padre y logout con cookies Supabase.
- [ ] Proxy de Next.js 16 para refrescar sesión y proteger rutas (`/`, `/parent`, `/study/*`) solo si Supabase está configurado.
- [ ] Formularios kawaii de login/registro.
- [ ] Route Handler `POST /api/students` con verificación de padre, creación en Auth admin y perfil.

### Task 6: Integrar dashboards y estudio

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/app/parent/page.tsx`
- Modify: `src/components/ParentDashboard.tsx`
- Create: `src/components/AddStudentForm.tsx`
- Modify: `src/components/StudentDashboard.tsx`
- Modify: `src/components/StepSolver.tsx`
- Modify: `src/app/study/[topicId]/page.tsx`

- [ ] Home: modo demo actual; modo Supabase resuelve sesión/rol. Padre a `/parent`, alumno a dashboard.
- [ ] Panel padre: alumnos dinámicos, sección "Mis alumnos" con avatar/curso/edad, formulario de alta, datos Supabase y logout.
- [ ] Alumno y StepSolver: lectura/escritura Supabase cuando aplica, modo demo síncrono intacto.
- [ ] Mantener todos los tests existentes pasando.

### Task 7: Verificación final

- [ ] Ejecutar `npm test`, `./node_modules/.bin/tsc --noEmit`, `npm run lint` y `npm run build`.
- [ ] Probar en dev que modo demo sigue funcionando sin variables Supabase.
