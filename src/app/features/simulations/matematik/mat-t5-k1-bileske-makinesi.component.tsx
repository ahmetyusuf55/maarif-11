import {
  CheckCircle2,
  Cpu,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeCompositionMetrics,
  isCompositionMissionComplete,
} from './mat-t4-t5-math';

export function MatT5K1BileskeMakinesiComponent() {
  const [inputX, setInputX] = useState<number>(2);
  const [fSlope, setFSlope] = useState<number>(2);
  const [fOffset, setFOffset] = useState<number>(1);
  const [gOffset, setGOffset] = useState<number>(3);

  const [changedParam, setChangedParam] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeCompositionMetrics(inputX, fSlope, fOffset, gOffset),
    [inputX, fSlope, fOffset, gOffset],
  );

  useEffect(() => {
    if (inputX !== 2 || fSlope !== 2 || fOffset !== 1 || gOffset !== 3) {
      setChangedParam(true);
    }
  }, [inputX, fSlope, fOffset, gOffset]);

  const missionDone = isCompositionMissionComplete(!metrics.isCommutativeHere, changedParam);

  const handleReset = () => {
    setInputX(2);
    setFSlope(2);
    setFOffset(1);
    setGOffset(3);
    setChangedParam(false);
  };

  return (
    <div
      data-testid="sim-mat-bileske-makinesi"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Cpu className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Bileşke Fonksiyon Makinesi (f∘g vs g∘f)</span>
          </div>
          <span
            data-testid="comp-compare-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold ${
              metrics.isCommutativeHere
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            {metrics.fogX} {metrics.isCommutativeHere ? '=' : '≠'} {metrics.gofX}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Bileşke makinesi: (f bileşke g)(${inputX}) = ${metrics.fogX}, (g bileşke f)(${inputX}) = ${metrics.gofX}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          <text x="240" y="24" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-bold dark:fill-slate-200">
            f(x) = {fSlope}x + {fOffset} · g(x) = x² + {gOffset}
          </text>

          {/* Üst Hat: (f ∘ g)(x) = f(g(x)) */}
          <text x="22" y="54" className="fill-indigo-700 font-mono text-[9.5px] font-bold dark:fill-indigo-300">
            Hat 1: (f ∘ g)(x) = f(g(x)) — Önce g, sonra f
          </text>
          <rect x="22" y="64" width="58" height="38" rx="7" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" />
          <text x="51" y="87" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold dark:fill-slate-100">
            x = {inputX}
          </text>
          <line x1="80" y1="83" x2="108" y2="83" className="stroke-slate-400" strokeWidth="2" />
          <rect x="108" y="60" width="96" height="46" rx="8" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="2" />
          <text x="156" y="79" textAnchor="middle" className="fill-sky-800 font-mono text-[9px] font-bold dark:fill-sky-200">
            Makine g
          </text>
          <text x="156" y="96" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold dark:fill-slate-200">
            g({inputX}) = {metrics.gx}
          </text>
          <line x1="204" y1="83" x2="232" y2="83" className="stroke-slate-400" strokeWidth="2" />
          <rect x="232" y="60" width="108" height="46" rx="8" className="fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/50 dark:stroke-indigo-400" strokeWidth="2" />
          <text x="286" y="79" textAnchor="middle" className="fill-indigo-800 font-mono text-[9px] font-bold dark:fill-indigo-200">
            Makine f
          </text>
          <text x="286" y="96" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold dark:fill-slate-200">
            f({metrics.gx})
          </text>
          <line x1="340" y1="83" x2="368" y2="83" className="stroke-slate-400" strokeWidth="2" />
          <rect x="368" y="62" width="90" height="42" rx="8" className="fill-indigo-600" />
          <text x="413" y="88" textAnchor="middle" className="fill-white font-mono text-sm font-bold">
            {metrics.fogX}
          </text>

          {/* Alt Hat: (g ∘ f)(x) = g(f(x)) */}
          <text x="22" y="138" className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300">
            Hat 2: (g ∘ f)(x) = g(f(x)) — Önce f, sonra g
          </text>
          <rect x="22" y="148" width="58" height="38" rx="7" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" />
          <text x="51" y="171" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold dark:fill-slate-100">
            x = {inputX}
          </text>
          <line x1="80" y1="167" x2="108" y2="167" className="stroke-slate-400" strokeWidth="2" />
          <rect x="108" y="144" width="96" height="46" rx="8" className="fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/50 dark:stroke-indigo-400" strokeWidth="2" />
          <text x="156" y="163" textAnchor="middle" className="fill-indigo-800 font-mono text-[9px] font-bold dark:fill-indigo-200">
            Makine f
          </text>
          <text x="156" y="180" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold dark:fill-slate-200">
            f({inputX}) = {metrics.fx}
          </text>
          <line x1="204" y1="167" x2="232" y2="167" className="stroke-slate-400" strokeWidth="2" />
          <rect x="232" y="144" width="108" height="46" rx="8" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="2" />
          <text x="286" y="163" textAnchor="middle" className="fill-sky-800 font-mono text-[9px] font-bold dark:fill-sky-200">
            Makine g
          </text>
          <text x="286" y="180" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold dark:fill-slate-200">
            g({metrics.fx})
          </text>
          <line x1="340" y1="167" x2="368" y2="167" className="stroke-slate-400" strokeWidth="2" />
          <rect x="368" y="146" width="90" height="42" rx="8" className="fill-emerald-600" />
          <text x="413" y="172" textAnchor="middle" className="fill-white font-mono text-sm font-bold">
            {metrics.gofX}
          </text>

          {/* Sonuç Karşılaştırma Bandı */}
          <rect
            x="64"
            y="214"
            width="352"
            height="30"
            rx="7"
            className={
              metrics.isCommutativeHere
                ? 'fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-600'
                : 'fill-rose-100 stroke-rose-400 dark:fill-rose-950/60 dark:stroke-rose-700'
            }
          />
          <text
            x="240"
            y="233"
            textAnchor="middle"
            className={`font-mono text-[10px] font-bold ${
              metrics.isCommutativeHere
                ? 'fill-emerald-800 dark:fill-emerald-200'
                : 'fill-rose-800 dark:fill-rose-200'
            }`}
          >
            {metrics.isCommutativeHere
              ? `Bu x için eşit çıktı (${metrics.fogX}), ancak genel kural değişmez!`
              : `(f ∘ g)(${inputX}) = ${metrics.fogX}  ≠  (g ∘ f)(${inputX}) = ${metrics.gofX} → Değişme Özelliği YOK!`}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Bileşke Sırası: </span>
          <span className="font-mono font-semibold">(f ∘ g)(x) = f(g(x))</span> ifadesi sağdan sola
          uygulanır; işlem sırası değiştiğinde çıktı değiştiği için bileşkede değişme özelliği yoktur.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="comp-x-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Girdi Değeri (x)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                x = {inputX}
              </span>
            </div>
            <input
              id="comp-x-slider"
              type="range"
              min={-3}
              max={5}
              step={1}
              value={inputX}
              onChange={(e) => setInputX(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="comp-m-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                f(x) = m·x + {fOffset} Katsayısı (m)
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                m = {fSlope}
              </span>
            </div>
            <input
              id="comp-m-slider"
              type="range"
              min={1}
              max={4}
              step={1}
              value={fSlope}
              onChange={(e) => setFSlope(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="comp-k-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                g(x) = x² + k Sabiti (k)
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                k = {gOffset}
              </span>
            </div>
            <input
              id="comp-k-slider"
              type="range"
              min={-2}
              max={5}
              step={1}
              value={gOffset}
              onChange={(e) => setGOffset(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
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
        </div>

        <div
          data-testid="comp-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : '1/2 Adım'}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Girdi <span className="font-mono font-semibold">x</span> değerini veya makine katsayılarını
            değiştirerek <span className="font-mono font-semibold">(f ∘ g)(x) ≠ (g ∘ f)(x)</span>{' '}
            farkını canlı doğrulayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT5K1BileskeMakinesiComponent;
