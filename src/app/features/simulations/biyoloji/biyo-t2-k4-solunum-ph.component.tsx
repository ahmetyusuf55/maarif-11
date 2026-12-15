import {
  CheckCircle2,
  Mountain,
  RotateCcw,
  Sparkles,
  Wind,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeRespirationPh,
  isRespirationMissionComplete,
  type ActivityLevel,
} from './homeostazi-math';

const ACTIVITY_OPTIONS: readonly { id: ActivityLevel; label: string }[] = [
  { id: 'uyku', label: 'Uyku' },
  { id: 'yuruyus', label: 'Yürüyüş' },
  { id: 'kosu', label: 'Koşu' },
];

export function BiyoT2K4SolunumPhComponent() {
  const [activity, setActivity] = useState<ActivityLevel>('yuruyus');
  const [altitudeM, setAltitudeM] = useState<number>(0);

  const [observedRunPhDrop, setObservedRunPhDrop] = useState<boolean>(false);
  const [observedHighAltitude, setObservedHighAltitude] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeRespirationPh(activity, altitudeM),
    [activity, altitudeM],
  );

  useEffect(() => {
    if (activity === 'kosu' && metrics.bloodPh <= 7.34) {
      setObservedRunPhDrop(true);
    }
    if (altitudeM >= 2500) {
      setObservedHighAltitude(true);
    }
  }, [activity, metrics.bloodPh, altitudeM]);

  const missionDone = isRespirationMissionComplete(
    observedRunPhDrop,
    observedHighAltitude,
  );

  const handleReset = () => {
    setActivity('yuruyus');
    setAltitudeM(0);
    setObservedRunPhDrop(false);
    setObservedHighAltitude(false);
  };

  // pH bar marker position (7.25 -> 0%, 7.45 -> 100%)
  const phPosPx = 46 + ((metrics.bloodPh - 7.25) / 0.2) * 388;
  const diaphragmDrop = activity === 'kosu' ? 14 : activity === 'yuruyus' ? 7 : 2;

  return (
    <div
      data-testid="sim-biyo-solunum-ph"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Alveol Gaz Değişimi, Bohr Etkisi ve Kan pH Metresi */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Wind className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>Alveol Gaz Değişimi, CO₂ Tamponu ve Bohr Etkisi</span>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {metrics.breathsPerMin} soluk/dk
          </span>
        </div>

        <svg
          viewBox="0 0 480 265"
          role="img"
          aria-label={`Solunum gaz değişimi ve kan pH metresi, pH ${metrics.bloodPh}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Sol Üst: Akciğer Alveol Kesesi */}
          <circle
            cx="132"
            cy="88"
            r={44 + diaphragmDrop * 0.45}
            className="fill-sky-100/70 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400"
            strokeWidth="2"
          />
          <text x="132" y="82" textAnchor="middle" className="fill-sky-900 text-[10px] font-bold dark:fill-sky-200">
            Alveol Kesesi
          </text>
          <text x="132" y="98" textAnchor="middle" className="fill-sky-700 font-mono text-[9.5px] dark:fill-sky-300">
            O₂ Oranı: %{metrics.ambientO2Pct}
          </text>

          {/* Alveol -> Kılcal Damar O2 / CO2 Geçişi */}
          <path
            d="M 184 74 L 254 74"
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="2.5"
          />
          <text x="219" y="67" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] font-semibold dark:fill-emerald-300">
            O₂ → HbO₂
          </text>
          <path
            d="M 254 102 L 184 102"
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth="2.5"
            strokeDasharray="4 2"
          />
          <text x="219" y="116" textAnchor="middle" className="fill-rose-700 font-mono text-[9px] font-semibold dark:fill-rose-300">
            ← CO₂ ({metrics.bloodCo2MmHg} mmHg)
          </text>

          {/* Sağ Üst: Doku Kılcalı & Bohr Etkisi */}
          <rect
            x="262"
            y="44"
            width="192"
            height="88"
            rx="14"
            className="fill-rose-50/80 stroke-rose-500/80 dark:fill-rose-950/45 dark:stroke-rose-400/75"
            strokeWidth="1.75"
          />
          <text x="358" y="66" textAnchor="middle" className="fill-rose-900 text-[10px] font-bold dark:fill-rose-200">
            Doku Kılcalı & Bohr Etkisi
          </text>
          <text x="358" y="84" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] dark:fill-slate-300">
            CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻
          </text>
          <text x="358" y="106" textAnchor="middle" className="fill-emerald-700 font-mono text-[10.5px] font-semibold dark:fill-emerald-300">
            Hb O₂ Bırakma: %{metrics.bohrO2ReleasePct}
          </text>

          {/* Diyafram Kubbesi */}
          <path
            d={`M 62 ${162 + diaphragmDrop} Q 132 ${144 + diaphragmDrop} 202 ${162 + diaphragmDrop}`}
            fill="none"
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text x="132" y="186" textAnchor="middle" className="fill-indigo-700 text-[9px] font-semibold dark:fill-indigo-300">
            Diyafram ({activity === 'kosu' ? 'Hızlı Kasılım' : 'Ritmik Hareket'})
          </text>

          {/* Alt: Canlı Kan pH Ölçeği (7.25 .. 7.45) */}
          <text x="46" y="210" className="fill-slate-700 text-[9.5px] font-semibold dark:fill-slate-300">
            Canlı Kan pH Ölçeği
          </text>
          <text x="434" y="210" textAnchor="end" className="fill-emerald-700 font-mono text-[10px] font-bold dark:fill-emerald-300">
            pH = {metrics.bloodPh.toFixed(2)}
          </text>

          <rect x="46" y="218" width="130" height="14" rx="4" className="fill-rose-500/35 dark:fill-rose-500/45" />
          <rect x="176" y="218" width="130" height="14" className="fill-amber-500/30 dark:fill-amber-500/40" />
          <rect x="306" y="218" width="128" height="14" rx="4" className="fill-emerald-500/35 dark:fill-emerald-500/45" />

          {/* pH İmleci */}
          <circle
            cx={Math.max(52, Math.min(428, phPosPx))}
            cy="225"
            r="7"
            className="fill-slate-900 stroke-white dark:fill-white dark:stroke-slate-900"
            strokeWidth="2"
          />
          <text x="46" y="248" className="fill-rose-700 font-mono text-[9px] dark:fill-rose-300">
            7.25 (Asidik / Yüksek CO₂)
          </text>
          <text x="434" y="248" textAnchor="end" className="fill-emerald-700 font-mono text-[9px] dark:fill-emerald-300">
            7.45 (Normal)
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Omurilik Soğanı Yanıtı:{' '}
          </span>
          {metrics.medullaSignalLabel}.
        </div>
      </div>

      {/* Sağ Bölge */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Fiziksel Aktivite Düzeyi
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {ACTIVITY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`activity-${opt.id}`}
                  onClick={() => setActivity(opt.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activity === opt.id
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="altitude-slider"
                className="inline-flex items-center gap-1 font-semibold text-slate-900 dark:text-slate-100"
              >
                <Mountain className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Rakım (Yükseklik)</span>
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {altitudeM} m
              </span>
            </div>
            <input
              id="altitude-slider"
              type="range"
              min={0}
              max={4000}
              step={250}
              value={altitudeM}
              onChange={(e) => setAltitudeM(Number(e.target.value))}
              className="mt-2 w-full accent-sky-600 dark:accent-sky-400"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400">
              <span>0 m (Deniz)</span>
              <span>2000 m</span>
              <span>4000 m (Zirve)</span>
            </div>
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
                Kan pH / CO₂
              </dt>
              <dd
                data-testid="resp-ph-val"
                className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-emerald-700 sm:text-sm dark:text-emerald-400"
              >
                {metrics.bloodPh.toFixed(2)} · {metrics.bloodCo2MmHg} mmHg
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Solunum Hızı
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                {metrics.breathsPerMin} /dk
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="resp-mission-box"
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
                <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              )}
              <span>Keşif Görevi</span>
            </span>
            <span
              className={`text-xs font-semibold ${
                missionDone
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {missionDone
                ? 'Görev Tamamlandı'
                : `${Number(observedRunPhDrop) + Number(observedHighAltitude)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="font-semibold">Koşu</strong> moduna geçerek CO₂ kaynaklı pH düşüşünü
            ve Bohr etkisini gözlemleyin; ardından rakımı{' '}
            <span className="font-mono font-semibold">≥ 2500 m</span> yaparak yüksek irtifa
            uyumunu test edin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT2K4SolunumPhComponent;
