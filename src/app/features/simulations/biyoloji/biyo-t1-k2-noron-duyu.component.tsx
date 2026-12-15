import {
  Activity,
  CheckCircle2,
  Eye,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  computeActionPotentialMetrics,
  computeEyeAccommodation,
  evaluateMembranePotential,
  isNeuronMissionComplete,
  type EyeCondition,
} from './tepki-math';

type StudioTab = 'noron' | 'goz';

const GRAPH_W = 480;
const GRAPH_H = 220;
const GPAD_L = 48;
const GPAD_R = 18;
const GPAD_T = 18;
const GPAD_B = 34;
const GPLOT_W = GRAPH_W - GPAD_L - GPAD_R;
const GPLOT_H = GRAPH_H - GPAD_T - GPAD_B;

function mapT(tMs: number): number {
  return GPAD_L + (tMs / 6) * GPLOT_W;
}

function mapMv(mv: number): number {
  // Range: -90 mV (bottom) to +50 mV (top)
  return GPAD_T + ((50 - mv) / 140) * GPLOT_H;
}

export function BiyoT1K2NoronDuyuComponent() {
  const [activeTab, setActiveTab] = useState<StudioTab>('noron');

  // Neuron & Synapse state
  const [stimulusMv, setStimulusMv] = useState<number>(22);
  const [myelinated, setMyelinated] = useState<boolean>(true);
  const [timeMs, setTimeMs] = useState<number>(2.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Eye accommodation state
  const [objectDistanceM, setObjectDistanceM] = useState<number>(3.5);
  const [eyeCondition, setEyeCondition] = useState<EyeCondition>('miyop');
  const [correctiveLensOn, setCorrectiveLensOn] = useState<boolean>(false);

  // Mission discovery trackers
  const [firedMyelinatedSpike, setFiredMyelinatedSpike] = useState<boolean>(false);
  const [correctedEyeDefect, setCorrectedEyeDefect] = useState<boolean>(false);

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

    const step = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dtSec = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;

      setTimeMs((prev) => {
        // Complete 6 ms sweep over ~2.4 seconds (faster visual feel with myelin)
        const rate = myelinated ? 2.8 : 1.5;
        const next = prev + dtSec * rate;
        if (next >= 6) {
          setIsPlaying(false);
          return 6;
        }
        return Number(next.toFixed(2));
      });

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
    };
  }, [isPlaying, myelinated]);

  const neuronMetrics = useMemo(
    () => computeActionPotentialMetrics(timeMs, stimulusMv, myelinated),
    [timeMs, stimulusMv, myelinated],
  );

  const eyeState = useMemo(
    () => computeEyeAccommodation(objectDistanceM, eyeCondition, correctiveLensOn),
    [objectDistanceM, eyeCondition, correctiveLensOn],
  );

  useEffect(() => {
    if (neuronMetrics.fired && myelinated && timeMs >= 1.8) {
      setFiredMyelinatedSpike(true);
    }
  }, [neuronMetrics.fired, myelinated, timeMs]);

  useEffect(() => {
    if (
      activeTab === 'goz' &&
      eyeCondition !== 'normal' &&
      correctiveLensOn &&
      eyeState.isFocusedOnRetina
    ) {
      setCorrectedEyeDefect(true);
    }
  }, [activeTab, eyeCondition, correctiveLensOn, eyeState.isFocusedOnRetina]);

  const missionDone = isNeuronMissionComplete(
    firedMyelinatedSpike,
    correctedEyeDefect,
  );

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i += 1) {
      const t = (i / 120) * 6;
      const mv = evaluateMembranePotential(t, stimulusMv);
      pts.push(`${i === 0 ? 'M' : 'L'} ${mapT(t).toFixed(1)} ${mapMv(mv).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [stimulusMv]);

  const handleFireStimulus = () => {
    setTimeMs(0);
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveTab('noron');
    setStimulusMv(22);
    setMyelinated(true);
    setTimeMs(2.0);
    setObjectDistanceM(3.5);
    setEyeCondition('miyop');
    setCorrectiveLensOn(false);
    setFiredMyelinatedSpike(false);
    setCorrectedEyeDefect(false);
  };

  // Focus point x inside eye SVG (retina sits at x = 398)
  const retinaX = 398;
  const focusX = retinaX + eyeState.focusOffsetPx;
  const lensX = 196;

  return (
    <div
      data-testid="sim-biyo-noron-duyu"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Aksiyon Potansiyeli + Sinaps veya Göz Uyumu SVG Sahnesi */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-noron"
              onClick={() => setActiveTab('noron')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'noron'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Aksiyon Potansiyeli & Sinaps</span>
            </button>
            <button
              type="button"
              data-testid="tab-goz"
              onClick={() => setActiveTab('goz')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'goz'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Göz Uyumu & Kusurlar</span>
            </button>
          </div>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {activeTab === 'noron' ? `t = ${timeMs.toFixed(1)} ms` : `d = ${objectDistanceM.toFixed(2)} m`}
          </span>
        </div>

        {activeTab === 'noron' ? (
          <div className="space-y-3">
            {/* Grafik: Zar Potansiyeli (mV) - Zaman (ms) */}
            <svg
              viewBox={`0 0 ${GRAPH_W} ${GRAPH_H}`}
              role="img"
              aria-label={`Aksiyon potansiyeli grafiği, zar potansiyeli ${neuronMetrics.membraneMv} mV`}
              className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              {[-80, -70, -55, 0, 40].map((mv) => {
                const y = mapMv(mv);
                const isThreshold = mv === -55;
                return (
                  <g key={mv}>
                    <line
                      x1={GPAD_L}
                      y1={y}
                      x2={GRAPH_W - GPAD_R}
                      y2={y}
                      className={
                        isThreshold
                          ? 'stroke-amber-500/80 dark:stroke-amber-400/75'
                          : 'stroke-slate-200 dark:stroke-slate-800'
                      }
                      strokeWidth={isThreshold ? 1.25 : 1}
                      strokeDasharray={isThreshold ? '5 3' : undefined}
                    />
                    <text
                      x={GPAD_L - 6}
                      y={y + 3}
                      textAnchor="end"
                      className={`font-mono text-[9.5px] ${
                        isThreshold
                          ? 'fill-amber-700 font-semibold dark:fill-amber-300'
                          : 'fill-slate-500 dark:fill-slate-400'
                      }`}
                    >
                      {mv > 0 ? `+${mv}` : mv}
                    </text>
                  </g>
                );
              })}

              {/* Eşik Değeri Etiketi */}
              <text
                x={GRAPH_W - GPAD_R - 4}
                y={mapMv(-55) - 4}
                textAnchor="end"
                className="fill-amber-700 text-[9px] font-semibold dark:fill-amber-300"
              >
                Eşik Değer (−55 mV)
              </text>

              {/* Eksenler */}
              <line
                x1={GPAD_L}
                y1={GPAD_T}
                x2={GPAD_L}
                y2={GRAPH_H - GPAD_B}
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth="1.25"
              />
              <line
                x1={GPAD_L}
                y1={GRAPH_H - GPAD_B}
                x2={GRAPH_W - GPAD_R}
                y2={GRAPH_H - GPAD_B}
                className="stroke-slate-400 dark:stroke-slate-600"
                strokeWidth="1.25"
              />
              {[0, 1, 2, 3, 4, 5, 6].map((t) => (
                <text
                  key={t}
                  x={mapT(t)}
                  y={GRAPH_H - GPAD_B + 14}
                  textAnchor="middle"
                  className="fill-slate-500 font-mono text-[9.5px] dark:fill-slate-400"
                >
                  {t} ms
                </text>
              ))}

              {/* Aksiyon Potansiyeli Eğrisi */}
              <path
                d={curvePath}
                fill="none"
                className={
                  neuronMetrics.fired
                    ? 'stroke-emerald-600 dark:stroke-emerald-400'
                    : 'stroke-slate-500 dark:stroke-slate-400'
                }
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Canlı Zaman İmleci */}
              <line
                x1={mapT(timeMs)}
                y1={GPAD_T}
                x2={mapT(timeMs)}
                y2={GRAPH_H - GPAD_B}
                className="stroke-blue-500/60 dark:stroke-blue-400/60"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />
              <circle
                cx={mapT(timeMs)}
                cy={mapMv(neuronMetrics.membraneMv)}
                r="5.5"
                className="fill-blue-600 stroke-white dark:fill-blue-400 dark:stroke-slate-900"
                strokeWidth="2"
              />
            </svg>

            {/* Akson İletimi + Sinaptik Boşluk Şeması */}
            <svg
              viewBox="0 0 480 96"
              role="img"
              aria-label="Akson miyelin kılıfı ve sinaptik boşlukta nörotransmitter aktarımı"
              className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Akson gövdesi */}
              <rect
                x="18"
                y="40"
                width="315"
                height="16"
                rx="8"
                className="fill-slate-200 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600"
                strokeWidth="1.25"
              />
              {/* Miyelin Kılıf Boğumları (Ranvier Boğumları) */}
              {myelinated &&
                [40, 128, 216].map((xPos) => (
                  <rect
                    key={xPos}
                    x={xPos}
                    y="33"
                    width="68"
                    height="30"
                    rx="10"
                    className="fill-sky-200/80 stroke-sky-600 dark:fill-sky-900/70 dark:stroke-sky-400"
                    strokeWidth="1.25"
                  />
                ))}

              {/* Hareket Eden Elektriksel İmpuls Noktası */}
              {neuronMetrics.fired && timeMs >= 0.8 && timeMs <= 4.0 && (
                <circle
                  cx={32 + Math.min(1, (timeMs - 0.8) / 2.2) * 292}
                  cy="48"
                  r="7"
                  className="fill-amber-500 stroke-white dark:fill-amber-400 dark:stroke-slate-950"
                  strokeWidth="2"
                />
              )}

              {/* Sinaptik Yumru & Boşluk */}
              <path
                d="M 326 32 Q 354 24 358 48 Q 354 72 326 64 Z"
                className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/70 dark:stroke-emerald-400"
                strokeWidth="1.5"
              />
              {/* Postsinaptik Dendrit */}
              <path
                d="M 412 26 Q 394 48 412 70 L 462 70 L 462 26 Z"
                className="fill-indigo-100 stroke-indigo-600 dark:fill-indigo-950/70 dark:stroke-indigo-400"
                strokeWidth="1.5"
              />

              {/* Sinaptik Boşlukta Nörotransmitter Tanecikleri */}
              {neuronMetrics.synapticReleasePct > 10 &&
                [0, 1, 2, 3, 4].map((idx) => {
                  const spread = neuronMetrics.synapticReleasePct / 100;
                  const nx = 362 + spread * 34;
                  const ny = 32 + idx * 8;
                  return (
                    <circle
                      key={idx}
                      cx={nx}
                      cy={ny}
                      r="3"
                      className="fill-amber-500 dark:fill-amber-400"
                    />
                  );
                })}

              <text
                x="175"
                y="18"
                textAnchor="middle"
                className="fill-slate-600 text-[9.5px] font-medium dark:fill-slate-300"
              >
                {myelinated
                  ? 'Miyelin Kılıflı Akson · Atlamalı İletim (120 m/s)'
                  : 'Miyelinsiz Akson · Kesintisiz İletim (12 m/s)'}
              </text>
              <text
                x="382"
                y="86"
                textAnchor="middle"
                className="fill-slate-500 text-[9px] dark:fill-slate-400"
              >
                Sinaptik Boşluk (Kimyasal)
              </text>
            </svg>
          </div>
        ) : (
          /* Göz Uyumu & Görme Kusurları Optik Sahnesi */
          <svg
            viewBox="0 0 480 280"
            role="img"
            aria-label={`Göz uyumu modeli, durum: ${eyeState.clarityLabel}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Göz Küresi ve Retina */}
            <circle
              cx="306"
              cy="140"
              r="96"
              className="fill-slate-50 stroke-slate-400 dark:fill-slate-950 dark:stroke-slate-600"
              strokeWidth="2"
            />
            {/* Retina Sarı Benek Yay */}
            <path
              d="M 382 82 A 92 92 0 0 1 382 198"
              fill="none"
              className="stroke-amber-500 dark:stroke-amber-400"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx={retinaX} cy="140" r="4" className="fill-amber-600 dark:fill-amber-300" />
            <text
              x="408"
              y="108"
              className="fill-amber-700 text-[9.5px] font-semibold dark:fill-amber-300"
            >
              Retina
            </text>

            {/* Kornea */}
            <path
              d="M 218 96 Q 194 140 218 184"
              fill="none"
              className="stroke-sky-500 dark:stroke-sky-400"
              strokeWidth="2.5"
            />

            {/* Göz Merceği (Uzaklığa göre kalınlığı değişir) */}
            <ellipse
              cx={lensX + 34}
              cy="140"
              rx={eyeState.lensThicknessPx / 2}
              ry="34"
              className="fill-sky-200/75 stroke-sky-600 dark:fill-sky-500/35 dark:stroke-sky-300"
              strokeWidth="1.75"
            />

            {/* Düzeltici Gözlük Merceği */}
            {correctiveLensOn && eyeCondition !== 'normal' && (
              <g>
                {eyeCondition === 'miyop' ? (
                  /* Kalın Kenarlı (Iraksak) Mercek */
                  <path
                    d="M 146 84 L 164 84 Q 156 140 164 196 L 146 196 Q 154 140 146 84 Z"
                    className="fill-emerald-200/75 stroke-emerald-700 dark:fill-emerald-500/35 dark:stroke-emerald-300"
                    strokeWidth="1.5"
                  />
                ) : (
                  /* İnce Kenarlı (Yakınsak) Mercek */
                  <path
                    d="M 155 84 Q 170 140 155 196 Q 140 140 155 84 Z"
                    className="fill-emerald-200/75 stroke-emerald-700 dark:fill-emerald-500/35 dark:stroke-emerald-300"
                    strokeWidth="1.5"
                  />
                )}
                <text
                  x="155"
                  y="74"
                  textAnchor="middle"
                  className="fill-emerald-700 text-[9px] font-semibold dark:fill-emerald-300"
                >
                  {eyeCondition === 'miyop' ? 'Kalın Kenarlı' : 'İnce Kenarlı'}
                </text>
              </g>
            )}

            {/* Gelen Işık Işınları & Odaklanma */}
            {[-24, 0, 24].map((dy) => (
              <g key={dy}>
                <line
                  x1="28"
                  y1={140 + dy}
                  x2={lensX + 34}
                  y2={140 + dy}
                  className="stroke-amber-500 dark:stroke-amber-400"
                  strokeWidth="1.75"
                />
                <line
                  x1={lensX + 34}
                  y1={140 + dy}
                  x2={focusX}
                  y2="140"
                  className={
                    eyeState.isFocusedOnRetina
                      ? 'stroke-emerald-600 dark:stroke-emerald-400'
                      : 'stroke-rose-500 dark:stroke-rose-400'
                  }
                  strokeWidth="1.75"
                />
              </g>
            ))}

            {/* Odak Noktası İşareti */}
            <circle
              cx={focusX}
              cy="140"
              r="5.5"
              className={
                eyeState.isFocusedOnRetina
                  ? 'fill-emerald-600 stroke-white dark:fill-emerald-400 dark:stroke-slate-900'
                  : 'fill-rose-600 stroke-white dark:fill-rose-400 dark:stroke-slate-900'
              }
              strokeWidth="1.5"
            />
            <text
              x={focusX}
              y="162"
              textAnchor="middle"
              className={`text-[9.5px] font-semibold ${
                eyeState.isFocusedOnRetina
                  ? 'fill-emerald-700 dark:fill-emerald-300'
                  : 'fill-rose-700 dark:fill-rose-300'
              }`}
            >
              Odak
            </text>

            <text
              x="240"
              y="262"
              textAnchor="middle"
              className="fill-slate-600 text-[10px] font-medium dark:fill-slate-400"
            >
              {eyeState.ciliaryStateLabel}
            </text>
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          {activeTab === 'noron' ? (
            <>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Ya Hep Ya Hiç Yasası:{' '}
              </span>
              Eşik değerin (<span className="font-mono">≥ 15 mV</span>) üzerindeki her uyarı aynı
              genlikte (<span className="font-mono">+40 mV</span>) aksiyon potansiyeli oluşturur;
              uyarı şiddetinin artması impuls hızını değil, yalnızca impuls frekansını (sayısını)
              artırır.
            </>
          ) : (
            <>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Optik Durum:{' '}
              </span>
              {eyeState.clarityLabel}. Önerilen düzeltme: {eyeState.correctiveLensLabel}.
            </>
          )}
        </div>
      </div>

      {/* Sağ Bölge: Kontroller, Telemetri ve Keşif Görevi */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {activeTab === 'noron' ? (
            <>
              {/* Uyarı Şiddeti Sürgüsü */}
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="neuron-stimulus"
                    className="font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Uyarı Şiddeti (ΔV)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                    {stimulusMv} mV {stimulusMv >= 15 ? '(Eşik Üstü)' : '(Eşik Altı)'}
                  </span>
                </div>
                <input
                  id="neuron-stimulus"
                  type="range"
                  min={4}
                  max={40}
                  step={1}
                  value={stimulusMv}
                  onChange={(e) => setStimulusMv(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600 dark:accent-emerald-400"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] tabular-nums text-slate-400">
                  <span>4 mV</span>
                  <span>15 mV (Eşik)</span>
                  <span>40 mV</span>
                </div>
              </div>

              {/* Zaman İnceleme Sürgüsü */}
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="neuron-time-slider"
                    className="font-semibold text-slate-900 dark:text-slate-100"
                  >
                    İmpuls Zamanı (t)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-300">
                    {timeMs.toFixed(1)} ms
                  </span>
                </div>
                <input
                  id="neuron-time-slider"
                  type="range"
                  min={0}
                  max={6}
                  step={0.1}
                  value={timeMs}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setTimeMs(Number(e.target.value));
                  }}
                  className="mt-2 w-full accent-blue-600 dark:accent-blue-400"
                />
              </div>

              {/* Eylem Düğmeleri */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="fire-impulse-btn"
                  onClick={handleFireStimulus}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Uyarı Gönder</span>
                </button>
                <button
                  type="button"
                  data-testid="toggle-myelin-btn"
                  onClick={() => setMyelinated((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    myelinated
                      ? 'border-sky-500 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Miyelin Kılıf: {myelinated ? 'Açık' : 'Kapalı'}</span>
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
          ) : (
            <>
              <div>
                <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Göz Durumu / Kusur Seçimi
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'normal', label: 'Normal Göz' },
                      { id: 'miyop', label: 'Miyop' },
                      { id: 'hipermetrop', label: 'Hipermetrop' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`eye-${opt.id}`}
                      onClick={() => setEyeCondition(opt.id)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        eyeCondition === opt.id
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
                    htmlFor="eye-distance-slider"
                    className="font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Cisim Uzaklığı (Göz Uyumu)
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                    {objectDistanceM.toFixed(2)} m
                  </span>
                </div>
                <input
                  id="eye-distance-slider"
                  type="range"
                  min={0.25}
                  max={6}
                  step={0.25}
                  value={objectDistanceM}
                  onChange={(e) => setObjectDistanceM(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600 dark:accent-emerald-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="toggle-corrective-lens"
                  disabled={eyeCondition === 'normal'}
                  onClick={() => setCorrectiveLensOn((v) => !v)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 ${
                    correctiveLensOn && eyeCondition !== 'normal'
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  Düzeltici Mercek: {correctiveLensOn ? 'Takılı' : 'Kapalı'}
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

          {/* Sayısal Veri Paneli */}
          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            {activeTab === 'noron' ? (
              <>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    Zar Potansiyeli
                  </dt>
                  <dd
                    data-testid="neuron-mv-val"
                    className="mt-0.5 font-mono text-base font-semibold tabular-nums text-emerald-700 dark:text-emerald-400"
                  >
                    {neuronMetrics.membraneMv > 0
                      ? `+${neuronMetrics.membraneMv}`
                      : neuronMetrics.membraneMv}{' '}
                    mV
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    İletim Hızı / Frekans
                  </dt>
                  <dd className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-slate-900 sm:text-sm dark:text-slate-100">
                    {neuronMetrics.conductionVelocityMs} m/s · {neuronMetrics.impulseFrequencyHz} Hz
                  </dd>
                </div>
                <div className="col-span-2 rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    Aktif Evre ve İyon Kapıları
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {neuronMetrics.phaseLabel} · Na⁺: {neuronMetrics.naChannelOpen ? 'Açık' : 'Kapalı'} · K⁺:{' '}
                    {neuronMetrics.kChannelOpen ? 'Açık' : 'Kapalı'}
                  </dd>
                </div>
              </>
            ) : (
              <>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    Odak Durumu
                  </dt>
                  <dd
                    data-testid="eye-focus-status"
                    className={`mt-0.5 text-xs font-semibold ${
                      eyeState.isFocusedOnRetina
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {eyeState.isFocusedOnRetina ? 'Retinada Net' : 'Odak Sapması Var'}
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                  <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                    Mercek Kalınlığı
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {eyeState.lensThicknessPx.toFixed(1)} br
                  </dd>
                </div>
              </>
            )}
          </dl>
        </div>

        {/* Otomatik Doğrulamalı Keşif Görevi */}
        <div
          data-testid="neuron-mission-box"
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
                : `${Number(firedMyelinatedSpike) + Number(correctedEyeDefect)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Miyelin kılıf açıkken eşik üstü bir uyarı ile (<span className="font-mono">≥ 15 mV</span>)
            aksiyon potansiyeli oluşturun; ardından <strong className="font-semibold">Göz Uyumu</strong>{' '}
            sekmesinde Miyop veya Hipermetrop kusurunu uygun düzeltici mercekle retina üzerine odaklayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT1K2NoronDuyuComponent;
