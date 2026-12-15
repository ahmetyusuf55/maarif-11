import {
  Calculator,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeFuncArithmetic,
  isFuncArithMissionComplete,
  type FuncOperation,
} from './mat-t4-t5-math';

const OPERATIONS: readonly { id: FuncOperation; label: string }[] = [
  { id: 'add', label: 'f + g' },
  { id: 'sub', label: 'f − g' },
  { id: 'mul', label: 'f · g' },
  { id: 'div', label: 'f / g' },
];

export function MatT5K2FonksiyonDortIslemComponent() {
  const [op, setOp] = useState<FuncOperation>('add');
  const [xVal, setXVal] = useState<number>(2);

  const [observedStandard, setObservedStandard] = useState<boolean>(true);
  const [observedZeroHole, setObservedZeroHole] = useState<boolean>(false);

  const metrics = useMemo(() => computeFuncArithmetic(op, xVal), [op, xVal]);

  useEffect(() => {
    if (metrics.inCommonDomain && !metrics.isDivisionByZero) {
      setObservedStandard(true);
    }
    if (metrics.isDivisionByZero) {
      setObservedZeroHole(true);
    }
  }, [metrics.inCommonDomain, metrics.isDivisionByZero]);

  const missionDone = isFuncArithMissionComplete(observedStandard, observedZeroHole);

  const handleReset = () => {
    setOp('add');
    setXVal(2);
    setObservedStandard(true);
    setObservedZeroHole(false);
  };

  // Number line -4..6 -> x: 48..432
  const toX = (v: number) => 48 + ((v + 4) / 10) * 384;

  return (
    <div
      data-testid="sim-mat-fonksiyon-dort-islem"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Calculator className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Fonksiyonlarda Dört İşlem & Ortak Tanım Kümesi</span>
          </div>
          <span
            data-testid="arith-result-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold tabular-nums ${
              metrics.result === null
                ? 'text-rose-700 dark:text-rose-300'
                : 'text-emerald-700 dark:text-emerald-300'
            }`}
          >
            {metrics.result === null ? 'Tanımsız!' : `Sonuç = ${metrics.result}`}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Fonksiyonlarda dört işlem ortak tanım kümesi diyagramı, x = ${xVal}, sonuç ${metrics.result ?? 'tanımsız'}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          <text x="240" y="26" textAnchor="middle" className="fill-slate-800 font-mono text-[10.5px] font-bold dark:fill-slate-200">
            {metrics.formulaLabel} · Tanım Kümesi: {metrics.domainLabel}
          </text>

          {/* 1. f(x) Tanım Kümesi [-4, 4] */}
          <text x="48" y="58" className="fill-indigo-700 font-mono text-[9px] font-bold dark:fill-indigo-300">
            D_f = [−4, 4] · f(x) = 2x + 2
          </text>
          <line x1="48" y1="72" x2="432" y2="72" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="4" strokeLinecap="round" />
          <line x1={toX(-4)} y1="72" x2={toX(4)} y2="72" className="stroke-indigo-500" strokeWidth="6" strokeLinecap="round" />

          {/* 2. g(x) Tanım Kümesi [-2, 6] */}
          <text x="48" y="108" className="fill-sky-700 font-mono text-[9px] font-bold dark:fill-sky-300">
            D_g = [−2, 6] · g(x) = x − 1
          </text>
          <line x1="48" y1="122" x2="432" y2="122" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="4" strokeLinecap="round" />
          <line x1={toX(-2)} y1="122" x2={toX(6)} y2="122" className="stroke-sky-500" strokeWidth="6" strokeLinecap="round" />

          {/* 3. Kesişim Tanım Kümesi D_f ∩ D_g */}
          <text x="48" y="158" className="fill-emerald-700 font-mono text-[9px] font-bold dark:fill-emerald-300">
            Ortak Tanım Kümesi: {metrics.domainLabel}
          </text>
          <line x1="48" y1="174" x2="432" y2="174" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
          <line x1={toX(-2)} y1="174" x2={toX(4)} y2="174" className="stroke-emerald-500" strokeWidth="7" strokeLinecap="round" />

          {/* Bölmede payda sıfır noktası (x = 1) boş halka */}
          {op === 'div' && (
            <g>
              <circle cx={toX(1)} cy="174" r="6" className="fill-white stroke-rose-600 dark:fill-slate-900" strokeWidth="2.5" />
              <text x={toX(1)} y="156" textAnchor="middle" className="fill-rose-600 font-mono text-[8.5px] font-bold dark:fill-rose-400">
                g(1)=0 Hariç!
              </text>
            </g>
          )}

          {/* Seçili x Dikey İmleç */}
          <line x1={toX(xVal)} y1="46" x2={toX(xVal)} y2="202" className={metrics.result === null ? 'stroke-rose-600' : 'stroke-amber-500'} strokeWidth="2" strokeDasharray="4 3" />
          <circle cx={toX(xVal)} cy="174" r="5" className={metrics.result === null ? 'fill-rose-600' : 'fill-amber-500'} />

          {/* Sayı ekseni değerleri */}
          {[-4, -2, 0, 1, 2, 4, 6].map((t) => (
            <text key={t} x={toX(t)} y="200" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
              {t}
            </text>
          ))}

          {/* Değerlendirme Bandı */}
          <rect
            x="48"
            y="218"
            width="384"
            height="28"
            rx="6"
            className={
              metrics.result === null
                ? 'fill-rose-100 stroke-rose-400 dark:fill-rose-950/60 dark:stroke-rose-700'
                : 'fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-600'
            }
          />
          <text
            x="240"
            y="236"
            textAnchor="middle"
            className={`font-mono text-[9.5px] font-bold ${
              metrics.result === null
                ? 'fill-rose-800 dark:fill-rose-200'
                : 'fill-emerald-800 dark:fill-emerald-200'
            }`}
          >
            {metrics.isDivisionByZero
              ? 'x = 1 için g(1) = 0 → Payda Sıfır Olduğundan (f / g)(1) TANIMSIZ!'
              : !metrics.inCommonDomain
                ? `x = ${xVal} ortak tanım kümesi [−2, 4] dışında → İşlem TANIMSIZ!`
                : `f(${xVal}) = ${metrics.fx}, g(${xVal}) = ${metrics.gx} → İşlem Sonucu = ${metrics.result}`}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Ortak Tanım Kuralı: </span>
          İki fonksiyonda dört işlem yalnızca <span className="font-mono font-semibold">D_f ∩ D_g</span>{' '}
          kesişiminde tanımlıdır; bölüm (<span className="font-mono font-semibold">f / g</span>) işleminde
          paydayı sıfır yapan <span className="font-mono font-semibold">g(x) = 0</span> kökleri ayrıca
          çıkarılır.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              İşlem Seçin
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {OPERATIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`op-${item.id}`}
                  onClick={() => setOp(item.id)}
                  className={`rounded-lg border px-2 py-2 text-xs font-mono font-semibold transition-colors ${
                    op === item.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="arith-x-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Test Noktası (x)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                x = {xVal}
              </span>
            </div>
            <input
              id="arith-x-slider"
              type="range"
              min={-3}
              max={5}
              step={0.5}
              value={xVal}
              onChange={(e) => setXVal(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              data-testid="arith-btn-zero"
              onClick={() => {
                setOp('div');
                setXVal(1);
              }}
              className="rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 whitespace-nowrap shrink-0 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
            >
              (f / g)(1) Payda Sıfır Testi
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">f({xVal}) / g({xVal})</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                {metrics.fx} / {metrics.gx}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">İşlem Sonucu</dt>
              <dd
                className={`mt-0.5 font-mono text-sm font-semibold ${
                  metrics.result === null
                    ? 'text-rose-700 dark:text-rose-300'
                    : 'text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {metrics.result === null ? 'Tanımsız' : metrics.result}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="arith-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Number(observedStandard) + Number(observedZeroHole)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="font-semibold">f / g</strong> bölümünü seçip{' '}
            <span className="font-mono font-semibold">x = 1</span> değerinde paydanın sıfır olduğu
            tanımsızlık noktasını keşfedin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT5K2FonksiyonDortIslemComponent;
