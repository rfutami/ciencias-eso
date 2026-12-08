'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { CURRICULUM_TOPICS } from '@/lib/curriculum';
import {
  createParentMission,
  getState,
  getStudentBottlenecks,
  resetState,
  type FamilyState,
} from '@/lib/store/family-store';
import type { DifficultyLevel, ExerciseInstance } from '@/types/exercise';

const CHILD_IDS = ['hijo-2eso', 'hijo-1bach'] as const;

const IMPORTER_KEY = 'insti-custom-exercises-v1';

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

export default function ParentDashboard() {
  const [state, setState] = useState<FamilyState>(() => getState());
  const [form, setForm] = useState({
    studentId: 'hijo-2eso',
    topicId: CURRICULUM_TOPICS[0].id,
    level: '1',
    targetCount: '5',
    dueDate: '',
    note: '',
  });
  const [formMsg, setFormMsg] = useState<string | null>(null);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [importOk, setImportOk] = useState<string | null>(null);
  const [imported, setImported] = useState<ExerciseInstance[]>(() => readImportedExercises());

  function refresh() {
    setState(getState());
  }

  function handleCreateMission(event: FormEvent) {
    event.preventDefault();
    const topic = CURRICULUM_TOPICS.find((t) => t.id === form.topicId);
    if (!topic) return;
    const level = Number(form.level) as DifficultyLevel;
    const targetCount = Math.min(50, Math.max(1, Math.round(Number(form.targetCount)) || 1));
    createParentMission({
      studentId: form.studentId,
      subjectId: topic.subjectId,
      courseId: topic.courseId,
      topicId: topic.id,
      level,
      targetCount,
      dueDate: form.dueDate,
      note: form.note,
    });
    refresh();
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
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-sky-300">👨 Panel del Padre</h1>
        <p className="text-slate-400">Resumen de progreso, atascos y misiones de tus hijos.</p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        {CHILD_IDS.map((childId) => {
          const profile = state.profiles.find((p) => p.id === childId);
          const stats = childStats(state, childId);
          return (
            <div key={childId} className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
              <h2 className="text-xl font-bold text-slate-100">{profile?.name ?? childId}</h2>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-slate-800/70 p-3">
                  <dt className="text-slate-400">Ejercicios hoy</dt>
                  <dd className="text-2xl font-bold text-emerald-400">{stats.todayCount}</dd>
                </div>
                <div className="rounded-lg bg-slate-800/70 p-3">
                  <dt className="text-slate-400">Ejercicios totales</dt>
                  <dd className="text-2xl font-bold text-sky-300">{stats.completed}</dd>
                </div>
                <div className="rounded-lg bg-slate-800/70 p-3">
                  <dt className="text-slate-400">Acierto 1er intento</dt>
                  <dd className="text-2xl font-bold text-emerald-400">{stats.firstTryPct}%</dd>
                </div>
                <div className="rounded-lg bg-slate-800/70 p-3">
                  <dt className="text-slate-400">Minutos hoy</dt>
                  <dd className="text-2xl font-bold text-sky-300">{stats.minutesToday}</dd>
                </div>
                <div className="rounded-lg bg-slate-800/70 p-3">
                  <dt className="text-slate-400">Minutos esta semana</dt>
                  <dd className="text-2xl font-bold text-sky-300">{stats.minutesWeek}</dd>
                </div>
                <div className="rounded-lg bg-slate-800/70 p-3">
                  <dt className="text-slate-400">Estrellas</dt>
                  <dd className="text-2xl font-bold text-amber-300">⭐ {stats.stars}</dd>
                </div>
              </dl>
            </div>
          );
        })}
      </section>

      <section className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <h2 className="text-xl font-bold text-rose-300">📡 Radar de Atascos</h2>
        {CHILD_IDS.map((childId) => {
          const bottlenecks = getStudentBottlenecks(childId).slice(0, 5);
          const profile = state.profiles.find((p) => p.id === childId);
          if (bottlenecks.length === 0) {
            return (
              <p key={childId} className="text-sm text-slate-500">
                {profile?.name ?? childId}: sin atascos detectados todavía.
              </p>
            );
          }
          return (
            <div key={childId} className="space-y-2">
              <h3 className="font-semibold text-slate-200">{profile?.name ?? childId}</h3>
              <ul className="grid gap-2 md:grid-cols-2">
                {bottlenecks.map((b) => (
                  <li
                    key={b.errorTag}
                    className="rounded-lg bg-slate-800/70 border border-slate-700 px-3 py-2 flex items-center justify-between gap-3"
                  >
                    <span className="text-sm text-slate-200">
                      {humanLabel(b.errorTag)}{' '}
                      <code className="text-xs text-slate-500">{b.errorTag}</code>
                    </span>
                    <span className="rounded-full bg-rose-500/15 border border-rose-700/50 px-2.5 py-0.5 text-xs font-bold text-rose-300">
                      {b.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      <section className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <h2 className="text-xl font-bold text-emerald-300">🎯 Creador de Misiones</h2>
        <form onSubmit={handleCreateMission} className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="mission-child" className="text-sm font-medium text-slate-300">
              Hijo
            </label>
            <select
              id="mission-child"
              value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
            >
              <option value="hijo-2eso">Hijo 2º ESO</option>
              <option value="hijo-1bach">Hijo 1º Bach</option>
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-topic" className="text-sm font-medium text-slate-300">
              Tema
            </label>
            <select
              id="mission-topic"
              value={form.topicId}
              onChange={(e) => setForm({ ...form, topicId: e.target.value })}
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
            >
              {CURRICULUM_TOPICS.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.name} ({topic.subjectId} · {topic.courseId})
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-level" className="text-sm font-medium text-slate-300">
              Nivel
            </label>
            <select
              id="mission-level"
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
            >
              <option value="1">1 ⭐ Nivel Base</option>
              <option value="2">2 ⭐⭐ Nivel Medio</option>
              <option value="3">3 ⭐⭐⭐ Nivel Avanzado</option>
              <option value="4">4 ⭐⭐⭐⭐ Nivel Experto</option>
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-target" className="text-sm font-medium text-slate-300">
              Ejercicios objetivo
            </label>
            <input
              id="mission-target"
              type="number"
              min={1}
              max={50}
              value={form.targetCount}
              onChange={(e) => setForm({ ...form, targetCount: e.target.value })}
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-due" className="text-sm font-medium text-slate-300">
              Fecha límite
            </label>
            <input
              id="mission-due"
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="mission-note" className="text-sm font-medium text-slate-300">
              Nota
            </label>
            <input
              id="mission-note"
              type="text"
              placeholder="Ej. Repasa los senos para el examen"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100 placeholder:text-slate-500"
            />
          </div>
          <div className="md:col-span-2 space-y-2">
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-2 font-bold text-white transition-colors"
            >
              Crear misión
            </button>
            {formMsg ? <p className="text-sm text-emerald-300">{formMsg}</p> : null}
          </div>
        </form>
      </section>

      <section className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <h2 className="text-xl font-bold text-sky-300">📥 Importador de Ejercicios (MVP)</h2>
        <p className="text-sm text-slate-400">
          Pega aquí un ejercicio en JSON con la estructura ExerciseInstance. La conexión con las
          sesiones de estudio llegará en la Fase 2.
        </p>
        <textarea
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          rows={6}
          placeholder='{"id": "…", "topicId": "…", "level": 1, "steps": [{ "stepNumber": 1, "expectedAnswers": ["…"] }], "title": "…"}'
          className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 font-mono text-xs text-slate-100 placeholder:text-slate-500"
        />
        <button
          type="button"
          onClick={handleImport}
          className="rounded-lg bg-sky-600 hover:bg-sky-500 px-5 py-2 font-bold text-white transition-colors"
        >
          Importar ejercicio
        </button>
        {importError ? <p className="text-sm text-rose-400">{importError}</p> : null}
        {importOk ? <p className="text-sm text-emerald-300">{importOk}</p> : null}
        {imported.length > 0 ? (
          <ul className="space-y-2">
            {imported.map((ex) => (
              <li
                key={ex.id}
                className="rounded-lg bg-slate-800/70 border border-slate-700 px-3 py-2 flex items-center justify-between gap-3"
              >
                <span className="text-sm text-slate-200">
                  {ex.title} <code className="text-xs text-slate-500">{ex.topicId}</code>
                </span>
                <button
                  type="button"
                  onClick={() => handleDeleteImported(ex.id)}
                  className="rounded-md bg-slate-900 border border-slate-700 px-2.5 py-1 text-xs text-rose-300 hover:border-rose-600"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <section className="text-center">
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg bg-slate-900 border border-rose-800/60 px-4 py-2 text-sm font-semibold text-rose-300 hover:border-rose-600 transition-colors"
        >
          Restablecer datos de prueba
        </button>
      </section>
    </div>
  );
}
