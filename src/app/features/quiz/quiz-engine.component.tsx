import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Eraser,
  Filter,
  Flag,
  HelpCircle,
  Keyboard,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { QuizQuestion, SubjectThemeColor } from '../../core/models/curriculum.models';
import { progressService } from '../../core/services/progress.service';
import { useSignal } from '../../core/services/signals';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { FormulaRenderer } from '../../shared/components/FormulaRenderer';
import { QuizRichText, QuizSvgVisual } from './QuizRichContent';
import {
  evaluateQuizAttempt,
  filterReviewedQuestions,
  formatCountdownSeconds,
  mapKeyToOptionIndex,
  type QuizEvaluationResult,
  type QuizMode,
  type ReviewFilterMode,
} from './quiz-engine.utils';

export interface QuizEngineProps {
  attemptId: string;
  title: string;
  subtitle?: string;
  mode: QuizMode;
  questions: QuizQuestion[];
  themeColor: SubjectThemeColor;
  durationSeconds?: number;
  onComplete?: (result: QuizEvaluationResult) => void;
  onExit?: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

const DIFFICULTY_LABEL: Record<QuizQuestion['difficulty'], string> = {
  temel: 'Temel',
  orta: 'Orta',
  ileri: 'İleri',
};

export function QuizEngineComponent({
  attemptId,
  title,
  subtitle,
  mode,
  questions,
  themeColor,
  durationSeconds,
  onComplete,
  onExit,
}: QuizEngineProps) {
  const theme = SUBJECT_THEME_MAP[themeColor];
  const quizResults = useSignal(progressService.quizResults);
  const savedRecord = quizResults[attemptId];

  const defaultExamDuration = useMemo(
    () => durationSeconds ?? Math.max(120, questions.length * 90),
    [durationSeconds, questions.length]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [evaluation, setEvaluation] = useState<QuizEvaluationResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilterMode>('all');
  const [remainingSeconds, setRemainingSeconds] = useState(defaultExamDuration);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timedOut, setTimedOut] = useState(false);

  const startTimestampRef = useRef<number>(Date.now());
  const hasRecordedRef = useRef(false);

  const activeQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  const finishAttempt = useCallback(
    (forceTimedOut = false) => {
      if (isFinished || totalQuestions === 0) {
        return;
      }
      const computedElapsed =
        mode === 'unit-exam'
          ? Math.max(1, defaultExamDuration - remainingSeconds)
          : Math.max(1, Math.round((Date.now() - startTimestampRef.current) / 1000));

      const result = evaluateQuizAttempt(questions, answers, computedElapsed);
      setElapsedSeconds(computedElapsed);
      setEvaluation(result);
      setIsFinished(true);
      setTimedOut(forceTimedOut);
      setReviewFilter('all');

      if (!hasRecordedRef.current) {
        hasRecordedRef.current = true;
        progressService.recordQuizAttempt(attemptId, result.correctCount, result.totalQuestions, {
          wrongCount: result.wrongCount,
          blankCount: result.blankCount,
          weakSubtopics: result.weakSubtopics,
          elapsedSeconds: result.elapsedSeconds,
          mode,
        });
      }

      onComplete?.(result);
    },
    [
      answers,
      attemptId,
      defaultExamDuration,
      isFinished,
      mode,
      onComplete,
      questions,
      remainingSeconds,
      totalQuestions,
    ]
  );

  // Reset state whenever question bank / attemptId / mode changes
  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds({});
    setIsFinished(false);
    setEvaluation(null);
    setReviewFilter('all');
    setRemainingSeconds(defaultExamDuration);
    setElapsedSeconds(0);
    setTimedOut(false);
    startTimestampRef.current = Date.now();
    hasRecordedRef.current = false;
  }, [attemptId, mode, defaultExamDuration, questions]);

  // Countdown timer in unit-exam mode
  useEffect(() => {
    if (mode !== 'unit-exam' || isFinished || totalQuestions === 0) {
      return;
    }
    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [mode, isFinished, totalQuestions]);

  // Auto-submit when countdown hits zero
  useEffect(() => {
    if (mode === 'unit-exam' && !isFinished && remainingSeconds === 0 && totalQuestions > 0) {
      finishAttempt(true);
    }
  }, [mode, isFinished, remainingSeconds, totalQuestions, finishAttempt]);

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (!activeQuestion || isFinished) {
        return;
      }
      if (mode === 'topic-quiz') {
        // In topic-quiz mode, locking the first answer provides immediate feedback
        setAnswers((prev) => {
          if (prev[activeQuestion.id] !== undefined) {
            return prev;
          }
          return { ...prev, [activeQuestion.id]: optionIndex };
        });
      } else {
        // In unit-exam mode, clicking the active option toggles it blank, or switches option
        setAnswers((prev) => {
          if (prev[activeQuestion.id] === optionIndex) {
            const next = { ...prev };
            delete next[activeQuestion.id];
            return next;
          }
          return { ...prev, [activeQuestion.id]: optionIndex };
        });
      }
    },
    [activeQuestion, isFinished, mode]
  );

  const handleClearAnswer = useCallback(() => {
    if (!activeQuestion || isFinished || mode !== 'unit-exam') {
      return;
    }
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[activeQuestion.id];
      return next;
    });
  }, [activeQuestion, isFinished, mode]);

  const handleToggleFlag = useCallback(() => {
    if (!activeQuestion || isFinished || mode !== 'unit-exam') {
      return;
    }
    setFlaggedIds((prev) => ({
      ...prev,
      [activeQuestion.id]: !prev[activeQuestion.id],
    }));
  }, [activeQuestion, isFinished, mode]);

  const handleRetake = useCallback(() => {
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds({});
    setIsFinished(false);
    setEvaluation(null);
    setReviewFilter('all');
    setRemainingSeconds(defaultExamDuration);
    setElapsedSeconds(0);
    setTimedOut(false);
    startTimestampRef.current = Date.now();
    hasRecordedRef.current = false;
  }, [defaultExamDuration]);

  // Keyboard shortcuts: A-E option selection, ArrowLeft/ArrowRight question navigation
  useEffect(() => {
    if (isFinished || totalQuestions === 0) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCurrentIndex((prev) => Math.max(0, prev - 1));
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
        return;
      }

      const optIdx = mapKeyToOptionIndex(event.key);
      if (optIdx !== null) {
        event.preventDefault();
        handleSelectOption(optIdx);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSelectOption, isFinished, totalQuestions]);

  if (totalQuestions === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Bu değerlendirme için henüz soru bulunmuyor.
        </p>
      </section>
    );
  }

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const blankCount = totalQuestions - answeredCount;
  const flaggedCount = questions.filter((q) => flaggedIds[q.id]).length;
  const allAnswered = answeredCount === totalQuestions;

  // RESULT & ANALYSIS SCREEN
  if (isFinished && evaluation) {
    const filteredQuestions = filterReviewedQuestions(questions, answers, reviewFilter);

    return (
      <section
        data-testid="quiz-result-screen"
        className="space-y-6"
        aria-label="Test Sonuç ve Analiz Ekranı"
      >
        {/* Özet Kartı */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {mode === 'unit-exam' ? 'Ünite Değerlendirme Sonucu' : 'Konu Kavrama Analizi'}
                {timedOut && ' · Süre Doldu'}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {onExit && (
                <button
                  type="button"
                  onClick={onExit}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Kapat
                </button>
              )}
              <button
                type="button"
                onClick={handleRetake}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Tekrar Çöz</span>
              </button>
            </div>
          </div>

          {/* 4 Metrik */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Doğru</p>
              <p
                data-testid="result-correct-count"
                className="mt-1 text-2xl font-bold tabular-nums text-emerald-800 dark:text-emerald-200"
              >
                {evaluation.correctCount}
              </p>
            </div>

            <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
              <p className="text-xs font-medium text-rose-700 dark:text-rose-300">Yanlış</p>
              <p
                data-testid="result-wrong-count"
                className="mt-1 text-2xl font-bold tabular-nums text-rose-800 dark:text-rose-200"
              >
                {evaluation.wrongCount}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Boş</p>
              <p
                data-testid="result-blank-count"
                className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100"
              >
                {evaluation.blankCount}
              </p>
            </div>

            <div className={`rounded-xl border ${theme.border} ${theme.softBg} p-4`}>
              <p className={`text-xs font-medium ${theme.subtleText}`}>Başarı Yüzdesi</p>
              <p
                data-testid="result-percentage"
                className={`mt-1 text-2xl font-bold tabular-nums ${theme.text}`}
              >
                %{evaluation.percentage}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-4 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Süre: {formatCountdownSeconds(elapsedSeconds)}</span>
              </span>
              {savedRecord && (
                <span className="inline-flex items-center gap-1.5">
                  <Award className={`h-3.5 w-3.5 ${theme.subtleText}`} aria-hidden="true" />
                  <span>
                    En iyi skor: {savedRecord.bestScore} / {savedRecord.totalQuestions} (
                    {savedRecord.attempts}. deneme)
                  </span>
                </span>
              )}
            </div>
            <span>İlerleme LocalStorage üzerine kaydedildi</span>
          </div>
        </div>

        {/* Alt Konu Eksik Analizi */}
        <div
          data-testid="subtopic-analysis-card"
          className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target className={`h-4 w-4 ${theme.subtleText}`} aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Alt Konu Başarı ve Eksik Analizi
              </h3>
            </div>
            {evaluation.weakSubtopics.length > 0 ? (
              <span className="text-xs font-medium text-amber-700 dark:text-amber-300">
                {evaluation.weakSubtopics.length} alt konuda tekrar öneriliyor
              </span>
            ) : (
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                Tüm alt konularda yeterli başarı sağlandı
              </span>
            )}
          </div>

          <div className="mt-4 space-y-3">
            {evaluation.subtopicAnalysis.map((item) => (
              <div
                key={item.tag}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.tag}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        item.isWeak
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      · {item.isWeak ? 'Eksik / Tekrar Önerilir' : 'Güçlü'}
                    </span>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                    {item.correct}D / {item.wrong}Y / {item.blank}B (%{item.accuracyPercentage})
                  </span>
                </div>
                <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all ${
                      item.isWeak ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${item.accuracyPercentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detaylı Soru Çözümleri ve Filtre */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Soru Çözümleri ve İnceleme
            </h3>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  reviewFilter === 'all'
                    ? `${theme.border} ${theme.softBg} ${theme.text}`
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Tümü ({questions.length})
              </button>

              <button
                type="button"
                data-testid="filter-wrong-only-btn"
                onClick={() =>
                  setReviewFilter((prev) => (prev === 'wrong' ? 'all' : 'wrong'))
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  reviewFilter === 'wrong'
                    ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-200'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sadece Yanlışlarımı İncele ({evaluation.wrongCount})</span>
              </button>

              {evaluation.blankCount > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setReviewFilter((prev) => (prev === 'blank' ? 'all' : 'blank'))
                  }
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    reviewFilter === 'blank'
                      ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Boş Bırakılanlar ({evaluation.blankCount})
                </button>
              )}
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-600 dark:text-slate-400">
              {reviewFilter === 'wrong'
                ? 'Yanlış işaretlediğiniz soru bulunmuyor. Harika iş çıkardınız!'
                : 'Seçilen filtreye uygun soru bulunmuyor.'}
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              {filteredQuestions.map((question) => {
                const originalNumber = questions.findIndex((q) => q.id === question.id) + 1;
                const chosen = answers[question.id];
                const isCorrect = chosen === question.correctIndex;
                const isBlank = chosen === undefined;

                return (
                  <article
                    key={question.id}
                    data-testid={`review-question-${question.id}`}
                    className="rounded-xl border border-slate-200 p-5 dark:border-slate-800"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold tabular-nums">
                        Soru {originalNumber}
                        {question.subtopicTag && ` · ${question.subtopicTag}`}
                      </span>
                      <span
                        className={`font-semibold ${
                          isCorrect
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : isBlank
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? 'Doğru' : isBlank ? 'Boş Bırakıldı' : 'Yanlış'}
                      </span>
                    </div>

                    <div className="mt-2.5 text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                      <QuizRichText text={question.question} />
                    </div>

                    {question.latex && (
                      <div className="mt-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                        <FormulaRenderer latex={question.latex} displayMode />
                      </div>
                    )}

                    {question.svgVisual && (
                      <div className="mt-3">
                        <QuizSvgVisual svgMarkup={question.svgVisual} />
                      </div>
                    )}

                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                        <span className="font-semibold text-slate-500 dark:text-slate-400">
                          Sizin Yanıtınız:{' '}
                        </span>
                        {chosen !== undefined ? (
                          <span
                            className={
                              isCorrect
                                ? 'font-medium text-emerald-700 dark:text-emerald-300'
                                : 'font-medium text-rose-700 dark:text-rose-300'
                            }
                          >
                            {OPTION_LETTERS[chosen]}. <QuizRichText text={question.options[chosen]} />
                          </span>
                        ) : (
                          <span className="font-medium text-amber-700 dark:text-amber-300">
                            Boş bırakıldı
                          </span>
                        )}
                      </div>

                      <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs dark:border-emerald-900/60 dark:bg-emerald-950/30">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                          Doğru Cevap:{' '}
                        </span>
                        <span className="font-medium text-emerald-900 dark:text-emerald-100">
                          {OPTION_LETTERS[question.correctIndex]}.{' '}
                          <QuizRichText text={question.options[question.correctIndex]} />
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        Adım Adım Çözüm
                      </p>
                      <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-slate-600 dark:text-slate-300">
                        {question.solutionSteps.map((step, sIdx) => (
                          <li key={sIdx}>
                            <QuizRichText text={step} />
                          </li>
                        ))}
                      </ol>
                      {question.solutionLatex && (
                        <div className="mt-3 border-t border-slate-200 pt-2 dark:border-slate-800">
                          <FormulaRenderer latex={question.solutionLatex} displayMode />
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  // ACTIVE QUIZ / EXAM VIEW
  const chosenIndex = answers[activeQuestion.id];
  const isAnswered = chosenIndex !== undefined;
  const isFlagged = !!flaggedIds[activeQuestion.id];
  const showInstantFeedback = mode === 'topic-quiz' && isAnswered;
  const isLowTime = mode === 'unit-exam' && remainingSeconds <= 120;

  return (
    <section
      data-testid="quiz-engine-active"
      className="space-y-5"
      aria-label={mode === 'unit-exam' ? 'Ünite Değerlendirme Sınavı' : 'Konu Kavrama Testi'}
    >
      {/* Üst Bilgi ve Durum Çubuğu */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {mode === 'unit-exam' ? 'Ünite Değerlendirmesi' : 'Konu Kavrama Modu'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Soru {currentIndex + 1} / {totalQuestions}
            </span>
            {savedRecord && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  En iyi: {savedRecord.bestScore}/{savedRecord.totalQuestions}
                </span>
              </>
            )}
          </div>
          <h2 className="mt-0.5 text-base font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {mode === 'unit-exam' && (
            <div
              data-testid="exam-countdown-timer"
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold tabular-nums ${
                isLowTime
                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
                  : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
              }`}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>{formatCountdownSeconds(remainingSeconds)}</span>
            </div>
          )}

          {mode === 'topic-quiz' && (
            <button
              type="button"
              data-testid="finish-topic-quiz-btn"
              disabled={answeredCount === 0}
              onClick={() => finishAttempt(false)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                allAnswered
                  ? `${theme.solidBg} text-white ${theme.solidHoverBg}`
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Analizi Gör ({answeredCount}/{totalQuestions})</span>
            </button>
          )}
        </div>
      </div>

      {/* Konu Modu Yatay İlerleme Çubuğu */}
      {mode === 'topic-quiz' && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
          {questions.map((q, idx) => {
            const qAns = answers[q.id];
            const isCurrent = idx === currentIndex;
            const qCorrect = qAns !== undefined && qAns === q.correctIndex;
            const qWrong = qAns !== undefined && qAns !== q.correctIndex;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Soru ${idx + 1}`}
                className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                  qCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : qWrong
                      ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-200'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                } ${isCurrent ? `ring-2 ${theme.ring} ring-offset-1 dark:ring-offset-slate-900` : ''}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      )}

      {/* Ana Grid: Sınav Modunda Sağda Soru Paleti, Konu Modunda Tam Genişlik */}
      <div className={`grid gap-6 ${mode === 'unit-exam' ? 'lg:grid-cols-12' : ''}`}>
        {/* Soru Kartı */}
        <article
          data-testid="active-question-card"
          className={`rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 ${
            mode === 'unit-exam' ? 'lg:col-span-8' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold tabular-nums text-slate-800 dark:text-slate-200">
                Soru {currentIndex + 1}
              </span>
              <span aria-hidden="true">·</span>
              <span>Seviye: {DIFFICULTY_LABEL[activeQuestion.difficulty]}</span>
              {activeQuestion.subtopicTag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{activeQuestion.subtopicTag}</span>
                </>
              )}
            </div>

            {mode === 'unit-exam' && (
              <button
                type="button"
                data-testid="flag-question-btn"
                onClick={handleToggleFlag}
                aria-pressed={isFlagged}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isFlagged
                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isFlagged ? 'İnceleme Bayrağı Eklendi' : 'İnceleme İçin İşaretle'}</span>
              </button>
            )}
          </div>

          <div className="mt-4 text-base font-medium leading-relaxed text-slate-900 sm:text-[17px] dark:text-slate-100">
            <QuizRichText text={activeQuestion.question} />
          </div>

          {activeQuestion.latex && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-950">
              <FormulaRenderer latex={activeQuestion.latex} displayMode />
            </div>
          )}

          {activeQuestion.svgVisual && (
            <div className="mt-4">
              <QuizSvgVisual svgMarkup={activeQuestion.svgVisual} />
            </div>
          )}

          {/* 5 Şıklı (A-E) Seçenekler */}
          <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Soru şıkları">
            {activeQuestion.options.map((optionText, optIdx) => {
              const isSelected = chosenIndex === optIdx;
              const isCorrectOption = activeQuestion.correctIndex === optIdx;
              const showCorrect = showInstantFeedback && isCorrectOption;
              const showWrong = showInstantFeedback && isSelected && !isCorrectOption;

              return (
                <button
                  key={optIdx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  data-testid={`quiz-option-${OPTION_LETTERS[optIdx]}`}
                  disabled={showInstantFeedback}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 ${theme.ring} ${
                    showCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100'
                      : showWrong
                        ? 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100'
                        : isSelected
                          ? `${theme.border} ${theme.softBg} ${theme.text}`
                          : 'border-slate-200 text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-bold">{OPTION_LETTERS[optIdx]}.</span>
                    <span>
                      <QuizRichText text={optionText} />
                    </span>
                  </span>

                  {showCorrect && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  )}
                  {showWrong && (
                    <XCircle
                      className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Konu Kavrama Modu Anında Geri Bildirim & Çözüm Kutusu */}
          {showInstantFeedback && (
            <div
              data-testid="instant-feedback-box"
              className={`mt-5 rounded-xl border p-4 text-sm ${
                chosenIndex === activeQuestion.correctIndex
                  ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/25'
                  : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/25'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                {chosenIndex === activeQuestion.correctIndex ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-800 dark:text-emerald-200">
                      Doğru Cevap!
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                    <span className="text-rose-800 dark:text-rose-200">
                      Yanlış Cevap · Doğru seçenek {OPTION_LETTERS[activeQuestion.correctIndex]}
                    </span>
                  </>
                )}
              </div>

              <div className="mt-3 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                <p className="font-semibold text-slate-900 dark:text-slate-100">Adım Adım Çözüm</p>
                <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-slate-700 dark:text-slate-300">
                  {activeQuestion.solutionSteps.map((step, sIdx) => (
                    <li key={sIdx}>
                      <QuizRichText text={step} />
                    </li>
                  ))}
                </ol>
                {activeQuestion.solutionLatex && (
                  <div className="mt-3 rounded-lg bg-white/80 p-2.5 dark:bg-slate-900/80">
                    <FormulaRenderer latex={activeQuestion.solutionLatex} displayMode />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Soru Alt Gezinme Çubuğu */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Önceki</span>
              </button>

              {mode === 'unit-exam' && isAnswered && (
                <button
                  type="button"
                  data-testid="clear-answer-btn"
                  onClick={handleClearAnswer}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Boş Bırak</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {currentIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
                >
                  <span>Sonraki Soru</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : mode === 'topic-quiz' ? (
                <button
                  type="button"
                  onClick={() => finishAttempt(false)}
                  disabled={answeredCount === 0}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${theme.solidBg} ${theme.solidHoverBg}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Testi Tamamla</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => finishAttempt(false)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sınavı Bitir</span>
                </button>
              )}
            </div>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
            <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kısayollar: A–E şık seçimi · ← → soru geçişi</span>
          </p>
        </article>

        {/* Sınav Modu Sağ Soru Paleti */}
        {mode === 'unit-exam' && (
          <aside
            data-testid="exam-question-palette"
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Soru Paleti
                </h3>
                <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  {answeredCount}/{totalQuestions} cevaplı
                </span>
              </div>

              <div className="mt-4 grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const hasAnswer = answers[q.id] !== undefined;
                  const hasFlag = !!flaggedIds[q.id];
                  const isCurrent = idx === currentIndex;

                  return (
                    <button
                      key={q.id}
                      type="button"
                      data-testid={`palette-btn-${idx + 1}`}
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Soru ${idx + 1}${hasAnswer ? ', cevaplandı' : ', boş'}${hasFlag ? ', inceleme bayraklı' : ''}`}
                      className={`relative flex h-10 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                        hasAnswer
                          ? `${theme.softBg} ${theme.border} ${theme.text}`
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                      } ${isCurrent ? `ring-2 ${theme.ring} ring-offset-1 dark:ring-offset-slate-900` : ''}`}
                    >
                      <span>{idx + 1}</span>
                      {hasFlag && (
                        <Flag
                          className="absolute top-1 right-1 h-2.5 w-2.5 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Palet Durum Özeti */}
              <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2">
                    <span
                      className={`inline-block h-3 w-3 rounded border ${theme.border} ${theme.softBg}`}
                      aria-hidden="true"
                    />
                    <span>İşaretli</span>
                  </dt>
                  <dd className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {answeredCount}
                  </dd>
                </div>

                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2">
                    <span
                      className="inline-block h-3 w-3 rounded border border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-900"
                      aria-hidden="true"
                    />
                    <span>Boş</span>
                  </dt>
                  <dd className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {blankCount}
                  </dd>
                </div>

                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2">
                    <Flag className="h-3 w-3 fill-amber-500 text-amber-500" aria-hidden="true" />
                    <span>İnceleme Bayrağı</span>
                  </dt>
                  <dd className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {flaggedCount}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
              {blankCount > 0 && (
                <p className="mb-2.5 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{blankCount} soru henüz boş bırakıldı.</span>
                </p>
              )}
              <button
                type="button"
                data-testid="finish-unit-exam-btn"
                onClick={() => finishAttempt(false)}
                className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Sınavı Bitir</span>
              </button>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}

export default QuizEngineComponent;
