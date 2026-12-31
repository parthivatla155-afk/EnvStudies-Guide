export type QuestionType = 'short' | 'essay' | 'case-study';

export type PriorityLevel = 'Essential' | 'High Yield' | 'Frequently Asked';

export interface AnswerTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface AnswerSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: AnswerTable;
}

export interface CaseStudyNote {
  title: string;
  location?: string;
  summary: string;
}

export interface StudyQuestion {
  id: string;
  chapterId: number;
  number: string;
  type: QuestionType;
  marks: string;
  priority: PriorityLevel;
  question: string;
  pages: string;
  pdfPage: number;
  quickSummary: string;
  sections: AnswerSection[];
  keyTerms: string[];
  caseStudies?: CaseStudyNote[];
}

export interface ChapterMeta {
  id: number;
  unitLabel: string;
  title: string;
  shortTitle: string;
  bookPages: string;
  pdfStartPage: number;
  lectures: number;
  overview: string;
  topics: string[];
}

export interface QuizQuestion {
  id: string;
  chapterId: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  pageRef: string;
}
