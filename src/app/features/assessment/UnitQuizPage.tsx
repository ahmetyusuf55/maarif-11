import { ArrowLeft, ClipboardCheck, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Subject } from '../../core/models/curriculum.models';
import { progressService } from '../../core/services/progress.service';
import { useSignal } from '../../core/services/signals';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { Breadcrumb } from '../../shared/components/Breadcrumb';
import { SubjectShell } from '../../shared/components/SubjectShell';
import { QuizEngineComponent } from '../quiz/quiz-engine.component';
import { SAMPLE_QUIZ_BANK } from '../quiz/sample-quiz-bank';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function UnitQuizContent({ subject }: { subject: Subject }) {
  const { unitId } = useParams();
  const quizResults = useSignal(progressService.quizResults);
  const unit = subject.units.find((u) => u.id === unitId);
  const theme = SUBJECT_THEME_MAP[subject.themeColor];
  const [previewSampleExam, setPreviewSampleExam] = useState(false);

  useEffect(() => {
    setPreviewSampleExam(false);
  }, [subject.id, unitId]);

  if (!unit) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold">Ünite Bulunamadı</h1>
        <Link
          to={`/ders/${subject.id}`}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-slate-100 dark:text-slate-900"
        >
          Derse Dön
        </Link>
      </div>
    );
  }

  const record = quizResults[`unit:${unit.id}`];
  const questions = unit.unitExamQuestions;
  const unitLabel = unit.officialName ?? unit.title;
  const sampleQuestions = SAMPLE_QUIZ_BANK[subject.id] ?? SAMPLE_QUIZ_BANK.matematik;

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Ana Sayfa', to: '/' },
          { label: subject.title, to: `/ders/${subject.id}` },
          { label: unitLabel, to: `/ders/${subject.id}` },
          { label: 'Ünite Değerlendirmesi' },
        ]}
      />

      <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
              {subject.title} · {unit.order}. Ünite · Planlanan {unit.unitExamQuestionCount} Soru ·
              5 Şıklı (A–E)
            </p>
            <h1 className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-slate-50">
              {unitLabel} — Ünite Değerlendirmesi
            </h1>
          </div>
          {record && (
            <div className="text-right">
              <span className="text-xs text-slate-500 dark:text-slate-400">En İyi Puan</span>
              <p className={`text-xl font-bold tabular-nums ${theme.text}`}>
                {record.bestScore} / {record.totalQuestions}
              </p>
            </div>
          )}
        </div>
      </header>

      {questions.length > 0 ? (
        <QuizEngineComponent
          attemptId={`unit:${unit.id}`}
          title={`${unitLabel} — Ünite Değerlendirmesi`}
          subtitle={`${questions.length} soru · Süreli ünite değerlendirmesi`}
          mode="unit-exam"
          questions={questions}
          themeColor={subject.themeColor}
        />
      ) : previewSampleExam ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            <span>
              Örnek Sınav Motoru Önizlemesi ({sampleQuestions.length} soru · Geri sayım sayacı,
              soru paleti ve eksik analizi etkin)
            </span>
            <button
              type="button"
              onClick={() => setPreviewSampleExam(false)}
              className="font-semibold text-slate-800 underline-offset-2 hover:underline dark:text-slate-100"
            >
              Önizlemeyi Kapat
            </button>
          </div>

          <QuizEngineComponent
            attemptId={`unit:${unit.id}`}
            title={`${unitLabel} (Örnek Sınav)`}
            subtitle="Ünite değerlendirme modu · Zamanlayıcı, soru paleti ve alt konu analizi"
            mode="unit-exam"
            questions={sampleQuestions}
            themeColor={subject.themeColor}
            durationSeconds={600}
            onExit={() => setPreviewSampleExam(false)}
          />
        </div>
      ) : (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <ClipboardCheck
                className={`mt-0.5 h-5 w-5 shrink-0 ${theme.subtleText}`}
                aria-hidden="true"
              />
              <div className="space-y-2">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Ünite Değerlendirme Motoru İskeleti Hazır
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Bu ünite için <code className="font-mono text-xs">QuizQuestion</code> havuzu
                  henüz doldurulmadı. Soru eklendiğinde geri sayım sayacı, soru paleti, inceleme
                  bayrağı ve alt konu eksik analizi burada çalışacaktır.
                </p>
              </div>
            </div>

            <button
              type="button"
              data-testid="launch-sample-unit-exam-btn"
              onClick={() => setPreviewSampleExam(true)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Örnek Sorularla Sınav Motorunu Başlat</span>
            </button>
          </div>

          <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Örnek Soru Kartı Yerleşimi (5 Şıklı A–E)
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-5">
              {OPTION_LETTERS.map((letter) => (
                <div
                  key={letter}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                >
                  {letter} Şıkkı
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <div>
        <Link
          to={`/ders/${subject.id}`}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{subject.title} Dersine Dön</span>
        </Link>
      </div>
    </div>
  );
}

export function UnitQuizPage() {
  return (
    <SubjectShell>
      {(subject) => <UnitQuizContent subject={subject} />}
    </SubjectShell>
  );
}

export default UnitQuizPage;
