# Edición de fichas de alumnos desde el panel del padre

**Fecha:** 2026-12-16

## Objetivo
Permitir al padre editar la ficha de cada alumno: nombre, email, curso, fecha de nacimiento, avatar y contraseña opcional.

## Diseño
- `parseStudentUpdateInput` valida los mismos campos que el alta; la contraseña es opcional (vacía = no se cambia; si se indica, mínimo 6 caracteres).
- `PATCH /api/students/[id]`: verifica sesión de padre y que el alumno pertenece a `parent_id`; actualiza Auth con `admin.auth.admin.updateUserById` (email, contraseña opcional, `email_confirm: true`) y actualiza `profiles`.
- Componente `StudentForm` reutilizable para alta y edición (mismo formulario, distinto método HTTP).
- En `ParentDashboard`, botón “✏️ Editar ficha” por alumno que despliega el formulario precargado; al guardar recarga la lista.
- En modo demo local no se muestra la edición.
- Tests nuevos de validación de edición; mantener el resto de tests.
