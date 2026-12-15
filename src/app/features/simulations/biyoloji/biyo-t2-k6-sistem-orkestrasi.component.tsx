import {
  CheckCircle2,
  Network,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  evaluateOrchestraCase,
  isOrchestraMissionComplete,
  type ClinicalCaseId,
  type InterventionId,
} from './homeostazi-math';

const CASE_OPTIONS: readonly { id: ClinicalCaseId; label: string }[] = [
  { id: 'maraton', label: 'Maraton Koşusu' },
  { id: 'susuzluk', label: 'Susuzluk' },
  { id: 'diyabet', label: 'Tip-1 Diyabet' },
  { id: 'hipertansiyon', label: 'Hipertansiyon' },
];

const INTERVENTION_OPTIONS: readonly { id: InterventionId; label: string }[] = [
  { id: 'dinlenme-sogutma', label: 'Dinlenme & Soğutma' },
  { id: 'sivi-elektrolit', label: 'Sıvı & Elektrolit Desteği' },
  { id: 'insulin', label: 'İnsülin Uygulaması' },
  { id: 'tuz-kisitlama', label: 'Tuz Kısıtlaması & İlaç' },
];

const NODE_COORDS: Record<string, { x: number; y: number }> = {
  sinir: { x: 240, y: 48 },
  endokrin: { x: 392, y: 122 },
  dolasim: { x: 338, y: 230 },
  bosaltim: { x: 142, y: 230 },
  solunum: { x: 88, y: 122 },
};

