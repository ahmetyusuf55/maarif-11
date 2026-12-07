import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSignal } from '../../core/services/signals';
import { progressService } from '../../core/services/progress.service';
import { CURRICULUM_INDEX } from '../../data/curriculum-index';

export function Header() {
  const theme = useSignal(progressService.theme);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark (single-line text element) */}
        <div className="flex items-center shrink-0">
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded dark:text-slate-50"
          >
            Maarif 11 Akademi
          </Link>
        </div>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors hover:text-slate-900 hover:underline underline-offset-4 dark:hover:text-slate-100 ${
                isActive ? 'text-slate-900 underline dark:text-slate-100' : ''
              }`
            }
          >
            Ana Sayfa
          </NavLink>
          {CURRICULUM_INDEX.subjects.map((subject) => (
            <NavLink
              key={subject.id}
              to={`/ders/${subject.id}`}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 transition-colors hover:text-slate-900 hover:underline underline-offset-4 dark:hover:text-slate-100 ${
                  isActive ? 'text-slate-900 underline dark:text-slate-100' : ''
                }`
              }
            >
              {subject.title}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Theme Switch + mobile nav toggle on small viewports) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => progressService.toggleTheme()}
            aria-label={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Açık Tema</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Koyu Tema</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileNavOpen((open) => !open)}
            aria-label={mobileNavOpen ? 'Gezinme menüsünü kapat' : 'Gezinme menüsünü aç'}
            aria-expanded={mobileNavOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            {mobileNavOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <nav
          aria-label="Mobil ders gezinmesi"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              onClick={() => setMobileNavOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900/60'
                }`
              }
            >
              Ana Sayfa
            </NavLink>
            {CURRICULUM_INDEX.subjects.map((subject) => (
              <NavLink
                key={subject.id}
                to={`/ders/${subject.id}`}
                onClick={() => setMobileNavOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900/60'
                  }`
                }
              >
                {subject.title}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
