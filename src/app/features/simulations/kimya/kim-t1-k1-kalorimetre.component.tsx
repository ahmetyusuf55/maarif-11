import {
  CheckCircle2,
  Flame,
  RotateCcw,
  Snowflake,
  Sparkles,
  Thermometer,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  CALORIMETER_REACTIONS,
  computeCalorimeterMetrics,
  isCalorimeterMissionComplete,
  type CalorimeterReactionId,
} from './kimya-t1-math';

export function KimT1K1KalorimetreComponent() {
  const [reactionId, setReactionId] = useState<CalorimeterReactionId>('naoh-hcl');
  const [moles, setMoles] = useState<number>(0.15);
  const [waterMassG, setWaterMassG] = useState<number>(150);

  const [observedExo, setObservedExo] = useState<boolean>(true);
  const [observedEndo, setObservedEndo] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeCalorimeterMetrics(reactionId, moles, waterMassG, 25),
    [reactionId, moles, waterMassG],
  );

  useEffect(() => {
    if (metrics.isExothermic) setObservedExo(true);
    else setObservedEndo(true);
  }, [metrics.isExothermic]);

  const missionDone = isCalorimeterMissionComplete(observedExo, observedEndo);

  const handleReset = () => {
    setReactionId('naoh-hcl');
    setMoles(0.15);
    setWaterMassG(150);
    setObservedExo(true);
    setObservedEndo(false);
  };

  // Thermometer mercury height: 0°C -> y=166, 60°C -> y=58
  const clampedTemp = Math.max(0, Math.min(60, metrics.finalTempC));
  const mercuryTopY = 166 - (clampedTemp / 60) * 108;

  return (
    <div
      data-testid="sim-kim-kalorimetre"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            {metrics.isExothermic ? (
              <Flame className="h-4 w-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            ) : (
              <Snowflake className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            )}
            <span>Sanal Kalorimetre Kabı (q = m·c·ΔT)</span>
          </div>
          <span
            data-testid="calorimeter-temp-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold tabular-nums ${
              metrics.isExothermic
                ? 'text-rose-700 dark:text-rose-300'
                : 'text-sky-700 dark:text-sky-300'
            }`}
          >
            T_son = {metrics.finalTempC} °C ({metrics.deltaTC >= 0 ? `+${metrics.deltaTC}` : metrics.deltaTC} °C)
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Kalorimetre kabında ${metrics.reaction.label} tepkimesi, son sıcaklık ${metrics.finalTempC} derece`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Yalıtımlı Kalorimetre Kabı */}
          <rect
            x="104"
            y="84"
            width="180"
            height="136"
            rx="12"
            className="fill-slate-100 stroke-slate-400 dark:fill-slate-800/80 dark:stroke-slate-600"
            strokeWidth="3"
          />
          {/* Kapak */}
          <rect
            x="96"
            y="72"
            width="196"
            height="16"
            rx="5"
            className="fill-slate-300 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-500"
            strokeWidth="1.5"
          />
          {/* Çözelti Dolgusu */}
          <rect
            x="114"
            y="124"
            width="160"
            height="86"
            rx="6"
            fill={metrics.isExothermic ? '#FB7185' : '#38BDF8'}
            fillOpacity={Math.min(0.45, 0.16 + Math.abs(metrics.deltaTC) * 0.015)}
          />
          <line
            x1="114"
            y1="124"
            x2="274"
            y2="124"
            stroke={metrics.isExothermic ? '#E11D48' : '#0284C7'}
            strokeWidth="2"
          />

          {/* Karıştırıcı Çubuk */}
          <line x1="154" y1="42" x2="154" y2="196" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="3" strokeLinecap="round" />
          <line x1="138" y1="196" x2="170" y2="196" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="3" strokeLinecap="round" />

          {/* Termometre */}
          <rect
            x="222"
            y="38"
            width="14"
            height="148"
            rx="7"
            className="fill-white stroke-slate-400 dark:fill-slate-950 dark:stroke-slate-500"
            strokeWidth="1.75"
          />
          <rect
            x="226"
            y={mercuryTopY}
            width="6"
            height={Math.max(8, 178 - mercuryTopY)}
            rx="3"
            fill={metrics.isExothermic ? '#E11D48' : '#0284C7'}
          />
          <circle
            cx="229"
            cy="184"
            r="9"
            fill={metrics.isExothermic ? '#E11D48' : '#0284C7'}
          />

          {/* Isı Akışı Göstergesi */}
          <g transform="translate(310, 74)">
            <rect
              x="0"
              y="0"
              width="146"
              height="128"
              rx="10"
              className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <text x="73" y="24" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
              TERMAL AKIŞ
            </text>
            <text
              x="73"
              y="48"
              textAnchor="middle"
              className={`text-xs font-bold ${
                metrics.isExothermic
                  ? 'fill-rose-600 dark:fill-rose-400'
                  : 'fill-sky-600 dark:fill-sky-400'
              }`}
            >
              {metrics.reaction.typeLabel}
            </text>
            <text x="73" y="68" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] dark:fill-slate-300">
              {metrics.isExothermic ? 'Sistem → Suya Isı Verir' : 'Sudan → Sisteme Isı Alır'}
            </text>
            <line x1="16" y1="80" x2="130" y2="80" className="stroke-slate-200 dark:stroke-slate-800" />
            <text x="73" y="98" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
              T_ilk = 25.0 °C
            </text>
            <text
              x="73"
              y="116"
              textAnchor="middle"
              className={`font-mono text-[10.5px] font-bold ${
                metrics.isExothermic
                  ? 'fill-rose-700 dark:fill-rose-300'
                  : 'fill-sky-700 dark:fill-sky-300'
              }`}
            >
              T_son = {metrics.finalTempC} °C
            </text>
          </g>

          <text x="194" y="236" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">
            m_su = {waterMassG} g · c = 4.18 J/g°C
          </text>
          <text x="240" y="254" textAnchor="middle" className="fill-indigo-700 font-mono text-[9.5px] font-semibold dark:fill-indigo-300">
            {metrics.reaction.equation}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Kalorimetri İlkesi: </span>
          Yalıtımlı kapta tepkimenin verdiği ısı suya geçer (<span className="font-mono font-semibold">q_tepkime = −q_su</span>). Ekzotermik tepkimede su ısınır (<span className="font-mono">ΔH &lt; 0</span>), endotermik tepkimede su soğur (<span className="font-mono">ΔH &gt; 0</span>).
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Tepkime Seçin
            </p>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {CALORIMETER_REACTIONS.map((rxn) => (
                <button
                  key={rxn.id}
                  type="button"
                  data-testid={`rxn-${rxn.id}`}
                  onClick={() => setReactionId(rxn.id)}
                  className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    reactionId === rxn.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {rxn.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="cal-mol-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Tepkimeye Giren Mol (n)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {moles.toFixed(2)} mol
              </span>
            </div>
            <input
              id="cal-mol-slider"
              type="range"
              min={0.05}
              max={0.35}
              step={0.05}
              value={moles}
              onChange={(e) => setMoles(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="cal-mass-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Kalorimetre Suyu Kütlesi (m)
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {waterMassG} g
              </span>
            </div>
            <input
              id="cal-mass-slider"
              type="range"
              min={100}
              max={300}
              step={25}
              value={waterMassG}
              onChange={(e) => setWaterMassG(Number(e.target.value))}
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
              <dt className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                <Thermometer className="h-3 w-3" aria-hidden="true" />
                <span>Suyun Isı Değişimi (q_su)</span>
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {metrics.qWaterJ >= 0 ? `+${metrics.qWaterJ}` : metrics.qWaterJ} J
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Tepkime Entalpisi (q_tep)
              </dt>
              <dd
                className={`mt-0.5 font-mono text-sm font-semibold tabular-nums ${
                  metrics.isExothermic
                    ? 'text-rose-700 dark:text-rose-300'
                    : 'text-sky-700 dark:text-sky-300'
                }`}
              >
                {metrics.qReactionKj >= 0 ? `+${metrics.qReactionKj}` : metrics.qReactionKj} kJ
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="calorimeter-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Number(observedExo) + Number(observedEndo)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Hem suyu ısıtan bir <strong className="font-semibold">Ekzotermik</strong> tepkimeyi hem de
            suyu soğutan bir <strong className="font-semibold">Endotermik</strong> tepkimeyi (ör. NH₄NO₃ + Su)
            test ederek ΔT işaretlerini karşılaştırın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT1K1KalorimetreComponent;
