import {
  CheckCircle2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Thermometer,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeOxytocinLoop,
  computeThermoregulation,
  isFeedbackMissionComplete,
  type FeedbackMode,
} from './homeostazi-math';

export function BiyoT2K1TermostatFeedbackComponent() {
  const [mode, setMode] = useState<FeedbackMode>('negatif-isi');
  const [ambientTemp, setAmbientTemp] = useState<number>(22);
  const [oxytocinStage, setOxytocinStage] = useState<number>(1);

  const [testedCold, setTestedCold] = useState<boolean>(false);
  const [testedHot, setTestedHot] = useState<boolean>(false);
  const [testedPositive, setTestedPositive] = useState<boolean>(false);

  const thermo = useMemo(
    () => computeThermoregulation(ambientTemp),
    [ambientTemp],
  );
  const oxy = useMemo(() => computeOxytocinLoop(oxytocinStage), [oxytocinStage]);

  useEffect(() => {
    if (mode === 'negatif-isi' && ambientTemp <= 10) setTestedCold(true);
    if (mode === 'negatif-isi' && ambientTemp >= 35) setTestedHot(true);
    if (mode === 'pozitif-oksitosin' && oxytocinStage >= 3) setTestedPositive(true);
  }, [mode, ambientTemp, oxytocinStage]);

  const missionDone = isFeedbackMissionComplete(
    testedCold,
    testedHot,
    testedPositive,
  );

  const handleReset = () => {
    setMode('negatif-isi');
    setAmbientTemp(22);
    setOxytocinStage(1);
    setTestedCold(false);
    setTestedHot(false);
    setTestedPositive(false);
  };

  // Temperature stabilization SVG polyline
  const curvePolyline = thermo.curvePointsC
    .map((temp, idx) => {
      const x = 52 + idx * 56;
      // Map 35.0..38.2°C -> y: 215..45
      const y = 215 - ((temp - 35.0) / 3.2) * 165;
      return `${x.toFixed(1)},${Math.max(40, Math.min(220, y)).toFixed(1)}`;
    })
    .join(' ');

  const targetY = 215 - ((36.6 - 35.0) / 3.2) * 165;
  const vesselWidth =
    thermo.vesselState === 'genislemis'
      ? 26
      : thermo.vesselState === 'daralmis'
        ? 9
        : 16;

  return (
    <div
      data-testid="sim-biyo-termostat-feedback"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-negatif"
              onClick={() => setMode('negatif-isi')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'negatif-isi'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Negatif (Vücut Isısı)</span>
            </button>
            <button
              type="button"
              data-testid="tab-pozitif"
              onClick={() => setMode('pozitif-oksitosin')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'pozitif-oksitosin'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pozitif (Oksitosin)</span>
            </button>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {mode === 'negatif-isi'
              ? `İç Isı: ${thermo.coreTempC.toFixed(1)} °C`
              : `Aşama ${oxy.stage}/4`}
          </span>
        </div>

        {mode === 'negatif-isi' ? (
          <div className="space-y-3">
            {/* Vücut Isısı Dengeleme Grafiği */}
            <svg
              viewBox="0 0 480 245"
              role="img"
              aria-label={`Vücut ısısı negatif geri bildirim grafiği, ortam ${ambientTemp} derece`}
              className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              {[35.5, 36.6, 37.5].map((tVal) => {
                const y = 215 - ((tVal - 35.0) / 3.2) * 165;
                const isTarget = tVal === 36.6;
                return (
                  <g key={tVal}>
                    <line
                      x1="46"
                      y1={y}
                      x2="458"
                      y2={y}
                      className={
                        isTarget
                          ? 'stroke-emerald-500/80 dark:stroke-emerald-400/75'
                          : 'stroke-slate-200 dark:stroke-slate-800'
                      }
                      strokeWidth={isTarget ? 1.5 : 1}
                      strokeDasharray={isTarget ? '5 3' : undefined}
                    />
                    <text
                      x="40"
                      y={y + 3}
                      textAnchor="end"
                      className="fill-slate-500 font-mono text-[9.5px] dark:fill-slate-400"
                    >
                      {tVal.toFixed(1)}°
                    </text>
                  </g>
                );
              })}

              <text
                x="454"
                y={targetY - 5}
                textAnchor="end"
                className="fill-emerald-700 text-[9px] font-semibold dark:fill-emerald-300"
              >
                Hedef Denge (36.6 °C)
              </text>

              <polyline
                points={curvePolyline}
                fill="none"
                className="stroke-blue-600 dark:stroke-blue-400"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {thermo.curvePointsC.map((temp, idx) => {
                const x = 52 + idx * 56;
                const y = Math.max(40, Math.min(220, 215 - ((temp - 35.0) / 3.2) * 165));
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r="4"
                    className="fill-blue-600 stroke-white dark:fill-blue-400 dark:stroke-slate-900"
                    strokeWidth="1.5"
                  />
                );
              })}

              <text
                x="252"
                y="236"
                textAnchor="middle"
                className="fill-slate-500 text-[9.5px] dark:fill-slate-400"
              >
                Hipotalamus sapmayı algılar ve ters yönde tepki vererek sıcaklığı 36.6 °C’de tutar
              </text>
            </svg>

            {/* Deri Kılcal Damarı Çapı Göstergesi */}
            <svg
              viewBox="0 0 480 68"
              role="img"
              aria-label={`Deri kılcal damar durumu: ${thermo.vesselLabel}`}
              className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <rect
                x="24"
                y={34 - vesselWidth / 2}
                width="432"
                height={vesselWidth}
                rx={vesselWidth / 2}
                className={
                  thermo.vesselState === 'genislemis'
                    ? 'fill-rose-500/80 dark:fill-rose-500/75'
                    : thermo.vesselState === 'daralmis'
                      ? 'fill-sky-600/80 dark:fill-sky-400/80'
                      : 'fill-emerald-600/75 dark:fill-emerald-500/75'
                }
              />
              <text
                x="240"
                y="15"
                textAnchor="middle"
                className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-200"
              >
                Deri Kılcal Damarı: {thermo.vesselLabel}
              </text>
            </svg>
          </div>
        ) : (
          /* Pozitif Geri Bildirim Döngü Şeması (Doğum & Oksitosin) */
          <svg
            viewBox="0 0 480 270"
            role="img"
            aria-label={`Oksitosin pozitif geri bildirim döngüsü, aşama ${oxy.stage}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Dairesel Döngü Yolu */}
            <circle
              cx="240"
              cy="135"
              r="76"
              fill="none"
              className={
                oxy.stage === 4
                  ? 'stroke-emerald-500 dark:stroke-emerald-400'
                  : 'stroke-amber-500 dark:stroke-amber-400'
              }
              strokeWidth={2 + oxy.stage * 1.2}
              strokeDasharray={oxy.stage === 4 ? '4 4' : undefined}
            />
            <text
              x="240"
              y="130"
              textAnchor="middle"
              className="fill-slate-900 font-mono text-[14px] font-bold dark:fill-slate-100"
            >
              Oksitosin: %{oxy.oxytocinLevelPct}
            </text>
            <text
              x="240"
              y="148"
              textAnchor="middle"
              className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300"
            >
              Kasılma: %{oxy.contractionStrengthPct}
            </text>

            {/* 3 Düğüm */}
            <rect
              x="166"
              y="22"
              width="148"
              height="36"
              rx="10"
              className="fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400"
              strokeWidth="1.5"
            />
            <text x="240" y="44" textAnchor="middle" className="fill-indigo-900 text-[10px] font-semibold dark:fill-indigo-200">
              Hipotalamus → Arka Hipofiz
            </text>

            <rect
              x="316"
              y="188"
              width="142"
              height="38"
              rx="10"
              className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400"
              strokeWidth="1.5"
            />
            <text x="387" y="211" textAnchor="middle" className="fill-amber-900 text-[10px] font-semibold dark:fill-amber-200">
              Oksitosin Salınımı ↑
            </text>

            <rect
              x="22"
              y="188"
              width="142"
              height="38"
              rx="10"
              className="fill-rose-50 stroke-rose-500 dark:fill-rose-950/60 dark:stroke-rose-400"
              strokeWidth="1.5"
            />
            <text x="93" y="211" textAnchor="middle" className="fill-rose-900 text-[10px] font-semibold dark:fill-rose-200">
              Rahim Kasılması ↑
            </text>
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Geri Bildirim Özeti:{' '}
          </span>
          {mode === 'negatif-isi' ? thermo.effectorResponse : oxy.stageLabel}
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {mode === 'negatif-isi' ? (
            <>
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="ambient-temp-slider"
                    className="font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Ortam Sıcaklığı
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                    {ambientTemp} °C
                  </span>
                </div>
                <input
                  id="ambient-temp-slider"
                  type="range"
                  min={0}
                  max={45}
                  step={1}
                  value={ambientTemp}
                  onChange={(e) => setAmbientTemp(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600 dark:accent-emerald-400"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400">
                  <span>0 °C (Kış)</span>
                  <span>22 °C</span>
                  <span>45 °C (Sıcak)</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  data-testid="preset-cold"
                  onClick={() => setAmbientTemp(4)}
                  className="rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-medium text-sky-800 hover:bg-sky-100 whitespace-nowrap shrink-0 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
                >
                  Soğuk (4 °C)
                </button>
                <button
                  type="button"
                  onClick={() => setAmbientTemp(22)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Oda (22 °C)
                </button>
                <button
                  type="button"
                  data-testid="preset-hot"
                  onClick={() => setAmbientTemp(40)}
                  className="rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-800 hover:bg-rose-100 whitespace-nowrap shrink-0 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
                >
                  Sıcak (40 °C)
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
            </>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Pozitif Geri Bildirim Aşaması (Oksitosin Döngüsü)
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((st) => (
                  <button
                    key={st}
                    type="button"
                    data-testid={`oxy-stage-${st}`}
                    onClick={() => setOxytocinStage(st)}
                    className={`rounded-lg border px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      oxytocinStage === st
                        ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-400 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    Aşama {st}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sıfırla</span>
              </button>
            </div>
          )}

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                {mode === 'negatif-isi' ? 'Terleme Oranı' : 'Oksitosin Düzeyi'}
              </dt>
              <dd className="mt-0.5 font-mono text-base font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                %{mode === 'negatif-isi' ? thermo.sweatRatePct : oxy.oxytocinLevelPct}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                {mode === 'negatif-isi' ? 'Titreme Oranı' : 'Kasılma Şiddeti'}
              </dt>
              <dd className="mt-0.5 font-mono text-base font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                %{mode === 'negatif-isi' ? thermo.shiverRatePct : oxy.contractionStrengthPct}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="feedback-mission-box"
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
                : `${Number(testedCold) + Number(testedHot) + Number(testedPositive)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce soğuk (<span className="font-mono">≤ 10 °C</span>) ve sıcak (
            <span className="font-mono">≥ 35 °C</span>) ortam tepkilerini gözlemleyin; ardından{' '}
            <strong className="font-semibold">Pozitif (Oksitosin)</strong> sekmesinde Aşama 3
            amplifikasyonunu inceleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT2K1TermostatFeedbackComponent;
