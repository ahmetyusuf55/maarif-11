import type { Subject, SubjectId, SubjectThemeColor, Topic, Unit } from '../models/curriculum.models';
import { computed, signal } from './signals';

export interface QuizAttemptRecord {
  id: string;
  bestScore: number;
  lastScore: number;
  totalQuestions: number;
  attempts: number;
  updatedAt: string;
  wrongCount?: number;
  blankCount?: number;
  weakSubtopics?: string[];
  elapsedSeconds?: number;
  mode?: 'topic-quiz' | 'unit-exam';
}

export interface ParollaRecord {
  unitId: string;
  bestCorrectCount: number;
  totalWords: number;
  bestTimeSeconds: number | null;
  updatedAt: string;
}

export interface StreakState {
  currentDays: number;
  longestDays: number;
  lastActiveDate: string | null;
}

export type ThemeMode = 'light' | 'dark';

export interface UserProgressState {
  completedTopicIds: string[];
  quizResults: Record<string, QuizAttemptRecord>;
  parollaRecords: Record<string, ParollaRecord>;
  streak: StreakState;
  theme: ThemeMode;
  lastVisitedTopicId: string | null;
}

export interface ProgressTopicLike {
  id: string;
  title: string;
  estimatedMinutes: number;
  quizCount: number;
}

export interface ProgressUnitLike<TTopic extends ProgressTopicLike = ProgressTopicLike> {
  id: string;
  order: number;
  title: string;
  topics: readonly TTopic[];
}

export interface ProgressSubjectLike<
  TTopic extends ProgressTopicLike = ProgressTopicLike,
  TUnit extends ProgressUnitLike<TTopic> = ProgressUnitLike<TTopic>,
> {
  id: SubjectId;
  title: string;
  themeColor: SubjectThemeColor;
  units: readonly TUnit[];
}

export interface QuickReviewRecommendation<
  TSubject extends ProgressSubjectLike = Subject,
> {
  subject: TSubject;
  unit: TSubject['units'][number];
  topic: TSubject['units'][number]['topics'][number];
  reason: string;
}

export interface SubjectProgressSummary {
  subjectId: SubjectId;
  completedCount: number;
  totalCount: number;
  percentage: number;
  totalEstimatedMinutes: number;
}

const STORAGE_KEY = 'maarif11_progress_v1';

