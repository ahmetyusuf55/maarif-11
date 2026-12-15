export function clampVal(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

// ============================================================================
// BIYO T1-K4: Sarkomer Kasılma (Huxley Kayan İplikler) & Antagonist Kas
// ============================================================================

export interface SarcomereMetrics {
  effectiveContractionPct: number;
  sarcomereLengthUm: number;
  aBandUm: number;
  iBandUm: number;
  hBandUm: number;
  actinLengthUm: number;
  myosinLengthUm: number;
  elbowAngleDeg: number;
  bicepsState: string;
  tricepsState: string;
  biochemStatus: string;
}

export function computeSarcomereMetrics(
  contractionPct: number,
  calciumPct: number,
  atpPct: number,
): SarcomereMetrics {
  const c = clampVal(contractionPct, 0, 100);
  const ca = clampVal(calciumPct, 0, 100);
  const atp = clampVal(atpPct, 0, 100);

  let effectiveContractionPct = 0;
  let biochemStatus = 'Aktif çapraz köprü döngüsü (Ca²⁺ ve ATP yeterli)';

  if (ca < 20) {
    effectiveContractionPct = 0;
    biochemStatus = 'Ca²⁺ yetersiz: Aktin bağlanma bölgeleri kapalı (kasılma başlamaz).';
  } else if (atp < 15) {
    effectiveContractionPct = Math.round(c * 0.45);
    biochemStatus = 'ATP kritik düzeyde düşük: Miyozin başları aktinden ayrılamıyor.';
  } else {
    const caFactor = Math.min(1, ca / 60);
    const atpFactor = Math.min(1, atp / 60);
    effectiveContractionPct = Math.round(c * caFactor * atpFactor);
    if (effectiveContractionPct < 15) {
      biochemStatus = 'Gevşeme durumu: Z çizgileri uzak, H ve I bantları geniş.';
    } else if (effectiveContractionPct >= 75) {
      biochemStatus = 'Güçlü kasılma: Z çizgileri yaklaştı, H bandı neredeyse kayboldu, A bandı sabit.';
    }
  }

  const ratio = effectiveContractionPct / 100;

  // Huxley Sliding Filament invariants & variables (µm)
  const aBandUm = 1.6;
  const myosinLengthUm = 1.6;
  const actinLengthUm = 1.0;
  const sarcomereLengthUm = Number((2.6 - ratio * 0.8).toFixed(2));
  const iBandUm = Number((1.0 - ratio * 0.8).toFixed(2));
  const hBandUm = Number(Math.max(0.04, 0.6 - ratio * 0.56).toFixed(2));

  // Elbow flexion: 0% contraction = 152° (extended), 100% = 46° (flexed)
  const elbowAngleDeg = Math.round(152 - ratio * 106);
  const bicepsState =
    effectiveContractionPct >= 55
      ? 'Kasılı (Boyu kısa, eni kalın)'
      : effectiveContractionPct >= 25
        ? 'Kısmen Kasılı'
        : 'Gevşek (Boyu uzun)';
  const tricepsState =
    effectiveContractionPct >= 55
      ? 'Gevşek (Antagonist uyum)'
      : effectiveContractionPct >= 25
        ? 'Dengede'
        : 'Kasılı (Kolu açar)';

  return {
    effectiveContractionPct,
    sarcomereLengthUm,
    aBandUm,
    iBandUm,
    hBandUm,
    actinLengthUm,
    myosinLengthUm,
    elbowAngleDeg,
    bicepsState,
    tricepsState,
    biochemStatus,
  };
}

export function isSarcomereMissionComplete(
  observedFullContraction: boolean,
  inspectedArmView: boolean,
): boolean {
  return observedFullContraction && inspectedArmView;
}

// ============================================================================
// BIYO T1-K5: Antikor Hafıza Eğrisi, Aşı-Serum & Alerji (Histamin)
// ============================================================================

export type ImmunityMode = 'hafiza' | 'asi-serum';

export interface ImmunitySample {
  day: number;
  primaryOrVaccineAu: number;
  secondaryOrSerumAu: number;
  activeLabel: string;
  memoryCellsActive: boolean;
}

/**
 * Evaluates primary + secondary antibody response (0..56 days).
 * Primary exposure at day 0 (lag ~6 days, peak ~36 AU around day 14).
 * Secondary exposure at day 28 (lag ~1 day, peak ~100 AU around day 35 via memory B cells).
 */
export function evaluateMemoryAntibody(day: number, hasSecondExposure: boolean): number {
  const d = clampVal(day, 0, 56);
  // Primary response bell-skew curve
  let primary = 0;
  if (d >= 5) {
    const dt = d - 5;
    primary = 36 * Math.pow(dt / 9, 2) * Math.exp(2 - (2 * dt) / 9);
  }
  // Residual baseline memory antibodies
  const residual = d > 18 ? Math.max(0, 6 * Math.exp(-(d - 18) / 45)) : 0;

  let secondary = 0;
  if (hasSecondExposure && d >= 29) {
    const dt2 = d - 29;
    secondary = 96 * Math.pow(dt2 / 6, 1.8) * Math.exp(1.8 - (1.8 * dt2) / 6);
  }

  return Number(clampVal(Math.max(primary, residual) + secondary, 0, 100).toFixed(1));
}

/**
 * Evaluates Vaccine (Active Immunity) vs Serum (Passive Immunity) antibody titers over 56 days.
 */
export function evaluateVaccineVsSerum(day: number): {
  vaccineAu: number;
  serumAu: number;
} {
  const d = clampVal(day, 0, 56);

  // Vaccine: slower onset (lag ~6 days), rises to strong durable plateau + memory cells
  let vaccine = 0;
  if (d >= 6) {
    const dt = d - 6;
    const rise = 1 - Math.exp(-dt / 8);
    const slowDecay = Math.exp(-Math.max(0, dt - 18) / 140);
    vaccine = 76 * rise * slowDecay;
  }

  // Serum: immediate peak (~90 AU at day 0) of ready-made antibodies, decays rapidly without memory
  const serum = 90 * Math.exp(-d / 11);

  return {
    vaccineAu: Number(clampVal(vaccine, 0, 100).toFixed(1)),
    serumAu: Number(clampVal(serum, 0, 100).toFixed(1)),
  };
}

export function computeImmunityTelemetry(
  day: number,
  mode: ImmunityMode,
  hasSecondExposure: boolean,
): ImmunitySample {
  const d = clampVal(day, 0, 56);
  if (mode === 'hafiza') {
    const titer = evaluateMemoryAntibody(d, hasSecondExposure);
    const inSecondary = hasSecondExposure && d >= 29;
    let activeLabel = 'Kuluçka / Antijen Tanıma Evresi';
    if (inSecondary) {
      activeLabel = 'İkincil Tepki (Hafıza B Hücreleri — Çok Hızlı ve Güçlü)';
    } else if (d >= 10 && d < 24) {
      activeLabel = 'Birincil Tepki (İlk Antikor Üretimi)';
    } else if (d >= 24 && !hasSecondExposure) {
      activeLabel = 'Hafıza Hücreleri Hazır Beklemede';
    }
    return {
      day: Math.round(d),
      primaryOrVaccineAu: titer,
      secondaryOrSerumAu: inSecondary ? titer : 0,
      activeLabel,
      memoryCellsActive: d >= 14,
    };
  }

  const { vaccineAu, serumAu } = evaluateVaccineVsSerum(d);
  let activeLabel = 'Serum anında korur; aşı hafıza hücresi oluşturmaya başlar';
  if (d >= 24) {
    activeLabel = 'Aşı kalıcı aktif koruma sağlarken serum etkisi tükenir';
  } else if (d >= 10) {
    activeLabel = 'Aşı antikor üretimi yükseliyor, serum seviyesi azalıyor';
  }
  return {
    day: Math.round(d),
    primaryOrVaccineAu: vaccineAu,
    secondaryOrSerumAu: serumAu,
    activeLabel,
    memoryCellsActive: d >= 14,
  };
}

export interface AllergyState {
  histamineReleasePct: number;
  vesselDilationPct: number;
  severityLabel: string;
  mechanismSummary: string;
}

export function computeAllergyState(
  allergenLoadPct: number,
  sensitized: boolean,
  antihistamineOn: boolean,
): AllergyState {
  const load = clampVal(allergenLoadPct, 0, 100);
  if (!sensitized) {
    return {
      histamineReleasePct: 4,
      vesselDilationPct: 0,
      severityLabel: '1. Temas — Duyarlılaşma (Belirti Yok)',
      mechanismSummary:
        'İlk karşılaşmada B lenfositleri IgE antikoru üretir ve bunlar mast hücrelerinin yüzeyine tutunur; henüz histamin patlaması olmaz.',
    };
  }

  const rawHistamine = Math.round(load * 0.95);
  const effectiveHistamine = antihistamineOn
    ? Math.round(rawHistamine * 0.25)
    : rawHistamine;
  const vesselDilationPct = Math.round(effectiveHistamine * 0.85);

  if (effectiveHistamine < 20) {
    return {
      histamineReleasePct: effectiveHistamine,
      vesselDilationPct,
      severityLabel: antihistamineOn
        ? 'Antihistaminik ile Baskılandı'
        : 'Düşük Alerjen — Sakin Durum',
      mechanismSummary: antihistamineOn
        ? 'Antihistaminik ilaç, histamin reseptörlerini bloke ederek damar geçirgenliği artışını ve ödemi azaltır.'
        : 'Alerjen yoğunluğu eşik altında olduğundan mast hücresi degranülasyonu minimal düzeydedir.',
    };
  }

  if (effectiveHistamine < 60) {
    return {
      histamineReleasePct: effectiveHistamine,
      vesselDilationPct,
      severityLabel: 'Orta Düzey Alerjik Tepki (Hapşırma / Kızarıklık)',
      mechanismSummary:
        'Alerjen mast hücresindeki IgE antikorlarını çapraz bağlar; salınan histamin kılcal damarları genişleterek lokal kızarıklık ve kaşıntı oluşturur.',
    };
  }

  return {
    histamineReleasePct: effectiveHistamine,
    vesselDilationPct,
    severityLabel: 'Yüksek Histamin Salınımı (Şiddetli Ödem / Bronş Daralması)',
    mechanismSummary:
      'Yoğun mast hücresi degranülasyonu yüksek miktarda histamin salar; damar geçirgenliği artar, doku ödemi ve solunum yollarında daralma riski doğar.',
  };
}

export function isImmunityMissionComplete(
  observedSecondaryPeak: boolean,
  comparedVaccineSerum: boolean,
  triggeredAllergyHistamine: boolean,
): boolean {
  return observedSecondaryPeak && comparedVaccineSerum && triggeredAllergyHistamine;
}
