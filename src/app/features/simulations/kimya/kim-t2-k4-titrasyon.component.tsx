import {
  Beaker,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeTitrationPoint,
  isTitrationMissionComplete,
} from './kimya-t2-math';

export function KimT2K4TitrasyonComponent() {
  const [addedBaseMl, setAddedBaseMl] = useState<number>(0);

  const [observedAcidic, setObservedAcidic] = useState<boolean>(true);
  const [observedEquiv, setObservedEquiv] = useState<boolean>(false);
  const [observedBasic, setObservedBasic] = useState<boolean>(false);

  const metrics = useMemo(() => computeTitrationPoint(addedBaseMl, 25, 0.1, 0.1), [addedBaseMl]);

  useEffect(() => {
    if (addedBaseMl < 24) setObservedAcidic(true);
    if (Math.abs(addedBaseMl - 25) <= 0.5) setObservedEquiv(true);
    if (addedBaseMl >= 27) setObservedBasic(true);
  }, [addedBaseMl]);

  const missionDone = isTitrationMissionComplete(observedAcidic, observedEquiv, observedBasic);

  const handleReset = () => {
    setAddedBaseMl(0);
    setObservedAcidic(true);
    setObservedEquiv(false);
    setObservedBasic(false);
  };

  // Build S-curve points (V: 0..50 mL -> x: 224..448, pH: 0..14 -> y: 214..42)
  const toX = (v: number) => 224 + (v / 50) * 224;
  const toY = (ph: number) => 214 - (ph / 14) * 172;

  const curvePoints = useMemo(() => {
    const vols = [0, 5, 10, 15, 20, 22, 24, 24.5, 25, 25.5, 26, 28, 30, 35, 40, 45, 50];
    return vols
      .map((v) => {
        const pt = computeTitrationPoint(v, 25, 0.1, 0.1);
        return `${toX(v).toFixed(1)},${toY(pt.pH).toFixed(1)}`;
      })
      .join(' ');
  }, []);

  const flaskFill =
    metrics.pH < 8.2 ? '#E2E8F0' : metrics.pH <= 10.0 ? '#F9A8D4' : '#EC4899';

  return (
    <div
      data-testid="sim-kim-titrasyon"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Beaker className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Sanal Büret Titrasyonu (HCl + NaOH)</span>
          </div>
          <span
            data-testid="titration-ph-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
          >
            V_baz = {addedBaseMl} mL · pH = {metrics.pH}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Titrasyon düzeneği ve pH eğrisi, eklenen baz ${addedBaseMl} mL, pH ${metrics.pH}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Sol: Sanal Büret ve Erlenmayer */}
          <rect x="78" y="24" width="22" height="92" rx="4" className="fill-slate-50 stroke-slate-400 dark:fill-slate-950 dark:stroke-slate-600" strokeWidth="1.75" />
          {/* Bürette kalan baz sıvısı */}
          <rect
            x="81"
            y={30 + (addedBaseMl / 50) * 76}
            width="16"
            height={Math.max(4, 82 - (addedBaseMl / 50) * 76)}
            rx="2"
            className="fill-sky-400/75"
          />
          <line x1="89" y1="116" x2="89" y2="140" className="stroke-slate-500" strokeWidth="3" />
          <text x="114" y="54" className="fill-slate-600 font-mono text-[8.5px] font-semibold dark:fill-slate-300">
            0.10 M NaOH
          </text>
          <text x="114" y="68" className="fill-sky-700 font-mono text-[8.5px] dark:fill-sky-300">
            Eklenen: {addedBaseMl} mL
          </text>

          {/* Erlenmayer Balonu */}
          <path
            d="M 76 146 L 102 146 L 128 214 Q 130 222 122 222 L 56 222 Q 48 222 50 214 Z"
            className="fill-white stroke-slate-400 dark:fill-slate-950 dark:stroke-slate-600"
            strokeWidth="2"
          />
          {/* Fenolftalein indikatörlü çözelti */}
          <path
            d="M 62 184 L 116 184 L 126 214 Q 127 219 121 219 L 57 219 Q 51 219 52 214 Z"
            fill={flaskFill}
            fillOpacity={metrics.pH < 8.2 ? 0.5 : 0.7}
          />
          <text x="89" y="238" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-semibold dark:fill-slate-300">
            25 mL 0.10 M HCl
          </text>

          {/* Sağ: Titrasyon S-Eğrisi */}
          <line x1="224" y1="36" x2="224" y2="214" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="224" y1="214" x2="452" y2="214" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="224" y1={toY(7)} x2="452" y2={toY(7)} className="stroke-emerald-500/60" strokeWidth="1.25" strokeDasharray="4 3" />
          <line x1={toX(25)} y1="36" x2={toX(25)} y2="214" className="stroke-emerald-500/60" strokeWidth="1.25" strokeDasharray="4 3" />

          <text x="218" y="46" textAnchor="end" className="fill-slate-500 font-mono text-[8px]">14</text>
          <text x="218" y={toY(7) + 3} textAnchor="end" className="fill-emerald-600 font-mono text-[8px] font-bold">7</text>
          <text x="218" y="216" textAnchor="end" className="fill-slate-500 font-mono text-[8px]">0</text>
          <text x={toX(25)} y="228" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] font-bold dark:fill-emerald-300">
            25 mL (Eşdeğerlik)
          </text>
          <text x="448" y="228" textAnchor="end" className="fill-slate-500 font-mono text-[8px]">50 mL</text>

          <polyline
            fill="none"
            points={curvePoints}
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Anlık Nokta */}
          <circle
            cx={toX(addedBaseMl)}
            cy={toY(metrics.pH)}
            r="5.5"
            className="fill-rose-600 stroke-white dark:fill-rose-400 dark:stroke-slate-900"
            strokeWidth="2"
          />
          <text x="338" y="250" textAnchor="middle" className="fill-slate-700 font-mono text-[9px] font-semibold dark:fill-slate-300">
            Fenolftalein: {metrics.phenolphthaleinColor}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Titrasyon Aşaması: </span>
          {metrics.stageLabel}
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="tit-vol-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Büretten Eklenen 0.10 M NaOH (mL)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {addedBaseMl} mL
              </span>
            </div>
            <input
              id="tit-vol-slider"
              type="range"
              min={0}
              max={50}
              step={1}
              value={addedBaseMl}
              onChange={(e) => setAddedBaseMl(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              data-testid="tit-btn-acid"
              onClick={() => setAddedBaseMl(10)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              10 mL (Asidik)
            </button>
            <button
              type="button"
              data-testid="tit-btn-eq"
              onClick={() => setAddedBaseMl(25)}
              className="rounded-lg border border-emerald-600 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap shrink-0 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              25 mL (Eşdeğerlik)
            </button>
            <button
              type="button"
              data-testid="tit-btn-base"
              onClick={() => setAddedBaseMl(35)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              35 mL (Bazik)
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Anlık pH</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.pH}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Eşdeğerlik Hacmi</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.equivalenceVolumeMl} mL
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="tit-mission-box"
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
                : `${Number(observedAcidic) + Number(observedEquiv) + Number(observedBasic)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Bazı kademeli ekleyerek <strong className="font-semibold">Asidik bölgeyi</strong>, tam nötrleşmenin
            olduğu <strong className="font-semibold">25 mL Eşdeğerlik noktasını</strong> (pH = 7) ve{' '}
            <strong className="font-semibold">Bazik bölgeyi</strong> gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT2K4TitrasyonComponent;
