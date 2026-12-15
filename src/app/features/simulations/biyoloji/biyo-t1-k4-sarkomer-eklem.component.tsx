import {
  Activity,
  Bone,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  computeSarcomereMetrics,
  isSarcomereMissionComplete,
} from './tepki2-math';

type MuscleViewTab = 'sarkomer' | 'kol';

export function BiyoT1K4SarkomerEklemComponent() {
  const [activeTab, setActiveTab] = useState<MuscleViewTab>('sarkomer');
  const [contractionPct, setContractionPct] = useState<number>(25);
  const [calciumPct, setCalciumPct] = useState<number>(85);
  const [atpPct, setAtpPct] = useState<number>(85);

  const [observedFullContraction, setObservedFullContraction] =
    useState<boolean>(false);
  const [inspectedArmView, setInspectedArmView] = useState<boolean>(false);

  const metrics = useMemo(
    () => computeSarcomereMetrics(contractionPct, calciumPct, atpPct),
    [contractionPct, calciumPct, atpPct],
  );

  useEffect(() => {
    if (metrics.effectiveContractionPct >= 75) {
      setObservedFullContraction(true);
    }
  }, [metrics.effectiveContractionPct]);

  useEffect(() => {
    if (activeTab === 'kol') {
      setInspectedArmView(true);
    }
  }, [activeTab]);

  const missionDone = isSarcomereMissionComplete(
    observedFullContraction,
    inspectedArmView,
  );

  const handleReset = () => {
    setActiveTab('sarkomer');
    setContractionPct(25);
    setCalciumPct(85);
    setAtpPct(85);
    setObservedFullContraction(false);
    setInspectedArmView(false);
  };

  // Sarcomere SVG geometry (centered at x = 240)
  // Effective contraction slides Z lines inward; actin filaments have constant length (116 px),
  // myosin thick filaments have constant length (190 px, A band = 190 px ALWAYS constant!)
  const ratio = metrics.effectiveContractionPct / 100;
  const centerX = 240;
  const halfSarcomerePx = 180 - ratio * 52; // 180 -> 128 px
  const leftZ = centerX - halfSarcomerePx;
  const rightZ = centerX + halfSarcomerePx;
  const actinLen = 120; // constant!
  const leftActinTip = leftZ + actinLen;
  const rightActinTip = rightZ - actinLen;
  const myosinHalf = 95; // constant A band = 190 px!
  const myosinLeft = centerX - myosinHalf;
  const myosinRight = centerX + myosinHalf;
  const hLeft = Math.min(leftActinTip, centerX - 2);
  const hRight = Math.max(rightActinTip, centerX + 2);

  // Arm antagonist geometry
  const elbowX = 190;
  const elbowY = 204;
  const forearmLen = 148;
  // Angle in degrees relative to upper arm (which goes straight down from (190, 56) to (190, 204))
  // 152° extended -> pointing lower-right; 46° flexed -> pointing upper-right
  const forearmAngleRad = ((metrics.elbowAngleDeg - 90) * Math.PI) / 180;
  const wristX = elbowX + Math.cos(forearmAngleRad) * forearmLen;
  const wristY = elbowY + Math.sin(forearmAngleRad) * forearmLen;
  const bicepsBulge = 13 + ratio * 12; // swells as it shortens
  const tricepsBulge = 22 - ratio * 9; // flattens as it relaxes

  return (
    <div
      data-testid="sim-biyo-sarkomer-eklem"
      className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Sol Bölge: Sarkomer Kayan İplikler veya Antagonist Kol Sahnesi */}
      <div className="flex flex-col justify-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              data-testid="tab-sarkomer"
              onClick={() => setActiveTab('sarkomer')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'sarkomer'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sarkomer (Kayan İplikler)</span>
            </button>
            <button
              type="button"
              data-testid="tab-kol"
              onClick={() => setActiveTab('kol')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'kol'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Bone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kol Bükme (Antagonist)</span>
            </button>
          </div>
          <span className="whitespace-nowrap font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {activeTab === 'sarkomer'
              ? `Sarkomer: ${metrics.sarcomereLengthUm.toFixed(2)} µm`
              : `Dirsek: ${metrics.elbowAngleDeg}°`}
          </span>
        </div>

        {activeTab === 'sarkomer' ? (
          <svg
            viewBox="0 0 480 300"
            role="img"
            aria-label={`Sarkomer kasılma modeli, etkin kasılma yüzde ${metrics.effectiveContractionPct}`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* A Bandı (Sabit) Arka Plan Vurgusu */}
            <rect
              x={myosinLeft}
              y="62"
              width={myosinRight - myosinLeft}
              height="160"
              className="fill-indigo-500/[0.06] dark:fill-indigo-400/[0.08]"
            />

            {/* H Bandı (Daralan Orta Bölge) */}
            {hRight - hLeft > 4 && (
              <rect
                x={hLeft}
                y="62"
                width={hRight - hLeft}
                height="160"
                className="fill-amber-500/15 dark:fill-amber-400/15"
              />
            )}

            {/* Z Çizgileri (Sol & Sağ) */}
            <path
              d={`M ${leftZ} 68 L ${leftZ - 6} 88 L ${leftZ + 6} 108 L ${leftZ - 6} 128 L ${leftZ + 6} 148 L ${leftZ - 6} 168 L ${leftZ + 6} 188 L ${leftZ} 214`}
              fill="none"
              className="stroke-slate-700 dark:stroke-slate-300"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d={`M ${rightZ} 68 L ${rightZ + 6} 88 L ${rightZ - 6} 108 L ${rightZ + 6} 128 L ${rightZ - 6} 148 L ${rightZ + 6} 168 L ${rightZ - 6} 188 L ${rightZ} 214`}
              fill="none"
              className="stroke-slate-700 dark:stroke-slate-300"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <text
              x={leftZ}
              y="56"
              textAnchor="middle"
              className="fill-slate-700 text-[10px] font-bold dark:fill-slate-200"
            >
              Z Çizgisi
            </text>
            <text
              x={rightZ}
              y="56"
              textAnchor="middle"
              className="fill-slate-700 text-[10px] font-bold dark:fill-slate-200"
            >
              Z Çizgisi
            </text>

            {/* İnce Aktin İplikleri (Sabit boy — Z çizgilerine tutunur) */}
            {[86, 122, 158, 194].map((yPos) => (
              <g key={`actin-${yPos}`}>
                <line
                  x1={leftZ}
                  y1={yPos}
                  x2={leftActinTip}
                  y2={yPos}
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <line
                  x1={rightZ}
                  y1={yPos}
                  x2={rightActinTip}
                  y2={yPos}
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Kalın Miyozin İplikleri (Sabit boy — A bandı boyunca merkezde) */}
            {[104, 140, 176].map((yPos) => (
              <g key={`myosin-${yPos}`}>
                <line
                  x1={myosinLeft}
                  y1={yPos}
                  x2={myosinRight}
                  y2={yPos}
                  className="stroke-indigo-600 dark:stroke-indigo-400"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Çapraz köprü (miyozin başları) göstergeleri */}
                {calciumPct >= 20 &&
                  [-72, -48, 48, 72].map((dx) => (
                    <g key={dx}>
                      <line
                        x1={centerX + dx}
                        y1={yPos - 4}
                        x2={centerX + dx + (dx < 0 ? -4 : 4)}
                        y2={yPos - 11}
                        className="stroke-indigo-500 dark:stroke-indigo-300"
                        strokeWidth="2"
                      />
                      <line
                        x1={centerX + dx}
                        y1={yPos + 4}
                        x2={centerX + dx + (dx < 0 ? -4 : 4)}
                        y2={yPos + 11}
                        className="stroke-indigo-500 dark:stroke-indigo-300"
                        strokeWidth="2"
                      />
                    </g>
                  ))}
              </g>
            ))}

            {/* Ölçü Parantezleri: A Bandı (Sabit) & H Bandı (Değişken) */}
            <line
              x1={myosinLeft}
              y1="238"
              x2={myosinRight}
              y2="238"
              className="stroke-indigo-600 dark:stroke-indigo-400"
              strokeWidth="1.75"
            />
            <text
              x={centerX}
              y="253"
              textAnchor="middle"
              className="fill-indigo-700 font-mono text-[10px] font-semibold dark:fill-indigo-300"
            >
              A Bandı (Sabit: {metrics.aBandUm.toFixed(2)} µm)
            </text>

            {/* H Bandı Üst Etiket */}
            <text
              x={centerX}
              y="32"
              textAnchor="middle"
              className="fill-amber-700 font-mono text-[10px] font-semibold dark:fill-amber-300"
            >
              H Bandı: {metrics.hBandUm.toFixed(2)} µm · I Bandı: {metrics.iBandUm.toFixed(2)} µm
            </text>

            {/* Alt Lejant */}
            <text
              x="240"
              y="282"
              textAnchor="middle"
              className="fill-slate-500 text-[10px] dark:fill-slate-400"
            >
              Yeşil: Aktin (1.00 µm sabit) · Mor: Miyozin (1.60 µm sabit) · Kas hacmi değişmez
            </text>
          </svg>
        ) : (
          /* Kol Bükme & Antagonist Kas (Biseps / Triseps) Modeli */
          <svg
            viewBox="0 0 480 300"
            role="img"
            aria-label={`Antagonist kol kasları, dirsek açısı ${metrics.elbowAngleDeg} derece`}
            className="h-auto w-full select-none rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Omuz Eklemi */}
            <circle
              cx="190"
              cy="54"
              r="14"
              className="fill-slate-200 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400"
              strokeWidth="2"
            />

            {/* Pazu Kemiği (Humerus) */}
            <line
              x1="190"
              y1="54"
              x2={elbowX}
              y2={elbowY}
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="12"
              strokeLinecap="round"
            />

            {/* Ön Kol Kemiği (Radius / Ulna) */}
            <line
              x1={elbowX}
              y1={elbowY}
              x2={wristX}
              y2={wristY}
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Biseps (Ön Kol Bükücü — Sağ Taraf) */}
            <path
              d={`M 196 66 Q ${204 + bicepsBulge} 130 ${elbowX + (wristX - elbowX) * 0.24} ${elbowY + (wristY - elbowY) * 0.24}`}
              fill="none"
              className={
                metrics.effectiveContractionPct >= 55
                  ? 'stroke-emerald-600 dark:stroke-emerald-400'
                  : 'stroke-emerald-400/70 dark:stroke-emerald-600/70'
              }
              strokeWidth={10 + ratio * 12}
              strokeLinecap="round"
            />

            {/* Triseps (Arka Kol Açıcı — Sol Taraf) */}
            <path
              d={`M 182 66 Q ${172 - tricepsBulge} 134 180 212`}
              fill="none"
              className={
                metrics.effectiveContractionPct < 40
                  ? 'stroke-amber-600 dark:stroke-amber-400'
                  : 'stroke-amber-400/60 dark:stroke-amber-600/60'
              }
              strokeWidth={20 - ratio * 9}
              strokeLinecap="round"
            />

            {/* Dirsek Oynar Eklemi */}
            <circle
              cx={elbowX}
              cy={elbowY}
              r="11"
              className="fill-sky-100 stroke-sky-600 dark:fill-sky-950 dark:stroke-sky-400"
              strokeWidth="2"
            />

            {/* El / Yük */}
            <circle
              cx={wristX}
              cy={wristY}
              r="11"
              className="fill-slate-700 stroke-white dark:fill-slate-300 dark:stroke-slate-900"
              strokeWidth="2"
            />

            {/* Etiketler */}
            <text
              x="256"
              y="116"
              className="fill-emerald-700 text-[10.5px] font-semibold dark:fill-emerald-300"
            >
              Biseps: {metrics.bicepsState}
            </text>
            <text
              x="128"
              y="136"
              textAnchor="end"
              className="fill-amber-700 text-[10.5px] font-semibold dark:fill-amber-300"
            >
              Triseps: {metrics.tricepsState}
            </text>
            <text
              x="240"
              y="282"
              textAnchor="middle"
              className="fill-slate-500 text-[10px] dark:fill-slate-400"
            >
              İskelet kasları yalnızca çekme (kasılma) yapabilir; bu nedenle zıt (antagonist) çiftler halinde çalışır.
            </text>
          </svg>
        )}

        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Biyokimyasal Durum:{' '}
          </span>
          {metrics.biochemStatus}
        </div>
      </div>

      {/* Sağ Bölge: Kontroller, Telemetri ve Keşif Görevi */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          {/* Sürgü 1: Kasılma */}
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="sarcomere-contraction"
                className="font-semibold text-slate-900 dark:text-slate-100"
              >
                Sinirsel Kasılma Uyarısı
              </label>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                %{contractionPct} (Etkin: %{metrics.effectiveContractionPct})
              </span>
            </div>
            <input
              id="sarcomere-contraction"
              type="range"
              min={0}
              max={100}
              step={5}
              value={contractionPct}
              onChange={(e) => setContractionPct(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-600 dark:accent-emerald-400"
            />
          </div>

          {/* Sürgü 2: Ca2+ */}
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="sarcomere-calcium"
                className="font-semibold text-slate-900 dark:text-slate-100"
              >
                Sarkoplazmik Ca²⁺ İyon Seviyesi
              </label>
              <span className="font-mono font-semibold tabular-nums text-sky-700 dark:text-sky-300">
                %{calciumPct}
              </span>
            </div>
            <input
              id="sarcomere-calcium"
              type="range"
              min={0}
              max={100}
              step={5}
              value={calciumPct}
              onChange={(e) => setCalciumPct(Number(e.target.value))}
              className="mt-2 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          {/* Sürgü 3: ATP */}
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="sarcomere-atp"
                className="font-semibold text-slate-900 dark:text-slate-100"
              >
                ATP Enerji Düzeyi
              </label>
              <span className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                %{atpPct}
              </span>
            </div>
            <input
              id="sarcomere-atp"
              type="range"
              min={0}
              max={100}
              step={5}
              value={atpPct}
              onChange={(e) => setAtpPct(Number(e.target.value))}
              className="mt-2 w-full accent-amber-500 dark:accent-amber-400"
            />
          </div>

          {/* Hazır Senaryolar & Sıfırla */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setContractionPct(10);
                setCalciumPct(85);
                setAtpPct(85);
              }}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Gevşeme
            </button>
            <button
              type="button"
              data-testid="preset-full-contraction"
              onClick={() => {
                setContractionPct(95);
                setCalciumPct(90);
                setAtpPct(90);
              }}
              className="rounded-lg border border-emerald-600 bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-800 hover:bg-emerald-100 whitespace-nowrap shrink-0 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              Tam Kasılma
            </button>
            <button
              type="button"
              onClick={() => {
                setContractionPct(80);
                setCalciumPct(10);
                setAtpPct(85);
              }}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Ca²⁺ Eksikliği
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

          {/* Canlı Band Ölçümleri */}
          <dl className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                A Bandı (Sabit)
              </dt>
              <dd
                data-testid="sarkomer-aband"
                className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-300"
              >
                {metrics.aBandUm.toFixed(2)} µm
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                H Bandı (Daralır)
              </dt>
              <dd
                data-testid="sarkomer-hband"
                className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-amber-700 dark:text-amber-300"
              >
                {metrics.hBandUm.toFixed(2)} µm
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                I Bandı (Daralır)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {metrics.iBandUm.toFixed(2)} µm
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                Sarkomer Boyu (Z–Z)
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                {metrics.sarcomereLengthUm.toFixed(2)} µm
              </dd>
            </div>
          </dl>
        </div>

        {/* Otomatik Doğrulamalı Keşif Görevi */}
        <div
          data-testid="sarkomer-mission-box"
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
                : `${Number(observedFullContraction) + Number(inspectedArmView)}/2 Adım`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Yeterli Ca²⁺ ve ATP ile etkin kasılmayı <span className="font-mono">≥ %75</span>{' '}
            seviyesine çıkarıp A bandı sabitken H bandının daraldığını doğrulayın; ardından{' '}
            <strong className="font-semibold">Kol Bükme (Antagonist)</strong> sekmesini inceleyin.
          </p>
        </div>
      </div>
    </div>
  );
}

export default BiyoT1K4SarkomerEklemComponent;
