import { CheckCircle2, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import {
  clampValue,
  computeScatterStats,
  isScatterMissionComplete,
  type ScatterPoint,
} from './istatistik-math';

interface ScatterScenario {
  id: string;
  label: string;
  xAxisLabel: string;
  yAxisLabel: string;
  points: ScatterPoint[];
  outlierPoint: ScatterPoint;
}

const SCENARIOS: readonly ScatterScenario[] = [
  {
    id: 'calisma-puan',
    label: 'Çalışma vs Puan (+)',
    xAxisLabel: 'Haftalık Çalışma (saat)',
    yAxisLabel: 'Deneme Puanı (x10)',
    points: [
      { id: 'p1', x: 1.5, y: 2.8 },
      { id: 'p2', x: 2.5, y: 3.6 },
      { id: 'p3', x: 3.8, y: 4.9 },
      { id: 'p4', x: 5.0, y: 5.5 },
      { id: 'p5', x: 6.2, y: 6.8 },
      { id: 'p6', x: 7.4, y: 7.7 },
      { id: 'p7', x: 8.6, y: 8.8 },
    ],
    outlierPoint: { id: 'outlier', x: 9.2, y: 1.8, isOutlier: true },
  },
  {
    id: 'ekran-uyku',
    label: 'Ekran vs Uyku (−)',
    xAxisLabel: 'Günlük Ekran Süresi (saat)',
    yAxisLabel: 'Günlük Uyku Süresi (saat)',
    points: [
      { id: 'e1', x: 1.2, y: 8.8 },
      { id: 'e2', x: 2.3, y: 8.1 },
      { id: 'e3', x: 3.4, y: 7.0 },
      { id: 'e4', x: 4.8, y: 6.2 },
      { id: 'e5', x: 6.1, y: 5.1 },
      { id: 'e6', x: 7.3, y: 4.2 },
      { id: 'e7', x: 8.7, y: 3.0 },
    ],
    outlierPoint: { id: 'outlier', x: 9.0, y: 8.9, isOutlier: true },
  },
  {
    id: 'iliskisiz',
    label: 'İlişkisiz Dağılım',
    xAxisLabel: 'Ayakkabı Numarası (ölçekli)',
    yAxisLabel: 'Okunan Kitap Sayısı',
    points: [
      { id: 'r1', x: 1.6, y: 7.5 },
      { id: 'r2', x: 2.4, y: 2.8 },
      { id: 'r3', x: 4.1, y: 8.2 },
      { id: 'r4', x: 5.0, y: 4.6 },
      { id: 'r5', x: 6.5, y: 2.2 },
      { id: 'r6', x: 7.6, y: 7.8 },
      { id: 'r7', x: 8.5, y: 4.8 },
    ],
    outlierPoint: { id: 'outlier', x: 9.4, y: 9.2, isOutlier: true },
  },
];

const SVG_WIDTH = 560;
const SVG_HEIGHT = 380;
const PAD_LEFT = 56;
const PAD_RIGHT = 28;
const PAD_TOP = 26;
const PAD_BOTTOM = 48;
const PLOT_W = SVG_WIDTH - PAD_LEFT - PAD_RIGHT;
const PLOT_H = SVG_HEIGHT - PAD_TOP - PAD_BOTTOM;

function toSvgX(x: number): number {
  return PAD_LEFT + (x / 10) * PLOT_W;
}

function toSvgY(y: number): number {
  return PAD_TOP + ((10 - y) / 10) * PLOT_H;
}

export function MatT1K1SerpmeKorelasyonComponent() {
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id);
  const [points, setPoints] = useState<ScatterPoint[]>(() =>
    SCENARIOS[0].points.map((p) => ({ ...p })),
  );
  const [showQuadrants, setShowQuadrants] = useState<boolean>(true);
  const [showTrendLine, setShowTrendLine] = useState<boolean>(true);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const nextIdRef = useRef<number>(100);

  const activeScenario =
    SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];

  const stats = useMemo(() => computeScatterStats(points), [points]);
  const hasOutlier = useMemo(
    () => points.some((p) => p.isOutlier),
    [points],
  );
  const missionDone = useMemo(
    () => isScatterMissionComplete(stats, showQuadrants),
    [stats, showQuadrants],
  );

  const clientToData = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    const svgX = ((clientX - rect.left) / rect.width) * SVG_WIDTH;
    const svgY = ((clientY - rect.top) / rect.height) * SVG_HEIGHT;
    const dataX = clampValue(((svgX - PAD_LEFT) / PLOT_W) * 10, 0.2, 9.8);
    const dataY = clampValue(10 - ((svgY - PAD_TOP) / PLOT_H) * 10, 0.2, 9.8);
    return {
      x: Math.round(dataX * 10) / 10,
      y: Math.round(dataY * 10) / 10,
      inside:
        svgX >= PAD_LEFT &&
        svgX <= SVG_WIDTH - PAD_RIGHT &&
        svgY >= PAD_TOP &&
        svgY <= SVG_HEIGHT - PAD_BOTTOM,
    };
  };

  const handleSelectScenario = (id: string) => {
    const found = SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
    setScenarioId(found.id);
    setPoints(found.points.map((p) => ({ ...p })));
    setSelectedId(null);
    setDraggingId(null);
  };

  const handleReset = () => {
    handleSelectScenario(SCENARIOS[0].id);
    setShowQuadrants(true);
    setShowTrendLine(true);
  };

  const handleToggleOutlier = () => {
    setPoints((prev) => {
      if (prev.some((p) => p.isOutlier)) {
        return prev.filter((p) => !p.isOutlier);
      }
      return [...prev, { ...activeScenario.outlierPoint }];
    });
  };

  const handleSvgClick = (event: React.MouseEvent<SVGSVGElement>) => {
    if (draggingId) return;
    const targetTag = (event.target as HTMLElement).tagName.toLowerCase();
    if (targetTag === 'circle') return;
    const pos = clientToData(event.clientX, event.clientY);
    if (!pos || !pos.inside) return;
    if (points.length >= 18) return;
    nextIdRef.current += 1;
    const newId = `u-${nextIdRef.current}`;
    setPoints((prev) => [...prev, { id: newId, x: pos.x, y: pos.y }]);
    setSelectedId(newId);
  };

  const handlePointPointerDown = (
    event: React.PointerEvent<SVGCircleElement>,
    id: string,
  ) => {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDraggingId(id);
    setSelectedId(id);
  };

  const handlePointPointerMove = (
    event: React.PointerEvent<SVGCircleElement>,
    id: string,
  ) => {
    if (draggingId !== id) return;
    const pos = clientToData(event.clientX, event.clientY);
    if (!pos) return;
    setPoints((prev) =>
      prev.map((p) => (p.id === id ? { ...p, x: pos.x, y: pos.y } : p)),
    );
  };

  const handlePointPointerUp = (
    event: React.PointerEvent<SVGCircleElement>,
  ) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDraggingId(null);
  };

  const handleRemoveSelected = () => {
    if (!selectedId || points.length <= 3) return;
    setPoints((prev) => prev.filter((p) => p.id !== selectedId));
    setSelectedId(null);
  };

  // Compute clamped trend line endpoints inside [0, 10] x [0, 10]
  const trendSegment = useMemo(() => {
    if (stats.n < 2) return null;
    const yAt0 = stats.intercept;
    const yAt10 = stats.slope * 10 + stats.intercept;
    return {
      x1: toSvgX(0),
      y1: toSvgY(clampValue(yAt0, 0, 10)),
      x2: toSvgX(10),
      y2: toSvgY(clampValue(yAt10, 0, 10)),
    };
  }, [stats]);

  const meanSvgX = toSvgX(stats.meanX);
  const meanSvgY = toSvgY(stats.meanY);
  const posQuadrantTotal = stats.quadrantCounts.q1 + stats.quadrantCounts.q3;
  const negQuadrantTotal = stats.quadrantCounts.q2 + stats.quadrantCounts.q4;

  const rColorClass =
    stats.r >= 0.35
      ? 'text-emerald-700 dark:text-emerald-400'
      : stats.r <= -0.35
        ? 'text-rose-700 dark:text-rose-400'
        : 'text-slate-700 dark:text-slate-300';

  return (
    <div
      data-testid="sim-mat-serpme-korelasyon"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: İnteraktif Serpme Diyagramı Sahnesi */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span>
            Noktaları sürükleyin veya boş alana tıklayarak yeni veri noktası ekleyin (n ={' '}
            <strong className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
              {stats.n}
            </strong>
            ).
          </span>
          {selectedId && points.length > 3 && (
            <button
              type="button"
              onClick={handleRemoveSelected}
              className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100 whitespace-nowrap shrink-0 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Seçili Noktayı Sil</span>
            </button>
          )}
        </div>

        <svg
          ref={svgRef}
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          onClick={handleSvgClick}
          role="img"
          aria-label={`Serpme diyagramı: ${stats.n} nokta, korelasyon katsayısı r = ${stats.r.toFixed(2)}`}
          className="h-auto w-full cursor-crosshair select-none touch-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Bölge Gölgelendirmesi (Ortalama Doğrularına Göre) */}
          {showQuadrants && (
            <g>
              {/* I. Bölge (x >= meanX, y >= meanY) -> Pozitif */}
              <rect
                x={meanSvgX}
                y={PAD_TOP}
                width={Math.max(0, SVG_WIDTH - PAD_RIGHT - meanSvgX)}
                height={Math.max(0, meanSvgY - PAD_TOP)}
                className="fill-emerald-500/[0.06] dark:fill-emerald-400/[0.08]"
              />
              {/* III. Bölge (x < meanX, y < meanY) -> Pozitif */}
              <rect
                x={PAD_LEFT}
                y={meanSvgY}
                width={Math.max(0, meanSvgX - PAD_LEFT)}
                height={Math.max(0, SVG_HEIGHT - PAD_BOTTOM - meanSvgY)}
                className="fill-emerald-500/[0.06] dark:fill-emerald-400/[0.08]"
              />
              {/* II. Bölge (x < meanX, y >= meanY) -> Negatif */}
              <rect
                x={PAD_LEFT}
                y={PAD_TOP}
                width={Math.max(0, meanSvgX - PAD_LEFT)}
                height={Math.max(0, meanSvgY - PAD_TOP)}
                className="fill-rose-500/[0.05] dark:fill-rose-400/[0.07]"
              />
              {/* IV. Bölge (x >= meanX, y < meanY) -> Negatif */}
              <rect
                x={meanSvgX}
                y={meanSvgY}
                width={Math.max(0, SVG_WIDTH - PAD_RIGHT - meanSvgX)}
                height={Math.max(0, SVG_HEIGHT - PAD_BOTTOM - meanSvgY)}
                className="fill-rose-500/[0.05] dark:fill-rose-400/[0.07]"
              />
            </g>
          )}

          {/* Izgara Çizgileri ve Ölçek Değerleri */}
          {[0, 2, 4, 6, 8, 10].map((tick) => (
            <g key={tick}>
              <line
                x1={toSvgX(tick)}
                y1={PAD_TOP}
                x2={toSvgX(tick)}
                y2={SVG_HEIGHT - PAD_BOTTOM}
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth="1"
              />
              <line
                x1={PAD_LEFT}
                y1={toSvgY(tick)}
                x2={SVG_WIDTH - PAD_RIGHT}
                y2={toSvgY(tick)}
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth="1"
              />
              <text
                x={toSvgX(tick)}
                y={SVG_HEIGHT - PAD_BOTTOM + 16}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
              >
                {tick}
              </text>
              <text
                x={PAD_LEFT - 10}
                y={toSvgY(tick) + 3}
                textAnchor="end"
                className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
              >
                {tick}
              </text>
            </g>
          ))}

          {/* Ana Eksenler */}
          <line
            x1={PAD_LEFT}
            y1={SVG_HEIGHT - PAD_BOTTOM}
            x2={SVG_WIDTH - PAD_RIGHT}
            y2={SVG_HEIGHT - PAD_BOTTOM}
            className="stroke-slate-500 dark:stroke-slate-500"
            strokeWidth="1.5"
          />
          <line
            x1={PAD_LEFT}
            y1={PAD_TOP}
            x2={PAD_LEFT}
            y2={SVG_HEIGHT - PAD_BOTTOM}
            className="stroke-slate-500 dark:stroke-slate-500"
            strokeWidth="1.5"
          />

          {/* Eksen Başlıkları */}
          <text
            x={PAD_LEFT + PLOT_W / 2}
            y={SVG_HEIGHT - 10}
            textAnchor="middle"
            className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300"
          >
            {activeScenario.xAxisLabel}
          </text>
          <text
            x={16}
            y={PAD_TOP + PLOT_H / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${PAD_TOP + PLOT_H / 2})`}
            className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300"
          >
            {activeScenario.yAxisLabel}
          </text>

          {/* Ortalama Doğruları (x = x̄, y = ȳ) */}
          {showQuadrants && (
            <g>
              <line
                x1={meanSvgX}
                y1={PAD_TOP}
                x2={meanSvgX}
                y2={SVG_HEIGHT - PAD_BOTTOM}
                className="stroke-indigo-500/80 dark:stroke-indigo-400/80"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <line
                x1={PAD_LEFT}
                y1={meanSvgY}
                x2={SVG_WIDTH - PAD_RIGHT}
                y2={meanSvgY}
                className="stroke-indigo-500/80 dark:stroke-indigo-400/80"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <text
                x={meanSvgX + 5}
                y={PAD_TOP + 13}
                className="fill-indigo-700 font-mono text-[10px] font-semibold dark:fill-indigo-300"
              >
                x̄ = {stats.meanX.toFixed(1)}
              </text>
              <text
                x={SVG_WIDTH - PAD_RIGHT - 4}
                y={meanSvgY - 5}
                textAnchor="end"
                className="fill-indigo-700 font-mono text-[10px] font-semibold dark:fill-indigo-300"
              >
                ȳ = {stats.meanY.toFixed(1)}
              </text>

              {/* Bölge Etiketleri */}
              <text
                x={SVG_WIDTH - PAD_RIGHT - 8}
                y={PAD_TOP + 16}
                textAnchor="end"
                className="fill-emerald-700/80 text-[10px] font-semibold dark:fill-emerald-300/80"
              >
                I. Bölge ({stats.quadrantCounts.q1})
              </text>
              <text
                x={PAD_LEFT + 8}
                y={PAD_TOP + 16}
                className="fill-rose-700/80 text-[10px] font-semibold dark:fill-rose-300/80"
              >
                II. Bölge ({stats.quadrantCounts.q2})
              </text>
              <text
                x={PAD_LEFT + 8}
                y={SVG_HEIGHT - PAD_BOTTOM - 8}
                className="fill-emerald-700/80 text-[10px] font-semibold dark:fill-emerald-300/80"
              >
                III. Bölge ({stats.quadrantCounts.q3})
              </text>
              <text
                x={SVG_WIDTH - PAD_RIGHT - 8}
                y={SVG_HEIGHT - PAD_BOTTOM - 8}
                textAnchor="end"
                className="fill-rose-700/80 text-[10px] font-semibold dark:fill-rose-300/80"
              >
                IV. Bölge ({stats.quadrantCounts.q4})
              </text>
            </g>
          )}

          {/* En İyi Uyum Eğilim Doğrusu */}
          {showTrendLine && trendSegment && (
            <line
              x1={trendSegment.x1}
              y1={trendSegment.y1}
              x2={trendSegment.x2}
              y2={trendSegment.y2}
              className={
                stats.r >= 0
                  ? 'stroke-blue-600 dark:stroke-blue-400'
                  : 'stroke-amber-600 dark:stroke-amber-400'
              }
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}

          {/* Veri Noktaları */}
          {points.map((pt) => {
            const cx = toSvgX(pt.x);
            const cy = toSvgY(pt.y);
            const isSelected = selectedId === pt.id;
            return (
              <g key={pt.id}>
                {isSelected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="11"
                    fill="none"
                    className="stroke-blue-500/60 dark:stroke-blue-400/70"
                    strokeWidth="2"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={pt.isOutlier ? 8 : 6.5}
                  onPointerDown={(e) => handlePointPointerDown(e, pt.id)}
                  onPointerMove={(e) => handlePointPointerMove(e, pt.id)}
                  onPointerUp={handlePointPointerUp}
                  className={
                    pt.isOutlier
                      ? 'cursor-grab fill-amber-500 stroke-white active:cursor-grabbing dark:fill-amber-400 dark:stroke-slate-950'
                      : 'cursor-grab fill-blue-600 stroke-white active:cursor-grabbing dark:fill-blue-400 dark:stroke-slate-950'
                  }
                  strokeWidth="2"
                />
                {pt.isOutlier && (
                  <text
                    x={cx}
                    y={cy - 12}
                    textAnchor="middle"
                    className="pointer-events-none fill-amber-700 text-[10px] font-semibold dark:fill-amber-300"
                  >
                    Aykırı Değer
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600 dark:bg-blue-400" aria-hidden="true" />
              <span>Veri Noktası</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500 dark:bg-amber-400" aria-hidden="true" />
              <span>Aykırı Değer</span>
            </span>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
            ŷ = {stats.slope.toFixed(2)}x {stats.intercept >= 0 ? '+' : '−'}{' '}
            {Math.abs(stats.intercept).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Sağ Bölge: Kontroller, Sayısal Panel ve Keşif Görevi */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {/* Hazır Senaryolar */}
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Hazır Veri Senaryoları
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SCENARIOS.map((sc) => (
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

          {/* Etkileşim Kontrolleri */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="toggle-outlier-btn"
              onClick={handleToggleOutlier}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                hasOutlier
                  ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500/70 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hasOutlier ? 'Aykırı Değeri Kaldır' : 'Aykırı Değer Ekle'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowQuadrants((v) => !v)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showQuadrants
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400/70 dark:bg-indigo-950/50 dark:text-indigo-300'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Bölge Çizgileri: {showQuadrants ? 'Açık' : 'Kapalı'}
            </button>

            <button
              type="button"
              onClick={() => setShowTrendLine((v) => !v)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showTrendLine
                  ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400/70 dark:bg-blue-950/50 dark:text-blue-300'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Eğilim Doğrusu: {showTrendLine ? 'Açık' : 'Kapalı'}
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

          {/* Anlık Sayısal Veri Paneli */}
          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Korelasyon Katsayısı (r)
              </dt>
              <dd
                data-testid="scatter-r-value"
                className={`mt-0.5 font-mono text-lg font-semibold tabular-nums ${rColorClass}`}
              >
                {stats.r >= 0 ? `+${stats.r.toFixed(2)}` : stats.r.toFixed(2)}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                İlişki Gücü ve Yönü
              </dt>
              <dd className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {stats.strengthLabel}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Bölge Sayımı (I+III / II+IV)
              </dt>
              <dd className="mt-0.5 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-slate-900 sm:text-sm dark:text-slate-100">
                {posQuadrantTotal} / {negQuadrantTotal} · q = {stats.quadrantRatio.toFixed(2)}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Determinasyon (R²)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {(stats.rSquared * 100).toFixed(1)}%
              </dd>
            </div>
          </dl>
        </div>

        {/* Otomatik Doğrulamalı Keşif Görevi */}
        <div
          data-testid="scatter-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : 'Bekleniyor'}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Bölge çizgileri açıkken en az 7 veri noktasıyla güçlü negatif doğrusal ilişki (
            <span className="font-mono">r ≤ -0,80</span>) kurun; II ve IV. bölgelerdeki yoğunlaşmayı
            doğrulayın.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT1K1SerpmeKorelasyonComponent;
