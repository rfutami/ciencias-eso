import { describe, it, expect, beforeEach } from 'vitest';
import {
  getInitialFamilyState,
  recordExerciseAttempt,
  createParentMission,
  getStudentBottlenecks,
} from '@/lib/store/family-store';

describe('family-store', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('crea los 3 perfiles familiares por defecto (Hijo 2º ESO, Hijo 1º Bach, Padre)', () => {
    const state = getInitialFamilyState();
    expect(state.profiles).toHaveLength(3);
  });

  it('actualiza el progreso de una misión asignada por el padre y otorga estrellas', () => {
    createParentMission({
      studentId: 'hijo-1bach',
      subjectId: 'FYQ',
      courseId: '1BACH',
      topicId: 'fyq-1bach-dinamica',
      level: 2,
      targetCount: 2,
      dueDate: '2026-12-10',
      note: 'Repaso plano inclinado',
    });

    const updated = recordExerciseAttempt({
      studentId: 'hijo-1bach',
      subjectId: 'FYQ',
      courseId: '1BACH',
      topicId: 'fyq-1bach-dinamica',
      level: 2,
      completed: true,
      earnedStar: true,
      durationSeconds: 95,
      stepsLog: [
        { stepNumber: 1, failedAttempts: 2, usedHint: true, usedExplanation: false, errorTag: 'descomposicion_px_seno' },
      ],
    });

    const mission = updated.missions.find((m) => m.topicId === 'fyq-1bach-dinamica');
    expect(mission?.completedCount).toBe(1);

    const bottlenecks = getStudentBottlenecks('hijo-1bach');
    expect(bottlenecks[0].errorTag).toBe('descomposicion_px_seno');

    expect(updated.profiles.find((p) => p.id === 'hijo-1bach')?.stars).toBe(1);
  });

  it('marca una misión como completada al alcanzar el targetCount', () => {
    createParentMission({
      studentId: 'hijo-2eso',
      subjectId: 'MAT',
      courseId: '2ESO',
      topicId: 'mat-2eso-fracciones',
      level: 1,
      targetCount: 1,
      dueDate: '2026-12-15',
      note: 'Una sola ronda',
    });

    const updated = recordExerciseAttempt({
      studentId: 'hijo-2eso',
      subjectId: 'MAT',
      courseId: '2ESO',
      topicId: 'mat-2eso-fracciones',
      level: 1,
      completed: true,
      earnedStar: false,
      durationSeconds: 60,
      stepsLog: [],
    });

    const mission = updated.missions.find((m) => m.topicId === 'mat-2eso-fracciones');
    expect(mission?.status).toBe('completed');
    expect(mission?.completedCount).toBe(1);
  });

  it('no avanza una misión ya completada cuando llegan más intentos', () => {
    createParentMission({
      studentId: 'hijo-1bach',
      subjectId: 'FYQ',
      courseId: '1BACH',
      topicId: 'fyq-1bach-energia',
      level: 1,
      targetCount: 1,
      dueDate: '2026-12-15',
      note: 'Guard de completadas',
    });

    const attempt = (durationSeconds: number) =>
      recordExerciseAttempt({
        studentId: 'hijo-1bach',
        subjectId: 'FYQ',
        courseId: '1BACH',
        topicId: 'fyq-1bach-energia',
        level: 1,
        completed: true,
        earnedStar: false,
        durationSeconds,
        stepsLog: [],
      });

    const first = attempt(60);
    expect(first.missions[0]?.status).toBe('completed');

    const second = attempt(90);
    const mission = second.missions.find((m) => m.topicId === 'fyq-1bach-energia');
    expect(mission?.status).toBe('completed');
    expect(mission?.completedCount).toBe(1);
  });
});
