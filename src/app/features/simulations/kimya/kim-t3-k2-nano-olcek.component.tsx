import {
  Box,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeNanoScaleMetrics,
  isNanoScaleMissionComplete,
} from './kimya-t3-math';

export function KimT3K2NanoOlcekComponent() {
  const [divisions, setDivisions] = useState<number>(1);

  const [observedMacro, setObservedMacro] = useState<boolean>(true);
  const [observedNano, setObservedNano] = useState<boolean>(false);

  const metrics = useMemo(() => computeNanoScaleMetrics(divisions), [divisions]);

  useEffect(() => {
    if (divisions === 1) setObservedMacro(true);
    if (metrics.isNanoRegime) setObservedNano(true);
  }, [divisions, metrics.isNanoRegime]);

  const missionDone = isNanoScaleMissionComplete(observedMacro, observedNano);

  const handleReset = () => {
    setDivisions(1);
    setObservedMacro(true);
    setObservedNano(false);
  };

  // Visual cube front face (116x116) + top + side isometric prism with n grid lines
  const gridLines = Array.from({ length: Math.min(divisions - 1, 14) }, (_, idx) => idx + 1);
  const effectiveN = Math.min(divisions, 15);
  const faceX = 48;
  const faceY = 82;
  const size = 116;
  const dx = 36;
  const dy = -26;

  return (
    <div
      data-testid="sim-kim-nano-olcek"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Box className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Nano Ölçek Yüzey Alanı / Hacim Keşfi</span>
          </div>
          <span
            data-testid="nano-regime-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold tabular-nums ${
              metrics.isNanoRegime
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-indigo-700 dark:text-indigo-300'
            }`}
          >
            Kenar: {metrics.edgeLengthNm} nm {metrics.isNanoRegime ? '(Nano!)' : ''}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Küp bölünme simülasyonu: ${metrics.totalCubes} küp, kenar ${metrics.edgeLengthNm} nm, yüzey alanı ${metrics.totalSurfaceAreaUm2} mikrometrekare`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* İzometrik Küp: Ön, Üst, Sağ yüz */}
          <polygon
            points={`${faceX},${faceY} ${faceX + dx},${faceY + dy} ${faceX + size + dx},${faceY + dy} ${faceX + size},${faceY}`}
            className="fill-indigo-200/80 stroke-indigo-600 dark:fill-indigo-900/60 dark:stroke-indigo-400"
            strokeWidth="1.75"
          />
          <polygon
            points={`${faceX + size},${faceY} ${faceX + size + dx},${faceY + dy} ${faceX + size + dx},${faceY + size + dy} ${faceX + size},${faceY + size}`}
            className="fill-indigo-300/80 stroke-indigo-600 dark:fill-indigo-800/70 dark:stroke-indigo-400"
            strokeWidth="1.75"
          />
          <rect
            x={faceX}
            y={faceY}
            width={size}
            height={size}
            className="fill-indigo-100/90 stroke-indigo-600 dark:fill-indigo-950/80 dark:stroke-indigo-400"
            strokeWidth="2"
          />

          {/* Bölünme Izgara Çizgileri */}
          {gridLines.map((i) => {
            const f = i / effectiveN;
            return (
              <g key={i} className="stroke-indigo-600/75 dark:stroke-indigo-300/75" strokeWidth="1">
                {/* Ön yüz dikey & yatay */}
                <line x1={faceX + f * size} y1={faceY} x2={faceX + f * size} y2={faceY + size} />
                <line x1={faceX} y1={faceY + f * size} x2={faceX + size} y2={faceY + f * size} />
                {/* Üst yüz */}
                <line x1={faceX + f * size} y1={faceY} x2={faceX + f * size + dx} y2={faceY + dy} />
                <line x1={faceX + f * dx} y1={faceY + f * dy} x2={faceX + size + f * dx} y2={faceY + f * dy} />
                {/* Sağ yüz */}
                <line x1={faceX + size + f * dx} y1={faceY + f * dy} x2={faceX + size + f * dx} y2={faceY + size + f * dy} />
                <line x1={faceX + size} y1={faceY + f * size} x2={faceX + size + dx} y2={faceY + f * size + dy} />
              </g>
            );
          })}

          <text x="122" y="218" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold dark:fill-slate-200">
            {divisions}×{divisions}×{divisions} = {metrics.totalCubes.toLocaleString('tr-TR')} Küp
          </text>

          {/* Sağ: Sabit Hacim vs Büyüyen Yüzey Alanı Karşılaştırması */}
          <rect x="234" y="42" width="222" height="178" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="345" y="64" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
            HACİM SABİT · YÜZEY ALANI PATLAR
          </text>

          <text x="250" y="92" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            Toplam Hacim (V) — Korunur
          </text>
          <rect x="250" y="98" width="190" height="14" rx="4" className="fill-slate-200 dark:fill-slate-800" />
          <rect x="250" y="98" width="38" height="14" rx="4" className="fill-sky-500" />
          <text x="296" y="109" className="fill-sky-700 font-mono text-[9px] font-bold dark:fill-sky-300">
            1.0 µm³ (Sabit)
          </text>

          <text x="250" y="136" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            Toplam Yüzey Alanı (S = 6·n)
          </text>
          <rect x="250" y="142" width="190" height="14" rx="4" className="fill-slate-200 dark:fill-slate-800" />
          <rect
            x="250"
            y="142"
            width={Math.min(190, (divisions / 15) * 190)}
            height="14"
            rx="4"
            className={metrics.isNanoRegime ? 'fill-emerald-500' : 'fill-indigo-500'}
          />
          <text x="250" y="172" className="fill-emerald-700 font-mono text-[10px] font-bold dark:fill-emerald-300">
            S = {metrics.totalSurfaceAreaUm2} µm² (S/V = {metrics.surfaceToVolumeRatio} µm⁻¹)
          </text>

          <rect
            x="250"
            y="184"
            width="190"
            height="24"
            rx="5"
            className={
              metrics.isNanoRegime
                ? 'fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-600'
                : 'fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
            }
          />
          <text
            x="345"
            y="200"
            textAnchor="middle"
            className={`font-mono text-[9px] font-bold ${
              metrics.isNanoRegime
                ? 'fill-emerald-800 dark:fill-emerald-200'
                : 'fill-slate-700 dark:fill-slate-300'
            }`}
          >
            {metrics.isNanoRegime ? 'NANO BOYUT (1–100 nm) AKTİF!' : 'Makro / Mikro Ölçek'}
          </text>

          <text x="240" y="246" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">
            Katalitik aktivite ve tepkime temas yüzeyi {metrics.catalyticRateMultiplier}× arttı!
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Nanoteknoloji Temeli: </span>
          Madde <strong className="font-semibold">1–100 nm</strong> ölçeğine bölündüğünde hacmi sabit
          kalır ama <span className="font-mono font-semibold">Yüzey Alanı / Hacim</span> oranı hızla
          artarak katalizör, güneş pili ve ilaç taşıma verimini katlar.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="nano-div-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Kenar Bölünme Sayısı (n)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                n = {divisions} ({metrics.edgeLengthNm} nm)
              </span>
            </div>
            <input
              id="nano-div-slider"
              type="range"
              min={1}
              max={15}
              step={1}
              value={divisions}
              onChange={(e) => setDivisions(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              data-testid="nano-btn-1"
              onClick={() => setDivisions(1)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              1×1×1 (1000 nm)
            </button>
            <button
              type="button"
              data-testid="nano-btn-5"
              onClick={() => setDivisions(5)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              5×5×5 (200 nm)
            </button>
            <button
              type="button"
              data-testid="nano-btn-10"
              onClick={() => setDivisions(10)}
              className="rounded-lg border border-emerald-600 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap shrink-0 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              10×10×10 (100 nm Nano)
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Parçacık Sayısı</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.totalCubes.toLocaleString('tr-TR')}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Yüzey Artışı</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.catalyticRateMultiplier}×
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="nano-mission-box"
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
                : `${Number(observedMacro) + Number(observedNano)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Bölünme sayısını <span className="font-mono font-semibold">n ≥ 10</span> yaparak parçacık
            boyutunu <strong className="font-semibold">≤ 100 nm Nano Ölçeğe</strong> indirin ve yüzey
            alanının 10 kat artmasını gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT3K2NanoOlcekComponent;
