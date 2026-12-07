import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Subject } from '../../core/models/curriculum.models';
import { progressService } from '../../core/services/progress.service';
import { useSignal } from '../../core/services/signals';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { Breadcrumb } from '../../shared/components/Breadcrumb';
import { ContentBlockRenderer } from '../../shared/components/ContentBlockRenderer';
import { FormulaRenderer } from '../../shared/components/FormulaRenderer';
import { SubjectShell } from '../../shared/components/SubjectShell';

function TopicViewContent({ subject }: { subject: Subject }) {
  const { unitId, topicId } = useParams();
  const completedIds = useSignal(progressService.completedTopicIds);

  const unit = subject.units.find((u) => u.id === unitId);
  const topicIndex = unit ? unit.topics.findIndex((t) => t.id === topicId) : -1;
  const topic = unit && topicIndex >= 0 ? unit.topics[topicIndex] : undefined;

  useEffect(() => {
    if (topic) {
      progressService.markTopicVisited(topic.id);
    }
  }, [topic]);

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
  const prevTopic = topicIndex > 0 ? unit.topics[topicIndex - 1] : undefined;
  const nextTopic =
    topicIndex < unit.topics.length - 1 ? unit.topics[topicIndex + 1] : undefined;

  return (
    <div className="space-y-8">
      <Breadcrumb
        items={[
          { label: 'Ana Sayfa', to: '/' },
          { label: subject.title, to: `/ders/${subject.id}` },
          { label: `${unit.order}. Ünite: ${unit.title}`, to: `/ders/${subject.id}` },
          { label: topic.title },
        ]}
      />

      {/* Konu Üst Başlığı */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
              {subject.title} · {unit.order}. Ünite · ~{topic.estimatedMinutes} dk ·{' '}
              {topic.quizCount} Konu Sorusu
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              {topic.title}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => progressService.toggleTopicCompleted(topic.id)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 ${
              isCompleted
                ? `${theme.softBg} ${theme.border} ${theme.text} ${theme.ring}`
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Tamamlandı</span>
              </>
            ) : (
              <>
                <Circle className="h-4 w-4" aria-hidden="true" />
                <span>Konuyu Tamamlandı İşaretle</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* İçerik Blokları veya Yapısal İskelet */}
      {topic.blocks.length > 0 ? (
        <div className="space-y-6">
          {topic.blocks.map((block) => (
            <ContentBlockRenderer
              key={block.id}
              block={block}
              themeColor={subject.themeColor}
              simulation={topic.simulation}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Simülasyon İskelet Önizlemesi */}
          {topic.simulation && (
            <ContentBlockRenderer
              block={{
                id: `${topic.id}-sim-preview`,
                type: 'simulation',
                simulationId: topic.simulation.id,
                title: topic.simulation.title,
              }}
              themeColor={subject.themeColor}
              simulation={topic.simulation}
            />
          )}

          {/* KaTeX Formül Motoru ve Modül İskeleti Bilgilendirmesi */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <SlidersHorizontal className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>Konu İçerik İskeleti Hazır</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Bu sayfa <code className="font-mono text-xs">{topic.id}</code> konusu için ayrılmış
              iskelet görünümüdür. İlgili ders veri dosyasına metin, formül, uyarı notu,
              karşılaştırma tablosu ve SVG şema blokları eklendiğinde otomatik olarak burada
              oluşturulur.
            </p>
            <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              <span className="mr-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                KaTeX Formül Desteği Örneği:
              </span>
              <FormulaRenderer latex="\sin^2\theta + \cos^2\theta = 1" />
            </div>
          </section>
        </div>
      )}

      {/* Konu Alt Navigasyon */}
      <nav
        aria-label="Konu geçişi"
        className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800"
      >
        <div>
          {prevTopic ? (
            <Link
              to={`/ders/${subject.id}/unite/${unit.id}/konu/${prevTopic.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="max-w-52 truncate">{prevTopic.title}</span>
            </Link>
          ) : (
            <Link
              to={`/ders/${subject.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Ünitelere Dön</span>
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={`/ders/${subject.id}/unite/${unit.id}/test`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Ünite Testi</span>
          </Link>
          {nextTopic && (
            <Link
              to={`/ders/${subject.id}/unite/${unit.id}/konu/${nextTopic.id}`}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
            >
              <span>Sonraki Konu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}

export function TopicPage() {
  return (
    <SubjectShell>
      {(subject) => <TopicViewContent subject={subject} />}
    </SubjectShell>
  );
}

export default TopicPage;
