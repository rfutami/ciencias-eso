import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import StudentDashboard from '@/components/StudentDashboard';
import ParentDashboard from '@/components/ParentDashboard';
import StepSolver from '@/components/StepSolver';
import HomePage from '@/app/page';
import {
  createParentMission,
  getState,
  recordExerciseAttempt,
  resetState,
  type FamilyState,
} from '@/lib/store/family-store';
import type { ExerciseInstance } from '@/types/exercise';

vi.mock('katex/dist/katex.min.css', () => ({}));

const twoStepExercise: ExerciseInstance = {
  id: 'test-ex-sumas',
  subjectId: 'MAT',
  courseId: '2ESO',
  blockId: 'numeros',
  topicId: 'mat-2eso-numeros',
  level: 1,
  source: 'generator',
  title: 'Sumas sencillas',
  statementLatex: 'Calcula las siguientes sumas sencillas.',
  visualSpec: { type: 'function_plot', config: { m: 1, n: 0 } },
  steps: [
    {
      stepNumber: 1,
      instruction: 'Suma 2 más 2.',
      expressionTemplateLatex: String.raw`\(2 + 2 = ?\)`,
      inputType: 'number',
      expectedAnswers: ['4'],
      hintLatex: 'Cuenta con los dedos.',
      explanationLatex: '2 + 2 = 4.',
      errorTag: 'suma_basica',
    },
    {
      stepNumber: 2,
      instruction: 'Suma 3 más 4.',
      expressionTemplateLatex: String.raw`\(3 + 4 = ?\)`,
      inputType: 'number',
      expectedAnswers: ['7'],
      hintLatex: 'Cuenta despacio del 3 al 7.',
      explanationLatex: '3 + 4 = 7.',
      errorTag: 'suma_basica',
    },
  ],
};

beforeEach(() => {
  localStorage.clear();
  resetState();
});

describe('StudentDashboard', () => {
  it('muestra la misión de papá con tema, nivel, progreso y nota', () => {
    createParentMission({
      studentId: 'hijo-1bach',
      subjectId: 'MAT',
      courseId: '1BACH',
      topicId: 'mat-1bach-trigonometria',
      level: 2,
      targetCount: 5,
      dueDate: '2026-12-20',
      note: 'Practica senos y cosenos',
    });

    render(<StudentDashboard studentId="hijo-1bach" />);

    expect(screen.getByText(/Misiones de Papá/)).toBeInTheDocument();
    expect(screen.getAllByText('Trigonometría').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Practica senos y cosenos/)).toBeInTheDocument();
    expect(screen.getByText(/0\/5/)).toBeInTheDocument();
    const continueLink = screen.getByRole('link', { name: /Continuar/ });
    expect((continueLink as HTMLAnchorElement).getAttribute('href')).toBe(
      '/study/mat-1bach-trigonometria?level=2&student=hijo-1bach'
    );
  });

  it('muestra el catálogo con 4 enlaces de nivel por tema', () => {
    render(<StudentDashboard studentId="hijo-1bach" />);

    expect(screen.getByText('Trigonometría')).toBeInTheDocument();
    const links = screen
      .getAllByRole('link')
      .filter((l) =>
        (l as HTMLAnchorElement)
          .getAttribute('href')
          ?.includes('/study/mat-1bach-trigonometria?level=')
      );
    expect(links).toHaveLength(4);
  });

  it('limita el catálogo del alumno de 2º ESO a Matemáticas', () => {
    render(<StudentDashboard studentId="hijo-2eso" />);

    expect(screen.getByText('Números, Fracciones y Potencias')).toBeInTheDocument();
    expect(screen.queryByText('Trigonometría')).not.toBeInTheDocument();
    expect(screen.queryByText('Formulación y Nomenclatura')).not.toBeInTheDocument();
  });
});

