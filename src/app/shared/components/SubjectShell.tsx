import { PanelLeft } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Subject } from '../../core/models/curriculum.models';
import { getSubjectMetaById, type SubjectMeta } from '../../data/curriculum-index';
import { isValidSubjectId, SUBJECT_LOADERS } from '../../data/curriculum.registry';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface SubjectShellProps {
  children: (subject: Subject) => ReactNode;
}

interface SubjectIndexShellProps {
  children: (subject: SubjectMeta) => ReactNode;
}

export function SubjectIndexShell({ children }: SubjectIndexShellProps) {
  const { subjectId } = useParams();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const subject = getSubjectMetaById(subjectId);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      {!subject ? (
        <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Ders Bulunamadı
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            İstediğiniz ders sayfası mevcut değil veya adres hatalı.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Ana Sayfaya Dön
          </Link>
        </main>
      ) : (
        <div className="mx-auto flex max-w-7xl">
          <Sidebar
            subject={subject}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />
          <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10">
            <div className="mb-4 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <PanelLeft className="h-4 w-4" aria-hidden="true" />
                <span>Ünite ve Konu Menüsü</span>
              </button>
            </div>
            {children(subject)}
          </main>
        </div>
      )}
    </div>
  );
}

export function SubjectShell({ children }: SubjectShellProps) {
  const { subjectId } = useParams();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    if (!isValidSubjectId(subjectId)) {
      setSubject(null);
      setNotFound(true);
      setLoading(false);
      return;
    }

    setLoading(true);
    setNotFound(false);
    SUBJECT_LOADERS[subjectId]()
      .then((loaded) => {
        if (active) {
          setSubject(loaded);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setNotFound(true);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [subjectId]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      {loading && (
        <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="space-y-4">
            <div className="h-6 w-48 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-32 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>
        </main>
      )}

      {!loading && (notFound || !subject) && (
        <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Ders Bulunamadı
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            İstediğiniz ders sayfası mevcut değil veya adres hatalı.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Ana Sayfaya Dön
          </Link>
        </main>
      )}

      {!loading && subject && (
        <div className="mx-auto flex max-w-7xl">
          <Sidebar
            subject={subject}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />
          <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10">
            <div className="mb-4 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <PanelLeft className="h-4 w-4" aria-hidden="true" />
                <span>Ünite ve Konu Menüsü</span>
              </button>
            </div>
            {children(subject)}
          </main>
        </div>
      )}
    </div>
  );
}
