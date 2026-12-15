import {
  CheckCircle2,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeKccCommonIon,
  isKccMissionComplete,
} from './kimya-t2-math';

function formatSci(val: number): string {
  return val.toExponential(2).replace('e-', '×10⁻');
}

export function KimT2K5KccOrtakIyonComponent() {
  const [commonIonM, setCommonIonM] = useState<number>(0);

  const [observedPure, setObservedPure] = useState<boolean>(true);
  const [observedCommon, setObservedCommon] = useState<boolean>(false);

  const metrics = useMemo(() => computeKccCommonIon(commonIonM), [commonIonM]);

  useEffect(() => {
    if (commonIonM === 0) setObservedPure(true);
    if (commonIonM >= 0.01) setObservedCommon(true);
  }, [commonIonM]);

  const missionDone = isKccMissionComplete(observedPure, observedCommon);

  const handleReset = () => {
    setCommonIonM(0);
    setObservedPure(true);
    setObservedCommon(false);
  };

  // Visual precipitate pile height grows when common ion pushes equilibrium left
  const pileH = 12 + (metrics.precipitatePct / 100) * 34;

  return (
    <div
      data-testid="sim-kim-kcc-ortak-iyon"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Layers className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>K_çç Çözünürlük Dengesi & Ortak İyon Etkisi</span>
          </div>
          <span
            data-testid="kcc-sol-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
          >
            s = {formatSci(metrics.effectiveSolubilityM)} M
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`AgCl çözünürlük dengesi ve ortak iyon etkisi, eklenen Cl- derişimi ${commonIonM} M`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          <text x="240" y="24" textAnchor="middle" className="fill-slate-800 font-mono text-[10px] font-bold dark:fill-slate-200">
            AgCl(k) ⇌ Ag⁺(suda) + Cl⁻(suda) · K_çç = 1.6×10⁻¹⁰ (25 °C)
          </text>

          {/* Sol: Doygun AgCl Beheri ve Çökelek Yığını */}
          <rect x="38" y="48" width="184" height="162" rx="10" className="fill-slate-50 stroke-slate-400 dark:fill-slate-950 dark:stroke-slate-600" strokeWidth="2.5" />
          <rect x="42" y="76" width="176" height="130" rx="6" fill="#38BDF8" fillOpacity="0.16" />

          {/* Beyaz AgCl Katı Çökeleği */}
          <path
            d={`M 44 204 Q 130 ${204 - pileH * 1.4} 216 204 Z`}
            className="fill-slate-300 stroke-slate-500 dark:fill-slate-600 dark:stroke-slate-400"
            strokeWidth="1.5"
          />
          <text x="130" y="198" textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold dark:fill-slate-100">
            AgCl(k) Çökeleği
          </text>

          {/* Çözünmüş iyonlar */}
          <circle cx="84" cy="112" r="10" className="fill-indigo-600" />
          <text x="84" y="115" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">Ag⁺</text>
          <circle cx="136" cy="126" r="10" className="fill-emerald-600" />
          <text x="136" y="129" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">Cl⁻</text>
          {commonIonM > 0 && (
            <>
              <circle cx="176" cy="108" r="10" className="fill-emerald-600" />
              <text x="176" y="111" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">Cl⁻</text>
              <circle cx="106" cy="144" r="10" className="fill-emerald-600" />
              <text x="106" y="147" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">Cl⁻</text>
              <circle cx="172" cy="144" r="10" className="fill-emerald-600" />
              <text x="172" y="147" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">Cl⁻</text>
            </>
          )}

          {/* Sağ: Çözünürlük Karşılaştırma Paneli */}
          <rect x="242" y="48" width="210" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="347" y="68" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
            MOLAR ÇÖZÜNÜRLÜK KARŞILAŞTIRMASI
          </text>

          <text x="258" y="96" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            Saf Suda Çözünürlük:
          </text>
          <text x="258" y="112" className="fill-indigo-700 font-mono text-[10.5px] font-bold dark:fill-indigo-300">
            {formatSci(metrics.pureWaterSolubilityM)} M
          </text>

          <text x="258" y="140" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            Mevcut Çözeltide (s):
          </text>
          <text x="258" y="156" className="fill-rose-700 font-mono text-[10.5px] font-bold dark:fill-rose-300">
            {formatSci(metrics.effectiveSolubilityM)} M
          </text>

          <rect x="258" y="172" width="178" height="24" rx="5" className="fill-emerald-100 stroke-emerald-300 dark:fill-emerald-950/60 dark:stroke-emerald-700" />
          <text x="347" y="188" textAnchor="middle" className="fill-emerald-800 font-mono text-[9px] font-bold dark:fill-emerald-200">
            Azalma Katsayısı: {metrics.suppressionFactor}×
          </text>

          <text x="240" y="242" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            {metrics.qVersusKLabel}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Ortak İyon İlkesi: </span>
          Ortak iyon (NaCl’den gelen <span className="font-mono font-semibold">Cl⁻</span>) eklendiğinde{' '}
          <strong className="font-semibold">K_çç sabit kalır</strong> ancak denge sola kaydığı için AgCl’nin
          çözünürlüğü dramatik biçimde azalır.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="kcc-cl-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Eklenen Ortak İyon [Cl⁻] (NaCl)
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {commonIonM.toFixed(2)} M
              </span>
            </div>
            <input
              id="kcc-cl-slider"
              type="range"
              min={0}
              max={0.1}
              step={0.01}
              value={commonIonM}
              onChange={(e) => setCommonIonM(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              data-testid="kcc-pure"
              onClick={() => setCommonIonM(0)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Saf Su (0 M)
            </button>
            <button
              type="button"
              data-testid="kcc-001"
              onClick={() => setCommonIonM(0.01)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              0.01 M NaCl
            </button>
            <button
              type="button"
              data-testid="kcc-010"
              onClick={() => setCommonIonM(0.1)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              0.10 M NaCl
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Çökelme Baskısı</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                %{metrics.precipitatePct}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">K_çç Sabiti</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                1.6×10⁻¹⁰ (Sabit)
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="kcc-mission-box"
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
                : `${Number(observedPure) + Number(observedCommon)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce saf sudaki çözünürlüğü inceleyin; ardından ortama en az{' '}
            <span className="font-mono font-semibold">0.01 M NaCl</span> ekleyerek ortak iyonun
            çözünürlüğü nasıl düşürdüğünü gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT2K5KccOrtakIyonComponent;
