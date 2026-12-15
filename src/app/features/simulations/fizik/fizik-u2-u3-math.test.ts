import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeIlluminationMetrics,
  computeInductionMetrics,
  computeLensImage,
  computeMirrorImage,
  computePrismSpectrum,
  computeRefractionMetrics,
  computeTransformerMetrics,
  isIlluminationMissionComplete,
  isInductionMissionComplete,
  isMirrorMissionComplete,
  isPrismLensMissionComplete,
  isRefractionMissionComplete,
  isTransformerMissionComplete,
} from './fizik-u2-u3-math.ts';

test('FIZ-U2-K3 motionless magnet yields 0 V EMF while faster motion and more turns boost EMF', () => {
  const rest = computeInductionMetrics(0, 30, 4);
  assert.equal(rest.emfVolts, 0);
  assert.equal(rest.bulbBrightnessPct, 0);

  const fast = computeInductionMetrics(8, 50, 6);
  assert.ok(fast.absEmfVolts > 10);
  assert.ok(fast.acPeakVolts > 15);
  assert.equal(isInductionMissionComplete(true, true, true), true);
});

test('FIZ-U2-K4 transformer outputs 0 V on DC and steps up voltage while lowering secondary current on AC', () => {
  const dc = computeTransformerMetrics(200, 600, 200, false);
  assert.equal(dc.outputVolts, 0);
  assert.equal(dc.modeLabel, 'DC — Çalışmaz');

  const stepUp = computeTransformerMetrics(200, 600, 200, true, 1200);
  assert.equal(stepUp.outputVolts, 600);
  assert.equal(stepUp.modeLabel, 'Yükseltici');
  assert.ok(stepUp.secondaryCurrentA < stepUp.primaryCurrentA);
  assert.equal(isTransformerMissionComplete(true, true), true);
});

test('FIZ-U3-K1 illumination obeys inverse-square law and cos(theta) while total flux is distance-independent', () => {
  const near = computeIlluminationMetrics(400, 2, 0);
  const far = computeIlluminationMetrics(400, 4, 0);
  const tilted = computeIlluminationMetrics(400, 2, 60);

  assert.equal(near.illuminanceLux, 100);
  assert.equal(far.illuminanceLux, 25); // 1/4 when distance doubles
  assert.equal(tilted.illuminanceLux, 50); // cos(60)=0.5
  assert.equal(near.luminousFluxLm, far.luminousFluxLm);
  assert.equal(isIlluminationMissionComplete(true, true), true);
});

test('FIZ-U3-K2 concave mirror forms enlarged virtual upright image inside focal point; convex mirror always forms reduced virtual image', () => {
  const concaveVirtual = computeMirrorImage('cukur', 30, 15);
  assert.equal(concaveVirtual.isVirtual, true);
  assert.equal(concaveVirtual.isUpright, true);
  assert.equal(concaveVirtual.magnification, 2);

  const convex = computeMirrorImage('tumsek', 30, 30);
  assert.equal(convex.isVirtual, true);
  assert.equal(convex.isUpright, true);
  assert.equal(convex.magnification, 0.5);
  assert.equal(isMirrorMissionComplete(true, true), true);
});

test('FIZ-U3-K3 Snell refraction triggers Total Internal Reflection above critical angle when n1 > n2', () => {
  // Glass (1.5) to Air (1.0): critical angle = asin(2/3) ≈ 41.8 deg
  const refracted = computeRefractionMetrics(1.5, 1.0, 30);
  assert.equal(refracted.isTotalInternalReflection, false);
  assert.ok(refracted.refractedAngleDeg !== null && refracted.refractedAngleDeg > 45);

  const tir = computeRefractionMetrics(1.5, 1.0, 50);
  assert.equal(tir.isTotalInternalReflection, true);
  assert.equal(tir.refractedAngleDeg, null);
  assert.equal(isRefractionMissionComplete(true, true), true);
});

test('FIZ-U3-K4 prism bends violet more than red and diverging lens always forms virtual diminished upright image', () => {
  const spectrum = computePrismSpectrum(1.52);
  const red = spectrum[0];
  const violet = spectrum[spectrum.length - 1];
  assert.ok(violet.deviationDeg > red.deviationDeg);

  const diverging = computeLensImage('kalin', 20, 20);
  assert.equal(diverging.isVirtual, true);
  assert.equal(diverging.isUpright, true);
  assert.equal(diverging.magnification, 0.5);
  assert.equal(isPrismLensMissionComplete(true, true, true), true);
});
