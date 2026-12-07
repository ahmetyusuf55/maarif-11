import type { QuizQuestion } from '../../core/models/curriculum.models';

export type QuizMode = 'topic-quiz' | 'unit-exam';

export type ReviewFilterMode = 'all' | 'wrong' | 'blank';

export interface SubtopicAnalysisItem {
  tag: string;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  accuracyPercentage: number;
  isWeak: boolean;
}

export interface QuizEvaluationResult {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  percentage: number;
  elapsedSeconds: number;
  subtopicAnalysis: SubtopicAnalysisItem[];
  weakSubtopics: string[];
}

export interface RichTextSegment {
  type: 'text' | 'inline-latex' | 'block-latex';
  value: string;
}

export function evaluateQuizAttempt(
  questions: readonly QuizQuestion[],
  answers: Readonly<Record<string, number | undefined>>,
  elapsedSeconds: number
): QuizEvaluationResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const subtopicBuckets = new Map<
    string,
    { total: number; correct: number; wrong: number; blank: number }
  >();

  for (const question of questions) {
    const tag = question.subtopicTag?.trim() || 'Genel Kavramlar';
    const bucket = subtopicBuckets.get(tag) ?? {
      total: 0,
      correct: 0,
      wrong: 0,
      blank: 0,
    };
    bucket.total += 1;

    const chosen = answers[question.id];
    if (chosen === undefined) {
      blankCount += 1;
      bucket.blank += 1;
    } else if (chosen === question.correctIndex) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      wrongCount += 1;
      bucket.wrong += 1;
    }

    subtopicBuckets.set(tag, bucket);
  }

  const subtopicAnalysis: SubtopicAnalysisItem[] = Array.from(subtopicBuckets.entries())
    .map(([tag, stats]) => {
      const accuracyPercentage =
        stats.total === 0 ? 0 : Math.round((stats.correct / stats.total) * 100);
      const isWeak = accuracyPercentage < 70 || stats.wrong > 0;
      return {
        tag,
        total: stats.total,
        correct: stats.correct,
        wrong: stats.wrong,
        blank: stats.blank,
        accuracyPercentage,
        isWeak,
      };
    })
    .sort((a, b) => a.accuracyPercentage - b.accuracyPercentage || b.wrong - a.wrong);

  const weakSubtopics = subtopicAnalysis
    .filter((item) => item.isWeak)
    .map((item) => item.tag);

  const percentage =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  return {
    totalQuestions,
    correctCount,
    wrongCount,
    blankCount,
    percentage,
    elapsedSeconds: Math.max(0, Math.round(elapsedSeconds)),
    subtopicAnalysis,
    weakSubtopics,
  };
}

export function filterReviewedQuestions(
  questions: readonly QuizQuestion[],
  answers: Readonly<Record<string, number | undefined>>,
  filter: ReviewFilterMode
): QuizQuestion[] {
  if (filter === 'all') {
    return [...questions];
  }
  if (filter === 'wrong') {
    return questions.filter((q) => {
      const chosen = answers[q.id];
      return chosen !== undefined && chosen !== q.correctIndex;
    });
  }
  return questions.filter((q) => answers[q.id] === undefined);
}

export function formatCountdownSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function splitInlineLatex(text: string): RichTextSegment[] {
  if (!text) {
    return [];
  }
  const segments: RichTextSegment[] = [];
  const pattern = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        value: text.slice(lastIndex, match.index),
      });
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$') && token.length > 4) {
      segments.push({
        type: 'block-latex',
        value: token.slice(2, -2).trim(),
      });
    } else if (token.startsWith('$') && token.endsWith('$') && token.length > 2) {
      segments.push({
        type: 'inline-latex',
        value: token.slice(1, -1).trim(),
      });
    } else {
      segments.push({
        type: 'text',
        value: token,
      });
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    segments.push({
      type: 'text',
      value: text.slice(lastIndex),
    });
  }

  return segments;
}

export function sanitizeSvgMarkup(rawSvg: string): string {
  const trimmed = rawSvg.trim();
  if (!trimmed.toLowerCase().includes('<svg')) {
    return '';
  }

  // Remove dangerous elements and attributes before rendering
  let cleaned = trimmed
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?>[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/<object[\s\S]*?>[\s\S]*?<\/object>/gi, '')
    .replace(/<embed[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(?:xlink:)?href\s*=\s*(?:"\s*(?:javascript|data):[^"]*"|'\s*(?:javascript|data):[^']*')/gi, '');

  // Extract outermost <svg>...</svg>
  const svgMatch = /<svg[\s\S]*<\/svg>/i.exec(cleaned);
  return svgMatch ? svgMatch[0] : '';
}

export function mapKeyToOptionIndex(key: string): 0 | 1 | 2 | 3 | 4 | null {
  const normalized = key.trim().toUpperCase();
  switch (normalized) {
    case 'A':
      return 0;
    case 'B':
      return 1;
    case 'C':
      return 2;
    case 'D':
      return 3;
    case 'E':
      return 4;
    default:
      return null;
  }
}
