import { CheckCircle2, ChevronDown, Circle, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Subject } from '../../core/models/curriculum.models';
import { progressService } from '../../core/services/progress.service';
import { useSignal } from '../../core/services/signals';
import type { SubjectMeta } from '../../data/curriculum-index';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { SubjectIcon } from './SubjectIcon';

interface SidebarProps {
  subject: SubjectMeta | Subject;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ subject, mobileOpen, onCloseMobile }: SidebarProps) {
  const { unitId, topicId } = useParams();
  const completedIds = useSignal(progressService.completedTopicIds);
  const completedSet = new Set(completedIds);
  const theme = SUBJECT_THEME_MAP[subject.themeColor];

  const [expandedUnitIds, setExpandedUnitIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (unitId) {
      initial[unitId] = true;
    } else if (subject.units[0]) {
      initial[subject.units[0].id] = true;
    }
    return initial;
  });

  const toggleUnit = (id: string) => {
    setExpandedUnitIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 dark:border-slate-800">
        <Link
          to={`/ders/${subject.id}`}
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 font-semibold text-slate-900 dark:text-slate-100"
        >
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${theme.softBg} ${theme.border} ${theme.text}`}
          >
            <SubjectIcon icon={subject.icon} className="h-4 w-4" />
          </span>
          <span>{subject.title}</span>
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Kenar çubuğunu kapat"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-2">
          {subject.units.map((unit) => {
            const isExpanded = Boolean(expandedUnitIds[unit.id] || unit.id === unitId);
            const unitCompletedCount = unit.topics.filter((t) => completedSet.has(t.id)).length;
            return (
              <div key={unit.id} className="border-b border-slate-100 pb-2 last:border-b-0 dark:border-slate-800/70">
                <button
                  type="button"
                  onClick={() => toggleUnit(unit.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-start justify-between gap-2 rounded-lg px-2 py-2 text-left text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  <span className="leading-snug">
                    <span className="tabular-nums text-slate-400 dark:text-slate-500">
                      {String(unit.order).padStart(2, '0')}.{' '}
                    </span>
                    {unit.title}
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0 pt-0.5 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    <span>
                      {unitCompletedCount}/{unit.topics.length}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {isExpanded && (
                  <ul className="mt-1 space-y-0.5 pl-2">
                    {unit.topics.map((topic) => {
                      const isDone = completedSet.has(topic.id);
                      const isCurrent = topic.id === topicId;
                      return (
                        <li key={topic.id}>
                          <Link
                            to={`/ders/${subject.id}/${unit.id}/${topic.id}`}
                            onClick={onCloseMobile}
                            className={`flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs leading-relaxed transition-colors ${
                              isCurrent
                                ? `${theme.softBg} ${theme.text} font-semibold`
                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-200'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${theme.subtleText}`}
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300 dark:text-slate-700"
                                aria-hidden="true"
                              />
                            )}
                            <span>{topic.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                    <li className="pt-1 flex items-center gap-3 px-2.5 text-xs">
                      <Link
                        to={`/ders/${subject.id}/unite/${unit.id}/test`}
                        onClick={onCloseMobile}
                        className="font-medium text-slate-600 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-slate-100"
                      >
                        Ünite Testi
                      </Link>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      <Link
                        to={`/ders/${subject.id}/unite/${unit.id}/parolla`}
                        onClick={onCloseMobile}
                        className="font-medium text-slate-600 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-slate-100"
                      >
                        Parolla
                      </Link>
                    </li>
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-950">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{content}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <button
            type="button"
            aria-label="Menüyü kapat"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
          />
          <aside className="relative z-10 h-full w-80 max-w-[85vw] border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
