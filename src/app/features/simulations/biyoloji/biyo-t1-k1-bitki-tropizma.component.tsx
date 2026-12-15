import {
  CheckCircle2,
  Hand,
  Leaf,
  RotateCcw,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeNastiState,
  computeTropismState,
  isTropismMissionComplete,
  type ColeoptileTreatment,
  type LightDirection,
} from './tepki-math';

type LabTab = 'fototropizma' | 'nasti';

const TREATMENT_OPTIONS: readonly { id: ColeoptileTreatment; label: string }[] = [
  { id: 'intact', label: 'Normal Koleoptil' },
  { id: 'cut-tip', label: 'Uç Kesik' },
  { id: 'opaque-cap', label: 'Işık Geçirmez Başlık' },
  { id: 'transparent-cap', label: 'Saydam Başlık' },
  { id: 'mica-dark', label: 'Mika (Karanlık Taraf)' },
  { id: 'mica-lit', label: 'Mika (Aydınlık Taraf)' },
  { id: 'agar-block', label: 'Agar Blok' },
];

const LIGHT_OPTIONS: readonly { id: LightDirection; label: string }[] = [
  { id: 'left', label: 'Sol Işık' },
  { id: 'top', label: 'Üst Işık' },
  { id: 'right', label: 'Sağ Işık' },
];

