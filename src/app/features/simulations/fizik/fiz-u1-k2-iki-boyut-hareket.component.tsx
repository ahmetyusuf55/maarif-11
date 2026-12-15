import {
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeProjectileMotion,
  isProjectileMissionComplete,
} from './fizik-u1-u2-math';

export function FizU1K2IkiBoyutHareketComponent() {
  const [v0, setV0] = useState<number>(25);
  const [angleDeg, setAngleDeg] = useState<number>(30);
  const [h0, setH0] = useState<number>(0);
  const [timeRatio, setTimeRatio] = useState<number>(0.5);
  const [showVectors, setShowVectors] = useState<boolean>(true);

  const [observed45, setObserved45] = useState<boolean>(false);
  const [observedPeakVectors, setObservedPeakVectors] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeProjectileMotion(v0, angleDeg, h0, timeRatio, 10),
    [v0, angleDeg, h0, timeRatio],
  );

  useEffect(() => {
    if (angleDeg === 45) setObserved45(true);
    if (showVectors && Math.abs(metrics.currentVy) <= 1.2 && angleDeg > 0) {
      setObservedPeakVectors(true);
    }
  }, [angleDeg, showVectors, metrics.currentVy]);

  const missionDone = isProjectileMissionComplete(observed45, observedPeakVectors);

  const handleReset = () => {
    setV0(25);
    setAngleDeg(30);
    setH0(0);
    setTimeRatio(0.5);
    setShowVectors(true);
    setObserved45(false);
    setObservedPeakVectors(false);
  };

  // Scale trajectory cleanly into SVG (x: 48..444, y: 222..36)
  const xSpan = Math.max(80, metrics.rangeM * 1.15);
  const ySpan = Math.max(45, metrics.maxHeightM * 1.3);
  const mapX = (x: number) => 48 + (x / xSpan) * 392;
  const mapY = (y: number) => 222 - (y / ySpan) * 182;

  const pathPoints = metrics.trajectory
    .map((pt) => `${mapX(pt.x).toFixed(1)},${mapY(pt.y).toFixed(1)}`)
    .join(' ');

  const curX = mapX(metrics.currentX);
  const curY = mapY(metrics.currentY);
  const vxArrowLen = Math.min(68, Math.max(12, metrics.vxMs * 1.9));
  const vyArrowLen = Math.max(-54, Math.min(54, -metrics.currentVy * 1.9));

  return (
    <div
      data-testid="sim-fiz-iki-boyut-hareket"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Parabolik Yörünge ve Hız Bileşen Vektörleri */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Compass className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>İki Boyutta Hareket — Yatay ve Düşey Bileşenler</span>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            g = 10 m/s² · T = {metrics.flightTimeS} s
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`İki boyutta atış yörüngesi, ilk hız ${v0} m/s, açı ${angleDeg} derece, menzil ${metrics.rangeM} metre`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Izgara çizgileri */}
          {[0, 0.25, 0.5, 0.75, 1].map((r) => {
            const y = 222 - r * 182;
            const yVal = Math.round(r * ySpan);
            return (
              <g key={r}>
                <line x1="48" y1={y} x2="448" y2={y} className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="1" />
                <text x="42" y={y + 3} textAnchor="end" className="fill-slate-400 font-mono text-[8.5px]">
                  {yVal}m
                </text>
              </g>
            );
          })}

          {/* Zemin */}
          <line x1="44" y1="222" x2="452" y2="222" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2" />

          {/* Başlangıç Platformu (h0 > 0) */}
          {h0 > 0 && (
            <rect
              x="34"
              y={mapY(h0)}
              width="14"
              height={222 - mapY(h0)}
              className="fill-slate-300 dark:fill-slate-700"
            />
          )}

          {/* Yörünge Eğrisi */}
          <polyline
            fill="none"
            points={pathPoints}
            className="stroke-indigo-500/85 dark:stroke-indigo-400/85"
            strokeWidth="2.5"
            strokeDasharray="5 3"
          />

          {/* Eşit zamanlı stroboskop izleri */}
          {metrics.trajectory
            .filter((_, idx) => idx % 4 === 0)
            .map((pt, i) => (
              <circle
                key={i}
                cx={mapX(pt.x)}
                cy={mapY(pt.y)}
                r="2.5"
                className="fill-indigo-400/75 dark:fill-indigo-300/75"
              />
            ))}

          {/* Anlık Hız Vektörleri */}
          {showVectors && (
            <g>
              {/* Yatay Vx oku (daima sabit) */}
              <line
                x1={curX}
                y1={curY}
                x2={curX + vxArrowLen}
                y2={curY}
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="2.5"
              />
              <text
                x={curX + vxArrowLen + 4}
                y={curY + 3}
                className="fill-emerald-700 font-mono text-[9px] font-semibold dark:fill-emerald-300"
              >
                Vx={metrics.vxMs}
              </text>

              {/* Düşey Vy oku (değişken) */}
              {Math.abs(vyArrowLen) >= 3 && (
                <line
                  x1={curX}
                  y1={curY}
                  x2={curX}
                  y2={curY + vyArrowLen}
                  className="stroke-rose-600 dark:stroke-rose-400"
                  strokeWidth="2.5"
                />
              )}
              <text
                x={curX - 6}
                y={vyArrowLen <= 0 ? curY + vyArrowLen - 6 : curY + vyArrowLen + 11}
                textAnchor="end"
                className="fill-rose-700 font-mono text-[9px] font-semibold dark:fill-rose-300"
              >
                Vy={metrics.currentVy}
              </text>
            </g>
          )}

          {/* Anlık Cisim */}
          <circle
            cx={curX}
            cy={curY}
            r="6"
            className="fill-indigo-600 stroke-white dark:fill-indigo-400 dark:stroke-slate-900"
            strokeWidth="2"
          />

          {/* Menzil & Maksimum Yükseklik Etiketleri */}
          <text x="52" y="246" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
            H_max: {metrics.maxHeightM} m
          </text>
          <text x="444" y="246" textAnchor="end" className="fill-indigo-700 font-mono text-[9.5px] font-semibold dark:fill-indigo-300">
            Menzil (R): {metrics.rangeM} m
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Bağımsızlık İlkesi: </span>
          Yatay hız (<span className="font-mono font-semibold">Vx = {metrics.vxMs} m/s</span>) uçuş
          boyunca sabit kalır; düşey hız (<span className="font-mono font-semibold">Vy</span>) her
          saniye <span className="font-mono font-semibold">10 m/s</span> değişir ve tepe noktasında
          sıfırlanır.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-3.5">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="proj-v0-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                İlk Hız (v₀)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {v0} m/s
              </span>
            </div>
            <input
              id="proj-v0-slider"
              type="range"
              min={10}
              max={40}
              step={1}
              value={v0}
              onChange={(e) => setV0(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="proj-angle-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Atış Açısı (θ)
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {angleDeg}°
              </span>
            </div>
            <input
              id="proj-angle-slider"
              type="range"
              min={0}
              max={85}
              step={5}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="proj-h0-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Başlangıç Yüksekliği (h₀)
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                {h0} m
              </span>
            </div>
            <input
              id="proj-h0-slider"
              type="range"
              min={0}
              max={40}
              step={5}
              value={h0}
              onChange={(e) => setH0(Number(e.target.value))}
              className="mt-1.5 w-full accent-slate-600 dark:accent-slate-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="proj-t-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Yörünge Konumu (t / T)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {(timeRatio * metrics.flightTimeS).toFixed(2)} s
              </span>
            </div>
            <input
              id="proj-t-slider"
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={timeRatio}
              onChange={(e) => setTimeRatio(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="preset-45-btn"
              onClick={() => {
                setAngleDeg(45);
                setH0(0);
                setTimeRatio(0.5);
              }}
              className="rounded-lg border border-indigo-300 bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-800 hover:bg-indigo-100 whitespace-nowrap shrink-0 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
            >
              45° Maks. Menzil & Tepe
            </button>
            <button
              type="button"
              data-testid="toggle-vectors-btn"
              onClick={() => setShowVectors((v) => !v)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Vektörler: {showVectors ? 'Açık' : 'Kapalı'}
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

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Anlık Hız (Vx / Vy)
              </dt>
              <dd
                data-testid="proj-vel-val"
                className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-slate-900 sm:text-sm dark:text-slate-100"
              >
                {metrics.vxMs} / {metrics.currentVy} m/s
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Menzil / H_max
              </dt>
              <dd className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-indigo-700 sm:text-sm dark:text-indigo-300">
                {metrics.rangeM} m / {metrics.maxHeightM} m
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="proj-mission-box"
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
                : `${Number(observed45) + Number(observedPeakVectors)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Atış açısını <span className="font-mono font-semibold">45°</span> yaparak maksimum
            menzili gözlemleyin ve vektörler açıkken tepe noktasında{' '}
            <span className="font-mono font-semibold">Vy = 0</span> olduğunu doğrulayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU1K2IkiBoyutHareketComponent;
