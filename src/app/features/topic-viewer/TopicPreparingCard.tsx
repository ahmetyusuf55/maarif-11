import { BookOpen, Clock, ClipboardCheck, Puzzle, SlidersHorizontal } from 'lucide-react';
import type { SubjectThemeColor } from '../../core/models/curriculum.models';
import type { TopicMeta } from '../../data/curriculum-index';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { SIMULATION_REGISTRY } from '../simulations/simulation-registry';

interface TopicPreparingCardProps {
  topic: TopicMeta;
  themeColor: SubjectThemeColor;
  onOpenLab: () => void;
  onOpenTest: () => void;
  onOpenGames: () => void;
}

export function TopicPreparingCard({
  topic,
  themeColor,
  onOpenLab,
  onOpenTest,
  onOpenGames,
}: TopicPreparingCardProps) {
  const theme = SUBJECT_THEME_MAP[themeColor];
  const hasPlannedSimulations = topic.plannedSimulations.length > 0;

  return (
    <article
      data-testid="topic-preparing-card"
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start dark:border-slate-800">
        <div className="flex min-w-0 flex-1 items-start gap-3.5">
          <div
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${theme.softBg} ${theme.border} ${theme.text}`}
          >
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 max-w-2xl">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              11. Sınıf Türkiye Yüzyılı Maarif Modeli · Konu Anlatımı
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              İçerik Hazırlanıyor
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Bu konunun ayrıntılı konu anlatımı, adım adım çözümlü örnekleri ve görsel diyagramları
              müfredat haritasına uygun olarak hazırlanmaktadır. Aşağıdaki konu özetini ve planlanan
              laboratuvar hedeflerini inceleyebilir, mevcut etkileşimli araçlarla hemen çalışmaya
              başlayabilirsiniz.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>~{topic.estimatedMinutes} dk çalışma</span>
        </div>
      </div>

      {/* Konu Özeti ve Planlanan Simülasyonlar */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-6">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Konu Kapsamı ve Özeti
          </h3>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {topic.summary}
          </p>
        </div>

        <div className="space-y-2 lg:col-span-6 lg:border-l lg:border-slate-100 lg:pl-6 dark:lg:border-slate-800">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Planlanan İnteraktif Simülasyonlar
          </h3>
          {hasPlannedSimulations ? (
            <ul className="space-y-2.5">
              {topic.plannedSimulations.map((sim) => {
                const isLive = Boolean(SIMULATION_REGISTRY[sim.id]);
                return (
                  <li key={sim.id} className="text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {sim.title}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {sim.engine === 'canvas' ? 'Canvas 2D' : 'SVG Vektör'} ·{' '}
                        {isLive ? 'Canlı Kullanıma Hazır' : 'Planlandı'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {sim.visuals}
                    </p>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Bu konu için görsel diyagram ve kavramsal uygulama kartları planlanmıştır.
            </p>
          )}
        </div>
      </div>

      {/* Hemen Çalışılabilecek Sekmelere Yönlendirme */}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
        {hasPlannedSimulations && (
          <button
            type="button"
            data-testid="preparing-open-lab-btn"
            onClick={onOpenLab}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>İnteraktif Labı İncele</span>
          </button>
        )}

        <button
          type="button"
          data-testid="preparing-open-test-btn"
          onClick={onOpenTest}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Konu Testini Dene</span>
        </button>

        <button
          type="button"
          data-testid="preparing-open-games-btn"
          onClick={onOpenGames}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Puzzle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kavram Oyununu Oyna</span>
        </button>
      </div>
    </article>
  );
}
