import { ClipboardCheck, Play } from 'lucide-react';
import { useState } from 'react';
import type {
  QuizQuestion,
  SubjectId,
  SubjectThemeColor,
} from '../../core/models/curriculum.models';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { QuizEngineComponent } from '../quiz/quiz-engine.component';
import { SAMPLE_QUIZ_BANK } from '../quiz/sample-quiz-bank';

interface TopicQuizPanelProps {
  topicId: string;
  topicTitle?: string;
  subjectId?: SubjectId;
  plannedQuestionCount: number;
  questions: QuizQuestion[];
  themeColor: SubjectThemeColor;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function TopicQuizPanel({
  topicId,
  topicTitle = 'Konu Kavrama Testi',
  subjectId = 'matematik',
  plannedQuestionCount,
  questions,
  themeColor,
}: TopicQuizPanelProps) {
  const theme = SUBJECT_THEME_MAP[themeColor];
  const [previewSample, setPreviewSample] = useState(false);

  if (questions.length > 0) {
    return (
      <QuizEngineComponent
        attemptId={`topic:${topicId}`}
        title={topicTitle}
        subtitle={`${questions.length} Soruluk Konu Kavrama Testi`}
        mode="topic-quiz"
        questions={questions}
        themeColor={themeColor}
      />
    );
  }

  if (previewSample) {
    const sampleQuestions = SAMPLE_QUIZ_BANK[subjectId] ?? SAMPLE_QUIZ_BANK.matematik;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          <span>
            Örnek Test Motoru Önizlemesi ({sampleQuestions.length} soru · KaTeX, SVG ve Alt Konu
            Analizi etkin)
          </span>
          <button
            type="button"
            onClick={() => setPreviewSample(false)}
            className="font-semibold text-slate-800 underline-offset-2 hover:underline dark:text-slate-100"
          >
            Önizlemeyi Kapat
          </button>
        </div>

        <QuizEngineComponent
          attemptId={`topic:${topicId}`}
          title={`${topicTitle} (Örnek Test)`}
          subtitle="Konu kavrama modu · Anında çözüm ve alt konu analizi"
          mode="topic-quiz"
          questions={sampleQuestions}
          themeColor={themeColor}
          onExit={() => setPreviewSample(false)}
        />
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <ClipboardCheck
            className={`mt-0.5 h-5 w-5 shrink-0 ${theme.subtleText}`}
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Konu Testi Motoru Hazır
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Bu konu için planlanan{' '}
              <span className="font-semibold tabular-nums">{plannedQuestionCount}</span> soruluk 5
              şıklı (A–E) değerlendirme havuzu henüz doldurulmadı. Soru eklendiğinde anında
              doğru/yanlış geri bildirimi, KaTeX/SVG gösterimi, klavye kısayolları ve alt konu
              analizi bu sekmede çalışacaktır.
            </p>
          </div>
        </div>

        <button
          type="button"
          data-testid="launch-sample-topic-quiz-btn"
          onClick={() => setPreviewSample(true)}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors ${theme.solidBg} ${theme.solidHoverBg}`}
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          <span>Örnek Sorularla Test Motorunu Dene</span>
        </button>
      </div>

      <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Standart 5 Şıklı Soru Şablonu
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-5">
          {LETTERS.map((letter) => (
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
  );
}
