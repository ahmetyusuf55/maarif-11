// Pure chemistry models & mission validators for Kimya Tema 1 (Paket 12 & 13)

// ── Paket 12: KIM-T1-K1 — Sanal Kalorimetre ──────────────────────────────────
export type CalorimeterReactionId = 'naoh-hcl' | 'nh4no3-su' | 'cacl2-su' | 'nahco3-asit';

export interface CalorimeterReactionPreset {
  id: CalorimeterReactionId;
  label: string;
  equation: string;
  molarDeltaHKj: number; // < 0 exothermic (heats water), > 0 endothermic (cools water)
  typeLabel: 'Ekzotermik' | 'Endotermik';
}

export const CALORIMETER_REACTIONS: readonly CalorimeterReactionPreset[] = [
  {
    id: 'naoh-hcl',
    label: 'NaOH + HCl (Nötrleşme)',
    equation: 'NaOH(suda) + HCl(suda) → NaCl(suda) + H₂O(s) + Isı',
    molarDeltaHKj: -57.3,
    typeLabel: 'Ekzotermik',
  },
  {
    id: 'nh4no3-su',
    label: 'NH₄NO₃ + Su (Soğuk Paket)',
    equation: 'NH₄NO₃(k) + Isı → NH₄⁺(suda) + NO₃⁻(suda)',
    molarDeltaHKj: 25.7,
    typeLabel: 'Endotermik',
  },
  {
    id: 'cacl2-su',
    label: 'CaCl₂ + Su (Sıcak Paket)',
    equation: 'CaCl₂(k) → Ca²⁺(suda) + 2Cl⁻(suda) + Isı',
    molarDeltaHKj: -81.3,
    typeLabel: 'Ekzotermik',
  },
  {
    id: 'nahco3-asit',
    label: 'NaHCO₃ + Sitrik Asit',
    equation: 'NaHCO₃ + H⁺ + Isı → Na⁺ + H₂O + CO₂(g)',
    molarDeltaHKj: 32.0,
    typeLabel: 'Endotermik',
  },
];

export interface CalorimeterMetrics {
  reaction: CalorimeterReactionPreset;
  initialTempC: number;
  finalTempC: number;
  deltaTC: number;
  qWaterJ: number; // q_su = m * c * ΔT
  qReactionKj: number; // q_tepkime = -q_su / 1000
  isExothermic: boolean;
}

const SPECIFIC_HEAT_WATER = 4.18; // J / (g·°C)

export function computeCalorimeterMetrics(
  reactionId: CalorimeterReactionId,
  moles: number,
  waterMassG: number,
  initialTempC = 25,
): CalorimeterMetrics {
  const reaction =
    CALORIMETER_REACTIONS.find((r) => r.id === reactionId) ?? CALORIMETER_REACTIONS[0];
  const safeMoles = Math.max(0.05, moles);
  const safeMass = Math.max(50, waterMassG);

  // q_reaction = n * ΔH (kJ); q_water = -q_reaction * 1000 (J)
  const qReactionKj = safeMoles * reaction.molarDeltaHKj;
  const qWaterJ = -qReactionKj * 1000;
  const deltaTC = qWaterJ / (safeMass * SPECIFIC_HEAT_WATER);
  const finalTempC = initialTempC + deltaTC;

  return {
    reaction,
    initialTempC,
    finalTempC: Number(finalTempC.toFixed(1)),
    deltaTC: Number(deltaTC.toFixed(1)),
    qWaterJ: Math.round(qWaterJ),
    qReactionKj: Number(qReactionKj.toFixed(2)),
    isExothermic: reaction.molarDeltaHKj < 0,
  };
}

export function isCalorimeterMissionComplete(
  observedExothermic: boolean,
  observedEndothermic: boolean,
): boolean {
  return observedExothermic && observedEndothermic;
}

// ── Paket 12: KIM-T1-K2 — Bağ Enerjisi & Entalpi ─────────────────────────────
export interface BondReactionPreset {
  id: 'h2-cl2' | 'ch4-o2' | 'n2-o2' | 'h2o-ayrisma';
  label: string;
  equation: string;
  brokenBondsDesc: string;
  formedBondsDesc: string;
  brokenEnergyKj: number;
  formedEnergyKj: number;
}

