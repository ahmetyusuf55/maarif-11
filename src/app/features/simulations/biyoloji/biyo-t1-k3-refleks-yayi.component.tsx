import {
  Brain,
  CheckCircle2,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BRAIN_REGIONS,
  computeReflexStage,
  isReflexMissionComplete,
  type ReflexType,
} from './tepki-math';

type ReflexTab = 'refleks' | 'beyin';

const BRAIN_HOTSPOTS: readonly {
  id: string;
  label: string;
  path: string;
  labelX: number;
  labelY: number;
}[] = [
  {
    id: 'frontal',
    label: 'Ön Lob',
    path: 'M 105 162 C 94 110 132 62 204 58 L 222 142 L 154 168 Z',
    labelX: 158,
    labelY: 112,
  },
  {
    id: 'parietal',
    label: 'Yan Lob',
    path: 'M 204 58 C 272 52 332 76 356 122 L 298 152 L 222 142 Z',
    labelX: 282,
    labelY: 102,
  },
  {
    id: 'occipital',
    label: 'Arka Lob',
    path: 'M 356 122 C 384 150 382 198 346 218 L 298 190 L 298 152 Z',
    labelX: 342,
    labelY: 172,
  },
  {
    id: 'temporal',
    label: 'Şakak Lobu',
    path: 'M 154 168 L 222 142 L 298 152 L 298 190 L 220 206 C 178 206 154 190 154 168 Z',
    labelX: 228,
    labelY: 178,
  },
  {
    id: 'hypothalamus',
    label: 'Hipotalamus',
    path: 'M 218 198 L 266 196 L 264 224 L 222 224 Z',
    labelX: 242,
    labelY: 214,
  },
  {
    id: 'cerebellum',
    label: 'Beyincik',
    path: 'M 278 214 C 318 206 354 224 344 256 C 330 278 286 276 274 252 Z',
    labelX: 312,
    labelY: 244,
  },
  {
    id: 'medulla',
    label: 'Omurilik Soğanı',
    path: 'M 232 224 L 266 224 L 272 288 L 244 292 Z',
    labelX: 252,
    labelY: 266,
  },
];