describe('ParentDashboard', () => {
  it('crea una misión desde el formulario y la persiste en el estado', () => {
    render(<ParentDashboard />);

    fireEvent.change(screen.getByLabelText('Tema'), {
      target: { value: 'mat-2eso-numeros' },
    });
    fireEvent.change(screen.getByLabelText('Nivel'), { target: { value: '3' } });
    fireEvent.change(screen.getByLabelText('Ejercicios objetivo'), {
      target: { value: '7' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Crear misión/ }));

    const mission = getState().missions[0];
    expect(mission).toBeDefined();
    expect(mission.studentId).toBe('hijo-2eso');
    expect(mission.subjectId).toBe('MAT');
    expect(mission.courseId).toBe('2ESO');
    expect(mission.topicId).toBe('mat-2eso-numeros');
    expect(mission.level).toBe(3);
    expect(mission.targetCount).toBe(7);
    expect(screen.getByText(/Misión creada/)).toBeInTheDocument();
  });

  it('muestra el radar de atascos con etiquetas legibles en español', () => {
    recordExerciseAttempt({
      studentId: 'hijo-1bach',
      subjectId: 'MAT',
      courseId: '1BACH',
      topicId: 'mat-1bach-trigonometria',
      level: 1,
      completed: true,
      earnedStar: false,
      durationSeconds: 120,
      stepsLog: [
        {
          stepNumber: 1,
          failedAttempts: 3,
          usedHint: false,
          usedExplanation: false,
          errorTag: 'denominador_comun',
        },
      ],
    });

    render(<ParentDashboard />);

    expect(screen.getByText(/denominador_comun/)).toBeInTheDocument();
    expect(screen.getByText(/Denominador común/)).toBeInTheDocument();
  });

  it('muestra acierto al primer intento y tiempo de estudio hoy/esta semana', () => {
    const attempt = (durationSeconds: number, failedAttempts: number, completed: boolean) =>
      recordExerciseAttempt({
        studentId: 'hijo-1bach',
        subjectId: 'MAT',
        courseId: '1BACH',
        topicId: 'mat-1bach-trigonometria',
        level: 1,
        completed,
        earnedStar: false,
        durationSeconds,
        stepsLog: [
          {
            stepNumber: 1,
            failedAttempts,
            usedHint: false,
            usedExplanation: false,
            errorTag: 'razon_seno',
          },
        ],
      });

    attempt(420, 0, true);
    attempt(360, 1, true);
    attempt(300, 1, true);
    attempt(240, 0, true);
    attempt(480, 0, true);
    attempt(600, 0, false);

    const raw = JSON.parse(
      localStorage.getItem('insti-family-state-v1') as string
    ) as FamilyState;
    const daysAgo = (days: number) => {
      const d = new Date();
      d.setDate(d.getDate() - days);
      return d.toISOString();
    };
    const offsets = [0, 0, 3, 3, 9, 0];
    raw.attemptLogs.forEach((log, i) => {
      log.createdAt = daysAgo(offsets[i]);
    });
    localStorage.setItem('insti-family-state-v1', JSON.stringify(raw));

    render(<ParentDashboard />);

    expect(screen.getAllByText('Minutos hoy').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Minutos esta semana').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('23')).toBeInTheDocument();
    expect(screen.getByText('32')).toBeInTheDocument();
    expect(screen.getAllByText('Acierto 1er intento').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('60%')).toBeInTheDocument();
  });
});

describe('HomePage', () => {
  it('selecciona un perfil, lo guarda en localStorage y muestra el panel del alumno', () => {
    render(<HomePage />);

    fireEvent.click(screen.getByRole('button', { name: /Hijo 1º Bach/ }));

    expect(localStorage.getItem('insti-active-student')).toBe('hijo-1bach');
    expect(screen.getByText('Trigonometría')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Cambiar de perfil/ }));

    expect(localStorage.getItem('insti-active-student')).toBeNull();
    expect(screen.getByRole('button', { name: /Hijo 2º ESO/ })).toBeInTheDocument();
  });
});

describe('StepSolver.onStepChange', () => {
  it('emite el índice del paso al avanzar', () => {
    const onStepChange = vi.fn();
    render(
      <StepSolver exercise={twoStepExercise} studentId="demo" onStepChange={onStepChange} />
    );

    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '4' } });
    fireEvent.click(screen.getByRole('button', { name: /Validar paso/ }));

    expect(onStepChange).toHaveBeenCalledTimes(1);
    expect(onStepChange).toHaveBeenCalledWith(1);
  });

  it('oculta el lienzo visual cuando hideVisual es true', () => {
    const { container } = render(
      <StepSolver exercise={twoStepExercise} studentId="demo" hideVisual />
    );
    expect(container.querySelector('svg')).toBeNull();
  });
});