export function BiyoT2K6SistemOrkestrasiComponent() {
  const [caseId, setCaseId] = useState<ClinicalCaseId>('diyabet');
  const [intervention, setIntervention] = useState<InterventionId>('none');
  const [stabilizedCases, setStabilizedCases] = useState<ClinicalCaseId[]>([]);

  const outcome = useMemo(
    () => evaluateOrchestraCase(caseId, intervention),
    [caseId, intervention],
  );

  useEffect(() => {
    if (outcome.isStabilized) {
      setStabilizedCases((prev) =>
        prev.includes(caseId) ? prev : [...prev, caseId],
      );
    }
  }, [outcome.isStabilized, caseId]);

  const missionDone = isOrchestraMissionComplete(stabilizedCases.length);

  const handleSelectCase = (id: ClinicalCaseId) => {
    setCaseId(id);
    setIntervention('none');
  };

  const handleReset = () => {
    setCaseId('diyabet');
    setIntervention('none');
    setStabilizedCases([]);
  };

  const nodeColorClasses = (state: 'dengeli' | 'uyari' | 'alarm') => {
    if (state === 'dengeli') {
      return {
        box: 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400',
        text: 'fill-emerald-900 dark:fill-emerald-200',
        badge: 'Dengeli',
      };
    }
    if (state === 'uyari') {
      return {
        box: 'fill-amber-50 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400',
        text: 'fill-amber-900 dark:fill-amber-200',
        badge: 'Uyarı',
      };
    }
    return {
      box: 'fill-rose-50 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400',
      text: 'fill-rose-900 dark:fill-rose-200',
      badge: 'Alarm',
    };
  };

  return (
    <div
      data-testid="sim-biyo-sistem-orkestrasi"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: 5 Sistemin Canlı Etkileşim Ağı */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Network className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>{outcome.caseTitle}</span>
          </div>
          <span
            data-testid="orchestra-score"
            className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-300"
          >
            Homeostazi: %{outcome.homeostasisScorePct}
          </span>
        </div>

        <svg
          viewBox="0 0 480 280"
          role="img"
          aria-label={`Beş organ sistemi homeostazi ağı, vaka: ${outcome.caseTitle}, skor yüzde ${outcome.homeostasisScorePct}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* 5 Sisteme Bağlantı Çizgileri (merkez çekirdeğin altında) */}
          {outcome.systems.map((sys) => {
            const pt = NODE_COORDS[sys.id];
            return (
              <line
                key={`edge-${sys.id}`}
                x1="240"
                y1="148"
                x2={pt.x}
                y2={pt.y}
                className={
                  sys.state === 'dengeli'
                    ? 'stroke-emerald-500/70 dark:stroke-emerald-400/70'
                    : sys.state === 'uyari'
                      ? 'stroke-amber-500/80 dark:stroke-amber-400/80'
                      : 'stroke-rose-500/85 dark:stroke-rose-400/85'
                }
                strokeWidth={sys.state === 'alarm' ? 2.5 : 1.75}
                strokeDasharray={sys.state === 'dengeli' ? undefined : '4 3'}
              />
            );
          })}

          {/* Merkez Homeostazi Çekirdeği */}
          <circle
            cx="240"
            cy="148"
            r="36"
            className={
              outcome.isStabilized
                ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950 dark:stroke-emerald-400'
                : 'fill-amber-100 stroke-amber-500 dark:fill-amber-950 dark:stroke-amber-400'
            }
            strokeWidth="2"
          />
          <text
            x="240"
            y="145"
            textAnchor="middle"
            className="fill-slate-900 text-[9.5px] font-bold dark:fill-slate-100"
          >
            İç Denge
          </text>
          <text
            x="240"
            y="160"
            textAnchor="middle"
            className="fill-slate-700 font-mono text-[10px] font-semibold dark:fill-slate-300"
          >
            %{outcome.homeostasisScorePct}
          </text>

          {/* 5 Sistem Düğümü */}
          {outcome.systems.map((sys) => {
            const pt = NODE_COORDS[sys.id];
            const style = nodeColorClasses(sys.state);
            return (
              <g key={sys.id}>
                <rect
                  x={pt.x - 62}
                  y={pt.y - 22}
                  width="124"
                  height="44"
                  rx="10"
                  className={style.box}
                  strokeWidth="1.75"
                />
                <text
                  x={pt.x}
                  y={pt.y - 4}
                  textAnchor="middle"
                  className={`text-[10px] font-bold ${style.text}`}
                >
                  {sys.label}
                </text>
                <text
                  x={pt.x}
                  y={pt.y + 12}
                  textAnchor="middle"
                  className="fill-slate-600 text-[8.5px] font-medium dark:fill-slate-300"
                >
                  {style.badge}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Klinik Değerlendirme:{' '}
          </span>
          {outcome.clinicalSummary}
        </div>
      </div>

      {/* Sağ Bölge: Vaka Seçici, Müdahale ve Sistem Listesi */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Klinik Vaka Seçici
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {CASE_OPTIONS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  data-testid={`case-${c.id}`}
                  onClick={() => handleSelectCase(c.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    caseId === c.id
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Dengeleyici Klinik Müdahale
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {INTERVENTION_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`intervene-${opt.id}`}
                  onClick={() => setIntervention(opt.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    intervention === opt.id
                      ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>

          {/* 5 Sistem Kısa Durum Özeti */}
          <ul className="space-y-1.5 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
            {outcome.systems.map((sys) => (
              <li
                key={sys.id}
                className="flex items-start justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-950"
              >
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {sys.label}:
                </span>
                <span className="text-right text-slate-600 dark:text-slate-400">
                  {sys.note}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-testid="orchestra-mission-box"
          className={`rounded-xl border p-4 transition-colors ${
            missionDone
              ? 'border-emerald-300 bg-emerald-50/90 dark:border-emerald-800 dark:bg-emerald-950/40'
              : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
              {missionDone ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              )}
              <span>Keşif Görevi</span>
            </span>
            <span
              className={`text-xs font-semibold ${
                missionDone
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {missionDone
                ? 'Görev Tamamlandı'
                : `${stabilizedCases.length}/2 Vaka Dengelendi`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            En az 2 farklı klinik vakada doğru müdahaleyi seçerek 5 sistemin tamamını yeniden
            homeostatik dengeye (<span className="font-mono">%96</span>) ulaştırın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT2K6SistemOrkestrasiComponent;
