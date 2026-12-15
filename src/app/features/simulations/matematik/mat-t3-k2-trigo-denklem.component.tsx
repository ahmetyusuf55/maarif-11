import {
  CheckCircle2,
  Crosshair,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  isTrigEqMissionComplete,
  solveTrigEquationOn360,
  type TrigEqFunc,
} from './mat-t2-t3-math';

export function MatT3K2TrigoDenklemComponent() {
  const [func, setFunc] = useState<TrigEqFunc>('sin');
  const [targetK, setTargetK] = useState<number>(0.5);

  const [observedTwoRoots, setObservedTwoRoots] = useState<boolean>(true);
  const [observedEmpty, setObservedEmpty] = useState<boolean>(false);

  const sol = useMemo(() => solveTrigEquationOn360(func, targetK), [func, targetK]);

  useEffect(() => {
    if (sol.rootsDeg.length >= 2) setObservedTwoRoots(true);
    if (!sol.hasSolution) setObservedEmpty(true);
  }, [sol]);

  const missionDone = isTrigEqMissionComplete(observedTwoRoots, observedEmpty);

  const handleReset = () => {
    setFunc('sin');
    setTargetK(0.5);
    setObservedTwoRoots(true);
    setObservedEmpty(false);
  };

  // Map deg 0..360 -> x: 52..442, y -1.3..1.3 -> 212..38
  const toX = (deg: number) => 52 + (deg / 360) * 390;
  const toY = (val: number) => 125 - (val / 1.3) * 84;

  const wavePts = useMemo(() => {
    const pts: string[] = [];
    for (let deg = 0; deg <= 360; deg += 5) {
      const val = func === 'sin' ? Math.sin((deg * Math.PI) / 180) : Math.cos((deg * Math.PI) / 180);
      pts.push(`${toX(deg).toFixed(1)},${toY(val).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [func]);

  return (
    <div
      data-testid="sim-mat-trigo-denklem"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Crosshair className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Trigonometrik Denklem Kök Bulucu [0°, 360°]</span>
          </div>
          <span
            data-testid="trig-eq-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold ${
              sol.hasSolution
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            {func}(x) = {targetK.toFixed(2)} → {sol.hasSolution ? `${sol.rootsDeg.length} Kök` : 'ÇK = ∅'}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`${func}(x) = ${targetK} denkleminin [0, 360] aralığındaki kök grafiği`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Eksenler */}
          <line x1="52" y1="32" x2="52" y2="218" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="52" y1={toY(0)} x2="452" y2={toY(0)} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.25" />
          <line x1="52" y1={toY(1)} x2="452" y2={toY(1)} className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />
          <line x1="52" y1={toY(-1)} x2="452" y2={toY(-1)} className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />

          <text x="44" y={toY(1) + 3} textAnchor="end" className="fill-slate-500 font-mono text-[8.5px]">+1</text>
          <text x="44" y={toY(0) + 3} textAnchor="end" className="fill-slate-500 font-mono text-[8.5px]">0</text>
          <text x="44" y={toY(-1) + 3} textAnchor="end" className="fill-slate-500 font-mono text-[8.5px]">−1</text>

          {[0, 90, 180, 270, 360].map((d) => (
            <text key={d} x={toX(d)} y="232" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
              {d}°
            </text>
          ))}

          {/* Trigonometrik Eğri */}
          <polyline
            fill="none"
            points={wavePts}
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="2.75"
            strokeLinecap="round"
          />

          {/* Hedef Doğru y = k */}
          <line
            x1="52"
            y1={toY(targetK)}
            x2="452"
            y2={toY(targetK)}
            className={sol.hasSolution ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-rose-600 dark:stroke-rose-400'}
            strokeWidth="2"
            strokeDasharray="6 3"
          />
          <text
            x="448"
            y={toY(targetK) - 6}
            textAnchor="end"
            className={`font-mono text-[9px] font-bold ${
              sol.hasSolution ? 'fill-emerald-700 dark:fill-emerald-300' : 'fill-rose-700 dark:fill-rose-300'
            }`}
          >
            y = {targetK.toFixed(2)}
          </text>

          {/* Kesişim Kökleri */}
          {sol.rootsDeg.map((root, idx) => {
            const rx = toX(root);
            const ry = toY(targetK);
            return (
              <g key={idx}>
                <line x1={rx} y1={ry} x2={rx} y2={toY(0)} className="stroke-rose-400/60" strokeDasharray="3 2" />
                <circle cx={rx} cy={ry} r="5.5" className="fill-rose-600 stroke-white dark:fill-rose-400 dark:stroke-slate-900" strokeWidth="2" />
                <text x={rx} y={ry - 10} textAnchor="middle" className="fill-rose-700 font-mono text-[9px] font-bold dark:fill-rose-300">
                  {root}°
                </text>
              </g>
            );
          })}

          <text x="246" y="252" textAnchor="middle" className="fill-slate-700 font-mono text-[9px] font-semibold dark:fill-slate-300">
            {sol.generalFormula}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Görüntü Kümesi Kuralı: </span>
          <span className="font-mono font-semibold">−1 ≤ sin(x), cos(x) ≤ 1</span> olduğu için{' '}
          <span className="font-mono font-semibold">|k| &gt; 1</span> durumunda yatay doğru eğriyi kesmez
          ve reel kök oluşmaz.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              data-testid="trig-fn-sin"
              onClick={() => setFunc('sin')}
              className={`rounded-lg border px-3 py-2 text-xs font-mono font-semibold transition-colors ${
                func === 'sin'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              sin(x) = k
            </button>
            <button
              type="button"
              data-testid="trig-fn-cos"
              onClick={() => setFunc('cos')}
              className={`rounded-lg border px-3 py-2 text-xs font-mono font-semibold transition-colors ${
                func === 'cos'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              cos(x) = k
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="trig-k-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Hedef Değer (k)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                k = {targetK.toFixed(2)}
              </span>
            </div>
            <input
              id="trig-k-slider"
              type="range"
              min={-1.2}
              max={1.2}
              step={0.1}
              value={targetK}
              onChange={(e) => setTargetK(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              data-testid="trig-k-half"
              onClick={() => setTargetK(0.5)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-mono text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              k = 0.50
            </button>
            <button
              type="button"
              data-testid="trig-k-impossible"
              onClick={() => setTargetK(1.2)}
              className="rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-mono font-semibold text-rose-800 hover:bg-rose-100 whitespace-nowrap shrink-0 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
            >
              k = 1.20 (Çözüm Yok)
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="ml-auto inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">[0°, 360°) Kökleri</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                {sol.hasSolution ? sol.rootsDeg.map((r) => `${r}°`).join(', ') : '∅'}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Çözüm Durumu</dt>
              <dd className="mt-0.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                {sol.hasSolution ? 'Kesişim Var' : 'Kesişim Yok'}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="trig-eq-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Number(observedTwoRoots) + Number(observedEmpty)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce iki köklü bir çözümü inceleyin; ardından <span className="font-mono font-semibold">|k| &gt; 1</span>{' '}
            (ör. <strong className="font-semibold">k = 1.20</strong>) seçerek çözüm kümesinin boş küme
            olduğunu doğrulayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT3K2TrigoDenklemComponent;
