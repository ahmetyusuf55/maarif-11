import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FormulaRenderer } from '../../shared/components/FormulaRenderer';
import { computeUnitCircleMetrics, formatDegreeAsPi } from './trigo-math';

const ANGLE_PRESETS = [-210, 30, 45, 90, 150, 240, 315] as const;

export function DemoTrigoCircleComponent() {
  const [angleDeg, setAngleDeg] = useState<number>(30);
  const [unitMode, setUnitMode] = useState<'deg' | 'rad'>('deg');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    let frameId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setAngleDeg((prev) => {
        const next = prev + dt * 45;
        return next > 720 ? -720 : next;
      });
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying]);

  const roundedAngle = Math.round(angleDeg);
  const metrics = computeUnitCircleMetrics(roundedAngle);

  const radius = 100;
  const px = metrics.cos * radius;
  const py = -metrics.sin * radius; // SVG Y grows downward

  // Arc path for esas ölçü angle [0, 360)
  const arcRadius = 26;
  const arcEndX = Math.cos(metrics.esasOlcuRad) * arcRadius;
  const arcEndY = -Math.sin(metrics.esasOlcuRad) * arcRadius;
  const largeArcFlag = metrics.esasOlcuDeg > 180 ? 1 : 0;

  return (
    <div
      data-testid="demo-trigo-circle"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: İnteraktif SVG Birim Çember Sahnesi (60-70%) */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <svg
          viewBox="-150 -150 300 300"
          role="img"
          aria-label={`Birim çember üzerinde ${roundedAngle} derece açı, sinüs ${metrics.sin.toFixed(2)}, kosinüs ${metrics.cos.toFixed(2)}`}
          className="h-auto w-full max-w-[340px] select-none"
        >
          {/* Hafif ızgara */}
          <line
            x1="-140"
            y1="-100"
            x2="140"
            y2="-100"
            className="stroke-slate-200 dark:stroke-slate-800/70"
            strokeWidth="0.75"
            strokeDasharray="3 3"
          />
          <line
            x1="-140"
            y1="100"
            x2="140"
            y2="100"
            className="stroke-slate-200 dark:stroke-slate-800/70"
            strokeWidth="0.75"
            strokeDasharray="3 3"
          />
          <line
            x1="-100"
            y1="-140"
            x2="-100"
            y2="140"
            className="stroke-slate-200 dark:stroke-slate-800/70"
            strokeWidth="0.75"
            strokeDasharray="3 3"
          />
          <line
            x1="100"
            y1="-140"
            x2="100"
            y2="140"
            className="stroke-slate-200 dark:stroke-slate-800/70"
            strokeWidth="0.75"
            strokeDasharray="3 3"
          />

          {/* Koordinat Eksenleri */}
          <line
            x1="-140"
            y1="0"
            x2="140"
            y2="0"
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth="1.25"
          />
          <line
            x1="0"
            y1="-140"
            x2="0"
            y2="140"
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth="1.25"
          />

          {/* Eksen Etiketleri */}
          <text
            x="128"
            y="-6"
            className="fill-slate-500 text-[10px] font-medium dark:fill-slate-400"
          >
            cos
          </text>
          <text
            x="6"
            y="-128"
            className="fill-slate-500 text-[10px] font-medium dark:fill-slate-400"
          >
            sin
          </text>
          <text x="104" y="12" className="fill-slate-400 text-[9px] font-mono">
            1
          </text>
          <text x="-116" y="12" className="fill-slate-400 text-[9px] font-mono">
            -1
          </text>
          <text x="5" y="-103" className="fill-slate-400 text-[9px] font-mono">
            1
          </text>
          <text x="5" y="111" className="fill-slate-400 text-[9px] font-mono">
            -1
          </text>

          {/* Birim Çember */}
          <circle
            cx="0"
            cy="0"
            r={radius}
            fill="none"
            className="stroke-slate-700 dark:stroke-slate-300"
            strokeWidth="1.75"
          />

          {/* Esas Ölçü Yay Gösterimi */}
          {metrics.esasOlcuDeg > 0 && (
            <path
              d={`M ${arcRadius} 0 A ${arcRadius} ${arcRadius} 0 ${largeArcFlag} 0 ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`}
              fill="none"
              className="stroke-blue-500 dark:stroke-blue-400"
              strokeWidth="2"
            />
          )}

          {/* Kosinüs İzdüşümü (yatay x-ekseni) */}
          <line
            x1="0"
            y1="0"
            x2={px}
            y2="0"
            className="stroke-sky-600 dark:stroke-sky-400"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1={px}
            y1="0"
            x2={px}
            y2={py}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="2.5"
            strokeDasharray="4 2"
          />

          {/* Sinüs İzdüşümü (düşey y-ekseni) */}
          <line
            x1="0"
            y1="0"
            x2="0"
            y2={py}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="0"
            y1={py}
            x2={px}
            y2={py}
            className="stroke-sky-600/60 dark:stroke-sky-400/60"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />

          {/* Yarıçap Vektörü */}
          <line
            x1="0"
            y1="0"
            x2={px}
            y2={py}
            className="stroke-blue-600 dark:stroke-blue-400"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* P(cos θ, sin θ) Noktası */}
          <circle
            cx={px}
            cy={py}
            r="5.5"
            className="fill-blue-600 stroke-white dark:fill-blue-400 dark:stroke-slate-950"
            strokeWidth="2"
          />

          <text
            x={px >= 0 ? px + 8 : px - 38}
            y={py >= 0 ? py + 14 : py - 8}
            className="fill-slate-800 text-[10px] font-semibold font-mono dark:fill-slate-100"
          >
            P(θ)
          </text>
        </svg>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-4 rounded-full bg-sky-600 dark:bg-sky-400" aria-hidden="true" />
            <span>cos(θ) yatay izdüşüm</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-4 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
            <span>sin(θ) düşey izdüşüm</span>
          </span>
        </div>
      </div>

      {/* Sağ Bölge: Kontrol ve Canlı Ölçüm Paneli */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-5">
          {/* Açı Sürgüsü */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="trigo-angle-slider"
                className="text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                Yönlü Açı (θ)
              </label>
              <span
                data-testid="trigo-angle-value"
                className="font-mono text-sm font-semibold tabular-nums text-blue-700 dark:text-blue-300"
              >
                {unitMode === 'deg'
                  ? `${roundedAngle}°`
                  : `${formatDegreeAsPi(roundedAngle)} rad`}
              </span>
            </div>
            <input
              id="trigo-angle-slider"
              type="range"
              min={-720}
              max={720}
              step={1}
              value={roundedAngle}
              onChange={(e) => {
                setIsPlaying(false);
                setAngleDeg(Number(e.target.value));
              }}
              className="mt-2.5 w-full accent-blue-600 dark:accent-blue-400"
            />
            <div className="mt-1 flex justify-between text-[11px] font-mono tabular-nums text-slate-400">
              <span>-720°</span>
              <span>0°</span>
              <span>+720°</span>
            </div>
          </div>

          {/* Oynat / Birim / Sıfırla Kontrolleri */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Duraklat</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tur Animasyonu</span>
                </>
              )}
            </button>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setUnitMode('deg')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  unitMode === 'deg'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Derece
              </button>
              <button
                type="button"
                onClick={() => setUnitMode('rad')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  unitMode === 'rad'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Radyan
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setAngleDeg(30);
              }}
              aria-label="Açıyı sıfırla"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>

          {/* Hızlı Açı Önayarları */}
          <div>
            <p className="mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              Özel Açılar
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ANGLE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setAngleDeg(preset);
                  }}
                  className={`rounded-md border px-2 py-1 font-mono text-xs tabular-nums transition-colors ${
                    roundedAngle === preset
                      ? 'border-blue-500 bg-blue-50 font-semibold text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {preset}°
                </button>
              ))}
            </div>
          </div>

          {/* Canlı Hesaplama Tablosu */}
          <dl className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Esas Ölçü (α)</dt>
              <dd
                data-testid="trigo-esas-olcu"
                className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100"
              >
                {metrics.esasOlcuDeg}° ({formatDegreeAsPi(metrics.esasOlcuDeg)})
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Konum / Bölge</dt>
              <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {metrics.quadrantLabel}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">sin(θ)</dt>
              <dd
                data-testid="trigo-sin-value"
                className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300"
              >
                {metrics.sin.toFixed(3)}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">cos(θ)</dt>
              <dd
                data-testid="trigo-cos-value"
                className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-sky-700 dark:text-sky-300"
              >
                {metrics.cos.toFixed(3)}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">tan(θ)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {metrics.tan === null ? 'Tanımsız' : metrics.tan.toFixed(3)}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">cot(θ)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {metrics.cot === null ? 'Tanımsız' : metrics.cot.toFixed(3)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
          <FormulaRenderer
            latex={`\\sin^2(${metrics.esasOlcuDeg}^\\circ) + \\cos^2(${metrics.esasOlcuDeg}^\\circ) = ${(metrics.sin ** 2 + metrics.cos ** 2).toFixed(2)}`}
          />
        </div>
      </div>
    </div>
  );
}

export default DemoTrigoCircleComponent;
