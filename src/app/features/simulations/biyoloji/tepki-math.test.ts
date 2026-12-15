import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAIN_REGIONS,
  computeActionPotentialMetrics,
  computeEyeAccommodation,
  computeNastiState,
  computeReflexStage,
  computeTropismState,
  evaluateMembranePotential,
  isNeuronMissionComplete,
  isReflexMissionComplete,
  isTropismMissionComplete,
} from './tepki-math';

test('computeTropismState models auxin shift and classic coleoptile blocks accurately', () => {
  const bentRight = computeTropismState('right', 'intact', 100);
  assert.ok(bentRight.bendDeg > 25);
  assert.ok(bentRight.leftAuxinPct > bentRight.rightAuxinPct);

  const capBlocked = computeTropismState('right', 'opaque-cap', 100);
  assert.equal(capBlocked.bendDeg, 0);
  assert.equal(capBlocked.leftAuxinPct, 50);

  const micaDark = computeTropismState('left', 'mica-dark', 100);
  assert.equal(micaDark.bendDeg, 0);
  assert.equal(micaDark.auxinBlocked, true);

  const micaLit = computeTropismState('left', 'mica-lit', 100);
  assert.ok(micaLit.bendDeg < -20);

  const cutTip = computeTropismState('left', 'cut-tip', 100);
  assert.equal(cutTip.growthRateMmDay, 0);
  assert.equal(cutTip.bendDeg, 0);
});

test('computeNastiState drops pulvinus turgor and folds leaflets on touch', () => {
  const open = computeNastiState(false);
  const closed = computeNastiState(true);
  assert.ok(open.pulvinusTurgorPct > 90);
  assert.equal(open.leafletFoldDeg, 0);
  assert.ok(closed.pulvinusTurgorPct < 35);
  assert.ok(closed.leafletFoldDeg >= 60);
  assert.equal(isTropismMissionComplete(true, true, true), true);
  assert.equal(isTropismMissionComplete(true, false, true), false);
});

test('action potential obeys All-or-None law and saltatory velocity with myelin', () => {
  const subThreshold = computeActionPotentialMetrics(2.0, 10, true);
  assert.equal(subThreshold.fired, false);
  assert.ok(subThreshold.membraneMv < -55);
  assert.equal(subThreshold.synapticReleasePct, 0);

  const peakLowSuper = evaluateMembranePotential(2.0, 18);
  const peakHighSuper = evaluateMembranePotential(2.0, 36);
  assert.equal(peakLowSuper, 40);
  assert.equal(peakHighSuper, 40);

  const myelinated = computeActionPotentialMetrics(3.4, 24, true);
  const unmyelinated = computeActionPotentialMetrics(3.4, 24, false);
  assert.equal(myelinated.fired, true);
  assert.equal(myelinated.conductionVelocityMs, 120);
  assert.equal(unmyelinated.conductionVelocityMs, 12);
  assert.ok(myelinated.synapticReleasePct > 50);
});

test('eye accommodation shifts focus for miyop/hipermetrop and restores retina focus with lens', () => {
  const miyopRaw = computeEyeAccommodation(4, 'miyop', false);
  assert.ok(miyopRaw.focusOffsetPx < 0);
  assert.equal(miyopRaw.isFocusedOnRetina, false);

  const miyopFixed = computeEyeAccommodation(4, 'miyop', true);
  assert.equal(miyopFixed.focusOffsetPx, 0);
  assert.equal(miyopFixed.isFocusedOnRetina, true);

  const hiperRaw = computeEyeAccommodation(0.4, 'hipermetrop', false);
  assert.ok(hiperRaw.focusOffsetPx > 0);
  assert.equal(isNeuronMissionComplete(true, true), true);
});

test('reflex arc withdraws muscle before brain perceives pain and validates mission', () => {
  const midWithdrawal = computeReflexStage(60, 'sicak-nesne');
  assert.equal(midWithdrawal.muscleContracted, true);
  assert.equal(midWithdrawal.brainPainPerceived, false);

  const fullDone = computeReflexStage(105, 'sicak-nesne');
  assert.equal(fullDone.muscleContracted, true);
  assert.equal(fullDone.brainPainPerceived, true);

  assert.ok(BRAIN_REGIONS.length >= 6);
  assert.equal(isReflexMissionComplete(true, 3), true);
  assert.equal(isReflexMissionComplete(true, 2), false);
});
