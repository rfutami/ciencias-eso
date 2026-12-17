-- Esquema de usuarios, misiones e intentos para Insti
-- Ejecutar en el SQL Editor de Supabase.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('parent', 'student')),
  name text not null,
  email text not null,
  birth_date date,
  course_id text check (course_id in ('2ESO', '1BACH')),
  avatar_id text not null default 'cat',
  parent_id uuid references public.profiles (id) on delete cascade,
  stars integer not null default 0,
  streak_days integer not null default 0,
  created_at timestamptz not null default now(),
  constraint student_profile_fields check (
    (role = 'student' and parent_id is not null and course_id is not null and birth_date is not null)
    or (role = 'parent' and parent_id is null)
  )
);

create index if not exists profiles_parent_id_idx on public.profiles (parent_id);

create table if not exists public.missions (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references public.profiles (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  subject_id text not null check (subject_id in ('MAT', 'FYQ')),
  course_id text not null check (course_id in ('2ESO', '1BACH')),
  topic_id text not null,
  level integer not null check (level between 1 and 4),
  target_count integer not null check (target_count >= 1),
  completed_count integer not null default 0,
  due_date date,
  note text not null default '',
  status text not null default 'pending' check (status in ('pending', 'completed')),
  created_at timestamptz not null default now()
);

create index if not exists missions_student_id_idx on public.missions (student_id);
create index if not exists missions_parent_id_idx on public.missions (parent_id);

create table if not exists public.attempt_logs (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  subject_id text not null check (subject_id in ('MAT', 'FYQ')),
  course_id text not null check (course_id in ('2ESO', '1BACH')),
  topic_id text not null,
  level integer not null check (level between 1 and 4),
  completed boolean not null default false,
  earned_star boolean not null default false,
  duration_seconds integer not null default 0,
  steps_log jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists attempt_logs_student_id_idx on public.attempt_logs (student_id);
create index if not exists attempt_logs_created_at_idx on public.attempt_logs (created_at);

alter table public.profiles enable row level security;
alter table public.missions enable row level security;
alter table public.attempt_logs enable row level security;

drop policy if exists "profiles_select_own_or_children" on public.profiles;
create policy "profiles_select_own_or_children"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or parent_id = auth.uid());

drop policy if exists "profiles_update_own_or_children" on public.profiles;
create policy "profiles_update_own_or_children"
  on public.profiles for update
  to authenticated
  using (id = auth.uid() or parent_id = auth.uid())
  with check (id = auth.uid() or parent_id = auth.uid());

drop policy if exists "missions_select_related" on public.missions;
create policy "missions_select_related"
  on public.missions for select
  to authenticated
  using (parent_id = auth.uid() or student_id = auth.uid());

drop policy if exists "missions_insert_parent" on public.missions;
create policy "missions_insert_parent"
  on public.missions for insert
  to authenticated
  with check (parent_id = auth.uid());

drop policy if exists "missions_update_related" on public.missions;
create policy "missions_update_related"
  on public.missions for update
  to authenticated
  using (parent_id = auth.uid() or student_id = auth.uid())
  with check (parent_id = auth.uid() or student_id = auth.uid());

drop policy if exists "missions_delete_parent" on public.missions;
create policy "missions_delete_parent"
  on public.missions for delete
  to authenticated
  using (parent_id = auth.uid());

drop policy if exists "attempt_logs_select_related" on public.attempt_logs;
create policy "attempt_logs_select_related"
  on public.attempt_logs for select
  to authenticated
  using (
    student_id = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = attempt_logs.student_id and p.parent_id = auth.uid()
    )
  );

drop policy if exists "attempt_logs_insert_own" on public.attempt_logs;
create policy "attempt_logs_insert_own"
  on public.attempt_logs for insert
  to authenticated
  with check (student_id = auth.uid());

-- Permisos de tablas (RLS sigue filtrando filas para authenticated)
grant usage on schema public to authenticated, service_role;

grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.profiles to service_role;

grant select, insert, update, delete on public.missions to authenticated, service_role;

grant select, insert on public.attempt_logs to authenticated;
grant select, insert, update, delete on public.attempt_logs to service_role;
