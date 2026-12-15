import {
  CheckCircle2,
  Gauge,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeFrictionMetrics,
  isFrictionMissionComplete,
  SURFACE_SPECS,
  type SurfaceTypeId,
} from './fizik-u1-u2-math';

const SURFACE_LIST: readonly SurfaceTypeId[] = ['buz', 'ahsap', 'kaucuk'];

export function FizU1K4SurtunmeComponent() {
  const [surfaceId, setSurfaceId] = useState<SurfaceTypeId>('ahsap');
  const [massKg, setMassKg] = useState<number>(10);
  const [appliedForceN, setAppliedForceN] = useState<number>(25);

  const [observedStatic, setObservedStatic] = useState<boolean>(true);
  const [observedKinetic, setObservedKinetic] = useState<boolean>(false);
  const [switchedSurface, setSwitchedSurface] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeFrictionMetrics(surfaceId, massKg, appliedForceN, 10),
    [surfaceId, massKg, appliedForceN],
  );

  useEffect(() => {
    if (metrics.regime === 'statik' && appliedForceN > 0) setObservedStatic(true);
    if (metrics.regime === 'kinetik') setObservedKinetic(true);
    if (surfaceId !== 'ahsap') setSwitchedSurface(true);
  }, [metrics.regime, appliedForceN, surfaceId]);

  const missionDone = isFrictionMissionComplete(
    observedStatic,
    observedKinetic,
    switchedSurface,
  );

  const handleReset = () => {
    setSurfaceId('ahsap');
    setMassKg(10);
    setAppliedForceN(25);
    setObservedStatic(true);
    setObservedKinetic(false);
    setSwitchedSurface(false);
  };

  // Friction vs Applied Force graph (F: 0..140 N -> x: 56..444, fs: 0..130 N -> y: 214..42)
  const maxF = 140;
  const maxFs = 130;
  const mapX = (f: number) => 56 + (Math.min(maxF, f) / maxF) * 388;
  const mapY = (fs: number) => 214 - (Math.min(maxFs, fs) / maxFs) * 172;

  const peakX = mapX(metrics.maxStaticN);
  const peakY = mapY(metrics.maxStaticN);
  const kinY = mapY(metrics.kineticN);
  const curX = mapX(appliedForceN);
  const curY = mapY(metrics.activeFrictionN);
  const spec = SURFACE_SPECS[surfaceId];

  return (
    <div
      data-testid="sim-fiz-surtunme"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Canlı Statik-Kinetik Sürtünme Grafiği */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Gauge className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Sürtünme Kuvveti (f_s) – Uygulanan Kuvvet (F) Grafiği</span>
          </div>
          <span
            data-testid="friction-regime-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold ${
              metrics.regime === 'kinetik'
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-amber-700 dark:text-amber-300'
            }`}
          >
            {metrics.regime === 'kinetik' ? 'Kinetik (Kayıyor)' : 'Statik (Duruyor)'}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Statik ve kinetik sürtünme grafiği, yüzey ${spec.label}, uygulanan kuvvet ${appliedForceN} N, sürtünme ${metrics.activeFrictionN} N`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Yatay ızgara */}
          {[0, 30, 60, 90, 120].map((v) => {
            const y = mapY(v);
            return (
              <g key={v}>
                <line x1="56" y1={y} x2="444" y2={y} className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="1" />
                <text x="50" y={y + 3} textAnchor="end" className="fill-slate-400 font-mono text-[8.5px]">
                  {v}
                </text>
              </g>
            );
          })}

          {/* Eksenler */}
          <line x1="56" y1="36" x2="56" y2="214" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="56" y1="214" x2="448" y2="214" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="52" y="26" textAnchor="end" className="fill-slate-600 font-mono text-[8.5px] font-semibold dark:fill-slate-300">
            f_s (N)
          </text>
          <text x="448" y="232" textAnchor="end" className="fill-slate-600 font-mono text-[8.5px] font-semibold dark:fill-slate-300">
            Uygulanan Kuvvet F (N)
          </text>

          {/* Statik / Kinetik Bölge Ayırıcısı */}
          <line
            x1={peakX}
            y1="38"
            x2={peakX}
            y2="214"
            className="stroke-amber-400/80 dark:stroke-amber-500/70"
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />

          {/* Statik Eğim (0 -> fs_max) */}
          <line
            x1={mapX(0)}
            y1={mapY(0)}
            x2={peakX}
            y2={peakY}
            className="stroke-amber-600 dark:stroke-amber-400"
            strokeWidth="2.75"
            strokeLinecap="round"
          />

          {/* Kırılma Düşüşü (fs_max -> fk) */}
          <line
            x1={peakX}
            y1={peakY}
            x2={peakX}
            y2={kinY}
            className="stroke-rose-500 dark:stroke-rose-400"
            strokeWidth="2"
            strokeDasharray="3 2"
          />

          {/* Sabit Kinetik Plato (fk) */}
          <line
            x1={peakX}
            y1={kinY}
            x2={mapX(maxF)}
            y2={kinY}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="2.75"
            strokeLinecap="round"
          />

          {/* Tepe ve Plato Etiketleri */}
          <text
            x={Math.min(390, peakX + 6)}
            y={Math.max(48, peakY - 6)}
            className="fill-amber-700 font-mono text-[9px] font-semibold dark:fill-amber-300"
          >
            f_s,max = {metrics.maxStaticN} N
          </text>
          <text
            x="440"
            y={kinY - 6}
            textAnchor="end"
            className="fill-emerald-700 font-mono text-[9px] font-semibold dark:fill-emerald-300"
          >
            f_k = {metrics.kineticN} N
          </text>

          {/* Canlı Çalışma Noktası */}
          <circle
            cx={curX}
            cy={curY}
            r="6"
            className={
              metrics.regime === 'kinetik'
                ? 'fill-emerald-600 stroke-white dark:fill-emerald-400 dark:stroke-slate-900'
                : 'fill-amber-600 stroke-white dark:fill-amber-400 dark:stroke-slate-900'
            }
            strokeWidth="2"
          />

          {/* Alt Durum Etiketi */}
          <text x="64" y="249" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-300">
            Yüzey: {spec.label} (μs={spec.muStatic}, μk={spec.muKinetic}) · N={metrics.normalN} N
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Kritik Kural: </span>
          Cisim hareketsizken statik sürtünme her zaman uygulanan kuvvete eşittir (
          <span className="font-mono font-semibold">f_s = F</span>). Ancak{' '}
          <span className="font-mono font-semibold">F &gt; f_s,max</span> olduğunda kırılma gerçekleşir
          ve daha küçük sabit kinetik sürtünme (<span className="font-mono font-semibold">f_k</span>)
          devreye girer.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Yüzey Türü (μs / μk)
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {SURFACE_LIST.map((sid) => {
                const s = SURFACE_SPECS[sid];
                return (
                  <button
                    key={sid}
                    type="button"
                    data-testid={`surface-${sid}`}
                    onClick={() => setSurfaceId(sid)}
                    className={`rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      surfaceId === sid
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="fric-mass-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Cismin Kütlesi (m)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {massKg} kg
              </span>
            </div>
            <input
              id="fric-mass-slider"
              type="range"
              min={2}
              max={15}
              step={1}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="fric-force-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                İtme Kuvveti (F)
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {appliedForceN} N
              </span>
            </div>
            <input
              id="fric-force-slider"
              type="range"
              min={0}
              max={140}
              step={5}
              value={appliedForceN}
              onChange={(e) => setAppliedForceN(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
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
                Anlık Sürtünme (f_s)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                {metrics.activeFrictionN} N
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Blok İvmesi (a)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.accelerationMs2.toFixed(2)} m/s²
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="friction-mission-box"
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
                : `${Number(observedStatic) + Number(observedKinetic) + Number(switchedSurface)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            İtme kuvvetini artırarak <strong className="font-semibold">statik eşiği</strong> aşıp
            kinetik bölgeye geçin ve <strong className="font-semibold">Buz</strong> veya{' '}
            <strong className="font-semibold">Kauçuk</strong> yüzeyle sürtünme değişimini kıyaslayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU1K4SurtunmeComponent;
