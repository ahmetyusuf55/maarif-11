import {
  CheckCircle2,
  Clock,
  Flame,
  Puzzle,
  RotateCcw,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  MatchingPair,
  SubjectThemeColor,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import { progressService } from '../../core/services/progress.service';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { QuizRichText } from '../quiz/QuizRichContent';
import { formatCountdownSeconds } from '../quiz/quiz-engine.utils';
import { applyMatchComboScore, computeAccuracyPercent } from './concept-match-game.utils';

export type ConceptMatchMode = 'matching' | 'true-false';

export interface ConceptMatchGameProps {
  recordId: string;
  title: string;
  pairs: MatchingPair[];
  trueFalseCards: TrueFalseCard[];
  themeColor: SubjectThemeColor;
  initialMode?: ConceptMatchMode;
}

export function ConceptMatchGameComponent({
  recordId,
  title,
  pairs,
  trueFalseCards,
  themeColor,
  initialMode = 'matching',
}: ConceptMatchGameProps) {
  const theme = SUBJECT_THEME_MAP[themeColor];
  const [gameMode, setGameMode] = useState<ConceptMatchMode>(initialMode);

  // --- Mode 1: Kart Eşleştirme State ---
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ conceptId: string; defId: string } | null>(null);
  const [matchAttempts, setMatchAttempts] = useState(0);
  const [matchCorrects, setMatchCorrects] = useState(0);
  const [matchScore, setMatchScore] = useState(0);
  const [matchCombo, setMatchCombo] = useState(0);
  const [matchMaxCombo, setMatchMaxCombo] = useState(0);
  const [matchElapsedSeconds, setMatchElapsedSeconds] = useState(0);

  // --- Mode 2: Hızlı Doğru / Yanlış Kartı State ---
  const [tfIndex, setTfIndex] = useState(0);
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [tfScore, setTfScore] = useState(0);
  const [tfCombo, setTfCombo] = useState(0);
  const [tfMaxCombo, setTfMaxCombo] = useState(0);
  const [tfFinished, setTfFinished] = useState(false);

  const orderedDefinitions = useMemo(
    () => [...pairs].sort((a, b) => a.definition.localeCompare(b.definition, 'tr')),
    [pairs]
  );

  const allPairsMatched = pairs.length > 0 && matchedIds.length === pairs.length;

  // Reset when recordId or dataset changes
  useEffect(() => {
    setSelectedConceptId(null);
    setMatchedIds([]);
    setWrongPair(null);
    setMatchAttempts(0);
    setMatchCorrects(0);
    setMatchScore(0);
    setMatchCombo(0);
    setMatchMaxCombo(0);
    setMatchElapsedSeconds(0);

    setTfIndex(0);
    setTfAnswers({});
    setTfScore(0);
    setTfCombo(0);
    setTfMaxCombo(0);
    setTfFinished(false);
  }, [recordId, pairs, trueFalseCards]);

  // Elapsed timer for Kart Eşleştirme mode
  useEffect(() => {
    if (gameMode !== 'matching' || allPairsMatched || pairs.length === 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setMatchElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameMode, allPairsMatched, pairs.length]);

  const handleSelectDefinition = (defPairId: string) => {
    if (!selectedConceptId || matchedIds.includes(defPairId)) {
      return;
    }
    const isCorrect = selectedConceptId === defPairId;
    const nextAttempts = matchAttempts + 1;
    const nextCorrects = isCorrect ? matchCorrects + 1 : matchCorrects;
    const comboStep = applyMatchComboScore(matchScore, matchCombo, matchMaxCombo, isCorrect, 100);

    setMatchAttempts(nextAttempts);
    setMatchCorrects(nextCorrects);
    setMatchScore(comboStep.nextScore);
    setMatchCombo(comboStep.nextCombo);
    setMatchMaxCombo(comboStep.nextMaxCombo);

    if (isCorrect) {
      const nextMatched = [...matchedIds, defPairId];
      setMatchedIds(nextMatched);
      setSelectedConceptId(null);
      setWrongPair(null);

      if (nextMatched.length === pairs.length) {
        progressService.recordQuizAttempt(`match:${recordId}`, nextMatched.length, pairs.length, {
          elapsedSeconds: matchElapsedSeconds,
        });
      }
    } else {
      setWrongPair({ conceptId: selectedConceptId, defId: defPairId });
    }
  };

  const resetMatching = () => {
    setSelectedConceptId(null);
    setMatchedIds([]);
    setWrongPair(null);
    setMatchAttempts(0);
    setMatchCorrects(0);
    setMatchScore(0);
    setMatchCombo(0);
    setMatchMaxCombo(0);
    setMatchElapsedSeconds(0);
  };

  const handleAnswerTrueFalse = (choice: boolean) => {
    const activeCard = trueFalseCards[tfIndex];
    if (!activeCard || tfAnswers[activeCard.id] !== undefined) {
      return;
    }
    const isCorrect = choice === activeCard.isTrue;
    const comboStep = applyMatchComboScore(tfScore, tfCombo, tfMaxCombo, isCorrect, 100);
    const nextAnswers = { ...tfAnswers, [activeCard.id]: choice };

    setTfAnswers(nextAnswers);
    setTfScore(comboStep.nextScore);
    setTfCombo(comboStep.nextCombo);
    setTfMaxCombo(comboStep.nextMaxCombo);
  };

  const handleNextTrueFalseCard = () => {
    if (tfIndex < trueFalseCards.length - 1) {
      setTfIndex((prev) => prev + 1);
      return;
    }
    const correctCount = trueFalseCards.filter(
      (card) => tfAnswers[card.id] === card.isTrue
    ).length;
    progressService.recordQuizAttempt(
      `tf:${recordId}`,
      correctCount,
      trueFalseCards.length
    );
    setTfFinished(true);
  };

  const resetTrueFalse = () => {
    setTfIndex(0);
    setTfAnswers({});
    setTfScore(0);
    setTfCombo(0);
    setTfMaxCombo(0);
    setTfFinished(false);
  };

  const activeTfCard = trueFalseCards[tfIndex];
  const activeTfChoice = activeTfCard ? tfAnswers[activeTfCard.id] : undefined;
  const tfCorrectTotal = trueFalseCards.filter(
    (card) => tfAnswers[card.id] === card.isTrue
  ).length;

  return (
    <section
      data-testid="concept-match-game"
      className="space-y-5"
      aria-label="Kavram Eşleştirme ve Sınıflandırma Oyunu"
    >
      {/* Üst Başlık ve İki Mod Seçici */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Kavram Eşleştirme &amp; Sınıflandırma
          </p>
          <h2 className="mt-0.5 text-base font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Oyun Modu"
          className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950"
        >
          <button
            type="button"
            role="tab"
            data-testid="mode-tab-matching"
            aria-selected={gameMode === 'matching'}
            onClick={() => setGameMode('matching')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              gameMode === 'matching'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Puzzle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kart Eşleştirme</span>
          </button>

          <button
            type="button"
            role="tab"
            data-testid="mode-tab-true-false"
            aria-selected={gameMode === 'true-false'}
            onClick={() => setGameMode('true-false')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              gameMode === 'true-false'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hızlı Doğru/Yanlış Kartı</span>
          </button>
        </div>
      </div>

      {/* MOD 1: KART EŞLEŞTİRME */}
      {gameMode === 'matching' && (
        <div className="space-y-4">
          {pairs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              Bu konu için eşleştirme kartları henüz eklenmedi.
            </div>
          ) : (
            <>
              {/* Puan, Kombo ve Süre Çubuğu */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm tabular-nums">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {matchedIds.length} / {pairs.length} eşleşti
                  </span>
                  <span className={`inline-flex items-center gap-1 font-semibold ${theme.text}`}>
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                    <span data-testid="matching-score">{matchScore}</span> puan
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                    <Flame className="h-4 w-4" aria-hidden="true" />
                    <span data-testid="matching-combo">x{matchCombo}</span> kombo
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{formatCountdownSeconds(matchElapsedSeconds)}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={resetMatching}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Yeniden Başlat</span>
                </button>
              </div>

              {allPairsMatched && (
                <div
                  data-testid="matching-complete-banner"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-medium text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-100"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Tebrikler! Tüm kavramlar eşleştirildi · Puan: {matchScore} · En Yüksek Kombo:
                      x{matchMaxCombo} · Doğruluk: %
                      {computeAccuracyPercent(matchCorrects, matchAttempts)}
                    </span>
                  </div>
                </div>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Terim / Kavram
                  </p>
                  {pairs.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isSelected = selectedConceptId === pair.id;
                    const isWrong = wrongPair?.conceptId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        data-testid={`match-concept-${pair.id}`}
                        disabled={isMatched}
                        onClick={() => {
                          setSelectedConceptId(pair.id);
                          setWrongPair(null);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                          isMatched
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                            : isWrong
                              ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                              : isSelected
                                ? `${theme.border} ${theme.softBg} ${theme.text}`
                                : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span>
                          <QuizRichText text={pair.concept} />
                        </span>
                        {isMatched && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Tanım / Görev
                  </p>
                  {orderedDefinitions.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isWrong = wrongPair?.defId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        data-testid={`match-def-${pair.id}`}
                        disabled={isMatched || !selectedConceptId}
                        onClick={() => handleSelectDefinition(pair.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                          isMatched
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                            : isWrong
                              ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                              : 'border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-70 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span>
                          <QuizRichText text={pair.definition} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* MOD 2: HIZLI DOĞRU / YANLIŞ KARTI (KAVRAM YANILGILARINI DÜZELTME) */}
      {gameMode === 'true-false' && (
        <div className="space-y-4">
          {trueFalseCards.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              Bu bölüm için Doğru/Yanlış kavram kartı henüz eklenmedi.
            </div>
          ) : tfFinished ? (
            <div
              data-testid="tf-summary-screen"
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Hızlı Doğru / Yanlış Turu Tamamlandı
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-50">
                    {tfCorrectTotal} / {trueFalseCards.length} Doğru · {tfScore} Puan (Maks Kombo: x
                    {tfMaxCombo})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetTrueFalse}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white ${theme.solidBg} ${theme.solidHoverBg}`}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Kartları Tekrarla</span>
                </button>
              </div>

              <div className="space-y-3">
                {trueFalseCards.map((card) => {
                  const chosen = tfAnswers[card.id];
                  const isOk = chosen === card.isTrue;
                  return (
                    <div
                      key={card.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span className="text-slate-500 dark:text-slate-400">
                          {card.subtopicTag ?? 'Kavram Kontrolü'}
                        </span>
                        <span
                          className={
                            isOk
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }
                        >
                          {isOk ? 'Doğru Bildin' : 'Kavram Yanılgısı'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                        <QuizRichText text={card.statement} />
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        <strong>Doğrusu ({card.isTrue ? 'Doğru İfade' : 'Yanlış İfade'}):</strong>{' '}
                        <QuizRichText text={card.correction} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            activeTfCard && (
              <div
                data-testid="tf-active-card"
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 text-xs dark:border-slate-800">
                  <span className="font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                    Kart {tfIndex + 1} / {trueFalseCards.length}
                    {activeTfCard.subtopicTag && ` · ${activeTfCard.subtopicTag}`}
                  </span>
                  <div className="flex items-center gap-4 tabular-nums">
                    <span className={`font-semibold ${theme.text}`}>
                      <span data-testid="tf-score">{tfScore}</span> puan
                    </span>
                    <span className="font-semibold text-amber-600 dark:text-amber-400">
                      x{tfCombo} kombo
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-lg font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                  <QuizRichText text={activeTfCard.statement} />
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    data-testid="tf-btn-true"
                    disabled={activeTfChoice !== undefined}
                    onClick={() => handleAnswerTrueFalse(true)}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-semibold transition-colors ${
                      activeTfChoice === true
                        ? activeTfCard.isTrue
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-emerald-50/70 hover:border-emerald-300 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                    }`}
                  >
                    <ThumbsUp className="h-4 w-4" aria-hidden="true" />
                    <span>Doğru İfade</span>
                  </button>

                  <button
                    type="button"
                    data-testid="tf-btn-false"
                    disabled={activeTfChoice !== undefined}
                    onClick={() => handleAnswerTrueFalse(false)}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-semibold transition-colors ${
                      activeTfChoice === false
                        ? !activeTfCard.isTrue
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-rose-50/70 hover:border-rose-300 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                    }`}
                  >
                    <ThumbsDown className="h-4 w-4" aria-hidden="true" />
                    <span>Yanlış İfade</span>
                  </button>
                </div>

                {activeTfChoice !== undefined && (
                  <div
                    data-testid="tf-feedback-box"
                    className={`mt-5 rounded-xl border p-4 text-sm ${
                      activeTfChoice === activeTfCard.isTrue
                        ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30'
                        : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      {activeTfChoice === activeTfCard.isTrue ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-800 dark:text-emerald-200">
                            Doğru Tespit!
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                          <span className="text-rose-800 dark:text-rose-200">
                            Dikkat — Kavram Yanılgısı!
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-slate-700 dark:text-slate-300">
                      <QuizRichText text={activeTfCard.correction} />
                    </p>
                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        data-testid="tf-next-btn"
                        onClick={handleNextTrueFalseCard}
                        className={`rounded-lg px-4 py-2 text-xs font-semibold text-white ${theme.solidBg} ${theme.solidHoverBg}`}
                      >
                        {tfIndex < trueFalseCards.length - 1
                          ? 'Sonraki Kart →'
                          : 'Özeti Gör'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </section>
  );
}

export default ConceptMatchGameComponent;
