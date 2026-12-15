import {
  CheckCircle2,
  Orbit,
  RotateCcw,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeCircularMotion,
  isCircularMissionComplete,
} from './fizik-u1-u2-math';

export function FizU1K6CemberselComponent() {
  const [radiusM, setRadiusM] = useState<number>(2.5);
  const [omega, setOmega] = useState<number>(2.5);
  const [massKg, setMassKg] = useState<number>(4);
  const [stringCut, setStringCut] = useState<boolean>(false);

  const [observedHighOmega, setObservedHighOmega] = useState<boolean>(false);
  const [observedCut, setObservedCut] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeCircularMotion(radiusM, omega, massKg, 0.6, 10),
    [radiusM, omega, massKg],
  );

  useEffect(() => {
    if (omega >= 4) setObservedHighOmega(true);
    if (stringCut) setObservedCut(true);
  }, [omega, stringCut]);

  const missionDone = isCircularMissionComplete(observedHighOmega, observedCut);

  const handleReset = () => {
    setRadiusM(2.5);
    setOmega(2.5);
    setMassKg(4);
    setStringCut(false);
    setObservedHighOmega(false);
    setObservedCut(false);
  };

  // Orbit geometry centered at (220, 134)
  const cx = 220;
  const cy = 134;
  const pxR = 46 + (radiusM - 1) * 14;
  // Object placed at top-right (-35 deg from east) for crisp vector display
  const theta = -Math.PI / 4;
  const bx = cx + pxR * Math.cos(theta);
  const by = cy + pxR * Math.sin(theta);

  // Visual CCW tangent unit vector (SVG y grows downward) and inward radial unit vector
  const visTx = Math.sin(theta);
  const visTy = -Math.cos(theta);
  const radX = -Math.cos(theta);
  const radY = -Math.sin(theta);

  const vLen = Math.min(72, 22 + metrics.linearSpeedMs * 3.2);
  const fLen = Math.min(pxR - 14, 18 + metrics.centripetalAccelMs2 * 1.1);

  return (
    <div
      data-testid="sim-fiz-cembersel"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Çembersel Yörünge, Teğet Hız ve Merkezcil Kuvvet */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Orbit className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Düzgün Çembersel Hareket ve Merkezcil Kuvvet</span>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            T = {metrics.periodS} s · f = {metrics.frequencyHz} Hz
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Düzgün çembersel hareket diyagramı, yarıçap ${radiusM} metre, açısal hız ${omega} rad/s, ip ${stringCut ? 'kesik' : 'bağlı'}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Yörünge Çemberi */}
          <circle
            cx={cx}
            cy={cy}
            r={pxR}
            fill="none"
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="2"
            strokeDasharray="6 4"
          />

          {/* Merkez O */}
          <circle cx={cx} cy={cy} r="4.5" className="fill-slate-700 dark:fill-slate-300" />
          <text x={cx - 12} y={cy + 16} className="fill-slate-500 font-mono text-[9px] font-semibold">
            O
          </text>

          {/* İp (kesilmediyse) */}
          {!stringCut ? (
            <g>
              <line
                x1={cx}
                y1={cy}
                x2={bx}
                y2={by}
                className="stroke-slate-400 dark:stroke-slate-500"
                strokeWidth="1.75"
              />
              {/* Merkezcil Kuvvet / İvme Vektörü */}
              <line
                x1={bx}
                y1={by}
                x2={bx + radX * fLen}
                y2={by + radY * fLen}
                className="stroke-rose-600 dark:stroke-rose-400"
                strokeWidth="3"
              />
              <text
                x={bx + radX * fLen - 8}
                y={by + radY * fLen + 12}
                textAnchor="end"
                className="fill-rose-700 font-mono text-[9.5px] font-semibold dark:fill-rose-300"
              >
                F_m = {metrics.centripetalForceN} N
              </text>
            </g>
          ) : (
            /* İp kesildiğinde teğet doğrultuda doğrusal fırlama izi */
            <g>
              <line
                x1={bx}
                y1={by}
                x2={bx + visTx * 110}
                y2={by + visTy * 110}
                className="stroke-emerald-500 dark:stroke-emerald-400"
                strokeWidth="2.25"
                strokeDasharray="5 3"
              />
              <circle
                cx={bx + visTx * 86}
                cy={by + visTy * 86}
                r="7.5"
                className="fill-emerald-600 stroke-white dark:fill-emerald-400 dark:stroke-slate-900"
                strokeWidth="2"
              />
              <text
                x={bx + visTx * 86 - 12}
                y={by + visTy * 86 + 18}
                textAnchor="end"
                className="fill-emerald-700 text-[9px] font-semibold dark:fill-emerald-300"
              >
                Teğet Doğrultuda Sabit Hızlı Hareket!
              </text>
            </g>
          )}

          {/* Çizgisel Hız Vektörü (Daima Teğet) */}
          <line
            x1={bx}
            y1={by}
            x2={bx + visTx * vLen}
            y2={by + visTy * vLen}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="2.75"
          />
          <text
            x={bx + visTx * vLen + 8}
            y={by + visTy * vLen - 4}
            className="fill-emerald-700 font-mono text-[9.5px] font-semibold dark:fill-emerald-300"
          >
            v = {metrics.linearSpeedMs} m/s
          </text>

          {/* Dönen Cisim (İp bağlıyken) */}
          {!stringCut && (
            <circle
              cx={bx}
              cy={by}
              r="8.5"
              className="fill-indigo-600 stroke-white dark:fill-indigo-400 dark:stroke-slate-900"
              strokeWidth="2"
            />
          )}

          {/* Sağ Bilgi Kutusu: Viraj Güvenliği (μ=0.6) */}
          <rect
            x="336"
            y="18"
            width="130"
            height="72"
            rx="10"
            className={
              metrics.isSafeTurn
                ? 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/50 dark:stroke-emerald-600'
                : 'fill-rose-50 stroke-rose-400 dark:fill-rose-950/50 dark:stroke-rose-600'
            }
            strokeWidth="1.5"
          />
          <text x="401" y="38" textAnchor="middle" className="fill-slate-800 text-[9px] font-bold dark:fill-slate-200">
            Yatay Viraj (μ = 0.6)
          </text>
          <text x="401" y="56" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] dark:fill-slate-300">
            v_max = {metrics.maxSafeSpeedMs} m/s
          </text>
          <text
            x="401"
            y="74"
            textAnchor="middle"
            className={`text-[9px] font-bold ${
              metrics.isSafeTurn
                ? 'fill-emerald-700 dark:fill-emerald-300'
                : 'fill-rose-700 dark:fill-rose-300'
            }`}
          >
            {metrics.isSafeTurn ? 'Güvenli Dönüş' : 'Savrulma Riski!'}
          </text>

          {/* Dipnot */}
          <text x="240" y="250" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">
            v = ω·r · a_m = ω²·r · F_m = m·a_m (v ⊥ F_m)
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Eylemsizlik Kanıtı:{' '}
          </span>
          İp kesildiğinde cismi dışarı fırlatan bir "merkezkaç kuvvet" yoktur; merkezcil kuvvet
          ortadan kalktığı için cisim o anki <strong className="font-semibold">teğet hız</strong>{' '}
          doğrultusunda düz bir çizgi boyunca gider.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="circ-r-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Yörünge Yarıçapı (r)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {radiusM.toFixed(1)} m
              </span>
            </div>
            <input
              id="circ-r-slider"
              type="range"
              min={1}
              max={5}
              step={0.5}
              value={radiusM}
              onChange={(e) => setRadiusM(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="circ-omega-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Açısal Hız (ω)
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {omega.toFixed(1)} rad/s
              </span>
            </div>
            <input
              id="circ-omega-slider"
              type="range"
              min={1}
              max={6}
              step={0.5}
              value={omega}
              onChange={(e) => setOmega(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="circ-mass-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Cismin Kütlesi (m)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {massKg} kg
              </span>
            </div>
            <input
              id="circ-mass-slider"
              type="range"
              min={1}
              max={10}
              step={1}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="cut-string-btn"
              onClick={() => setStringCut((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                stringCut
                  ? 'border-rose-700 bg-rose-700 text-white'
                  : 'border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
              }`}
            >
              <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{stringCut ? 'İpi Yeniden Bağla' : 'İpi Kes / Serbest Bırak'}</span>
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
                Merkezcil İvme (a_m)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {metrics.centripetalAccelMs2} m/s²
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Merkezcil Kuvvet (F_m)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.centripetalForceN} N
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="circular-mission-box"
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
                : `${Number(observedHighOmega) + Number(observedCut)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Açısal hızı <span className="font-mono font-semibold">≥ 4 rad/s</span> yaparak
            merkezcil ivmedeki artışı inceleyin ve{' '}
            <strong className="font-semibold">İpi Kes</strong> butonuyla cismin teğet doğrultuda
            gidişini gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU1K6CemberselComponent;