export const BOND_REACTIONS: readonly BondReactionPreset[] = [
  {
    id: 'h2-cl2',
    label: 'H₂ + Cl₂ → 2HCl',
    equation: 'H−H + Cl−Cl → 2 H−Cl',
    brokenBondsDesc: '1×(H−H: 436) + 1×(Cl−Cl: 242)',
    formedBondsDesc: '2×(H−Cl: 431)',
    brokenEnergyKj: 678,
    formedEnergyKj: 862,
  },
  {
    id: 'ch4-o2',
    label: 'CH₄ + 2O₂ → CO₂ + 2H₂O',
    equation: '4(C−H) + 2(O=O) → 2(C=O) + 4(O−H)',
    brokenBondsDesc: '4×414 + 2×498',
    formedBondsDesc: '2×799 + 4×464',
    brokenEnergyKj: 2652,
    formedEnergyKj: 3454,
  },
  {
    id: 'n2-o2',
    label: 'N₂ + O₂ → 2NO (Endotermik)',
    equation: 'N≡N + O=O → 2 N=O',
    brokenBondsDesc: '1×945 + 1×498',
    formedBondsDesc: '2×631',
    brokenEnergyKj: 1443,
    formedEnergyKj: 1262,
  },
  {
    id: 'h2o-ayrisma',
    label: '2H₂O → 2H₂ + O₂ (Elektroliz)',
    equation: '4(O−H) → 2(H−H) + 1(O=O)',
    brokenBondsDesc: '4×464',
    formedBondsDesc: '2×436 + 498',
    brokenEnergyKj: 1856,
    formedEnergyKj: 1370,
  },
];

export interface BondEnthalpyMetrics {
  brokenTotalKj: number;
  formedTotalKj: number;
  deltaHKj: number; // ΣE_kırılan - ΣE_oluşan
  isExothermic: boolean;
  classificationLabel: string;
}

export function computeBondEnthalpy(
  brokenKj: number,
  formedKj: number,
  multiplier = 1,
): BondEnthalpyMetrics {
  const safeMult = Math.max(0.5, multiplier);
  const brokenTotalKj = Math.round(brokenKj * safeMult);
  const formedTotalKj = Math.round(formedKj * safeMult);
  const deltaHKj = brokenTotalKj - formedTotalKj;

  return {
    brokenTotalKj,
    formedTotalKj,
    deltaHKj,
    isExothermic: deltaHKj < 0,
    classificationLabel:
      deltaHKj < 0
        ? 'Ekzotermik (Oluşan bağlar daha kararlı, ΔH < 0)'
        : deltaHKj > 0
          ? 'Endotermik (Kırılan bağlar daha güçlü, ΔH > 0)'
          : 'Isıca Nötr (ΔH = 0)',
  };
}

export function isBondEnthalpyMissionComplete(
  observedExothermic: boolean,
  observedEndothermic: boolean,
  observedHessScale: boolean,
): boolean {
  return observedExothermic && observedEndothermic && observedHessScale;
}

// ── Paket 13: KIM-T1-K3 — Alt Mikro Çarpışma Odası ───────────────────────────
export type CollisionGeometry = 'uygun' | 'yanlis';

export interface CollisionMetrics {
  kineticEnergyKj: number;
  activationEnergyKj: number;
  geometry: CollisionGeometry;
  hasEnoughEnergy: boolean;
  isProperGeometry: boolean;
  isEffectiveCollision: boolean;
  effectiveRatePct: number;
  outcomeLabel: string;
}

