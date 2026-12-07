import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Compass,
  Gamepad2,
  Puzzle,
  SlidersHorizontal,
  Target,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { progressService } from '../../core/services/progress.service';
import { useSignal } from '../../core/services/signals';
import {
  loadTopicData,
  type SubjectMeta,
  type TopicLoadResult,
  type TopicMeta,
  type UnitMeta,
} from '../../data/curriculum-index';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { Breadcrumb } from '../../shared/components/Breadcrumb';
import { SubjectIndexShell } from '../../shared/components/SubjectShell';
import { ConceptMatchGameComponent } from '../games/concept-match-game.component';
import { ParollaGameComponent } from '../games/parolla-game.component';
import {
  SAMPLE_MATCHING_BANK,
  SAMPLE_PAROLLA_BANK,
  SAMPLE_TRUE_FALSE_BANK,
} from '../games/sample-game-bank';
import { SimulationHostComponent } from '../simulations/simulation-host.component';
import { SIMULATION_REGISTRY } from '../simulations/simulation-registry';
import { TopicBlockCard } from './TopicBlockCard';
import { TopicPreparingCard } from './TopicPreparingCard';
import { TopicQuizPanel } from './TopicQuizPanel';

type TopicViewerTab = 'anlatim' | 'lab' | 'test' | 'oyun';

function findNextTopicRoute(
  subject: SubjectMeta,
  unitIndex: number,
  topicIndex: number
): { to: string; label: string } | null {
  const currentUnit = subject.units[unitIndex];
  if (!currentUnit) {
    return null;
  }

  const nextInUnit = currentUnit.topics[topicIndex + 1];
  if (nextInUnit) {
    return {
      to: `/ders/${subject.id}/${currentUnit.id}/${nextInUnit.id}`,
      label: `Sonraki Konuya Geç: ${nextInUnit.title}`,
    };
  }

  const nextUnit: UnitMeta | undefined = subject.units[unitIndex + 1];
  const firstInNextUnit: TopicMeta | undefined = nextUnit?.topics[0];
  if (nextUnit && firstInNextUnit) {
    return {
      to: `/ders/${subject.id}/${nextUnit.id}/${firstInNextUnit.id}`,
      label: `Sonraki Üniteye Geç: ${firstInNextUnit.title}`,
    };
  }

  return null;
}