export function createInitialProgressState(defaultTheme: ThemeMode = 'light'): UserProgressState {
  return {
    completedTopicIds: [],
    quizResults: {},
    parollaRecords: {},
    streak: {
      currentDays: 0,
      longestDays: 0,
      lastActiveDate: null,
    },
    theme: defaultTheme,
    lastVisitedTopicId: null,
  };
}

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function computeNextStreak(current: StreakState, todayKey: string): StreakState {
  if (current.lastActiveDate === todayKey) {
    return current;
  }

  if (!current.lastActiveDate) {
    return {
      currentDays: 1,
      longestDays: Math.max(1, current.longestDays),
      lastActiveDate: todayKey,
    };
  }

  const prevDate = new Date(`${current.lastActiveDate}T00:00:00`);
  const nextDate = new Date(`${todayKey}T00:00:00`);
  const diffDays = Math.round((nextDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    const nextCurrent = current.currentDays + 1;
    return {
      currentDays: nextCurrent,
      longestDays: Math.max(nextCurrent, current.longestDays),
      lastActiveDate: todayKey,
    };
  }

  if (diffDays > 1) {
    return {
      currentDays: 1,
      longestDays: Math.max(1, current.longestDays),
      lastActiveDate: todayKey,
    };
  }

  return current;
}

export function calculateSubjectProgress(
  subject: Pick<ProgressSubjectLike, 'id' | 'units'>,
  completedTopicIds: readonly string[]
): SubjectProgressSummary {
  const completedSet = new Set(completedTopicIds);
  const allTopics = subject.units.flatMap((unit) => unit.topics);
  const totalCount = allTopics.length;
  const completedCount = allTopics.filter((topic) => completedSet.has(topic.id)).length;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const totalEstimatedMinutes = allTopics.reduce((sum, topic) => sum + topic.estimatedMinutes, 0);

  return {
    subjectId: subject.id,
    completedCount,
    totalCount,
    percentage,
    totalEstimatedMinutes,
  };
}

export function calculateOverallProgress(
  subjects: ReadonlyArray<Pick<ProgressSubjectLike, 'units'>>,
  completedTopicIds: readonly string[]
): { completedCount: number; totalCount: number; percentage: number } {
  const completedSet = new Set(completedTopicIds);
  const allTopics = subjects.flatMap((subject) => subject.units.flatMap((unit) => unit.topics));
  const totalCount = allTopics.length;
  const completedCount = allTopics.filter((topic) => completedSet.has(topic.id)).length;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  return { completedCount, totalCount, percentage };
}

export function pickQuickReviewRecommendation<
  TSubject extends ProgressSubjectLike,
>(
  subjects: readonly TSubject[],
  state: UserProgressState
): QuickReviewRecommendation<TSubject> | null {
  const completedSet = new Set(state.completedTopicIds);

  if (state.lastVisitedTopicId) {
    for (const subject of subjects) {
      for (const unit of subject.units) {
        const found = unit.topics.find((t) => t.id === state.lastVisitedTopicId);
        if (found && !completedSet.has(found.id)) {
          return {
            subject,
            unit,
            topic: found,
            reason: 'Kaldığın yerden devam et',
          };
        }
      }
    }
  }

  // Find a unit with partial progress or lowest quiz score
  for (const subject of subjects) {
    for (const unit of subject.units) {
      const nextUnfinished = unit.topics.find((topic) => !completedSet.has(topic.id));
      const anyDoneInUnit = unit.topics.some((topic) => completedSet.has(topic.id));
      if (anyDoneInUnit && nextUnfinished) {
        return {
          subject,
          unit,
          topic: nextUnfinished,
          reason: 'Başladığın üniteyi tamamla',
        };
      }
    }
  }

  // Otherwise recommend the first unfinished topic
  for (const subject of subjects) {
    for (const unit of subject.units) {
      const firstUnfinished = unit.topics.find((topic) => !completedSet.has(topic.id));
      if (firstUnfinished) {
        return {
          subject,
          unit,
          topic: firstUnfinished,
          reason: 'Sıradaki önerilen konu',
        };
      }
    }
  }

  // If all topics are complete, recommend reviewing the first topic
  const firstSubject = subjects[0];
  const firstUnit = firstSubject?.units[0];
  const firstTopic = firstUnit?.topics[0];
  if (firstSubject && firstUnit && firstTopic) {
    return {
      subject: firstSubject,
      unit: firstUnit,
      topic: firstTopic,
      reason: 'Tüm konular tamamlandı · Genel tekrar önerisi',
    };
  }

  return null;
}

function readStoredProgress(): UserProgressState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialProgressState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialProgressState();
    }
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const defaults = createInitialProgressState();
    return {
      completedTopicIds: Array.isArray(parsed.completedTopicIds) ? parsed.completedTopicIds : [],
      quizResults: parsed.quizResults ?? defaults.quizResults,
      parollaRecords: parsed.parollaRecords ?? defaults.parollaRecords,
      streak: parsed.streak ?? defaults.streak,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      lastVisitedTopicId: parsed.lastVisitedTopicId ?? null,
    };
  } catch {
    return createInitialProgressState();
  }
}

function writeStoredProgress(state: UserProgressState): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota errors ignored gracefully
  }
}

function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') {
    return;
  }
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

class ProgressService {
  private readonly stateSignal = signal<UserProgressState>(readStoredProgress());

  readonly state = this.stateSignal;
  readonly completedTopicIds = computed(() => this.stateSignal().completedTopicIds, [this.stateSignal]);
  readonly quizResults = computed(() => this.stateSignal().quizResults, [this.stateSignal]);
  readonly parollaRecords = computed(() => this.stateSignal().parollaRecords, [this.stateSignal]);
  readonly streak = computed(() => this.stateSignal().streak, [this.stateSignal]);
  readonly theme = computed(() => this.stateSignal().theme, [this.stateSignal]);
  readonly lastVisitedTopicId = computed(
    () => this.stateSignal().lastVisitedTopicId,
    [this.stateSignal]
  );

  constructor() {
    applyThemeToDocument(this.stateSignal().theme);
  }

