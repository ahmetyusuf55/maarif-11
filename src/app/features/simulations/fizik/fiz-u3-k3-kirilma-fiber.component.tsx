import {
  Cable,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Waves,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeRefractionMetrics,
  isRefractionMissionComplete,
} from './fizik-u2-u3-math';

type OpticalMode = 'snell' | 'fiber';

export function FizU3K3KirilmaFiberComponent() {
  const [mode, setMode] = useState<OpticalMode>('snell');
  const [n1, setN1] = useState<number>(1.5); // Cam
  const [n2, setN2] = useState<number>(1.0); // Hava
  const [incidenceDeg, setIncidenceDeg] = useState<number>(30);

  const [observedTir, setObservedTir] = useState<boolean>(false);
  const [observedFiber, setObservedFiber] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeRefractionMetrics(n1, n2, incidenceDeg),
    [n1, n2, incidenceDeg],
  );

  useEffect(() => {
    if (metrics.isTotalInternalReflection) setObservedTir(true);
    if (mode === 'fiber') setObservedFiber(true);
  }, [metrics.isTotalInternalReflection, mode]);

  const missionDone = isRefractionMissionComplete(observedTir, observedFiber);

  const handleReset = () => {
    setMode('snell');
    setN1(1.5);
    setN2(1.0);
    setIncidenceDeg(30);
    setObservedTir(false);
    setObservedFiber(false);
  };

  // Snell diagram: interface at y=132, normal at x=240
  const cx = 240;
  const cy = 132;
  const rayLen = 104;
  const rad1 = (incidenceDeg * Math.PI) / 180;
  // Incident ray coming from top-left toward (cx, cy)
  const inX = cx - rayLen * Math.sin(rad1);
  const inY = cy - rayLen * Math.cos(rad1);
  // Reflected ray toward top-right
  const refX = cx + rayLen * Math.sin(rad1);
  const refY = cy - rayLen * Math.cos(rad1);
  // Refracted ray toward bottom-right
  const rad2 =
    metrics.refractedAngleDeg !== null
      ? (metrics.refractedAngleDeg * Math.PI) / 180
      : 0;
  const outX = cx + rayLen * Math.sin(rad2);
  const outY = cy + rayLen * Math.cos(rad2);

  return (
    <div
      data-testid="sim-fiz-kirilma-fiber"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-snell"
              onClick={() => setMode('snell')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'snell'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Waves className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Snell &amp; Tam Yansıma</span>
            </button>
            <button
              type="button"
              data-testid="tab-fiber"
              onClick={() => setMode('fiber')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'fiber'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Cable className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Fiber Optik Kablo</span>
            </button>
          </div>
          <span
            data-testid="refraction-status-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold ${
              metrics.isTotalInternalReflection
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-indigo-700 dark:text-indigo-300'
            }`}
          >
            {metrics.isTotalInternalReflection
              ? 'Tam Yansıma'
              : `θ₂ = ${metrics.refractedAngleDeg}°`}
          </span>
        </div>

        {mode === 'snell' ? (
          <svg
            viewBox="0 0 480 264"
            role="img"
            aria-label={`Snell kırılma ve tam yansıma laboratuvarı, ${metrics.statusLabel}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Üst Ortam (n1) */}
            <rect
              x="0"
              y="0"
              width="480"
              height={cy}
              className="fill-sky-100/55 dark:fill-sky-950/45"
            />
            {/* Alt Ortam (n2) */}
            <rect
              x="0"
              y={cy}
              width="480"
              height={264 - cy}
              className="fill-indigo-50/40 dark:fill-slate-900"
            />
            <line x1="0" y1={cy} x2="480" y2={cy} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.75" />

            {/* Normal Çizgisi */}
            <line x1={cx} y1="22" x2={cx} y2="236" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.25" strokeDasharray="5 3" />
            <text x={cx + 6} y="34" className="fill-slate-500 font-mono text-[8.5px] font-semibold">
              Normal (N)
            </text>

            <text x="16" y="26" className="fill-sky-800 font-mono text-[9.5px] font-bold dark:fill-sky-300">
              Ortam 1: n₁ = {n1.toFixed(2)}
            </text>
            <text x="16" y="152" className="fill-indigo-800 font-mono text-[9.5px] font-bold dark:fill-indigo-300">
              Ortam 2: n₂ = {n2.toFixed(2)}
            </text>

            {/* Gelen Lazer Işını */}
            <line x1={inX} y1={inY} x2={cx} y2={cy} className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="3" strokeLinecap="round" />
            <text x={inX - 4} y={inY + 14} textAnchor="end" className="fill-rose-700 font-mono text-[9px] font-semibold dark:fill-rose-300">
              θ₁ = {incidenceDeg}°
            </text>

            {/* Yansıyan Işın (Tam yansımada parlak kalın, kırılmada zayıf) */}
            <line
              x1={cx}
              y1={cy}
              x2={refX}
              y2={refY}
              className={
                metrics.isTotalInternalReflection
                  ? 'stroke-emerald-600 dark:stroke-emerald-400'
                  : 'stroke-rose-400/45 dark:stroke-rose-400/35'
              }
              strokeWidth={metrics.isTotalInternalReflection ? 3.25 : 1.5}
              strokeDasharray={metrics.isTotalInternalReflection ? undefined : '4 3'}
            />
            {metrics.isTotalInternalReflection && (
              <text x={refX + 6} y={refY + 14} className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300">
                Tam Yansıma!
              </text>
            )}

            {/* Kırılan Işın (yalnızca tam yansıma yoksa) */}
            {!metrics.isTotalInternalReflection && (
              <>
                <line x1={cx} y1={cy} x2={outX} y2={outY} className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="3" strokeLinecap="round" />
                <text x={outX + 6} y={outY - 4} className="fill-amber-700 font-mono text-[9.5px] font-semibold dark:fill-amber-300">
                  θ₂ = {metrics.refractedAngleDeg}°
                </text>
              </>
            )}

            <text x="240" y="250" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
              {metrics.statusLabel}
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 480 264"
            role="img"
            aria-label="Fiber optik kablo çekirdeği içinde tam yansıma ile ilerleyen veri ışını"
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Dış Kılıf (Cladding n = 1.40) */}
            <rect
              x="28"
              y="62"
              width="424"
              height="128"
              rx="18"
              className="fill-slate-200 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600"
              strokeWidth="2"
            />
            {/* Cam Çekirdek (Core n = 1.52) */}
            <rect
              x="28"
              y="88"
              width="424"
              height="76"
              rx="8"
              className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/70 dark:stroke-sky-400"
              strokeWidth="2"
            />

            {/* Tam Yansıma Zikzak Veri Işını */}
            <polyline
              fill="none"
              points="36,126 106,90 184,162 262,90 340,162 418,90 446,118"
              className="stroke-emerald-600 dark:stroke-emerald-400"
              strokeWidth="3.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {[
              { x: 106, y: 90 },
              { x: 184, y: 162 },
              { x: 262, y: 90 },
              { x: 340, y: 162 },
              { x: 418, y: 90 },
            ].map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="4" className="fill-amber-400 stroke-emerald-700" strokeWidth="1.5" />
            ))}

            <text x="240" y="46" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold dark:fill-slate-300">
              Dış Kılıf (n_kılıf = 1.40) &lt; Cam Çekirdek (n_çekirdek = 1.52)
            </text>
            <text x="240" y="216" textAnchor="middle" className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">
              Işık sinyali sınır açısından büyük çarparak kayıpsız tam yansımayla iletilir!
            </text>
            <text x="240" y="238" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">
              θ_sınır = arcsin(1.40 / 1.52) = 67.1° · Işık hızıyla veri iletimi
            </text>
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Snell ve Tam Yansıma: </span>
          Işık çok yoğun ortamdan az yoğun ortama (<span className="font-mono">n₁ &gt; n₂</span>)
          sınır açısından büyük açıyla geldiğinde ikinci ortama geçemez ve tamamen geri yansır.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="snell-n1-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Üst Ortam İndisi (n₁)
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {n1.toFixed(2)}
              </span>
            </div>
            <input
              id="snell-n1-slider"
              type="range"
              min={1.0}
              max={2.0}
              step={0.05}
              value={n1}
              onChange={(e) => setN1(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="snell-n2-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Alt Ortam İndisi (n₂)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {n2.toFixed(2)}
              </span>
            </div>
            <input
              id="snell-n2-slider"
              type="range"
              min={1.0}
              max={2.0}
              step={0.05}
              value={n2}
              onChange={(e) => setN2(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="snell-angle-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Lazer Gelme Açısı (θ₁)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {incidenceDeg}°
              </span>
            </div>
            <input
              id="snell-angle-slider"
              type="range"
              min={5}
              max={80}
              step={1}
              value={incidenceDeg}
              onChange={(e) => setIncidenceDeg(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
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
                Sınır Açısı (θ_sınır)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.criticalAngleDeg === null ? 'Yok (n₁ ≤ n₂)' : `${metrics.criticalAngleDeg}°`}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Görünür Derinlik Oranı
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.apparentDepthRatio}× h
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="refraction-mission-box"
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
                : `${Number(observedTir) + Number(observedFiber)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Gelme açısını sınır açısının (<span className="font-mono font-semibold">41.8°</span>)
            üzerine çıkararak <strong className="font-semibold">Tam Yansıma</strong> oluşturun ve{' '}
            <strong className="font-semibold">Fiber Optik Kablo</strong> sekmesini inceleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU3K3KirilmaFiberComponent;
