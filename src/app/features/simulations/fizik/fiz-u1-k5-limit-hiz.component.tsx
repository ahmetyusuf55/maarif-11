import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Wind,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeTerminalVelocity,
  isTerminalMissionComplete,
} from './fizik-u1-u2-math';

export function FizU1K5LimitHizComponent() {
  const [massKg, setMassKg] = useState<number>(80);
  const [parachuteOpen, setParachuteOpen] = useState<boolean>(false);
  const [airDensity, setAirDensity] = useState<number>(1.225);
  const [elapsedT, setElapsedT] = useState<number>(12);

  const [observedClosedHigh, setObservedClosedHigh] = useState<boolean>(true);
  const [observedOpen, setObservedOpen] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeTerminalVelocity(massKg, parachuteOpen, airDensity, elapsedT, 10),
    [massKg, parachuteOpen, airDensity, elapsedT],
  );

  useEffect(() => {
    if (!parachuteOpen && metrics.terminalSpeedMs >= 40) setObservedClosedHigh(true);
    if (parachuteOpen) setObservedOpen(true);
  }, [parachuteOpen, metrics.terminalSpeedMs]);

  const missionDone = isTerminalMissionComplete(observedClosedHigh, observedOpen);

  const handleReset = () => {
    setMassKg(80);
    setParachuteOpen(false);
    setAirDensity(1.225);
    setElapsedT(12);
    setObservedClosedHigh(true);
    setObservedOpen(false);
  };

  // v-t curve scaling (t: 0..20 -> x: 224..450, v: 0..80 -> y: 208..44)
  const maxV = 80;
  const mapX = (t: number) => 224 + (t / 20) * 226;
  const mapY = (v: number) => 208 - (Math.min(maxV, v) / maxV) * 164;

  const curvePoints = metrics.speedCurve
    .map((p) => `${mapX(p.t).toFixed(1)},${mapY(p.v).toFixed(1)}`)
    .join(' ');
  const termY = mapY(metrics.terminalSpeedMs);

  // Force arrow lengths on skydiver (center at x=106, y=132)
  const mgLen = Math.min(62, (metrics.weightN / 1100) * 62);
  const fdLen = Math.min(62, (metrics.dragForceAtCurrentN / 1100) * 62);

  return (
    <div
      data-testid="sim-fiz-limit-hiz"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Paraşütçü Kuvvet Vektörleri + Canlı Limit Hız Grafiği */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Wind className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>Akışkan Direnci (F_d) ve Limit Hız (v_L)</span>
          </div>
          <span
            data-testid="terminal-speed-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
          >
            v_limit = {metrics.terminalSpeedMs} m/s
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Paraşütçü limit hız simülasyonu, paraşüt ${parachuteOpen ? 'açık' : 'kapalı'}, limit hız ${metrics.terminalSpeedMs} m/s`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Sol Panel: Paraşütçü ve Kuvvet Okları */}
          <rect
            x="20"
            y="24"
            width="164"
            height="216"
            rx="12"
            className="fill-sky-50/75 stroke-sky-300 dark:fill-sky-950/35 dark:stroke-sky-700"
            strokeWidth="1.5"
          />
          <text x="102" y="42" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            {parachuteOpen ? 'Paraşüt Açık (Büyük A)' : 'Serbest Düşüş (Küçük A)'}
          </text>

          {/* Paraşüt Kubbesi (açıksa) */}
          {parachuteOpen && (
            <g>
              <path
                d="M 56 96 Q 102 52 148 96 Z"
                className="fill-emerald-500/80 stroke-emerald-700 dark:fill-emerald-400/75 dark:stroke-emerald-300"
                strokeWidth="1.75"
              />
              <line x1="64" y1="96" x2="98" y2="128" className="stroke-slate-500" strokeWidth="1" />
              <line x1="140" y1="96" x2="106" y2="128" className="stroke-slate-500" strokeWidth="1" />
            </g>
          )}

          {/* Hava Direnci Vektörü Fd (Yukarı) */}
          <line
            x1="102"
            y1="136"
            x2="102"
            y2={136 - fdLen}
            className="stroke-sky-600 dark:stroke-sky-400"
            strokeWidth="3"
          />
          <text
            x="110"
            y={parachuteOpen ? 116 : Math.max(58, 136 - fdLen + 8)}
            className="fill-sky-700 font-mono text-[8.5px] font-semibold dark:fill-sky-300"
          >
            Fd={metrics.dragForceAtCurrentN}N
          </text>

          {/* Ağırlık Vektörü mg (Aşağı) */}
          <line
            x1="102"
            y1="148"
            x2="102"
            y2={148 + mgLen}
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth="3"
          />
          <text
            x="110"
            y={Math.min(226, 148 + mgLen - 2)}
            className="fill-rose-700 font-mono text-[8.5px] font-semibold dark:fill-rose-300"
          >
            mg={metrics.weightN}N
          </text>

          {/* Paraşütçü Gövdesi */}
          <circle cx="102" cy="142" r="10" className="fill-indigo-600 dark:fill-indigo-400" />

          {/* Sağ Panel: Hız – Zaman Grafiği */}
          <text x="336" y="26" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            Hız – Zaman (v–t) Asimptotu
          </text>

          {[0, 20, 40, 60, 80].map((v) => {
            const y = mapY(v);
            return (
              <g key={v}>
                <line x1="224" y1={y} x2="450" y2={y} className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="1" />
                <text x="218" y={y + 3} textAnchor="end" className="fill-slate-400 font-mono text-[8px]">
                  {v}
                </text>
              </g>
            );
          })}
          <line x1="224" y1="42" x2="224" y2="208" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.25" />
          <line x1="224" y1="208" x2="452" y2="208" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.25" />

          {/* Limit Hız Asimptotu */}
          <line
            x1="224"
            y1={termY}
            x2="450"
            y2={termY}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="1.75"
            strokeDasharray="5 3"
          />
          <text
            x="448"
            y={termY - 5}
            textAnchor="end"
            className="fill-emerald-700 font-mono text-[9px] font-semibold dark:fill-emerald-300"
          >
            v_L = {metrics.terminalSpeedMs} m/s
          </text>

          {/* v(t) Eğrisi */}
          <polyline
            fill="none"
            points={curvePoints}
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="2.5"
          />
          <circle
            cx={mapX(elapsedT)}
            cy={mapY(metrics.currentSpeedMs)}
            r="4.5"
            className="fill-indigo-600 stroke-white dark:fill-indigo-400 dark:stroke-slate-900"
            strokeWidth="1.5"
          />

          <text x="336" y="232" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
            Zaman t (0 – 20 s) · Anlık t = {elapsedT} s
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Limit Hız Dengesi: </span>
          Hava direnci (<span className="font-mono">F_d = k·A·v²</span>) ağırlığa (
          <span className="font-mono">mg</span>) eşitlendiğinde net kuvvet sıfırlanır ve cisim sabit
          limit hızla düşmeye devam eder; paraşüt açıldığında cisim yukarı çıkmaz, yalnızca aşağı
          yönde yavaşlar.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="toggle-parachute-btn"
              onClick={() => setParachuteOpen((v) => !v)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                parachuteOpen
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-indigo-600 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
              }`}
            >
              {parachuteOpen ? 'Paraşüt Açık (Kapat)' : 'Paraşütü Aç'}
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

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="term-mass-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Paraşütçü Kütlesi (m)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {massKg} kg
              </span>
            </div>
            <input
              id="term-mass-slider"
              type="range"
              min={50}
              max={110}
              step={5}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="term-rho-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Hava Yoğunluğu (ρ)
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {airDensity.toFixed(2)} kg/m³
              </span>
            </div>
            <input
              id="term-rho-slider"
              type="range"
              min={0.6}
              max={1.4}
              step={0.05}
              value={airDensity}
              onChange={(e) => setAirDensity(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="term-t-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                İnceleme Zamanı (t)
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                {elapsedT} s
              </span>
            </div>
            <input
              id="term-t-slider"
              type="range"
              min={0}
              max={20}
              step={1}
              value={elapsedT}
              onChange={(e) => setElapsedT(Number(e.target.value))}
              className="mt-1.5 w-full accent-slate-600 dark:accent-slate-400"
            />
          </div>

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Anlık Hız / Limit Hız
              </dt>
              <dd className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-indigo-700 sm:text-sm dark:text-indigo-300">
                {metrics.currentSpeedMs} / {metrics.terminalSpeedMs} m/s
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Net Kuvvet (mg − F_d)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.netForceN} N
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="terminal-mission-box"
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
                : `${Number(observedClosedHigh) + Number(observedOpen)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce serbest düşüşte yüksek limit hızı gözlemleyin; ardından{' '}
            <strong className="font-semibold">Paraşütü Aç</strong> butonuna basarak kesit alanı
            artışının limit hızı nasıl dramatik biçimde düşürdüğünü inceleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU1K5LimitHizComponent;