function TopicViewerContent({ subject }: { subject: SubjectMeta }) {
  const { unitId, topicId } = useParams();
  const completedIds = useSignal(progressService.completedTopicIds);
  const [activeTab, setActiveTab] = useState<TopicViewerTab>('anlatim');
  const [activeGameEngine, setActiveGameEngine] = useState<'concept-match' | 'parolla'>(
    'concept-match'
  );
  const [contentState, setContentState] = useState<
    { loading: true; result: null } | { loading: false; result: TopicLoadResult | null }
  >({ loading: true, result: null });

  const unitIndex = subject.units.findIndex((u) => u.id === unitId);
  const unit = unitIndex >= 0 ? subject.units[unitIndex] : undefined;
  const topicIndex = unit ? unit.topics.findIndex((t) => t.id === topicId) : -1;
  const topic = unit && topicIndex >= 0 ? unit.topics[topicIndex] : undefined;

  useEffect(() => {
    setActiveTab('anlatim');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    if (!topic) {
      setContentState({ loading: false, result: null });
      return;
    }

    progressService.markTopicVisited(topic.id);

    let active = true;
    setContentState({ loading: true, result: null });

    loadTopicData(topic.id).then((result) => {
      if (active) {
        setContentState({ loading: false, result });
      }
    });

    return () => {
      active = false;
    };
  }, [topic?.id]);

  if (!unit || !topic) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Konu Bulunamadı
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Seçtiğiniz konu bu ünitede yer almıyor.
        </p>
        <Link
          to={`/ders/${subject.id}`}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-slate-100 dark:text-slate-900"
        >
          Derse Dön
        </Link>
      </div>
    );
  }

  const isCompleted = completedIds.includes(topic.id);
  const theme = SUBJECT_THEME_MAP[subject.themeColor];
  const nextRoute = findNextTopicRoute(subject, unitIndex, topicIndex);

  const loadedContent =
    !contentState.loading && contentState.result?.status === 'ready'
      ? contentState.result.data
      : null;

  const primarySimulation = topic.plannedSimulations[0];
  const liveRegisteredSimulations = topic.plannedSimulations.filter((sim) =>
    Boolean(SIMULATION_REGISTRY[sim.id])
  );
  const contentBlocks = loadedContent?.blocks ?? [];
  const topicQuestions = loadedContent?.questions ?? [];
  const matchingPairs =
    loadedContent?.matchingPairs && loadedContent.matchingPairs.length > 0
      ? loadedContent.matchingPairs
      : SAMPLE_MATCHING_BANK[subject.id];
  const trueFalseCards =
    loadedContent?.trueFalseCards && loadedContent.trueFalseCards.length > 0
      ? loadedContent.trueFalseCards
      : SAMPLE_TRUE_FALSE_BANK[subject.id];
  const parollaItems = SAMPLE_PAROLLA_BANK[subject.id];
  const hasSimulationBlockInContent = contentBlocks.some((b) => b.type === 'simulation');

  const tabs: Array<{ id: TopicViewerTab; label: string; Icon: typeof BookOpen }> = [
    { id: 'anlatim', label: 'Anlatım', Icon: BookOpen },
    { id: 'lab', label: 'İnteraktif Lab', Icon: SlidersHorizontal },
    { id: 'test', label: 'Konu Testi', Icon: ClipboardCheck },
    { id: 'oyun', label: 'Kavram Oyunu', Icon: Puzzle },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Ana Sayfa', to: '/' },
          { label: subject.title, to: `/ders/${subject.id}` },
          { label: unit.officialName, to: `/ders/${subject.id}` },
          { label: topic.title },
        ]}
      />

      {/* Konu Üst Başlığı ve Konu İçi Sekme Gezinmesi */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
              <span>{subject.title}</span>
              <span aria-hidden="true"> · </span>
              <span>{unit.order}. Ünite</span>
              <span aria-hidden="true"> · </span>
              <span>~{topic.estimatedMinutes} dk</span>
              <span aria-hidden="true"> · </span>
              <span>{topic.quizCount} Konu Sorusu</span>
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-3xl dark:text-slate-50">
              {topic.title}
            </h1>
          </div>

          {isCompleted && (
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${theme.text}`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Konu Tamamlandı</span>
            </span>
          )}
        </div>

        {/* Konu İçi Sekme Çubuğu */}
        <div
          role="tablist"
          aria-label="Konu bölümleri"
          className="mt-6 flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1.5 dark:border-slate-800 dark:bg-slate-950"
        >
          {tabs.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 ${theme.ring} ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${isActive ? theme.subtleText : ''}`}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Aktif Sekme İçeriği */}
      <div role="tabpanel" className="space-y-6">
        {activeTab === 'anlatim' && (
          <>
            {(topic.maarifApproach || topic.keyConcepts.length > 0) && (
              <section
                aria-label="Maarif Modeli Yaklaşımı"
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="grid gap-5 md:grid-cols-12">
                  <div className="space-y-1.5 md:col-span-7">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <Compass className={`h-4 w-4 ${theme.subtleText}`} aria-hidden="true" />
                      <span>Köprü Kurma Sorusu</span>
                    </div>
                    <p className="text-[15px] font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                      {topic.maarifApproach.bridgeQuestion}
                    </p>
                  </div>

                  <div className="space-y-1.5 md:col-span-5 md:border-l md:border-slate-100 md:pl-5 dark:md:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <Target className={`h-4 w-4 ${theme.subtleText}`} aria-hidden="true" />
                      <span>Beceri Odağı</span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {topic.maarifApproach.skillFocus}
                    </p>
                  </div>
                </div>

                {topic.keyConcepts.length > 0 && (
                  <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      Anahtar Kavramlar:{' '}
                    </span>
                    <span>{topic.keyConcepts.join(' · ')}</span>
                  </div>
                )}
              </section>
            )}

            {contentState.loading ? (
              <div
                aria-busy="true"
                aria-label="Konu içeriği yükleniyor"
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="h-5 w-48 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-slate-800/70" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-slate-800/70" />
              </div>
            ) : contentBlocks.length > 0 ? (
              <div className="space-y-6">
                {contentBlocks.map((block) => (
                  <TopicBlockCard
                    key={block.id}
                    block={block}
                    themeColor={subject.themeColor}
                    simulation={primarySimulation}
                  />
                ))}
                {!hasSimulationBlockInContent &&
                  topic.plannedSimulations.map((sim) => (
                    <SimulationHostComponent
                      key={sim.id}
                      simulationId={sim.id}
                      spec={sim}
                      themeColor={subject.themeColor}
                    />
                  ))}
              </div>
            ) : (
              <div className="space-y-6">
                {/* Kayıtlı canlı simülasyon varsa doğrudan sayfa içinde çalıştır */}
                {liveRegisteredSimulations.map((sim) => (
                  <SimulationHostComponent
                    key={sim.id}
                    simulationId={sim.id}
                    spec={sim}
                    themeColor={subject.themeColor}
                  />
                ))}

                {/* Henüz içeriği yazılmamış konular için şık İçerik Hazırlanıyor kartı */}
                <TopicPreparingCard
                  topic={topic}
                  themeColor={subject.themeColor}
                  onOpenLab={() => setActiveTab('lab')}
                  onOpenTest={() => setActiveTab('test')}
                  onOpenGames={() => setActiveTab('oyun')}
                />
              </div>
            )}
          </>
        )}

        {activeTab === 'lab' && (
          <>
            {topic.plannedSimulations.length > 0 ? (
              <div className="space-y-6">
                {topic.plannedSimulations.map((sim) => (
                  <SimulationHostComponent
                    key={sim.id}
                    simulationId={sim.id}
                    spec={sim}
                    themeColor={subject.themeColor}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                Bu konu için tanımlanmış bir interaktif simülasyon modülü bulunmuyor.
              </div>
            )}
          </>
        )}

        {activeTab === 'test' && (
          <TopicQuizPanel
            topicId={topic.id}
            topicTitle={topic.title}
            subjectId={subject.id}
            plannedQuestionCount={topic.quizCount}
            questions={topicQuestions}
            themeColor={subject.themeColor}
          />
        )}

        {activeTab === 'oyun' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  data-testid="topic-game-switch-match"
                  onClick={() => setActiveGameEngine('concept-match')}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    activeGameEngine === 'concept-match'
                      ? `${theme.border} ${theme.softBg} ${theme.text}`
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Puzzle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Kavram Eşleştirme &amp; Doğru/Yanlış</span>
                </button>

                <button
                  type="button"
                  data-testid="topic-game-switch-parolla"
                  onClick={() => setActiveGameEngine('parolla')}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    activeGameEngine === 'parolla'
                      ? `${theme.border} ${theme.softBg} ${theme.text}`
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Parolla Kelime Çarkı</span>
                </button>
              </div>
            </div>

            {activeGameEngine === 'concept-match' ? (
              <ConceptMatchGameComponent
                recordId={topic.id}
                title={topic.title}
                pairs={matchingPairs}
                trueFalseCards={trueFalseCards}
                themeColor={subject.themeColor}
              />
            ) : (
              <ParollaGameComponent
                recordId={unit.id}
                title={`${unit.officialName ?? unit.title} — Parolla`}
                subtitle={`${topic.title} bağlamında ünite kavram çarkı`}
                items={parollaItems}
                themeColor={subject.themeColor}
              />
            )}
          </div>
        )}
      </div>

      {/* Alt Eylem Çubuğu: Konuyu Tamamladım & Sonraki Konuya Geç */}
      <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => progressService.toggleTopicCompleted(topic.id)}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 ${
            isCompleted
              ? `${theme.softBg} ${theme.border} ${theme.text} ${theme.ring}`
              : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 focus-visible:ring-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Konu Tamamlandı</span>
            </>
          ) : (
            <>
              <Circle className="h-4 w-4" aria-hidden="true" />
              <span>Konuyu Tamamladım</span>
            </>
          )}
        </button>

        {nextRoute ? (
          <Link
            to={nextRoute.to}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 ${theme.solidBg} ${theme.solidHoverBg} ${theme.ring}`}
          >
            <span className="max-w-64 truncate sm:max-w-xs">{nextRoute.label}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            to={`/ders/${subject.id}`}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
          >
            <span>Ders Sayfasına Dön</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </footer>
    </div>
  );
}

export function TopicViewerComponent() {
  return (
    <SubjectIndexShell>
      {(subject) => <TopicViewerContent subject={subject} />}
    </SubjectIndexShell>
  );
}

export default TopicViewerComponent;
