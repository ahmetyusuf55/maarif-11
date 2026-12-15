import {
  CheckCircle2,
  FlipHorizontal2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeExpLogMirror,
  isMirrorMissionComplete,
} from './mat-t4-t5-math';

export function MatT4K2UstelLogAynaComponent() {
  const [baseA, setBaseA] = useState<number>(2);
  const [probeX, setProbeX] = useState<number>(1.5);

  const [observedInc, setObservedInc] = useState<boolean>(true);
  const [observedDec, setObservedDec] = useState<boolean>(false);

  const pair = useMemo(() => computeExpLogMirror(baseA, probeX), [baseA, probeX]);

  useEffect(() => {
    if (baseA > 1) setObservedInc(true);
    if (baseA < 1) setObservedDec(true);
  }, [baseA]);

  const missionDone = isMirrorMissionComplete(observedInc, observedDec);

  const handleReset = () => {
    setBaseA(2);
    setProbeX(1.5);
    setObservedInc(true);
    setObservedDec(false);
  };

  // Square 1:1 coordinate frame centered at (240, 134): scale 24 px/unit, range [-4..5]
  const ox = 216;
  const oy = 148;
  const sc = 24;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  const expCurve = useMemo(() => {
    const pts: string[] = [];
    for (let x = -3.5; x <= 4.5; x += 0.15) {
      const y = Math.pow(baseA, x);
      if (y >= -3.5 && y <= 4.8) {
        pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  }, [baseA]);

  const logCurve = useMemo(() => {
    const pts: string[] = [];
    for (let x = 0.08; x <= 6.5; x += 0.12) {
      const y = Math.log(x) / Math.log(baseA);
      if (y >= -3.5 && y <= 4.8) {
        pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  }, [baseA]);

  return (
    <div
      data-testid="sim-mat-ustel-log-ayna"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <FlipHorizontal2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Üstel – Logaritma y = x Simetri Aynası</span>
          </div>
          <span
            data-testid="mirror-base-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300"
          >
            a = {baseA} · {pair.isDecreasing ? 'Azalan Ters Çift' : 'Artan Ters Çift'}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`y = ${baseA} üzeri x ile logaritma taban ${baseA} fonksiyonlarının y = x doğrusuna göre simetrisi`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Eksenler */}
          <line x1="72" y1={oy} x2="416" y2={oy} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <line x1={ox} y1="24" x2={ox} y2="238" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />

          {/* y = x Simetri Aynası */}
          <line
            x1={toX(-3.2)}
            y1={toY(-3.2)}
            x2={toX(4.8)}
            y2={toY(4.8)}
            className="stroke-amber-500 dark:stroke-amber-400"
            strokeWidth="1.75"
            strokeDasharray="6 4"
          />
          <text x={toX(4.8) + 8} y={toY(4.65)} className="fill-amber-600 font-mono text-[9px] font-bold dark:fill-amber-300">
            y = x Aynası
          </text>

          {/* y = a^x Eğrisi */}
          <polyline fill="none" points={expCurve} className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.75" strokeLinecap="round" />
          {/* y = log_a(x) Eğrisi */}
          <polyline fill="none" points={logCurve} className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.75" strokeLinecap="round" />

          {/* Simetrik Nokta Çifti ve Ayna Çizgisi */}
          {pair.expPoint.y <= 4.8 && pair.logPoint.x <= 6.5 && (
            <>
              <line
                x1={toX(pair.expPoint.x)}
                y1={toY(pair.expPoint.y)}
                x2={toX(pair.logPoint.x)}
                y2={toY(pair.logPoint.y)}
                className="stroke-rose-500/75"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              <circle cx={toX(pair.expPoint.x)} cy={toY(pair.expPoint.y)} r="5" className="fill-indigo-600 stroke-white dark:fill-indigo-400 dark:stroke-slate-900" strokeWidth="1.75" />
              <circle cx={toX(pair.logPoint.x)} cy={toY(pair.logPoint.y)} r="5" className="fill-emerald-600 stroke-white dark:fill-emerald-400 dark:stroke-slate-900" strokeWidth="1.75" />
            </>
          )}

          {/* Legend */}
          <text x="24" y="42" className="fill-indigo-700 font-mono text-[9.5px] font-bold dark:fill-indigo-300">
            ■ y = {baseA}ˣ
          </text>
          <text x="24" y="58" className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300">
            ■ y = log_{baseA}(x)
          </text>

          <text x="240" y="252" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-300">
            P({pair.expPoint.x}, {pair.expPoint.y}) ⇄ y = x Simetriği ⇄ P&apos;({pair.logPoint.x}, {pair.logPoint.y})
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Ters Fonksiyon Simetrisi: </span>
          <span className="font-mono font-semibold">f(x) = aˣ</span> ile{' '}
          <span className="font-mono font-semibold">f⁻¹(x) = log_a(x)</span> birbirinin tersi olduğu için
          grafikleri daima <strong className="font-semibold">y = x</strong> doğrusuna göre simetriktir.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Taban (a) Seçin
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { a: 2, label: 'a = 2' },
                { a: 3, label: 'a = 3' },
                { a: 0.5, label: 'a = 0.5' },
              ].map((b) => (
                <button
                  key={b.a}
                  type="button"
                  data-testid={`mirror-base-${String(b.a).replace('.', '')}`}
                  onClick={() => setBaseA(b.a)}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-mono font-semibold transition-colors ${
                    baseA === b.a
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="mirror-x-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Test Noktası (x)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                x = {probeX.toFixed(1)}
              </span>
            </div>
            <input
              id="mirror-x-slider"
              type="range"
              min={-1}
              max={2}
              step={0.5}
              value={probeX}
              onChange={(e) => setProbeX(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Üstel Nokta P</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                ({pair.expPoint.x}, {pair.expPoint.y})
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Logaritma Simetriği P&apos;</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                ({pair.logPoint.x}, {pair.logPoint.y})
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="mirror-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Number(observedInc) + Number(observedDec)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Artan taban (<strong className="font-semibold">a = 2</strong>) simetrisini inceledikten
            sonra <strong className="font-semibold">a = 0.5</strong> seçerek azalan üstel-logaritma
            çiftinin y = x üzerinde kesiştiğini keşfedin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT4K2UstelLogAynaComponent;
