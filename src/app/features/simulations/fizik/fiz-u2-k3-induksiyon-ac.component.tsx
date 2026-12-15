import {
  Activity,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeInductionMetrics,
  isInductionMissionComplete,
} from './fizik-u2-u3-math';

type InductionTab = 'bobin' | 'ac';

export function FizU2K3InduksiyonAcComponent() {
  const [tab, setTab] = useState<InductionTab>('bobin');
  const [magnetSpeed, setMagnetSpeed] = useState<number>(0);
  const [turnsN, setTurnsN] = useState<number>(25);
  const [turbineFreqHz, setTurbineFreqHz] = useState<number>(4);

  const [observedRestZero, setObservedRestZero] = useState<boolean>(true);
  const [observedHighEmf, setObservedHighEmf] = useState<boolean>(false);
  const [observedAcTab, setObservedAcTab] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeInductionMetrics(magnetSpeed, turnsN, turbineFreqHz),
    [magnetSpeed, turnsN, turbineFreqHz],
  );

  useEffect(() => {
    if (magnetSpeed === 0) setObservedRestZero(true);
    if (turnsN >= 40 && metrics.absEmfVolts >= 8) setObservedHighEmf(true);
    if (tab === 'ac') setObservedAcTab(true);
  }, [magnetSpeed, turnsN, metrics.absEmfVolts, tab]);

  const missionDone = isInductionMissionComplete(
    observedRestZero,
    observedHighEmf,
    observedAcTab,
  );

  const handleReset = () => {
    setTab('bobin');
    setMagnetSpeed(0);
    setTurnsN(25);
    setTurbineFreqHz(4);
    setObservedRestZero(true);
    setObservedHighEmf(false);
    setObservedAcTab(false);
  };

  // AC waveform polyline coords (x: 48..444, y: center=132, amp max=70)
  const acPoints = metrics.acWaveSamples
    .map((s) => {
      const x = 48 + s.tRatio * 396;
      const y = 132 - (s.v / 36) * 68;
      return `${x.toFixed(1)},${Math.max(48, Math.min(216, y)).toFixed(1)}`;
    })
    .join(' ');

  // Magnet x shifts slightly visually with speed direction
  const magnetX = 64 + magnetSpeed * 3.5;

  return (
    <div
      data-testid="sim-fiz-induksiyon-ac"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-coil"
              onClick={() => setTab('bobin')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                tab === 'bobin'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Faraday Bobini</span>
            </button>
            <button
              type="button"
              data-testid="tab-ac"
              onClick={() => setTab('ac')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                tab === 'ac'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AC Jeneratör Dalgası</span>
            </button>
          </div>
          <span
            data-testid="induction-emf-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
          >
            {tab === 'bobin'
              ? `ε = ${metrics.emfVolts >= 0 ? `+${metrics.emfVolts}` : metrics.emfVolts} V`
              : `ε_max = ${metrics.acPeakVolts} V`}
          </span>
        </div>

        {tab === 'bobin' ? (
          <svg
            viewBox="0 0 480 264"
            role="img"
            aria-label={`Faraday indüksiyon bobini ve galvanometre, EMK ${metrics.emfVolts} volt`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Hareketli Çubuk Mıknatıs */}
            <g transform={`translate(${magnetX.toFixed(1)}, 112)`}>
              <rect x="0" y="0" width="44" height="32" rx="4" className="fill-blue-600 dark:fill-blue-500" />
              <rect x="44" y="0" width="44" height="32" rx="4" className="fill-rose-600 dark:fill-rose-500" />
              <text x="22" y="20" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                S
              </text>
              <text x="66" y="20" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
                N
              </text>
              <text x="44" y="-8" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] font-semibold dark:fill-slate-300">
                v = {magnetSpeed} cm/s
              </text>
            </g>

            {/* Bobin Sarımları */}
            <rect
              x="212"
              y="96"
              width="104"
              height="64"
              rx="8"
              className="fill-amber-50/70 stroke-amber-500 dark:fill-amber-950/40 dark:stroke-amber-400"
              strokeWidth="2"
            />
            {[224, 238, 252, 266, 280, 294, 306].map((x) => (
              <line
                key={x}
                x1={x}
                y1="94"
                x2={x}
                y2="162"
                className="stroke-amber-600 dark:stroke-amber-400"
                strokeWidth="2.5"
              />
            ))}
            <text x="264" y="84" textAnchor="middle" className="fill-amber-800 font-mono text-[9.5px] font-semibold dark:fill-amber-200">
              Bobin (N = {turnsN})
            </text>

            {/* Galvanometre & Ampul Bağlantısı */}
            <path
              d="M 224 162 L 224 198 L 360 198 L 360 164"
              fill="none"
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeWidth="2"
            />
            <path
              d="M 306 162 L 306 184 L 404 184 L 404 164"
              fill="none"
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeWidth="2"
            />

            {/* Galvanometre Kadranı */}
            <circle
              cx="382"
              cy="126"
              r="38"
              className="fill-slate-50 stroke-slate-300 dark:fill-slate-950 dark:stroke-slate-700"
              strokeWidth="2"
            />
            <text x="382" y="108" textAnchor="middle" className="fill-slate-500 font-mono text-[8px] font-semibold dark:fill-slate-400">
              GALV.
            </text>
            {/* İbre */}
            <g transform={`translate(382, 146) rotate(${metrics.galvanometerAngleDeg})`}>
              <line x1="0" y1="0" x2="0" y2="-28" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="0" cy="0" r="3.5" className="fill-slate-800 dark:fill-slate-200" />
            </g>

            {/* Ampul Parlaklığı Göstergesi */}
            <circle
              cx="382"
              cy="46"
              r="18"
              fill={metrics.bulbBrightnessPct > 0 ? '#FACC15' : '#E2E8F0'}
              fillOpacity={metrics.bulbBrightnessPct > 0 ? 0.25 + (metrics.bulbBrightnessPct / 100) * 0.75 : 0.45}
              className="stroke-amber-500 dark:stroke-amber-400"
              strokeWidth="1.75"
            />
            <text x="382" y="50" textAnchor="middle" className="fill-slate-900 font-mono text-[9px] font-bold">
              %{metrics.bulbBrightnessPct}
            </text>

            <text x="240" y="246" textAnchor="middle" className="fill-indigo-700 text-[9.5px] font-semibold dark:fill-indigo-300">
              {metrics.lenzDirectionLabel}
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 480 264"
            role="img"
            aria-label={`Alternatif akım sinüzoidal dalga grafiği, tepe gerilimi ${metrics.acPeakVolts} volt, frekans ${turbineFreqHz} Hz`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Eksenler */}
            <line x1="48" y1="42" x2="48" y2="222" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
            <line x1="48" y1="132" x2="448" y2="132" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.25" strokeDasharray="4 3" />
            <text x="42" y="54" textAnchor="end" className="fill-slate-500 font-mono text-[8.5px]">
              +ε
            </text>
            <text x="42" y="135" textAnchor="end" className="fill-slate-500 font-mono text-[8.5px]">
              0 V
            </text>
            <text x="42" y="216" textAnchor="end" className="fill-slate-500 font-mono text-[8.5px]">
              −ε
            </text>

            {/* Sinüzoidal AC Eğrisi */}
            <polyline
              fill="none"
              points={acPoints}
              className="stroke-indigo-600 dark:stroke-indigo-400"
              strokeWidth="2.75"
              strokeLinecap="round"
            />
            <text x="248" y="34" textAnchor="middle" className="fill-indigo-700 font-mono text-[10px] font-semibold dark:fill-indigo-300">
              ε(t) = {metrics.acPeakVolts}·sin(2π·{turbineFreqHz}·t) V
            </text>
            <text x="248" y="248" textAnchor="middle" className="fill-slate-600 text-[9.5px] dark:fill-slate-300">
              Türbin döndükçe manyetik akı periyodik değişir → Sinüzoidal Alternatif Akım (AC)
            </text>
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Faraday Yasası: </span>
          İndüksiyon gerilimi (<span className="font-mono font-semibold">ε = −N·ΔΦ/Δt</span>)
          mıknatısın varlığından değil, manyetik akının zamana göre{' '}
          <strong className="font-semibold">değişiminden</strong> doğar; mıknatıs duruyorsa akım
          oluşmaz.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="ind-speed-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Mıknatıs Hızı (v)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {magnetSpeed > 0 ? `+${magnetSpeed}` : magnetSpeed} cm/s
              </span>
            </div>
            <input
              id="ind-speed-slider"
              type="range"
              min={-10}
              max={10}
              step={1}
              value={magnetSpeed}
              onChange={(e) => setMagnetSpeed(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="ind-turns-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Bobin Sarım Sayısı (N)
              </label>
              <span className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                {turnsN} sarım
              </span>
            </div>
            <input
              id="ind-turns-slider"
              type="range"
              min={10}
              max={60}
              step={5}
              value={turnsN}
              onChange={(e) => setTurnsN(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-600 dark:accent-amber-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="ind-freq-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                AC Türbin Frekansı (f)
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {turbineFreqHz} Hz
              </span>
            </div>
            <input
              id="ind-freq-slider"
              type="range"
              min={1}
              max={10}
              step={1}
              value={turbineFreqHz}
              onChange={(e) => setTurbineFreqHz(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-600 dark:accent-sky-400"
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
                İndüksiyon EMK (ε)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.emfVolts >= 0 ? `+${metrics.emfVolts}` : metrics.emfVolts} V
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                AC Tepe Gerilimi
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.acPeakVolts} V
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="induction-mission-box"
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
                : `${Number(observedRestZero) + Number(observedHighEmf) + Number(observedAcTab)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Mıknatıs dururken <span className="font-mono font-semibold">ε = 0 V</span> olduğunu
            görün; sarım sayısını <span className="font-mono font-semibold">≥ 40</span> yapıp hızı
            artırarak yüksek EMK üretin ve{' '}
            <strong className="font-semibold">AC Jeneratör Dalgası</strong> sekmesini inceleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FizU2K3InduksiyonAcComponent;
