/**
 * Pure physics models and mission validators for
 * 11th Grade Maarif Physics Unit 2-B & Unit 3 Optik (Paket 9, 10, 11).
 */

/* -------------------------------------------------------------------------- */
/*  1. FIZ-U2-K3: Faraday İndüksiyon Bobini ve AC Jeneratör                   */
/* -------------------------------------------------------------------------- */

export interface InductionMetrics {
  emfVolts: number;
  absEmfVolts: number;
  galvanometerAngleDeg: number;
  bulbBrightnessPct: number;
  lenzDirectionLabel: string;
  acPeakVolts: number;
  acWaveSamples: Array<{ tRatio: number; v: number }>;
}

export function computeInductionMetrics(
  magnetSpeedCmS: number,
  turnsN: number,
  turbineFreqHz: number,
): InductionMetrics {
  // Faraday law: emf = -N * dPhi/dt; model scaled for clear classroom values
  const emfVolts = -(turnsN * magnetSpeedCmS) * 0.04;
  const absEmfVolts = Math.abs(emfVolts);
  const galvanometerAngleDeg = Math.max(-55, Math.min(55, emfVolts * 3.2));
  const bulbBrightnessPct = Math.min(100, Math.round((absEmfVolts / 18) * 100));

  let lenzDirectionLabel = 'Akı değişimi yok → İndüksiyon EMK = 0 V';
  if (magnetSpeedCmS > 0.1) {
    lenzDirectionLabel = 'Mıknatıs yaklaşıyor → Akı artışına zıt yönde (Lenz) akım oluştu';
  } else if (magnetSpeedCmS < -0.1) {
    lenzDirectionLabel = 'Mıknatıs uzaklaşıyor → Akı azalışını destekleyen ters yönlü akım oluştu';
  }

  // AC generator peak EMF proportional to N * f
  const acPeakVolts = Number((turnsN * turbineFreqHz * 0.06).toFixed(1));
  const acWaveSamples: Array<{ tRatio: number; v: number }> = [];
  const steps = 40;
  for (let i = 0; i <= steps; i += 1) {
    const tRatio = i / steps;
    const cycles = Math.max(1, turbineFreqHz * 0.4);
    const v = acPeakVolts * Math.sin(2 * Math.PI * cycles * tRatio);
    acWaveSamples.push({ tRatio: Number(tRatio.toFixed(3)), v: Number(v.toFixed(2)) });
  }

  return {
    emfVolts: Number(emfVolts.toFixed(2)),
    absEmfVolts: Number(absEmfVolts.toFixed(2)),
    galvanometerAngleDeg: Number(galvanometerAngleDeg.toFixed(1)),
    bulbBrightnessPct,
    lenzDirectionLabel,
    acPeakVolts,
    acWaveSamples,
  };
}

export function isInductionMissionComplete(
  observedZeroAtRest: boolean,
  observedHighEmf: boolean,
  observedAcTab: boolean,
): boolean {
  return observedZeroAtRest && observedHighEmf && observedAcTab;
}

/* -------------------------------------------------------------------------- */
/*  2. FIZ-U2-K4: Transformatör ve Güç İletim Hattı                           */
/* -------------------------------------------------------------------------- */

export interface TransformerMetrics {
  outputVolts: number;
  turnsRatio: number;
  modeLabel: 'Yükseltici' | 'Alçaltıcı' | 'Birebir (İzolasyon)' | 'DC — Çalışmaz';
  primaryCurrentA: number;
  secondaryCurrentA: number;
  lineLossRelativePct: number;
}

export function computeTransformerMetrics(
  np: number,
  ns: number,
  vpVolts: number,
  isAc: boolean,
  powerWatts = 1200,
): TransformerMetrics {
  const turnsRatio = ns / Math.max(1, np);
  if (!isAc) {
    return {
      outputVolts: 0,
      turnsRatio: Number(turnsRatio.toFixed(2)),
      modeLabel: 'DC — Çalışmaz',
      primaryCurrentA: Number((powerWatts / Math.max(1, vpVolts)).toFixed(2)),
      secondaryCurrentA: 0,
      lineLossRelativePct: 0,
    };
  }

  const outputVolts = vpVolts * turnsRatio;
  const primaryCurrentA = powerWatts / Math.max(1, vpVolts);
  const secondaryCurrentA = powerWatts / Math.max(1, outputVolts);
  // Heat loss P_loss = I^2 * R; normalized relative to 1:1 (100%)
  const lineLossRelativePct = Math.min(
    400,
    Math.round((secondaryCurrentA / Math.max(0.01, primaryCurrentA)) ** 2 * 100),
  );

  let modeLabel: TransformerMetrics['modeLabel'] = 'Birebir (İzolasyon)';
  if (ns > np) modeLabel = 'Yükseltici';
  else if (ns < np) modeLabel = 'Alçaltıcı';

  return {
    outputVolts: Number(outputVolts.toFixed(1)),
    turnsRatio: Number(turnsRatio.toFixed(2)),
    modeLabel,
    primaryCurrentA: Number(primaryCurrentA.toFixed(2)),
    secondaryCurrentA: Number(secondaryCurrentA.toFixed(2)),
    lineLossRelativePct,
  };
}

