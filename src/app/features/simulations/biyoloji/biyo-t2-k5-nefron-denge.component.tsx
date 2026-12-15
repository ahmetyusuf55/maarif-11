import {
  CheckCircle2,
  Droplets,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeNephronMetrics,
  isNephronMissionComplete,
  type IntakeLevel,
  type SoluteFilter,
} from './homeostazi-math';

const INTAKE_OPTIONS: readonly { id: IntakeLevel; label: string }[] = [
  { id: 'dusuk', label: 'Düşük' },
  { id: 'normal', label: 'Normal' },
  { id: 'yuksek', label: 'Yüksek' },
];

const SOLUTE_OPTIONS: readonly { id: SoluteFilter; label: string }[] = [
  { id: 'su', label: 'Su (H₂O)' },
  { id: 'glikoz', label: 'Glikoz' },
  { id: 'sodyum', label: 'Na⁺ İyonu' },
  { id: 'ure', label: 'Üre' },
];

export function BiyoT2K5NefronDengeComponent() {
  const [waterIntake, setWaterIntake] = useState<IntakeLevel>('normal');
  const [saltIntake, setSaltIntake] = useState<IntakeLevel>('normal');
  const [solute, setSolute] = useState<SoluteFilter>('su');

  const [testedLowWater, setTestedLowWater] = useState<boolean>(false);
  const [testedHighWater, setTestedHighWater] = useState<boolean>(false);
  const [inspectedGlucose, setInspectedGlucose] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeNephronMetrics(waterIntake, saltIntake, solute),
    [waterIntake, saltIntake, solute],
  );

  useEffect(() => {
    if (waterIntake === 'dusuk') setTestedLowWater(true);
    if (waterIntake === 'yuksek') setTestedHighWater(true);
    if (solute === 'glikoz') setInspectedGlucose(true);
  }, [waterIntake, solute]);

  const missionDone = isNephronMissionComplete(
    testedLowWater,
    testedHighWater,
    inspectedGlucose,
  );

  const handleReset = () => {
    setWaterIntake('normal');
    setSaltIntake('normal');
    setSolute('su');
    setTestedLowWater(false);
    setTestedHighWater(false);
    setInspectedGlucose(false);
  };

  return (
    <div
      data-testid="sim-biyo-nefron-denge"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: İnteraktif Nefron Şeması */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Droplets className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>Nefron Kanalı — Süzülme, Geri Emilim ve Salgılama</span>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            İdrar: {metrics.urineVolumeLDay.toFixed(1)} L/gün
          </span>
        </div>

        <svg
          viewBox="0 0 480 265"
          role="img"
          aria-label={`Nefron su ve elektrolit dengesi haritası, günlük idrar ${metrics.urineVolumeLDay} litre`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Glomerulus & Bowman Kapsülü */}
          <circle
            cx="74"
            cy="88"
            r="26"
            className="fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400"
            strokeWidth="2"
          />
          <circle
            cx="74"
            cy="88"
            r="14"
            className="fill-rose-500/75 dark:fill-rose-400/75"
          />
          <text x="68" y="36" textAnchor="middle" className="fill-rose-700 text-[9px] font-bold dark:fill-rose-300">
            Glomerulus + Bowman
          </text>
          <text x="74" y="130" textAnchor="middle" className="fill-slate-500 text-[8.5px] dark:fill-slate-400">
            1. Süzülme (180 L/gün)
          </text>

          {/* Proksimal Tüp -> Henle Kulpu -> Distal Tüp -> Toplama Kanalı */}
          <path
            d="M 100 88 L 178 88 L 178 210 Q 204 232 230 210 L 230 88 L 328 88 L 328 222"
            fill="none"
            className="stroke-amber-500/85 dark:stroke-amber-400/80"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 100 88 L 178 88 L 178 210 Q 204 232 230 210 L 230 88 L 328 88 L 328 222"
            fill="none"
            className="stroke-amber-100/90 dark:stroke-slate-900"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Segment Etiketleri & Geri Emilim Vurguları */}
          <text x="156" y="54" textAnchor="middle" className="fill-emerald-700 text-[9px] font-bold dark:fill-emerald-300">
            Proksimal Tüp
          </text>
          <text x="156" y="69" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] dark:fill-emerald-300">
            Glikoz %100 ↑
          </text>

          <text x="204" y="246" textAnchor="middle" className="fill-sky-700 text-[9px] font-bold dark:fill-sky-300">
            Henle Kulpu (Su & Tuz)
          </text>

          <text x="284" y="54" textAnchor="middle" className="fill-indigo-700 text-[9px] font-bold dark:fill-indigo-300">
            Distal Tüp
          </text>
          <text x="284" y="69" textAnchor="middle" className="fill-indigo-700 font-mono text-[8.5px] dark:fill-indigo-300">
            Aldosteron (Na⁺: %{metrics.sodiumReabsorptionPct})
          </text>

          {/* Toplama Kanalı & ADH Etkisi */}
          <rect
            x="354"
            y="104"
            width="108"
            height="108"
            rx="10"
            className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-600"
            strokeWidth="1.5"
          />
          <text x="408" y="124" textAnchor="middle" className="fill-sky-900 text-[9.5px] font-bold dark:fill-sky-200">
            Toplama Kanalı
          </text>
          <text x="408" y="144" textAnchor="middle" className="fill-sky-700 font-mono text-[9.5px] font-semibold dark:fill-sky-300">
            ADH: %{metrics.adhLevelPct}
          </text>
          <text x="408" y="164" textAnchor="middle" className="fill-slate-700 font-mono text-[9px] dark:fill-slate-300">
            Su Emilim: %{metrics.waterReabsorptionPct}
          </text>
          <text x="408" y="186" textAnchor="middle" className="fill-amber-700 font-mono text-[10px] font-bold dark:fill-amber-300">
            İdrar: {metrics.urineVolumeLDay.toFixed(1)} L
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Madde İzleme ({SOLUTE_OPTIONS.find((s) => s.id === solute)?.label}):{' '}
          </span>
          {metrics.selectedSoluteNote}
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Günlük Su Tüketimi (ADH Kontrolü)
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {INTAKE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`water-${opt.id}`}
                  onClick={() => setWaterIntake(opt.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    waterIntake === opt.id
                      ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Tuz (NaCl) Alımı (Aldosteron Kontrolü)
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {INTAKE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSaltIntake(opt.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    saltIntake === opt.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Madde Filtresi
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SOLUTE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`solute-${opt.id}`}
                  onClick={() => setSolute(opt.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    solute === opt.id
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sıfırla</span>
              </button>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                ADH / Aldosteron
              </dt>
              <dd className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-sky-700 sm:text-sm dark:text-sky-300">
                %{metrics.adhLevelPct} / %{metrics.aldosteroneLevelPct}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                İdrar Durumu
              </dt>
              <dd
                data-testid="nephron-urine-label"
                className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100"
              >
                {metrics.urineConcentrationLabel.split(' (')[0]}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="nephron-mission-box"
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
                : `${Number(testedLowWater) + Number(testedHighWater) + Number(inspectedGlucose)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Su tüketimini önce <strong className="font-semibold">Düşük</strong> sonra{' '}
            <strong className="font-semibold">Yüksek</strong> yaparak ADH-idrar ilişkisini
            karşılaştırın ve madde filtresinden <strong className="font-semibold">Glikoz</strong>{' '}
            geri emilimini inceleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT2K5NefronDengeComponent;
