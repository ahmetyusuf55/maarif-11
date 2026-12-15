import {
  CheckCircle2,
  Hexagon,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computePolygonMetrics,
  isPolygonMissionComplete,
} from './mat-t2-t3-math';

export function MatT2K3CokgenUcgenlemeComponent() {
  const [sidesN, setSidesN] = useState<number>(5);

  const [observedSmall, setObservedSmall] = useState<boolean>(true);
  const [observedLarge, setObservedLarge] = useState<boolean>(false);

  const metrics = useMemo(() => computePolygonMetrics(sidesN), [sidesN]);

  useEffect(() => {
    if (sidesN <= 5) setObservedSmall(true);
    if (sidesN >= 8) setObservedLarge(true);
  }, [sidesN]);

  const missionDone = isPolygonMissionComplete(observedSmall, observedLarge);

  const handleReset = () => {
    setSidesN(5);
    setObservedSmall(true);
    setObservedLarge(false);
  };

  // Compute regular polygon vertices centered at (166, 130), radius 88
  const cx = 166;
  const cy = 130;
  const r = 86;
  const vertices = useMemo(() => {
    return Array.from({ length: sidesN }, (_, i) => {
      const theta = -Math.PI / 2 + (i * 2 * Math.PI) / sidesN;
      return {
        x: Number((cx + r * Math.cos(theta)).toFixed(1)),
        y: Number((cy + r * Math.sin(theta)).toFixed(1)),
      };
    });
  }, [sidesN]);

  const triangleFills = ['#6366F1', '#0EA5E9', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6'];

  return (
    <div
      data-testid="sim-mat-cokgen-ucgenleme"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Hexagon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Çokgen Üçgenleme & İç/Dış Açı Labı</span>
          </div>
          <span
            data-testid="poly-sum-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
          >
            {metrics.polygonName} ({sidesN}) · Σİç = {metrics.interiorSumDeg}°
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Düzgün ${metrics.polygonName}, ${metrics.trianglesFromOneVertex} üçgene ayrılmış, iç açılar toplamı ${metrics.interiorSumDeg} derece`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Bir köşeden (vertices[0]) ayrılan n - 2 üçgen */}
          {Array.from({ length: sidesN - 2 }, (_, idx) => {
            const p0 = vertices[0];
            const p1 = vertices[idx + 1];
            const p2 = vertices[idx + 2];
            return (
              <polygon
                key={idx}
                points={`${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y}`}
                fill={triangleFills[idx % triangleFills.length]}
                fillOpacity="0.16"
                className="stroke-indigo-500/70 dark:stroke-indigo-400/70"
                strokeWidth="1.25"
                strokeDasharray="4 3"
              />
            );
          })}

          {/* Çokgen dış çerçevesi */}
          <polygon
            points={vertices.map((v) => `${v.x},${v.y}`).join(' ')}
            fill="none"
            className="stroke-indigo-700 dark:stroke-indigo-300"
            strokeWidth="2.5"
          />

          {/* Başlangıç köşesi vurgusu */}
          <circle cx={vertices[0].x} cy={vertices[0].y} r="5" className="fill-rose-600 dark:fill-rose-400" />
          <text x={vertices[0].x} y={vertices[0].y - 10} textAnchor="middle" className="fill-rose-700 font-mono text-[9.5px] font-bold dark:fill-rose-300">
            A (Köşe)
          </text>

          {/* Sağ: Formül Özet Kartı */}
          <rect x="284" y="42" width="176" height="178" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="372" y="64" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] font-semibold dark:fill-slate-400">
            ÜÇGENLEME ANALİZİ
          </text>

          <text x="298" y="90" className="fill-slate-700 font-mono text-[9.5px] dark:fill-slate-300">
            Üçgen Sayısı (n − 2):
          </text>
          <text x="446" y="90" textAnchor="end" className="fill-indigo-700 font-mono text-[10px] font-bold dark:fill-indigo-300">
            {metrics.trianglesFromOneVertex}
          </text>

          <text x="298" y="116" className="fill-slate-700 font-mono text-[9.5px] dark:fill-slate-300">
            İç Açılar Toplamı:
          </text>
          <text x="446" y="116" textAnchor="end" className="fill-indigo-700 font-mono text-[10px] font-bold dark:fill-indigo-300">
            {metrics.interiorSumDeg}°
          </text>

          <text x="298" y="142" className="fill-slate-700 font-mono text-[9.5px] dark:fill-slate-300">
            1 Düzgün İç Açı:
          </text>
          <text x="446" y="142" textAnchor="end" className="fill-sky-700 font-mono text-[10px] font-bold dark:fill-sky-300">
            {metrics.oneInteriorDeg}°
          </text>

          <text x="298" y="168" className="fill-slate-700 font-mono text-[9.5px] dark:fill-slate-300">
            1 Dış Açı (360°/n):
          </text>
          <text x="446" y="168" textAnchor="end" className="fill-emerald-700 font-mono text-[10px] font-bold dark:fill-emerald-300">
            {metrics.oneExteriorDeg}°
          </text>

          <rect x="298" y="184" width="148" height="24" rx="5" className="fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-600" />
          <text x="372" y="200" textAnchor="middle" className="fill-emerald-800 font-mono text-[9px] font-bold dark:fill-emerald-200">
            Dış Açılar Toplamı = 360°
          </text>

          <text x="240" y="246" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
            Toplam Köşegen: n·(n − 3) / 2 = {metrics.totalDiagonals}
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Üçgenleme Kuralı: </span>
          Bir köşeden çizilen köşegenler n-geni <span className="font-mono font-semibold">(n − 2)</span> üçgene
          ayırır; dolayısıyla iç açılar toplamı <span className="font-mono font-semibold">(n − 2)·180°</span> olur.
          Dış açılar toplamı ise kenar sayısından bağımsız daima <strong className="font-semibold">360°</strong>’dir.
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="poly-n-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Kenar Sayısı (n)
              </label>
              <span className="font-mono font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                n = {sidesN} ({metrics.polygonName})
              </span>
            </div>
            <input
              id="poly-n-slider"
              type="range"
              min={3}
              max={12}
              step={1}
              value={sidesN}
              onChange={(e) => setSidesN(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { n: 5, label: 'Beşgen (5)' },
              { n: 6, label: 'Altıgen (6)' },
              { n: 8, label: 'Sekizgen (8)' },
              { n: 10, label: 'Ongen (10)' },
            ].map((item) => (
              <button
                key={item.n}
                type="button"
                data-testid={`poly-btn-${item.n}`}
                onClick={() => setSidesN(item.n)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  sidesN === item.n
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleReset}
              className="ml-auto inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Üçgen Sayısı</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {metrics.trianglesFromOneVertex} üçgen
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">Bir Dış Açı</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {metrics.oneExteriorDeg}°
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="poly-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Number(observedSmall) + Number(observedLarge)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Kenar sayısını <span className="font-mono font-semibold">n ≥ 8</span> (Sekizgen veya daha
            fazla) yaparak iç açıların büyüdüğünü ama dış açılar toplamının{' '}
            <strong className="font-semibold">360° sabit</strong> kaldığını gözlemleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT2K3CokgenUcgenlemeComponent;
