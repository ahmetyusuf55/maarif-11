import {
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeUnitCircleWave,
  isUnitCircleMissionComplete,
} from './mat-t2-t3-math';

export function MatT3K1BirimCemberDalgaComponent() {
  const [angleDeg, setAngleDeg] = useState<number>(30);

  const [observedQ1, setObservedQ1] = useState<boolean>(true);
  const [observedQ3, setObservedQ3] = useState<boolean>(false);

  const metrics = useMemo(() => computeUnitCircleWave(angleDeg), [angleDeg]);

  useEffect(() => {
    if (angleDeg > 0 && angleDeg < 90) setObservedQ1(true);
    if (angleDeg > 180 && angleDeg < 270) setObservedQ3(true);
  }, [angleDeg]);

  const missionDone = isUnitCircleMissionComplete(observedQ1, observedQ3);

  const handleReset = () => {
    setAngleDeg(30);
    setObservedQ1(true);
    setObservedQ3(false);
  };

  // Unit circle at (104, 130), radius 70; sine wave from x=214..454
  const cx = 104;
  const cy = 130;
  const r = 70;
  const rad = (angleDeg * Math.PI) / 180;
  const px = cx + r * Math.cos(rad);
  const py = cy - r * Math.sin(rad);

  const waveStartX = 214;
  const waveWidth = 240;
  const waveX = waveStartX + (angleDeg / 360) * waveWidth;

  const sinWavePts = useMemo(() => {
    const pts: string[] = [];
    for (let deg = 0; deg <= 360; deg += 6) {
      const x = waveStartX + (deg / 360) * waveWidth;
      const y = cy - r * Math.sin((deg * Math.PI) / 180);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <div
      data-testid="sim-mat-birim-cember-dalga"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Compass className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Birim Çember & Sinüs Dalgası</span>
          </div>
          <span
            data-testid="uc-quadrant-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300"
          >
            θ = {angleDeg}° · {metrics.quadrant}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Birim çember ve sinüs dalgası, açı ${angleDeg} derece, sin ${metrics.sinVal}, cos ${metrics.cosVal}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Birim Çember Eksenleri */}
          <line x1="22" y1={cy} x2="186" y2={cy} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.25" />
          <line x1={cx} y1="44" x2={cx} y2="216" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.25" />
          <circle cx={cx} cy={cy} r={r} fill="none" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.75" />

          {/* cos (yatay) ve sin (dikey) bileşenleri */}
          <line x1={cx} y1={cy} x2={px} y2={cy} className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="3" />
          <line x1={px} y1={cy} x2={px} y2={py} className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="3" />
          <line x1={cx} y1={cy} x2={px} y2={py} className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2" />

          {/* Yatay İzdüşüm Çizgisi (Çemberden Sinüs Dalgasına) */}
          <line x1={px} y1={py} x2={waveX} y2={py} className="stroke-rose-500/70" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Sinüs Dalgası Eksenleri */}
          <line x1={waveStartX} y1="44" x2={waveStartX} y2="216" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1={waveStartX} y1={cy} x2={waveStartX + waveWidth + 8} y2={cy} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.25" />
          <text x={waveStartX + waveWidth / 2} y="34" textAnchor="middle" className="fill-rose-700 font-mono text-[9.5px] font-bold dark:fill-rose-300">
            y = sin(θ) Dalgası [0°, 360°]
          </text>
          <text x={waveStartX + waveWidth / 2} y="220" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
            180° (π)
          </text>
          <text x={waveStartX + waveWidth} y="220" textAnchor="end" className="fill-slate-500 font-mono text-[8.5px]">
            360° (2π)
          </text>

          {/* Sinüs Eğrisi */}
          <polyline
            fill="none"
            points={sinWavePts}
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Noktalar */}
          <circle cx={px} cy={py} r="5.5" className="fill-indigo-600 stroke-white dark:fill-indigo-400 dark:stroke-slate-900" strokeWidth="2" />
          <circle cx={waveX} cy={py} r="5.5" className="fill-rose-600 stroke-white dark:fill-rose-400 dark:stroke-slate-900" strokeWidth="2" />

          <text x="240" y="248" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-300">
            P(cos {angleDeg}°, sin {angleDeg}°) = ({metrics.cosVal}, {metrics.sinVal}) · tan θ = {metrics.tanVal ?? 'Tanımsız'}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Trigonometrik İzdüşüm: </span>
          Birim çember üzerindeki noktanın apsisi <span className="font-mono font-semibold text-sky-700 dark:text-sky-300">cos(θ)</span>,
          ordinatı <span className="font-mono font-semibold text-rose-700 dark:text-rose-300">sin(θ)</span> değeridir;
          nokta döndükçe ordinatın izi sinüs dalgasını oluşturur.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="uc-angle-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Merkez Açı (θ)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {angleDeg}° ({metrics.radianLabel})
              </span>
            </div>
            <input
              id="uc-angle-slider"
              type="range"
              min={0}
              max={360}
              step={5}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[30, 135, 225, 315].map((deg) => (
              <button
                key={deg}
                type="button"
                data-testid={`uc-deg-${deg}`}
                onClick={() => setAngleDeg(deg)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 ${
                  angleDeg === deg
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {deg}°
              </button>
            ))}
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">sin(θ)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {metrics.sinVal}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">cos(θ)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {metrics.cosVal}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="uc-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Number(observedQ1) + Number(observedQ3)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            I. Bölge açısını inceledikten sonra açıyı <strong className="font-semibold">III. Bölgeye</strong>{' '}
            (ör. <span className="font-mono font-semibold">225°</span>) getirerek hem sin hem cos
            değerlerinin negatif olduğunu doğrulayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT3K1BirimCemberDalgaComponent;
