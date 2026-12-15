import {
  CheckCircle2,
  RotateCcw,
  Scale,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeDynamicEquilibrium,
  isDynamicEquilibriumMissionComplete,
} from './kimya-t2-math';

export function KimT2K1DinamikDengeComponent() {
  const [concA, setConcA] = useState<number>(1.5);
  const [concB, setConcB] = useState<number>(1.5);
  const [concC, setConcC] = useState<number>(1.0);
  const [kc, setKc] = useState<number>(4.0);

  const [observedForward, setObservedForward] = useState<boolean>(true);
  const [observedReverse, setObservedReverse] = useState<boolean>(false);
  const [observedBalanced, setObservedBalanced] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeDynamicEquilibrium(concA, concB, concC, kc),
    [concA, concB, concC, kc],
  );

  useEffect(() => {
    if (metrics.direction === 'ileri') setObservedForward(true);
    if (metrics.direction === 'geri') setObservedReverse(true);
    if (metrics.direction === 'denge') setObservedBalanced(true);
  }, [metrics.direction]);

  const missionDone = isDynamicEquilibriumMissionComplete(
    observedForward,
    observedReverse,
    observedBalanced,
  );

  const handleReset = () => {
    setConcA(1.5);
    setConcB(1.5);
    setConcC(1.0);
    setKc(4.0);
    setObservedForward(true);
    setObservedReverse(false);
    setObservedBalanced(false);
  };

  const applyEquilibrium = () => {
    setConcA(1.0);
    setConcB(1.0);
    setConcC(Number(Math.sqrt(kc).toFixed(1)));
  };

  const maxRate = Math.max(metrics.forwardRate, metrics.reverseRate, 1);
  const fwdWidth = Math.max(16, (metrics.forwardRate / maxRate) * 140);
  const revWidth = Math.max(16, (metrics.reverseRate / maxRate) * 140);

  return (
    <div
      data-testid="sim-kim-dinamik-denge"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Scale className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Dinamik Denge & Q_c / K_c Analizi</span>
          </div>
          <span
            data-testid="eq-direction-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold ${
              metrics.direction === 'denge'
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-amber-700 dark:text-amber-300'
            }`}
          >
            {metrics.direction === 'denge'
              ? 'Q_c = K_c (Denge)'
              : metrics.direction === 'ileri'
                ? 'Q_c < K_c → Sağa'
                : 'Q_c > K_c ← Sola'}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Dinamik denge simülasyonu: Qc ${metrics.qc}, Kc ${metrics.kc}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Tepkime Başlığı */}
          <text x="240" y="28" textAnchor="middle" className="fill-slate-800 font-mono text-xs font-bold dark:fill-slate-200">
            A(g) + B(g) ⇌ 2 C(g) · Q_c = [C]² / ([A]·[B])
          </text>

          {/* Derişim Sütun Grafiği (Sol) */}
          <rect x="26" y="44" width="188" height="164" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="120" y="62" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
            ANLIK DERİŞİMLER (M)
          </text>
          {[
            { label: '[A]', val: concA, x: 52, color: 'fill-indigo-500' },
            { label: '[B]', val: concB, x: 106, color: 'fill-sky-500' },
            { label: '[C]', val: concC, x: 160, color: 'fill-emerald-500' },
          ].map((bar) => {
            const h = Math.min(100, (bar.val / 4) * 100);
            return (
              <g key={bar.label}>
                <rect x={bar.x} y={178 - h} width="28" height={h} rx="4" className={bar.color} />
                <text x={bar.x + 14} y={172 - h} textAnchor="middle" className="fill-slate-700 font-mono text-[8.5px] font-bold dark:fill-slate-300">
                  {bar.val.toFixed(1)}
                </text>
                <text x={bar.x + 14} y="194" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] font-semibold dark:fill-slate-300">
                  {bar.label}
                </text>
              </g>
            );
          })}

          {/* İleri & Geri Hız Karşılaştırması (Sağ) */}
          <rect x="230" y="44" width="224" height="164" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="342" y="62" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
            İLERİ & GERİ TEPKİME HIZLARI
          </text>

          <text x="246" y="90" className="fill-indigo-700 text-[9.5px] font-semibold dark:fill-indigo-300">
            İleri Hız (r_i →)
          </text>
          <rect x="246" y="96" width={fwdWidth} height="14" rx="4" className="fill-indigo-600 dark:fill-indigo-400" />
          <text x={252 + fwdWidth} y="107" className="fill-slate-700 font-mono text-[9px] font-bold dark:fill-slate-300">
            {metrics.forwardRate}
          </text>

          <text x="246" y="134" className="fill-rose-700 text-[9.5px] font-semibold dark:fill-rose-300">
            Geri Hız (← r_g)
          </text>
          <rect x="246" y="140" width={revWidth} height="14" rx="4" className="fill-rose-500 dark:fill-rose-400" />
          <text x={252 + revWidth} y="151" className="fill-slate-700 font-mono text-[9px] font-bold dark:fill-slate-300">
            {metrics.reverseRate}
          </text>

          {/* Yön Rozeti */}
          <rect
            x="246"
            y="170"
            width="192"
            height="26"
            rx="6"
            className={
              metrics.direction === 'denge'
                ? 'fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/70 dark:stroke-emerald-600'
                : 'fill-amber-100 stroke-amber-400 dark:fill-amber-950/70 dark:stroke-amber-600'
            }
          />
          <text
            x="342"
            y="187"
            textAnchor="middle"
            className={`font-mono text-[9.5px] font-bold ${
              metrics.direction === 'denge'
                ? 'fill-emerald-800 dark:fill-emerald-200'
                : 'fill-amber-900 dark:fill-amber-200'
            }`}
          >
            {metrics.direction === 'denge'
              ? 'r_i = r_g · DİNAMİK DENGE'
              : metrics.direction === 'ileri'
                ? 'r_i > r_g · ÜRÜNLERE KAYAR →'
                : '← r_g > r_i · GİRENLERE KAYAR'}
          </text>

          <text x="240" y="242" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-300">
            Q_c = {metrics.qc} {metrics.direction === 'denge' ? '≈' : metrics.direction === 'ileri' ? '<' : '>'} K_c = {metrics.kc}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Denge Yorumu: </span>
          {metrics.statusLabel}
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-3.5">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="eq-a-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                [A] Derişimi
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {concA.toFixed(1)} M
              </span>
            </div>
            <input
              id="eq-a-slider"
              type="range"
              min={0.5}
              max={4}
              step={0.5}
              value={concA}
              onChange={(e) => setConcA(Number(e.target.value))}
              className="mt-1 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="eq-b-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                [B] Derişimi
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {concB.toFixed(1)} M
              </span>
            </div>
            <input
              id="eq-b-slider"
              type="range"
              min={0.5}
              max={4}
              step={0.5}
              value={concB}
              onChange={(e) => setConcB(Number(e.target.value))}
              className="mt-1 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="eq-c-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                [C] Derişimi
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {concC.toFixed(1)} M
              </span>
            </div>
            <input
              id="eq-c-slider"
              type="range"
              min={0.5}
              max={4}
              step={0.5}
              value={concC}
              onChange={(e) => setConcC(Number(e.target.value))}
              className="mt-1 w-full accent-emerald-600 dark:accent-emerald-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              data-testid="btn-balance-eq"
              onClick={applyEquilibrium}
              className="rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap shrink-0 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              Dengeye Getir (Q_c = K_c)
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

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Denge Kesri (Q_c)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.qc}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Denge Sabiti (K_c)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.kc}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="eq-mission-box"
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
                : `${Number(observedForward) + Number(observedReverse) + Number(observedBalanced)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Sırayla <span className="font-mono font-semibold">Q_c &lt; K_c</span> (sağa),{' '}
            <span className="font-mono font-semibold">Q_c &gt; K_c</span> (sola — [C]’yi artırın) ve{' '}
            <strong className="font-semibold">Dengeye Getir</strong> (Q_c = K_c) durumlarını gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT2K1DinamikDengeComponent;
