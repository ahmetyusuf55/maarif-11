// Pure math models & mission validators for Matematik Tema 2 & 3 (Paket 2 & 3)

// ── Paket 2: MAT-T2-K1 — Dinamik Dörtgen Alanı (1/2 * e * f * sin α) ─────────
export interface QuadAreaMetrics {
  eLen: number;
  fLen: number;
  angleDeg: number;
  sinAlpha: number;
  area: number;
  maxPossibleArea: number;
  isOrthogonal: boolean;
}

export function computeQuadDiagonalArea(
  eLen: number,
  fLen: number,
  angleDeg: number,
): QuadAreaMetrics {
  const safeE = Math.max(2, eLen);
  const safeF = Math.max(2, fLen);
  const safeAngle = Math.max(15, Math.min(165, angleDeg));
  const sinAlpha = Math.sin((safeAngle * Math.PI) / 180);
  const maxPossibleArea = 0.5 * safeE * safeF;
  const area = maxPossibleArea * sinAlpha;

  return {
    eLen: safeE,
    fLen: safeF,
    angleDeg: safeAngle,
    sinAlpha: Number(sinAlpha.toFixed(3)),
    area: Number(area.toFixed(2)),
    maxPossibleArea: Number(maxPossibleArea.toFixed(2)),
    isOrthogonal: safeAngle === 90,
  };
}

export function isQuadAreaMissionComplete(
  observedAcute: boolean,
  observedMaxAt90: boolean,
): boolean {
  return observedAcute && observedMaxAt90;
}

// ── Paket 2: MAT-T2-K2 — Özel Dörtgen Hiyerarşisi ────────────────────────────
export type SpecialQuadId =
  | 'yamuk'
  | 'paralelkenar'
  | 'dikdortgen'
  | 'eskenar-dortgen'
  | 'kare'
  | 'deltoid';

export interface SpecialQuadInfo {
  id: SpecialQuadId;
  name: string;
  parents: SpecialQuadId[];
  oppositeParallelPairs: 0 | 1 | 2;
  allSidesEqual: boolean;
  allAngles90: boolean;
  diagonalsPerpendicular: boolean;
  diagonalsEqual: boolean;
  summary: string;
}

export const SPECIAL_QUADS: readonly SpecialQuadInfo[] = [
  {
    id: 'yamuk',
    name: 'Yamuk',
    parents: [],
    oppositeParallelPairs: 1,
    allSidesEqual: false,
    allAngles90: false,
    diagonalsPerpendicular: false,
    diagonalsEqual: false,
    summary: 'En az bir çift karşılıklı kenarı paralel olan dörtgendir.',
  },
  {
    id: 'paralelkenar',
    name: 'Paralelkenar',
    parents: ['yamuk'],
    oppositeParallelPairs: 2,
    allSidesEqual: false,
    allAngles90: false,
    diagonalsPerpendicular: false,
    diagonalsEqual: false,
    summary: 'Karşılıklı iki çift kenarı paralel ve eşit; köşegenleri birbirini ortalar.',
  },
  {
    id: 'dikdortgen',
    name: 'Dikdörtgen',
    parents: ['paralelkenar', 'yamuk'],
    oppositeParallelPairs: 2,
    allSidesEqual: false,
    allAngles90: true,
    diagonalsPerpendicular: false,
    diagonalsEqual: true,
    summary: 'Tüm iç açıları 90° olan özel paralelkenardır; köşegenleri eşittir.',
  },
  {
    id: 'eskenar-dortgen',
    name: 'Eşkenar Dörtgen',
    parents: ['paralelkenar', 'deltoid', 'yamuk'],
    oppositeParallelPairs: 2,
    allSidesEqual: true,
    allAngles90: false,
    diagonalsPerpendicular: true,
    diagonalsEqual: false,
    summary: 'Tüm kenarları eşit özel paralelkenardır; köşegenleri dik kesişir ve açıortaydır.',
  },
  {
    id: 'deltoid',
    name: 'Deltoid',
    parents: [],
    oppositeParallelPairs: 0,
    allSidesEqual: false,
    allAngles90: false,
    diagonalsPerpendicular: true,
    diagonalsEqual: false,
    summary: 'İkişer ardışık kenarı eşit iki ikizkenar üçgenin birleşimidir; köşegenleri diktir.',
  },
  {
    id: 'kare',
    name: 'Kare',
    parents: ['dikdortgen', 'eskenar-dortgen', 'paralelkenar', 'deltoid', 'yamuk'],
    oppositeParallelPairs: 2,
    allSidesEqual: true,
    allAngles90: true,
    diagonalsPerpendicular: true,
    diagonalsEqual: true,
    summary: 'Hem dikdörtgenin hem eşkenar dörtgenin tüm özelliklerini taşıyan en özel dörtgendir!',
  },
];

export function getSpecialQuadInfo(id: SpecialQuadId): SpecialQuadInfo {
  return SPECIAL_QUADS.find((q) => q.id === id) ?? SPECIAL_QUADS[0];
}

export function isQuadHierarchyMissionComplete(visitedCount: number, visitedSquare: boolean): boolean {
  return visitedCount >= 3 && visitedSquare;
}

// ── Paket 2: MAT-T2-K3 — Çokgen Üçgenleme ────────────────────────────────────
export interface PolygonMetrics {
  sidesN: number;
  trianglesFromOneVertex: number;
  interiorSumDeg: number;
  oneInteriorDeg: number;
  oneExteriorDeg: number;
  exteriorSumDeg: number;
  totalDiagonals: number;
  polygonName: string;
}

