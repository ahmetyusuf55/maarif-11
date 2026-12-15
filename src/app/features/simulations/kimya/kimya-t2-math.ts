// Pure chemistry models & mission validators for Kimya Tema 2 (Paket 14 & 15)

// ── Paket 14: KIM-T2-K1 — Dinamik Denge & Qc / Kc ────────────────────────────
export type EquilibriumDirection = 'ileri' | 'geri' | 'denge';

export interface DynamicEquilibriumMetrics {
  qc: number;
  kc: number;
  ratio: number;
  direction: EquilibriumDirection;
  forwardRate: number;
  reverseRate: number;
  statusLabel: string;
}

// Reaction: A(g) + B(g) ⇌ 2C(g)  =>  Qc = [C]^2 / ([A]*[B])
export function computeDynamicEquilibrium(
  concA: number,
  concB: number,
  concC: number,
  kc: number,
): DynamicEquilibriumMetrics {
  const safeA = Math.max(0.05, concA);
  const safeB = Math.max(0.05, concB);
  const safeC = Math.max(0, concC);
  const safeKc = Math.max(0.1, kc);

  const qc = (safeC * safeC) / (safeA * safeB);
  const ratio = qc / safeKc;

  let direction: EquilibriumDirection = 'denge';
  let statusLabel = 'Dinamik Denge (Q_c = K_c): İleri ve geri tepkime hızları eşittir.';
  if (Math.abs(ratio - 1) <= 0.08) {
    direction = 'denge';
  } else if (qc < safeKc) {
    direction = 'ileri';
    statusLabel = 'Q_c < K_c → Dengeye ulaşmak için tepkime ÜRÜNLER (sağ) yönüne ilerler.';
  } else {
    direction = 'geri';
    statusLabel = 'Q_c > K_c → Dengeye ulaşmak için tepkime GİRENLER (sol) yönüne ilerler.';
  }

  // Illustrative kinetic rates proportional to k_f*[A][B] and k_r*[C]^2 where k_f/k_r = Kc
  const kReverse = 1.0;
  const kForward = safeKc * kReverse;
  const forwardRate = Number((kForward * safeA * safeB).toFixed(2));
  const reverseRate = Number((kReverse * safeC * safeC).toFixed(2));

  return {
    qc: Number(qc.toFixed(2)),
    kc: Number(safeKc.toFixed(2)),
    ratio: Number(ratio.toFixed(2)),
    direction,
    forwardRate,
    reverseRate,
    statusLabel,
  };
}

export function isDynamicEquilibriumMissionComplete(
  observedForward: boolean,
  observedReverse: boolean,
  observedBalanced: boolean,
): boolean {
  return observedForward && observedReverse && observedBalanced;
}

// ── Paket 14: KIM-T2-K2 — Le Chatelier Reaktörü (Haber Prosesi) ──────────────
// N2(g) + 3H2(g) ⇌ 2NH3(g) + 92 kJ  (Ekzotermik, 4 mol gaz -> 2 mol gaz)
export type LeChatelierStress =
  | 'denge'
  | 'n2-ekle'
  | 'hacim-azalt'
  | 'sicaklik-artir'
  | 'katalizor';

export interface LeChatelierMetrics {
  stress: LeChatelierStress;
  shiftDirection: 'sag' | 'sol' | 'yok';
  kcEffect: 'artar' | 'azalir' | 'degismez';
  nh3YieldPct: number;
  n2BarPct: number;
  h2BarPct: number;
  explanation: string;
}

export function computeLeChatelierState(
  stress: LeChatelierStress,
  tempC: number,
  pressureAtm: number,
): LeChatelierMetrics {
  // Base Haber yield responds realistically to pressure (higher P -> more NH3) and temperature (higher T -> lower Kc & NH3)
  let baseYield = 42 + (pressureAtm - 100) * 0.14 - (tempC - 400) * 0.16;

  let shiftDirection: 'sag' | 'sol' | 'yok' = 'yok';
  let kcEffect: 'artar' | 'azalir' | 'degismez' = 'degismez';
  let explanation =
    'Sistem başlangıç dengesinde: N₂ + 3H₂ ⇌ 2NH₃ + Isı (4 mol gaz → 2 mol gaz).';

  if (stress === 'n2-ekle') {
    shiftDirection = 'sag';
    kcEffect = 'degismez';
    baseYield += 12;
    explanation =
      'N₂ derişimi artırıldı → Sistem N₂ harcamak için SAĞA (NH₃ yönüne) kayar; sıcaklık sabit olduğundan K_c değişmez.';
  } else if (stress === 'hacim-azalt') {
    shiftDirection = 'sag';
    kcEffect = 'degismez';
    baseYield += 15;
    explanation =
      'Hacim küçülüp basınç arttı → Denge daha az gaz mol sayısının olduğu SAĞA (4 mol → 2 mol) kayar; K_c değişmez.';
  } else if (stress === 'sicaklik-artir') {
    shiftDirection = 'sol';
    kcEffect = 'azalir';
    baseYield -= 18;
    explanation =
      'Ekzotermik tepkimede sıcaklık artırıldı → Denge ısıyı harcamak için SOLA (girenlere) kayar ve K_c KÜÇÜLÜR!';
  } else if (stress === 'katalizor') {
    shiftDirection = 'yok';
    kcEffect = 'degismez';
    explanation =
      'Demir (Fe) katalizörü yalnızca dengeye ulaşma süresini kısaltır; denge yönünü, NH₃ verimini ve K_c değerini DEĞİŞTİRMEZ.';
  }

  const nh3YieldPct = Math.max(8, Math.min(88, Math.round(baseYield)));
  const remaining = 100 - nh3YieldPct;
  const n2BarPct = Math.round(remaining * 0.35);
  const h2BarPct = remaining - n2BarPct;

  return {
    stress,
    shiftDirection,
    kcEffect,
    nh3YieldPct,
    n2BarPct,
    h2BarPct,
    explanation,
  };
}

