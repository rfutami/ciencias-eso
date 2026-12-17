'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CURRICULUM_TOPICS } from '@/lib/curriculum';
import {
  computeStudentBottlenecks,
  createParentMission,
  getState,
  resetState,
  type FamilyState,
} from '@/lib/store/family-store';
import { createMissionInSupabase, fetchFamilyStateForParent } from '@/lib/data/supabase-store';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import type { CourseId, DifficultyLevel, ExerciseInstance } from '@/types/exercise';
import KawaiiMascot from '@/components/KawaiiMascot';
import StudentForm from '@/components/StudentForm';
import StudentAvatar from '@/components/StudentAvatar';

const IMPORTER_KEY = 'insti-custom-exercises-v1';

const COURSE_LABELS: Record<CourseId, string> = {
  '2ESO': '2º ESO',
  '1BACH': '1º Bachillerato',
};

function formatAge(birthDate?: string): string | null {
  if (!birthDate) return null;
  const birth = new Date(`${birthDate}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    age -= 1;
  }
  return `${age} años`;
}

const ERROR_LABELS: Record<string, string> = {
  denominador_comun: 'Denominador común',
  fraccion_equivalente: 'Fracciones equivalentes',
  suma_fracciones: 'Suma de fracciones',
  resta_fracciones: 'Resta de fracciones',
  producto_fracciones: 'Producto de fracciones',
  simplificacion: 'Simplificación de fracciones',
  raiz_cuadrada: 'Raíces cuadradas',
  despejar_incognita: 'Despejar la incógnita',
  despejar_cateto: 'Despejar el cateto',
  despejar_n: 'Despejar n en la ecuación',
  sustitucion: 'Sustituir valores en la fórmula',
  calculo_valor: 'Calcular el valor de la expresión',
  calculo_peso: 'Calcular el peso con g',
  calculo_moles: 'Calcular los moles',
  calculo_masa: 'Calcular la masa',
  calculo_fuerza: 'Calcular la fuerza',
  reduccion_unidad: 'Reducción de unidades',
  cuadrado_cateto: 'Cuadrado del cateto',
  suma_cuadrados: 'Suma de cuadrados',
  resta_cuadrados: 'Diferencia de cuadrados',
  doble_producto: 'Doble producto en identidad notable',
  identidad_notable: 'Identidades notables',
  ordenada_origen: 'Ordenada en el origen',
  pendiente: 'Pendiente de la recta',
  pendiente_dos_puntos: 'Pendiente con dos puntos',
  pendiente_contexto: 'Interpretar la pendiente',
  ordenada_contexto: 'Interpretar la ordenada',
  razones_angulos_notables: 'Razones de ángulos notables',
  modulo_vector: 'Módulo de un vector',
  modulo_cuadrados: 'Módulo con suma de cuadrados',
  factorizacion: 'Factorizar polinomios',
  valencia_elemento: 'Valencia del elemento',
  descomposicion_peso: 'Descomposición del peso',
  cruce_valencias: 'Cruce de valencias',
  aportacion_oxigeno: 'Aportación del oxígeno',
  aportacion_hidrogeno: 'Aportación del hidrógeno',
  compensar_cargas: 'Compensar cargas',
  energia_potencial: 'Energía potencial',
  energia_cinetica: 'Energía cinética',
  formula_peso: 'Fórmula del peso',
  formula_moles: 'Fórmula de los moles',
  formula_masa: 'Fórmula de la masa',
  leyes_newton: 'Leyes de Newton',
  regla_potencia: 'Regla de la potencia',
  regla_producto: 'Regla del producto',
  derivada_potencia: 'Derivada de potencias',
  derivada_lineal: 'Derivada de funciones lineales',
  derivada_suma: 'Derivada de sumas',
  derivada_factores: 'Derivada de productos',
  producto_escalar: 'Producto escalar',
  producto_componentes: 'Producto por componentes',
  producto_pv: 'Producto p·V',
  producto_rt: 'Producto n·R·T',
  ecuacion_recta: 'Ecuación de la recta',
  ecuacion_mrua: 'Ecuación del MRUA',
  ecuacion_explicita: 'Ecuación explícita',
  ecuacion_tangente: 'Ecuación de la recta tangente',
  potencia_equivalente: 'Potencias equivalentes',
  logaritmo_potencia: 'Logaritmo de una potencia',
  definicion_logaritmo: 'Definición de logaritmo',
  propiedad_producto: 'Propiedad del producto',
  modulo_complejo: 'Módulo de un número complejo',
  igualar_exponentes: 'Igualar exponentes',
  razon_seno: 'Razón seno',
  razon_coseno: 'Razón coseno',
  razon_tangente: 'Razón tangente',
  cuadrado_seno: 'Cuadrado del seno',
  identidad_fundamental: 'Identidad fundamental',
  teorema_coseno: 'Teorema del coseno',
  angulo_vectores: 'Ángulo entre vectores',
  division_terminos: 'División de términos',
  limite_infinito: 'Límites en el infinito',
  coeficientes_grados: 'Coeficientes por grados',
  evaluar_derivada: 'Evaluar la derivada',
  valor_funcion: 'Valor de la función',
  pendiente_tangente: 'Pendiente de la tangente',
  proporcion_directa: 'Proporcionalidad directa',
  proporcion_inversa: 'Proporcionalidad inversa',
  proporcion_estequiometrica: 'Proporción estequiométrica',
  constante_inversa: 'Constante de proporcionalidad inversa',
  reactivo_limitante: 'Reactivo limitante',
  moles_producto: 'Moles del producto',
  tipo_movimiento: 'Tipo de movimiento',
  mru_distancia: 'Distancia en MRU',
  mrua_velocidad: 'Velocidad en MRUA',
  aceleracion_gravedad: 'Aceleración de la gravedad',
  aceleracion_plano: 'Aceleración en plano inclinado',
  caida_libre: 'Caída libre',
  componente_horizontal: 'Componente horizontal',
  componente_vertical: 'Componente vertical',
  tiempo_vuelo: 'Tiempo de vuelo',
  alcance: 'Alcance del proyectil',
  cuadrado_velocidad: 'Cuadrado de la velocidad',
  coseno_angulo: 'Coseno del ángulo',
  fuerza_distancia: 'Fuerza por distancia',
  trabajo: 'Trabajo realizado',
  conservacion_energia: 'Conservación de la energía',
  velocidad_final: 'Velocidad final',
  transposicion_terminos: 'Transposición de términos',
  quitar_denominadores: 'Quitar denominadores',
  signo_menos_delante_parentesis: 'Signo menos delante de paréntesis',
  discriminante: 'Discriminante',
  raiz_discriminante: 'Raíz del discriminante',
  formula_cuadratica: 'Fórmula cuadrática',
  seleccion_teorema: 'Seleccionar el teorema',
  planteamiento_pitagoras: 'Planteamiento de Pitágoras',
  calculo_descuento: 'Calcular el descuento',
  resta_descuento: 'Restar el descuento',
  calculo_iva: 'Calcular el IVA',
  precio_final: 'Precio final',
  termino_independiente: 'Término independiente',
  propiedad_distributiva: 'Propiedad distributiva',
  cambio_unidades: 'Cambio de unidades',
  distancia_frenado: 'Distancia de frenado',
  tiempo_frenado: 'Tiempo de frenado',
  planteamiento_ecuacion: 'Planteamiento de la ecuación',
  pendiente_vector: 'Pendiente a partir del vector director',
  raiz_cos: 'Raíz del coseno',
};

function humanLabel(errorTag: string): string {
  return (
    ERROR_LABELS[errorTag] ??
    errorTag
      .replace(/_/g, ' ')
      .replace(/^\w/, (c) => c.toUpperCase())
  );
}

function isExerciseInstance(obj: unknown): obj is ExerciseInstance {
  if (typeof obj !== 'object' || obj === null) return false;
  const o = obj as Record<string, unknown>;
  return (
    typeof o.id === 'string' &&
    typeof o.topicId === 'string' &&
    typeof o.level === 'number' &&
    typeof o.title === 'string' &&
    Array.isArray(o.steps) &&
    o.steps.every(
      (step) =>
        typeof step === 'object' &&
        step !== null &&
        typeof (step as Record<string, unknown>).stepNumber === 'number' &&
        Array.isArray((step as Record<string, unknown>).expectedAnswers) &&
        ((step as Record<string, unknown>).expectedAnswers as unknown[]).every(
          (answer) => typeof answer === 'string'
        )
    )
  );
}

function readImportedExercises(): ExerciseInstance[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(IMPORTER_KEY);
    return raw ? (JSON.parse(raw) as ExerciseInstance[]) : [];
  } catch {
    return [];
  }
}

function saveImportedExercises(exercises: ExerciseInstance[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(IMPORTER_KEY, JSON.stringify(exercises));
}

const MS_PER_DAY = 86_400_000;

function startOfLocalDay(iso: string): number {
  const d = new Date(iso);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function childStats(state: FamilyState, childId: string) {
  const logs = state.attemptLogs.filter((l) => l.studentId === childId);
  const completed = logs.filter((l) => l.completed);
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const weekStart = todayStart - 6 * MS_PER_DAY;
  const todayLogs = logs.filter((l) => startOfLocalDay(l.createdAt) === todayStart);
  const weekLogs = logs.filter((l) => {
    const s = startOfLocalDay(l.createdAt);
    return s >= weekStart && s <= todayStart;
  });
  const minutesToday = Math.round(
    todayLogs.reduce((acc, l) => acc + l.durationSeconds, 0) / 60
  );
  const minutesWeek = Math.round(
    weekLogs.reduce((acc, l) => acc + l.durationSeconds, 0) / 60
  );
  const todayCount = completed.filter(
    (l) => startOfLocalDay(l.createdAt) === todayStart
  ).length;
  const firstTryOk = completed.filter(
    (l) => l.stepsLog.length > 0 && l.stepsLog[0].failedAttempts === 0
  ).length;
  const firstTryPct =
    completed.length === 0 ? 0 : Math.round((100 * firstTryOk) / completed.length);
  const stars = state.profiles.find((p) => p.id === childId)?.stars ?? 0;
  return {
    completed: completed.length,
    minutesToday,
    minutesWeek,
    firstTryPct,
    stars,
    todayCount,
  };
}

export interface ParentDashboardProps {
  parentId?: string;
}

export default function ParentDashboard({ parentId }: ParentDashboardProps = {}) {
  const supabaseMode = isSupabaseConfigured();
  const [state, setState] = useState<FamilyState>(() =>
    supabaseMode ? { profiles: [], missions: [], attemptLogs: [] } : getState()
  );
  const [form, setForm] = useState(() => ({
    studentId: getState().profiles.find((p) => p.role === 'student')?.id ?? 'hijo-2eso',
    topicId: CURRICULUM_TOPICS[0].id,
    level: '1',
    targetCount: '5',
    dueDate: '',
    note: '',
  }));
  const [formMsg, setFormMsg] = useState<string | null>(null);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [importOk, setImportOk] = useState<string | null>(null);
  const [imported, setImported] = useState<ExerciseInstance[]>(() => readImportedExercises());

  const childProfiles = state.profiles.filter((p) => p.role === 'student');

  function applyLoadedState(next: FamilyState) {
    setState(next);
    const students = next.profiles.filter((p) => p.role === 'student');
    setForm((f) =>
      students.some((p) => p.id === f.studentId) || students.length === 0
        ? f
        : { ...f, studentId: students[0].id }
    );
  }

  async function reloadSupabase() {
    if (!supabaseMode || !parentId) return;
    const next = await fetchFamilyStateForParent(parentId);
    applyLoadedState(next);
  }

  useEffect(() => {
    if (!supabaseMode || !parentId) return;
    let active = true;
    fetchFamilyStateForParent(parentId)
      .then((next) => {
        if (!active) return;
        setState(next);
        const students = next.profiles.filter((p) => p.role === 'student');
        setForm((f) =>
          students.some((p) => p.id === f.studentId) || students.length === 0
            ? f
            : { ...f, studentId: students[0].id }
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [supabaseMode, parentId]);

  function refresh() {
    setState(getState());
  }

  async function handleCreateMission(event: FormEvent) {
    event.preventDefault();
    const topic = CURRICULUM_TOPICS.find((t) => t.id === form.topicId);
    if (!topic) return;
    const level = Number(form.level) as DifficultyLevel;
    const targetCount = Math.min(50, Math.max(1, Math.round(Number(form.targetCount)) || 1));
    const input = {
      studentId: form.studentId,
      subjectId: topic.subjectId,
      courseId: topic.courseId,
      topicId: topic.id,
      level,
      targetCount,
      dueDate: form.dueDate,
      note: form.note,
    };
    if (supabaseMode) {
      if (!parentId) return;
      try {
        await createMissionInSupabase(parentId, input);
        await reloadSupabase();
      } catch {
        setFormMsg('No se pudo crear la misión. Inténtalo de nuevo.');
        return;
      }
    } else {
      createParentMission(input);
      refresh();
    }
    const childName = state.profiles.find((p) => p.id === form.studentId)?.name ?? form.studentId;
    setFormMsg(`Misión creada para ${childName}: ${topic.name} (nivel ${level}).`);
  }

  function handleImport() {
    setImportError(null);
    setImportOk(null);
    try {
      const parsed: unknown = JSON.parse(importText);
      const candidates = Array.isArray(parsed) ? parsed : [parsed];
      if (candidates.length === 0 || !candidates.every(isExerciseInstance)) {
        throw new Error('la estructura no es un ExerciseInstance válido (id, topicId, level, steps con expectedAnswers)');
      }
      const next = [...imported, ...(candidates as ExerciseInstance[])];
      saveImportedExercises(next);
      setImported(next);
      setImportText('');
      setImportOk(`${candidates.length} ejercicio(s) importado(s).`);
    } catch (error) {
      setImportError(`JSON inválido: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  function handleDeleteImported(id: string) {
    const next = imported.filter((ex) => ex.id !== id);
    saveImportedExercises(next);
    setImported(next);
  }

  function handleReset() {
    if (typeof window !== 'undefined' && window.confirm('¿Seguro que quieres restablecer todos los datos de prueba?')) {
      resetState();
      refresh();
    }
  }

  return (
    <div className="space-y-8">
      <header className="kawaii-card flex flex-wrap items-center gap-4 p-6">
        <KawaiiMascot variant="cloud" size={72} />
        <div className="space-y-1">
          <h1 className="kawaii-title text-3xl text-plum">👨 Panel del Padre</h1>
          <p className="text-plum-soft">Resumen de progreso, atascos y misiones de tus hijos.</p>
        </div>
      </header>

      <section className="kawaii-card p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="kawaii-title text-xl text-pink-600">👧 Mis alumnos</h2>
          <p className="text-sm text-plum-soft">
            Da de alta a tus hijos con su curso, fecha de nacimiento y avatar kawaii.
          </p>
        </div>
        {supabaseMode ? (
          <StudentForm
            mode="create"
            onSuccess={() => {
              void reloadSupabase().catch(() => {});
            }}
          />
        ) : (
          <p className="rounded-2xl border-2 border-purple-100 bg-purple-50/70 px-4 py-3 text-sm text-plum-soft">
            Modo demo local: configura las variables de Supabase para crear alumnos con login
            propio.
          </p>
        )}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {childProfiles.length === 0 ? (
          <p className="rounded-2xl border-2 border-purple-100 bg-white/70 px-4 py-3 text-sm text-plum-soft md:col-span-2">
            Aún no hay alumnos dados de alta.
          </p>
        ) : null}
        {childProfiles.map((profile) => {
          const childId = profile.id;
          const stats = childStats(state, childId);
          return (
            <div key={childId} className="kawaii-card p-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <StudentAvatar avatarId={profile.avatarId} size="md" />
                <div>
                  <h2 className="kawaii-title text-xl text-plum">{profile.name}</h2>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="kawaii-pill border border-purple-100 bg-purple-50 text-xs text-purple-700">
                      {COURSE_LABELS[profile.defaultCourse]}
                    </span>
                    {formatAge(profile.birthDate) ? (
                      <span className="kawaii-pill border border-pink-100 bg-pink-50 text-xs text-pink-600">
                        {formatAge(profile.birthDate)}
                      </span>
                    ) : null}
                  </div>
                </div>
                {supabaseMode ? (
                  <button
                    type="button"
                    onClick={() =>
                      setEditingStudentId(editingStudentId === childId ? null : childId)
                    }
                    className="kawaii-btn-secondary ml-auto px-3 py-1 text-xs"
                  >
                    {editingStudentId === childId ? 'Cerrar' : '✏️ Editar ficha'}
                  </button>
                ) : null}
              </div>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-purple-50/70 border-2 border-purple-100 p-3">
                  <dt className="text-plum-soft">Ejercicios hoy</dt>
                  <dd className="text-2xl font-bold text-emerald-600">{stats.todayCount}</dd>
                </div>
                <div className="rounded-2xl bg-purple-50/70 border-2 border-purple-100 p-3">
                  <dt className="text-plum-soft">Ejercicios totales</dt>
                  <dd className="text-2xl font-bold text-purple-700">{stats.completed}</dd>
                </div>
                <div className="rounded-2xl bg-purple-50/70 border-2 border-purple-100 p-3">
                  <dt className="text-plum-soft">Acierto 1er intento</dt>
                  <dd className="text-2xl font-bold text-emerald-600">{stats.firstTryPct}%</dd>
                </div>
                <div className="rounded-2xl bg-purple-50/70 border-2 border-purple-100 p-3">
                  <dt className="text-plum-soft">Minutos hoy</dt>
                  <dd className="text-2xl font-bold text-purple-700">{stats.minutesToday}</dd>
                </div>
                <div className="rounded-2xl bg-purple-50/70 border-2 border-purple-100 p-3">
                  <dt className="text-plum-soft">Minutos esta semana</dt>
                  <dd className="text-2xl font-bold text-purple-700">{stats.minutesWeek}</dd>
                </div>
                <div className="rounded-2xl bg-amber-50 border-2 border-amber-100 p-3">
                  <dt className="text-plum-soft">Estrellas</dt>
                  <dd className="text-2xl font-bold text-amber-600">⭐ {stats.stars}</dd>
                </div>
              </dl>
              {supabaseMode && editingStudentId === childId ? (
                <div className="rounded-2xl border-2 border-purple-100 bg-purple-50/50 p-4">
                  <StudentForm
                    key={childId}
                    mode="edit"
                    student={profile}
                    onCancel={() => setEditingStudentId(null)}
                    onSuccess={() => {
                      setEditingStudentId(null);
                      void reloadSupabase().catch(() => {});
                    }}
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </section>

      <section className="kawaii-card p-6 space-y-4">
        <h2 className="kawaii-title text-xl text-rose-600">📡 Radar de Atascos</h2>
        {childProfiles.length === 0 ? (
          <p className="text-sm text-plum-soft">Sin alumnos todavía.</p>
        ) : null}
        {childProfiles.map((profile) => {
          const childId = profile.id;
          const bottlenecks = computeStudentBottlenecks(state, childId).slice(0, 5);
          if (bottlenecks.length === 0) {
            return (
              <p key={childId} className="text-sm text-plum-soft">
                {profile.name}: sin atascos detectados todavía.
              </p>
            );
          }
          return (
            <div key={childId} className="space-y-2">
              <h3 className="font-bold text-plum">{profile.name}</h3>
              <ul className="grid gap-2 md:grid-cols-2">
                {bottlenecks.map((b) => (
                  <li
                    key={b.errorTag}
                    className="rounded-xl bg-purple-50/70 border-2 border-purple-100 px-3 py-2 flex items-center justify-between gap-3"
                  >
                    <span className="text-sm text-plum">
                      {humanLabel(b.errorTag)}{' '}
                      <code className="text-xs text-plum-soft">{b.errorTag}</code>
                    </span>
                    <span className="kawaii-pill border border-rose-200 bg-rose-100 px-2.5 py-0.5 text-xs text-rose-600">
                      {b.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      <section className="kawaii-card p-6 space-y-4">
        <h2 className="kawaii-title text-xl text-emerald-700">🎯 Creador de Misiones</h2>
        <form onSubmit={handleCreateMission} className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="mission-child" className="text-sm font-bold text-plum-soft">
              Hijo
            </label>
            <select
              id="mission-child"
              value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              className="kawaii-input"
            >
              {childProfiles.length === 0 ? <option value="">Sin alumnos</option> : null}
              {childProfiles.map((profile) => (
                <option key={profile.id} value={profile.id}>
                  {profile.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-topic" className="text-sm font-bold text-plum-soft">
              Tema
            </label>
            <select
              id="mission-topic"
              value={form.topicId}
              onChange={(e) => setForm({ ...form, topicId: e.target.value })}
              className="kawaii-input"
            >
              {CURRICULUM_TOPICS.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.name} ({topic.subjectId} · {topic.courseId})
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-level" className="text-sm font-bold text-plum-soft">
              Nivel
            </label>
            <select
              id="mission-level"
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
              className="kawaii-input"
            >
              <option value="1">1 ⭐ Nivel Base</option>
              <option value="2">2 ⭐⭐ Nivel Medio</option>
              <option value="3">3 ⭐⭐⭐ Nivel Avanzado</option>
              <option value="4">4 ⭐⭐⭐⭐ Nivel Experto</option>
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-target" className="text-sm font-bold text-plum-soft">
              Ejercicios objetivo
            </label>
            <input
              id="mission-target"
              type="number"
              min={1}
              max={50}
              value={form.targetCount}
              onChange={(e) => setForm({ ...form, targetCount: e.target.value })}
              className="kawaii-input"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-due" className="text-sm font-bold text-plum-soft">
              Fecha límite
            </label>
            <input
              id="mission-due"
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              className="kawaii-input"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-note" className="text-sm font-bold text-plum-soft">
              Nota
            </label>
            <input
              id="mission-note"
              type="text"
              placeholder="Ej. Repasa los senos para el examen"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="kawaii-input"
            />
          </div>
          <div className="md:col-span-2 space-y-2">
            <button type="submit" className="kawaii-btn px-5 py-2">
              Crear misión
            </button>
            {formMsg ? <p className="text-sm font-semibold text-emerald-700">{formMsg}</p> : null}
          </div>
        </form>
      </section>

      <section className="kawaii-card p-6 space-y-4">
        <h2 className="kawaii-title text-xl text-purple-700">📥 Importador de Ejercicios (MVP)</h2>
        <p className="text-sm text-plum-soft">
          Pega aquí un ejercicio en JSON con la estructura ExerciseInstance. La conexión con las
          sesiones de estudio llegará en la Fase 2.
        </p>
        <textarea
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          rows={6}
          placeholder='{"id": "…", "topicId": "…", "level": 1, "steps": [{ "stepNumber": 1, "expectedAnswers": ["…"] }], "title": "…"}'
          className="kawaii-input font-mono text-xs"
        />
        <button type="button" onClick={handleImport} className="kawaii-btn px-5 py-2">
          Importar ejercicio
        </button>
        {importError ? <p className="text-sm font-semibold text-rose-600">{importError}</p> : null}
        {importOk ? <p className="text-sm font-semibold text-emerald-700">{importOk}</p> : null}
        {imported.length > 0 ? (
          <ul className="space-y-2">
            {imported.map((ex) => (
              <li
                key={ex.id}
                className="rounded-xl bg-purple-50/70 border-2 border-purple-100 px-3 py-2 flex items-center justify-between gap-3"
              >
                <span className="text-sm text-plum">
                  {ex.title} <code className="text-xs text-plum-soft">{ex.topicId}</code>
                </span>
                <button
                  type="button"
                  onClick={() => handleDeleteImported(ex.id)}
                  className="rounded-full bg-white border-2 border-rose-100 px-3 py-1 text-xs font-semibold text-rose-500 transition-colors hover:border-rose-300"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {supabaseMode ? null : (
        <section className="text-center">
          <button
            type="button"
            onClick={handleReset}
            className="kawaii-btn-secondary border-rose-200 px-4 py-2 text-sm text-rose-600 hover:border-rose-300"
          >
            Restablecer datos de prueba
          </button>
        </section>
      )}
    </div>
  );
}
