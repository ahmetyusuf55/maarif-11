import {
  CheckCircle2,
  Filter,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  isLogIneqMissionComplete,
  solveLogInequality,
} from './mat-t4-t5-math';

export function MatT4K3LogEsitsizlikComponent() {
  const [baseA, setBaseA] = useState<number>(2);
  const [shiftH, setShiftH] = useState<number>(1);
  const [rhsC, setRhsC] = useState<number>(2);

  const [observedNormal, setObservedNormal] = useState<boolean>(true);
  const [observedFlip, setObservedFlip] = useState<boolean>(false);

  const sol = useMemo(
    () => solveLogInequality(baseA, shiftH, rhsC),
    [baseA, shiftH, rhsC],
  );

  useEffect(() => {
    if (!sol.flipsSign) setObservedNormal(true);
    if (sol.flipsSign) setObservedFlip(true);
  }, [sol.flipsSign]);

  const missionDone = isLogIneqMissionComplete(observedNormal, observedFlip);

  const handleReset = () => {
    setBaseA(2);
    setShiftH(1);
    setRhsC(2);
    setObservedNormal(true);
    setObservedFlip(false);
  };

  // Number line maps -2..10 -> x: 44..436
  const toX = (val: number) => 44 + ((Math.max(-2, Math.min(10, val)) + 2) / 12) * 392;
  const domX = toX(sol.domainMin);
  const bndX = toX(sol.boundaryX);

  return (
    <div
      data-testid="sim-mat-log-esitsizlik"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Filter className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Logaritmik Eşitsizlik & Tanım Kümesi</span>
          </div>
          <span
            data-testid="log-ineq-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300"
          >
            ÇK = {sol.intervalText}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`log taban ${baseA} (x - ${shiftH}) > ${rhsC} eşitsizliği sayı doğrusu çözümü ${sol.intervalText}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          <text x="240" y="28" textAnchor="middle" className="fill-slate-800 font-mono text-xs font-bold dark:fill-slate-100">
            log_{baseA}(x − {shiftH}) &gt; {rhsC}
          </text>

          {/* 1. Tanım Kümesi Şeridi (x > h) */}
          <text x="44" y="60" className="fill-sky-700 font-mono text-[9.5px] font-bold dark:fill-sky-300">
            1. Tanım Kümesi (İç &gt; 0 ⇒ x &gt; {sol.domainMin})
          </text>
          <line x1="44" y1="76" x2="436" y2="76" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="4" strokeLinecap="round" />
          <line x1={domX} y1="76" x2="436" y2="76" className="stroke-sky-500" strokeWidth="6" strokeLinecap="round" />
          <circle cx={domX} cy="76" r="5" className="fill-white stroke-sky-600 dark:fill-slate-900" strokeWidth="2.5" />

          {/* 2. Logaritmik Eşitsizlik Şeridi */}
          <text x="44" y="120" className={`font-mono text-[9.5px] font-bold ${sol.flipsSign ? 'fill-rose-700 dark:fill-rose-300' : 'fill-indigo-700 dark:fill-indigo-300'}`}>
            2. Eşitsizlik Adımı ({sol.flipsSign ? `0 < ${baseA} < 1 ⇒ YÖN DEĞİŞTİRİR: x < ${sol.boundaryX}` : `a = ${baseA} > 1 ⇒ Yön Korunur: x > ${sol.boundaryX}`})
          </text>
          <line x1="44" y1="136" x2="436" y2="136" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="4" strokeLinecap="round" />
          {sol.flipsSign ? (
            <line x1="44" y1="136" x2={bndX} y2="136" className="stroke-rose-500" strokeWidth="6" strokeLinecap="round" />
          ) : (
            <line x1={bndX} y1="136" x2="436" y2="136" className="stroke-indigo-500" strokeWidth="6" strokeLinecap="round" />
          )}
          <circle cx={bndX} cy="136" r="5" className={`fill-white dark:fill-slate-900 ${sol.flipsSign ? 'stroke-rose-600' : 'stroke-indigo-600'}`} strokeWidth="2.5" />

          {/* 3. Kesişim Çözüm Kümesi */}
          <text x="44" y="180" className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300">
            3. Ortak Çözüm Kümesi (Kesişim): {sol.intervalText}
          </text>
          <line x1="44" y1="196" x2="436" y2="196" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
          {sol.flipsSign ? (
            <>
              <line x1={domX} y1="196" x2={bndX} y2="196" className="stroke-emerald-500" strokeWidth="8" strokeLinecap="round" />
              <circle cx={domX} cy="196" r="5" className="fill-white stroke-emerald-600 dark:fill-slate-900" strokeWidth="2.5" />
              <circle cx={bndX} cy="196" r="5" className="fill-white stroke-emerald-600 dark:fill-slate-900" strokeWidth="2.5" />
            </>
          ) : (
            <>
              <line x1={bndX} y1="196" x2="436" y2="196" className="stroke-emerald-500" strokeWidth="8" strokeLinecap="round" />
              <circle cx={bndX} cy="196" r="5" className="fill-white stroke-emerald-600 dark:fill-slate-900" strokeWidth="2.5" />
            </>
          )}

          {/* Sayı Doğrusu İşaretleri */}
          {[-2, 0, 2, 4, 6, 8, 10].map((tick) => (
            <text key={tick} x={toX(tick)} y="218" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
              {tick}
            </text>
          ))}

          <text x="240" y="248" textAnchor="middle" className="fill-slate-700 font-mono text-[9px] font-semibold dark:fill-slate-300">
            Sınır Değer: x = {shiftH} + ({baseA})^{rhsC} = {sol.boundaryX}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Çözüm Mantığı: </span>
          {sol.explanation}
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Logaritma Tabanı (a)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                data-testid="log-base-2"
                onClick={() => setBaseA(2)}
                className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                  baseA === 2
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                a = 2 (Yön Korunur)
              </button>
              <button
                type="button"
                data-testid="log-base-half"
                onClick={() => setBaseA(0.5)}
                className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                  baseA === 0.5
                    ? 'border-rose-600 bg-rose-50 text-rose-800 dark:border-rose-400 dark:bg-rose-950/60 dark:text-rose-300'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                a = 0.5 (Yön Değiştirir!)
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="log-h-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Tanım Sınırı (h)
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                x &gt; {shiftH}
              </span>
            </div>
            <input
              id="log-h-slider"
              type="range"
              min={0}
              max={4}
              step={1}
              value={shiftH}
              onChange={(e) => setShiftH(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="log-c-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Sağ Taraf Sabiti (c)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                c = {rhsC}
              </span>
            </div>
            <input
              id="log-c-slider"
              type="range"
              min={-1}
              max={2}
              step={1}
              value={rhsC}
              onChange={(e) => setRhsC(Number(e.target.value))}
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
        </div>

        <div
          data-testid="log-ineq-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Number(observedNormal) + Number(observedFlip)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce <strong className="font-semibold">a = 2</strong> çözümünü görün; ardından{' '}
            <strong className="font-semibold">a = 0.5</strong> seçerek eşitsizliğin nasıl yön
            değiştirdiğini ve tanım kümesiyle sınırlı bir aralık oluşturduğunu keşfedin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT4K3LogEsitsizlikComponent;
