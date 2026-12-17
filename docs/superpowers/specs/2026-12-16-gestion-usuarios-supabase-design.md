# Gestión de usuarios con Supabase y panel del padre

**Fecha:** 2026-12-16

## Objetivo
Sustituir los perfiles fijos en código por usuarios reales en Supabase: el padre inicia sesión, da de alta alumnos (nombre, email, contraseña inicial, curso, fecha de nacimiento y avatar kawaii) y cada alumno accede con su propio login.

## Decisiones aprobadas
- Supabase real (Auth + Postgres + RLS).
- Padre y alumnos con login email/contraseña.
- Alta de alumno con email y contraseña inicial creada desde el servidor sin depender de correos.
- Avatar de galería kawaii predefinida (sin Storage).
- Mantener el modo demo con `localStorage` cuando no haya variables de Supabase.

## Arquitectura

### Variables de entorno
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY` (solo servidor). La app detecta si Supabase está configurado; si no, funciona como ahora en modo demo local.

### Base de datos (`supabase/schema.sql`)
- `profiles`: `id` (auth.users), `role` (`parent`/`student`), `name`, `email`, `birth_date`, `course_id`, `avatar_id`, `parent_id`, `stars`, `streak_days`, `created_at`.
- `missions`: migradas desde `localStorage`, con `parent_id` y `student_id`.
- `attempt_logs`: migrados desde `localStorage`, con `steps_log` JSONB y `student_id`.
- RLS: cada padre ve y gestiona sus alumnos, misiones e intentos; cada alumno ve su perfil, misiones e intentos y registra sus propios intentos.

### Autenticación y rutas
- `/login` y `/register`: formularios kawaii con server actions; el registro crea cuenta de padre.
- `src/proxy.ts` (nuevo convenio Proxy de Next.js 16): refresca la sesión de Supabase y protege `/`, `/parent` y `/study/*`. En modo demo no interviene.
- Panel del padre (`/parent`) comprobado en servidor: solo rol `parent`.
- Home `/`: padre redirige a `/parent`; alumno ve su dashboard; en modo demo se mantiene el selector de perfiles actual.

### Altas y datos
- `POST /api/students` (Route Handler): verifica sesión de padre, valida datos, crea usuario en Supabase Auth con `SUPABASE_SERVICE_ROLE_KEY` (email confirmado) e inserta `profiles` con `parent_id`.
- Componente `AddStudentForm` con campos nombre, email, contraseña inicial, curso, fecha de nacimiento y avatar; recarga la lista al crear.
- `ParentDashboard` usa perfiles dinámicos (`role = 'student'`), muestra avatar/edad/curso y calcula atascos desde los intentos cargados.
- `StudentDashboard`, `ParentDashboard` y `StepSolver` leen/escriben en Supabase cuando está configurado; en modo demo mantienen el store local y sus funciones síncronas.

### Avatares
`AVATAR_OPTIONS` con 6 avatares kawaii (emoji + color pastel) y componente `StudentAvatar` con fallback.

### Pruebas
- Tests nuevos para validación de alta de alumno y `StudentAvatar`.
- Mantener intactos los tests existentes del modo demo.
- Verificar con `npm test`, `tsc --noEmit`, `npm run lint` y `npm run build`.
