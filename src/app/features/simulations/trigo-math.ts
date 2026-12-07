export interface UnitCircleMetrics {
  angleDeg: number;
  esasOlcuDeg: number;
  angleRad: number;
  esasOlcuRad: number;
  sin: number;
  cos: number;
  tan: number | null;
  cot: number | null;
  quadrantLabel: string;
}

export function computeEsasOlcu(angleDeg: number): number {
  const mod = ((angleDeg % 360) + 360) % 360;
  return mod === 360 ? 0 : mod;
}

export function degToRad(angleDeg: number): number {
  return (angleDeg * Math.PI) / 180;
}

export function getQuadrantLabel(esasOlcuDeg: number): string {
  const a = computeEsasOlcu(esasOlcuDeg);
  if (a === 0 || a === 90 || a === 180 || a === 270) {
    return 'Eksen Üzerinde';
  }
  if (a > 0 && a < 90) {
    return '1. Bölge (+, +)';
  }
  if (a > 90 && a < 180) {
    return '2. Bölge (-, +)';
  }
  if (a > 180 && a < 270) {
    return '3. Bölge (-, -)';
  }
  return '4. Bölge (+, -)';
}

function cleanTrigZero(val: number): number {
  return Math.abs(val) < 1e-10 ? 0 : val;
}

export function computeUnitCircleMetrics(angleDeg: number): UnitCircleMetrics {
  const esasOlcuDeg = computeEsasOlcu(angleDeg);
  const angleRad = degToRad(angleDeg);
  const esasOlcuRad = degToRad(esasOlcuDeg);
  const sin = cleanTrigZero(Math.sin(esasOlcuRad));
  const cos = cleanTrigZero(Math.cos(esasOlcuRad));
  const tan = Math.abs(cos) < 1e-9 ? null : cleanTrigZero(sin / cos);
  const cot = Math.abs(sin) < 1e-9 ? null : cleanTrigZero(cos / sin);

  return {
    angleDeg,
    esasOlcuDeg,
    angleRad,
    esasOlcuRad,
    sin,
    cos,
    tan,
    cot,
    quadrantLabel: getQuadrantLabel(esasOlcuDeg),
  };
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function formatDegreeAsPi(angleDeg: number): string {
  const rounded = Math.round(angleDeg);
  if (rounded === 0) {
    return '0';
  }
  const divisor = gcd(rounded, 180);
  const num = rounded / divisor;
  const den = 180 / divisor;
  const sign = num < 0 ? '-' : '';
  const absNum = Math.abs(num);
  const numPart = absNum === 1 ? 'π' : `${absNum}π`;
  return den === 1 ? `${sign}${numPart}` : `${sign}${numPart}/${den}`;
}
