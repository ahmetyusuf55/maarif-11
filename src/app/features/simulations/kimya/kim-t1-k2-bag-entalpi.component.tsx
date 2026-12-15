import {
  CheckCircle2,
  GitBranch,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  BOND_REACTIONS,
  computeBondEnthalpy,
  isBondEnthalpyMissionComplete,
  type BondReactionPreset,
} from './kimya-t1-math';

export function KimT1K2BagEntalpiComponent() {
  const [presetId, setPresetId] = useState<BondReactionPreset['id']>('h2-cl2');
  const [hessMultiplier, setHessMultiplier] = useState<number>(1);

  const [observedExo, setObservedExo] = useState<boolean>(true);
  const [observedEndo, setObservedEndo] = useState<boolean>(false);
  const [observedHess, setObservedHess] = useState<boolean>(false);

  const preset = useMemo(
    () => BOND_REACTIONS.find((r) => r.id === presetId) ?? BOND_REACTIONS[0],
    [presetId],
  );

  const metrics = useMemo(
    () => computeBondEnthalpy(preset.brokenEnergyKj, preset.formedEnergyKj, hessMultiplier),
    [preset, hessMultiplier],
  );

  useEffect(() => {
    if (metrics.isExothermic) setObservedExo(true);
    else setObservedEndo(true);
    if (hessMultiplier !== 1) setObservedHess(true);
  }, [metrics.isExothermic, hessMultiplier]);

  const missionDone = isBondEnthalpyMissionComplete(observedExo, observedEndo, observedHess);

  const handleReset = () => {
    setPresetId('h2-cl2');
    setHessMultiplier(1);
    setObservedExo(true);
    setObservedEndo(false);
    setObservedHess(false);
  };

  // Diagram levels
  const reactantY = metrics.isExothermic ? 136 : 184;
  const productY = metrics.isExothermic ? 196 : 124;
  const peakY = 52;

  return (
    <div
      data-testid="sim-kim-bag-entalpi"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <GitBranch className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Bağ Enerjisi ve Entalpi Diyagramı</span>
          </div>
          <span
            data-testid="bond-dh-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold tabular-nums ${
              metrics.isExothermic
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            ΔH = {metrics.deltaHKj >= 0 ? `+${metrics.deltaHKj}` : metrics.deltaHKj} kJ
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Bağ enerjisi entalpi diyagramı, ΔH ${metrics.deltaHKj} kJ`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Eksenler */}
          <line x1="48" y1="28" x2="48" y2="224" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.75" />
          <line x1="48" y1="224" x2="452" y2="224" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.75" />
          <text x="16" y="130" transform="rotate(-90 16 130)" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400">
            Potansiyel Enerji (kJ)
          </text>

          {/* Girenler seviyesi */}
          <line x1="68" y1={reactantY} x2="160" y2={reactantY} className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="3.5" strokeLinecap="round" />
          <text x="114" y={reactantY - 8} textAnchor="middle" className="fill-indigo-700 text-[10px] font-bold dark:fill-indigo-300">
            Girenler
          </text>

          {/* Serbest Atomlar (Bağlar Kırıldı) */}
          <line x1="196" y1={peakY} x2="294" y2={peakY} className="stroke-amber-500 dark:stroke-amber-400" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="245" y={peakY - 10} textAnchor="middle" className="fill-amber-700 font-mono text-[9.5px] font-semibold dark:fill-amber-300">
            Serbest Atomlar (+{metrics.brokenTotalKj} kJ)
          </text>

          {/* Kırılan bağ yükseliş oku */}
          <line x1="160" y1={reactantY} x2="196" y2={peakY} className="stroke-rose-500 dark:stroke-rose-400" strokeWidth="2" strokeDasharray="3 2" />
          <text x="148" y={(reactantY + peakY) / 2} textAnchor="end" className="fill-rose-600 font-mono text-[9px] font-semibold dark:fill-rose-400">
            Bağ Kırılması
          </text>

          {/* Oluşan bağ iniş oku */}
          <line x1="294" y1={peakY} x2="334" y2={productY} className="stroke-emerald-500 dark:stroke-emerald-400" strokeWidth="2" strokeDasharray="3 2" />
          <text x="344" y={(peakY + productY) / 2 - 4} className="fill-emerald-600 font-mono text-[9px] font-semibold dark:fill-emerald-400">
            −{metrics.formedTotalKj} kJ
          </text>

          {/* Ürünler seviyesi */}
          <line x1="334" y1={productY} x2="432" y2={productY} className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3.5" strokeLinecap="round" />
          <text x="383" y={productY - 8} textAnchor="middle" className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">
            Ürünler
          </text>

          {/* ΔH Fark Oku */}
          <line x1="160" y1={reactantY} x2="334" y2={reactantY} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" strokeDasharray="3 3" />
          <line
            x1="245"
            y1={reactantY}
            x2="245"
            y2={productY}
            className={metrics.isExothermic ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-rose-600 dark:stroke-rose-400'}
            strokeWidth="3"
          />
          <rect
            x="202"
            y={(reactantY + productY) / 2 - 10}
            width="86"
            height="20"
            rx="5"
            className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
          />
          <text
            x="245"
            y={(reactantY + productY) / 2 + 3.5}
            textAnchor="middle"
            className={`font-mono text-[9.5px] font-bold ${
              metrics.isExothermic
                ? 'fill-emerald-700 dark:fill-emerald-300'
                : 'fill-rose-700 dark:fill-rose-300'
            }`}
          >
            ΔH = {metrics.deltaHKj >= 0 ? `+${metrics.deltaHKj}` : metrics.deltaHKj} kJ
          </text>

          <text x="248" y="248" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
            {hessMultiplier !== 1 ? `${hessMultiplier} × (` : ''}
            {preset.equation}
            {hessMultiplier !== 1 ? ')' : ''}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Bağ Enerjisi & Hess: </span>
          <span className="font-mono font-semibold">ΔH = ΣE_kırılan − ΣE_oluşan</span>. Tepkime bir katsayı
          ile çarpılırsa (Hess Yasası) entalpi değeri de aynı katsayı ile çarpılır.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Tepkime Örneği
            </p>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {BOND_REACTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`bond-${item.id}`}
                  onClick={() => setPresetId(item.id)}
                  className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    presetId === item.id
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
              <label htmlFor="hess-mult-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Hess Katsayı Çarpanı (k)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {hessMultiplier}×
              </span>
            </div>
            <input
              id="hess-mult-slider"
              type="range"
              min={0.5}
              max={2.5}
              step={0.5}
              value={hessMultiplier}
              onChange={(e) => setHessMultiplier(Number(e.target.value))}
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Kırılan Bağlar (+ΣE)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                +{metrics.brokenTotalKj} kJ
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Oluşan Bağlar (−ΣE)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                −{metrics.formedTotalKj} kJ
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="bond-mission-box"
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
                : `${Number(observedExo) + Number(observedEndo) + Number(observedHess)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Ekzotermik ve endotermik tepkimelerin bağ diyagramlarını karşılaştırın, ardından{' '}
            <strong className="font-semibold">Hess Katsayı Çarpanı</strong>nı değiştirerek ΔH’nin orantılı
            değişimini gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT1K2BagEntalpiComponent;
