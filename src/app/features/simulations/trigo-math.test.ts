import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeEsasOlcu,
  computeUnitCircleMetrics,
  formatDegreeAsPi,
  getQuadrantLabel,
} from './trigo-math';

test('computeEsasOlcu normalizes positive and negative angles into [0, 360)', () => {
  assert.equal(computeEsasOlcu(0), 0);
  assert.equal(computeEsasOlcu(360), 0);
  assert.equal(computeEsasOlcu(510), 150);
  assert.equal(computeEsasOlcu(-210), 150);
  assert.equal(computeEsasOlcu(-720), 0);
  assert.equal(computeEsasOlcu(-30), 330);
});

test('computeUnitCircleMetrics returns exact values and handles undefined tan/cot', () => {
  const at150 = computeUnitCircleMetrics(-210);
  assert.equal(at150.esasOlcuDeg, 150);
  assert.ok(Math.abs(at150.sin - 0.5) < 1e-6);
  assert.ok(Math.abs(at150.cos + Math.sqrt(3) / 2) < 1e-6);
  assert.equal(at150.quadrantLabel, '2. Bölge (-, +)');

  const at90 = computeUnitCircleMetrics(90);
  assert.equal(at90.sin, 1);
  assert.equal(at90.cos, 0);
  assert.equal(at90.tan, null);
  assert.equal(at90.cot, 0);
  assert.equal(at90.quadrantLabel, 'Eksen Üzerinde');
});

test('formatDegreeAsPi formats simplified pi fractions', () => {
  assert.equal(formatDegreeAsPi(0), '0');
  assert.equal(formatDegreeAsPi(180), 'π');
  assert.equal(formatDegreeAsPi(150), '5π/6');
  assert.equal(formatDegreeAsPi(-90), '-π/2');
  assert.equal(formatDegreeAsPi(45), 'π/4');
});

test('getQuadrantLabel identifies all four quadrants and axes', () => {
  assert.equal(getQuadrantLabel(45), '1. Bölge (+, +)');
  assert.equal(getQuadrantLabel(135), '2. Bölge (-, +)');
  assert.equal(getQuadrantLabel(225), '3. Bölge (-, -)');
  assert.equal(getQuadrantLabel(315), '4. Bölge (+, -)');
  assert.equal(getQuadrantLabel(180), 'Eksen Üzerinde');
});
