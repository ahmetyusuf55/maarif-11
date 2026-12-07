import { ArrowRight, BookOpenCheck, Compass, Flame, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  calculateOverallProgress,
  calculateSubjectProgress,
  pickQuickReviewRecommendation,
  progressService,
} from '../../core/services/progress.service';
import { useSignal } from '../../core/services/signals';
import { CURRICULUM_INDEX, getCurriculumIndexTotals } from '../../data/curriculum-index';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { Header } from '../../shared/components/Header';
import { SubjectIcon } from '../../shared/components/SubjectIcon';

export function DashboardPage() {
  const progressState = useSignal(progressService.state);
  const [confirmReset, setConfirmReset] = useState(false);

  const indexTotals = getCurriculumIndexTotals();
  const totalPlannedSimulations = CURRICULUM_INDEX.subjects.reduce(
    (acc, subject) =>
      acc +
      subject.units.reduce(
        (uAcc, unit) =>
          uAcc + unit.topics.reduce((tAcc, topic) => tAcc + topic.plannedSimulations.length, 0),
        0
      ),
    0
  );

  const overall = calculateOverallProgress(
    CURRICULUM_INDEX.subjects,
    progressState.completedTopicIds
  );

  const recommendation = pickQuickReviewRecommendation(
    CURRICULUM_INDEX.subjects,
    progressState
  );

  const completedQuizCount = Object.keys(progressState.quizResults).length;
  const completedParollaCount = Object.keys(progressState.parollaRecords).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero / Genel İlerleme ve Hızlı Tekrar Bölümü */}
        <section className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Türkiye Yüzyılı Maarif Modeli · 11. Sınıf Sayısal Çekirdek
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-3xl dark:text-slate-50">
                Çalışma ve İlerleme Paneli
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Matematik, Fizik, Kimya ve Biyoloji derslerindeki ünite hedeflerini, interaktif
                simülasyonları ve değerlendirme çalışmalarını tek ekrandan takip et.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Genel Müfredat İlerlemesi
                  </span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl font-bold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">
                      %{overall.percentage}
                    </span>
                    <span className="text-sm whitespace-nowrap tabular-nums text-slate-500 dark:text-slate-400">
                      ({overall.completedCount} / {overall.totalCount} konu)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-left sm:text-right">
                  <div>
                    <span className="block whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
                      Günlük Seri
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1.5 whitespace-nowrap text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      <Flame className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                      {progressState.streak.currentDays} gün
                    </span>
                  </div>
                  <div>
                    <span className="block whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
                      Etkinlik
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1.5 whitespace-nowrap text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      <BookOpenCheck className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                      {completedQuizCount + completedParollaCount} kayıt
                    </span>
                  </div>
                </div>
              </div>

              <div
                role="progressbar"
                aria-label="Genel müfredat ilerlemesi"
                aria-valuenow={overall.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
              >
                <div
                  className="h-full rounded-full bg-slate-900 transition-all duration-300 dark:bg-slate-100"
                  style={{ width: `${overall.percentage}%` }}
                />
              </div>
            </div>
          </div>

          {/* Hızlı Tekrar Önerisi */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            {recommendation ? (
              <>
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>Hızlı Tekrar Önerisi</span>
                  </div>
                  <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {recommendation.subject.title} · {recommendation.unit.order}. Ünite ·{' '}
                    {recommendation.reason}
                  </p>
                  <h2 className="mt-1.5 text-xl font-semibold leading-snug text-slate-900 dark:text-slate-100">
                    {recommendation.topic.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {recommendation.topic.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <div className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    <span>~{recommendation.topic.estimatedMinutes} dk</span>
                    <span aria-hidden="true"> · </span>
                    <span>{recommendation.topic.quizCount} soru</span>
                    {recommendation.topic.plannedSimulations.length > 0 && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>{recommendation.topic.plannedSimulations.length} lab</span>
                      </>
                    )}
                  </div>
                  <Link
                    to={`/ders/${recommendation.subject.id}/${recommendation.unit.id}/${recommendation.topic.id}`}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 ${SUBJECT_THEME_MAP[recommendation.subject.themeColor].solidBg} ${SUBJECT_THEME_MAP[recommendation.subject.themeColor].solidHoverBg} ${SUBJECT_THEME_MAP[recommendation.subject.themeColor].ring}`}
                  >
                    <span>Konuya Git</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-slate-400">
                Henüz önerilecek konu bulunamadı.
              </div>
            )}
          </div>
        </section>

        {/* 4 Ders Kartı */}
        <section aria-labelledby="subjects-heading" className="mt-10">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="subjects-heading"
              className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
            >
              11. Sınıf Sayısal Dersler
            </h2>
            <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {indexTotals.subjectCount} ders · {indexTotals.unitCount} ünite ·{' '}
              {indexTotals.topicCount} konu · {totalPlannedSimulations} planlı simülasyon
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CURRICULUM_INDEX.subjects.map((subject) => {
              const summary = calculateSubjectProgress(subject, progressState.completedTopicIds);
              const theme = SUBJECT_THEME_MAP[subject.themeColor];
              const subjectSimCount = subject.units.reduce(
                (acc, u) => acc + u.topics.reduce((tAcc, t) => tAcc + t.plannedSimulations.length, 0),
                0
              );

              return (
                <article
                  key={subject.id}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors ${theme.hoverBorder} dark:border-slate-800 dark:bg-slate-900`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${theme.softBg} ${theme.border} ${theme.text}`}
                        >
                          <SubjectIcon icon={subject.icon} className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                            {subject.title}
                          </h3>
                          <p className="mt-0.5 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                            <span>{subject.units.length} Ünite</span>
                            <span aria-hidden="true"> · </span>
                            <span>{summary.totalCount} Konu</span>
                            <span aria-hidden="true"> · </span>
                            <span>{subjectSimCount} Simülasyon</span>
                            <span aria-hidden="true"> · </span>
                            <span>{subject.totalHours} saat</span>
                          </p>
                        </div>
                      </div>

                      <span className={`text-sm font-semibold tabular-nums ${theme.text}`}>
                        %{summary.percentage}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {subject.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div
                      role="progressbar"
                      aria-label={`${subject.title} ders ilerlemesi`}
                      aria-valuenow={summary.percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${theme.progressFill}`}
                        style={{ width: `${summary.percentage}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        {summary.completedCount} / {summary.totalCount} konu tamamlandı
                      </span>
                      <Link
                        to={`/ders/${subject.id}`}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 ${theme.border} ${theme.softBg} ${theme.text} ${theme.ring}`}
                      >
                        <span>Derse Git</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Sade alt bilgi ve ilerleme sıfırlama */}
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <p>
            11. Sınıf Türkiye Yüzyılı Maarif Modeli · Tüm ilerleme verileri tarayıcınızda yerel
            olarak saklanır.
          </p>

          <div>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>İlerlemeyi Sıfırla</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-slate-700 dark:text-slate-300">Emin misin?</span>
                <button
                  type="button"
                  onClick={() => {
                    progressService.resetAllProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-md bg-rose-600 px-2.5 py-1 font-medium text-white hover:bg-rose-700"
                >
                  Evet, Sıfırla
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md border border-slate-300 px-2.5 py-1 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Vazgeç
                </button>
              </div>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
}

export default DashboardPage;