  private commit(updater: (prev: UserProgressState) => UserProgressState): void {
    this.stateSignal.update((prev) => {
      const next = updater(prev);
      writeStoredProgress(next);
      return next;
    });
  }

  toggleTheme(): void {
    this.commit((prev) => {
      const nextTheme: ThemeMode = prev.theme === 'light' ? 'dark' : 'light';
      applyThemeToDocument(nextTheme);
      return { ...prev, theme: nextTheme };
    });
  }

  setTheme(theme: ThemeMode): void {
    applyThemeToDocument(theme);
    this.commit((prev) => ({ ...prev, theme }));
  }

  markTopicVisited(topicId: string): void {
    this.commit((prev) => ({
      ...prev,
      lastVisitedTopicId: topicId,
    }));
  }

  isTopicCompleted(topicId: string): boolean {
    return this.stateSignal().completedTopicIds.includes(topicId);
  }

  toggleTopicCompleted(topicId: string): void {
    const todayKey = getLocalDateKey();
    this.commit((prev) => {
      const exists = prev.completedTopicIds.includes(topicId);
      const completedTopicIds = exists
        ? prev.completedTopicIds.filter((id) => id !== topicId)
        : [...prev.completedTopicIds, topicId];
      const streak = exists ? prev.streak : computeNextStreak(prev.streak, todayKey);
      return {
        ...prev,
        completedTopicIds,
        streak,
        lastVisitedTopicId: topicId,
      };
    });
  }

  recordQuizAttempt(
    id: string,
    score: number,
    totalQuestions: number,
    analytics?: {
      wrongCount?: number;
      blankCount?: number;
      weakSubtopics?: string[];
      elapsedSeconds?: number;
      mode?: 'topic-quiz' | 'unit-exam';
    }
  ): void {
    const todayKey = getLocalDateKey();
    const nowIso = new Date().toISOString();
    this.commit((prev) => {
      const existing = prev.quizResults[id];
      const nextRecord: QuizAttemptRecord = {
        id,
        bestScore: existing ? Math.max(existing.bestScore, score) : score,
        lastScore: score,
        totalQuestions,
        attempts: existing ? existing.attempts + 1 : 1,
        updatedAt: nowIso,
        ...(analytics?.wrongCount !== undefined ? { wrongCount: analytics.wrongCount } : {}),
        ...(analytics?.blankCount !== undefined ? { blankCount: analytics.blankCount } : {}),
        ...(analytics?.weakSubtopics ? { weakSubtopics: analytics.weakSubtopics } : {}),
        ...(analytics?.elapsedSeconds !== undefined
          ? { elapsedSeconds: analytics.elapsedSeconds }
          : {}),
        ...(analytics?.mode ? { mode: analytics.mode } : {}),
      };
      return {
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [id]: nextRecord,
        },
        streak: computeNextStreak(prev.streak, todayKey),
      };
    });
  }

  recordParollaResult(
    unitId: string,
    correctCount: number,
    totalWords: number,
    timeSeconds: number | null
  ): void {
    const todayKey = getLocalDateKey();
    const nowIso = new Date().toISOString();
    this.commit((prev) => {
      const existing = prev.parollaRecords[unitId];
      const bestCorrectCount = existing
        ? Math.max(existing.bestCorrectCount, correctCount)
        : correctCount;
      let bestTimeSeconds = existing?.bestTimeSeconds ?? null;
      if (timeSeconds !== null) {
        if (bestTimeSeconds === null || correctCount > (existing?.bestCorrectCount ?? 0)) {
          bestTimeSeconds = timeSeconds;
        } else if (correctCount === existing?.bestCorrectCount) {
          bestTimeSeconds = Math.min(bestTimeSeconds, timeSeconds);
        }
      }
      return {
        ...prev,
        parollaRecords: {
          ...prev.parollaRecords,
          [unitId]: {
            unitId,
            bestCorrectCount,
            totalWords,
            bestTimeSeconds,
            updatedAt: nowIso,
          },
        },
        streak: computeNextStreak(prev.streak, todayKey),
      };
    });
  }

  resetAllProgress(): void {
    const currentTheme = this.stateSignal().theme;
    const fresh = createInitialProgressState(currentTheme);
    writeStoredProgress(fresh);
    this.stateSignal.set(fresh);
  }
}

export const progressService = new ProgressService();
