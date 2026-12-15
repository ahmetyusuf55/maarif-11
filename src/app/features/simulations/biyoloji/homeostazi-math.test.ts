import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBloodGlucoseState,
  computeNephronMetrics,
  computeOxytocinLoop,
  computeRespirationPh,
  computeStarlingMetrics,
  computeThermoregulation,
  computeThyroidAxis,
  evaluateOrchestraCase,
  isEndocrineMissionComplete,
  isFeedbackMissionComplete,
  isNephronMissionComplete,
  isOrchestraMissionComplete,
  isRespirationMissionComplete,
  isStarlingMissionComplete,
} from './homeostazi-math';

test('T2-K1 thermoregulation triggers vasodilation in heat and vasoconstriction in cold', () => {
  const hot = computeThermoregulation(40);
  const cold = computeThermoregulation(4);
  assert.equal(hot.vesselState, 'genislemis');
  assert.ok(hot.sweatRatePct >= 60);
  assert.equal(cold.vesselState, 'daralmis');
  assert.ok(cold.shiverRatePct >= 60);
  assert.ok(hot.coreTempC >= 36.2 && hot.coreTempC <= 37.3);

  const oxy = computeOxytocinLoop(3);
  assert.ok(oxy.oxytocinLevelPct >= 85);
  assert.equal(isFeedbackMissionComplete(true, true, true), true);
});

test('T2-K2 blood glucose and thyroid negative feedback behave physiologically', () => {
  const meal = computeBloodGlucoseState('ogun', 10);
  const fasting = computeBloodGlucoseState('aclik', 10);
  assert.ok(meal.insulinPct > meal.glucagonPct);
  assert.ok(fasting.glucagonPct > fasting.insulinPct);

  const highT4 = computeThyroidAxis(90);
  const lowT4 = computeThyroidAxis(20);
  assert.ok(highT4.tshPct < lowT4.tshPct);
  assert.equal(isEndocrineMissionComplete(true, true, true), true);
});

test('T2-K3 Starling capillary balance flags edema risk when osmotic pressure drops or BP surges', () => {
  const normal = computeStarlingMetrics(40, 28, false);
  assert.equal(normal.hasEdemaRisk, false);

  const lowProteinEdema = computeStarlingMetrics(40, 18, false);
  assert.equal(lowProteinEdema.hasEdemaRisk, true);

  const exercise = computeStarlingMetrics(40, 28, true);
  assert.ok(exercise.heartRateBpm > normal.heartRateBpm);
  assert.equal(isStarlingMissionComplete(true, true), true);
});

test('T2-K4 running lowers blood pH via CO2 and accelerates respiration & Bohr O2 unloading', () => {
  const sleep = computeRespirationPh('uyku', 0);
  const run = computeRespirationPh('kosu', 0);
  const highAlt = computeRespirationPh('yuruyus', 3200);

  assert.ok(run.bloodPh < sleep.bloodPh);
  assert.ok(run.breathsPerMin > sleep.breathsPerMin);
  assert.ok(run.bohrO2ReleasePct > sleep.bohrO2ReleasePct);
  assert.ok(highAlt.ambientO2Pct < 80);
  assert.equal(isRespirationMissionComplete(true, true), true);
});

test('T2-K5 nephron adjusts ADH and urine volume with water intake while reabsorbing 100% glucose', () => {
  const lowW = computeNephronMetrics('dusuk', 'normal', 'glikoz');
  const highW = computeNephronMetrics('yuksek', 'normal', 'su');

  assert.equal(lowW.glucoseReabsorptionPct, 100);
  assert.ok(lowW.adhLevelPct > highW.adhLevelPct);
  assert.ok(lowW.urineVolumeLDay < highW.urineVolumeLDay);
  assert.equal(isNephronMissionComplete(true, true, true), true);
});

test('T2-K6 orchestra stabilizes clinical cases only when matching intervention is chosen', () => {
  const rawDiabetes = evaluateOrchestraCase('diyabet', 'none');
  const wrongIntervention = evaluateOrchestraCase('diyabet', 'tuz-kisitlama');
  const fixedDiabetes = evaluateOrchestraCase('diyabet', 'insulin');

  assert.equal(rawDiabetes.isStabilized, false);
  assert.equal(wrongIntervention.isStabilized, false);
  assert.equal(fixedDiabetes.isStabilized, true);
  assert.ok(fixedDiabetes.systems.every((s) => s.state === 'dengeli'));
  assert.equal(isOrchestraMissionComplete(2), true);
  assert.equal(isOrchestraMissionComplete(1), false);
});