export function isLeChatelierMissionComplete(
  observedTempKcDrop: boolean,
  observedPressureShift: boolean,
  observedCatalystNoShift: boolean,
): boolean {
  return observedTempKcDrop && observedPressureShift && observedCatalystNoShift;
}

// ── Paket 15: KIM-T2-K3 — Kuvvetli / Zayıf Asit-Baz pH ──────────────────────
export type ElectrolyteId = 'hcl' | 'ch3cooh' | 'naoh' | 'nh3';

export interface ElectrolytePreset {
  id: ElectrolyteId;
  name: string;
  formula: string;
  kind: 'kuvvetli-asit' | 'zayif-asit' | 'kuvvetli-baz' | 'zayif-baz';
  kValue: number | null; // null for strong (100% ionization)
}

export const ELECTROLYTE_PRESETS: readonly ElectrolytePreset[] = [
  { id: 'hcl', name: 'Hidroklorik Asit', formula: 'HCl', kind: 'kuvvetli-asit', kValue: null },
  { id: 'ch3cooh', name: 'Asetik Asit', formula: 'CH₃COOH', kind: 'zayif-asit', kValue: 1.8e-5 },
  { id: 'naoh', name: 'Sodyum Hidroksit', formula: 'NaOH', kind: 'kuvvetli-baz', kValue: null },
  { id: 'nh3', name: 'Amonyak', formula: 'NH₃', kind: 'zayif-baz', kValue: 1.8e-5 },
];

export interface AcidBasePhMetrics {
  preset: ElectrolytePreset;
  molarity: number;
  pH: number;
  pOH: number;
  ionizationPct: number;
  conductivityLevel: 'Çok Yüksek' | 'Düşük';
}

export function computeAcidBasePh(
  electrolyteId: ElectrolyteId,
  molarity: number,
): AcidBasePhMetrics {
  const preset =
    ELECTROLYTE_PRESETS.find((e) => e.id === electrolyteId) ?? ELECTROLYTE_PRESETS[0];
  const c = Math.max(0.001, molarity);

  let hPlus = 1e-7;
  let ionizationPct = 100;

  if (preset.kind === 'kuvvetli-asit') {
    hPlus = c;
    ionizationPct = 100;
  } else if (preset.kind === 'zayif-asit') {
    const ka = preset.kValue ?? 1.8e-5;
    // Exact quadratic: x^2 + Ka*x - Ka*c = 0
    const x = (-ka + Math.sqrt(ka * ka + 4 * ka * c)) / 2;
    hPlus = x;
    ionizationPct = (x / c) * 100;
  } else if (preset.kind === 'kuvvetli-baz') {
    const ohMinus = c;
    hPlus = 1e-14 / ohMinus;
    ionizationPct = 100;
  } else {
    const kb = preset.kValue ?? 1.8e-5;
    const x = (-kb + Math.sqrt(kb * kb + 4 * kb * c)) / 2;
    hPlus = 1e-14 / x;
    ionizationPct = (x / c) * 100;
  }

  const rawPh = -Math.log10(Math.max(1e-14, hPlus));
  const pH = Number(Math.max(0, Math.min(14, rawPh)).toFixed(2));
  const pOH = Number((14 - pH).toFixed(2));
  const isStrong = preset.kind === 'kuvvetli-asit' || preset.kind === 'kuvvetli-baz';

  return {
    preset,
    molarity: c,
    pH,
    pOH,
    ionizationPct: Number(ionizationPct.toFixed(2)),
    conductivityLevel: isStrong ? 'Çok Yüksek' : 'Düşük',
  };
}

export function isAcidBaseMissionComplete(
  observedStrongAcid: boolean,
  observedWeakAcid: boolean,
  observedBase: boolean,
): boolean {
  return observedStrongAcid && observedWeakAcid && observedBase;
}

// ── Paket 15: KIM-T2-K4 — Sanal Büret Titrasyonu ─────────────────────────────
// 25 mL of acid (0.10 M HCl) titrated with base (0.10 M NaOH) -> V_eq = 25 mL
export interface TitrationMetrics {
  acidVolumeMl: number;
  acidMolarity: number;
  baseMolarity: number;
  addedBaseMl: number;
  equivalenceVolumeMl: number;
  pH: number;
  phenolphthaleinColor: 'Renksiz (Asidik)' | 'Soluk Pembe (Dönüm Noktası)' | 'Koyu Pembe (Bazik)';
  stageLabel: string;
}