export function isTransformerMissionComplete(
  observedDcZero: boolean,
  observedStepUpAc: boolean,
): boolean {
  return observedDcZero && observedStepUpAc;
}

/* -------------------------------------------------------------------------- */
/*  3. FIZ-U3-K1: Işık Şiddeti, Akı ve Aydınlanma (Lüksmetre)                 */
/* -------------------------------------------------------------------------- */

export interface IlluminationMetrics {
  luminousFluxLm: number;
  illuminanceLux: number;
  cosTheta: number;
}

export function computeIlluminationMetrics(
  intensityCd: number,
  distanceM: number,
  angleDeg: number,
): IlluminationMetrics {
  const rad = (angleDeg * Math.PI) / 180;
  const cosTheta = Math.max(0, Math.cos(rad));
  const d = Math.max(0.5, distanceM);
  const luminousFluxLm = Math.round(4 * Math.PI * intensityCd);
  const illuminanceLux = (intensityCd * cosTheta) / (d * d);

  return {
    luminousFluxLm,
    illuminanceLux: Number(illuminanceLux.toFixed(1)),
    cosTheta: Number(cosTheta.toFixed(2)),
  };
}

export function isIlluminationMissionComplete(
  observedFarDistance: boolean,
  observedTiltedAngle: boolean,
): boolean {
  return observedFarDistance && observedTiltedAngle;
}

/* -------------------------------------------------------------------------- */
/*  4. FIZ-U3-K2: Düzlem ve Küresel Aynalar                                   */
/* -------------------------------------------------------------------------- */

export type MirrorTypeId = 'duzlem' | 'cukur' | 'tumsek';

export interface MirrorImageMetrics {
  imageDistanceCm: number | null; // positive = real (front), negative = virtual (behind mirror)
  magnification: number | null;
  isVirtual: boolean;
  isUpright: boolean;
  atInfinity: boolean;
  summaryLabel: string;
}

export function computeMirrorImage(
  mirrorType: MirrorTypeId,
  focalCm: number,
  objectDistCm: number,
): MirrorImageMetrics {
  const dc = Math.max(5, objectDistCm);
  const fAbs = Math.max(10, focalCm);

  if (mirrorType === 'duzlem') {
    return {
      imageDistanceCm: Number((-dc).toFixed(1)),
      magnification: 1,
      isVirtual: true,
      isUpright: true,
      atInfinity: false,
      summaryLabel: 'Sanal, Düz ve Cisimle Eşit Boyda (Simetrik)',
    };
  }

  const f = mirrorType === 'cukur' ? fAbs : -fAbs;
  if (Math.abs(dc - f) < 0.8) {
    return {
      imageDistanceCm: null,
      magnification: null,
      isVirtual: false,
      isUpright: false,
      atInfinity: true,
      summaryLabel: 'Cisim Odakta (dc = f) → Görüntü Sonsuzda Oluşur',
    };
  }

  // 1/f = 1/dc + 1/dg => dg = (dc * f) / (dc - f)
  const dg = (dc * f) / (dc - f);
  const mag = -dg / dc;
  const isVirtual = dg < 0;
  const isUpright = mag > 0;
  const absM = Math.abs(mag);
  const sizeWord =
    absM > 1.08 ? 'Büyük' : absM < 0.92 ? 'Küçük' : 'Eşit Boyda';

  return {
    imageDistanceCm: Number(dg.toFixed(1)),
    magnification: Number(mag.toFixed(2)),
    isVirtual,
    isUpright,
    atInfinity: false,
    summaryLabel: `${isVirtual ? 'Sanal' : 'Gerçek'}, ${isUpright ? 'Düz' : 'Ters'} ve ${sizeWord} (|m| = ${absM.toFixed(2)})`,
  };
}

export function isMirrorMissionComplete(
  observedConcaveVirtual: boolean,
  observedConvexMirror: boolean,
): boolean {
  return observedConcaveVirtual && observedConvexMirror;
}

/* -------------------------------------------------------------------------- */
/*  5. FIZ-U3-K3: Snell Kırılma ve Fiber Optik Tam Yansıma                    */
/* -------------------------------------------------------------------------- */

export interface RefractionMetrics {
  criticalAngleDeg: number | null;
  refractedAngleDeg: number | null;
  isTotalInternalReflection: boolean;
  apparentDepthRatio: number; // h_gorunur / h_gercek = n_gozlemci / n_cisim = n2 / n1
  statusLabel: string;
}

