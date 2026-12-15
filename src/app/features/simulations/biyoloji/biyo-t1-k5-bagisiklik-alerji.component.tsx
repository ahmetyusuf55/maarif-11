import {
  AlertTriangle,
  CheckCircle2,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  computeAllergyState,
  computeImmunityTelemetry,
  evaluateMemoryAntibody,
  evaluateVaccineVsSerum,
  isImmunityMissionComplete,
  type ImmunityMode,
} from './tepki2-math';

type ImmuneTab = 'antikor' | 'alerji';

const GW = 480;
const GH = 250;
const GL = 46;
const GR = 18;
const GT = 20;
const GB = 36;
const PW = GW - GL - GR;
const PH = GH - GT - GB;

function mapDay(day: number): number {
  return GL + (day / 56) * PW;
}

function mapAu(au: number): number {
  return GT + ((100 - au) / 100) * PH;
}

export function BiyoT1K5BagisiklikAlerjiComponent() {
  const [activeTab, setActiveTab] = useState<ImmuneTab>('antikor');
  const [mode, setMode] = useState<ImmunityMode>('hafiza');
  const [hasSecondExposure, setHasSecondExposure] = useState<boolean>(true);
  const [day, setDay] = useState<number>(14);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Allergy state
  const [allergenLoad, setAllergenLoad] = useState<number>(75);
  const [sensitized, setSensitized] = useState<boolean>(false);
  const [antihistamineOn, setAntihistamineOn] = useState<boolean>(false);

  // Mission trackers
  const [observedSecondaryPeak, setObservedSecondaryPeak] = useState<boolean>(false);
  const [comparedVaccineSerum, setComparedVaccineSerum] = useState<boolean>(false);
  const [triggeredAllergyHistamine, setTriggeredAllergyHistamine] =
    useState<boolean>(false);

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dt = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;

      setDay((prev) => {
        const next = prev + dt * 16;
        if (next >= 56) {
          setIsPlaying(false);
          return 56;
        }
        return Number(next.toFixed(1));
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
    };
  }, [isPlaying]);

  const telemetry = useMemo(
    () => computeImmunityTelemetry(day, mode, hasSecondExposure),
    [day, mode, hasSecondExposure],
  );

  const allergy = useMemo(
    () => computeAllergyState(allergenLoad, sensitized, antihistamineOn),
    [allergenLoad, sensitized, antihistamineOn],
  );

  useEffect(() => {
    if (
      mode === 'hafiza' &&
      hasSecondExposure &&
      day >= 33 &&
      telemetry.primaryOrVaccineAu >= 80
    ) {
      setObservedSecondaryPeak(true);
    }
  }, [mode, hasSecondExposure, day, telemetry.primaryOrVaccineAu]);

  useEffect(() => {
    if (activeTab === 'antikor' && mode === 'asi-serum') {
      setComparedVaccineSerum(true);
    }
  }, [activeTab, mode]);

  useEffect(() => {
    if (activeTab === 'alerji' && allergy.histamineReleasePct >= 60) {
      setTriggeredAllergyHistamine(true);
    }
  }, [activeTab, allergy.histamineReleasePct]);

  const missionDone = isImmunityMissionComplete(
    observedSecondaryPeak,
    comparedVaccineSerum,
    triggeredAllergyHistamine,
  );

  const memoryPath = useMemo(() => {
    const pts: string[] = [];
    for (let d = 0; d <= 56; d += 1) {
      const au = evaluateMemoryAntibody(d, hasSecondExposure);
      pts.push(`${d === 0 ? 'M' : 'L'} ${mapDay(d).toFixed(1)} ${mapAu(au).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [hasSecondExposure]);

  const { vaccinePath, serumPath } = useMemo(() => {
    const vPts: string[] = [];
    const sPts: string[] = [];
    for (let d = 0; d <= 56; d += 1) {
      const { vaccineAu, serumAu } = evaluateVaccineVsSerum(d);
      vPts.push(`${d === 0 ? 'M' : 'L'} ${mapDay(d).toFixed(1)} ${mapAu(vaccineAu).toFixed(1)}`);
      sPts.push(`${d === 0 ? 'M' : 'L'} ${mapDay(d).toFixed(1)} ${mapAu(serumAu).toFixed(1)}`);
    }
    return { vaccinePath: vPts.join(' '), serumPath: sPts.join(' ') };
  }, []);

  const handleReset = () => {
    setIsPlaying(false);
    setActiveTab('antikor');
    setMode('hafiza');
    setHasSecondExposure(true);
    setDay(14);
    setAllergenLoad(75);
    setSensitized(false);
    setAntihistamineOn(false);
    setObservedSecondaryPeak(false);
    setComparedVaccineSerum(false);
    setTriggeredAllergyHistamine(false);
  };

  // Histamine granules around mast cell
  const granuleCount = Math.round((allergy.histamineReleasePct / 100) * 18);

  return (
    <div
      data-testid="sim-biyo-bagisiklik-alerji"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Antikor Eğrisi veya Mast Hücresi Alerji Sahnesi */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-antikor"
              onClick={() => setActiveTab('antikor')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'antikor'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Antikor & Aşı-Serum</span>
            </button>
            <button
              type="button"
              data-testid="tab-alerji"
              onClick={() => setActiveTab('alerji')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'alerji'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Alerji & Histamin</span>
            </button>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {activeTab === 'antikor'
              ? `${telemetry.day}. Gün`
              : `Histamin: %${allergy.histamineReleasePct}`}
          </span>
        </div>

        {activeTab === 'antikor' ? (
          <svg
            viewBox={`0 0 ${GW} ${GH}`}
            role="img"
            aria-label={`Antikor yoğunluğu zaman grafiği, ${telemetry.day}. gün`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {[0, 25, 50, 75, 100].map((au) => {
              const y = mapAu(au);
              return (
                <g key={au}>
                  <line
                    x1={GL}
                    y1={y}
                    x2={GW - GR}
                    y2={y}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth="1"
                  />
                  <text
                    x={GL - 6}
                    y={y + 3}
                    textAnchor="end"
                    className="fill-slate-500 font-mono text-[9.5px] dark:fill-slate-400"
                  >
                    {au}
                  </text>
                </g>
              );
            })}

            {/* Eksenler */}
            <line
              x1={GL}
              y1={GT}
              x2={GL}
              y2={GH - GB}
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeWidth="1.25"
            />
            <line
              x1={GL}
              y1={GH - GB}
              x2={GW - GR}
              y2={GH - GB}
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeWidth="1.25"
            />

            {[0, 7, 14, 21, 28, 35, 42, 49, 56].map((d) => (
              <text
                key={d}
                x={mapDay(d)}
                y={GH - GB + 14}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400"
              >
                {d}g
              </text>
            ))}

            {/* Temas İşaretçileri */}
            {mode === 'hafiza' && (
              <g>
                <line
                  x1={mapDay(0)}
                  y1={GT}
                  x2={mapDay(0)}
                  y2={GH - GB}
                  className="stroke-blue-500/60 dark:stroke-blue-400/60"
                  strokeWidth="1.25"
                  strokeDasharray="3 2"
                />
                <text
                  x={mapDay(0) + 4}
                  y={GT + 10}
                  className="fill-blue-700 text-[8.5px] font-semibold dark:fill-blue-300"
                >
                  1. Temas
                </text>
                {hasSecondExposure && (
                  <>
                    <line
                      x1={mapDay(28)}
                      y1={GT}
                      x2={mapDay(28)}
                      y2={GH - GB}
                      className="stroke-emerald-600/70 dark:stroke-emerald-400/70"
                      strokeWidth="1.5"
                      strokeDasharray="4 2"
                    />
                    <text
                      x={mapDay(28) + 4}
                      y={GT + 10}
                      className="fill-emerald-700 text-[8.5px] font-semibold dark:fill-emerald-300"
                    >
                      2. Temas (Hafıza)
                    </text>
                  </>
                )}
              </g>
            )}

            {/* Eğriler */}
            {mode === 'hafiza' ? (
              <path
                d={memoryPath}
                fill="none"
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            ) : (
              <>
                <path
                  d={vaccinePath}
                  fill="none"
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d={serumPath}
                  fill="none"
                  className="stroke-amber-600 dark:stroke-amber-400"
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                  strokeLinecap="round"
                />
                <text
                  x={GW - GR - 4}
                  y={mapAu(72)}
                  textAnchor="end"
                  className="fill-emerald-700 text-[9px] font-semibold dark:fill-emerald-300"
                >
                  Aşı (Aktif)
                </text>
                <text
                  x={mapDay(6)}
                  y={mapAu(58)}
                  className="fill-amber-700 text-[9px] font-semibold dark:fill-amber-300"
                >
                  Serum (Pasif)
                </text>
              </>
            )}

            {/* Canlı Gün İmleci */}
            <line
              x1={mapDay(day)}
              y1={GT}
              x2={mapDay(day)}
              y2={GH - GB}
              className="stroke-blue-500/70 dark:stroke-blue-400/70"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <circle
              cx={mapDay(day)}
              cy={mapAu(telemetry.primaryOrVaccineAu)}
              r="5"
              className="fill-emerald-600 stroke-white dark:fill-emerald-400 dark:stroke-slate-900"
              strokeWidth="2"
            />
            {mode === 'asi-serum' && (
              <circle
                cx={mapDay(day)}
                cy={mapAu(telemetry.secondaryOrSerumAu)}
                r="5"
                className="fill-amber-500 stroke-white dark:fill-amber-400 dark:stroke-slate-900"
                strokeWidth="2"
              />
            )}
          </svg>
        ) : (
          /* Alerji & Mast Hücresi Histamin Salınımı Sahnesi */
          <svg
            viewBox="0 0 480 250"
            role="img"
            aria-label={`Mast hücresi histamin salınımı yüzde ${allergy.histamineReleasePct}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Altta Kılcal Damar (Histamin arttıkça genişler ve kızarır) */}
            <rect
              x="24"
              y={194 - allergy.vesselDilationPct * 0.14}
              width="432"
              height={26 + allergy.vesselDilationPct * 0.28}
              rx="12"
              className={
                allergy.histamineReleasePct >= 50
                  ? 'fill-rose-200/85 stroke-rose-600 dark:fill-rose-950/70 dark:stroke-rose-400'
                  : 'fill-rose-100/60 stroke-rose-400/70 dark:fill-rose-950/35 dark:stroke-rose-700'
              }
              strokeWidth="1.75"
            />
            <text
              x="240"
              y="211"
              textAnchor="middle"
              className="fill-rose-900 text-[9.5px] font-semibold dark:fill-rose-200"
            >
              Kılcal Damar · Genişleme / Geçirgenlik Artışı: +%{allergy.vesselDilationPct}
            </text>

            {/* Mast Hücresi */}
            <circle
              cx="240"
              cy="104"
              r="52"
              className="fill-amber-100/80 stroke-amber-600 dark:fill-amber-950/60 dark:stroke-amber-400"
              strokeWidth="2"
            />
            <circle
              cx="236"
              cy="106"
              r="18"
              className="fill-amber-300/70 stroke-amber-700/60 dark:fill-amber-800/70 dark:stroke-amber-300/60"
              strokeWidth="1.25"
            />
            <text
              x="240"
              y="109"
              textAnchor="middle"
              className="fill-amber-950 text-[9.5px] font-bold dark:fill-amber-100"
            >
              Mast Hücresi
            </text>

            {/* Yüzey IgE Antikorları (Y-şekilli) */}
            {[-48, -18, 18, 48].map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const x1 = 240 + Math.cos(rad) * 52;
              const y1 = 104 + Math.sin(rad) * 52;
              const x2 = 240 + Math.cos(rad) * 66;
              const y2 = 104 + Math.sin(rad) * 66;
              return (
                <g key={deg}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    className="stroke-indigo-600 dark:stroke-indigo-400"
                    strokeWidth="2"
                  />
                  {sensitized && (
                    <circle
                      cx={x2}
                      cy={y2 - 4}
                      r="5"
                      className="fill-emerald-500 stroke-white dark:fill-emerald-400 dark:stroke-slate-900"
                      strokeWidth="1.2"
                    />
                  )}
                </g>
              );
            })}

            {/* Salınan Histamin Granülleri (Mast hücresinden kılcal damara doğru) */}
            {Array.from({ length: granuleCount }).map((_, idx) => {
              const angle = ((idx / Math.max(1, granuleCount)) * 140 + 20) * (Math.PI / 180);
              const dist = 62 + (idx % 3) * 14;
              const gx = 240 + Math.cos(angle) * dist * 1.1;
              const gy = 108 + Math.sin(angle) * dist * 0.8;
              return (
                <circle
                  key={`hist-${idx}`}
                  cx={gx}
                  cy={Math.min(182, gy)}
                  r="3.5"
                  className="fill-rose-600 dark:fill-rose-400"
                />
              );
            })}

            <text
              x="240"
              y="22"
              textAnchor="middle"
              className="fill-slate-600 text-[10px] font-medium dark:fill-slate-300"
            >
              {sensitized
                ? 'Alerjen (Polen) + IgE Çapraz Bağlanması → Histamin Salınımı'
                : '1. Temas: IgE Antikorları Mast Hücresine Yerleşiyor (Belirtisiz)'}
            </text>
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          {activeTab === 'antikor' ? (
            <>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Bağışıklık Analizi:{' '}
              </span>
              {telemetry.activeLabel}.
            </>
          ) : (
            <>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Alerji Mekanizması:{' '}
              </span>
              {allergy.mechanismSummary}
            </>
          )}
        </div>
      </div>

      {/* Sağ Bölge: Kontroller, Telemetri ve Keşif Görevi */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {activeTab === 'antikor' ? (
            <>
              <div>
                <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Karşılaştırma Modu
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    data-testid="mode-hafiza"
                    onClick={() => setMode('hafiza')}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      mode === 'hafiza'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    1. ve 2. Temas (Hafıza)
                  </button>
                  <button
                    type="button"
                    data-testid="mode-asi-serum"
                    onClick={() => setMode('asi-serum')}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      mode === 'asi-serum'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    Aşı vs Serum
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="immune-day-slider"
                    className="font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Zaman Çizelgesi (Gün)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                    {telemetry.day}. Gün / 56
                  </span>
                </div>
                <input
                  id="immune-day-slider"
                  type="range"
                  min={0}
                  max={56}
                  step={1}
                  value={Math.round(day)}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setDay(Number(e.target.value));
                  }}
                  className="mt-2 w-full accent-emerald-600 dark:accent-emerald-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setDay(0);
                    setIsPlaying(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Süreci Oynat</span>
                </button>
                {mode === 'hafiza' && (
                  <button
                    type="button"
                    onClick={() => setHasSecondExposure((v) => !v)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      hasSecondExposure
                        ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    2. Temas (28. Gün): {hasSecondExposure ? 'Açık' : 'Kapalı'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sıfırla</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="allergen-load-slider"
                    className="font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Alerjen Yoğunluğu (Polen / Toz)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-rose-700 dark:text-rose-300">
                    %{allergenLoad}
                  </span>
                </div>
                <input
                  id="allergen-load-slider"
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={allergenLoad}
                  onChange={(e) => setAllergenLoad(Number(e.target.value))}
                  className="mt-2 w-full accent-rose-600 dark:accent-rose-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="trigger-allergy-btn"
                  onClick={() => setSensitized((v) => !v)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    sensitized
                      ? 'border-rose-600 bg-rose-600 text-white'
                      : 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-200'
                  }`}
                >
                  {sensitized ? '2. Temas (Aktif Alerji)' : '2. Teması Tetikle (Histamin)'}
                </button>
                <button
                  type="button"
                  onClick={() => setAntihistamineOn((v) => !v)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    antihistamineOn
                      ? 'border-sky-500 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Antihistaminik: {antihistamineOn ? 'Açık' : 'Kapalı'}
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
            </>
          )}

          {/* Sayısal Telemetri */}
          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            {activeTab === 'antikor' ? (
              <>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    {mode === 'hafiza' ? 'Antikor Düzeyi' : 'Aşı (Aktif)'}
                  </dt>
                  <dd
                    data-testid="immune-primary-au"
                    className="mt-0.5 font-mono text-base font-semibold tabular-nums text-emerald-700 dark:text-emerald-400"
                  >
                    {telemetry.primaryOrVaccineAu.toFixed(1)} AU
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    {mode === 'hafiza' ? 'Hafıza Hücreleri' : 'Serum (Pasif)'}
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                    {mode === 'hafiza'
                      ? telemetry.memoryCellsActive
                        ? 'Aktif (B-Hafıza)'
                        : 'Oluşuyor'
                      : `${telemetry.secondaryOrSerumAu.toFixed(1)} AU`}
                  </dd>
                </div>
              </>
            ) : (
              <>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    Histamin Salınımı
                  </dt>
                  <dd
                    data-testid="allergy-histamine-val"
                    className="mt-0.5 font-mono text-base font-semibold tabular-nums text-rose-700 dark:text-rose-400"
                  >
                    %{allergy.histamineReleasePct}
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    Klinik Şiddet
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {allergy.severityLabel.split(' (')[0]}
                  </dd>
                </div>
              </>
            )}
          </dl>
        </div>

        {/* Otomatik Doğrulamalı Keşif Görevi */}
        <div
          data-testid="immune-mission-box"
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
                  className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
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
                : `${Number(observedSecondaryPeak) + Number(comparedVaccineSerum) + Number(triggeredAllergyHistamine)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Zaman çizelgesini 35. güne getirip ikincil antikor sıçramasını görün,{' '}
            <strong className="font-semibold">Aşı vs Serum</strong> eğrilerini karşılaştırın ve{' '}
            <strong className="font-semibold">Alerji & Histamin</strong> sekmesinde 2. temasla
            histamin salınımını tetikleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT1K5BagisiklikAlerjiComponent;
