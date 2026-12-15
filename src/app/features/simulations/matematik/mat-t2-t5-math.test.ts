import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computePolygonMetrics,
  computeQuadDiagonalArea,
  computeUnitCircleWave,
  getSpecialQuadInfo,
  solveTrigEquationOn360,
} from './mat-t2-t3-math';
import {
  computeCompositionMetrics,
  computeExpLogMirror,
  computeExponentialMetrics,
  computeFuncArithmetic,
  solveLogInequality,
} from './mat-t4-t5-math';

test('MAT-T2-K1 quad diagonal area peaks at 90 degrees with (e * f) / 2', () => {
  const acute = computeQuadDiagonalArea(10, 8, 30);
  const ortho = computeQuadDiagonalArea(10, 8, 90);
  assert.equal(acute.area, 20);
  assert.equal(ortho.area, 40);
  assert.equal(ortho.isOrthogonal, true);
});

test('MAT-T2-K2 square inherits properties of rectangle, rhombus, parallelogram, and trapezoid', () => {
  const sq = getSpecialQuadInfo('kare');
  assert.equal(sq.allSidesEqual, true);
  assert.equal(sq.allAngles90, true);
  assert.equal(sq.diagonalsEqual, true);
  assert.equal(sq.diagonalsPerpendicular, true);
  assert.ok(sq.parents.includes('dikdortgen'));
  assert.ok(sq.parents.includes('eskenar-dortgen'));
});

test('MAT-T2-K3 polygon triangulation computes (n-2)*180 interior sum and constant 360 exterior sum', () => {
  const hex = computePolygonMetrics(6);
  assert.equal(hex.trianglesFromOneVertex, 4);
  assert.equal(hex.interiorSumDeg, 720);
  assert.equal(hex.oneInteriorDeg, 120);
  assert.equal(hex.oneExteriorDeg, 60);
  assert.equal(hex.exteriorSumDeg, 360);
  assert.equal(hex.totalDiagonals, 9);
});

test('MAT-T3-K1 unit circle wave evaluates quadrant signs and undefined tan at 90 deg', () => {
  const q1 = computeUnitCircleWave(30);
  assert.equal(q1.sinVal, 0.5);
  assert.ok(q1.quadrant.startsWith('I.'));

  const rightAngle = computeUnitCircleWave(90);
  assert.equal(rightAngle.tanVal, null);
});

test('MAT-T3-K2 trig equation solver finds exact roots in [0, 360) and empty set when |k| > 1', () => {
  const sinHalf = solveTrigEquationOn360('sin', 0.5);
  assert.equal(sinHalf.hasSolution, true);
  assert.deepEqual(sinHalf.rootsDeg, [30, 150]);

  const impossible = solveTrigEquationOn360('cos', 1.2);
  assert.equal(impossible.hasSolution, false);
  assert.equal(impossible.rootsDeg.length, 0);
});

test('MAT-T4-K1 exponential model distinguishes growth (a > 1) from decay (0 < a < 1)', () => {
  const growth = computeExponentialMetrics(2, 2);
  assert.equal(growth.isGrowth, true);
  assert.equal(growth.yAt2, 8);
  assert.equal(growth.characteristicTime, 1);

  const decay = computeExponentialMetrics(4, 0.5);
  assert.equal(decay.isGrowth, false);
  assert.equal(decay.yAt2, 1);
  assert.equal(decay.characteristicTime, 1);
});

test('MAT-T4-K2 exponential-logarithm mirror reflects (x, a^x) into (a^x, x) across y = x', () => {
  const pair = computeExpLogMirror(2, 3);
  assert.deepEqual(pair.expPoint, { x: 3, y: 8 });
  assert.deepEqual(pair.logPoint, { x: 8, y: 3 });
});

test('MAT-T4-K3 logarithmic inequality flips sign and intersects domain when 0 < a < 1', () => {
  const normal = solveLogInequality(2, 1, 2); // log_2(x - 1) > 2 => x > 5
  assert.equal(normal.flipsSign, false);
  assert.equal(normal.intervalText, '(5, +∞)');

  const flipped = solveLogInequality(0.5, 1, 1); // log_0.5(x - 1) > 1 => 1 < x < 1.5
  assert.equal(flipped.flipsSign, true);
  assert.equal(flipped.intervalText, '(1, 1.5)');
});

test('MAT-T5-K1 composition machine demonstrates f(g(x)) !== g(f(x)) in general', () => {
  const comp = computeCompositionMetrics(2, 2, 1, 3); // f(x)=2x+1, g(x)=x^2+3
  // g(2)=7 -> f(7)=15; f(2)=5 -> g(5)=28
  assert.equal(comp.fogX, 15);
  assert.equal(comp.gofX, 28);
  assert.equal(comp.isCommutativeHere, false);
});

test('MAT-T5-K2 function arithmetic restricts to common domain and excludes g(x)=0 on division', () => {
  const sum = computeFuncArithmetic('add', 2); // f(2)=6, g(2)=1
  assert.equal(sum.result, 7);

  const divZero = computeFuncArithmetic('div', 1); // g(1)=0
  assert.equal(divZero.isDivisionByZero, true);
  assert.equal(divZero.result, null);

  const outDomain = computeFuncArithmetic('add', 5);
  assert.equal(outDomain.inCommonDomain, false);
  assert.equal(outDomain.result, null);
});
