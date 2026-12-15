import {
  CheckCircle2,
  Glasses,
  RotateCcw,
  Sparkles,
  Triangle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeLensImage,
  computePrismSpectrum,
  isPrismLensMissionComplete,
} from './fizik-u2-u3-math';

type BenchMode = 'prizma' | 'ince' | 'kalin';

const BENCH_MODES: readonly { id: BenchMode; label: string }[] = [
  { id: 'prizma', label: 'Işık Prizması' },
  { id: 'ince', label: 'İnce Kenarlı' },
  { id: 'kalin', label: 'Kalın Kenarlı' },
];

export function FizU3K4PrizmaMercekComponent() {
  const [mode, setMode] = useState<BenchMode>('prizma');
  const [glassIndex, setGlassIndex] = useState<number>(1.52);
  const [focalCm, setFocalCm] = useState<number>(25);
  const [objectDistCm, setObjectDistCm] = useState<number>(45);

  const [observedPrism, setObservedPrism] = useState<boolean>(true);
  const [observedConverging, setObservedConverging] = useState<boolean>(false);
  const [observedDiverging, setObservedDiverging] = useState<boolean>(false);

  const spectrum = useMemo(() => computePrismSpectrum(glassIndex), [glassIndex]);
  const lensMetrics = useMemo(
    () => computeLensImage(mode === 'kalin' ? 'kalin' : 'ince', focalCm, objectDistCm),
    [mode, focalCm, objectDistCm],
  );

  useEffect(() => {
    if (mode === 'prizma') setObservedPrism(true);
    if (mode === 'ince') setObservedConverging(true);
    if (mode === 'kalin') setObservedDiverging(true);
  }, [mode]);

  const missionDone = isPrismLensMissionComplete(
    observedPrism,
    observedConverging,
    observedDiverging,
  );

  const handleReset = () => {
    setMode('prizma');
    setGlassIndex(1.52);
    setFocalCm(25);
    setObjectDistCm(45);
    setObservedPrism(true);
    setObservedConverging(false);
    setObservedDiverging(false);
  };

  // Lens bench coords: lens at x=240, axis y=136
  const lx = 240;
  const ay = 136;
  const scale = 2.0;
  const objH = 36;
  const objX = lx - Math.min(200, objectDistCm * scale);
  const fPx = focalCm * scale;

  const imgX =
    lensMetrics.imageDistanceCm !== null
      ? Math.max(30, Math.min(450, lx + lensMetrics.imageDistanceCm * scale))
      : null;
  const imgH =
    lensMetrics.magnification !== null
      ? Math.max(-76, Math.min(76, objH * lensMetrics.magnification))
      : null;

  return (
    <div
      data-testid="sim-fiz-prizma-mercek"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            {mode === 'prizma' ? (
              <Triangle className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            ) : (
              <Glasses className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            )}
            <span>
              {mode === 'prizma'
                ? 'Işık Prizması ve Renk Spektrumu'
                : mode === 'ince'
                  ? 'İnce Kenarlı (Yakınsak) Mercek'
                  : 'Kalın Kenarlı (Iraksak) Mercek'}
            </span>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {mode === 'prizma' ? `n_cam = ${glassIndex.toFixed(2)}` : `f = ${focalCm} cm`}
          </span>
        </div>

        {mode === 'prizma' ? (
          <svg
            viewBox="0 0 480 264"
            role="img"
            aria-label={`Işık prizmasında beyaz ışığın 6 renge ayrılması, cam indisi ${glassIndex}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-slate-950 dark:border-slate-800"
          >
            {/* Gelen Beyaz Işık */}
            <line x1="24" y1="158" x2="186" y2="120" stroke="#F8FAFC" strokeWidth="4.5" strokeLinecap="round" />
            <text x="42" y="132" className="fill-slate-200 text-[9.5px] font-semibold">
              Beyaz Işık
            </text>

            {/* Cam Eşkenar Prizma */}
            <polygon
              points="240,42 152,202 328,202"
              fill="#38BDF8"
              fillOpacity="0.18"
              stroke="#7DD3FC"
              strokeWidth="2.25"
            />

            {/* Kırılan 6 Renk Spektrumu (Kırmızı en az, Mor en çok sapar) */}
            {spectrum.map((band, idx) => {
              const exitY = 112 + idx * 7;
              const spread = (glassIndex - 1.3) * 75;
              const endY = 92 + idx * 14 + idx * (spread * 0.14);
              return (
                <g key={band.colorName}>
                  <line
                    x1="186"
                    y1="120"
                    x2="282"
                    y2={exitY}
                    className={band.strokeClass}
                    strokeWidth="2.2"
                    strokeOpacity="0.85"
                  />
                  <line
                    x1="282"
                    y1={exitY}
                    x2="432"
                    y2={Math.min(226, endY)}
                    className={band.strokeClass}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}

            <text x="438" y="95" className="fill-red-400 font-mono text-[8.5px] font-semibold">
              Kırmızı
            </text>
            <text
              x="438"
              y={Math.min(226, 92 + 5 * 14 + 5 * ((glassIndex - 1.3) * 75 * 0.14)) + 3}
              className="fill-violet-400 font-mono text-[8.5px] font-semibold"
            >
              Mor
            </text>
            <text x="240" y="246" textAnchor="middle" className="fill-slate-300 font-mono text-[9.5px]">
              Kırıcılık: n_mor ({spectrum[5].refractiveIndex}) &gt; n_kırmızı ({spectrum[0].refractiveIndex}) → En çok mor sapar
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 480 264"
            role="img"
            aria-label={`${mode === 'ince' ? 'İnce kenarlı' : 'Kalın kenarlı'} mercek optik tezgahı, ${lensMetrics.summaryLabel}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Asal Eksen */}
            <line x1="20" y1={ay} x2="460" y2={ay} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" strokeDasharray="5 3" />

            {/* Mercek Şekli */}
            {mode === 'ince' ? (
              <path
                d={`M ${lx} 36 Q ${lx + 18} ${ay} ${lx} 236 Q ${lx - 18} ${ay} ${lx} 36 Z`}
                className="fill-sky-100/70 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400"
                strokeWidth="2.25"
              />
            ) : (
              <path
                d={`M ${lx - 14} 36 L ${lx + 14} 36 Q ${lx + 4} ${ay} ${lx + 14} 236 L ${lx - 14} 236 Q ${lx - 4} ${ay} ${lx - 14} 36 Z`}
                className="fill-sky-100/70 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400"
                strokeWidth="2.25"
              />
            )}

            {/* İki Taraflı Odaklar F ve F' */}
            <circle cx={lx - fPx} cy={ay} r="3.5" className="fill-rose-600 dark:fill-rose-400" />
            <text x={lx - fPx} y={ay + 15} textAnchor="middle" className="fill-rose-700 font-mono text-[9px] font-bold dark:fill-rose-300">
              F
            </text>
            <circle cx={lx + fPx} cy={ay} r="3.5" className="fill-rose-600 dark:fill-rose-400" />
            <text x={lx + fPx} y={ay + 15} textAnchor="middle" className="fill-rose-700 font-mono text-[9px] font-bold dark:fill-rose-300">
              F&apos;
            </text>

            {/* Özel Işın 1: Asal eksene paralel -> Odaktan geçecek/uzantısı odaktan geçecek şekilde kırılır */}
            <line x1={objX} y1={ay - objH} x2={lx} y2={ay - objH} className="stroke-amber-500 dark:stroke-amber-400" strokeWidth="1.75" />
            {imgX !== null && imgH !== null && (
              <>
                <line
                  x1={lx}
                  y1={ay - objH}
                  x2={mode === 'ince' && !lensMetrics.isVirtual ? imgX : 450}
                  y2={
                    mode === 'ince' && !lensMetrics.isVirtual
                      ? ay - imgH
                      : ay - objH + ((ay - imgH - (ay - objH)) / Math.max(1, imgX - lx)) * (450 - lx)
                  }
                  className="stroke-amber-500/80 dark:stroke-amber-400/80"
                  strokeWidth="1.6"
                />
                {lensMetrics.isVirtual && (
                  <line
                    x1={lx}
                    y1={ay - objH}
                    x2={imgX}
                    y2={ay - imgH}
                    className="stroke-amber-500/65 dark:stroke-amber-400/65"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                  />
                )}
              </>
            )}

            {/* Özel Işın 2: Optik merkezden kırılmadan geçer */}
            {imgX !== null && imgH !== null && (
              <line
                x1={objX}
                y1={ay - objH}
                x2={lensMetrics.isVirtual ? 440 : imgX}
                y2={
                  lensMetrics.isVirtual
                    ? ay + ((ay - (ay - objH)) / Math.max(1, lx - objX)) * (440 - lx)
                    : ay - imgH
                }
                className="stroke-indigo-500/70 dark:stroke-indigo-400/70"
                strokeWidth="1.5"
              />
            )}

            {/* Cisim */}
            <line x1={objX} y1={ay} x2={objX} y2={ay - objH} className="stroke-indigo-700 dark:stroke-indigo-300" strokeWidth="3.5" />
            <polygon points={`${objX},${ay - objH - 6} ${objX - 5},${ay - objH + 3} ${objX + 5},${ay - objH + 3}`} className="fill-indigo-700 dark:fill-indigo-300" />
            <text x={objX} y={ay + 15} textAnchor="middle" className="fill-indigo-700 text-[9px] font-bold dark:fill-indigo-300">
              Cisim
            </text>

            {/* Görüntü */}
            {imgX !== null && imgH !== null && (
              <g>
                <line
                  x1={imgX}
                  y1={ay}
                  x2={imgX}
                  y2={ay - imgH}
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="3.25"
                  strokeDasharray={lensMetrics.isVirtual ? '5 3' : undefined}
                />
                <circle cx={imgX} cy={ay - imgH} r="3.5" className="fill-emerald-600 dark:fill-emerald-400" />
                <text
                  x={imgX}
                  y={imgH >= 0 ? ay + 15 : ay - 6}
                  textAnchor="middle"
                  className="fill-emerald-700 text-[9px] font-bold dark:fill-emerald-300"
                >
                  Görüntü
                </text>
              </g>
            )}

            <text x="240" y="250" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
              {lensMetrics.summaryLabel}
            </text>
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Optik Özet: </span>
          {mode === 'prizma'
            ? 'Beyaz ışık prizmada dalga boyuna göre farklı hızlarda kırılır; en küçük dalga boylu mor ışık en çok, kırmızı ışık en az sapar.'
            : 'İnce kenarlı mercek ışığı odakta toplar (büyüteç/hipermetrop), kalın kenarlı mercek ise ışığı dağıtır ve her zaman küçük, düz, sanal görüntü verir (miyop).'}
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Optik Eleman Seçici
            </p>
            <div className="flex flex-wrap gap-1.5">
              {BENCH_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  data-testid={`bench-${m.id}`}
                  onClick={() => setMode(m.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    mode === m.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {mode === 'prizma' ? (
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="prism-n-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                  Prizma Cam Kırıcılık İndisi (n)
                </label>
                <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                  {glassIndex.toFixed(2)}
                </span>
              </div>
              <input
                id="prism-n-slider"
                type="range"
                min={1.4}
                max={1.75}
                step={0.01}
                value={glassIndex}
                onChange={(e) => setGlassIndex(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
              />
            </div>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="lens-f-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                    Odak Uzaklığı (f)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                    {focalCm} cm
                  </span>
                </div>
                <input
                  id="lens-f-slider"
                  type="range"
                  min={15}
                  max={35}
                  step={5}
                  value={focalCm}
                  onChange={(e) => setFocalCm(Number(e.target.value))}
                  className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
                />
              </div>
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="lens-dc-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                    Cisim Uzaklığı (dc)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                    {objectDistCm} cm
                  </span>
                </div>
                <input
                  id="lens-dc-slider"
                  type="range"
                  min={10}
                  max={80}
                  step={5}
                  value={objectDistCm}
                  onChange={(e) => setObjectDistCm(Number(e.target.value))}
                  className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
                />
              </div>
            </>
          )}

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
                {mode === 'prizma' ? 'Kırmızı Sapma' : 'Görüntü Konumu (dg)'}
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {mode === 'prizma'
                  ? `${spectrum[0].deviationDeg}°`
                  : lensMetrics.imageDistanceCm === null
                    ? '∞'
                    : `${lensMetrics.imageDistanceCm} cm`}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                {mode === 'prizma' ? 'Mor Sapma' : 'Büyütme (m)'}
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {mode === 'prizma'
                  ? `${spectrum[5].deviationDeg}°`
                  : lensMetrics.magnification === null
                    ? '∞'
                    : `${lensMetrics.magnification}×`}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="prism-lens-mission-box"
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
                : `${Number(observedPrism) + Number(observedConverging) + Number(observedDiverging)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="font-semibold">Işık Prizması</strong>nda renk ayrımını inceleyin;
            ardından <strong className="font-semibold">İnce Kenarlı</strong> ve{' '}
            <strong className="font-semibold">Kalın Kenarlı</strong> mercek modlarını karşılaştırın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU3K4PrizmaMercekComponent;