export function BiyoT1K1BitkiTropizmaComponent() {
  const [activeTab, setActiveTab] = useState<LabTab>('fototropizma');
  const [lightDir, setLightDir] = useState<LightDirection>('right');
  const [treatment, setTreatment] = useState<ColeoptileTreatment>('intact');
  const [lightIntensity, setLightIntensity] = useState<number>(85);
  const [nastiTouched, setNastiTouched] = useState<boolean>(false);
  const [touchSide, setTouchSide] = useState<'left' | 'right'>('right');

  // Mission discovery trackers
  const [observedBending, setObservedBending] = useState<boolean>(false);
  const [observedBlock, setObservedBlock] = useState<boolean>(false);
  const [observedNasti, setObservedNasti] = useState<boolean>(false);

  const tropism = useMemo(
    () => computeTropismState(lightDir, treatment, lightIntensity),
    [lightDir, treatment, lightIntensity],
  );
  const nasti = useMemo(() => computeNastiState(nastiTouched), [nastiTouched]);

  useEffect(() => {
    if (Math.abs(tropism.bendDeg) >= 20) {
      setObservedBending(true);
    }
    if (
      lightDir !== 'top' &&
      lightIntensity >= 40 &&
      (treatment === 'opaque-cap' || treatment === 'mica-dark' || treatment === 'cut-tip') &&
      tropism.bendDeg === 0
    ) {
      setObservedBlock(true);
    }
  }, [tropism.bendDeg, treatment, lightDir, lightIntensity]);

  useEffect(() => {
    if (nastiTouched) {
      setObservedNasti(true);
    }
  }, [nastiTouched]);

  const missionDone = isTropismMissionComplete(
    observedBending,
    observedBlock,
    observedNasti,
  );

  const handleReset = () => {
    setActiveTab('fototropizma');
    setLightDir('right');
    setTreatment('intact');
    setLightIntensity(85);
    setNastiTouched(false);
    setTouchSide('right');
    setObservedBending(false);
    setObservedBlock(false);
    setObservedNasti(false);
  };

  // Compute curved coleoptile geometry for SVG
  const baseX = 240;
  const baseY = 256;
  const stemHeight = treatment === 'cut-tip' ? 112 : 148;
  const bendRad = (tropism.bendDeg * Math.PI) / 180;
  const tipX = baseX + Math.sin(bendRad) * stemHeight;
  const tipY = baseY - Math.cos(bendRad) * stemHeight;
  const ctrlX = baseX + Math.sin(bendRad) * (stemHeight * 0.25);
  const ctrlY = baseY - stemHeight * 0.58;

  // Auxin dots distributed along left & right walls of coleoptile
  const leftDotCount = Math.round((tropism.leftAuxinPct / 100) * 14);
  const rightDotCount = Math.round((tropism.rightAuxinPct / 100) * 14);

  const sampleStemPoint = (t: number, sideOffset: number) => {
    const inv = 1 - t;
    const x = inv * inv * baseX + 2 * inv * t * ctrlX + t * t * tipX;
    const y = inv * inv * baseY + 2 * inv * t * ctrlY + t * t * tipY;
    const dx = 2 * inv * (ctrlX - baseX) + 2 * t * (tipX - ctrlX);
    const dy = 2 * inv * (ctrlY - baseY) + 2 * t * (tipY - ctrlY);
    const len = Math.hypot(dx, dy) || 1;
    // Normal vector pointing right of upward stem
    const nx = -dy / len;
    const ny = dx / len;
    return { x: x + nx * sideOffset, y: y + ny * sideOffset };
  };

  const sunPos =
    lightDir === 'left'
      ? { x: 64, y: 74 }
      : lightDir === 'right'
        ? { x: 416, y: 74 }
        : { x: 240, y: 42 };

  const micaSideSign =
    treatment === 'mica-dark'
      ? lightDir === 'right'
        ? -1
        : 1
      : treatment === 'mica-lit'
        ? lightDir === 'right'
          ? 1
          : -1
        : 0;

  return (
    <div
      data-testid="sim-biyo-bitki-tropizma"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: İnteraktif Koleoptil / Küstüm Otu Sahnesi */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-fototropizma"
              onClick={() => setActiveTab('fototropizma')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'fototropizma'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Koleoptil (Fototropizma)</span>
            </button>
            <button
              type="button"
              data-testid="tab-nasti"
              onClick={() => setActiveTab('nasti')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'nasti'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Küstüm Otu (Nasti)</span>
            </button>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {activeTab === 'fototropizma'
              ? `Açı: ${tropism.bendDeg > 0 ? '+' : ''}${tropism.bendDeg}°`
              : `Turgor: %${nasti.pulvinusTurgorPct}`}
          </span>
        </div>

        {activeTab === 'fototropizma' ? (
          <svg
            viewBox="0 0 480 320"
            role="img"
            aria-label={`Koleoptil fototropizma düzeneği, yönelme açısı ${tropism.bendDeg} derece`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Toprak ve Saksı */}
            <rect
              x="160"
              y="264"
              width="160"
              height="42"
              rx="6"
              className="fill-amber-900/20 stroke-amber-800/40 dark:fill-amber-950/70 dark:stroke-amber-700/50"
              strokeWidth="1.5"
            />
            <line
              x1="145"
              y1="264"
              x2="335"
              y2="264"
              className="stroke-amber-800/60 dark:stroke-amber-600/60"
              strokeWidth="2"
            />
            <text
              x="240"
              y="290"
              textAnchor="middle"
              className="fill-slate-700 text-[10px] font-medium dark:fill-slate-300"
            >
              Yulaf Koleoptili · Deney Düzeneği
            </text>

            {/* Işık Kaynağı ve Işınlar */}
            <g opacity={0.25 + (lightIntensity / 100) * 0.75}>
              <circle
                cx={sunPos.x}
                cy={sunPos.y}
                r="20"
                className="fill-amber-400/25 dark:fill-amber-400/20"
              />
              <circle
                cx={sunPos.x}
                cy={sunPos.y}
                r="12"
                className="fill-amber-400 stroke-amber-600 dark:fill-amber-300 dark:stroke-amber-500"
                strokeWidth="1.5"
              />
              {[-16, 0, 16].map((offset) => (
                <line
                  key={offset}
                  x1={sunPos.x + (lightDir === 'top' ? offset : 0)}
                  y1={sunPos.y + (lightDir === 'top' ? 16 : offset)}
                  x2={tipX + (lightDir === 'top' ? offset * 0.7 : 0)}
                  y2={tipY + (lightDir === 'top' ? -8 : offset * 0.7)}
                  className="stroke-amber-500/70 dark:stroke-amber-400/60"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              ))}
              <text
                x={sunPos.x}
                y={sunPos.y + 34}
                textAnchor="middle"
                className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300"
              >
                Işık ({lightIntensity}%)
              </text>
            </g>

            {/* Koleoptil Gövdesi */}
            <path
              d={`M ${baseX} ${baseY} Q ${ctrlX} ${ctrlY} ${tipX} ${tipY}`}
              fill="none"
              className="stroke-emerald-600/85 dark:stroke-emerald-500/85"
              strokeWidth="28"
              strokeLinecap={treatment === 'cut-tip' ? 'butt' : 'round'}
            />
            <path
              d={`M ${baseX} ${baseY} Q ${ctrlX} ${ctrlY} ${tipX} ${tipY}`}
              fill="none"
              className="stroke-emerald-200/80 dark:stroke-emerald-950/60"
              strokeWidth="22"
              strokeLinecap={treatment === 'cut-tip' ? 'butt' : 'round'}
            />

            {/* Orta Eksen Çizgisi */}
            <path
              d={`M ${baseX} ${baseY} Q ${ctrlX} ${ctrlY} ${tipX} ${tipY}`}
              fill="none"
              className="stroke-emerald-700/35 dark:stroke-emerald-300/35"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Oksin (IAA) Molekülleri — Sol ve Sağ Duvar */}
            {Array.from({ length: leftDotCount }).map((_, idx) => {
              const t = 0.14 + (idx / Math.max(1, leftDotCount)) * 0.72;
              const p = sampleStemPoint(t, -6.5);
              return (
                <circle
                  key={`l-${idx}`}
                  cx={p.x}
                  cy={p.y}
                  r="2.8"
                  className="fill-amber-600 dark:fill-amber-400"
                />
              );
            })}
            {Array.from({ length: rightDotCount }).map((_, idx) => {
              const t = 0.14 + (idx / Math.max(1, rightDotCount)) * 0.72;
              const p = sampleStemPoint(t, 6.5);
              return (
                <circle
                  key={`r-${idx}`}
                  cx={p.x}
                  cy={p.y}
                  r="2.8"
                  className="fill-amber-600 dark:fill-amber-400"
                />
              );
            })}

            {/* Deneysel Uygulamalar: Başlık, Agar, Mika, Kesik Uç */}
            {treatment === 'opaque-cap' && (
              <g transform={`translate(${tipX}, ${tipY}) rotate(${tropism.bendDeg})`}>
                <path
                  d="M -16 14 L -16 -6 A 16 16 0 0 1 16 -6 L 16 14 Z"
                  className="fill-slate-800 stroke-slate-950 dark:fill-slate-700 dark:stroke-slate-300"
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="5"
                  textAnchor="middle"
                  className="fill-white text-[8px] font-semibold"
                >
                  OPAK
                </text>
              </g>
            )}

            {treatment === 'transparent-cap' && (
              <g transform={`translate(${tipX}, ${tipY}) rotate(${tropism.bendDeg})`}>
                <path
                  d="M -16 14 L -16 -6 A 16 16 0 0 1 16 -6 L 16 14 Z"
                  className="fill-sky-300/35 stroke-sky-600 dark:fill-sky-400/25 dark:stroke-sky-300"
                  strokeWidth="1.5"
                />
              </g>
            )}

            {treatment === 'agar-block' && (() => {
              const p = sampleStemPoint(0.72, 0);
              return (
                <g transform={`translate(${p.x}, ${p.y}) rotate(${tropism.bendDeg * 0.7})`}>
                  <rect
                    x="-15"
                    y="-5"
                    width="30"
                    height="10"
                    rx="2"
                    className="fill-cyan-300/70 stroke-cyan-700 dark:fill-cyan-500/45 dark:stroke-cyan-300"
                    strokeWidth="1.25"
                  />
                  <text
                    x="22"
                    y="3"
                    className="fill-cyan-800 text-[9px] font-semibold dark:fill-cyan-300"
                  >
                    Agar (Geçirgen)
                  </text>
                </g>
              );
            })()}

            {micaSideSign !== 0 && (() => {
              const p = sampleStemPoint(0.64, micaSideSign * 8);
              return (
                <g transform={`translate(${p.x}, ${p.y}) rotate(${tropism.bendDeg * 0.6})`}>
                  <rect
                    x={micaSideSign > 0 ? -8 : -16}
                    y="-2.5"
                    width="24"
                    height="5"
                    rx="1"
                    className="fill-rose-600 stroke-rose-900 dark:fill-rose-400 dark:stroke-rose-200"
                    strokeWidth="1"
                  />
                  <text
                    x={micaSideSign > 0 ? 22 : -22}
                    y="3"
                    textAnchor={micaSideSign > 0 ? 'start' : 'end'}
                    className="fill-rose-700 text-[9px] font-semibold dark:fill-rose-300"
                  >
                    Mika (Geçirimsiz)
                  </text>
                </g>
              );
            })()}

            {treatment === 'cut-tip' && (
              <g>
                <line
                  x1={tipX - 18}
                  y1={tipY}
                  x2={tipX + 18}
                  y2={tipY}
                  className="stroke-rose-600 dark:stroke-rose-400"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
                <text
                  x={tipX}
                  y={tipY - 10}
                  textAnchor="middle"
                  className="fill-rose-700 text-[10px] font-semibold dark:fill-rose-300"
                >
                  Uç Kesildi (Oksin Yok)
                </text>
              </g>
            )}

            {/* Oksin Dağılım Göstergeleri */}
            <text
              x="120"
              y="224"
              textAnchor="middle"
              className="fill-slate-600 font-mono text-[10px] font-semibold dark:fill-slate-300"
            >
              Sol Oksin: %{tropism.leftAuxinPct}
            </text>
            <text
              x="360"
              y="224"
              textAnchor="middle"
              className="fill-slate-600 font-mono text-[10px] font-semibold dark:fill-slate-300"
            >
              Sağ Oksin: %{tropism.rightAuxinPct}
            </text>
          </svg>
        ) : (
          /* Küstüm Otu (Mimosa pudica) Sismonasti Sahnesi */
          <svg
            viewBox="0 0 480 320"
            role="img"
            aria-label={`Küstüm otu nasti modeli, durum: ${nasti.statusLabel}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Ana Sap ve Pulvinus Yastıkçığı */}
            <line
              x1="240"
              y1="286"
              x2="240"
              y2="86"
              className="stroke-emerald-700 dark:stroke-emerald-500"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <ellipse
              cx="240"
              cy="228"
              rx={nastiTouched ? 10 : 15}
              ry="10"
              className={
                nastiTouched
                  ? 'fill-amber-400/70 stroke-amber-700 dark:fill-amber-500/50 dark:stroke-amber-300'
                  : 'fill-sky-400/60 stroke-sky-700 dark:fill-sky-500/45 dark:stroke-sky-300'
              }
              strokeWidth="1.5"
            />
            <text
              x="240"
              y="254"
              textAnchor="middle"
              className="fill-slate-600 text-[10px] font-semibold dark:fill-slate-300"
            >
              Pulvinus Turgor Basıncı: %{nasti.pulvinusTurgorPct}
            </text>

            {/* 5 Çift Yaprakçık (Dokunma Yönünden Bağımsız Kapanır) */}
            {[112, 138, 164, 190, 216].map((yPos, idx) => {
              const fold = nasti.leafletFoldDeg;
              return (
                <g key={idx}>
                  <g transform={`translate(240, ${yPos}) rotate(${fold})`}>
                    <ellipse
                      cx="-42"
                      cy="0"
                      rx="36"
                      ry="9"
                      className="fill-emerald-500/85 stroke-emerald-800 transition-all duration-300 dark:fill-emerald-400/80 dark:stroke-emerald-200"
                      strokeWidth="1.2"
                    />
                  </g>
                  <g transform={`translate(240, ${yPos}) rotate(${-fold})`}>
                    <ellipse
                      cx="42"
                      cy="0"
                      rx="36"
                      ry="9"
                      className="fill-emerald-500/85 stroke-emerald-800 transition-all duration-300 dark:fill-emerald-400/80 dark:stroke-emerald-200"
                      strokeWidth="1.2"
                    />
                  </g>
                </g>
              );
            })}

            {/* Dokunma Uyarısı Göstergesi */}
            {nastiTouched && (
              <g>
                <circle
                  cx={touchSide === 'right' ? 316 : 164}
                  cy="152"
                  r="14"
                  className="fill-amber-500/20 stroke-amber-600 dark:fill-amber-400/20 dark:stroke-amber-300"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
                <text
                  x={touchSide === 'right' ? 342 : 138}
                  y="156"
                  textAnchor={touchSide === 'right' ? 'start' : 'end'}
                  className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300"
                >
                  Dokunma ({touchSide === 'right' ? 'Sağdan' : 'Soldan'})
                </text>
              </g>
            )}

            <text
              x="240"
              y="304"
              textAnchor="middle"
              className="fill-slate-500 text-[10px] dark:fill-slate-400"
            >
              Soldan veya sağdan dokunulsa da tüm yaprakçıklar aynı biçimde kapanır (yönden bağımsız).
            </text>
          </svg>
        )}

        {/* Mekanizma Açıklama Kutusu */}
        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Fizyolojik Açıklama:{' '}
          </span>
          {activeTab === 'fototropizma'
            ? tropism.mechanismNote
            : nastiTouched
              ? 'Dokunma uyarısı pulvinus hücrelerinden K⁺ ve su çıkışına yol açar; turgor basıncı hızla düşer ve yaprakçıklar uyaranın yönünden bağımsız olarak kapanır.'
              : 'Pulvinus yastıkçığındaki yüksek turgor basıncı yaprakçıkları gergin ve açık tutar. Bir yönden dokunarak sismonasti tepkisini gözlemleyin.'}
        </div>
      </div>

      {/* Sağ Bölge: Kontroller, Telemetri ve Keşif Görevi */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {activeTab === 'fototropizma' ? (
            <>
              <div>
                <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Işık Yönü
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {LIGHT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLightDir(opt.id)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        lightDir === opt.id
                          ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-400 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Koleoptil Deney Müdahalesi (Darwin & Boysen-Jensen)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {TREATMENT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`treatment-${opt.id}`}
                      onClick={() => setTreatment(opt.id)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        treatment === opt.id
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
                    htmlFor="tropism-light-intensity"
                    className="font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Işık Şiddeti
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                    %{lightIntensity}
                  </span>
                </div>
                <input
                  id="tropism-light-intensity"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={lightIntensity}
                  onChange={(e) => setLightIntensity(Number(e.target.value))}
                  className="mt-2 w-full accent-amber-500 dark:accent-amber-400"
                />
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Dokunma Uyarısı (Sismonasti Deneyi)
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  data-testid="nasti-touch-left"
                  onClick={() => {
                    setTouchSide('left');
                    setNastiTouched(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0"
                >
                  <Hand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Soldan Dokun</span>
                </button>
                <button
                  type="button"
                  data-testid="nasti-touch-right"
                  onClick={() => {
                    setTouchSide('right');
                    setNastiTouched(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200"
                >
                  <Hand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sağdan Dokun</span>
                </button>
                <button
                  type="button"
                  onClick={() => setNastiTouched(false)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Turgoru Geri Yükle
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>

          {/* Telemetri Paneli */}
          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                {activeTab === 'fototropizma' ? 'Yönelme Açısı' : 'Yaprakçık Kapanma'}
              </dt>
              <dd
                data-testid="tropism-angle-val"
                className="mt-0.5 font-mono text-base font-semibold tabular-nums text-emerald-700 dark:text-emerald-400"
              >
                {activeTab === 'fototropizma'
                  ? `${tropism.bendDeg > 0 ? '+' : ''}${tropism.bendDeg}°`
                  : `${nasti.leafletFoldDeg}°`}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                {activeTab === 'fototropizma' ? 'Oksin (Sol / Sağ)' : 'Pulvinus Turgor'}
              </dt>
              <dd className="mt-0.5 whitespace-nowrap font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {activeTab === 'fototropizma'
                  ? `%${tropism.leftAuxinPct} / %${tropism.rightAuxinPct}`
                  : `%${nasti.pulvinusTurgorPct}`}
              </dd>
            </div>
            <div className="col-span-2 rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Gözlenen Tepki Sonucu
              </dt>
              <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {activeTab === 'fototropizma'
                  ? `${tropism.outcomeLabel} · Uzama: ${tropism.growthRateMmDay} mm/gün`
                  : nasti.statusLabel}
              </dd>
            </div>
          </dl>
        </div>

        {/* Otomatik Doğrulamalı Keşif Görevi */}
        <div
          data-testid="tropism-mission-box"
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
                : `${Number(observedBending) + Number(observedBlock) + Number(observedNasti)}/3 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Önce normal koleoptilde ışığa yönelmeyi gözlemleyin, ardından{' '}
            <strong className="font-semibold">Işık Geçirmez Başlık</strong> veya{' '}
            <strong className="font-semibold">Mika (Karanlık Taraf)</strong> ile yönelmenin
            durduğunu kanıtlayın ve <strong className="font-semibold">Küstüm Otu</strong>{' '}
            sekmesinde dokunma tepkisini test edin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT1K1BitkiTropizmaComponent;
