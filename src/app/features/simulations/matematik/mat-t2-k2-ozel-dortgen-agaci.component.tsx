import {
  CheckCircle2,
  GitFork,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  getSpecialQuadInfo,
  isQuadHierarchyMissionComplete,
  SPECIAL_QUADS,
  type SpecialQuadId,
} from './mat-t2-t3-math';

const TREE_NODES: readonly { id: SpecialQuadId; label: string; x: number; y: number }[] = [
  { id: 'yamuk', label: 'Yamuk', x: 150, y: 42 },
  { id: 'deltoid', label: 'Deltoid', x: 344, y: 42 },
  { id: 'paralelkenar', label: 'Paralelkenar', x: 150, y: 102 },
  { id: 'dikdortgen', label: 'Dikdörtgen', x: 90, y: 162 },
  { id: 'eskenar-dortgen', label: 'Eşkenar D.', x: 244, y: 162 },
  { id: 'kare', label: 'Kare', x: 168, y: 220 },
];

const TREE_EDGES: readonly [SpecialQuadId, SpecialQuadId][] = [
  ['yamuk', 'paralelkenar'],
  ['paralelkenar', 'dikdortgen'],
  ['paralelkenar', 'eskenar-dortgen'],
  ['deltoid', 'eskenar-dortgen'],
  ['dikdortgen', 'kare'],
  ['eskenar-dortgen', 'kare'],
];

export function MatT2K2OzelDortgenAgaciComponent() {
  const [selectedId, setSelectedId] = useState<SpecialQuadId>('paralelkenar');
  const [visited, setVisited] = useState<SpecialQuadId[]>(['paralelkenar']);

  const info = useMemo(() => getSpecialQuadInfo(selectedId), [selectedId]);

  const selectQuad = (id: SpecialQuadId) => {
    setSelectedId(id);
    setVisited((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const missionDone = isQuadHierarchyMissionComplete(visited.length, visited.includes('kare'));

  const handleReset = () => {
    setSelectedId('paralelkenar');
    setVisited(['paralelkenar']);
  };

  const nodeById = (id: SpecialQuadId) => TREE_NODES.find((n) => n.id === id)!;

  return (
    <div
      data-testid="sim-mat-ozel-dortgen-agaci"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Sahne */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <GitFork className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Özel Dörtgenler Hiyerarşi & Özellik Ağacı</span>
          </div>
          <span
            data-testid="quad-selected-badge"
            className="whitespace-nowrap font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300"
          >
            Seçili: {info.name}
          </span>
        </div>

        <svg
          viewBox="0 0 480 264"
          role="img"
          aria-label={`Özel dörtgenler hiyerarşi ağacı, seçili dörtgen ${info.name}`}
          className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Hiyerarşi Kenarları */}
          {TREE_EDGES.map(([parentId, childId]) => {
            const p = nodeById(parentId);
            const c = nodeById(childId);
            const active =
              (childId === selectedId && info.parents.includes(parentId)) ||
              (info.parents.includes(childId) && info.parents.includes(parentId));
            return (
              <line
                key={`${parentId}-${childId}`}
                x1={p.x}
                y1={p.y + 14}
                x2={c.x}
                y2={c.y - 14}
                className={
                  active
                    ? 'stroke-emerald-500 dark:stroke-emerald-400'
                    : 'stroke-slate-300 dark:stroke-slate-700'
                }
                strokeWidth={active ? 2.5 : 1.5}
              />
            );
          })}

          {/* Hiyerarşi Düğümleri */}
          {TREE_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            const isAncestor = info.parents.includes(node.id);
            return (
              <g key={node.id}>
                <rect
                  x={node.x - 48}
                  y={node.y - 14}
                  width="96"
                  height="28"
                  rx="7"
                  className={
                    isSelected
                      ? 'fill-indigo-600 stroke-indigo-700 dark:fill-indigo-500 dark:stroke-indigo-300'
                      : isAncestor
                        ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400'
                        : 'fill-slate-50 stroke-slate-300 dark:fill-slate-950 dark:stroke-slate-700'
                  }
                  strokeWidth={isSelected || isAncestor ? 2 : 1.5}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className={`text-[9.5px] font-bold ${
                    isSelected
                      ? 'fill-white'
                      : isAncestor
                        ? 'fill-emerald-800 dark:fill-emerald-200'
                        : 'fill-slate-700 dark:fill-slate-300'
                  }`}
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Sağ Alt: Seçili Dörtgenin Canlı Şekil Önizlemesi */}
          <rect x="336" y="102" width="126" height="134" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-800" />
          <text x="399" y="122" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px] font-semibold dark:fill-slate-400">
            ŞEKİL MODELİ
          </text>
          {selectedId === 'yamuk' && (
            <polygon points="372,146 426,146 444,206 354,206" className="fill-indigo-500/20 stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" />
          )}
          {selectedId === 'paralelkenar' && (
            <polygon points="374,148 442,148 424,206 356,206" className="fill-indigo-500/20 stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" />
          )}
          {selectedId === 'dikdortgen' && (
            <rect x="358" y="152" width="82" height="52" className="fill-indigo-500/20 stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" />
          )}
          {selectedId === 'eskenar-dortgen' && (
            <polygon points="399,138 438,176 399,214 360,176" className="fill-indigo-500/20 stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" />
          )}
          {selectedId === 'deltoid' && (
            <polygon points="399,136 432,168 399,218 366,168" className="fill-indigo-500/20 stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" />
          )}
          {selectedId === 'kare' && (
            <rect x="369" y="146" width="60" height="60" className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
          )}

          <text x="240" y="252" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">
            Yeşil kutular, seçili dörtgenin kalıtım (kapsama) aldığı üst aileleri gösterir.
          </text>
        </svg>

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">{info.name}: </span>
          {info.summary}
        </div>
      </div>

      {/* Sağ Kontroller */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Dörtgen Seçin ve Özelliklerini Karşılaştırın
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {SPECIAL_QUADS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  data-testid={`quad-pick-${q.id}`}
                  onClick={() => selectQuad(q.id)}
                  className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    selectedId === q.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {q.name}
                </button>
              ))}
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

          <dl className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[10.5px] text-slate-500 dark:text-slate-400">Tüm Kenarlar Eşit</dt>
              <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {info.allSidesEqual ? 'Evet' : 'Hayır'}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[10.5px] text-slate-500 dark:text-slate-400">Tüm Açılar 90°</dt>
              <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {info.allAngles90 ? 'Evet' : 'Hayır'}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[10.5px] text-slate-500 dark:text-slate-400">Köşegenler Dik</dt>
              <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {info.diagonalsPerpendicular ? 'Evet' : 'Hayır'}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
              <dt className="text-[10.5px] text-slate-500 dark:text-slate-400">Köşegenler Eşit</dt>
              <dd className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {info.diagonalsEqual ? 'Evet' : 'Hayır'}
              </dd>
            </div>
          </dl>
        </div>

        <div
          data-testid="quad-tree-mission-box"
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
              {missionDone ? 'Görev Tamamlandı' : `${Math.min(3, visited.length)}/3 Dörtgen`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="font-semibold">Kare</strong> dahil en az 3 özel dörtgeni seçerek tüm
            üst aile özelliklerinin karede nasıl birleştiğini keşfedin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatT2K2OzelDortgenAgaciComponent;