export function computeRefractionMetrics(
  n1: number,
  n2: number,
  incidenceDeg: number,
): RefractionMetrics {
  const rad1 = (incidenceDeg * Math.PI) / 180;
  const sin2 = (n1 / n2) * Math.sin(rad1);
  const criticalAngleDeg =
    n1 > n2 ? Number(((Math.asin(n2 / n1) * 180) / Math.PI).toFixed(1)) : null;
  const apparentDepthRatio = Number((n2 / n1).toFixed(2));

  if (sin2 >= 1) {
    return {
      criticalAngleDeg,
      refractedAngleDeg: null,
      isTotalInternalReflection: true,
      apparentDepthRatio,
      statusLabel: `Tam Yansıma! (θ₁ = ${incidenceDeg}° > θ_sınır = ${criticalAngleDeg}°)`,
    };
  }

  const refractedAngleDeg = Number(((Math.asin(sin2) * 180) / Math.PI).toFixed(1));
  const bendDir =
    n2 > n1
      ? 'Normala yaklaşarak kırıldı (Az yoğundan çok yoğuna)'
      : n2 < n1
        ? 'Normalden uzaklaşarak kırıldı (Çok yoğundan az yoğuna)'
        : 'Ortam indisleri eşit — kırılmadan düz geçti';

  return {
    criticalAngleDeg,
    refractedAngleDeg,
    isTotalInternalReflection: false,
    apparentDepthRatio,
    statusLabel: `${bendDir} · θ₂ = ${refractedAngleDeg}°`,
  };
}

export function isRefractionMissionComplete(
  observedTir: boolean,
  observedFiberTab: boolean,
): boolean {
  return observedTir && observedFiberTab;
}

/* -------------------------------------------------------------------------- */
/*  6. FIZ-U3-K4: Prizma Spektrumu ve Mercek Optik Tezgahı                    */
/* -------------------------------------------------------------------------- */

export type LensTypeId = 'ince' | 'kalin';

export interface LensImageMetrics {
  imageDistanceCm: number | null; // positive = real (opposite side), negative = virtual (same side)
  magnification: number | null;
  isVirtual: boolean;
  isUpright: boolean;
  atInfinity: boolean;
  summaryLabel: string;
}

export function computeLensImage(
  lensType: LensTypeId,
  focalCm: number,
  objectDistCm: number,
): LensImageMetrics {
  const dc = Math.max(5, objectDistCm);
  const f = lensType === 'ince' ? Math.max(10, focalCm) : -Math.max(10, focalCm);

  if (Math.abs(dc - f) < 0.8) {
    return {
      imageDistanceCm: null,
      magnification: null,
      isVirtual: false,
      isUpright: false,
      atInfinity: true,
      summaryLabel: 'Cisim Odakta (dc = f) → Kırılan ışınlar paralel gider (Görüntü Sonsuzda)',
    };
  }

  const dg = (dc * f) / (dc - f);
  const mag = -dg / dc;
  const isVirtual = dg < 0;
  const isUpright = mag > 0;
  const absM = Math.abs(mag);
  const sizeWord =
    absM > 1.08 ? 'Büyük' : absM < 0.92 ? 'Küçük' : 'Eşit Boyda';

  return {
    imageDistanceCm: Number(dg.toFixed(1)),
    magnification: Number(mag.toFixed(2)),
    isVirtual,
    isUpright,
    atInfinity: false,
    summaryLabel: `${isVirtual ? 'Sanal (Aynı Tarafta)' : 'Gerçek (Karşı Tarafta)'}, ${isUpright ? 'Düz' : 'Ters'} ve ${sizeWord}`,
  };
}

export interface PrismRayDeviation {
  colorName: string;
  strokeClass: string;
  wavelengthNm: number;
  refractiveIndex: number;
  deviationDeg: number;
}

export function computePrismSpectrum(baseGlassIndex: number): PrismRayDeviation[] {
  const base = Math.max(1.35, Math.min(1.8, baseGlassIndex));
  const bands: Array<{ colorName: string; strokeClass: string; wavelengthNm: number; deltaN: number }> = [
    { colorName: 'Kırmızı', strokeClass: 'stroke-red-500', wavelengthNm: 680, deltaN: -0.018 },
    { colorName: 'Turuncu', strokeClass: 'stroke-orange-500', wavelengthNm: 610, deltaN: -0.01 },
    { colorName: 'Sarı', strokeClass: 'stroke-amber-400', wavelengthNm: 580, deltaN: -0.002 },
    { colorName: 'Yeşil', strokeClass: 'stroke-emerald-500', wavelengthNm: 530, deltaN: 0.008 },
    { colorName: 'Mavi', strokeClass: 'stroke-blue-500', wavelengthNm: 470, deltaN: 0.02 },
    { colorName: 'Mor', strokeClass: 'stroke-violet-600', wavelengthNm: 410, deltaN: 0.034 },
  ];

  return bands.map((b) => {
    const n = Number((base + b.deltaN).toFixed(3));
    // Thin/60-deg prism approximate deviation scaling
    const deviationDeg = Number(((n - 1) * 60 + b.deltaN * 140).toFixed(1));
    return {
      colorName: b.colorName,
      strokeClass: b.strokeClass,
      wavelengthNm: b.wavelengthNm,
      refractiveIndex: n,
      deviationDeg,
    };
  });
}

export function isPrismLensMissionComplete(
  observedPrism: boolean,
  observedConverging: boolean,
  observedDiverging: boolean,
): boolean {
  return observedPrism && observedConverging && observedDiverging;
}
