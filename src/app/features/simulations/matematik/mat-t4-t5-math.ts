// Pure math models & mission validators for Matematik Tema 4 & 5 (Paket 4 & 5)

// ── Paket 4: MAT-T4-K1 — Üstel Büyüme-Azalma Labı ───────────────────────────
export interface ExponentialMetrics {
  initialC: number;
  baseA: number;
  isGrowth: boolean;
  yAt0: number;
  yAt2: number;
  yAtMinus2: number;
  characteristicTime: number | null; // doubling time (growth) or half-life (decay)
  behaviorLabel: string;
}

export function computeExponentialMetrics(
  initialC: number,
  baseA: number,
): ExponentialMetrics {
  const c = Math.max(0.5, initialC);
  const a = Math.max(0.2, baseA);
  const isGrowth = a > 1;
  const characteristicTime =
    Math.abs(a - 1) < 0.02
      ? null
      : Number((Math.log(2) / Math.abs(Math.log(a))).toFixed(2));

  return {
    initialC: c,
    baseA: a,
    isGrowth,
    yAt0: Number(c.toFixed(2)),
    yAt2: Number((c * a * a).toFixed(2)),
    yAtMinus2: Number((c / (a * a)).toFixed(2)),
    characteristicTime,
    behaviorLabel:
      Math.abs(a - 1) < 0.02
        ? 'Sabit Fonksiyon (a = 1 üstel değildir)'
        : isGrowth
          ? `Üstel Büyüme (a > 1) · İkiye Katlanma: ${characteristicTime} br`
          : `Üstel Azalma (0 < a < 1) · Yarılanma Süresi: ${characteristicTime} br`,
  };
}

export function isExponentialMissionComplete(
  observedGrowth: boolean,
  observedDecay: boolean,
): boolean {
  return observedGrowth && observedDecay;
}

// ── Paket 4: MAT-T4-K2 — Üstel-Logaritma y = x Simetri Aynası ───────────────
export interface MirrorPairMetrics {
  baseA: number;
  probeX: number;
  expPoint: { x: number; y: number };
  logPoint: { x: number; y: number };
  isDecreasing: boolean;
}

export function computeExpLogMirror(baseA: number, probeX: number): MirrorPairMetrics {
  const safeA = Math.abs(baseA - 1) < 0.05 ? 2 : Math.max(0.25, baseA);
  const expY = Number(Math.pow(safeA, probeX).toFixed(2));
  return {
    baseA: safeA,
    probeX: Number(probeX.toFixed(1)),
    expPoint: { x: Number(probeX.toFixed(1)), y: expY },
    logPoint: { x: expY, y: Number(probeX.toFixed(1)) },
    isDecreasing: safeA < 1,
  };
}

export function isMirrorMissionComplete(
  observedIncreasing: boolean,
  observedDecreasing: boolean,
): boolean {
  return observedIncreasing && observedDecreasing;
}

// ── Paket 4: MAT-T4-K3 — Logaritmik Eşitsizlik Çözücüsü ──────────────────────
// Solves: log_a(x - shiftH) > rhsC  with domain x > shiftH
export interface LogInequalitySolution {
  baseA: number;
  shiftH: number;
  rhsC: number;
  domainMin: number;
  boundaryX: number;
  flipsSign: boolean;
  intervalText: string;
  explanation: string;
}

export function solveLogInequality(
  baseA: number,
  shiftH: number,
  rhsC: number,
): LogInequalitySolution {
  const safeA = Math.abs(baseA - 1) < 0.05 ? 2 : Math.max(0.25, baseA);
  const boundaryX = Number((shiftH + Math.pow(safeA, rhsC)).toFixed(2));
  const flipsSign = safeA < 1;

  const intervalText = flipsSign
    ? `(${shiftH}, ${boundaryX})`
    : `(${boundaryX}, +∞)`;

  const explanation = flipsSign
    ? `Taban 0 < ${safeA} < 1 olduğu için eşitsizlik YÖN DEĞİŞTİRİR (x − ${shiftH} < ${safeA}^${rhsC}) ve tanım kümesi x > ${shiftH} ile kesiştirilir.`
    : `Taban a = ${safeA} > 1 olduğu için eşitsizlik yönünü korur (x − ${shiftH} > ${safeA}^${rhsC}) ve x > ${boundaryX} elde edilir.`;

  return {
    baseA: safeA,
    shiftH,
    rhsC,
    domainMin: shiftH,
    boundaryX,
    flipsSign,
    intervalText,
    explanation,
  };
}

