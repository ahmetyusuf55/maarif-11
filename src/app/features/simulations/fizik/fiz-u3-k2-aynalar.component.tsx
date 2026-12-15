import {
  CheckCircle2,
  FlipHorizontal2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeMirrorImage,
  isMirrorMissionComplete,
  type MirrorTypeId,
} from './fizik-u2-u3-math';

const MIRROR_OPTIONS: readonly { id: MirrorTypeId; label: string }[] = [
  { id: 'duzlem', label: 'Düzlem Ayna' },
  { id: 'cukur', label: 'Çukur Ayna' },
  { id: 'tumsek', label: 'Tümsek Ayna' },
];

export function FizU3K2AynalarComponent() {
  const [mirrorType, setMirrorType] = useState<MirrorTypeId>('cukur');
  const [focalCm, setFocalCm] = useState<number>(30);
  const [objectDistCm, setObjectDistCm] = useState<number>(50);

  const [observedConcaveVirtual, setObservedConcaveVirtual] = useState<boolean>(false);
  const [observedConvex, setObservedConvex] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeMirrorImage(mirrorType, focalCm, objectDistCm),
    [mirrorType, focalCm, objectDistCm],
  );

  useEffect(() => {
    if (mirrorType === 'cukur' && metrics.isVirtual) setObservedConcaveVirtual(true);
    if (mirrorType === 'tumsek') setObservedConvex(true);
  }, [mirrorType, metrics.isVirtual]);

  const missionDone = isMirrorMissionComplete(observedConcaveVirtual, observedConvex);

  const handleReset = () => {
    setMirrorType('cukur');
    setFocalCm(30);
    setObjectDistCm(50);
    setObservedConcaveVirtual(false);
    setObservedConvex(false);
  };

  // Mirror vertex at x=280, optical axis y=144. Scale: 2.2 px per cm
  const vx = 280;
  const ay = 144;
  const scale = 2.1;
  const objH = 38;
  const objX = vx - Math.min(230, objectDistCm * scale);
  const focusX = mirrorType === 'tumsek' ? vx + focalCm * scale : vx - focalCm * scale;

  const imgX =
    metrics.imageDistanceCm !== null
      ? Math.max(30, Math.min(450, vx - metrics.imageDistanceCm * scale))
      : null;
  const imgH =
    metrics.magnification !== null
      ? Math.max(-88, Math.min(88, objH * metrics.magnification))
      : null;

  return (
    <div
      data-testid="sim-fiz-aynalar"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Optik Eksen ve Özel Işın İzleme Masası */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <FlipHorizontal2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Düzlem ve Küresel Ayna Işın İzleme Masası</span>
          </div>
          <span
            data-testid="mirror-type-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300"
          >
            {metrics.atInfinity ? 'Görüntü Sonsuzda' : metrics.isVirtual ? 'Sanal Görüntü' : 'Gerçek Görüntü'}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Ayna ışın izleme diyagramı, tür ${mirrorType}, ${metrics.summaryLabel}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Asal Eksen */}
          <line x1="20" y1={ay} x2="460" y2={ay} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" strokeDasharray="5 3" />

          {/* Ayna Yüzeyi */}
          {mirrorType === 'duzlem' ? (
            <line x1={vx} y1="36" x2={vx} y2="236" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="4" />
          ) : mirrorType === 'cukur' ? (
            <path d={`M ${vx - 12} 36 Q ${vx + 14} ${ay} ${vx - 12} 236`} fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="4" />
          ) : (
            <path d={`M ${vx + 12} 36 Q ${vx - 14} ${ay} ${vx + 12} 236`} fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="4" />
          )}

          {/* Odak Noktası F (Küresel aynalarda) */}
          {mirrorType !== 'duzlem' && (
            <g>
              <circle cx={focusX} cy={ay} r="3.5" className="fill-rose-600 dark:fill-rose-400" />
              <text x={focusX} y={ay + 15} textAnchor="middle" className="fill-rose-700 font-mono text-[9.5px] font-bold dark:fill-rose-300">
                F
              </text>
            </g>
          )}

          {/* Özel Işın 1: Asal eksene paralel -> Aynadan yansıma */}
          <line
            x1={objX}
            y1={ay - objH}
            x2={vx}
            y2={ay - objH}
            className="stroke-amber-500 dark:stroke-amber-400"
            strokeWidth="1.75"
          />
          {imgX !== null && imgH !== null && (
            <>
              <line
                x1={vx}
                y1={ay - objH}
                x2={metrics.isVirtual ? Math.max(24, vx - 180) : imgX}
                y2={
                  metrics.isVirtual
                    ? ay - objH - ((ay - imgH - (ay - objH)) / Math.max(1, imgX - vx)) * 180
                    : ay - imgH
                }
                className="stroke-amber-500/80 dark:stroke-amber-400/80"
                strokeWidth="1.6"
              />
              {metrics.isVirtual && (
                <line
                  x1={vx}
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

          {/* Özel Işın 2: Tepe noktasına gelen -> Eşit açıyla yansıyan */}
          <line
            x1={objX}
            y1={ay - objH}
            x2={vx}
            y2={ay}
            className="stroke-indigo-500/75 dark:stroke-indigo-400/75"
            strokeWidth="1.5"
          />
          {imgX !== null && imgH !== null && (
            <line
              x1={vx}
              y1={ay}
              x2={imgX}
              y2={ay - imgH}
              className="stroke-indigo-500/65 dark:stroke-indigo-400/65"
              strokeWidth="1.4"
              strokeDasharray={metrics.isVirtual ? '4 3' : undefined}
            />
          )}

          {/* Cisim Oku */}
          <line x1={objX} y1={ay} x2={objX} y2={ay - objH} className="stroke-indigo-700 dark:stroke-indigo-300" strokeWidth="3.5" />
          <polygon points={`${objX},${ay - objH - 6} ${objX - 5},${ay - objH + 3} ${objX + 5},${ay - objH + 3}`} className="fill-indigo-700 dark:fill-indigo-300" />
          <text x={objX} y={ay + 15} textAnchor="middle" className="fill-indigo-700 text-[9px] font-bold dark:fill-indigo-300">
            Cisim
          </text>

          {/* Görüntü Oku */}
          {imgX !== null && imgH !== null && (
            <g>
              <line
                x1={imgX}
                y1={ay}
                x2={imgX}
                y2={ay - imgH}
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="3.25"
                strokeDasharray={metrics.isVirtual ? '5 3' : undefined}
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
            {metrics.summaryLabel}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Optik Kural: </span>
          Tümsek aynalar her konumda daha geniş görüş alanı veren <strong className="font-semibold">küçük, düz ve sanal</strong>{' '}
          görüntü oluştururken; çukur ayna yalnızca cisim odak içindeyken (
          <span className="font-mono font-semibold">dc &lt; f</span>) dev sanal görüntü verir.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Ayna Türü
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MIRROR_OPTIONS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  data-testid={`mirror-${m.id}`}
                  onClick={() => setMirrorType(m.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    mirrorType === m.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {mirrorType !== 'duzlem' && (
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="mirror-f-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                  Odak Uzaklığı (f)
                </label>
                <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                  {focalCm} cm
                </span>
              </div>
              <input
                id="mirror-f-slider"
                type="range"
                min={15}
                max={40}
                step={5}
                value={focalCm}
                onChange={(e) => setFocalCm(Number(e.target.value))}
                className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="mirror-dc-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Cisim Uzaklığı (dc)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {objectDistCm} cm
              </span>
            </div>
            <input
              id="mirror-dc-slider"
              type="range"
              min={10}
              max={90}
              step={5}
              value={objectDistCm}
              onChange={(e) => setObjectDistCm(Number(e.target.value))}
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
                Görüntü Konumu (dg)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.imageDistanceCm === null ? '∞' : `${metrics.imageDistanceCm} cm`}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Büyütme Oranı (m)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.magnification === null ? '∞' : `${metrics.magnification}×`}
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
              {missionDone
                ? 'Görev Tamamlandı'
                : `${Number(observedConcaveVirtual) + Number(observedConvex)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="font-semibold">Çukur Ayna</strong>da cismi odak içine (
            <span className="font-mono font-semibold">dc &lt; f</span>) getirip sanal dev görüntüyü
            oluşturun; ardından <strong className="font-semibold">Tümsek Ayna</strong>ya geçin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU3K2AynalarComponent;
