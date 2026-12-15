import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeBondEnthalpy,
  computeCalorimeterMetrics,
  computeCollisionOutcome,
  computeMaxwellBoltzmannMetrics,
} from './kimya-t1-math';
import {
  computeAcidBasePh,
  computeDynamicEquilibrium,
  computeKccCommonIon,
  computeLeChatelierState,
  computeTitrationPoint,
} from './kimya-t2-math';
import {
  computeGreenHydrogenMetrics,
  computeMicroplasticBioaccumulation,
  computeNanoScaleMetrics,
} from './kimya-t3-math';

test('KIM-T1-K1 calorimeter heats water in exothermic and cools water in endothermic reactions', () => {
  const exo = computeCalorimeterMetrics('naoh-hcl', 0.2, 100, 25);
  assert.equal(exo.isExothermic, true);
  assert.ok(exo.finalTempC > 25);
  assert.ok(exo.qWaterJ > 0);
  assert.ok(exo.qReactionKj < 0);

  const endo = computeCalorimeterMetrics('nh4no3-su', 0.2, 100, 25);
  assert.equal(endo.isExothermic, false);
  assert.ok(endo.finalTempC < 25);
  assert.ok(endo.qReactionKj > 0);
});

test('KIM-T1-K2 bond enthalpy computes ΔH = broken - formed and scales linearly with Hess multiplier', () => {
  const hcl1 = computeBondEnthalpy(678, 862, 1);
  assert.equal(hcl1.deltaHKj, -184);
  assert.equal(hcl1.isExothermic, true);

  const hcl2 = computeBondEnthalpy(678, 862, 2);
  assert.equal(hcl2.deltaHKj, -368);

  const no = computeBondEnthalpy(1443, 1262, 1);
  assert.equal(no.deltaHKj, 181);
  assert.equal(no.isExothermic, false);
});

test('KIM-T1-K3 collision theory requires BOTH sufficient energy and proper geometry', () => {
  const lowE = computeCollisionOutcome(40, 65, 'uygun');
  assert.equal(lowE.isEffectiveCollision, false);

  const badGeo = computeCollisionOutcome(85, 65, 'yanlis');
  assert.equal(badGeo.isEffectiveCollision, false);

  const effective = computeCollisionOutcome(85, 65, 'uygun');
  assert.equal(effective.isEffectiveCollision, true);
});

test('KIM-T1-K4 catalyst lowers activation energy and higher temperature boosts passing fraction', () => {
  const coldNoCat = computeMaxwellBoltzmannMetrics(20, 80, false);
  const hotNoCat = computeMaxwellBoltzmannMetrics(90, 80, false);
  const coldCat = computeMaxwellBoltzmannMetrics(20, 80, true);

  assert.ok(hotNoCat.passingFractionPct > coldNoCat.passingFractionPct);
  assert.ok(coldCat.effectiveEaKj < coldNoCat.effectiveEaKj);
  assert.ok(coldCat.passingFractionPct > coldNoCat.passingFractionPct);
});

test('KIM-T2-K1 dynamic equilibrium compares Qc vs Kc accurately', () => {
  const forward = computeDynamicEquilibrium(2, 2, 1, 4); // Qc = 0.25 < 4
  assert.equal(forward.direction, 'ileri');

  const reverse = computeDynamicEquilibrium(1, 1, 3, 4); // Qc = 9 > 4
  assert.equal(reverse.direction, 'geri');

  const balanced = computeDynamicEquilibrium(1, 1, 2, 4); // Qc = 4 == 4
  assert.equal(balanced.direction, 'denge');
  assert.equal(balanced.forwardRate, balanced.reverseRate);
});

test('KIM-T2-K2 Le Chatelier shifts exothermic Haber equilibrium left on heating and leaves catalyst unchanged', () => {
  const heat = computeLeChatelierState('sicaklik-artir', 450, 200);
  assert.equal(heat.shiftDirection, 'sol');
  assert.equal(heat.kcEffect, 'azalir');

  const compress = computeLeChatelierState('hacim-azalt', 450, 200);
  assert.equal(compress.shiftDirection, 'sag');
  assert.equal(compress.kcEffect, 'degismez');

  const cat = computeLeChatelierState('katalizor', 450, 200);
  assert.equal(cat.shiftDirection, 'yok');
  assert.equal(cat.kcEffect, 'degismez');
});

test('KIM-T2-K3 strong acid ionizes 100% with lower pH than equimolar weak acid', () => {
  const strong = computeAcidBasePh('hcl', 0.1);
  const weak = computeAcidBasePh('ch3cooh', 0.1);
  const base = computeAcidBasePh('naoh', 0.1);

  assert.equal(strong.pH, 1);
  assert.equal(strong.ionizationPct, 100);
  assert.ok(weak.pH > strong.pH);
  assert.ok(weak.ionizationPct < 5);
  assert.equal(base.pH, 13);
});

test('KIM-T2-K4 strong acid-strong base titration reaches pH 7.0 at equivalence volume', () => {
  const before = computeTitrationPoint(10, 25, 0.1, 0.1);
  const eq = computeTitrationPoint(25, 25, 0.1, 0.1);
  const after = computeTitrationPoint(35, 25, 0.1, 0.1);

  assert.ok(before.pH < 3);
  assert.equal(eq.pH, 7);
  assert.ok(after.pH > 11);
});

test('KIM-T2-K5 common ion dramatically suppresses AgCl molar solubility', () => {
  const pure = computeKccCommonIon(0);
  const withNaCl = computeKccCommonIon(0.01);

  assert.ok(withNaCl.effectiveSolubilityM < pure.pureWaterSolubilityM / 100);
  assert.ok(withNaCl.precipitatePct >= 99);
});

test('KIM-T3-K1 green hydrogen at 100% renewables yields zero CO2 compared to gray SMR', () => {
  const gray = computeGreenHydrogenMetrics('gri-smr', 10, 0);
  const green = computeGreenHydrogenMetrics('yesil-elektroliz', 10, 100);

  assert.ok(gray.co2KgPerKgH2 > 9);
  assert.equal(green.co2KgPerKgH2, 0);
  assert.equal(green.totalCo2KgPerHour, 0);
});

test('KIM-T3-K2 nano subdivision preserves volume while multiplying surface area linearly with divisions', () => {
  const macro = computeNanoScaleMetrics(1);
  const nano = computeNanoScaleMetrics(10);

  assert.equal(macro.totalVolumeUm3, nano.totalVolumeUm3);
  assert.equal(nano.totalCubes, 1000);
  assert.equal(nano.surfaceToVolumeRatio, macro.surfaceToVolumeRatio * 10);
  assert.equal(nano.isNanoRegime, true);
});

test('KIM-T3-K3 microplastic biomagnification amplifies up food chain and drops with filtration', () => {
  const raw = computeMicroplasticBioaccumulation(40, 0, false);
  const clean = computeMicroplasticBioaccumulation(40, 60, true);

  assert.ok(raw.trophicLevels[3].particlesPerOrganism > raw.trophicLevels[0].particlesPerOrganism * 50);
  assert.ok(clean.humanLoad < raw.humanLoad * 0.2);
});