export function isLogIneqMissionComplete(
  observedNormalBase: boolean,
  observedFlipBase: boolean,
): boolean {
  return observedNormalBase && observedFlipBase;
}

// ── Paket 5: MAT-T5-K1 — Bileşke Makinesi (f∘g vs g∘f) ───────────────────────
// f(x) = fSlope * x + fOffset,  g(x) = x^2 + gOffset
export interface CompositionMetrics {
  inputX: number;
  gx: number;
  fogX: number; // f(g(x))
  fx: number;
  gofX: number; // g(f(x))
  isCommutativeHere: boolean;
}

export function computeCompositionMetrics(
  inputX: number,
  fSlope: number,
  fOffset: number,
  gOffset: number,
): CompositionMetrics {
  const fx = fSlope * inputX + fOffset;
  const gx = inputX * inputX + gOffset;
  const fogX = fSlope * gx + fOffset;
  const gofX = fx * fx + gOffset;

  return {
    inputX,
    gx: Number(gx.toFixed(2)),
    fogX: Number(fogX.toFixed(2)),
    fx: Number(fx.toFixed(2)),
    gofX: Number(gofX.toFixed(2)),
    isCommutativeHere: Math.abs(fogX - gofX) < 1e-6,
  };
}

export function isCompositionMissionComplete(
  observedNonCommutative: boolean,
  changedInputOrParam: boolean,
): boolean {
  return observedNonCommutative && changedInputOrParam;
}

// ── Paket 5: MAT-T5-K2 — Fonksiyonlarda Dört İşlem ───────────────────────────
// f(x) = 2x + 2 (defined on [-4, 4]), g(x) = x - 1 (defined on [-2, 6])
// Common domain: [-2, 4]; for f/g, g(x) = 0 at x = 1 is excluded!
export type FuncOperation = 'add' | 'sub' | 'mul' | 'div';

export interface FuncArithmeticMetrics {
  op: FuncOperation;
  x: number;
  fx: number;
  gx: number;
  result: number | null;
  inCommonDomain: boolean;
  isDivisionByZero: boolean;
  domainLabel: string;
  formulaLabel: string;
}

export function computeFuncArithmetic(
  op: FuncOperation,
  x: number,
): FuncArithmeticMetrics {
  const fx = Number((2 * x + 2).toFixed(2));
  const gx = Number((x - 1).toFixed(2));
  const inCommonDomain = x >= -2 && x <= 4;
  const isDivisionByZero = op === 'div' && Math.abs(gx) < 1e-6;

  let result: number | null = null;
  if (inCommonDomain && !isDivisionByZero) {
    if (op === 'add') result = Number((fx + gx).toFixed(2));
    else if (op === 'sub') result = Number((fx - gx).toFixed(2));
    else if (op === 'mul') result = Number((fx * gx).toFixed(2));
    else result = Number((fx / gx).toFixed(2));
  }

  const domainLabel = op === 'div' ? '[-2, 4] \\ {1}' : '[-2, 4]';
  const formulaLabel =
    op === 'add'
      ? '(f + g)(x) = 3x + 1'
      : op === 'sub'
        ? '(f − g)(x) = x + 3'
        : op === 'mul'
          ? '(f · g)(x) = (2x + 2)(x − 1)'
          : '(f / g)(x) = (2x + 2) / (x − 1)';

  return {
    op,
    x,
    fx,
    gx,
    result,
    inCommonDomain,
    isDivisionByZero,
    domainLabel,
    formulaLabel,
  };
}

export function isFuncArithMissionComplete(
  observedStandardOp: boolean,
  observedZeroExclusion: boolean,
): boolean {
  return observedStandardOp && observedZeroExclusion;
}
