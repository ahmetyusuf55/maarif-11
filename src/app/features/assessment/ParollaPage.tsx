import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import type { Subject } from '../../core/models/curriculum.models';
import { progressService } from '../../core/services/progress.service';
import { useSignal } from '../../core/services/signals';
import { SUBJECT_THEME_MAP } from '../../data/subject-theme';
import { Breadcrumb } from '../../shared/components/Breadcrumb';
import { SubjectShell } from '../../shared/components/SubjectShell';
import { ParollaGameComponent } from '../games/parolla-game.component';
import { SAMPLE_PAROLLA_BANK } from '../games/sample-game-bank';

function ParollaContent({ subject }: { subject: Subject }) {
  const { unitId } = useParams();
  const parollaRecords = useSignal(progressService.parollaRecords);
  const unit = subject.units.find((u) => u.id === unitId);
  const theme = SUBJECT_THEME_MAP[subject.themeColor];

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

  const record = parollaRecords[unit.id];
  const unitLabel = unit.officialName ?? unit.title;
  const parollaItems =
    unit.parollaItems.length > 0 ? unit.parollaItems : SAMPLE_PAROLLA_BANK[subject.id];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Ana Sayfa', to: '/' },
          { label: subject.title, to: `/ders/${subject.id}` },
          { label: unitLabel, to: `/ders/${subject.id}` },
          { label: 'Parolla Oyunu' },
        ]}
      />

      <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
              {subject.title} · {unit.order}. Ünite · {parollaItems.length} Harfli Türk Alfabesi
              Çarkı
            </p>
            <h1 className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-slate-50">
              {unitLabel} — Parolla Kavram Oyunu
            </h1>
          </div>
          {record && (
            <div className="text-right">
              <span className="text-xs text-slate-500 dark:text-slate-400">En İyi Skor</span>
              <p className={`text-xl font-bold tabular-nums ${theme.text}`}>
                {record.bestCorrectCount} / {record.totalWords}
              </p>
            </div>
          )}
        </div>
      </header>

      <ParollaGameComponent
        recordId={unit.id}
        title={`${unitLabel} — Parolla Çarkı`}
        subtitle="Enter ile yanıt gönderin, Tab ile pas geçin; pas geçilen harflere tur sonunda otomatik dönülür."
        items={parollaItems}
        themeColor={subject.themeColor}
      />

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

export function ParollaPage() {
  return (
    <SubjectShell>
      {(subject) => <ParollaContent subject={subject} />}
    </SubjectShell>
  );
}

export default ParollaPage;
