import {
  CheckCircle2,
  Gauge,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeMaxwellBoltzmannMetrics,
  isRateFactorMissionComplete,
} from './kimya-t1-math';

export function KimT1K4KatalizorHizComponent() {
  const [tempC, setTempC] = useState<number>(25);
  const [baseEaKj, setBaseEaKj] = useState<number>(80);
  const [catalystOn, setCatalystOn] = useState<boolean>(false);

  const [observedHot, setObservedHot] = useState<boolean>(false);
  const [observedCatalyst, setObservedCatalyst] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeMaxwellBoltzmannMetrics(tempC, baseEaKj, catalystOn),
    [tempC, baseEaKj, catalystOn],
  );

  useEffect(() => {
    if (tempC >= 70) setObservedHot(true);
    if (catalystOn) setObservedCatalyst(true);
  }, [tempC, catalystOn]);

  const missionDone = isRateFactorMissionComplete(observedHot, observedCatalyst);

  const handleReset = () => {
    setTempC(25);
    setBaseEaKj(80);
    setCatalystOn(false);
    setObservedHot(false);
    setObservedCatalyst(false);
  };

  // Map energy 0..160 -> x: 48..448, fraction 0..0.025 -> y: 214..42
  const toX = (e: number) => 48 + (e / 160) * 400;
  const toY = (f: number) => 214 - Math.min(1, f / 0.024) * 168;

  const curveCoords = metrics.curvePoints
    .map((p) => `${toX(p.energyKj).toFixed(1)},${toY(p.fraction).toFixed(1)}`)
    .join(' ');

  const passingPts = metrics.curvePoints.filter((p) => p.energyKj >= metrics.effectiveEaKj);
  const shadedPolygon =
    passingPts.length > 0
      ? [
          `${toX(metrics.effectiveEaKj).toFixed(1)},214`,
          ...passingPts.map((p) => `${toX(p.energyKj).toFixed(1)},${toY(p.fraction).toFixed(1)}`),
          `${toX(160).toFixed(1)},214`,
        ].join(' ')
      : '';

  const baseEaX = toX(baseEaKj);
  const effEaX = toX(metrics.effectiveEaKj);

  return (
    <div
      data-testid="sim-kim-hiz-faktor-deney"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Gauge className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Maxwell-Boltzmann Dağılımı ve Katalizör</span>
          </div>
          <span
            data-testid="rate-multiplier-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-300"
          >
            Bağıl Hız: {metrics.relativeRate}×
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Maxwell-Boltzmann hız dağılım eğrisi, sıcaklık ${tempC} derece, eşiği aşan oran yüzde ${metrics.passingFractionPct}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Eksenler */}
          <line x1="48" y1="34" x2="48" y2="214" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.75" />
          <line x1="48" y1="214" x2="452" y2="214" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.75" />
          <text x="16" y="124" transform="rotate(-90 16 124)" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold dark:fill-slate-400">
            Tanecik Sayısı
          </text>
          <text x="250" y="232" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold dark:fill-slate-400">
            Kinetik Enerji (kJ)
          </text>

          {/* Eşiği Aşan Taralı Alan */}
          {shadedPolygon && (
            <polygon points={shadedPolygon} fill="#10B981" fillOpacity="0.28" />
          )}

          {/* Dağılım Eğrisi */}
          <polyline
            fill="none"
            points={curveCoords}
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="2.75"
            strokeLinecap="round"
          />

          {/* Orijinal E_a Çizgisi */}
          <line
            x1={baseEaX}
            y1="42"
            x2={baseEaX}
            y2="214"
            className="stroke-rose-500 dark:stroke-rose-400"
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <text x={baseEaX + 4} y="54" className="fill-rose-600 font-mono text-[8.5px] font-bold dark:fill-rose-400">
            E_a ({baseEaKj})
          </text>

          {/* Katalizörlü E_a Çizgisi */}
          {catalystOn && (
            <>
              <line
                x1={effEaX}
                y1="42"
                x2={effEaX}
                y2="214"
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="2.25"
              />
              <text x={effEaX - 4} y="68" textAnchor="end" className="fill-emerald-700 font-mono text-[8.5px] font-bold dark:fill-emerald-300">
                E_a (Kat: {metrics.effectiveEaKj})
              </text>
            </>
          )}

          <text x="250" y="252" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-300">
            T = {tempC} °C ({metrics.tempK} K) · Eşiği Aşan Tanecik: %{metrics.passingFractionPct}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Hız Faktörleri: </span>
          Sıcaklık artışı <strong className="font-semibold">E_a’yı değiştirmez</strong>, eğriyi sağa yayarak
          eşiği aşan tanecikleri artırır. <strong className="font-semibold">Katalizör</strong> ise E_a’yı
          düşürerek daha fazla taneciğin ürün oluşturmasını sağlar.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="mb-temp-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Sıcaklık (T)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {tempC} °C
              </span>
            </div>
            <input
              id="mb-temp-slider"
              type="range"
              min={10}
              max={110}
              step={5}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="mb-ea-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Katalizörsüz Eşik Enerjisi (E_a)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {baseEaKj} kJ
              </span>
            </div>
            <input
              id="mb-ea-slider"
              type="range"
              min={55}
              max={115}
              step={5}
              value={baseEaKj}
              onChange={(e) => setBaseEaKj(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              data-testid="toggle-catalyst"
              onClick={() => setCatalystOn((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                catalystOn
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{catalystOn ? 'Katalizör Aktif (−%32 E_a)' : 'Katalizör Ekle'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Etkin Eşik Enerjisi</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.effectiveEaKj} kJ
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Eşiği Aşan Oran</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                %{metrics.passingFractionPct}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="rate-mission-box"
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
                : `${Number(observedHot) + Number(observedCatalyst)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Sıcaklığı <span className="font-mono font-semibold">≥ 70 °C</span> yaparak eğrinin sağa
            yayılışını görün ve <strong className="font-semibold">Katalizör Ekle</strong> ile E_a
            çizgisinin sola kayışını gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT1K4KatalizorHizComponent;
