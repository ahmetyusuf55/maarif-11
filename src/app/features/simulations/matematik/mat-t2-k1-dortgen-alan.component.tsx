import {
  CheckCircle2,
  Diamond,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeQuadDiagonalArea,
  isQuadAreaMissionComplete,
} from './mat-t2-t3-math';

export function MatT2K1DortgenAlanComponent() {
  const [eLen, setELen] = useState<number>(10);
  const [fLen, setFLen] = useState<number>(8);
  const [angleDeg, setAngleDeg] = useState<number>(45);

  const [observedAcute, setObservedAcute] = useState<boolean>(true);
  const [observedMax90, setObservedMax90] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeQuadDiagonalArea(eLen, fLen, angleDeg),
    [eLen, fLen, angleDeg],
  );

  useEffect(() => {
    if (angleDeg <= 60) setObservedAcute(true);
    if (angleDeg === 90) setObservedMax90(true);
  }, [angleDeg]);

  const missionDone = isQuadAreaMissionComplete(observedAcute, observedMax90);

  const handleReset = () => {
    setELen(10);
    setFLen(8);
    setAngleDeg(45);
    setObservedAcute(true);
    setObservedMax90(false);
  };

  // Diagonal e horizontal along y=126 centered at x=240; diagonal f rotated by angleDeg
  const cx = 240;
  const cy = 126;
  const scale = 12;
  const halfE = (eLen * scale) / 2;
  const halfF = (fLen * scale) / 2;
  const rad = (angleDeg * Math.PI) / 180;

  const pA = { x: cx - halfE, y: cy };
  const pC = { x: cx + halfE, y: cy };
  // Asymmetric split along f so it looks like a general convex quadrilateral
  const pB = { x: cx + halfF * 0.85 * Math.cos(rad), y: cy - halfF * 0.85 * Math.sin(rad) };
  const pD = { x: cx - halfF * 1.15 * Math.cos(rad), y: cy + halfF * 1.15 * Math.sin(rad) };

  return (
    <div
      data-testid="sim-mat-dortgen-ispat"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Diamond className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Dinamik Dörtgen Alanı & Köşegen İspatı</span>
          </div>
          <span
            data-testid="quad-area-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold tabular-nums ${
              metrics.isOrthogonal
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-indigo-700 dark:text-indigo-300'
            }`}
          >
            Alan = {metrics.area} br² {metrics.isOrthogonal ? '(Maksimum!)' : ''}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Köşegenleri ${eLen} ve ${fLen} birim, açısı ${angleDeg} derece olan dörtgen, alanı ${metrics.area} birim kare`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Dörtgen Dolgusu */}
          <polygon
            points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y} ${pD.x},${pD.y}`}
            fill={metrics.isOrthogonal ? '#10B981' : '#6366F1'}
            fillOpacity="0.16"
            className={metrics.isOrthogonal ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-indigo-600 dark:stroke-indigo-400'}
            strokeWidth="2.5"
          />

          {/* Köşegen e (A-C) */}
          <line x1={pA.x} y1={pA.y} x2={pC.x} y2={pC.y} className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.25" strokeDasharray="5 3" />
          {/* Köşegen f (B-D) */}
          <line x1={pB.x} y1={pB.y} x2={pD.x} y2={pD.y} className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.25" strokeDasharray="5 3" />

          {/* Diklik karesi veya açı etiketi */}
          {metrics.isOrthogonal ? (
            <rect x={cx} y={cy - 12} width="12" height="12" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
          ) : (
            <circle cx={cx} cy={cy} r="14" fill="none" className="stroke-amber-500" strokeWidth="1.5" strokeDasharray="3 3" />
          )}
          <text x={cx + 18} y={cy - 14} className="fill-amber-700 font-mono text-[9.5px] font-bold dark:fill-amber-300">
            α = {angleDeg}°
          </text>

          {/* Köşe Noktaları ve Etiketleri */}
          {[
            { pt: pA, label: 'A', dx: -12, dy: 4 },
            { pt: pB, label: 'B', dx: 0, dy: -10 },
            { pt: pC, label: 'C', dx: 12, dy: 4 },
            { pt: pD, label: 'D', dx: 0, dy: 14 },
          ].map((v) => (
            <g key={v.label}>
              <circle cx={v.pt.x} cy={v.pt.y} r="4" className="fill-slate-900 dark:fill-white" />
              <text x={v.pt.x + v.dx} y={v.pt.y + v.dy} textAnchor="middle" className="fill-slate-800 font-mono text-[10px] font-bold dark:fill-slate-200">
                {v.label}
              </text>
            </g>
          ))}

          <text x="240" y="246" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-300">
            Alan(ABCD) = ½ · e ({eLen}) · f ({fLen}) · sin({angleDeg}°) = {metrics.area} br²
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Geometrik İspat: </span>
          Köşegen uzunlukları sabitken alan yalnızca <span className="font-mono font-semibold">sin(α)</span> ile
          değişir. <strong className="font-semibold">α = 90°</strong> (dik köşegenler) olduğunda{' '}
          <span className="font-mono font-semibold">sin(90°) = 1</span> olduğu için alan maksimum değere ulaşır.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="quad-e-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Köşegen Uzunluğu (e = |AC|)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {eLen} br
              </span>
            </div>
            <input
              id="quad-e-slider"
              type="range"
              min={6}
              max={16}
              step={1}
              value={eLen}
              onChange={(e) => setELen(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="quad-f-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Köşegen Uzunluğu (f = |BD|)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {fLen} br
              </span>
            </div>
            <input
              id="quad-f-slider"
              type="range"
              min={6}
              max={14}
              step={1}
              value={fLen}
              onChange={(e) => setFLen(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="quad-angle-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Köşegenler Arası Açı (α)
              </label>
              <span className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                {angleDeg}° (sin α = {metrics.sinAlpha})
              </span>
            </div>
            <input
              id="quad-angle-slider"
              type="range"
              min={20}
              max={160}
              step={5}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-600 dark:accent-amber-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              data-testid="quad-btn-90"
              onClick={() => setAngleDeg(90)}
              className="rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap shrink-0 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              α = 90° (Dik Köşegen)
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Güncel Alan</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.area} br²
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Maksimum Alan (90°)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.maxPossibleArea} br²
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="quad-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Number(observedAcute) + Number(observedMax90)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce dar bir köşegen açısında alanı görün, ardından açıyı{' '}
            <span className="font-mono font-semibold">α = 90°</span> yaparak alanın maksimum değere
            ulaştığını doğrulayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT2K1DortgenAlanComponent;
