import {
  CheckCircle2,
  Leaf,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeGreenHydrogenMetrics,
  isGreenHydrogenMissionComplete,
  type HydrogenSourceId,
} from './kimya-t3-math';

const HYDROGEN_MODES: readonly { id: HydrogenSourceId; label: string }[] = [
  { id: 'gri-smr', label: 'Gri H₂ (Doğal Gaz)' },
  { id: 'mavi-ccs', label: 'Mavi H₂ (Karbon Yakalama)' },
  { id: 'yesil-elektroliz', label: 'Yeşil H₂ (Elektroliz)' },
];

export function KimT3K1YesilHidrojenComponent() {
  const [sourceId, setSourceId] = useState<HydrogenSourceId>('gri-smr');
  const [powerMw, setPowerMw] = useState<number>(10);
  const [renewablePct, setRenewablePct] = useState<number>(60);

  const [observedGray, setObservedGray] = useState<boolean>(true);
  const [observedGreenZero, setObservedGreenZero] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeGreenHydrogenMetrics(sourceId, powerMw, renewablePct),
    [sourceId, powerMw, renewablePct],
  );

  useEffect(() => {
    if (sourceId === 'gri-smr') setObservedGray(true);
    if (sourceId === 'yesil-elektroliz' && metrics.co2KgPerKgH2 === 0) {
      setObservedGreenZero(true);
    }
  }, [sourceId, metrics.co2KgPerKgH2]);

  const missionDone = isGreenHydrogenMissionComplete(observedGray, observedGreenZero);

  const handleReset = () => {
    setSourceId('gri-smr');
    setPowerMw(10);
    setRenewablePct(60);
    setObservedGray(true);
    setObservedGreenZero(false);
  };

  const isZeroCarbon = metrics.co2KgPerKgH2 === 0;

  return (
    <div
      data-testid="sim-kim-yesil-hidrojen"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Leaf className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>Yeşil Hidrojen Üretim & Karbon Ayak İzi Labı</span>
          </div>
          <span
            data-testid="h2-co2-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold tabular-nums ${
              isZeroCarbon
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            {metrics.co2KgPerKgH2} kg CO₂ / kg H₂
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Hidrojen üretim tesisi: ${metrics.classificationLabel}, saatlik hidrojen ${metrics.h2KgPerHour} kg, karbon salımı ${metrics.totalCo2KgPerHour} kg`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* 1. Enerji Kaynağı Kutusu */}
          <rect
            x="22"
            y="64"
            width="124"
            height="122"
            rx="10"
            className={
              sourceId === 'yesil-elektroliz'
                ? 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/40 dark:stroke-emerald-600'
                : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600'
            }
            strokeWidth="2"
          />
          <text x="84" y="88" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-semibold dark:fill-slate-300">
            ENERJİ KAYNAĞI
          </text>
          <text x="84" y="118" textAnchor="middle" className="fill-slate-900 text-xs font-bold dark:fill-slate-100">
            {sourceId === 'yesil-elektroliz'
              ? 'Güneş & Rüzgar'
              : sourceId === 'mavi-ccs'
                ? 'Doğal Gaz + CCS'
                : 'Doğal Gaz (CH₄)'}
          </text>
          <text x="84" y="142" textAnchor="middle" className="fill-indigo-700 font-mono text-[9.5px] font-bold dark:fill-indigo-300">
            Güç: {powerMw} MW
          </text>
          {sourceId === 'yesil-elektroliz' && (
            <text x="84" y="162" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] font-semibold dark:fill-emerald-300">
              Yenilenebilir: %{renewablePct}
            </text>
          )}

          {/* Bağlantı Oku 1 */}
          <line x1="146" y1="125" x2="178" y2="125" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="2.5" />
          <polygon points="184,125 174,119 174,131" className="fill-slate-400 dark:fill-slate-500" />

          {/* 2. Elektrolizör / Reaktör */}
          <rect
            x="184"
            y="54"
            width="132"
            height="142"
            rx="10"
            className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/40 dark:stroke-sky-400"
            strokeWidth="2"
          />
          <text x="250" y="76" textAnchor="middle" className="fill-sky-800 font-mono text-[9px] font-bold dark:fill-sky-200">
            {sourceId === 'yesil-elektroliz' ? 'PEM ELEKTROLİZÖR' : 'SMR REAKTÖRÜ'}
          </text>
          <text x="250" y="102" textAnchor="middle" className="fill-slate-800 font-mono text-[9.5px] font-bold dark:fill-slate-100">
            {sourceId === 'yesil-elektroliz' ? '2 H₂O → 2 H₂ + O₂' : 'CH₄ + 2H₂O → 4H₂ + CO₂'}
          </text>
          <rect x="200" y="120" width="100" height="58" rx="6" className="fill-white stroke-sky-200 dark:fill-slate-900 dark:stroke-sky-800" />
          <text x="250" y="142" textAnchor="middle" className="fill-slate-500 text-[8.5px] dark:fill-slate-400">
            Saatlik H₂ Üretimi
          </text>
          <text x="250" y="162" textAnchor="middle" className="fill-emerald-700 font-mono text-sm font-bold dark:fill-emerald-300">
            {metrics.h2KgPerHour} kg/sa
          </text>

          {/* Bağlantı Oku 2 */}
          <line x1="316" y1="125" x2="346" y2="125" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="2.5" />
          <polygon points="352,125 342,119 342,131" className="fill-slate-400 dark:fill-slate-500" />

          {/* 3. CO2 Emisyon Göstergesi */}
          <rect
            x="352"
            y="64"
            width="106"
            height="122"
            rx="10"
            className={
              isZeroCarbon
                ? 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/40 dark:stroke-emerald-600'
                : 'fill-rose-50 stroke-rose-300 dark:fill-rose-950/30 dark:stroke-rose-700'
            }
            strokeWidth="2"
          />
          <text x="405" y="88" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-semibold dark:fill-slate-300">
            CO₂ SALIMI
          </text>
          <circle
            cx="405"
            cy="126"
            r={isZeroCarbon ? 14 : Math.min(28, 16 + metrics.co2KgPerKgH2 * 1.1)}
            fill={isZeroCarbon ? '#10B981' : '#F43F5E'}
            fillOpacity={isZeroCarbon ? 0.2 : 0.35}
          />
          <text
            x="405"
            y="130"
            textAnchor="middle"
            className={`font-mono text-xs font-bold ${
              isZeroCarbon
                ? 'fill-emerald-700 dark:fill-emerald-300'
                : 'fill-rose-700 dark:fill-rose-300'
            }`}
          >
            {metrics.totalCo2KgPerHour} kg/sa
          </text>
          <text x="405" y="172" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-semibold dark:fill-slate-300">
            {isZeroCarbon ? 'SIFIR KARBON!' : 'Atmosfer Yükü'}
          </text>

          <text x="240" y="236" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            {metrics.classificationLabel}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Yeşil Kimya Bağlantısı: </span>
          Hidrojen yakıldığında sadece su buharı üretir; ancak hidrojenin gerçekten{' '}
          <strong className="font-semibold">yeşil</strong> olması için elektroliz elektriğinin %100
          yenilenebilir kaynaklardan gelmesi gerekir.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Üretim Yöntemi
            </p>
            <div className="flex flex-wrap gap-1.5">
              {HYDROGEN_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  data-testid={`h2-${m.id}`}
                  onClick={() => setSourceId(m.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    sourceId === m.id
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="h2-power-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Tesis Kapasitesi (MW)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {powerMw} MW
              </span>
            </div>
            <input
              id="h2-power-slider"
              type="range"
              min={2}
              max={20}
              step={2}
              value={powerMw}
              onChange={(e) => setPowerMw(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          {sourceId === 'yesil-elektroliz' && (
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="h2-renew-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                  Yenilenebilir Elektrik Payı
                </label>
                <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                  %{renewablePct}
                </span>
              </div>
              <input
                id="h2-renew-slider"
                type="range"
                min={20}
                max={100}
                step={10}
                value={renewablePct}
                onChange={(e) => setRenewablePct(Number(e.target.value))}
                className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
              />
            </div>
          )}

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

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Su Tüketimi</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {metrics.waterLitresPerHour} L/sa
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Saatlik CO₂</dt>
              <dd
                className={`mt-0.5 font-mono text-sm font-semibold tabular-nums ${
                  isZeroCarbon
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                {metrics.totalCo2KgPerHour} kg
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="h2-mission-box"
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
                <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              )}
              <span>Keşif Görevi</span>
            </span>
            <span
              className={`text-xs font-semibold ${
                missionDone ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {missionDone
                ? 'Görev Tamamlandı'
                : `${Number(observedGray) + Number(observedGreenZero)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce <strong className="font-semibold">Gri H₂</strong> karbon yükünü görün; ardından{' '}
            <strong className="font-semibold">Yeşil H₂ (Elektroliz)</strong> seçip yenilenebilir
            payını <span className="font-mono font-semibold">%100</span> yaparak sıfır karbona ulaşın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT3K1YesilHidrojenComponent;
