import {
  CheckCircle2,
  MoveUpRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeNewtonIncline,
  isNewtonMissionComplete,
} from './fizik-u1-u2-math';

export function FizU1K3NewtonScdComponent() {
  const [massKg, setMassKg] = useState<number>(8);
  const [inclineDeg, setInclineDeg] = useState<number>(20);
  const [appliedForceN, setAppliedForceN] = useState<number>(30);
  const [showComponents, setShowComponents] = useState<boolean>(true);

  const [observedSteep, setObservedSteep] = useState<boolean>(false);
  const [observedUpwardAccel, setObservedUpwardAccel] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeNewtonIncline(massKg, inclineDeg, appliedForceN, 10),
    [massKg, inclineDeg, appliedForceN],
  );

  useEffect(() => {
    if (inclineDeg >= 30) setObservedSteep(true);
    if (metrics.accelerationMs2 > 0.5) setObservedUpwardAccel(true);
  }, [inclineDeg, metrics.accelerationMs2]);

  const missionDone = isNewtonMissionComplete(observedSteep, observedUpwardAccel);

  const handleReset = () => {
    setMassKg(8);
    setInclineDeg(20);
    setAppliedForceN(30);
    setShowComponents(true);
    setObservedSteep(false);
    setObservedUpwardAccel(false);
  };

  // Incline visual geometry anchored at bottom-left (70, 224)
  const rad = (inclineDeg * Math.PI) / 180;
  const baseLen = 320;
  const x0 = 78;
  const y0 = 224;
  const rampEndX = x0 + baseLen * Math.cos(rad);
  const rampEndY = y0 - baseLen * Math.sin(rad);

  // Block center halfway up the ramp
  const midDist = 160;
  const cx = x0 + midDist * Math.cos(rad) - 18 * Math.sin(rad);
  const cy = y0 - midDist * Math.sin(rad) - 18 * Math.cos(rad);

  // Unit vectors along ramp (up) and normal (perpendicular out)
  const ux = Math.cos(rad);
  const uy = -Math.sin(rad);
  const nx = -Math.sin(rad);
  const ny = -Math.cos(rad);

  const scaleF = 0.45;
  const fLen = Math.min(72, appliedForceN * scaleF);
  const gxLen = Math.min(72, metrics.gxN * scaleF);
  const nLen = Math.min(72, metrics.normalN * scaleF);
  const gLen = Math.min(76, metrics.weightN * scaleF);

  return (
    <div
      data-testid="sim-fiz-newton-scd"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Eğik Düzlem ve Serbest Cisim Diyagramı */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <MoveUpRight className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Serbest Cisim Diyagramı (SCD) ve Newton’ın 2. Yasası</span>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            F_net = {metrics.netForceN >= 0 ? `+${metrics.netForceN}` : metrics.netForceN} N
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Eğik düzlem serbest cisim diyagramı, kütle ${massKg} kg, açı ${inclineDeg} derece, ivme ${metrics.accelerationMs2} m/s²`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Zemin ve Eğik Düzlem Üçgeni */}
          <polygon
            points={`${x0},${y0} ${rampEndX.toFixed(1)},${y0} ${rampEndX.toFixed(1)},${rampEndY.toFixed(1)}`}
            className="fill-slate-100 stroke-slate-400 dark:fill-slate-800/80 dark:stroke-slate-600"
            strokeWidth="1.75"
          />
          <line x1="36" y1={y0} x2="444" y2={y0} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x={x0 + 36} y={y0 - 6} className="fill-slate-600 font-mono text-[9.5px] font-semibold dark:fill-slate-300">
            θ = {inclineDeg}°
          </text>

          {/* Ağırlık Vektörü G (Daima düşey aşağı — bloğun arkasından çıkar) */}
          <line
            x1={cx}
            y1={cy}
            x2={cx}
            y2={cy + gLen + 14}
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth="2.5"
          />
          <text
            x={cx + 7}
            y={cy + gLen + 14}
            className="fill-rose-700 font-mono text-[9.5px] font-semibold dark:fill-rose-300"
          >
            G={metrics.weightN}N
          </text>

          {/* Yüzey Tepki Kuvveti N (Düzleme dik yukarı) */}
          <line
            x1={cx}
            y1={cy}
            x2={cx + nx * (nLen + 14)}
            y2={cy + ny * (nLen + 14)}
            className="stroke-sky-600 dark:stroke-sky-400"
            strokeWidth="2.5"
          />
          <text
            x={cx + nx * (nLen + 14) - 6}
            y={cy + ny * (nLen + 14) - 4}
            textAnchor="end"
            className="fill-sky-700 font-mono text-[9.5px] font-semibold dark:fill-sky-300"
          >
            N={metrics.normalN}N
          </text>

          {/* Uygulanan Çekme Kuvveti F (Düzlem boyunca yukarı) */}
          {appliedForceN > 0 && (
            <g>
              <line
                x1={cx}
                y1={cy}
                x2={cx + ux * (fLen + 16)}
                y2={cy + uy * (fLen + 16)}
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="2.75"
              />
              <text
                x={cx + ux * (fLen + 16) + 5}
                y={cy + uy * (fLen + 16) - 4}
                className="fill-emerald-700 font-mono text-[9.5px] font-semibold dark:fill-emerald-300"
              >
                F={appliedForceN}N
              </text>
            </g>
          )}

          {/* Ağırlığın Eğik Düzlem Bileşeni Gx = mg·sinθ */}
          {showComponents && inclineDeg > 0 && (
            <g>
              <line
                x1={cx}
                y1={cy}
                x2={cx - ux * (gxLen + 16)}
                y2={cy - uy * (gxLen + 16)}
                className="stroke-amber-600 dark:stroke-amber-400"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
              <text
                x={cx - ux * (gxLen + 16) - 4}
                y={cy - uy * (gxLen + 16) + 12}
                textAnchor="end"
                className="fill-amber-700 font-mono text-[9px] font-semibold dark:fill-amber-300"
              >
                Gx={metrics.gxN}N
              </text>
            </g>
          )}

          {/* Blok (eğik düzleme paralel döndürülmüş — okların üstünde net etiket) */}
          <g transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${-inclineDeg})`}>
            <rect
              x="-24"
              y="-18"
              width="48"
              height="36"
              rx="6"
              className="fill-indigo-100 stroke-indigo-600 dark:fill-indigo-950 dark:stroke-indigo-400"
              strokeWidth="2"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              className="fill-indigo-900 font-mono text-[10px] font-bold dark:fill-indigo-200"
            >
              {massKg} kg
            </text>
          </g>

          {/* Alt Durum Özeti */}
          <text x="240" y="250" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold dark:fill-slate-300">
            Hareket Durumu:{' '}
            {metrics.motionDirection === 'yukari'
              ? 'Yukarı Yönde İvmeleniyor (+a)'
              : metrics.motionDirection === 'asagi'
                ? 'Aşağı Yönde İvmeleniyor (-a)'
                : 'Dengede (F_net = 0, a = 0)'}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Kavram Yanılgısı Notu:{' '}
          </span>
          Serbest cisim diyagramına yalnızca cisme etki eden gerçek kuvvetler (
          <span className="font-mono">G, N, F</span>) çizilir;{' '}
          <span className="font-mono font-semibold">m·a</span> ayrı bir kuvvet değildir, net
          kuvvetin sonucudur.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="newton-mass-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Cismin Kütlesi (m)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {massKg} kg
              </span>
            </div>
            <input
              id="newton-mass-slider"
              type="range"
              min={2}
              max={20}
              step={1}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="newton-angle-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Eğik Düzlem Açısı (θ)
              </label>
              <span className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                {inclineDeg}°
              </span>
            </div>
            <input
              id="newton-angle-slider"
              type="range"
              min={0}
              max={50}
              step={5}
              value={inclineDeg}
              onChange={(e) => setInclineDeg(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-600 dark:accent-amber-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="newton-force-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Uygulanan Çekme Kuvveti (F)
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {appliedForceN} N
              </span>
            </div>
            <input
              id="newton-force-slider"
              type="range"
              min={0}
              max={150}
              step={5}
              value={appliedForceN}
              onChange={(e) => setAppliedForceN(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="toggle-gx-btn"
              onClick={() => setShowComponents((v) => !v)}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Gx Bileşeni: {showComponents ? 'Görünür' : 'Gizli'}
            </button>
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
                Sistem İvmesi (a = F_net / m)
              </dt>
              <dd
                data-testid="newton-accel-val"
                className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
              >
                {metrics.accelerationMs2 >= 0
                  ? `+${metrics.accelerationMs2.toFixed(2)}`
                  : metrics.accelerationMs2.toFixed(2)}{' '}
                m/s²
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Normal / Paralel (N / Gx)
              </dt>
              <dd className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-slate-900 sm:text-sm dark:text-slate-100">
                {metrics.normalN} / {metrics.gxN} N
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="newton-mission-box"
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
                : `${Number(observedSteep) + Number(observedUpwardAccel)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Eğik düzlem açısını <span className="font-mono font-semibold">≥ 30°</span> yapın ve
            çekme kuvvetini artırarak bloğun eğik düzlem boyunca yukarı doğru ivmelenmesini (
            <span className="font-mono font-semibold">a &gt; 0</span>) sağlayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU1K3NewtonScdComponent;
