import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeCircularMotion,
  computeElectricFieldAt,
  computeFreeFallState,
  computeFrictionMetrics,
  computeMagneticMotorMetrics,
  computeNewtonIncline,
  computeProjectileMotion,
  computeTerminalVelocity,
  getPresetCharges,
  isCircularMissionComplete,
  isElectricFieldMissionComplete,
  isFreeFallMissionComplete,
  isFrictionMissionComplete,
  isMagneticMotorMissionComplete,
  isNewtonMissionComplete,
  isProjectileMissionComplete,
  isTerminalMissionComplete,
} from './fizik-u1-u2-math.ts';

test('FIZ-U1-K1 free fall drops ball and feather identically in vacuum, feather lags in air', () => {
  const vacuum = computeFreeFallState(80, 'dunya', true, 2);
  assert.equal(vacuum.ballFlightTimeS, vacuum.featherFlightTimeS);
  assert.equal(vacuum.ballHeightAtT, vacuum.featherHeightAtT);

  const air = computeFreeFallState(80, 'dunya', false, 2);
  assert.ok(air.featherFlightTimeS > air.ballFlightTimeS * 2);
  assert.ok(air.featherHeightAtT > air.ballHeightAtT);

  const moon = computeFreeFallState(80, 'ay', true, 2);
  assert.ok(moon.ballFlightTimeS > vacuum.ballFlightTimeS * 2);
  assert.equal(isFreeFallMissionComplete(true, true, true), true);
  assert.equal(isFreeFallMissionComplete(true, false, true), false);
});

test('FIZ-U1-K2 projectile motion maximizes horizontal range at 45 deg on flat ground and keeps Vx constant', () => {
  const p45 = computeProjectileMotion(20, 45, 0, 0.5, 10);
  const p30 = computeProjectileMotion(20, 30, 0, 0.5, 10);
  assert.ok(p45.rangeM > p30.rangeM);
  assert.ok(Math.abs(p45.currentVy) < 0.2); // At peak t = 0.5 * flightTime
  assert.equal(isProjectileMissionComplete(true, true), true);
});

test('FIZ-U1-K3 Newton incline computes Gx, N, net force, and upward acceleration accurately', () => {
  // 10 kg on 30 deg incline => G = 100 N, Gx = 50 N, N = 86.6 N
  const balanced = computeNewtonIncline(10, 30, 50, 10);
  assert.equal(balanced.gxN, 50);
  assert.equal(balanced.accelerationMs2, 0);
  assert.equal(balanced.motionDirection, 'denge');

  const accelUp = computeNewtonIncline(10, 30, 80, 10);
  assert.equal(accelUp.netForceN, 30);
  assert.equal(accelUp.accelerationMs2, 3);
  assert.equal(accelUp.motionDirection, 'yukari');
  assert.equal(isNewtonMissionComplete(true, true), true);
});

test('FIZ-U1-K4 friction stays static below threshold and drops to kinetic above threshold', () => {
  // Ahşap: muStatic=0.5, muKinetic=0.35; m=10kg => N=100N, fs_max=50N, fk=35N
  const st = computeFrictionMetrics('ahsap', 10, 30, 10);
  assert.equal(st.regime, 'statik');
  assert.equal(st.activeFrictionN, 30);
  assert.equal(st.accelerationMs2, 0);

  const kin = computeFrictionMetrics('ahsap', 10, 65, 10);
  assert.equal(kin.regime, 'kinetik');
  assert.equal(kin.activeFrictionN, 35);
  assert.equal(kin.accelerationMs2, 3);
  assert.equal(isFrictionMissionComplete(true, true, true), true);
});

test('FIZ-U1-K5 opening parachute drastically reduces terminal velocity', () => {
  const closed = computeTerminalVelocity(80, false, 1.225, 18, 10);
  const open = computeTerminalVelocity(80, true, 1.225, 18, 10);
  assert.ok(closed.terminalSpeedMs > 45);
  assert.ok(open.terminalSpeedMs < 10);
  assert.equal(open.reachedTerminal, true);
  assert.equal(isTerminalMissionComplete(true, true), true);
});

test('FIZ-U1-K6 circular motion scales centripetal acceleration with omega^2 * r and checks safe turn', () => {
  const slow = computeCircularMotion(2, 2, 4, 0.6, 10);
  const fast = computeCircularMotion(2, 4, 4, 0.6, 10);
  assert.equal(slow.centripetalAccelMs2, 8);
  assert.equal(fast.centripetalAccelMs2, 32);
  assert.equal(fast.centripetalForceN, 128);
  assert.equal(isCircularMissionComplete(true, true), true);
});

test('FIZ-U2-K1 Faraday cage zeros interior electric field while dipole has non-zero midpoint field', () => {
  const dipole = getPresetCharges('dipol', 6);
  const midOpen = computeElectricFieldAt(0, 0, dipole, false);
  assert.ok(midOpen.magnitudeKNPerC > 100);
  assert.equal(midOpen.insideFaradayCage, false);

  const midCaged = computeElectricFieldAt(0, 0, dipole, true);
  assert.equal(midCaged.magnitudeKNPerC, 0);
  assert.equal(midCaged.insideFaradayCage, true);
  assert.equal(isElectricFieldMissionComplete(true, true), true);
});

test('FIZ-U2-K2 reversing current reverses motor rotation and increasing current increases torque & RPM', () => {
  const low = computeMagneticMotorMetrics(2, false, 0.5, 20);
  const highRev = computeMagneticMotorMetrics(8, true, 0.5, 20);
  assert.equal(low.rotationDirection, 'saat-yonu');
  assert.equal(highRev.rotationDirection, 'saat-tersi');
  assert.ok(highRev.torqueNm > low.torqueNm * 3.5);
  assert.ok(highRev.motorRpm > low.motorRpm * 3.5);
  assert.equal(isMagneticMotorMissionComplete(true, true), true);
});
