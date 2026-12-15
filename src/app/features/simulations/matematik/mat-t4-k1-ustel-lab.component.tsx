import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeExponentialMetrics,
  isExponentialMissionComplete,
} from './mat-t4-t5-math';

export function MatT4K1UstelLabComponent() {
  const [baseA, setBaseA] = useState<number>(2.0);
  const [initialC, setInitialC] = useState<number>(1.0);

  const [observedGrowth, setObservedGrowth] = useState<boolean>(true);
  const [observedDecay, setObservedDecay] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeExponentialMetrics(initialC, baseA),
    [initialC, baseA],
  );

  useEffect(() => {
    if (baseA > 1.1) setObservedGrowth(true);
    if (baseA < 0.9) setObservedDecay(true);
  }, [baseA]);

  const missionDone = isExponentialMissionComplete(observedGrowth, observedDecay);

  const handleReset = () => {
    setBaseA(2.0);
    setInitialC(1.0);
    setObservedGrowth(true);
    setObservedDecay(false);
  };

  // Map x: -3..3 -> 52..436, y: 0..10 -> 212..34
  const toX = (x: number) => 244 + (x / 3) * 192;
  const toY = (y: number) => 212 - Math.min(10.5, y) * 17.2;

  const curvePts = useMemo(() => {
    const pts: string[] = [];
    for (let x = -3; x <= 3; x += 0.15) {
      const y = initialC * Math.pow(baseA, x);
      if (y <= 10.5) {
        pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  }, [initialC, baseA]);

  return (
    <div
      data-testid="sim-mat-ustel-lab"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <TrendingUp className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Üstel Büyüme ve Azalma Labı (f(x) = c·aˣ)</span>
          </div>
          <span
            data-testid="exp-type-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold ${
              metrics.isGrowth
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            f(x) = {initialC} · ({baseA})ˣ
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Üstel fonksiyon grafiği f(x) = ${initialC} çarpı ${baseA} üzeri x`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Yatay Asimptot y = 0 */}
          <line x1="44" y1="212" x2="444" y2="212" className="stroke-sky-500" strokeWidth="1.75" strokeDasharray="5 3" />
          <line x1="244" y1="28" x2="244" y2="226" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />

          {[-3, -2, -1, 0, 1, 2, 3].map((x) => (
            <text key={x} x={toX(x)} y="230" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
              {x}
            </text>
          ))}
          <text x="444" y="206" textAnchor="end" className="fill-sky-700 font-mono text-[8.5px] font-semibold dark:fill-sky-300">
            Asimptot: y = 0 (hiç kesmez)
          </text>

          {/* Üstel Eğri */}
          <polyline
            fill="none"
            points={curvePts}
            className={metrics.isGrowth ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-rose-600 dark:stroke-rose-400'}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* y-kesen (0, c) noktası */}
          <circle cx={toX(0)} cy={toY(initialC)} r="5.5" className="fill-indigo-600 stroke-white dark:fill-indigo-400 dark:stroke-slate-900" strokeWidth="2" />
          <text x={toX(0) + 10} y={toY(initialC) - 6} className="fill-indigo-700 font-mono text-[9px] font-bold dark:fill-indigo-300">
            (0, {initialC})
          </text>

          <text x="240" y="250" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-300">
            {metrics.behaviorLabel}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Üstel Fonksiyon Kuralı: </span>
          <span className="font-mono font-semibold">a &gt; 1</span> iken fonksiyon artan (üstel büyüme),{' '}
          <span className="font-mono font-semibold">0 &lt; a &lt; 1</span> iken azalandır (radyoaktif
          bozunma/ilaç yarılanması). Grafik x-eksenini asla kesmez.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="exp-a-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Üstel Taban (a)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                a = {baseA.toFixed(1)}
              </span>
            </div>
            <input
              id="exp-a-slider"
              type="range"
              min={0.3}
              max={3.0}
              step={0.1}
              value={baseA}
              onChange={(e) => setBaseA(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="exp-c-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Başlangıç Değeri (c = f(0))
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                c = {initialC.toFixed(1)}
              </span>
            </div>
            <input
              id="exp-c-slider"
              type="range"
              min={0.5}
              max={3.0}
              step={0.5}
              value={initialC}
              onChange={(e) => setInitialC(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              data-testid="exp-btn-growth"
              onClick={() => setBaseA(2.0)}
              className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap shrink-0 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              Büyüme (a = 2)
            </button>
            <button
              type="button"
              data-testid="exp-btn-decay"
              onClick={() => setBaseA(0.5)}
              className="rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 whitespace-nowrap shrink-0 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
            >
              Yarılanma (a = 0.5)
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">f(2) Değeri</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.yAt2}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                {metrics.isGrowth ? 'Katlanma Süresi' : 'Yarılanma Süresi'}
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.characteristicTime ? `${metrics.characteristicTime} br` : '—'}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="exp-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Number(observedGrowth) + Number(observedDecay)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce <strong className="font-semibold">a &gt; 1</strong> (büyüme) grafiğini inceleyin;
            ardından tabanı <strong className="font-semibold">0 &lt; a &lt; 1</strong> (ör. a = 0.5)
            yaparak üstel azalma davranışını gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT4K1UstelLabComponent;
