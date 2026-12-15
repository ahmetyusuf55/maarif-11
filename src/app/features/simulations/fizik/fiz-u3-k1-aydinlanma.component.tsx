import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeIlluminationMetrics,
  isIlluminationMissionComplete,
} from './fizik-u2-u3-math';

export function FizU3K1AydinlanmaComponent() {
  const [intensityCd, setIntensityCd] = useState<number>(400);
  const [distanceM, setDistanceM] = useState<number>(2);
  const [angleDeg, setAngleDeg] = useState<number>(0);

  const [observedFar, setObservedFar] = useState<boolean>(false);
  const [observedTilt, setObservedTilt] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeIlluminationMetrics(intensityCd, distanceM, angleDeg),
    [intensityCd, distanceM, angleDeg],
  );

  useEffect(() => {
    if (distanceM >= 4) setObservedFar(true);
    if (angleDeg >= 45) setObservedTilt(true);
  }, [distanceM, angleDeg]);

  const missionDone = isIlluminationMissionComplete(observedFar, observedTilt);

  const handleReset = () => {
    setIntensityCd(400);
    setDistanceM(2);
    setAngleDeg(0);
    setObservedFar(false);
    setObservedTilt(false);
  };

  // Lamp at (92, 128); Surface center moves right with distanceM (1..5 m -> x: 185..395)
  const lampX = 88;
  const lampY = 128;
  const surfX = 148 + distanceM * 52;
  const surfY = 128;
  const glowOpacity = Math.min(0.85, Math.max(0.12, metrics.illuminanceLux / 250));

  return (
    <div
      data-testid="sim-fiz-aydinlanma"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <span>Lüksmetre ve Ters Kare Aydınlanma Stüdyosu</span>
          </div>
          <span
            data-testid="lux-val-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-amber-700 dark:text-amber-300"
          >
            E = {metrics.illuminanceLux} lüks
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Lüksmetre aydınlanma düzeni, ışık şiddeti ${intensityCd} candela, mesafe ${distanceM} metre, aydınlanma ${metrics.illuminanceLux} lüks`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Işık Konisi */}
          <polygon
            points={`${lampX},${lampY} ${surfX},${surfY - 56} ${surfX},${surfY + 56}`}
            fill="#FACC15"
            fillOpacity={glowOpacity * 0.35}
          />
          {[-44, -22, 0, 22, 44].map((dy) => (
            <line
              key={dy}
              x1={lampX}
              y1={lampY}
              x2={surfX}
              y2={surfY + dy}
              className="stroke-amber-400/75 dark:stroke-amber-300/65"
              strokeWidth="1.4"
              strokeDasharray="5 3"
            />
          ))}

          {/* Noktasal Işık Kaynağı */}
          <circle
            cx={lampX}
            cy={lampY}
            r="22"
            fill="#FDE047"
            fillOpacity="0.35"
          />
          <circle
            cx={lampX}
            cy={lampY}
            r="13"
            className="fill-amber-400 stroke-amber-600"
            strokeWidth="2"
          />
          <text x={lampX} y={lampY - 30} textAnchor="middle" className="fill-amber-700 font-mono text-[9.5px] font-semibold dark:fill-amber-300">
            I = {intensityCd} cd
          </text>

          {/* Mesafe Ölçüsü (d) */}
          <line x1={lampX} y1="214" x2={surfX} y2="214" className="stroke-indigo-500" strokeWidth="1.5" />
          <text
            x={(lampX + surfX) / 2}
            y="206"
            textAnchor="middle"
            className="fill-indigo-700 font-mono text-[9.5px] font-semibold dark:fill-indigo-300"
          >
            d = {distanceM.toFixed(1)} m
          </text>

          {/* Döndürülebilir Sensör Yüzeyi (Normal açısı θ) */}
          <g transform={`translate(${surfX}, ${surfY}) rotate(${angleDeg})`}>
            <rect
              x="-5"
              y="-56"
              width="10"
              height="112"
              rx="4"
              className="fill-indigo-600 stroke-indigo-900 dark:fill-indigo-400 dark:stroke-indigo-200"
              strokeWidth="1.5"
            />
            {/* Yüzey Normali */}
            <line
              x1="-5"
              y1="0"
              x2="-42"
              y2="0"
              className="stroke-rose-500 dark:stroke-rose-400"
              strokeWidth="1.75"
              strokeDasharray="3 2"
            />
          </g>
          <text
            x={surfX}
            y="48"
            textAnchor="middle"
            className="fill-slate-700 font-mono text-[9px] font-semibold dark:fill-slate-300"
          >
            θ = {angleDeg}° (cosθ = {metrics.cosTheta})
          </text>

          <text x="240" y="246" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
            E = (I · cosθ) / d² = {metrics.illuminanceLux} lüks · Toplam Akı Φ = {metrics.luminousFluxLm} lm
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Ters Kare Yasası: </span>
          Kaynağın toplam ışık akısı (<span className="font-mono">Φ = 4πI</span>) mesafeden
          bağımsızdır; ancak yüzeydeki aydınlanma şiddeti mesafenin karesiyle ters orantılıdır (
          <span className="font-mono font-semibold">d → 2d ⇒ E → E/4</span>).
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="lux-i-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Işık Şiddeti (I)
              </label>
              <span className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                {intensityCd} cd
              </span>
            </div>
            <input
              id="lux-i-slider"
              type="range"
              min={100}
              max={1000}
              step={50}
              value={intensityCd}
              onChange={(e) => setIntensityCd(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="lux-d-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Kaynak – Yüzey Mesafesi (d)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {distanceM.toFixed(1)} m
              </span>
            </div>
            <input
              id="lux-d-slider"
              type="range"
              min={1}
              max={5}
              step={0.5}
              value={distanceM}
              onChange={(e) => setDistanceM(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="lux-angle-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Yüzey Eğim / Gelme Açısı (θ)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {angleDeg}°
              </span>
            </div>
            <input
              id="lux-angle-slider"
              type="range"
              min={0}
              max={75}
              step={5}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
            />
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

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Aydınlanma Şiddeti (E)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                {metrics.illuminanceLux} lüks
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Toplam Işık Akısı (Φ)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.luminousFluxLm} lm
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="lux-mission-box"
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
                : `${Number(observedFar) + Number(observedTilt)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Mesafeyi <span className="font-mono font-semibold">≥ 4 m</span> yaparak aydınlanmanın
            dörtte birine düşüşünü gözlemleyin ve açıyı{' '}
            <span className="font-mono font-semibold">≥ 45°</span> yaparak eğim etkisini test edin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU3K1AydinlanmaComponent;
