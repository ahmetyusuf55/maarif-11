import {
  CheckCircle2,
  FlaskConical,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeLeChatelierState,
  isLeChatelierMissionComplete,
  type LeChatelierStress,
} from './kimya-t2-math';

const STRESS_ACTIONS: readonly { id: LeChatelierStress; label: string }[] = [
  { id: 'denge', label: 'Başlangıç Dengesi' },
  { id: 'n2-ekle', label: 'N₂ Ekle' },
  { id: 'hacim-azalt', label: 'Hacmi Küçült (P ↑)' },
  { id: 'sicaklik-artir', label: 'Sıcaklığı Artır' },
  { id: 'katalizor', label: 'Fe Katalizörü Ekle' },
];

export function KimT2K2LeChatelierComponent() {
  const [stress, setStress] = useState<LeChatelierStress>('denge');
  const [tempC, setTempC] = useState<number>(420);
  const [pressureAtm, setPressureAtm] = useState<number>(180);

  const [observedTemp, setObservedTemp] = useState<boolean>(false);
  const [observedPressure, setObservedPressure] = useState<boolean>(false);
  const [observedCatalyst, setObservedCatalyst] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeLeChatelierState(stress, tempC, pressureAtm),
    [stress, tempC, pressureAtm],
  );

  useEffect(() => {
    if (stress === 'sicaklik-artir') setObservedTemp(true);
    if (stress === 'hacim-azalt') setObservedPressure(true);
    if (stress === 'katalizor') setObservedCatalyst(true);
  }, [stress]);

  const missionDone = isLeChatelierMissionComplete(
    observedTemp,
    observedPressure,
    observedCatalyst,
  );

  const handleReset = () => {
    setStress('denge');
    setTempC(420);
    setPressureAtm(180);
    setObservedTemp(false);
    setObservedPressure(false);
    setObservedCatalyst(false);
  };

  // Piston y moves down when volume shrinks
  const pistonY = stress === 'hacim-azalt' ? 92 : 62;

  return (
    <div
      data-testid="sim-kim-le-chatelier"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <FlaskConical className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Haber Prosesi Le Chatelier Reaktörü</span>
          </div>
          <span
            data-testid="lc-shift-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300"
          >
            NH₃ Verimi: %{metrics.nh3YieldPct}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Le Chatelier Haber reaktörü, NH3 verimi yüzde ${metrics.nh3YieldPct}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          <text x="240" y="24" textAnchor="middle" className="fill-slate-800 font-mono text-[10.5px] font-bold dark:fill-slate-200">
            N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) + 92 kJ (Ekzotermik)
          </text>

          {/* Pistonlu Reaktör Silindiri */}
          <rect x="34" y="42" width="164" height="176" rx="8" className="fill-slate-50 stroke-slate-400 dark:fill-slate-950 dark:stroke-slate-600" strokeWidth="2.5" />
          {/* Gaz Bölgesi */}
          <rect
            x="38"
            y={pistonY + 12}
            width="156"
            height={214 - (pistonY + 12)}
            rx="4"
            fill={stress === 'sicaklik-artir' ? '#FDA4AF' : '#A5B4FC'}
            fillOpacity="0.22"
          />
          {/* Hareketli Piston */}
          <rect x="36" y={pistonY} width="160" height="12" rx="3" className="fill-slate-500 dark:fill-slate-400" />
          <line x1="116" y1="36" x2="116" y2={pistonY} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="5" />
          <text x="116" y={pistonY + 34} textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-200">
            T = {tempC} °C · P = {pressureAtm} atm
          </text>
          <text x="116" y={pistonY + 54} textAnchor="middle" className="fill-indigo-700 font-mono text-[10px] font-bold dark:fill-indigo-300">
            {metrics.shiftDirection === 'sag'
              ? 'DENGE SAĞA KAYAR →'
              : metrics.shiftDirection === 'sol'
                ? '← DENGE SOLA KAYAR'
                : 'DENGE YÖNÜ SABİT'}
          </text>

          {/* Gaz Bileşimi Çubukları (Sağ) */}
          <rect x="220" y="42" width="236" height="176" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="338" y="62" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
            DENGE KARIŞIMI YÜZDESİ
          </text>
          {[
            { label: 'N₂', pct: metrics.n2BarPct, y: 80, barClass: 'fill-sky-500' },
            { label: 'H₂', pct: metrics.h2BarPct, y: 112, barClass: 'fill-indigo-500' },
            { label: 'NH₃', pct: metrics.nh3YieldPct, y: 144, barClass: 'fill-emerald-500' },
          ].map((row) => (
            <g key={row.label}>
              <text x="234" y={row.y + 11} className="fill-slate-700 font-mono text-[10px] font-bold dark:fill-slate-300">
                {row.label}
              </text>
              <rect x="266" y={row.y} width="142" height="14" rx="4" className="fill-slate-200 dark:fill-slate-800" />
              <rect x="266" y={row.y} width={(row.pct / 100) * 142} height="14" rx="4" className={row.barClass} />
              <text x="414" y={row.y + 11} className="fill-slate-700 font-mono text-[9.5px] font-bold dark:fill-slate-300">
                %{row.pct}
              </text>
            </g>
          ))}

          {/* K_c Durum Kutusu */}
          <rect
            x="228"
            y="176"
            width="220"
            height="28"
            rx="6"
            className={
              metrics.kcEffect === 'azalir'
                ? 'fill-rose-100 stroke-rose-400 dark:fill-rose-950/60 dark:stroke-rose-700'
                : 'fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
            }
          />
          <text
            x="338"
            y="193.5"
            textAnchor="middle"
            className={`font-mono text-[8.5px] font-bold ${
              metrics.kcEffect === 'azalir'
                ? 'fill-rose-700 dark:fill-rose-300'
                : 'fill-slate-700 dark:fill-slate-300'
            }`}
          >
            K_c: {metrics.kcEffect === 'azalir' ? 'AZALIR (Sadece T Değiştirir)' : 'DEĞİŞMEZ'}
          </text>

          <text x="240" y="246" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">
            4 mol gaz (N₂ + 3H₂) ⇌ 2 mol gaz (2NH₃) · Basınç artışı az mol tarafını destekler
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Le Chatelier Tepkisi: </span>
          {metrics.explanation}
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Dengeye Dış Etki Uygula
            </p>
            <div className="flex flex-wrap gap-1.5">
              {STRESS_ACTIONS.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  data-testid={`stress-${act.id}`}
                  onClick={() => setStress(act.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    stress === act.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {act.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="lc-temp-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Reaktör Sıcaklığı (T)
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {tempC} °C
              </span>
            </div>
            <input
              id="lc-temp-slider"
              type="range"
              min={300}
              max={600}
              step={20}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="lc-press-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Toplam Basınç (P)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {pressureAtm} atm
              </span>
            </div>
            <input
              id="lc-press-slider"
              type="range"
              min={50}
              max={300}
              step={10}
              value={pressureAtm}
              onChange={(e) => setPressureAtm(Number(e.target.value))}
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
        </div>

        <div
          data-testid="lc-mission-box"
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
                : `${Number(observedTemp) + Number(observedPressure) + Number(observedCatalyst)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="font-semibold">Hacmi Küçült</strong> (basınç),{' '}
            <strong className="font-semibold">Sıcaklığı Artır</strong> (K_c düşüşü) ve{' '}
            <strong className="font-semibold">Fe Katalizörü Ekle</strong> etkilerini ayrı ayrı test edin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT2K2LeChatelierComponent;
