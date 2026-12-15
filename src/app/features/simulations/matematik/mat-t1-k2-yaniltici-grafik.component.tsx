import { AlertTriangle, CheckCircle2, Eye, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeMisleadingChartMetrics,
  isChartDetectiveMissionComplete,
  type ChartBarDatum,
} from './istatistik-math';

interface DetectiveScenario {
  id: string;
  label: string;
  headline: string;
  metricUnit: string;
  confounderLabel: string;
  confounderExplanation: string;
  defaultYStart: number;
  maxY: number;
  bars: readonly ChartBarDatum[];
}

const DETECTIVE_SCENARIOS: readonly DetectiveScenario[] = [
  {
    id: 'dondurma-bogulma',
    label: 'Dondurma vs Boğulma',
    headline: 'Aylık Dondurma Satışı ve Boğulma Vakaları (İndeks)',
    metricUnit: 'puan',
    confounderLabel: 'Ortalama Hava Sıcaklığı (°C)',
    confounderExplanation:
      'Üçüncü gizli değişken olan yaz sıcaklığı hem dondurma tüketimini hem de denize girme sıklığını birlikte artırır; dondurma boğulmaya sebep olmaz.',
    defaultYStart: 72,
    maxY: 100,
    bars: [
      { label: 'Nis', value: 78, confounderValue: 18 },
      { label: 'May', value: 82, confounderValue: 23 },
      { label: 'Haz', value: 88, confounderValue: 29 },
      { label: 'Tem', value: 94, confounderValue: 34 },
    ],
  },
  {
    id: 'pazar-payi',
    label: 'Reklam Abartısı',
    headline: 'Müşteri Memnuniyeti Oranı (%) — 4 Marka',
    metricUnit: '%',
    confounderLabel: 'Fiyat / Şube Erişim Puanı',
    confounderExplanation:
      'Memnuniyet farkı gerçekte yalnızca %92 ile %98 arasındadır. Eksen 90’dan başlatıldığında 6 puanlık fark 4 kat üstünlük gibi algılanır.',
    defaultYStart: 90,
    maxY: 100,
    bars: [
      { label: 'Marka A', value: 92, confounderValue: 74 },
      { label: 'Marka B', value: 94, confounderValue: 79 },
      { label: 'Marka C', value: 95, confounderValue: 82 },
      { label: 'Marka D', value: 98, confounderValue: 88 },
    ],
  },
  {
    id: 'itfaiye-hasar',
    label: 'İtfaiye & Yangın Hasarı',
    headline: 'Olay Başına Araç Sayısı ve Maddi Hasar Skoru',
    metricUnit: 'birim',
    confounderLabel: 'Yangının İlk Büyüklüğü (m²)',
    confounderExplanation:
      'İtfaiye araçları hasara neden olmaz; yangının başlangıç büyüklüğü hem sevk edilen araç sayısını hem de maddi hasarı belirleyen gizli değişkendir.',
    defaultYStart: 76,
    maxY: 100,
    bars: [
      { label: '1 Araç', value: 80, confounderValue: 20 },
      { label: '2 Araç', value: 84, confounderValue: 45 },
      { label: '3 Araç', value: 89, confounderValue: 70 },
      { label: '4 Araç', value: 95, confounderValue: 92 },
    ],
  },
];

const CHART_W = 260;
const CHART_H = 220;
const PAD_L = 36;
const PAD_R = 14;
const PAD_T = 20;
const PAD_B = 34;
const PLOT_W = CHART_W - PAD_L - PAD_R;
const PLOT_H = CHART_H - PAD_T - PAD_B;