export function computeCollisionOutcome(
  kineticEnergyKj: number,
  activationEnergyKj: number,
  geometry: CollisionGeometry,
  concentrationFactor = 1,
): CollisionMetrics {
  const hasEnoughEnergy = kineticEnergyKj >= activationEnergyKj;
  const isProperGeometry = geometry === 'uygun';
  const isEffectiveCollision = hasEnoughEnergy && isProperGeometry;

  // Approximate effective collision percentage for chamber summary
  const energyRatio = kineticEnergyKj / Math.max(10, activationEnergyKj);
  const basePct = isProperGeometry
    ? hasEnoughEnergy
      ? Math.min(95, Math.round(35 + (energyRatio - 1) * 60) * Math.min(1.4, 0.7 + concentrationFactor * 0.3))
      : Math.round(Math.max(0, energyRatio * 12))
    : 0;

  let outcomeLabel = 'Etkin Çarpışma! Aktifleşmiş kompleks oluştu ve ürüne dönüştü.';
  if (!hasEnoughEnergy && !isProperGeometry) {
    outcomeLabel = 'Ürün Oluşmadı: Hem kinetik enerji Eₐ altında hem geometri uygun değil.';
  } else if (!hasEnoughEnergy) {
    outcomeLabel = 'Ürün Oluşmadı: Geometri uygun ancak kinetik enerji eşik enerjisinin (Eₐ) altında.';
  } else if (!isProperGeometry) {
    outcomeLabel = 'Ürün Oluşmadı: Enerji yeterli ancak tanecikler uygun doğrultuda çarpışmadı.';
  }

  return {
    kineticEnergyKj,
    activationEnergyKj,
    geometry,
    hasEnoughEnergy,
    isProperGeometry,
    isEffectiveCollision,
    effectiveRatePct: Math.min(100, Math.round(basePct)),
    outcomeLabel,
  };
}

export function isCollisionMissionComplete(
  observedIneffective: boolean,
  observedEffective: boolean,
): boolean {
  return observedIneffective && observedEffective;
}

// ── Paket 13: KIM-T1-K4 — Katalizör & Maxwell-Boltzmann Hız ──────────────────
export interface MaxwellBoltzmannPoint {
  energyKj: number;
  fraction: number;
}

export interface RateFactorMetrics {
  tempK: number;
  eaKj: number;
  catalystOn: boolean;
  effectiveEaKj: number;
  passingFractionPct: number;
  relativeRate: number;
  curvePoints: MaxwellBoltzmannPoint[];
}

export function computeMaxwellBoltzmannMetrics(
  tempC: number,
  baseEaKj: number,
  catalystOn: boolean,
): RateFactorMetrics {
  const tempK = tempC + 273;
  const effectiveEaKj = catalystOn ? Math.max(20, Math.round(baseEaKj * 0.68)) : baseEaKj;

  // Educational Maxwell-Boltzmann-like energy distribution f(E) = (E / T_scale^2) * exp(-E / T_scale)
  // Scaled so peak shifts right and flattens cleanly between 0°C and 120°C
  const tScale = 18 + (tempC / 120) * 28; // 18..46 kJ scale
  const curvePoints: MaxwellBoltzmannPoint[] = [];
  let totalArea = 0;
  let passingArea = 0;

  for (let e = 0; e <= 160; e += 4) {
    const val = (e / (tScale * tScale)) * Math.exp(-e / tScale);
    curvePoints.push({ energyKj: e, fraction: val });
    totalArea += val * 4;
    if (e >= effectiveEaKj) {
      passingArea += val * 4;
    }
  }

  const passingFractionPct =
    totalArea > 0 ? Number(Math.min(99, (passingArea / totalArea) * 100).toFixed(1)) : 0;

  // Relative rate compared to reference (25°C, baseEa=80, no catalyst)
  const refTScale = 18 + (25 / 120) * 28;
  const refPassing = Math.exp(-80 / refTScale) * (1 + 80 / refTScale);
  const currPassing = Math.exp(-effectiveEaKj / tScale) * (1 + effectiveEaKj / tScale);
  const relativeRate = Number(Math.max(0.1, currPassing / Math.max(1e-4, refPassing)).toFixed(2));

  return {
    tempK,
    eaKj: baseEaKj,
    catalystOn,
    effectiveEaKj,
    passingFractionPct,
    relativeRate,
    curvePoints,
  };
}

export function isRateFactorMissionComplete(
  observedTempIncrease: boolean,
  observedCatalyst: boolean,
): boolean {
  return observedTempIncrease && observedCatalyst;
}
