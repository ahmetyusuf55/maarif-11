export interface ScatterPoint {
  id: string;
  x: number;
  y: number;
  isOutlier?: boolean;
}

export interface QuadrantCounts {
  q1: number; // x >= meanX, y >= meanY
  q2: number; // x < meanX, y >= meanY
  q3: number; // x < meanX, y < meanY
  q4: number; // x >= meanX, y < meanY
}

export interface ScatterStats {
  n: number;
  meanX: number;
  meanY: number;
  r: number;
  rSquared: number;
  slope: number;
  intercept: number;
  quadrantCounts: QuadrantCounts;
  quadrantRatio: number;
  direction: 'pozitif' | 'negatif' | 'yok';
  strengthLabel: string;
}

export function clampValue(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function computeScatterStats(points: readonly ScatterPoint[]): ScatterStats {
  const n = points.length;
  if (n === 0) {
    return {
      n: 0,
      meanX: 5,
      meanY: 5,
      r: 0,
      rSquared: 0,
      slope: 0,
      intercept: 5,
      quadrantCounts: { q1: 0, q2: 0, q3: 0, q4: 0 },
      quadrantRatio: 0,
      direction: 'yok',
      strengthLabel: 'Veri bekleniyor',
    };
  }

  let sumX = 0;
  let sumY = 0;
  for (const p of points) {
    sumX += p.x;
    sumY += p.y;
  }
  const meanX = sumX / n;
  const meanY = sumY / n;

  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  let q1 = 0;
  let q2 = 0;
  let q3 = 0;
  let q4 = 0;

  for (const p of points) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;

    if (dx >= 0 && dy >= 0) {
      q1 += 1;
    } else if (dx < 0 && dy >= 0) {
      q2 += 1;
    } else if (dx < 0 && dy < 0) {
      q3 += 1;
    } else {
      q4 += 1;
    }
  }

  const denom = Math.sqrt(sxx * syy);
  const rawR = denom > 1e-9 ? sxy / denom : 0;
  const r = clampValue(rawR, -1, 1);
  const rSquared = r * r;
  const slope = sxx > 1e-9 ? sxy / sxx : 0;
  const intercept = meanY - slope * meanX;
  const quadrantRatio = n > 0 ? (q1 + q3 - q2 - q4) / n : 0;

  const absR = Math.abs(r);
  const direction: ScatterStats['direction'] =
    absR < 0.1 ? 'yok' : r > 0 ? 'pozitif' : 'negatif';

  let strengthLabel: string;
  if (absR >= 0.85) {
    strengthLabel = direction === 'pozitif' ? 'Çok Güçlü Pozitif' : 'Çok Güçlü Negatif';
  } else if (absR >= 0.65) {
    strengthLabel = direction === 'pozitif' ? 'Güçlü Pozitif' : 'Güçlü Negatif';
  } else if (absR >= 0.35) {
    strengthLabel = direction === 'pozitif' ? 'Orta Pozitif' : 'Orta Negatif';
  } else if (absR >= 0.15) {
    strengthLabel = direction === 'pozitif' ? 'Zayıf Pozitif' : 'Zayıf Negatif';
  } else {
    strengthLabel = 'Doğrusal İlişki Yok';
  }

  return {
    n,
    meanX,
    meanY,
    r,
    rSquared,
    slope,
    intercept,
    quadrantCounts: { q1, q2, q3, q4 },
    quadrantRatio,
    direction,
    strengthLabel,
  };
}

export function isScatterMissionComplete(
  stats: ScatterStats,
  showQuadrants: boolean,
): boolean {
  return showQuadrants && stats.n >= 7 && stats.r <= -0.8;
}

export interface ChartBarDatum {
  label: string;
  value: number;
  confounderValue: number;
}

export interface MisleadingChartMetrics {
  minValue: number;
  maxValue: number;
  realRatio: number;
  visualRatio: number;
  exaggerationFactor: number;
  marginOfErrorPct: number;
  distortionLevel: 'honest' | 'moderate' | 'severe';
  distortionLabel: string;
  reliabilityLabel: string;
}

export function computeMisleadingChartMetrics(
  values: readonly number[],
  yAxisStart: number,
  sampleSize: number,
  isBiasedSample: boolean,
): MisleadingChartMetrics {
  const safeValues = values.length > 0 ? values : [90, 96];
  const minValue = Math.min(...safeValues);
  const maxValue = Math.max(...safeValues);

  const clampedStart = clampValue(yAxisStart, 0, Math.max(0, minValue - 0.5));
  const realRatio = minValue > 0 ? maxValue / minValue : 1;
  const visualMinHeight = Math.max(0.5, minValue - clampedStart);
  const visualMaxHeight = Math.max(0.5, maxValue - clampedStart);
  const visualRatio = visualMaxHeight / visualMinHeight;
  const exaggerationFactor = realRatio > 0 ? visualRatio / realRatio : 1;

  const safeN = Math.max(10, sampleSize);
  const marginOfErrorPct = Math.round((98 / Math.sqrt(safeN)) * 10) / 10;

  let distortionLevel: MisleadingChartMetrics['distortionLevel'] = 'honest';
  let distortionLabel = 'Dürüst Ölçek (y₀ = 0)';
  if (clampedStart > 0 && exaggerationFactor >= 2.2) {
    distortionLevel = 'severe';
    distortionLabel = 'Ciddi Görsel Çarpıtma';
  } else if (clampedStart > 0 && exaggerationFactor >= 1.25) {
    distortionLevel = 'moderate';
    distortionLabel = 'Kısmi Ölçek Abartısı';
  } else if (clampedStart > 0) {
    distortionLevel = 'moderate';
    distortionLabel = 'Kesilmiş Eksen Uyarısı';
  }

  let reliabilityLabel: string;
  if (isBiasedSample) {
    reliabilityLabel = 'Yanlı Örneklem (Evreni Temsil Etmez)';
  } else if (safeN < 100) {
    reliabilityLabel = 'Yansız ama Küçük Örneklem';
  } else if (safeN < 400) {
    reliabilityLabel = 'Orta Güvenilirlikte Yansız Örneklem';
  } else {
    reliabilityLabel = 'Yüksek Güvenilirlikte Temsili Örneklem';
  }

  return {
    minValue,
    maxValue,
    realRatio,
    visualRatio,
    exaggerationFactor,
    marginOfErrorPct,
    distortionLevel,
    distortionLabel,
    reliabilityLabel,
  };
}

export function isChartDetectiveMissionComplete(
  sawHighExaggeration: boolean,
  yAxisStart: number,
  showConfounder: boolean,
  isBiasedSample: boolean,
): boolean {
  return sawHighExaggeration && yAxisStart === 0 && showConfounder && !isBiasedSample;
}
