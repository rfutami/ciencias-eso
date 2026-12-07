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
  });
});