export function computeTitrationPoint(
  addedBaseMl: number,
  acidVolumeMl = 25,
  acidMolarity = 0.1,
  baseMolarity = 0.1,
): TitrationMetrics {
  const safeBaseMl = Math.max(0, addedBaseMl);
  const equivalenceVolumeMl = Number(((acidVolumeMl * acidMolarity) / baseMolarity).toFixed(1));
  const totalVolL = (acidVolumeMl + safeBaseMl) / 1000;
  const molH = (acidVolumeMl / 1000) * acidMolarity;
  const molOH = (safeBaseMl / 1000) * baseMolarity;
  const diff = molH - molOH;

  let pH = 7.0;
  if (Math.abs(diff) < 1e-7) {
    pH = 7.0;
  } else if (diff > 0) {
    pH = -Math.log10(diff / totalVolL);
  } else {
    const ohConc = -diff / totalVolL;
    pH = 14 + Math.log10(ohConc);
  }

  const clampedPh = Number(Math.max(0.5, Math.min(13.5, pH)).toFixed(2));
  let phenolphthaleinColor: TitrationMetrics['phenolphthaleinColor'] = 'Renksiz (Asidik)';
  if (clampedPh >= 8.2 && clampedPh <= 10.0) {
    phenolphthaleinColor = 'Soluk Pembe (Dönüm Noktası)';
  } else if (clampedPh > 10.0) {
    phenolphthaleinColor = 'Koyu Pembe (Bazik)';
  }

  let stageLabel = 'Eşdeğerlik Öncesi: Ortamda H⁺ iyonları fazladır (pH < 7).';
  if (Math.abs(safeBaseMl - equivalenceVolumeMl) <= 0.5) {
    stageLabel = 'Eşdeğerlik Noktası (n_H⁺ = n_OH⁻): Tam nötrleşme sağlandı, pH = 7.0!';
  } else if (safeBaseMl > equivalenceVolumeMl) {
    stageLabel = 'Eşdeğerlik Sonrası: Ortamda OH⁻ iyonları fazladır (pH > 7).';
  }

  return {
    acidVolumeMl,
    acidMolarity,
    baseMolarity,
    addedBaseMl: safeBaseMl,
    equivalenceVolumeMl,
    pH: clampedPh,
    phenolphthaleinColor,
    stageLabel,
  };
}

export function isTitrationMissionComplete(
  observedAcidic: boolean,
  observedEquivalence: boolean,
  observedBasic: boolean,
): boolean {
  return observedAcidic && observedEquivalence && observedBasic;
}

// ── Paket 15: KIM-T2-K5 — Kçç & Ortak İyon Etkisi ───────────────────────────
// AgCl(k) ⇌ Ag+(suda) + Cl-(suda), Kçç = 1.6 × 10^-10 (at 25°C)
export interface SolubilityMetrics {
  kcc: number;
  commonIonMolarity: number; // [Cl-] from added NaCl
  pureWaterSolubilityM: number;
  effectiveSolubilityM: number;
  suppressionFactor: number;
  precipitatePct: number;
  qVersusKLabel: string;
}

export function computeKccCommonIon(
  commonIonMolarity: number,
  kcc = 1.6e-10,
): SolubilityMetrics {
  const safeCommon = Math.max(0, commonIonMolarity);
  const pureWaterSolubilityM = Math.sqrt(kcc); // ~1.265e-5 M

  // s * (s + C) = Kçç => s = (-C + sqrt(C^2 + 4*Kçç)) / 2
  const effectiveSolubilityM =
    safeCommon === 0
      ? pureWaterSolubilityM
      : (-safeCommon + Math.sqrt(safeCommon * safeCommon + 4 * kcc)) / 2;

  const suppressionFactor = pureWaterSolubilityM / Math.max(1e-18, effectiveSolubilityM);
  const dissolvedRatio = effectiveSolubilityM / pureWaterSolubilityM;
  const precipitatePct = Math.round(Math.max(0, Math.min(99, (1 - dissolvedRatio) * 100)));

  const qVersusKLabel =
    safeCommon === 0
      ? 'Saf Su Dengesi (Q_çç = Kçç): Maksimum çözünürlük s = √Kçç'
      : 'Ortak İyon (Cl⁻) Eklendi → Q_çç > Kçç → Denge SOLA kayar ve AgCl çöker!';

  return {
    kcc,
    commonIonMolarity: safeCommon,
    pureWaterSolubilityM,
    effectiveSolubilityM,
    suppressionFactor: Number(suppressionFactor.toFixed(1)),
    precipitatePct,
    qVersusKLabel,
  };
}

export function isKccMissionComplete(
  observedPureWater: boolean,
  observedCommonIonDrop: boolean,
): boolean {
  return observedPureWater && observedCommonIonDrop;
}
