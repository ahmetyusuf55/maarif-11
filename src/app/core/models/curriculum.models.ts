export type SubjectId = 'matematik' | 'fizik' | 'kimya' | 'biyoloji';

export type SubjectThemeColor = 'blue' | 'indigo' | 'amber' | 'emerald';

export type SubjectIconType = 'function' | 'atom' | 'flask' | 'dna';

export type SimulationEngine = 'svg' | 'canvas';

export interface SimulationSpec {
  id: string;
  title: string;
  engine?: SimulationEngine;
  controls: string[];
  visuals: string;
  miniTask?: string;
}

export interface MaarifApproach {
  bridgeQuestion: string;
  skillFocus: string;
}

export interface MaarifPedagogy {
  style: string;
  lessonFlow: string[];
}

export interface TextContentBlock {
  id: string;
  type: 'text';
  title?: string;
  paragraphs: string[];
}

export interface FormulaContentBlock {
  id: string;
  type: 'formula';
  title?: string;
  latex: string;
  displayMode?: boolean;
  description?: string;
  variables?: Array<{
    symbol: string;
    meaning: string;
  }>;
}

export interface NoteContentBlock {
  id: string;
  type: 'note';
  variant: 'info' | 'warning' | 'tip';
  title: string;
  content: string;
  latex?: string;
}

export interface TableContentBlock {
  id: string;
  type: 'table';
  title?: string;
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface VisualContentBlock {
  id: string;
  type: 'visual';
  title: string;
  description: string;
  svgMarkup?: string;
  caption?: string;
}

export interface SimulationContentBlock {
  id: string;
  type: 'simulation';
  simulationId: string;
  title?: string;
  intro?: string;
}

export type ContentBlock =
  | TextContentBlock
  | FormulaContentBlock
  | NoteContentBlock
  | TableContentBlock
  | VisualContentBlock
  | SimulationContentBlock;

export type DifficultyLevel = 'temel' | 'orta' | 'ileri';

export interface QuizQuestion {
  id: string;
  question: string;
  latex?: string;
  svgVisual?: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  solutionSteps: string[];
  solutionLatex?: string;
  difficulty: DifficultyLevel;
  topicId?: string;
  subtopicTag?: string;
}

export type TurkishAlphabetLetter =
  | 'A'
  | 'B'
  | 'C'
  | 'Ç'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'Ğ'
  | 'H'
  | 'I'
  | 'İ'
  | 'J'
  | 'K'
  | 'L'
  | 'M'
  | 'N'
  | 'O'
  | 'Ö'
  | 'P'
  | 'R'
  | 'S'
  | 'Ş'
  | 'T'
  | 'U'
  | 'Ü'
  | 'V'
  | 'Y'
  | 'Z';

export interface ParollaItem {
  id: string;
  letter: TurkishAlphabetLetter;
  prompt: string;
  acceptedAnswers: string[];
  explanation: string;
}

export interface MatchingPair {
  id: string;
  concept: string;
  definition: string;
  latex?: string;
}

export interface TrueFalseCard {
  id: string;
  statement: string;
  isTrue: boolean;
  correction: string;
  subtopicTag?: string;
  latex?: string;
}

export interface Topic {
  id: string;
  unitId: string;
  subjectId: SubjectId;
  order: number;
  title: string;
  summary?: string;
  keyConcepts?: string[];
  maarifApproach?: MaarifApproach;
  estimatedMinutes: number;
  quizCount: number;
  simulation?: SimulationSpec;
  blocks: ContentBlock[];
  questions: QuizQuestion[];
  matchingPairs?: MatchingPair[];
  trueFalseCards?: TrueFalseCard[];
  isContentReady: boolean;
}

export interface Unit {
  id: string;
  subjectId: SubjectId;
  order: number;
  title: string;
  officialName?: string;
  hours?: number;
  outcomesRange?: string;
  summary?: string;
  unitExamQuestionCount: number;
  parollaWordCount: number;
  topics: Topic[];
  unitExamQuestions: QuizQuestion[];
  parollaItems: ParollaItem[];
  matchingPairs: MatchingPair[];
  trueFalseCards?: TrueFalseCard[];
}

export interface Subject {
  id: SubjectId;
  title: string;
  grade?: number;
  curriculum?: string;
  weeklyHours?: number;
  totalHours?: number;
  themeColor: SubjectThemeColor;
  icon: SubjectIconType;
  description: string;
  maarifPedagogy?: MaarifPedagogy;
  units: Unit[];
}

export interface CurriculumCatalog {
  schemaVersion: string;
  grade: number;
  curriculum: string;
  subjects: Subject[];
}
