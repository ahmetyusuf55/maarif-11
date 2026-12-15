// Pure chemistry models & mission validators for Kimya Tema 3 (Paket 16)

// ── Paket 16: KIM-T3-K1 — Yeşil Hidrojen Biyoreaktörü / Elektroliz ───────────
export type HydrogenSourceId = 'gri-smr' | 'mavi-ccs' | 'yesil-elektroliz';

export interface HydrogenMetrics {
  sourceId: HydrogenSourceId;
  renewableSharePct: number;
  powerMw: number;
  h2KgPerHour: number;
  co2KgPerKgH2: number;
  totalCo2KgPerHour: number;
  waterLitresPerHour: number;
  classificationLabel: string;
}

export function computeGreenHydrogenMetrics(
  sourceId: HydrogenSourceId,
  powerMw: number,
  renewableSharePct: number,
): HydrogenMetrics {
  const safePower = Math.max(1, powerMw);
  const safeRenew = Math.max(0, Math.min(100, renewableSharePct));

  // PEM electrolyzer ~50 kWh per kg H2 => 1 MW produces ~20 kg H2/hour
  const h2KgPerHour = Number((safePower * 20).toFixed(1));
  const waterLitresPerHour = Math.round(h2KgPerHour * 9); // 9 L pure water / kg H2

  let co2KgPerKgH2 = 0;
  let classificationLabel = 'Yeşil Hidrojen (Sıfır Karbon)';

  if (sourceId === 'gri-smr') {
    co2KgPerKgH2 = 10.5;
    classificationLabel = 'Gri Hidrojen (Doğal Gaz Buhar Reformasyonu — Yüksek CO₂)';
  } else if (sourceId === 'mavi-ccs') {
    co2KgPerKgH2 = 2.4;
    classificationLabel = 'Mavi Hidrojen (Karbon Yakalamalı — Düşük CO₂)';
  } else {
    // Grid-assisted electrolysis emits proportional to non-renewable electricity fraction
    co2KgPerKgH2 = Number(((1 - safeRenew / 100) * 14.0).toFixed(2));
    classificationLabel =
      safeRenew >= 95
        ? 'Tam Yeşil Hidrojen (%100 Yenilenebilir Elektroliz — Sıfır CO₂)'
        : 'Kısmi Yenilenebilir Elektroliz (Şebeke Karbon Ayak İzli)';
  }

  return {
    sourceId,
    renewableSharePct: safeRenew,
    powerMw: safePower,
    h2KgPerHour,
    co2KgPerKgH2,
    totalCo2KgPerHour: Number((co2KgPerKgH2 * h2KgPerHour).toFixed(1)),
    waterLitresPerHour,
    classificationLabel,
  };
}

export function isGreenHydrogenMissionComplete(
  observedGray: boolean,
  observedZeroCarbonGreen: boolean,
): boolean {
  return observedGray && observedZeroCarbonGreen;
}

// ── Paket 16: KIM-T3-K2 — Nano Ölçek Yüzey Alanı / Hacim ─────────────────────
export interface NanoScaleMetrics {
  divisionsPerEdge: number; // n: splits a 1 cm cube into n^3 smaller cubes
  totalCubes: number;
  edgeLengthNm: number; // if initial edge = 1000 nm (1 µm)
  totalVolumeUm3: number;
  totalSurfaceAreaUm2: number;
  surfaceToVolumeRatio: number; // 6 * n (for 1 µm initial cube)
  catalyticRateMultiplier: number;
  isNanoRegime: boolean; // edgeLengthNm <= 100 nm
}

export function computeNanoScaleMetrics(divisionsPerEdge: number): NanoScaleMetrics {
  const n = Math.max(1, Math.min(20, Math.round(divisionsPerEdge)));
  const totalCubes = n * n * n;
  const edgeLengthNm = Number((1000 / n).toFixed(1));
  const totalVolumeUm3 = 1; // conserved!
  const totalSurfaceAreaUm2 = 6 * n; // each division multiplies total surface area by n
  const surfaceToVolumeRatio = 6 * n;
  const catalyticRateMultiplier = n;

  return {
    divisionsPerEdge: n,
    totalCubes,
    edgeLengthNm,
    totalVolumeUm3,
    totalSurfaceAreaUm2,
    surfaceToVolumeRatio,
    catalyticRateMultiplier,
    isNanoRegime: edgeLengthNm <= 100,
  };
}

export function isNanoScaleMissionComplete(
  observedMacro: boolean,
  observedNanoRegime: boolean,
): boolean {
  return observedMacro && observedNanoRegime;
}

// ── Paket 16: KIM-T3-K3 — Mikroplastik Biyobirikim ───────────────────────────
export interface TrophicLevelLoad {
  id: 'plankton' | 'kucuk-balik' | 'buyuk-balik' | 'insan';
  name: string;
  particlesPerOrganism: number;
  riskLabel: 'Düşük' | 'Orta' | 'Yüksek' | 'Kritik';
}

export interface MicroplasticMetrics {
  waterLoadPpm: number;
  bioFilterOn: boolean;
  plasticReductionPct: number;
  effectiveWaterLoad: number;
  trophicLevels: TrophicLevelLoad[];
  humanLoad: number;
}

export function computeMicroplasticBioaccumulation(
  waterLoadPpm: number,
  plasticReductionPct: number,
  bioFilterOn: boolean,
): MicroplasticMetrics {
  const reductionFactor = (1 - plasticReductionPct / 100) * (bioFilterOn ? 0.35 : 1);
  const effectiveWaterLoad = Number((waterLoadPpm * reductionFactor).toFixed(1));

  // Biomagnification factors along marine food chain
  const plankton = Math.round(effectiveWaterLoad * 1.5);
  const smallFish = Math.round(plankton * 4.5);
  const bigFish = Math.round(smallFish * 5.0);
  const human = Math.round(bigFish * 2.5);

  const classify = (val: number): TrophicLevelLoad['riskLabel'] => {
    if (val < 120) return 'Düşük';
    if (val < 600) return 'Orta';
    if (val < 2000) return 'Yüksek';
    return 'Kritik';
  };

  const trophicLevels: TrophicLevelLoad[] = [
    { id: 'plankton', name: 'Zooplankton', particlesPerOrganism: plankton, riskLabel: classify(plankton) },
    { id: 'kucuk-balik', name: 'Küçük Balık', particlesPerOrganism: smallFish, riskLabel: classify(smallFish) },
    { id: 'buyuk-balik', name: 'Yırtıcı Balık', particlesPerOrganism: bigFish, riskLabel: classify(bigFish) },
    { id: 'insan', name: 'İnsan (Üst Tüketici)', particlesPerOrganism: human, riskLabel: classify(human) },
  ];

  return {
    waterLoadPpm,
    bioFilterOn,
    plasticReductionPct,
    effectiveWaterLoad,
    trophicLevels,
    humanLoad: human,
  };
}

export function isMicroplasticMissionComplete(
  observedHighRisk: boolean,
  observedReducedRisk: boolean,
): boolean {
  return observedHighRisk && observedReducedRisk;
}
