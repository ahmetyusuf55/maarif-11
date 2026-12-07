import { AlertTriangle, Globe, Lightbulb, Shapes } from 'lucide-react';
import { Fragment } from 'react';
import type {
  ContentBlock,
  SimulationSpec,
  SubjectThemeColor,
} from '../../core/models/curriculum.models';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { FormulaRenderer } from '../../shared/components/FormulaRenderer';
import { SimulationHostComponent } from '../simulations/simulation-host.component';

interface TopicBlockCardProps {
  block: ContentBlock;
  themeColor: SubjectThemeColor;
  simulation?: SimulationSpec;
}

function RichTextParagraph({ text }: { text: string }) {
  // Split inline $...$ LaTeX segments safely without dangerouslySetInnerHTML
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <p>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return (
            <FormulaRenderer
              key={idx}
              latex={part.slice(1, -1)}
              displayMode={false}
              className="mx-0.5"
            />
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </p>
  );
}

const NOTE_VARIANT_META = {
  tip: {
    label: 'Maarif İpucu',
    Icon: Lightbulb,
  },
  warning: {
    label: 'Dikkat',
    Icon: AlertTriangle,
  },
  info: {
    label: 'Gerçek Hayat Bağlantısı',
    Icon: Globe,
  },
} as const;

export function TopicBlockCard({ block, themeColor, simulation }: TopicBlockCardProps) {
  const theme = SUBJECT_THEME_MAP[themeColor];

  switch (block.type) {
    case 'text':
      return (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          {block.title && (
            <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {block.title}
            </h3>
          )}
          <div className="space-y-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
            {block.paragraphs.map((paragraph, idx) => (
              <RichTextParagraph key={idx} text={paragraph} />
            ))}
          </div>
        </article>
      );

    case 'formula':
      return (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {block.title ?? 'Temel Formül'}
            </h3>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Formül Kutusu
            </span>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-center text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
            <FormulaRenderer latex={block.latex} displayMode={block.displayMode ?? true} />
          </div>
          {block.description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {block.description}
            </p>
          )}
          {block.variables && block.variables.length > 0 && (
            <dl className="mt-4 grid gap-2 border-t border-slate-100 pt-3 sm:grid-cols-2 dark:border-slate-800">
              {block.variables.map((variable, idx) => (
                <div
                  key={idx}
                  className="flex items-baseline gap-2 text-xs text-slate-600 dark:text-slate-400"
                >
                  <dt className="font-mono font-semibold text-slate-900 dark:text-slate-200">
                    <FormulaRenderer latex={variable.symbol} />
                  </dt>
                  <dd>: {variable.meaning}</dd>
                </div>
              ))}
            </dl>
          )}
        </article>
      );

    case 'note': {
      const meta = NOTE_VARIANT_META[block.variant];
      const Icon = meta.Icon;
      const surfaceClass =
        block.variant === 'warning'
          ? 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100'
          : block.variant === 'tip'
            ? `${theme.border} ${theme.softBg} text-slate-900 dark:text-slate-100`
            : 'border-sky-200 bg-sky-50/60 text-slate-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-100';

      return (
        <aside className={`rounded-2xl border p-5 sm:p-6 ${surfaceClass}`}>
          <div className="flex items-start gap-3.5">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 opacity-85" aria-hidden="true" />
            <div className="space-y-1.5">
              <p className="text-xs font-semibold opacity-80">{meta.label}</p>
              <h4 className="text-base font-semibold">{block.title}</h4>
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
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          {block.title && (
            <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {block.title}
              </h3>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70">
                  {block.headers.map((header, idx) => (
                    <th
                      key={idx}
                      scope="col"
                      className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-300"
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
                        className="px-5 py-3 tabular-nums text-slate-700 dark:text-slate-300"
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
            <p className="border-t border-slate-100 px-6 py-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {block.caption}
            </p>
          )}
        </article>
      );

    case 'visual':
      return (
        <figure className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center gap-2">
            <Shapes className={`h-4 w-4 ${theme.subtleText}`} aria-hidden="true" />
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {block.title}
            </h3>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox="0 0 480 160"
              role="img"
              aria-label={block.title}
              className="mx-auto h-auto w-full max-w-md"
            >
              <rect
                x="16"
                y="16"
                width="448"
                height="128"
                rx="12"
                fill="none"
                className="stroke-slate-300 dark:stroke-slate-700"
                strokeDasharray="6 4"
              />
              <circle
                cx="110"
                cy="80"
                r="38"
                fill="none"
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth="1.5"
              />
              <line
                x1="158"
                y1="80"
                x2="250"
                y2="80"
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth="1.5"
              />
              <rect
                x="262"
                y="46"
                width="172"
                height="68"
                rx="8"
                fill="none"
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth="1.5"
              />
              <text
                x="110"
                y="84"
                textAnchor="middle"
                className="fill-slate-600 text-[11px] font-medium dark:fill-slate-400"
              >
                Model
              </text>
              <text
                x="348"
                y="84"
                textAnchor="middle"
                className="fill-slate-600 text-[11px] font-medium dark:fill-slate-400"
              >
                Şema Görünümü
              </text>
            </svg>
            <p className="mt-3 text-center text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {block.description}
            </p>
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case 'simulation':
      return (
        <SimulationHostComponent
          simulationId={block.simulationId}
          spec={simulation}
          titleOverride={block.title}
          intro={block.intro}
          themeColor={themeColor}
        />
      );
  }
}