export function MatT1K2YanilticiGrafikComponent() {
  const [scenarioId, setScenarioId] = useState<string>(DETECTIVE_SCENARIOS[0].id);
  const [yAxisStart, setYAxisStart] = useState<number>(DETECTIVE_SCENARIOS[0].defaultYStart);
  const [sampleSize, setSampleSize] = useState<number>(60);
  const [isBiasedSample, setIsBiasedSample] = useState<boolean>(true);
  const [showConfounder, setShowConfounder] = useState<boolean>(false);
  const [sawHighExaggeration, setSawHighExaggeration] = useState<boolean>(false);

  const scenario =
    DETECTIVE_SCENARIOS.find((s) => s.id === scenarioId) ?? DETECTIVE_SCENARIOS[0];

  const values = useMemo(() => scenario.bars.map((b) => b.value), [scenario]);
  const maxAllowedYStart = Math.max(0, Math.min(...values) - 2);
  const effectiveYStart = Math.min(yAxisStart, maxAllowedYStart);

  const metrics = useMemo(
    () =>
      computeMisleadingChartMetrics(
        values,
        effectiveYStart,
        sampleSize,
        isBiasedSample,
      ),
    [values, effectiveYStart, sampleSize, isBiasedSample],
  );

  useEffect(() => {
    if (metrics.exaggerationFactor >= 2.5) {
      setSawHighExaggeration(true);
    }
  }, [metrics.exaggerationFactor]);

  // Track if student has actively observed >= 2.5x visual distortion
  const distortionObserved = sawHighExaggeration || metrics.exaggerationFactor >= 2.5;
  const missionDone = isChartDetectiveMissionComplete(
    distortionObserved,
    effectiveYStart,
    showConfounder,
    isBiasedSample,
  );

  const handleYStartChange = (nextVal: number) => {
    setYAxisStart(nextVal);
  };

  const handleSelectScenario = (id: string) => {
    const found = DETECTIVE_SCENARIOS.find((s) => s.id === id) ?? DETECTIVE_SCENARIOS[0];
    setScenarioId(found.id);
    setYAxisStart(found.defaultYStart);
    setSawHighExaggeration(false);
    setShowConfounder(false);
    setIsBiasedSample(true);
  };

  const handleReset = () => {
    handleSelectScenario(DETECTIVE_SCENARIOS[0].id);
    setSampleSize(60);
  };

  const renderBarChart = (
    yMin: number,
    yMax: number,
    accentClass: string,
    includeConfounder: boolean,
  ) => {
    const barGap = 14;
    const barCount = scenario.bars.length;
    const barWidth = (PLOT_W - barGap * (barCount + 1)) / barCount;
    const range = Math.max(1, yMax - yMin);
    const ticks = [yMin, Math.round(yMin + range / 2), yMax];

    const confounderPoints = scenario.bars
      .map((bar, idx) => {
        const cx = PAD_L + barGap + idx * (barWidth + barGap) + barWidth / 2;
        const norm = Math.min(1, Math.max(0, bar.confounderValue / 100));
        const cy = PAD_T + (1 - norm) * PLOT_H;
        return `${cx.toFixed(1)},${cy.toFixed(1)}`;
      })
      .join(' ');

    return (
      <svg
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        role="img"
        aria-label={`Sütun grafiği, düşey eksen başlangıcı ${yMin}`}
        className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
      >
        {ticks.map((t) => {
          const ty = PAD_T + ((yMax - t) / range) * PLOT_H;
          return (
            <g key={t}>
              <line
                x1={PAD_L}
                y1={ty}
                x2={CHART_W - PAD_R}
                y2={ty}
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth="1"
              />
              <text
                x={PAD_L - 6}
                y={ty + 3}
                textAnchor="end"
                className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400"
              >
                {t}
              </text>
            </g>
          );
        })}

        {/* Eksenler */}
        <line
          x1={PAD_L}
          y1={PAD_T}
          x2={PAD_L}
          y2={CHART_H - PAD_B}
          className="stroke-slate-400 dark:stroke-slate-600"
          strokeWidth="1.25"
        />
        <line
          x1={PAD_L}
          y1={CHART_H - PAD_B}
          x2={CHART_W - PAD_R}
          y2={CHART_H - PAD_B}
          className="stroke-slate-400 dark:stroke-slate-600"
          strokeWidth="1.25"
        />

        {/* Kesik Eksen Göstergesi */}
        {yMin > 0 && (
          <path
            d={`M ${PAD_L - 5} ${CHART_H - PAD_B - 6} L ${PAD_L + 5} ${CHART_H - PAD_B - 10} M ${PAD_L - 5} ${CHART_H - PAD_B - 11} L ${PAD_L + 5} ${CHART_H - PAD_B - 15}`}
            className="stroke-amber-600 dark:stroke-amber-400"
            strokeWidth="1.75"
            fill="none"
          />
        )}

        {/* Sütunlar */}
        {scenario.bars.map((bar, idx) => {
          const bx = PAD_L + barGap + idx * (barWidth + barGap);
          const ratio = Math.max(0.02, Math.min(1, (bar.value - yMin) / range));
          const bh = ratio * PLOT_H;
          const by = CHART_H - PAD_B - bh;
          return (
            <g key={bar.label}>
              <rect
                x={bx}
                y={by}
                width={barWidth}
                height={bh}
                rx="4"
                className={accentClass}
              />
              <text
                x={bx + barWidth / 2}
                y={by - 5}
                textAnchor="middle"
                className="fill-slate-800 font-mono text-[9.5px] font-semibold dark:fill-slate-200"
              >
                {bar.value}
              </text>
              <text
                x={bx + barWidth / 2}
                y={CHART_H - PAD_B + 15}
                textAnchor="middle"
                className="fill-slate-600 text-[9.5px] font-medium dark:fill-slate-400"
              >
                {bar.label}
              </text>
            </g>
          );
        })}

        {/* 3. Gizli (Karıştırıcı) Değişken Katmanı */}
        {includeConfounder && (
          <g>
            <polyline
              points={confounderPoints}
              fill="none"
              className="stroke-amber-500 dark:stroke-amber-400"
              strokeWidth="2.25"
              strokeDasharray="4 2"
            />
            {scenario.bars.map((bar, idx) => {
              const cx = PAD_L + barGap + idx * (barWidth + barGap) + barWidth / 2;
              const norm = Math.min(1, Math.max(0, bar.confounderValue / 100));
              const cy = PAD_T + (1 - norm) * PLOT_H;
              return (
                <circle
                  key={`c-${bar.label}`}
                  cx={cx}
                  cy={cy}
                  r="4"
                  className="fill-amber-500 stroke-white dark:fill-amber-400 dark:stroke-slate-900"
                  strokeWidth="1.5"
                />
              );
            })}
          </g>
        )}
      </svg>
    );
  };

  return (
    <div
      data-testid="sim-mat-grafik-dedektifi"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Yan Yana Gerçek vs Manipüle Grafik Sahnesi */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Aynı Verinin İki Farklı Görsel Sunumu
          </p>
          <h4 className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
            {scenario.headline}
          </h4>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="whitespace-nowrap font-semibold text-emerald-700 dark:text-emerald-400">
                Dürüst (y₀ = 0)
              </span>
              <span className="whitespace-nowrap font-mono tabular-nums text-slate-500 dark:text-slate-400">
                Oran: {metrics.realRatio.toFixed(2)}×
              </span>
            </div>
            {renderBarChart(
              0,
              scenario.maxY,
              'fill-emerald-600/85 dark:fill-emerald-500/85',
              showConfounder,
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span
                className={`whitespace-nowrap font-semibold ${
                  effectiveYStart > 0
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-blue-700 dark:text-blue-400'
                }`}
              >
                İncelenen (y₀ = {effectiveYStart})
              </span>
              <span className="whitespace-nowrap font-mono tabular-nums text-slate-500 dark:text-slate-400">
                Görsel: {metrics.visualRatio.toFixed(2)}×
              </span>
            </div>
            {renderBarChart(
              effectiveYStart,
              scenario.maxY,
              effectiveYStart > 0
                ? 'fill-rose-500/85 dark:fill-rose-400/85'
                : 'fill-blue-600/85 dark:fill-blue-400/85',
              showConfounder,
            )}
          </div>
        </div>

        {/* Gizli Değişken Açıklama Bandı */}
        {showConfounder ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-100">
            <span className="font-semibold">
              3. Gizli Değişken ({scenario.confounderLabel}):{' '}
            </span>
            {scenario.confounderExplanation}
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            İpucu: &ldquo;3. Gizli Değişkeni Göster&rdquo; anahtarını açarak korelasyon ile
            nedensellik arasındaki farkı görün.
          </p>
        )}
      </div>

      {/* Sağ Bölge: Sürgüler, Teşhis Paneli ve Keşif Görevi */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {/* Hazır Senaryolar */}
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              İnceleme Dosyaları
            </p>
            <div className="flex flex-wrap gap-1.5">
              {DETECTIVE_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScenario(sc.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    scenarioId === sc.id
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sürgü 1: Düşey Eksen Başlangıcı */}
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="detective-y-start"
                className="font-semibold text-slate-900 dark:text-slate-100"
              >
                Düşey Eksen Başlangıcı (y₀)
              </label>
              <span
                data-testid="detective-y-start-val"
                className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-300"
              >
                {effectiveYStart} {scenario.metricUnit}
              </span>
            </div>
            <input
              id="detective-y-start"
              type="range"
              min={0}
              max={maxAllowedYStart}
              step={1}
              value={effectiveYStart}
              onChange={(e) => handleYStartChange(Number(e.target.value))}
              className="mt-2 w-full accent-blue-600 dark:accent-blue-400"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] tabular-nums text-slate-400">
              <span>0 (Dürüst)</span>
              <span>{maxAllowedYStart} (Maks. Kesik)</span>
            </div>
          </div>

          {/* Sürgü 2: Örneklem Büyüklüğü */}
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="detective-sample-size"
                className="font-semibold text-slate-900 dark:text-slate-100"
              >
                Örneklem Büyüklüğü (n)
              </label>
              <span className="font-mono font-semibold tabular-nums text-slate-800 dark:text-slate-200">
                {sampleSize} kişi (±%{metrics.marginOfErrorPct})
              </span>
            </div>
            <input
              id="detective-sample-size"
              type="range"
              min={20}
              max={1600}
              step={20}
              value={sampleSize}
              onChange={(e) => setSampleSize(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          {/* Anahtarlar ve Sıfırla */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="toggle-confounder-btn"
              onClick={() => setShowConfounder((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showConfounder
                  ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500/70 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>3. Gizli Değişken: {showConfounder ? 'Açık' : 'Kapalı'}</span>
            </button>

            <button
              type="button"
              data-testid="toggle-bias-btn"
              onClick={() => setIsBiasedSample((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                !isBiasedSample
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-600/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
              }`}
            >
              {isBiasedSample ? (
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isBiasedSample ? 'Yanlı Örneklem' : 'Yansız (Rastgele)'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>

          {/* Anlık Teşhis Sayısal Paneli */}
          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Görsel Abartı Katı
              </dt>
              <dd
                data-testid="detective-exaggeration"
                className={`mt-0.5 font-mono text-base font-semibold tabular-nums ${
                  metrics.distortionLevel === 'severe'
                    ? 'text-rose-700 dark:text-rose-400'
                    : metrics.distortionLevel === 'moderate'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {metrics.exaggerationFactor.toFixed(2)}×
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Ölçek Teşhisi
              </dt>
              <dd className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {metrics.distortionLabel}
              </dd>
            </div>
            <div className="col-span-2 rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Örneklem Güvenirliği
              </dt>
              <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {metrics.reliabilityLabel} · Tahmini hata payı ±%{metrics.marginOfErrorPct}
              </dd>
            </div>
          </dl>
        </div>

        {/* Otomatik Doğrulamalı Keşif Görevi */}
        <div
          data-testid="detective-mission-box"
          className={`rounded-xl border p-4 transition-colors ${
            missionDone
              ? 'border-emerald-300 bg-emerald-50/90 dark:border-emerald-800 dark:bg-emerald-950/40'
              : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
              {missionDone ? (
                <CheckCircle2
                  className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              ) : (
                <Sparkles
                  className="h-4 w-4 text-blue-600 dark:text-blue-400"
                  aria-hidden="true"
                />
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
                : distortionObserved
                  ? 'Adım 2/2: Düzelt'
                  : 'Adım 1/2: Çarpıtmayı Gör'}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce düşey ekseni keserek görsel abartının <span className="font-mono">≥ 2,5×</span>{' '}
            olduğunu gözlemleyin; ardından ekseni <span className="font-mono">y₀ = 0</span> yapın,
            örneklemi yansız hale getirin ve 3. gizli değişkeni açarak yanıltıcı grafiği çürütün.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT1K2YanilticiGrafikComponent;
