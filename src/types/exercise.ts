export type SubjectId = 'MAT' | 'FYQ';
export type CourseId = '2ESO' | '1BACH';
export type DifficultyLevel = 1 | 2 | 3 | 4;

export type VisualSpecType =
  | 'function_plot'
  | 'geometry_triangle'
  | 'trig_circle'
  | 'vector_plane'
  | 'fraction_bars'
  | 'algebra_area'
  | 'free_body_diagram'
  | 'kinematics_sim'
  | 'chemistry_reaction'
  | 'chemistry_structure'
  | 'energy_bars'
  | 'divisibility'
  | 'atom'
  | 'statistics';

export type StepInputType = 'number' | 'expression' | 'multi_value' | 'choice' | 'value_with_unit';

export interface ExerciseStep {
  stepNumber: number;
  instruction: string;
  expressionTemplateLatex: string;
  inputType: StepInputType;
  choices?: string[];
  expectedAnswers: string[];
  unit?: string;
  unitOptions?: string[];
  hintLatex: string;
  explanationLatex: string;
  errorTag: string;
}

export interface ExerciseInstance {
  id: string;
  subjectId: SubjectId;
  courseId: CourseId;
  blockId: string;
  topicId: string;
  level: DifficultyLevel;
  source: 'generator' | 'bank';
  title: string;
  statementLatex: string;
  visualSpec: {
    type: VisualSpecType;
    config: Record<string, any>;
  };
  steps: ExerciseStep[];
}

export interface StudentProfile {
  id: string;
  name: string;
  role: 'student' | 'parent';
  defaultCourse: CourseId;
  stars: number;
  streakDays: number;
  email?: string;
  birthDate?: string;
  avatarId?: string;
  parentId?: string | null;
}

export interface Mission {
  id: string;
  studentId: string;
  subjectId: SubjectId;
  courseId: CourseId;
  topicId: string;
  level: DifficultyLevel;
  targetCount: number;
  completedCount: number;
  dueDate: string;
  note: string;
  status: 'pending' | 'completed';
}

export interface StepAttemptRecord {
  stepNumber: number;
  failedAttempts: number;
  usedHint: boolean;
  usedExplanation: boolean;
  errorTag: string;
}

export interface ExerciseAttemptLog {
  id: string;
  studentId: string;
  subjectId: SubjectId;
  courseId: CourseId;
  topicId: string;
  level: DifficultyLevel;
  completed: boolean;
  earnedStar: boolean;
  stepsLog: StepAttemptRecord[];
  durationSeconds: number;
  createdAt: string;
}
