import { Play, SlidersHorizontal } from 'lucide-react';
import { Suspense } from 'react';
import type { SimulationSpec, SubjectThemeColor } from '../../core/models/curriculum.models';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { SIMULATION_REGISTRY } from './simulation-registry';

interface SimulationHostProps {
  simulationId: string;
  spec?: SimulationSpec;
  titleOverride?: string;
  intro?: string;
  themeColor?: SubjectThemeColor;
}

export function SimulationHostComponent({
  simulationId,
  spec,
  titleOverride,
  intro,
  themeColor = 'blue',
}: SimulationHostProps) {
  const LazySimulation = SIMULATION_REGISTRY[simulationId];
  const theme = SUBJECT_THEME_MAP[themeColor];
  const heading = titleOverride ?? spec?.title ?? 'İnteraktif Simülasyon';

  return (
    <section
      data-testid={`simulation-host-${simulationId}`}
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            İnteraktif Laboratuvar ·{' '}
            {spec?.engine === 'canvas' ? 'Canvas 2D Motoru' : 'SVG Vektör Motoru'}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
            {heading}
          </h3>
          {intro && (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{intro}</p>
          )}
        </div>

        <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${theme.text}`}>
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{LazySimulation ? 'Canlı Simülasyon' : 'Modül İskeleti'}</span>
        </span>
      </div>

      <div className="mt-5">
        {LazySimulation ? (
          <div className="space-y-4">
            <Suspense
              fallback={
                <div className="flex min-h-64 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                  Simülasyon yükleniyor...
                </div>
              }
            >
              <LazySimulation />
            </Suspense>

            {spec?.miniTask && (
              <div className={`rounded-xl border p-4 ${theme.border} ${theme.softBg}`}>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Keşif Görevi
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{spec.miniTask}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="flex min-h-60 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center lg:col-span-8 dark:border-slate-700 dark:bg-slate-950">
              <div className="max-w-md space-y-2">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {heading}
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {spec?.visuals ??
                    `Bu simülasyon (${simulationId}) henüz SIMULATION_REGISTRY kaydına bağlanmadı.`}
                </p>
              </div>
            </div>
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-4 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Planlanan Kontroller</span>
              </div>
              {spec?.controls && spec.controls.length > 0 ? (
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {spec.controls.map((ctrl, idx) => (
                    <li key={idx}>• {ctrl}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Kontrol tanımları simülasyon modülü eklendiğinde görünecektir.
                </p>
              )}
              {spec?.miniTask && (
                <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Keşif Görevi
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {spec.miniTask}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
