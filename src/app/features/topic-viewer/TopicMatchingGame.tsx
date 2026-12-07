import { CheckCircle2, Puzzle, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { MatchingPair, SubjectThemeColor } from '../../core/models/curriculum.models';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';

interface TopicMatchingGameProps {
  pairs: MatchingPair[];
  themeColor: SubjectThemeColor;
}

export function TopicMatchingGame({ pairs, themeColor }: TopicMatchingGameProps) {
  const theme = SUBJECT_THEME_MAP[themeColor];
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ conceptId: string; defId: string } | null>(null);
  const [attempts, setAttempts] = useState(0);

  // Deterministic shuffled definitions order based on pair ids
  const orderedDefinitions = useMemo(() => {
    return [...pairs].sort((a, b) => a.definition.localeCompare(b.definition, 'tr'));
  }, [pairs]);

  if (pairs.length === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <Puzzle className={`mt-0.5 h-5 w-5 shrink-0 ${theme.subtleText}`} aria-hidden="true" />
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Kavram Eşleştirme Oyunu İskeleti Hazır
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Bu konu veya ünite için <code className="font-mono text-xs">MatchingPair[]</code>{' '}
              listesi eklendiğinde soldaki kavramları sağdaki tanımlarla eşleştirebileceğiniz
              interaktif oyun burada çalışacaktır.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const handleSelectDefinition = (defPairId: string) => {
    if (!selectedConceptId || matchedIds.includes(defPairId)) {
      return;
    }
    setAttempts((a) => a + 1);
    if (selectedConceptId === defPairId) {
      setMatchedIds((prev) => [...prev, defPairId]);
      setSelectedConceptId(null);
      setWrongPair(null);
    } else {
      setWrongPair({ conceptId: selectedConceptId, defId: defPairId });
    }
  };

  const handleReset = () => {
    setSelectedConceptId(null);
    setMatchedIds([]);
    setWrongPair(null);
    setAttempts(0);
  };

  const allMatched = matchedIds.length === pairs.length;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="text-sm text-slate-600 dark:text-slate-400">
          <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {matchedIds.length} / {pairs.length} eşleştirildi
          </span>
          <span aria-hidden="true"> · </span>
          <span className="tabular-nums">{attempts} deneme</span>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Yeniden Başlat</span>
        </button>
      </div>

      {allMatched && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-100">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Tebrikler! Tüm kavramları doğru eşleştirdin.</span>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Kavramlar</p>
          {pairs.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedConceptId === pair.id;
            const isWrong = wrongPair?.conceptId === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={isMatched}
                onClick={() => {
                  setSelectedConceptId(pair.id);
                  setWrongPair(null);
                }}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                  isMatched
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : isWrong
                      ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                      : isSelected
                        ? `${theme.border} ${theme.softBg} ${theme.text}`
                        : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
                }`}
              >
                <span>{pair.concept}</span>
                {isMatched && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tanımlar</p>
          {orderedDefinitions.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isWrong = wrongPair?.defId === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={isMatched || !selectedConceptId}
                onClick={() => handleSelectDefinition(pair.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                  isMatched
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : isWrong
                      ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                      : 'border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-70 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
                }`}
              >
                <span>{pair.definition}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