export function BiyoT1K3RefleksYayiComponent() {
  const [activeTab, setActiveTab] = useState<ReflexTab>('refleks');
  const [reflexType, setReflexType] = useState<ReflexType>('sicak-nesne');
  const [timeMs, setTimeMs] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showNeuronLayers, setShowNeuronLayers] = useState<boolean>(true);

  const [selectedRegionId, setSelectedRegionId] = useState<string>('frontal');
  const [inspectedRegions, setInspectedRegions] = useState<string[]>(['frontal']);
  const [completedHotReflex, setCompletedHotReflex] = useState<boolean>(false);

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
      const dtSec = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;

      setTimeMs((prev) => {
        const next = prev + dtSec * 48; // 120 ms simulated in ~2.5s real time
        if (next >= 120) {
          setIsPlaying(false);
          return 120;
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

  const stage = useMemo(
    () => computeReflexStage(timeMs, reflexType),
    [timeMs, reflexType],
  );

  useEffect(() => {
    if (reflexType === 'sicak-nesne' && stage.brainPainPerceived && stage.muscleContracted) {
      setCompletedHotReflex(true);
    }
  }, [reflexType, stage.brainPainPerceived, stage.muscleContracted]);

  const selectedRegion =
    BRAIN_REGIONS.find((r) => r.id === selectedRegionId) ?? BRAIN_REGIONS[0];

  const missionDone = isReflexMissionComplete(
    completedHotReflex,
    inspectedRegions.length,
  );

  const handleStartReflex = () => {
    setTimeMs(0);
    setIsPlaying(true);
  };

  const handleSelectRegion = (id: string) => {
    setSelectedRegionId(id);
    setInspectedRegions((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveTab('refleks');
    setReflexType('sicak-nesne');
    setTimeMs(0);
    setShowNeuronLayers(true);
    setSelectedRegionId('frontal');
    setInspectedRegions(['frontal']);
    setCompletedHotReflex(false);
  };

  // Interpolated impulse dots along the spinal reflex arc SVG
  const sensoryDotX = 76 + stage.sensoryProgress * 194;
  const sensoryDotY = 128 - Math.sin(stage.sensoryProgress * Math.PI) * 28;
  const motorDotX = 278 - stage.motorProgress * 172;
  const motorDotY = 212 + Math.sin(stage.motorProgress * Math.PI) * 18;
  const brainDotY = 148 - stage.brainProgress * 102;

  return (
    <div
      data-testid="sim-biyo-refleks-yayi"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Refleks Yayı veya İnteraktif Beyin Haritası */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-refleks"
              onClick={() => setActiveTab('refleks')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'refleks'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Omurilik Refleks Yayı</span>
            </button>
            <button
              type="button"
              data-testid="tab-beyin"
              onClick={() => setActiveTab('beyin')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'beyin'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Brain className="h-3.5 w-3.5" aria-hidden="true" />
              <span>İnteraktif Beyin Haritası</span>
            </button>
          </div>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {activeTab === 'refleks' ? `t = ${stage.timeMs} ms` : `${inspectedRegions.length}/7 Bölge`}
          </span>
        </div>

        {activeTab === 'refleks' ? (
          <svg
            viewBox="0 0 480 310"
            role="img"
            aria-label={`Omurilik refleks yayı, aktif aşama: ${stage.activeNodeLabel}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Üstte Uç Beyin (Acı Algısı Merkezi) */}
            <rect
              x="252"
              y="14"
              width="148"
              height="38"
              rx="12"
              className={
                stage.brainPainPerceived
                  ? 'fill-rose-100 stroke-rose-600 dark:fill-rose-950/70 dark:stroke-rose-400'
                  : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'
              }
              strokeWidth="1.5"
            />
            <text
              x="326"
              y="32"
              textAnchor="middle"
              className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100"
            >
              Uç Beyin (Acı Algısı)
            </text>
            <text
              x="326"
              y="44"
              textAnchor="middle"
              className="fill-slate-500 text-[8.5px] dark:fill-slate-400"
            >
              {stage.brainPainPerceived ? 'Acı hissedildi (~95 ms)' : 'Sinyal bekleniyor...'}
            </text>

            {/* Omurilik Enine Kesiti (Ak Madde + Kelebek Boz Madde) */}
            <ellipse
              cx="326"
              cy="176"
              rx="98"
              ry="72"
              className="fill-slate-100 stroke-slate-400 dark:fill-slate-800/80 dark:stroke-slate-600"
              strokeWidth="1.75"
            />
            {/* Kelebek Şeklinde Boz Madde */}
            <path
              d="M 284 134 C 304 130 312 156 326 156 C 340 156 348 130 368 134 C 378 144 358 172 358 180 C 358 188 378 214 364 222 C 346 226 340 198 326 198 C 312 198 306 226 288 222 C 274 214 294 188 294 180 C 294 172 274 144 284 134 Z"
              className="fill-amber-200/75 stroke-amber-700/60 dark:fill-amber-900/50 dark:stroke-amber-500/60"
              strokeWidth="1.25"
            />
            <text
              x="326"
              y="264"
              textAnchor="middle"
              className="fill-slate-600 text-[9.5px] font-semibold dark:fill-slate-300"
            >
              Omurilik Kesiti (Arka Boynuz ↑ / Ön Boynuz ↓)
            </text>

            {/* Reseptör (Sıcak Nesne veya Diz Kapağı) */}
            <rect
              x="22"
              y="102"
              width="78"
              height="52"
              rx="10"
              className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400"
              strokeWidth="1.5"
            />
            <text
              x="61"
              y="124"
              textAnchor="middle"
              className="fill-amber-800 text-[10px] font-semibold dark:fill-amber-300"
            >
              {reflexType === 'sicak-nesne' ? 'Sıcak Uyaran' : 'Tendon Vuruşu'}
            </text>
            <text
              x="61"
              y="139"
              textAnchor="middle"
              className="fill-slate-600 text-[8.5px] dark:fill-slate-400"
            >
              Reseptör
            </text>

            {/* Efektör Kas */}
            <rect
              x="22"
              y="194"
              width="86"
              height="50"
              rx="10"
              className={
                stage.muscleContracted
                  ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/70 dark:stroke-emerald-400'
                  : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'
              }
              strokeWidth="1.75"
            />
            <text
              x="65"
              y="216"
              textAnchor="middle"
              className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100"
            >
              Efektör Kas
            </text>
            <text
              x="65"
              y="231"
              textAnchor="middle"
              className={`text-[8.5px] font-semibold ${
                stage.muscleContracted
                  ? 'fill-emerald-700 dark:fill-emerald-300'
                  : 'fill-slate-500 dark:fill-slate-400'
              }`}
            >
              {stage.muscleContracted ? 'Kasıldı (El Çekildi!)' : 'Dinlenme'}
            </text>

            {/* Nöron Yolları */}
            {showNeuronLayers && (
              <g>
                {/* 1. Duyu Nöronu (Mavi — Arka Kökten Giriş) */}
                <path
                  d="M 100 128 Q 186 96 286 144"
                  fill="none"
                  className="stroke-blue-600 dark:stroke-blue-400"
                  strokeWidth="2.5"
                />
                <circle
                  cx="188"
                  cy="112"
                  r="6"
                  className="fill-blue-100 stroke-blue-600 dark:fill-blue-950 dark:stroke-blue-400"
                  strokeWidth="1.5"
                />
                <text
                  x="188"
                  y="98"
                  textAnchor="middle"
                  className="fill-blue-700 text-[9px] font-semibold dark:fill-blue-300"
                >
                  Duyu Nöronu (Arka Kök)
                </text>

                {/* 2. Ara Nöron (Sadece 3 nöronlu sıcak nesne refleksinde) */}
                {reflexType === 'sicak-nesne' ? (
                  <path
                    d="M 288 148 Q 304 176 290 206"
                    fill="none"
                    className="stroke-amber-600 dark:stroke-amber-400"
                    strokeWidth="2.5"
                  />
                ) : (
                  <path
                    d="M 288 148 L 290 206"
                    fill="none"
                    className="stroke-blue-500 dark:stroke-blue-400"
                    strokeWidth="2"
                    strokeDasharray="3 2"
                  />
                )}

                {/* 3. Motor Nöron (Yeşil — Ön Kökten Kasa Çıkış) */}
                <path
                  d="M 288 208 Q 194 236 108 218"
                  fill="none"
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="2.5"
                />
                <text
                  x="194"
                  y="240"
                  textAnchor="middle"
                  className="fill-emerald-700 text-[9px] font-semibold dark:fill-emerald-300"
                >
                  Motor Nöron (Ön Kök)
                </text>

                {/* 4. Beyne Çıkan Gecikmeli Acı Yolu */}
                <line
                  x1="326"
                  y1="154"
                  x2="326"
                  y2="52"
                  className="stroke-rose-500/75 dark:stroke-rose-400/75"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              </g>
            )}

            {/* Hareket Eden Canlı İmpuls Noktaları */}
            {stage.timeMs > 0 && stage.sensoryProgress < 1 && (
              <circle
                cx={sensoryDotX}
                cy={sensoryDotY}
                r="6"
                className="fill-blue-600 stroke-white dark:fill-blue-400 dark:stroke-slate-900"
                strokeWidth="2"
              />
            )}
            {stage.motorProgress > 0 && stage.motorProgress < 1 && (
              <circle
                cx={motorDotX}
                cy={motorDotY}
                r="6"
                className="fill-emerald-600 stroke-white dark:fill-emerald-400 dark:stroke-slate-900"
                strokeWidth="2"
              />
            )}
            {stage.brainProgress > 0 && stage.brainProgress < 1 && (
              <circle
                cx="326"
                cy={brainDotY}
                r="5.5"
                className="fill-rose-600 stroke-white dark:fill-rose-400 dark:stroke-slate-900"
                strokeWidth="2"
              />
            )}
          </svg>
        ) : (
          /* İnteraktif Tıklanabilir Beyin Haritası */
          <svg
            viewBox="0 0 480 310"
            role="img"
            aria-label={`İnteraktif beyin haritası, seçili bölge: ${selectedRegion.name}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            <text
              x="240"
              y="26"
              textAnchor="middle"
              className="fill-slate-500 text-[10.5px] font-medium dark:fill-slate-400"
            >
              Görevlerini incelemek için bir beyin bölgesine tıklayın
            </text>

            {BRAIN_HOTSPOTS.map((spot) => {
              const isSelected = selectedRegionId === spot.id;
              const isVisited = inspectedRegions.includes(spot.id);
              return (
                <g key={spot.id}>
                  <path
                    d={spot.path}
                    role="button"
                    tabIndex={0}
                    aria-label={spot.label}
                    data-testid={`brain-region-${spot.id}`}
                    onClick={() => handleSelectRegion(spot.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectRegion(spot.id);
                      }
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'fill-emerald-500/80 stroke-emerald-900 dark:fill-emerald-500/75 dark:stroke-emerald-200'
                        : isVisited
                          ? 'fill-emerald-100 stroke-emerald-500 hover:fill-emerald-200 dark:fill-emerald-950/60 dark:stroke-emerald-500/80'
                          : 'fill-slate-100 stroke-slate-400 hover:fill-slate-200 dark:fill-slate-800 dark:stroke-slate-600 dark:hover:fill-slate-700'
                    }`}
                    strokeWidth={isSelected ? 2.25 : 1.5}
                  />
                  <text
                    x={spot.labelX}
                    y={spot.labelY}
                    textAnchor="middle"
                    className={`pointer-events-none text-[9.5px] font-semibold ${
                      isSelected
                        ? 'fill-white'
                        : 'fill-slate-800 dark:fill-slate-200'
                    }`}
                  >
                    {spot.label}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          {activeTab === 'refleks' ? (
            <>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Neden Acıdan Önce Elimizi Çekeriz?{' '}
              </span>
              Omurilik refleks yayı (~54 ms) beyne giden bilinçli acı yolundan (~95 ms) çok daha
              kısadır; kas dokusu korunmak için beyin acıyı algılamadan hemen önce kasılır.
            </>
          ) : (
            <>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {selectedRegion.name} ({selectedRegion.division}):{' '}
              </span>
              {selectedRegion.duties}
            </>
          )}
        </div>
      </div>

      {/* Sağ Bölge: Kontroller, Telemetri ve Keşif Görevi */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {activeTab === 'refleks' ? (
            <>
              <div>
                <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Refleks Türü
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setReflexType('sicak-nesne');
                      setTimeMs(0);
                      setIsPlaying(false);
                    }}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      reflexType === 'sicak-nesne'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    Sıcak Nesne (3 Nöron)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReflexType('diz-kapagi');
                      setTimeMs(0);
                      setIsPlaying(false);
                    }}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      reflexType === 'diz-kapagi'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    Diz Kapağı (2 Nöron)
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="reflex-time-slider"
                    className="font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Refleks Zaman Çizelgesi
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                    {stage.timeMs} ms / 120 ms
                  </span>
                </div>
                <input
                  id="reflex-time-slider"
                  type="range"
                  min={0}
                  max={120}
                  step={1}
                  value={timeMs}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setTimeMs(Number(e.target.value));
                  }}
                  className="mt-2 w-full accent-emerald-600 dark:accent-emerald-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="start-reflex-btn"
                  onClick={handleStartReflex}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Uyarıyı Başlat</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowNeuronLayers((v) => !v)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Nöron Katmanları: {showNeuronLayers ? 'Açık' : 'Kapalı'}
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
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Merkezi Sinir Sistemi Bölgeleri
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BRAIN_REGIONS.map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    data-testid={`brain-btn-${reg.id}`}
                    onClick={() => handleSelectRegion(reg.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedRegionId === reg.id
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {reg.name.split(' (')[0]}
                  </button>
                ))}
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-100">
                <span className="font-semibold">Hasar / Klinik Etki: </span>
                {selectedRegion.damageEffect}
              </div>
            </div>
          )}

          {/* Sayısal & Aşama Telemetrisi */}
          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Kas Tepkisi
              </dt>
              <dd
                data-testid="reflex-muscle-status"
                className={`mt-0.5 text-xs font-semibold ${
                  stage.muscleContracted
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {stage.muscleContracted ? 'Kasıldı (~54 ms)' : 'Bekliyor'}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Beyin Acı Algısı
              </dt>
              <dd
                data-testid="reflex-brain-status"
                className={`mt-0.5 text-xs font-semibold ${
                  stage.brainPainPerceived
                    ? 'text-rose-700 dark:text-rose-400'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {stage.brainPainPerceived ? 'Algılandı (~95 ms)' : 'Henüz Ulaşmadı'}
              </dd>
            </div>
            <div className="col-span-2 rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Aktif Refleks Basamağı
              </dt>
              <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {stage.activeNodeLabel}
              </dd>
            </div>
          </dl>
        </div>

        {/* Otomatik Doğrulamalı Keşif Görevi */}
        <div
          data-testid="reflex-mission-box"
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
                : `${Number(completedHotReflex) + (inspectedRegions.length >= 3 ? 1 : 0)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Sıcak nesne refleks yayını tamamlayarak (<span className="font-mono">≥ 95 ms</span>) kas
            tepkisinin beyin algısından önce gerçekleştiğini görün; ardından{' '}
            <strong className="font-semibold">Beyin Haritası</strong> sekmesinde en az 3 farklı
            bölgeyi inceleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT1K3RefleksYayiComponent;