const POLYGON_NAMES: Record<number, string> = {
  3: 'Üçgen',
  4: 'Dörtgen',
  5: 'Beşgen',
  6: 'Altıgen',
  7: 'Yedigen',
  8: 'Sekizgen',
  9: 'Dokuzgen',
  10: 'Ongen',
  12: 'Onikigen',
};

export function computePolygonMetrics(sidesN: number): PolygonMetrics {
  const n = Math.max(3, Math.min(12, Math.round(sidesN)));
  const trianglesFromOneVertex = n - 2;
  const interiorSumDeg = trianglesFromOneVertex * 180;
  const oneInteriorDeg = Number((interiorSumDeg / n).toFixed(1));
  const oneExteriorDeg = Number((360 / n).toFixed(1));
  const totalDiagonals = (n * (n - 3)) / 2;

  return {
    sidesN: n,
    trianglesFromOneVertex,
    interiorSumDeg,
    oneInteriorDeg,
    oneExteriorDeg,
    exteriorSumDeg: 360,
    totalDiagonals,
    polygonName: POLYGON_NAMES[n] ?? `${n}-gen`,
  };
}

export function isPolygonMissionComplete(
  observedSmall: boolean,
  observedLarge: boolean,
): boolean {
  return observedSmall && observedLarge;
}

// ── Paket 3: MAT-T3-K1 — Birim Çember & Trigonometrik Dalga ──────────────────
export interface UnitCircleWaveMetrics {
  angleDeg: number;
  radianLabel: string;
  cosVal: number;
  sinVal: number;
  tanVal: number | null;
  quadrant: string;
}

export function computeUnitCircleWave(angleDeg: number): UnitCircleWaveMetrics {
  const norm = ((angleDeg % 360) + 360) % 360;
  const rad = (norm * Math.PI) / 180;
  const cosVal = Number(Math.cos(rad).toFixed(3));
  const sinVal = Number(Math.sin(rad).toFixed(3));
  const tanVal =
    Math.abs(cosVal) < 0.005 ? null : Number((Math.sin(rad) / Math.cos(rad)).toFixed(3));

  let quadrant = 'Eksen Üzerinde';
  if (norm > 0 && norm < 90) quadrant = 'I. Bölge (+, +)';
  else if (norm > 90 && norm < 180) quadrant = 'II. Bölge (−, +)';
  else if (norm > 180 && norm < 270) quadrant = 'III. Bölge (−, −)';
  else if (norm > 270 && norm < 360) quadrant = 'IV. Bölge (+, −)';

  return {
    angleDeg: norm,
    radianLabel: `${Number((norm / 180).toFixed(2))}π rad`,
    cosVal,
    sinVal,
    tanVal,
    quadrant,
  };
}

export function isUnitCircleMissionComplete(
  observedQ1: boolean,
  observedQ3: boolean,
): boolean {
  return observedQ1 && observedQ3;
}

// ── Paket 3: MAT-T3-K2 — Trigonometrik Denklem Kök Bulucu ────────────────────
export type TrigEqFunc = 'sin' | 'cos';

export interface TrigEquationSolution {
  func: TrigEqFunc;
  targetK: number;
  hasSolution: boolean;
  rootsDeg: number[];
  generalFormula: string;
}

export function solveTrigEquationOn360(
  func: TrigEqFunc,
  targetK: number,
): TrigEquationSolution {
  const k = Number(targetK.toFixed(2));
  if (Math.abs(k) > 1) {
    return {
      func,
      targetK: k,
      hasSolution: false,
      rootsDeg: [],
      generalFormula: '|k| > 1 olduğu için reel kök YOKTUR (Çözüm Kümesi = ∅).',
    };
  }

  let rawRoots: number[] = [];
  if (func === 'sin') {
    const principal = (Math.asin(k) * 180) / Math.PI; // -90..90
    const r1 = ((principal % 360) + 360) % 360;
    const r2 = (((180 - principal) % 360) + 360) % 360;
    rawRoots = [r1, r2];
  } else {
    const principal = (Math.acos(k) * 180) / Math.PI; // 0..180
    const r1 = principal;
    const r2 = (360 - principal) % 360;
    rawRoots = [r1, r2];
  }

  // Deduplicate roots within 0.5 deg (e.g., sin x = 1 -> 90°, cos x = 1 -> 0°)
  const uniqueRoots: number[] = [];
  for (const r of rawRoots) {
    const rounded = Number(r.toFixed(1));
    if (!uniqueRoots.some((u) => Math.abs(u - rounded) < 0.5)) {
      uniqueRoots.push(rounded);
    }
  }
  uniqueRoots.sort((a, b) => a - b);

  const generalFormula =
    func === 'sin'
      ? `x = ${uniqueRoots[0]}° + 360°k  veya  x = ${uniqueRoots[uniqueRoots.length - 1]}° + 360°k`
      : `x = ±${uniqueRoots[0]}° + 360°k`;

  return {
    func,
    targetK: k,
    hasSolution: true,
    rootsDeg: uniqueRoots,
    generalFormula,
  };
}

export function isTrigEqMissionComplete(
  observedTwoRoots: boolean,
  observedNoSolution: boolean,
): boolean {
  return observedTwoRoots && observedNoSolution;
}
