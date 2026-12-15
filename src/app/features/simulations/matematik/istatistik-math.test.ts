import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeMisleadingChartMetrics,
  computeScatterStats,
  isChartDetectiveMissionComplete,
  isScatterMissionComplete,
  type ScatterPoint,
} from './istatistik-math';

test('computeScatterStats returns r = -1 and exact means for perfectly linear negative data', () => {
  const pts: ScatterPoint[] = [
    { id: '1', x: 1, y: 9 },
    { id: '2', x: 2, y: 8 },
    { id: '3', x: 4, y: 6 },
    { id: '4', x: 5, y: 5 },
  ];
  const stats = computeScatterStats(pts);
  assert.equal(stats.n, 4);
  assert.equal(stats.meanX, 3);
  assert.equal(stats.meanY, 7);
  assert.ok(Math.abs(stats.r - -1) < 1e-6);
  assert.equal(stats.direction, 'negatif');
  assert.equal(stats.quadrantCounts.q2, 2);
  assert.equal(stats.quadrantCounts.q4, 2);
  assert.equal(stats.quadrantRatio, -1);
});

test('computeScatterStats reflects outlier impact on positive correlation', () => {
  const base: ScatterPoint[] = [
    { id: '1', x: 1, y: 1.5 },
    { id: '2', x: 2, y: 2.5 },
    { id: '3', x: 3, y: 3.5 },
    { id: '4', x: 4, y: 4.5 },
    { id: '5', x: 5, y: 5.5 },
  ];
  const clean = computeScatterStats(base);
  const withOutlier = computeScatterStats([
    ...base,
    { id: 'out', x: 9.5, y: 1, isOutlier: true },
  ]);
  assert.ok(clean.r > 0.99);
  assert.ok(withOutlier.r < 0.3, `Aykırı değer r değerini belirgin düşürmeli (r=${withOutlier.r})`);
});

test('isScatterMissionComplete checks >= 7 points, r <= -0.80, and visible quadrants', () => {
  const pts: ScatterPoint[] = [
    { id: '1', x: 1, y: 9 },
    { id: '2', x: 2, y: 8.2 },
    { id: '3', x: 3, y: 7.4 },
    { id: '4', x: 4.5, y: 6 },
    { id: '5', x: 6, y: 4.5 },
    { id: '6', x: 7.5, y: 3.1 },
    { id: '7', x: 8.8, y: 2 },
  ];
  const stats = computeScatterStats(pts);
  assert.equal(isScatterMissionComplete(stats, false), false);
  assert.equal(isScatterMissionComplete(stats, true), true);
});

test('computeMisleadingChartMetrics calculates truncated axis exaggeration accurately', () => {
  // Textbook example: A = 96, B = 98, y0 = 95 => real ratio 98/96 (~1.0208), visual ratio 3/1 = 3.0
  const truncated = computeMisleadingChartMetrics([96, 98], 95, 400, false);
  assert.ok(Math.abs(truncated.realRatio - 98 / 96) < 1e-4);
  assert.ok(Math.abs(truncated.visualRatio - 3) < 1e-4);
  assert.ok(truncated.exaggerationFactor > 2.9);
  assert.equal(truncated.distortionLevel, 'severe');

  const honest = computeMisleadingChartMetrics([96, 98], 0, 1000, false);
  assert.ok(Math.abs(honest.exaggerationFactor - 1) < 1e-4);
  assert.equal(honest.distortionLevel, 'honest');
  assert.ok(honest.marginOfErrorPct < truncated.marginOfErrorPct);
});

test('isChartDetectiveMissionComplete requires observing exaggeration then restoring honest chart with confounder', () => {
  assert.equal(isChartDetectiveMissionComplete(false, 0, true, false), false);
  assert.equal(isChartDetectiveMissionComplete(true, 80, true, false), false);
  assert.equal(isChartDetectiveMissionComplete(true, 0, false, false), false);
  assert.equal(isChartDetectiveMissionComplete(true, 0, true, true), false);
  assert.equal(isChartDetectiveMissionComplete(true, 0, true, false), true);
});
