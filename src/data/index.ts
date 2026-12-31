import { CHAPTERS, PDF_PATH } from './chapters';
import { QUIZ_QUESTIONS } from './quiz';
import { StudyQuestion } from './types';
import { UNIT_1_QUESTIONS } from './unit1';
import { UNIT_2_QUESTIONS } from './unit2';
import { UNIT_3_QUESTIONS } from './unit3';
import { UNIT_4_QUESTIONS } from './unit4';
import { UNIT_5_QUESTIONS } from './unit5';
import { UNIT_6_QUESTIONS } from './unit6';

export const ALL_QUESTIONS: StudyQuestion[] = [
  ...UNIT_1_QUESTIONS,
  ...UNIT_2_QUESTIONS,
  ...UNIT_3_QUESTIONS,
  ...UNIT_4_QUESTIONS,
  ...UNIT_5_QUESTIONS,
  ...UNIT_6_QUESTIONS,
];

export { CHAPTERS, PDF_PATH, QUIZ_QUESTIONS };
export type {
  AnswerSection,
  AnswerTable,
  CaseStudyNote,
  ChapterMeta,
  PriorityLevel,
  QuestionType,
  QuizQuestion,
  StudyQuestion,
} from './types';
