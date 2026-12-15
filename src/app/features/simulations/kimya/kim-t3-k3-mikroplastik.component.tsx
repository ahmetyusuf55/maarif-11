import {
  CheckCircle2,
  Fish,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeMicroplasticBioaccumulation,
  isMicroplasticMissionComplete,
} from './kimya-t3-math';

export function KimT3K3MikroplastikComponent() {
  const [waterLoadPpm, setWaterLoadPpm] = useState<number>(40);
  const [plasticReductionPct, setPlasticReductionPct] = useState<number>(0);
  const [bioFilterOn, setBioFilterOn] = useState<boolean>(false);

  const [observedHighRisk, setObservedHighRisk] = useState<boolean>(true);
  const [observedLowRisk, setObservedLowRisk] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeMicroplasticBioaccumulation(waterLoadPpm, plasticReductionPct, bioFilterOn),
    [waterLoadPpm, plasticReductionPct, bioFilterOn],
  );

  useEffect(() => {
    if (metrics.humanLoad >= 2000) setObservedHighRisk(true);
    if (metrics.humanLoad < 600) setObservedLowRisk(true);
  }, [metrics.humanLoad]);

  const missionDone = isMicroplasticMissionComplete(observedHighRisk, observedLowRisk);

  const handleReset = () => {
    setWaterLoadPpm(40);
    setPlasticReductionPct(0);
    setBioFilterOn(false);
    setObservedHighRisk(true);
    setObservedLowRisk(false);
  };

  const humanRisk = metrics.trophicLevels[3].riskLabel;

  return (
    <div
      data-testid="sim-kim-mikroplastik-dongu"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Fish className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>Mikroplastik Biyobirikim Simülatörü</span>
          </div>
          <span
            data-testid="mp-risk-badge"
            className={`whitespace-nowrap font-mono text-xs font-semibold ${
              humanRisk === 'Düşük'
                ? 'text-emerald-700 dark:text-emerald-300'
                : humanRisk === 'Orta'
                  ? 'text-amber-700 dark:text-amber-300'
                  : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            Üst Tüketici Riski: {humanRisk}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Mikroplastik biyobirikim piramidi, insan yükü ${metrics.humanLoad} parçacık, risk ${humanRisk}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          <text x="240" y="24" textAnchor="middle" className="fill-slate-800 font-mono text-[10px] font-bold dark:fill-slate-200">
            Deniz Besin Zincirinde Biyolojik Büyüme (Biyomagnifikasyon)
          </text>

          {/* 4 Trofik Basamak Yatay Bar Grafiği */}
          {metrics.trophicLevels.map((lvl, idx) => {
            const y = 44 + idx * 46;
            // Log-like width so small plankton and huge human load are both clearly legible
            const widthPx = Math.max(
              14,
              Math.min(220, (Math.log10(lvl.particlesPerOrganism + 1) / 4.2) * 220),
            );
            const barClass =
              lvl.riskLabel === 'Düşük'
                ? 'fill-emerald-500'
                : lvl.riskLabel === 'Orta'
                  ? 'fill-amber-500'
                  : lvl.riskLabel === 'Yüksek'
                    ? 'fill-orange-500'
                    : 'fill-rose-600';

            return (
              <g key={lvl.id}>
                <text x="24" y={y + 18} className="fill-slate-700 text-[10px] font-semibold dark:fill-slate-200">
                  {idx + 1}. {lvl.name}
                </text>
                <rect x="166" y={y + 6} width="220" height="18" rx="5" className="fill-slate-100 dark:fill-slate-800" />
                <rect x="166" y={y + 6} width={widthPx} height="18" rx="5" className={barClass} />
                <text x="394" y={y + 19} className="fill-slate-800 font-mono text-[9.5px] font-bold dark:fill-slate-200">
                  {lvl.particlesPerOrganism.toLocaleString('tr-TR')} pç
                </text>
              </g>
            );
          })}

          <rect x="24" y="226" width="432" height="24" rx="6" className="fill-sky-50 stroke-sky-200 dark:fill-sky-950/50 dark:stroke-sky-800" />
          <text x="240" y="242" textAnchor="middle" className="fill-sky-800 font-mono text-[9.5px] font-semibold dark:fill-sky-200">
            Etkin Su Mikroplastik Yükü: {metrics.effectiveWaterLoad} ppm · Biyo-Filtre: {bioFilterOn ? 'AKTİF (−%65)' : 'KAPALI'}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Sürdürülebilirlik: </span>
          Parçalanamayan polimer atıklar (mikroplastikler) besin zincirinde her basamakta katlanarak birikir.
          Kaynağında plastik azaltımı ve arıtma filtreleri biyobirikimi hızla düşürür.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="mp-water-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Başlangıç Su Kirlilik Yükü
              </label>
              <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                {waterLoadPpm} ppm
              </span>
            </div>
            <input
              id="mp-water-slider"
              type="range"
              min={10}
              max={80}
              step={10}
              value={waterLoadPpm}
              onChange={(e) => setWaterLoadPpm(Number(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 dark:accent-rose-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="mp-reduce-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Tek Kullanımlık Plastik Azaltımı
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                %{plasticReductionPct}
              </span>
            </div>
            <input
              id="mp-reduce-slider"
              type="range"
              min={0}
              max={80}
              step={10}
              value={plasticReductionPct}
              onChange={(e) => setPlasticReductionPct(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              data-testid="toggle-biofilter"
              onClick={() => setBioFilterOn((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                bioFilterOn
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{bioFilterOn ? 'Biyo-Filtre Aktif (−%65)' : 'Biyo-Filtreyi Aç'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Üst Tüketici Yükü</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.humanLoad.toLocaleString('tr-TR')} pç
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Ekolojik Risk</dt>
              <dd
                className={`mt-0.5 text-sm font-semibold ${
                  humanRisk === 'Düşük'
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : humanRisk === 'Orta'
                      ? 'text-amber-700 dark:text-amber-300'
                      : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                {humanRisk}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="mp-mission-box"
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
                : `${Number(observedHighRisk) + Number(observedLowRisk)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Kritik düzeydeki biyobirikimi gözlemledikten sonra <strong className="font-semibold">Plastik Azaltımı</strong> ve{' '}
            <strong className="font-semibold">Biyo-Filtre</strong>yi birlikte uygulayarak üst tüketici
            yükünü <span className="font-mono font-semibold">&lt; 600 pç</span> düzeyine indirin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default KimT3K3MikroplastikComponent;
