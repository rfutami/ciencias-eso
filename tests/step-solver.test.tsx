import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import StepSolver from '@/components/StepSolver';
import { getState, resetState } from '@/lib/store/family-store';
import type { ExerciseInstance } from '@/types/exercise';

vi.mock('katex/dist/katex.min.css', () => ({}));

const exercise: ExerciseInstance = {
  id: 'test-ex-sumas',
  subjectId: 'MAT',
  courseId: '2ESO',
  blockId: 'numeros',
  topicId: 'mat-2eso-fracciones',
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

describe('StepSolver', () => {
  beforeEach(() => {
    localStorage.clear();
    resetState();
  });

  it('muestra el enunciado con el paso 1 activo y el paso 2 bloqueado', () => {
    render(<StepSolver exercise={exercise} studentId="test-student" />);

    expect(screen.getByText('Calcula las siguientes sumas sencillas.')).toBeInTheDocument();
    expect(screen.getByText('Suma 2 más 2.')).toBeInTheDocument();
    expect(screen.getByText(/🔒 Paso 2/)).toBeInTheDocument();

    const inputs = screen.getAllByRole('textbox');
    expect(inputs).toHaveLength(1);
  });

  it('muestra un error en español y no avanza cuando la respuesta es incorrecta', () => {
    render(<StepSolver exercise={exercise} studentId="test-student" />);

    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '5' } });
    fireEvent.click(screen.getByRole('button', { name: /Validar paso/ }));

    expect(screen.getByText(/Esa no es la respuesta correcta/)).toBeInTheDocument();
    expect(screen.getByText(/🔒 Paso 2/)).toBeInTheDocument();
    expect(screen.getByText('Suma 2 más 2.')).toBeInTheDocument();
  });

  it('avanza al paso 2 y marca el paso 1 como hecho cuando la respuesta es correcta', () => {
    render(<StepSolver exercise={exercise} studentId="test-student" />);

    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '4' } });
    fireEvent.click(screen.getByRole('button', { name: /Validar paso/ }));

    expect(screen.getByText(/✓ Paso 1/)).toBeInTheDocument();
    expect(screen.queryByText(/🔒 Paso 2/)).not.toBeInTheDocument();
    expect(screen.getByText('Suma 3 más 4.')).toBeInTheDocument();
  });

  it('revela la pista al pulsar el botón de pista', () => {
    render(<StepSolver exercise={exercise} studentId="test-student" />);

    fireEvent.click(screen.getByRole('button', { name: /Pista/ }));

    expect(screen.getByText('Cuenta con los dedos.')).toBeInTheDocument();
  });

  it('completa el ejercicio, llama a onCompleted una vez con estrella y persiste el intento', () => {
    const onCompleted = vi.fn();
    render(<StepSolver exercise={exercise} studentId="test-student" onCompleted={onCompleted} />);

    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '4' } });
    fireEvent.click(screen.getByRole('button', { name: /Validar paso/ }));

    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '7' } });
    fireEvent.click(screen.getByRole('button', { name: /Validar paso/ }));

    expect(screen.getByText('¡Ejercicio completado!')).toBeInTheDocument();
    expect(onCompleted).toHaveBeenCalledTimes(1);
    expect(onCompleted).toHaveBeenCalledWith(true);

    const logs = getState().attemptLogs;
    expect(logs).toHaveLength(1);
    expect(logs[0].studentId).toBe('test-student');
    expect(logs[0].completed).toBe(true);
    expect(logs[0].earnedStar).toBe(true);
    expect(logs[0].stepsLog).toHaveLength(2);
    expect(logs[0].stepsLog[0]).toMatchObject({
      stepNumber: 1,
      failedAttempts: 0,
      usedHint: false,
      usedExplanation: false,
      errorTag: 'suma_basica',
    });
  });

  it('emite el índice del último paso al completar para sincronizar el lienzo visual', () => {
    const onStepChange = vi.fn();
    render(<StepSolver exercise={exercise} studentId="test-student" onStepChange={onStepChange} />);

    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '4' } });
    fireEvent.click(screen.getByRole('button', { name: /Validar paso/ }));

    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '7' } });
    fireEvent.click(screen.getByRole('button', { name: /Validar paso/ }));

    expect(screen.getByText('¡Ejercicio completado!')).toBeInTheDocument();
    expect(onStepChange).toHaveBeenCalledTimes(2);
    expect(onStepChange).toHaveBeenLastCalledWith(1);
  });

  it('no otorga estrella si se usó la explicación en algún paso', () => {
    const onCompleted = vi.fn();
    render(<StepSolver exercise={exercise} studentId="test-student" onCompleted={onCompleted} />);

    fireEvent.click(screen.getByRole('button', { name: /Ver explicación/ }));
    expect(screen.getByText('2 + 2 = 4.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Validar paso/ }));

    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: '7' } });
    fireEvent.click(screen.getByRole('button', { name: /Validar paso/ }));

    expect(onCompleted).toHaveBeenCalledTimes(1);
    expect(onCompleted).toHaveBeenCalledWith(false);

    const logs = getState().attemptLogs;
    expect(logs).toHaveLength(1);
    expect(logs[0].earnedStar).toBe(false);
    expect(logs[0].stepsLog[0].usedExplanation).toBe(true);
  });
});
