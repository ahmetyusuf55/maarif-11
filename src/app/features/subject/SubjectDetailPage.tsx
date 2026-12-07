import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  ClipboardCheck,
  Gamepad2,
  Puzzle,
  SlidersHorizontal,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { calculateSubjectProgress, progressService } from '../../core/services/progress.service';
import { useSignal } from '../../core/services/signals';
import {
  hasTopicContentLoader,
  loadTopicData,
  type SubjectMeta,
  type TopicContentData,
} from '../../data/curriculum-index';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { Breadcrumb } from '../../shared/components/Breadcrumb';
import { SubjectIcon } from '../../shared/components/SubjectIcon';
import { SubjectIndexShell } from '../../shared/components/SubjectShell';
import { ConceptMatchGameComponent } from '../games/concept-match-game.component';
import { ParollaGameComponent } from '../games/parolla-game.component';
import {
  SAMPLE_MATCHING_BANK,
  SAMPLE_PAROLLA_BANK,
  SAMPLE_TRUE_FALSE_BANK,
} from '../games/sample-game-bank';

type SubjectTab = 'curriculum' | 'games';
type HubGameType = 'parolla' | 'concept-match';

function SubjectDetailContent({ subject }: { subject: SubjectMeta }) {
  const progressState = useSignal(progressService.state);
  const completedSet = new Set(progressState.completedTopicIds);
  const summary = calculateSubjectProgress(subject, progressState.completedTopicIds);
  const theme = SUBJECT_THEME_MAP[subject.themeColor];
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab: SubjectTab =
    searchParams.get('tab') === 'oyun-merkezi' ? 'games' : 'curriculum';
  const initialGame: HubGameType =
    searchParams.get('game') === 'eslestirme' ? 'concept-match' : 'parolla';

  const [activeTab, setActiveTab] = useState<SubjectTab>(initialTab);
  const [hubGame, setHubGame] = useState<HubGameType>(initialGame);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    () => searchParams.get('unit') || subject.units[0]?.id || ''
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    () => searchParams.get('topic') || 'all'
  );
  const [loadedHubTopicData, setLoadedHubTopicData] = useState<TopicContentData | null>(null);

  const [openUnits, setOpenUnits] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (subject.units[0]) {
      initial[subject.units[0].id] = true;
    }
    return initial;
  });

  useEffect(() => {
    const paramUnit = searchParams.get('unit');
    const matchedUnit = paramUnit ? subject.units.find((u) => u.id === paramUnit) : undefined;
    const targetUnit = matchedUnit ?? subject.units[0];
    const paramTopic = searchParams.get('topic');
    const matchedTopic =
      paramTopic && targetUnit?.topics.some((t) => t.id === paramTopic) ? paramTopic : 'all';

    setSelectedUnitId(targetUnit?.id ?? '');
    setSelectedTopicId(matchedTopic);
    setOpenUnits(targetUnit ? { [targetUnit.id]: true } : {});
  }, [subject.id]);

  const selectedUnit = useMemo(
    () => subject.units.find((u) => u.id === selectedUnitId) ?? subject.units[0],
    [selectedUnitId, subject.units]
  );

  const selectedTopic = useMemo(() => {
    if (!selectedUnit || selectedTopicId === 'all') {
      return undefined;
    }
    return selectedUnit.topics.find((t) => t.id === selectedTopicId);
  }, [selectedTopicId, selectedUnit]);

  useEffect(() => {
    if (activeTab !== 'games' || !selectedTopic) {
      setLoadedHubTopicData(null);
      return;
    }
    let active = true;
    loadTopicData(selectedTopic.id).then((res) => {
      if (active) {
        setLoadedHubTopicData(res.status === 'ready' ? res.data : null);
      }
    });
    return () => {
      active = false;
    };
  }, [activeTab, selectedTopic?.id]);

  const toggleUnit = (unitId: string) => {
    setOpenUnits((prev) => ({
      ...prev,
      [unitId]: !prev[unitId],
    }));
  };

  const switchTab = (nextTab: SubjectTab) => {
    setActiveTab(nextTab);
    const nextParams = new URLSearchParams(searchParams);
    if (nextTab === 'games') {
      nextParams.set('tab', 'oyun-merkezi');
    } else {
      nextParams.delete('tab');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const parollaItems = SAMPLE_PAROLLA_BANK[subject.id];
  const matchingPairs =
    loadedHubTopicData?.matchingPairs && loadedHubTopicData.matchingPairs.length > 0
      ? loadedHubTopicData.matchingPairs
      : SAMPLE_MATCHING_BANK[subject.id];
  const trueFalseCards =
    loadedHubTopicData?.trueFalseCards && loadedHubTopicData.trueFalseCards.length > 0
      ? loadedHubTopicData.trueFalseCards
      : SAMPLE_TRUE_FALSE_BANK[subject.id];

  const gameContextTitle = selectedTopic
    ? selectedTopic.title
    : (selectedUnit?.officialName ?? selectedUnit?.title ?? subject.title);

  const gameRecordId = selectedTopic ? selectedTopic.id : (selectedUnit?.id ?? subject.id);

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Ana Sayfa', to: '/' },
          { label: subject.title },
        ]}
      />

      {/* Ders Başlık Kartı */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <div
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${theme.softBg} ${theme.border} ${theme.text}`}
            >
              <SubjectIcon icon={subject.icon} className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                11. Sınıf Müfredatı · {subject.units.length} Ünite · {summary.totalCount} Konu
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
                {subject.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {subject.description}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-left sm:text-right">
            <span className={`text-2xl font-bold tabular-nums ${theme.text}`}>
              %{summary.percentage}
            </span>
            <p className="text-xs whitespace-nowrap tabular-nums text-slate-500 dark:text-slate-400">
              {summary.completedCount} / {summary.totalCount} tamamlandı
            </p>
          </div>
        </div>

        <div
          role="progressbar"
          aria-label={`${subject.title} genel ilerlemesi`}
          aria-valuenow={summary.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-6 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${theme.progressFill}`}
            style={{ width: `${summary.percentage}%` }}
          />
        </div>

        {/* Sekme Çubuğu: Üniteler ve Konular / Oyun Merkezi */}
        <div
          role="tablist"
          aria-label={`${subject.title} bölümleri`}
          className="mt-6 inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1.5 dark:border-slate-800 dark:bg-slate-950"
        >
          <button
            type="button"
            role="tab"
            data-testid="subject-tab-curriculum"
            aria-selected={activeTab === 'curriculum'}
            onClick={() => switchTab('curriculum')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              activeTab === 'curriculum'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <BookOpen
              className={`h-4 w-4 ${activeTab === 'curriculum' ? theme.subtleText : ''}`}
              aria-hidden="true"
            />
            <span>Üniteler ve Konular</span>
          </button>

          <button
            type="button"
            role="tab"
            data-testid="subject-tab-games"
            aria-selected={activeTab === 'games'}
            onClick={() => switchTab('games')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              activeTab === 'games'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Gamepad2
              className={`h-4 w-4 ${activeTab === 'games' ? theme.subtleText : ''}`}
              aria-hidden="true"
            />
            <span>Oyun Merkezi</span>
          </button>
        </div>
      </section>

      {activeTab === 'curriculum' ? (
        <section aria-labelledby="units-heading" className="mt-8 space-y-4">
          <h2
            id="units-heading"
            className="text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            Üniteler ve Konu İskeleti
          </h2>

          <div className="space-y-3">
            {subject.units.map((unit) => {
              const isOpen = Boolean(openUnits[unit.id]);
              const unitCompleted = unit.topics.filter((t) => completedSet.has(t.id)).length;
              const unitMinutes = unit.topics.reduce((sum, t) => sum + t.estimatedMinutes, 0);
              const examRecord = progressState.quizResults[`unit:${unit.id}`];
              const parollaRecord = progressState.parollaRecords[unit.id];

              return (
                <div
                  key={unit.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => toggleUnit(unit.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-400 sm:px-6 dark:hover:bg-slate-800/60"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        <span>{unit.order}. Ünite</span>
                        <span aria-hidden="true">·</span>
                        <span>{unit.topics.length} Konu</span>
                        <span aria-hidden="true">·</span>
                        <span>{unit.hours ? `${unit.hours} saat` : `~${unitMinutes} dk`}</span>
                        {unit.outcomesRange && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{unit.outcomesRange}</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                        {unit.officialName ?? unit.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-medium tabular-nums text-slate-600 dark:text-slate-400">
                        {unitCompleted}/{unit.topics.length}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 sm:px-6 dark:border-slate-800">
                      <p className="mb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {unit.summary}
                      </p>

                      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                        {unit.topics.map((topic) => {
                          const isDone = completedSet.has(topic.id);
                          const isAuthored = hasTopicContentLoader(topic.id);
                          return (
                            <li
                              key={topic.id}
                              className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-2"
                            >
                              <div className="flex min-w-0 flex-1 items-start gap-3">
                                <button
                                  type="button"
                                  onClick={() => progressService.toggleTopicCompleted(topic.id)}
                                  aria-label={
                                    isDone
                                      ? `${topic.title} tamamlandı işaretini kaldır`
                                      : `${topic.title} tamamlandı olarak işaretle`
                                  }
                                  className="mt-0.5 shrink-0 rounded-full p-0.5 text-slate-400 transition-colors hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:text-slate-500 dark:hover:text-slate-200"
                                >
                                  {isDone ? (
                                    <CheckCircle2
                                      className={`h-5 w-5 ${theme.subtleText}`}
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Circle className="h-5 w-5" aria-hidden="true" />
                                  )}
                                </button>

                                <div className="min-w-0">
                                  <Link
                                    to={`/ders/${subject.id}/${unit.id}/${topic.id}`}
                                    className="text-sm font-semibold text-slate-900 hover:underline dark:text-slate-100"
                                  >
                                    {topic.title}
                                  </Link>
                                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                    {topic.summary}
                                  </p>
                                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                                    <span>~{topic.estimatedMinutes} dk</span>
                                    <span aria-hidden="true">·</span>
                                    <span>{topic.quizCount} konu sorusu</span>
                                    {topic.plannedSimulations.map((sim) => (
                                      <span
                                        key={sim.id}
                                        className="inline-flex items-center gap-1"
                                      >
                                        <span aria-hidden="true">·</span>
                                        <SlidersHorizontal
                                          className="h-3 w-3 shrink-0"
                                          aria-hidden="true"
                                        />
                                        <span>{sim.title}</span>
                                      </span>
                                    ))}
                                    <span aria-hidden="true">·</span>
                                    <span>
                                      {isAuthored ? 'İçerik Hazır' : 'İçerik Hazırlanıyor'}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <Link
                                to={`/ders/${subject.id}/${unit.id}/${topic.id}`}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                              >
                                <span>Konuyu Aç</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>

                      <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 dark:border-slate-800">
                        <Link
                          to={`/ders/${subject.id}/unite/${unit.id}/test`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-slate-700 dark:hover:bg-slate-800/70"
                        >
                          <div className="flex items-center gap-3">
                            <ClipboardCheck
                              className={`h-5 w-5 shrink-0 ${theme.subtleText}`}
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                Ünite Değerlendirmesi
                              </p>
                              <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                                {unit.unitExamQuestionCount} soru ·{' '}
                                {examRecord
                                  ? `En iyi: ${examRecord.bestScore}/${examRecord.totalQuestions}`
                                  : 'Henüz çözülmedi'}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        </Link>

                        <Link
                          to={`/ders/${subject.id}/unite/${unit.id}/parolla`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-slate-700 dark:hover:bg-slate-800/70"
                        >
                          <div className="flex items-center gap-3">
                            <Gamepad2
                              className={`h-5 w-5 shrink-0 ${theme.subtleText}`}
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                Parolla Kavram Oyunu
                              </p>
                              <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                                {unit.parollaWordCount} kavram ·{' '}
                                {parollaRecord
                                  ? `Rekor: ${parollaRecord.bestCorrectCount}/${parollaRecord.totalWords}`
                                  : 'Henüz oynanmadı'}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <section
          data-testid="subject-games-hub"
          aria-label="Oyun Merkezi"
          className="mt-8 space-y-6"
        >
          {/* Oyun Merkezi Ünite / Konu ve Oyun Motoru Seçicisi */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid gap-4 md:grid-cols-12">
              <div className="md:col-span-4">
                <label
                  htmlFor="hub-unit-select"
                  className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
                >
                  Ünite Seçimi
                </label>
                <select
                  id="hub-unit-select"
                  data-testid="hub-unit-select"
                  value={selectedUnit?.id ?? ''}
                  onChange={(e) => {
                    setSelectedUnitId(e.target.value);
                    setSelectedTopicId('all');
                  }}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {subject.units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.officialName ?? u.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-4">
                <label
                  htmlFor="hub-topic-select"
                  className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
                >
                  Konu Odağı (İsteğe Bağlı)
                </label>
                <select
                  id="hub-topic-select"
                  data-testid="hub-topic-select"
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="all">Tüm Ünite Kavramları</option>
                  {selectedUnit?.topics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.order}. {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-4">
                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Eğitici Oyun Motoru
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-testid="hub-select-parolla"
                    onClick={() => setHubGame('parolla')}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                      hubGame === 'parolla'
                        ? `${theme.border} ${theme.softBg} ${theme.text}`
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                    }`}
                  >
                    <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Parolla Çarkı</span>
                  </button>

                  <button
                    type="button"
                    data-testid="hub-select-match"
                    onClick={() => setHubGame('concept-match')}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                      hubGame === 'concept-match'
                        ? `${theme.border} ${theme.softBg} ${theme.text}`
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                    }`}
                  >
                    <Puzzle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kavram Eşleştir</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {hubGame === 'parolla' ? (
            <ParollaGameComponent
              recordId={gameRecordId}
              title={`${gameContextTitle} — Parolla`}
              items={parollaItems}
              themeColor={subject.themeColor}
            />
          ) : (
            <ConceptMatchGameComponent
              recordId={gameRecordId}
              title={gameContextTitle}
              pairs={matchingPairs}
              trueFalseCards={trueFalseCards}
              themeColor={subject.themeColor}
            />
          )}
        </section>
      )}
    </div>
  );
}

export function SubjectDetailPage() {
  return (
    <SubjectIndexShell>
      {(subject) => <SubjectDetailContent subject={subject} />}
    </SubjectIndexShell>
  );
}

export default SubjectDetailPage;
