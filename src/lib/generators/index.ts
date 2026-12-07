import { DifficultyLevel, ExerciseInstance } from '@/types/exercise';
import { generateFyq1Bach } from './fyq-1bach';
import { generateMat1Bach } from './mat-1bach';
import { generateMat2Eso } from './mat-2eso';

export function getExerciseForTopic(topicId: string, level: DifficultyLevel): ExerciseInstance {
  if (topicId.startsWith('mat-2eso-')) {
    return generateMat2Eso(topicId, level);
  }
  if (topicId.startsWith('mat-1bach-')) {
    return generateMat1Bach(topicId, level);
  }
  if (topicId.startsWith('fyq-1bach-')) {
    return generateFyq1Bach(topicId, level);
  }
  throw new Error(`Tema desconocido: ${topicId}`);
}
