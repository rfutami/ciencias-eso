import { StudentProfile, Mission, ExerciseAttemptLog } from '@/types/exercise';

export interface FamilyState {
  profiles: StudentProfile[];
  missions: Mission[];
  attemptLogs: ExerciseAttemptLog[];
}

const STORAGE_KEY = 'insti-family-state-v1';

const canUseStorage =
  typeof window !== 'undefined' && typeof localStorage !== 'undefined';

let memoryState: FamilyState | null = null;

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'id-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9);
}

function startOfLocalDay(iso: string): number {
  const d = new Date(iso);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

const MS_PER_DAY = 86_400_000;

function updateStreak(
  profile: StudentProfile,
  lastCompletedAt: string | undefined,
  nowIso: string
): void {
  if (!lastCompletedAt) {
    profile.streakDays = 1;
    return;
  }
  const diffDays = Math.round(
    (startOfLocalDay(nowIso) - startOfLocalDay(lastCompletedAt)) / MS_PER_DAY
  );
  if (diffDays === 0) {
    return;
  }
  if (diffDays === 1) {
    profile.streakDays += 1;
    return;
  }
  profile.streakDays = 1;
}

export function getInitialFamilyState(): FamilyState {
  return {
    profiles: [
      {
        id: 'hijo-2eso',
        name: 'Hijo 2º ESO',
        role: 'student',
        defaultCourse: '2ESO',
        stars: 0,
        streakDays: 0,
      },
      {
        id: 'hijo-1bach',
        name: 'Hijo 1º Bach',
        role: 'student',
        defaultCourse: '1BACH',
        stars: 0,
        streakDays: 0,
      },
      {
        id: 'padre',
        name: 'Padre',
        role: 'parent',
        defaultCourse: '1BACH',
        stars: 0,
        streakDays: 0,
      },
    ],
    missions: [],
    attemptLogs: [],
  };
}

function hasValidShape(value: unknown): value is FamilyState {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    Array.isArray(candidate.profiles) &&
    Array.isArray(candidate.missions) &&
    Array.isArray(candidate.attemptLogs)
  );
}

export function loadState(): FamilyState {
  if (canUseStorage) {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (!hasValidShape(parsed)) {
          return getInitialFamilyState();
        }
        return parsed as FamilyState;
      } catch {
        return getInitialFamilyState();
      }
    }
    return getInitialFamilyState();
  }
  return memoryState ?? getInitialFamilyState();
}

export function saveState(state: FamilyState): void {
  memoryState = state;
  if (canUseStorage) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

export function getState(): FamilyState {
  return loadState();
}

export function resetState(): FamilyState {
  const initial = getInitialFamilyState();
  saveState(initial);
  return initial;
}

export function createParentMission(
  input: Omit<Mission, 'id' | 'completedCount' | 'status'>
): FamilyState {
  const state = loadState();
  const mission: Mission = {
    ...input,
    id: createId(),
    completedCount: 0,
    status: 'pending',
  };
  state.missions.push(mission);
  saveState(state);
  return state;
}

export function recordExerciseAttempt(
  input: Omit<ExerciseAttemptLog, 'id' | 'createdAt'>
): FamilyState {
  const state = loadState();
  const log: ExerciseAttemptLog = {
    ...input,
    id: createId(),
    createdAt: new Date().toISOString(),
  };
  state.attemptLogs.push(log);

  if (input.completed) {
    const mission = state.missions.find(
      (m) =>
        m.status === 'pending' &&
        m.studentId === input.studentId &&
        m.subjectId === input.subjectId &&
        m.topicId === input.topicId &&
        m.level === input.level
    );
    if (mission) {
      mission.completedCount += 1;
      if (mission.completedCount >= mission.targetCount) {
        mission.status = 'completed';
      }
    }

    const profile = state.profiles.find((p) => p.id === input.studentId);
    if (profile) {
      const lastCompletedAt = state.attemptLogs
        .filter((a) => a.id !== log.id && a.studentId === input.studentId && a.completed)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0]?.createdAt;
      updateStreak(profile, lastCompletedAt, log.createdAt);
    }
  }

  if (input.earnedStar) {
    const profile = state.profiles.find((p) => p.id === input.studentId);
    if (profile) {
      profile.stars += 1;
    }
  }

  saveState(state);
  return state;
}

export function computeStudentBottlenecks(
  state: FamilyState,
  studentId: string
): Array<{ errorTag: string; count: number }> {
  const counts = new Map<string, number>();

  for (const log of state.attemptLogs) {
    if (log.studentId !== studentId) continue;
    for (const step of log.stepsLog) {
      const weight =
        step.failedAttempts + (step.usedHint ? 1 : 0) + (step.usedExplanation ? 2 : 0);
      counts.set(step.errorTag, (counts.get(step.errorTag) ?? 0) + weight);
    }
  }

  return Array.from(counts.entries())
    .map(([errorTag, count]) => ({ errorTag, count }))
    .sort((a, b) => b.count - a.count);
}

export function getStudentBottlenecks(
  studentId: string
): Array<{ errorTag: string; count: number }> {
  return computeStudentBottlenecks(loadState(), studentId);
}
