import {
  CheckCircle2,
  Droplets,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeAcidBasePh,
  ELECTROLYTE_PRESETS,
  isAcidBaseMissionComplete,
  type ElectrolyteId,
} from './kimya-t2-math';

export function KimT2K3AsitBazPhComponent() {
  const [electrolyteId, setElectrolyteId] = useState<ElectrolyteId>('hcl');
  const [molarity, setMolarity] = useState<number>(0.1);

  const [observedStrongAcid, setObservedStrongAcid] = useState<boolean>(true);
  const [observedWeakAcid, setObservedWeakAcid] = useState<boolean>(false);
  const [observedBase, setObservedBase] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeAcidBasePh(electrolyteId, molarity),
    [electrolyteId, molarity],
  );

  useEffect(() => {
    if (electrolyteId === 'hcl') setObservedStrongAcid(true);
    if (electrolyteId === 'ch3cooh') setObservedWeakAcid(true);
    if (electrolyteId === 'naoh' || electrolyteId === 'nh3') setObservedBase(true);
  }, [electrolyteId]);

  const missionDone = isAcidBaseMissionComplete(
    observedStrongAcid,
    observedWeakAcid,
    observedBase,
  );

  const handleReset = () => {
    setElectrolyteId('hcl');
    setMolarity(0.1);
    setObservedStrongAcid(true);
    setObservedWeakAcid(false);
    setObservedBase(false);
  };

  const isStrong = metrics.ionizationPct >= 99;
  const isAcid = metrics.pH < 7;
  const phMarkerX = 34 + (metrics.pH / 14) * 412;

  return (
    <div
      data-testid="sim-kim-asit-baz-ph"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Droplets className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Kuvvetli / Zayıf Asit-Baz İyonlaşma & pH Labı</span>
          </div>
          <span
            data-testid="ph-readout-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold tabular-nums ${
              isAcid
                ? 'text-rose-700 dark:text-rose-300'
                : 'text-indigo-700 dark:text-indigo-300'
            }`}
          >
            pH = {metrics.pH} · pOH = {metrics.pOH}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`${metrics.preset.name} çözeltisi, pH ${metrics.pH}, iyonlaşma yüzde ${metrics.ionizationPct}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Beher ve Çözelti */}
          <rect x="44" y="62" width="186" height="128" rx="10" className="fill-slate-50 stroke-slate-400 dark:fill-slate-950 dark:stroke-slate-600" strokeWidth="2.5" />
          <rect
            x="48"
            y="88"
            width="178"
            height="98"
            rx="6"
            fill={isAcid ? '#FDA4AF' : '#93C5FD'}
            fillOpacity="0.22"
          />

          {/* Alt Mikro Tanecikler: Kuvvetli = tamamen ayrışmış iyonlar, Zayıf = çoğunlukla molekül */}
          {isStrong ? (
            <>
              {[
                { x: 74, y: 112, t: isAcid ? 'H⁺' : 'OH⁻', c: isAcid ? 'fill-rose-600' : 'fill-indigo-600' },
                { x: 114, y: 152, t: isAcid ? 'H⁺' : 'OH⁻', c: isAcid ? 'fill-rose-600' : 'fill-indigo-600' },
                { x: 162, y: 116, t: isAcid ? 'H⁺' : 'OH⁻', c: isAcid ? 'fill-rose-600' : 'fill-indigo-600' },
                { x: 196, y: 156, t: isAcid ? 'H⁺' : 'OH⁻', c: isAcid ? 'fill-rose-600' : 'fill-indigo-600' },
                { x: 96, y: 124, t: isAcid ? 'Cl⁻' : 'Na⁺', c: 'fill-slate-600' },
                { x: 146, y: 160, t: isAcid ? 'Cl⁻' : 'Na⁺', c: 'fill-slate-600' },
                { x: 190, y: 118, t: isAcid ? 'Cl⁻' : 'Na⁺', c: 'fill-slate-600' },
              ].map((ion, idx) => (
                <g key={idx}>
                  <circle cx={ion.x} cy={ion.y} r="11" className={ion.c} />
                  <text x={ion.x} y={ion.y + 3.5} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                    {ion.t}
                  </text>
                </g>
              ))}
            </>
          ) : (
            <>
              {[
                { x: 84, y: 116 },
                { x: 144, y: 118 },
                { x: 192, y: 148 },
                { x: 108, y: 158 },
              ].map((mol, idx) => (
                <g key={idx}>
                  <rect x={mol.x - 18} y={mol.y - 10} width="36" height="20" rx="10" className="fill-amber-500/85" />
                  <text x={mol.x} y={mol.y + 3.5} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                    {isAcid ? 'HA' : 'NH₃'}
                  </text>
                </g>
              ))}
              <circle cx="164" cy="158" r="10" className={isAcid ? 'fill-rose-600' : 'fill-indigo-600'} />
              <text x="164" y="161" textAnchor="middle" className="fill-white font-mono text-[7.5px] font-bold">
                {isAcid ? 'H⁺' : 'OH⁻'}
              </text>
            </>
          )}

          <text x="137" y="48" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-bold dark:fill-slate-200">
            {metrics.preset.formula} ({molarity} M)
          </text>

          {/* İletkenlik Ampulü ve Dijital pH Metre */}
          <rect x="256" y="48" width="192" height="142" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="352" y="68" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
            İLETKENLİK & pH METRE
          </text>

          {/* Ampul */}
          <circle
            cx="306"
            cy="116"
            r="22"
            fill={isStrong ? '#FACC15' : '#FDE68A'}
            fillOpacity={isStrong ? 0.9 : 0.35}
            className="stroke-amber-500"
            strokeWidth="2"
          />
          <text x="306" y="120" textAnchor="middle" className="fill-slate-900 font-mono text-[8.5px] font-bold">
            {isStrong ? 'PARLAK' : 'SÖNÜK'}
          </text>
          <text x="306" y="156" textAnchor="middle" className="fill-slate-600 text-[9px] dark:fill-slate-400">
            İletkenlik
          </text>

          {/* Dijital pH ekranı */}
          <rect x="354" y="92" width="78" height="44" rx="6" className="fill-slate-900 dark:fill-slate-800" />
          <text x="393" y="109" textAnchor="middle" className="fill-slate-400 font-mono text-[8px]">
            pH METRE
          </text>
          <text x="393" y="127" textAnchor="middle" className="fill-emerald-400 font-mono text-sm font-bold">
            {metrics.pH}
          </text>
          <text x="393" y="156" textAnchor="middle" className="fill-slate-600 text-[9px] dark:fill-slate-400">
            İyonlaşma: %{metrics.ionizationPct}
          </text>

          {/* 0–14 pH Skalası */}
          <defs>
            <linearGradient id="phSpectrum" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="30%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#10B981" />
              <stop offset="75%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <rect x="34" y="214" width="412" height="14" rx="7" fill="url(#phSpectrum)" />
          <polygon
            points={`${phMarkerX},212 ${phMarkerX - 6},202 ${phMarkerX + 6},202`}
            className="fill-slate-900 dark:fill-white"
          />
          <text x="34" y="244" className="fill-rose-600 font-mono text-[8.5px] font-bold">0 (Kuvvetli Asit)</text>
          <text x="240" y="244" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] font-bold dark:fill-emerald-400">7 (Nötr)</text>
          <text x="446" y="244" textAnchor="end" className="fill-indigo-600 font-mono text-[8.5px] font-bold">14 (Kuvvetli Baz)</text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Kuvvetli vs Zayıf: </span>
          Eşit derişimde kuvvetli asit (HCl) suda <strong className="font-semibold">%100 iyonlaşırken</strong>,
          zayıf asit (CH₃COOH) kısmen iyonlaşır; bu nedenle pH değeri daha yüksek, iletkenliği daha düşüktür.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Çözelti Seçin (25 °C)
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {ELECTROLYTE_PRESETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`acidbase-${item.id}`}
                  onClick={() => setElectrolyteId(item.id)}
                  className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    electrolyteId === item.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono font-bold">{item.formula}</span>
                  <span className="block text-[10.5px] opacity-80">{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="ab-mol-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Başlangıç Derişimi (M)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {molarity.toFixed(2)} M
              </span>
            </div>
            <input
              id="ab-mol-slider"
              type="range"
              min={0.01}
              max={0.5}
              step={0.01}
              value={molarity}
              onChange={(e) => setMolarity(Number(e.target.value))}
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
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">İyonlaşma Yüzdesi</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                %{metrics.ionizationPct}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Elektrik İletkenliği</dt>
              <dd className="mt-0.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                {metrics.conductivityLevel}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="ab-mission-box"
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
                : `${Number(observedStrongAcid) + Number(observedWeakAcid) + Number(observedBase)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Eşit derişimde <strong className="font-semibold">HCl</strong> (kuvvetli asit),{' '}
            <strong className="font-semibold">CH₃COOH</strong> (zayıf asit) ve bir{' '}
            <strong className="font-semibold">baz</strong> (NaOH veya NH₃) çözeltisinin pH ve
            iyonlaşmasını karşılaştırın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT2K3AsitBazPhComponent;
