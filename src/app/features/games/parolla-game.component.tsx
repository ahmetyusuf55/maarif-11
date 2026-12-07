import {
  Award,
  CheckCircle2,
  Clock,
  Forward,
  RotateCcw,
  Send,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import type { ParollaItem, SubjectThemeColor } from '../../core/models/curriculum.models';
import { progressService } from '../../core/services/progress.service';
import { useSignal } from '../../core/services/signals';
import { isParollaAnswerMatch } from '../../core/utils/turkish';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { formatCountdownSeconds } from '../quiz/quiz-engine.utils';
import {
  computeWheelSlotCoordinates,
  findNextParollaIndex,
  sortParollaItemsAlphabetically,
  summarizeParollaRound,
  type ParollaSlotStatus,
} from './parolla-game.utils';

export interface ParollaGameProps {
  recordId: string;
  title: string;
  subtitle?: string;
  items: ParollaItem[];
  themeColor: SubjectThemeColor;
  durationSeconds?: number;
}

export function ParollaGameComponent({
  recordId,
  title,
  subtitle,
  items,
  themeColor,
  durationSeconds = 180,
}: ParollaGameProps) {
  const theme = SUBJECT_THEME_MAP[themeColor];
  const parollaRecords = useSignal(progressService.parollaRecords);
  const savedRecord = parollaRecords[recordId];

  const wheelItems = useMemo(() => sortParollaItemsAlphabetically(items), [items]);
  const totalCount = wheelItems.length;

  const [statuses, setStatuses] = useState<ParollaSlotStatus[]>(() =>
    wheelItems.map(() => 'pending')
  );
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  const [remainingSeconds, setRemainingSeconds] = useState(durationSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<{
    letter: string;
    type: 'correct' | 'wrong' | 'passed';
    expected?: string;
  } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const hasRecordedRef = useRef(false);

  // Reset game when recordId or items change
  useEffect(() => {
    setStatuses(wheelItems.map(() => 'pending'));
    setUserAnswers({});
    setCurrentIndex(0);
    setAnswerInput('');
    setRemainingSeconds(durationSeconds);
    setElapsedSeconds(0);
    setIsFinished(false);
    setTimedOut(false);
    setLastFeedback(null);
    hasRecordedRef.current = false;
  }, [recordId, wheelItems, durationSeconds]);

  const finishGame = useCallback(
    (finalStatuses: ParollaSlotStatus[], didTimeOut = false) => {
      if (isFinished || totalCount === 0) {
        return;
      }
      const spent = Math.max(1, durationSeconds - remainingSeconds);
      const summary = summarizeParollaRound(finalStatuses);

      setElapsedSeconds(spent);
      setIsFinished(true);
      setTimedOut(didTimeOut);

      if (!hasRecordedRef.current) {
        hasRecordedRef.current = true;
        progressService.recordParollaResult(
          recordId,
          summary.correctCount,
          summary.totalCount,
          spent
        );
      }
    },
    [durationSeconds, isFinished, recordId, remainingSeconds, totalCount]
  );

  // Countdown timer
  useEffect(() => {
    if (isFinished || totalCount === 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isFinished, totalCount]);

  useEffect(() => {
    if (!isFinished && remainingSeconds === 0 && totalCount > 0) {
      finishGame(statuses, true);
    }
  }, [finishGame, isFinished, remainingSeconds, statuses, totalCount]);

  // Keep input focused on active question transitions
  useEffect(() => {
    if (!isFinished && totalCount > 0) {
      inputRef.current?.focus();
    }
  }, [currentIndex, isFinished, totalCount]);

  const handleReset = useCallback(() => {
    setStatuses(wheelItems.map(() => 'pending'));
    setUserAnswers({});
    setCurrentIndex(0);
    setAnswerInput('');
    setRemainingSeconds(durationSeconds);
    setElapsedSeconds(0);
    setIsFinished(false);
    setTimedOut(false);
    setLastFeedback(null);
    hasRecordedRef.current = false;
  }, [durationSeconds, wheelItems]);

  const advanceOrFinish = useCallback(
    (nextStatuses: ParollaSlotStatus[]) => {
      const nextIdx = findNextParollaIndex(nextStatuses, currentIndex);
      if (nextIdx === null) {
        finishGame(nextStatuses, false);
      } else {
        setCurrentIndex(nextIdx);
      }
    },
    [currentIndex, finishGame]
  );

  const handleSubmitAnswer = useCallback(() => {
    if (isFinished || totalCount === 0) {
      return;
    }
    const item = wheelItems[currentIndex];
    if (!item) {
      return;
    }
    const trimmed = answerInput.trim();
    if (!trimmed) {
      return;
    }

    const matched = isParollaAnswerMatch(trimmed, item.acceptedAnswers);
    const nextStatuses = [...statuses];
    nextStatuses[currentIndex] = matched ? 'correct' : 'wrong';

    setStatuses(nextStatuses);
    setUserAnswers((prev) => ({ ...prev, [item.id]: trimmed }));
    setAnswerInput('');
    setLastFeedback({
      letter: item.letter,
      type: matched ? 'correct' : 'wrong',
      expected: item.acceptedAnswers[0],
    });

    advanceOrFinish(nextStatuses);
  }, [
    advanceOrFinish,
    answerInput,
    currentIndex,
    isFinished,
    statuses,
    totalCount,
    wheelItems,
  ]);

  const handlePass = useCallback(() => {
    if (isFinished || totalCount === 0) {
      return;
    }
    const item = wheelItems[currentIndex];
    if (!item) {
      return;
    }

    const nextStatuses = [...statuses];
    if (nextStatuses[currentIndex] === 'pending' || nextStatuses[currentIndex] === 'passed') {
      nextStatuses[currentIndex] = 'passed';
    }

    setStatuses(nextStatuses);
    setAnswerInput('');
    setLastFeedback({
      letter: item.letter,
      type: 'passed',
    });

    advanceOrFinish(nextStatuses);
  }, [advanceOrFinish, currentIndex, isFinished, statuses, totalCount, wheelItems]);

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSubmitAnswer();
    } else if (event.key === 'Tab') {
      event.preventDefault();
      handlePass();
    }
  };

  if (totalCount === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        Bu ünite veya konu için henüz Parolla veri seti eklenmedi.
      </section>
    );
  }

  const summary = summarizeParollaRound(statuses);
  const activeItem = wheelItems[currentIndex];
  const isPassRound = summary.pendingCount === 0 && summary.passedCount > 0;
  const isLowTime = remainingSeconds <= 30;

  if (isFinished) {
    return (
      <section
        data-testid="parolla-summary-screen"
        className="space-y-6"
        aria-label="Parolla Oyun Özeti"
      >
        {/* Özet Başlık & Skorlar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Parolla Oyunu Tamamlandı {timedOut && '· Süre Doldu'}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
              )}
            </div>

            <button
              type="button"
              data-testid="parolla-restart-btn"
              onClick={handleReset}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Yeniden Oyna</span>
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Doğru</p>
              <p
                data-testid="parolla-correct-count"
                className="mt-1 text-2xl font-bold tabular-nums text-emerald-800 dark:text-emerald-200"
              >
                {summary.correctCount}
              </p>
            </div>

            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
              <p className="text-xs font-medium text-rose-700 dark:text-rose-300">Yanlış</p>
              <p
                data-testid="parolla-wrong-count"
                className="mt-1 text-2xl font-bold tabular-nums text-rose-800 dark:text-rose-200"
              >
                {summary.wrongCount}
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
              <p className="text-xs font-medium text-amber-800 dark:text-amber-300">Pas / Boş</p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-amber-900 dark:text-amber-200">
                {summary.passedCount + summary.pendingCount}
              </p>
            </div>

            <div className={`rounded-xl border ${theme.border} ${theme.softBg} p-4`}>
              <p className={`text-xs font-medium ${theme.subtleText}`}>Kullanılan Süre</p>
              <p className={`mt-1 text-2xl font-bold tabular-nums ${theme.text}`}>
                {formatCountdownSeconds(elapsedSeconds)}
              </p>
            </div>
          </div>

          {savedRecord && (
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <Award className={`h-4 w-4 ${theme.subtleText}`} aria-hidden="true" />
              <span className="tabular-nums">
                Kayıtlı Rekor: {savedRecord.bestCorrectCount} / {savedRecord.totalWords} doğru
                {savedRecord.bestTimeSeconds !== null
                  ? ` (${formatCountdownSeconds(savedRecord.bestTimeSeconds)})`
                  : ''}
              </span>
            </p>
          )}
        </div>

        {/* Tüm Kelimeler Özet Tablosu */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Tüm Harfler ve Kavram Açıklamaları ({wheelItems.length} Harf)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table data-testid="parolla-summary-table" className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                  <th scope="col" className="px-4 py-3">
                    Harf
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Durum
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Doğru Cevap
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Yanıtınız
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Kısa Açıklama
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {wheelItems.map((item, idx) => {
                  const status = statuses[idx];
                  const userAns = userAnswers[item.id];
                  return (
                    <tr key={item.id} className="align-top">
                      <td className="px-4 py-3">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-slate-50 font-mono text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
                          {item.letter}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs font-semibold">
                        {status === 'correct' ? (
                          <span className="text-emerald-600 dark:text-emerald-400">Doğru</span>
                        ) : status === 'wrong' ? (
                          <span className="text-rose-600 dark:text-rose-400">Yanlış</span>
                        ) : (
                          <span className="text-amber-600 dark:text-amber-400">Pas / Boş</span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                        {item.acceptedAnswers[0]}
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        {userAns || '—'}
                      </td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.explanation}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      data-testid="parolla-game-active"
      className="space-y-5"
      aria-label="Parolla Alfabetik Çark Oyunu"
    >
      {/* Üst Başlık ve Zamanlayıcı */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Alfabetik Çark Oyunu · {wheelItems.length} Harf
            {isPassRound && ' · Pas Turu (Pas geçilen harflere dönüldü)'}
          </p>
          <h2 className="mt-0.5 text-base font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {savedRecord && (
            <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
              Rekor: {savedRecord.bestCorrectCount}/{savedRecord.totalWords}
            </span>
          )}
          <div
            data-testid="parolla-timer"
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold tabular-nums ${
              isLowTime
                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
                : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
            }`}
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>{formatCountdownSeconds(remainingSeconds)}</span>
          </div>
        </div>
      </div>

      {/* Çark + Aktif Soru Paneli */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sol: Dairesel Harf Çarkı */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div
            data-testid="parolla-wheel"
            className="relative mx-auto aspect-square w-full max-w-[380px]"
          >
            {/* Dairesel Yörünge Halkası */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7%] rounded-full border border-dashed border-slate-200 dark:border-slate-800"
            />

            {/* Merkez Bilgi Alanı */}
            <div className="absolute inset-[24%] flex flex-col items-center justify-center rounded-full border border-slate-200 bg-slate-50/90 p-4 text-center dark:border-slate-800 dark:bg-slate-950/90">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Aktif Harf
              </span>
              <span
                data-testid="parolla-active-letter"
                className="mt-0.5 font-mono text-4xl font-extrabold text-blue-600 dark:text-blue-400"
              >
                {activeItem.letter}
              </span>
              <div className="mt-2 flex items-center gap-3 text-xs font-semibold tabular-nums">
                <span className="text-emerald-600 dark:text-emerald-400">
                  {summary.correctCount}D
                </span>
                <span className="text-rose-600 dark:text-rose-400">{summary.wrongCount}Y</span>
                <span className="text-amber-600 dark:text-amber-400">{summary.passedCount}P</span>
              </div>
              <span className="mt-1 text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                Kalan: {summary.pendingCount + summary.passedCount}
              </span>
            </div>

            {/* Çevresel Harf Düğmeleri */}
            {wheelItems.map((item, idx) => {
              const status = statuses[idx];
              const isActive = idx === currentIndex;
              const { leftPercent, topPercent } = computeWheelSlotCoordinates(
                idx,
                wheelItems.length,
                43
              );
              const isSelectable = status === 'pending' || status === 'passed';

              let colorClasses =
                'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300';
              if (isActive) {
                colorClasses =
                  'z-10 scale-110 border-blue-400 bg-blue-600 text-white ring-4 ring-blue-500/35 shadow-md';
              } else if (status === 'correct') {
                colorClasses = 'border-emerald-600 bg-emerald-500 text-white';
              } else if (status === 'wrong') {
                colorClasses = 'border-rose-600 bg-rose-500 text-white';
              } else if (status === 'passed') {
                colorClasses =
                  'border-amber-500 bg-amber-400 text-amber-950 dark:bg-amber-500 dark:text-slate-950';
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`parolla-letter-${item.letter}`}
                  data-status={isActive ? 'active' : status}
                  disabled={!isSelectable && !isActive}
                  onClick={() => {
                    if (isSelectable) {
                      setCurrentIndex(idx);
                    }
                  }}
                  style={{ left: `${leftPercent}%`, top: `${topPercent}%` }}
                  aria-label={`${item.letter} harfi (${isActive ? 'aktif' : status})`}
                  className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-[11px] font-bold transition-all sm:h-9 sm:w-9 sm:text-xs ${colorClasses} ${
                    isSelectable && !isActive ? 'cursor-pointer hover:scale-105' : ''
                  }`}
                >
                  {item.letter}
                </button>
              );
            })}
          </div>

          {/* Renk Açıklama Şeridi */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden="true" />
              <span>Aktif</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>Doğru</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" aria-hidden="true" />
              <span>Yanlış</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
              <span>Pas</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700"
                aria-hidden="true"
              />
              <span>Bekleyen</span>
            </span>
          </div>
        </div>

        {/* Sağ: İpucu, Yanıt Girişi ve Kontroller */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 font-mono text-sm font-bold text-white">
                  {activeItem.letter}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {statuses[currentIndex] === 'passed'
                    ? 'Pas Geçilen Harf'
                    : 'Harf İpucu ve Tanım'}
                </span>
              </div>
              <span className="text-xs tabular-nums text-slate-400 dark:text-slate-500">
                {currentIndex + 1} / {wheelItems.length}
              </span>
            </div>

            <p
              data-testid="parolla-prompt"
              className="mt-5 text-lg font-medium leading-relaxed text-slate-900 dark:text-slate-100"
            >
              {activeItem.prompt}
            </p>

            {/* Yanıt Formu */}
            <div className="mt-6 space-y-3">
              <label
                htmlFor="parolla-answer-input"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400"
              >
                &ldquo;{activeItem.letter}&rdquo; harfi ile başlayan kavramı yazın
              </label>
              <input
                ref={inputRef}
                id="parolla-answer-input"
                data-testid="parolla-answer-input"
                type="text"
                autoComplete="off"
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={`${activeItem.letter}... (Enter: Gönder, Tab: Pas Geç)`}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus-visible:bg-slate-900"
              />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  data-testid="parolla-submit-btn"
                  disabled={!answerInput.trim()}
                  onClick={handleSubmitAnswer}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Gönder (Enter)</span>
                </button>

                <button
                  type="button"
                  data-testid="parolla-pass-btn"
                  onClick={handlePass}
                  className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-950/70"
                >
                  <Forward className="h-4 w-4" aria-hidden="true" />
                  <span>Pas Geç (Tab)</span>
                </button>
              </div>
            </div>

            {/* Anlık Son İşlem Bildirimi */}
            {lastFeedback && (
              <div
                data-testid="parolla-last-feedback"
                className={`mt-5 flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${
                  lastFeedback.type === 'correct'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : lastFeedback.type === 'wrong'
                      ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200'
                      : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200'
                }`}
              >
                {lastFeedback.type === 'correct' ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lastFeedback.letter} harfi doğru! ({lastFeedback.expected})
                    </span>
                  </>
                ) : lastFeedback.type === 'wrong' ? (
                  <>
                    <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lastFeedback.letter} harfi yanlış. Doğrusu:{' '}
                      <strong>{lastFeedback.expected}</strong>
                    </span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lastFeedback.letter} harfi pas geçildi; tur sonunda tekrar sorulacak.
                    </span>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Çarkı Sıfırla</span>
            </button>

            <button
              type="button"
              data-testid="parolla-finish-early-btn"
              onClick={() => finishGame(statuses, false)}
              className="rounded-lg border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Oyunu Bitir ve Özeti Gör
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ParollaGameComponent;
