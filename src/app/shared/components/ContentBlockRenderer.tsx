import { AlertTriangle, BookOpen, Info, Lightbulb, Play, SlidersHorizontal } from 'lucide-react';
import type { ContentBlock, SimulationSpec, SubjectThemeColor } from '../../core/models/curriculum.models';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { FormulaRenderer } from './FormulaRenderer';

interface ContentBlockRendererProps {
  block: ContentBlock;
  themeColor: SubjectThemeColor;
  simulation?: SimulationSpec;
}

export function ContentBlockRenderer({
  block,
  themeColor,
  simulation,
}: ContentBlockRendererProps) {
  const theme = SUBJECT_THEME_MAP[themeColor];

  switch (block.type) {
    case 'text':
      return (
        <section className="space-y-3">
          {block.title && (
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {block.title}
            </h3>
          )}
          <div className="space-y-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {block.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>
      );

    case 'formula':
      return (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          {block.title && (
            <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {block.title}
            </h3>
          )}
          <div className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-4 text-center text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
            <FormulaRenderer latex={block.latex} displayMode={block.displayMode ?? true} />
          </div>
          {block.description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {block.description}
            </p>
          )}
          {block.variables && block.variables.length > 0 && (
            <dl className="mt-3 grid gap-2 border-t border-slate-100 pt-3 sm:grid-cols-2 dark:border-slate-800">
              {block.variables.map((v, idx) => (
                <div key={idx} className="flex items-baseline gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <dt className="font-mono font-semibold text-slate-900 dark:text-slate-200">
                    <FormulaRenderer latex={v.symbol} />
                  </dt>
                  <dd>: {v.meaning}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      );

    case 'note': {
      const Icon =
        block.variant === 'warning'
          ? AlertTriangle
          : block.variant === 'tip'
            ? Lightbulb
            : Info;
      const noteStyle =
        block.variant === 'warning'
          ? 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100'
          : block.variant === 'tip'
            ? `${theme.border} ${theme.softBg} text-slate-900 dark:text-slate-100`
            : 'border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100';

      return (
        <aside className={`rounded-xl border p-5 ${noteStyle}`}>
          <div className="flex items-start gap-3">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 opacity-80" aria-hidden="true" />
            <div className="space-y-1.5">
              <h4 className="text-sm font-semibold">{block.title}</h4>
              <p className="text-sm leading-relaxed opacity-90">{block.content}</p>
              {block.latex && (
                <div className="pt-1">
                  <FormulaRenderer latex={block.latex} displayMode={false} />
                </div>
              )}
            </div>
          </div>
        </aside>
      );
    }

    case 'table':
      return (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          {block.title && (
            <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {block.title}
              </h3>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60">
                  {block.headers.map((header, idx) => (
                    <th
                      key={idx}
                      scope="col"
                      className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {block.rows.map((row, rowIdx) => (
                  <tr key={rowIdx}>
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className="px-4 py-3 tabular-nums text-slate-700 dark:text-slate-300"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <p className="border-t border-slate-100 px-5 py-2.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {block.caption}
            </p>
          )}
        </section>
      );

    case 'visual':
      return (
        <figure className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
            <BookOpen className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span>{block.title}</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {block.description}
          </p>
          {block.caption && (
            <figcaption className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case 'simulation':
      return (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                İnteraktif Laboratuvar · {simulation?.engine === 'canvas' ? 'Canvas 2D' : 'SVG Vektör'}
              </p>
              <h3 className="mt-0.5 text-base font-semibold text-slate-900 dark:text-slate-100">
                {block.title ?? simulation?.title ?? 'Simülasyon Modülü'}
              </h3>
            </div>
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${theme.text}`}>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Modül İskeleti Hazır</span>
            </span>
          </div>

          {simulation && (
            <div className="mt-4 grid gap-4 lg:grid-cols-12">
              <div className="flex min-h-56 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center lg:col-span-8 dark:border-slate-700 dark:bg-slate-950">
                <div className="max-w-md space-y-2">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {simulation.title}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {simulation.visuals}
                  </p>
                </div>
              </div>
              <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-4 lg:col-span-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Planlanan Kontroller</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {simulation.controls.map((ctrl, idx) => (
                    <li key={idx}>• {ctrl}</li>
                  ))}
                </ul>
                <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Mini Görev
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {simulation.miniTask}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      );
  }
}
