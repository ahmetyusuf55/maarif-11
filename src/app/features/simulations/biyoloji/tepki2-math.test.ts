import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAllergyState,
  computeImmunityTelemetry,
  computeSarcomereMetrics,
  evaluateMemoryAntibody,
  evaluateVaccineVsSerum,
  isImmunityMissionComplete,
  isSarcomereMissionComplete,
} from './tepki2-math';

test('sarcomere contraction keeps A band, actin, and myosin constant while narrowing H and I bands', () => {
  const relaxed = computeSarcomereMetrics(0, 80, 80);
  const contracted = computeSarcomereMetrics(95, 85, 85);

  assert.equal(relaxed.aBandUm, 1.6);
  assert.equal(contracted.aBandUm, 1.6);
  assert.equal(relaxed.actinLengthUm, contracted.actinLengthUm);
  assert.equal(relaxed.myosinLengthUm, contracted.myosinLengthUm);

  assert.ok(contracted.sarcomereLengthUm < relaxed.sarcomereLengthUm);
  assert.ok(contracted.hBandUm < 0.15);
  assert.ok(contracted.iBandUm < relaxed.iBandUm);
  assert.ok(contracted.elbowAngleDeg < relaxed.elbowAngleDeg);
});

test('sarcomere cannot contract without sufficient Ca2+ ions', () => {
  const noCalcium = computeSarcomereMetrics(90, 10, 90);
  assert.equal(noCalcium.effectiveContractionPct, 0);
  assert.equal(noCalcium.sarcomereLengthUm, 2.6);
  assert.equal(isSarcomereMissionComplete(true, true), true);
  assert.equal(isSarcomereMissionComplete(true, false), false);
});

test('secondary immune response peaks far higher and faster than primary response', () => {
  const primaryPeak = evaluateMemoryAntibody(14, false);
  const secondaryPeak = evaluateMemoryAntibody(35, true);
  assert.ok(primaryPeak >= 30 && primaryPeak <= 45);
  assert.ok(secondaryPeak >= 85);

  const telemetry = computeImmunityTelemetry(35, 'hafiza', true);
  assert.equal(telemetry.memoryCellsActive, true);
  assert.ok(telemetry.primaryOrVaccineAu >= 85);
});

test('vaccine provides durable active immunity while serum gives immediate short-term passive protection', () => {
  const day1 = evaluateVaccineVsSerum(1);
  const day35 = evaluateVaccineVsSerum(35);
  assert.ok(day1.serumAu > 75);
  assert.equal(day1.vaccineAu, 0);
  assert.ok(day35.vaccineAu > 60);
  assert.ok(day35.serumAu < 10);
});

test('allergy histamine surges only after sensitization and drops with antihistamine', () => {
  const firstContact = computeAllergyState(85, false, false);
  const secondContact = computeAllergyState(85, true, false);
  const treated = computeAllergyState(85, true, true);

  assert.ok(firstContact.histamineReleasePct < 10);
  assert.ok(secondContact.histamineReleasePct >= 75);
  assert.ok(treated.histamineReleasePct < 30);
  assert.equal(isImmunityMissionComplete(true, true, true), true);
  assert.equal(isImmunityMissionComplete(true, false, true), false);
});
