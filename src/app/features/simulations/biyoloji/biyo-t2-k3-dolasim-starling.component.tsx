import {
  CheckCircle2,
  HeartPulse,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeStarlingMetrics,
  isStarlingMissionComplete,
} from './homeostazi-math';

export function BiyoT2K3DolasimStarlingComponent() {
  const [arterialBp, setArterialBp] = useState<number>(40);
  const [osmoticBp, setOsmoticBp] = useState<number>(28);
  const [isExercise, setIsExercise] = useState<boolean>(false);

  const [observedEdema, setObservedEdema] = useState<boolean>(false);
  const [observedExercise, setObservedExercise] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeStarlingMetrics(arterialBp, osmoticBp, isExercise),
    [arterialBp, osmoticBp, isExercise],
  );

  useEffect(() => {
    if (metrics.hasEdemaRisk) setObservedEdema(true);
    if (isExercise) setObservedExercise(true);
  }, [metrics.hasEdemaRisk, isExercise]);

  const missionDone = isStarlingMissionComplete(observedEdema, observedExercise);

  const handleReset = () => {
    setArterialBp(40);
    setOsmoticBp(28);
    setIsExercise(false);
    setObservedEdema(false);
    setObservedExercise(false);
  };

  // Map mmHg (0..65) to SVG y (208..34)
  const mapMmHg = (val: number) => 208 - (val / 65) * 174;
  const artY = mapMmHg(metrics.arterialBpMmHg);
  const venY = mapMmHg(metrics.venousBpMmHg);
  const osmY = mapMmHg(metrics.osmoticPressureMmHg);

  // Intersection X along capillary (x: 60..430)
  const bpSpan = metrics.arterialBpMmHg - metrics.venousBpMmHg;
  const crossRatio =
    bpSpan > 0
      ? Math.max(
          0,
          Math.min(1, (metrics.arterialBpMmHg - metrics.osmoticPressureMmHg) / bpSpan),
        )
      : 0.5;
  const crossX = 60 + crossRatio * 370;

  return (
    <div
      data-testid="sim-biyo-dolasim-starling"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Starling Kılcal Damar Grafiği ve Doku Sıvısı */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <HeartPulse className="h-4 w-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <span>Starling Hipotezi — Kılcal Damar Basınç Dengesi</span>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            Nabız: {metrics.heartRateBpm} atım/dk
          </span>
        </div>

        <svg
          viewBox="0 0 480 260"
          role="img"
          aria-label={`Starling kılcal damar basınç grafiği, atardamar basıncı ${arterialBp} mmHg, ozmotik basınç ${osmoticBp} mmHg`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {[0, 15, 30, 45, 60].map((v) => {
            const y = mapMmHg(v);
            return (
              <g key={v}>
                <line
                  x1="54"
                  y1={y}
                  x2="442"
                  y2={y}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth="1"
                />
                <text
                  x="48"
                  y={y + 3}
                  textAnchor="end"
                  className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400"
                >
                  {v}
                </text>
              </g>
            );
          })}

          {/* Süzülme Alanı (KB > OB) */}
          {metrics.arterialBpMmHg > metrics.osmoticPressureMmHg && (
            <polygon
              points={`60,${artY} ${crossX},${osmY} 60,${osmY}`}
              className="fill-rose-500/18 dark:fill-rose-400/20"
            />
          )}

          {/* Geri Emilim Alanı (OB > KB) */}
          {metrics.osmoticPressureMmHg > metrics.venousBpMmHg && (
            <polygon
              points={`${crossX},${osmY} 430,${venY} 430,${osmY}`}
              className="fill-sky-500/18 dark:fill-sky-400/20"
            />
          )}

          {/* Sabit Kan Ozmotik Basıncı (OB) */}
          <line
            x1="60"
            y1={osmY}
            x2="430"
            y2={osmY}
            className="stroke-sky-600 dark:stroke-sky-400"
            strokeWidth="2.25"
            strokeDasharray="6 3"
          />
          <text
            x="64"
            y={artY <= osmY ? osmY + 13 : osmY - 6}
            textAnchor="start"
            className="fill-sky-700 font-mono text-[9.5px] font-semibold dark:fill-sky-300"
          >
            Ozmotik Basınç ({metrics.osmoticPressureMmHg} mmHg)
          </text>

          {/* Kan Basıncı (KB: Atardamar Ucu -> Toplardamar Ucu) */}
          <line
            x1="60"
            y1={artY}
            x2="430"
            y2={venY}
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth="2.75"
            strokeLinecap="round"
          />

          {/* Kesişim Noktası */}
          <circle
            cx={crossX}
            cy={osmY}
            r="4.5"
            className="fill-slate-900 stroke-white dark:fill-slate-100 dark:stroke-slate-900"
            strokeWidth="1.5"
          />

          {/* Etiketler */}
          <text x="64" y="226" className="fill-rose-700 text-[9.5px] font-semibold dark:fill-rose-300">
            Atardamar Ucu (Süzülme ↑)
          </text>
          <text x="430" y="226" textAnchor="end" className="fill-sky-700 text-[9.5px] font-semibold dark:fill-sky-300">
            Toplardamar Ucu (Geri Emilim ↓)
          </text>
          <text
            x="245"
            y="246"
            textAnchor="middle"
            className={`text-[10px] font-semibold ${
              metrics.hasEdemaRisk
                ? 'fill-rose-700 dark:fill-rose-300'
                : 'fill-emerald-700 dark:fill-emerald-300'
            }`}
          >
            {metrics.edemaLabel}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Lenf ve Doku Sıvısı:{' '}
          </span>
          Normalde atardamar ucunda süzülen sıvının büyük kısmı toplardamar ucunda geri emilir,
          kalan küçük fazlalığı ise <strong className="font-semibold">lenf kılcalları</strong> kan
          dolaşımına geri döndürür; denge bozulduğunda dokuda <strong className="font-semibold">ödem</strong> oluşur.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="starling-art-bp"
                className="font-semibold text-slate-900 dark:text-slate-100"
              >
                Atardamar Ucu Kan Basıncı (KB)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {arterialBp} mmHg
              </span>
            </div>
            <input
              id="starling-art-bp"
              type="range"
              min={28}
              max={58}
              step={1}
              value={arterialBp}
              onChange={(e) => setArterialBp(Number(e.target.value))}
              className="mt-2 w-full accent-rose-600 dark:accent-rose-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="starling-osm-bp"
                className="font-semibold text-slate-900 dark:text-slate-100"
              >
                Kan Protein Ozmotik Basıncı (OB)
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {osmoticBp} mmHg
              </span>
            </div>
            <input
              id="starling-osm-bp"
              type="range"
              min={14}
              max={34}
              step={1}
              value={osmoticBp}
              onChange={(e) => setOsmoticBp(Number(e.target.value))}
              className="mt-2 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="toggle-exercise-btn"
              onClick={() => setIsExercise((v) => !v)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isExercise
                  ? 'border-rose-700 bg-rose-700 text-white'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Aktivite: {isExercise ? 'Egzersiz (138 bpm)' : 'Dinlenme (72 bpm)'}
            </button>
            <button
              type="button"
              data-testid="preset-edema-btn"
              onClick={() => {
                setArterialBp(50);
                setOsmoticBp(18);
              }}
              className="rounded-lg border border-amber-400 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-100 whitespace-nowrap shrink-0 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-300"
            >
              Ödem Senaryosu
            </button>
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Net Süzülme / Geri Emilim
              </dt>
              <dd className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-slate-900 sm:text-sm dark:text-slate-100">
                {metrics.netFiltrationAtArterial >= 0
                  ? `+${metrics.netFiltrationAtArterial}`
                  : metrics.netFiltrationAtArterial}{' '}
                /{' '}
                {metrics.netReabsorptionAtVenous >= 0
                  ? `+${metrics.netReabsorptionAtVenous}`
                  : metrics.netReabsorptionAtVenous}{' '}
                mmHg
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Kalp Debisi
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                {metrics.cardiacOutputLMin.toFixed(1)} L/dk
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="starling-mission-box"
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
                : `${Number(observedEdema) + Number(observedExercise)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Ozmotik basıncı düşürerek veya kan basıncını artırarak{' '}
            <strong className="font-semibold">Ödem Riski</strong> koşulunu oluşturun ve{' '}
            <strong className="font-semibold">Egzersiz</strong> modunda kalp debisi artışını
            inceleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT2K3DolasimStarlingComponent;
