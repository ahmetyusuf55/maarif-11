import {
  CheckCircle2,
  Cpu,
  Magnet,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeMagneticMotorMetrics,
  isMagneticMotorMissionComplete,
} from './fizik-u1-u2-math';

type LabMode = 'tel' | 'motor';

export function FizU2K2ManyetikMotorComponent() {
  const [mode, setMode] = useState<LabMode>('tel');
  const [currentA, setCurrentA] = useState<number>(4);
  const [currentReversed, setCurrentReversed] = useState<boolean>(false);
  const [magneticFieldT, setMagneticFieldT] = useState<number>(0.6);
  const [turnsN, setTurnsN] = useState<number>(25);

  const [observedReversed, setObservedReversed] = useState<boolean>(false);
  const [observedHighMotor, setObservedHighMotor] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeMagneticMotorMetrics(currentA, currentReversed, magneticFieldT, turnsN),
    [currentA, currentReversed, magneticFieldT, turnsN],
  );

  useEffect(() => {
    if (currentReversed) setObservedReversed(true);
    if (mode === 'motor' && currentA >= 6) setObservedHighMotor(true);
  }, [currentReversed, mode, currentA]);

  const missionDone = isMagneticMotorMissionComplete(observedReversed, observedHighMotor);

  const handleReset = () => {
    setMode('tel');
    setCurrentA(4);
    setCurrentReversed(false);
    setMagneticFieldT(0.6);
    setTurnsN(25);
    setObservedReversed(false);
    setObservedHighMotor(false);
  };

  return (
    <div
      data-testid="sim-fiz-manyetik-motor"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Düz Tel Pusula Haritası / DC Motor Çerçevesi */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-wire"
              onClick={() => setMode('tel')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'tel'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Magnet className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Düz Tel &amp; Sağ El</span>
            </button>
            <button
              type="button"
              data-testid="tab-motor"
              onClick={() => setMode('motor')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'motor'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>DC Elektrik Motoru</span>
            </button>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {mode === 'tel' ? `B = ${metrics.wireFieldMicroT} μT` : `${metrics.motorRpm} dev/dk`}
          </span>
        </div>

        {mode === 'tel' ? (
          <svg
            viewBox="0 0 480 264"
            role="img"
            aria-label={`Akım geçen düz tel çevresinde manyetik alan, akım ${currentA} amper, yön ${metrics.compassDirectionLabel}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Eş merkezli dairesel manyetik alan halkaları */}
            {[42, 74, 104].map((r, i) => (
              <circle
                key={r}
                cx="240"
                cy="128"
                r={r}
                fill="none"
                className="stroke-sky-500/75 dark:stroke-sky-400/75"
                strokeWidth={2.4 - i * 0.4}
                strokeDasharray="6 4"
              />
            ))}

            {/* 4 Pusula İğnesi (üst, sağ, alt, sol) */}
            {[
              { x: 240, y: 54, rot: currentReversed ? 180 : 0 },
              { x: 314, y: 128, rot: currentReversed ? 270 : 90 },
              { x: 240, y: 202, rot: currentReversed ? 0 : 180 },
              { x: 166, y: 128, rot: currentReversed ? 90 : 270 },
            ].map((comp, idx) => (
              <g key={idx} transform={`translate(${comp.x}, ${comp.y}) rotate(${comp.rot})`}>
                <circle
                  cx="0"
                  cy="0"
                  r="14"
                  className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
                  strokeWidth="1.5"
                />
                <polygon points="10,0 -2,-4 -2,4" className="fill-rose-600 dark:fill-rose-400" />
                <polygon points="-10,0 -2,-4 -2,4" className="fill-slate-400 dark:fill-slate-500" />
              </g>
            ))}

            {/* Merkez Akım Taşıyan Tel (Nokta = dışa, Çarpı = içe) */}
            <circle
              cx="240"
              cy="128"
              r="18"
              className="fill-amber-100 stroke-amber-600 dark:fill-amber-950 dark:stroke-amber-400"
              strokeWidth="2.5"
            />
            {currentReversed ? (
              <g className="stroke-amber-800 dark:stroke-amber-200" strokeWidth="2.5">
                <line x1="233" y1="121" x2="247" y2="135" />
                <line x1="247" y1="121" x2="233" y2="135" />
              </g>
            ) : (
              <circle cx="240" cy="128" r="5" className="fill-amber-800 dark:fill-amber-200" />
            )}

            <text x="240" y="248" textAnchor="middle" className="fill-indigo-700 text-[9.5px] font-semibold dark:fill-indigo-300">
              Sağ El Kuralı: {metrics.compassDirectionLabel}
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 480 264"
            role="img"
            aria-label={`DC elektrik motoru diyagramı, tork ${metrics.torqueNm} N·m, hız ${metrics.motorRpm} devir/dk`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Sol Mıknatıs Kutbu (N) */}
            <rect
              x="28"
              y="56"
              width="66"
              height="140"
              rx="10"
              className="fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400"
              strokeWidth="2"
            />
            <text x="61" y="132" textAnchor="middle" className="fill-rose-800 font-mono text-xl font-bold dark:fill-rose-200">
              N
            </text>

            {/* Sağ Mıknatıs Kutbu (S) */}
            <rect
              x="386"
              y="56"
              width="66"
              height="140"
              rx="10"
              className="fill-blue-100 stroke-blue-600 dark:fill-blue-950/60 dark:stroke-blue-400"
              strokeWidth="2"
            />
            <text x="419" y="132" textAnchor="middle" className="fill-blue-800 font-mono text-xl font-bold dark:fill-blue-200">
              S
            </text>

            {/* Manyetik Alan Çizgileri (N -> S) */}
            {[82, 126, 170].map((y) => (
              <line
                key={y}
                x1="100"
                y1={y}
                x2="380"
                y2={y}
                className="stroke-sky-400/70 dark:stroke-sky-500/60"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
            ))}
            <text x="240" y="74" textAnchor="middle" className="fill-sky-700 font-mono text-[9px] font-semibold dark:fill-sky-300">
              B = {magneticFieldT.toFixed(1)} T (N → S)
            </text>

            {/* Dönen İletken Çerçeve (Bobin) */}
            <rect
              x="166"
              y="92"
              width="148"
              height="68"
              rx="8"
              className="fill-amber-50/90 stroke-amber-600 dark:fill-amber-950/60 dark:stroke-amber-400"
              strokeWidth="3"
            />
            <text x="240" y="122" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold dark:fill-slate-100">
              Akım Çerçevesi ({turnsN} Sarım)
            </text>
            <text x="240" y="140" textAnchor="middle" className="fill-amber-800 font-mono text-[9.5px] font-semibold dark:fill-amber-200">
              I = {currentA} A · τ = {metrics.torqueNm} N·m
            </text>

            {/* Sol ve Sağ Kola Etki Eden Zıt Manyetik Kuvvetler (Tork Çifti) */}
            <line
              x1="166"
              y1="126"
              x2="166"
              y2={currentReversed ? 182 : 70}
              className="stroke-emerald-600 dark:stroke-emerald-400"
              strokeWidth="3"
            />
            <text
              x="156"
              y={currentReversed ? 186 : 66}
              textAnchor="end"
              className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300"
            >
              F = {metrics.magneticForceN} N
            </text>

            <line
              x1="314"
              y1="126"
              x2="314"
              y2={currentReversed ? 70 : 182}
              className="stroke-emerald-600 dark:stroke-emerald-400"
              strokeWidth="3"
            />
            <text
              x="324"
              y={currentReversed ? 66 : 186}
              className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300"
            >
              F = {metrics.magneticForceN} N
            </text>

            <text x="240" y="246" textAnchor="middle" className="fill-indigo-700 text-[9.5px] font-semibold dark:fill-indigo-300">
              Dönüş Yönü: {currentReversed ? 'Saat Yönünün Tersi' : 'Saat Yönü'} · {metrics.motorRpm} dev/dk
            </text>
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Motor İlkesi: </span>
          Manyetik alan içindeki akım taşıyan çerçevenin iki kenarına zıt yönlü{' '}
          <span className="font-mono font-semibold">F = N·B·I·L</span> kuvvetleri etki ederek
          döndürme torku oluşturur; akım yönü ters çevrildiğinde dönüş yönü de terslenir.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="motor-i-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Akım Şiddeti (I)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {currentA} A
              </span>
            </div>
            <input
              id="motor-i-slider"
              type="range"
              min={1}
              max={10}
              step={1}
              value={currentA}
              onChange={(e) => setCurrentA(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="motor-b-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Manyetik Alan Şiddeti (B)
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {magneticFieldT.toFixed(1)} T
              </span>
            </div>
            <input
              id="motor-b-slider"
              type="range"
              min={0.2}
              max={1.0}
              step={0.1}
              value={magneticFieldT}
              onChange={(e) => setMagneticFieldT(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="motor-n-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Bobin Sarım Sayısı (N)
              </label>
              <span className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                {turnsN} sarım
              </span>
            </div>
            <input
              id="motor-n-slider"
              type="range"
              min={10}
              max={60}
              step={5}
              value={turnsN}
              onChange={(e) => setTurnsN(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-600 dark:accent-amber-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="reverse-current-btn"
              onClick={() => setCurrentReversed((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                currentReversed
                  ? 'border-indigo-700 bg-indigo-700 text-white'
                  : 'border-indigo-300 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
              }`}
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Akım Yönünü Ters Çevir</span>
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
                Manyetik Kuvvet / Tork
              </dt>
              <dd className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.magneticForceN} N · {metrics.torqueNm.toFixed(2)} N·m
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Motor Devir Hızı
              </dt>
              <dd
                data-testid="motor-rpm-val"
                className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
              >
                {metrics.motorRpm} dev/dk
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="motor-mission-box"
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
                : `${Number(observedReversed) + Number(observedHighMotor)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="font-semibold">Akım Yönünü Ters Çevir</strong> butonuyla pusula
            sapmasının terslendiğini gözlemleyin; ardından{' '}
            <strong className="font-semibold">DC Elektrik Motoru</strong> sekmesinde akımı{' '}
            <span className="font-mono font-semibold">≥ 6 A</span> yaparak tork artışını test edin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU2K2ManyetikMotorComponent;
