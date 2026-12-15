/**
 * Pure physics models and discovery mission validators for
 * 11th Grade Maarif Physics Units 1 & 2 (Paket 6, Paket 7, Paket 8).
 */

/* -------------------------------------------------------------------------- */
/*  1. FIZ-U1-K1: Vakum Odası Serbest Düşme                                   */
/* -------------------------------------------------------------------------- */

export type PlanetEnvId = 'dunya' | 'ay' | 'mars';

export interface PlanetEnv {
  id: PlanetEnvId;
  label: string;
  gravityMs2: number;
}

export const PLANET_ENVS: Record<PlanetEnvId, PlanetEnv> = {
  dunya: { id: 'dunya', label: 'Dünya', gravityMs2: 9.8 },
  ay: { id: 'ay', label: 'Ay', gravityMs2: 1.62 },
  mars: { id: 'mars', label: 'Mars', gravityMs2: 3.71 },
};

export interface FreeFallState {
  gravityMs2: number;
  ballFlightTimeS: number;
  featherFlightTimeS: number;
  ballImpactSpeedMs: number;
  featherImpactSpeedMs: number;
  ballHeightAtT: number;
  featherHeightAtT: number;
  ballSpeedAtT: number;
  featherSpeedAtT: number;
  maxTimeS: number;
  samples: Array<{ t: number; ballV: number; featherV: number; ballH: number; featherH: number }>;
}

export function computeFreeFallState(
  heightM: number,
  envId: PlanetEnvId,
  isVacuum: boolean,
  elapsedT: number,
): FreeFallState {
  const g = PLANET_ENVS[envId].gravityMs2;
  const h0 = Math.max(10, Math.min(120, heightM));
  // In vacuum both fall identically with g; in air, metal ball has tiny drag, feather has strong drag (low terminal velocity)
  const ballEffectiveG = isVacuum ? g : g * 0.96;
  const ballFlightTimeS = Math.sqrt((2 * h0) / ballEffectiveG);
  const ballImpactSpeedMs = ballEffectiveG * ballFlightTimeS;

  // Feather in air reaches small terminal speed ~ 2.4 * sqrt(g / 9.8) m/s quickly
  const featherTerminalV = 2.6 * Math.sqrt(g / 9.8);
  const featherFlightTimeS = isVacuum
    ? ballFlightTimeS
    : h0 / featherTerminalV + 0.35;
  const featherImpactSpeedMs = isVacuum ? ballImpactSpeedMs : featherTerminalV;

  const evalBall = (t: number) => {
    const tc = Math.max(0, Math.min(t, ballFlightTimeS));
    const drop = 0.5 * ballEffectiveG * tc * tc;
    return {
      h: Math.max(0, h0 - drop),
      v: t >= ballFlightTimeS ? ballImpactSpeedMs : ballEffectiveG * tc,
    };
  };

  const evalFeather = (t: number) => {
    if (isVacuum) return evalBall(t);
    const tc = Math.max(0, Math.min(t, featherFlightTimeS));
    // Smooth approach to terminal velocity: v(t) = vt * (1 - exp(-t/0.35))
    const tau = 0.35;
    const v = featherTerminalV * (1 - Math.exp(-tc / tau));
    const drop = featherTerminalV * (tc - tau * (1 - Math.exp(-tc / tau)));
    return {
      h: Math.max(0, h0 - drop),
      v: t >= featherFlightTimeS ? featherTerminalV : v,
    };
  };

  const ballNow = evalBall(elapsedT);
  const featherNow = evalFeather(elapsedT);

  const maxTimeS = Math.max(ballFlightTimeS, isVacuum ? ballFlightTimeS : Math.min(featherFlightTimeS, ballFlightTimeS * 2.4));
  const samples: FreeFallState['samples'] = [];
  const steps = 16;
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * maxTimeS;
    const b = evalBall(t);
    const f = evalFeather(t);
    samples.push({
      t: Number(t.toFixed(2)),
      ballV: Number(b.v.toFixed(2)),
      featherV: Number(f.v.toFixed(2)),
      ballH: Number(b.h.toFixed(2)),
      featherH: Number(f.h.toFixed(2)),
    });
  }

  return {
    gravityMs2: g,
    ballFlightTimeS: Number(ballFlightTimeS.toFixed(2)),
    featherFlightTimeS: Number(featherFlightTimeS.toFixed(2)),
    ballImpactSpeedMs: Number(ballImpactSpeedMs.toFixed(1)),
    featherImpactSpeedMs: Number(featherImpactSpeedMs.toFixed(1)),
    ballHeightAtT: Number(ballNow.h.toFixed(1)),
    featherHeightAtT: Number(featherNow.h.toFixed(1)),
    ballSpeedAtT: Number(ballNow.v.toFixed(1)),
    featherSpeedAtT: Number(featherNow.v.toFixed(1)),
    maxTimeS: Number(maxTimeS.toFixed(2)),
    samples,
  };
}

export function isFreeFallMissionComplete(
  observedAir: boolean,
  observedVacuum: boolean,
  observedOtherPlanet: boolean,
): boolean {
  return observedAir && observedVacuum && observedOtherPlanet;
}

/* -------------------------------------------------------------------------- */
/*  2. FIZ-U1-K2: İki Boyutta Sabit İvmeli Hareket                            */
/* -------------------------------------------------------------------------- */

export interface ProjectileMetrics {
  vxMs: number;
  vy0Ms: number;
  flightTimeS: number;
  rangeM: number;
  maxHeightM: number;
  peakTimeS: number;
  currentX: number;
  currentY: number;
  currentVy: number;
  currentSpeed: number;
  trajectory: Array<{ x: number; y: number; t: number }>;
}

export function computeProjectileMotion(
  v0Ms: number,
  angleDeg: number,
  h0M: number,
  timeRatio: number,
  g = 10,
): ProjectileMetrics {
  const rad = (angleDeg * Math.PI) / 180;
  const vxMs = v0Ms * Math.cos(rad);
  const vy0Ms = v0Ms * Math.sin(rad);

  // Solve h0 + vy0*t - 0.5*g*t^2 = 0 => t = (vy0 + sqrt(vy0^2 + 2*g*h0)) / g
  const disc = vy0Ms * vy0Ms + 2 * g * h0M;
  const flightTimeS = Math.max(0.05, (vy0Ms + Math.sqrt(Math.max(0, disc))) / g);
  const rangeM = vxMs * flightTimeS;
  const peakTimeS = Math.max(0, vy0Ms / g);
  const maxHeightM = h0M + (vy0Ms * vy0Ms) / (2 * g);

  const clampedRatio = Math.max(0, Math.min(1, timeRatio));
  const tNow = clampedRatio * flightTimeS;
  const currentX = vxMs * tNow;
  const currentY = Math.max(0, h0M + vy0Ms * tNow - 0.5 * g * tNow * tNow);
  const currentVy = vy0Ms - g * tNow;
  const currentSpeed = Math.hypot(vxMs, currentVy);

  const trajectory: Array<{ x: number; y: number; t: number }> = [];
  const steps = 28;
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * flightTimeS;
    trajectory.push({
      t: Number(t.toFixed(2)),
      x: Number((vxMs * t).toFixed(2)),
      y: Number(Math.max(0, h0M + vy0Ms * t - 0.5 * g * t * t).toFixed(2)),
    });
  }

  return {
    vxMs: Number(vxMs.toFixed(1)),
    vy0Ms: Number(vy0Ms.toFixed(1)),
    flightTimeS: Number(flightTimeS.toFixed(2)),
    rangeM: Number(rangeM.toFixed(1)),
    maxHeightM: Number(maxHeightM.toFixed(1)),
    peakTimeS: Number(peakTimeS.toFixed(2)),
    currentX: Number(currentX.toFixed(1)),
    currentY: Number(currentY.toFixed(1)),
    currentVy: Number(currentVy.toFixed(1)),
    currentSpeed: Number(currentSpeed.toFixed(1)),
    trajectory,
  };
}

export function isProjectileMissionComplete(
  observed45Angle: boolean,
  observedVectorsAtPeak: boolean,
): boolean {
  return observed45Angle && observedVectorsAtPeak;
}

/* -------------------------------------------------------------------------- */
/*  3. FIZ-U1-K3: Newton'ın Hareket Yasaları ve Serbest Cisim Diyagramı       */
/* -------------------------------------------------------------------------- */

export interface NewtonInclineMetrics {
  weightN: number;
  gxN: number;
  gyN: number;
  normalN: number;
  netForceN: number;
  accelerationMs2: number;
  motionDirection: 'yukari' | 'asagi' | 'denge';
}

export function computeNewtonIncline(
  massKg: number,
  inclineDeg: number,
  appliedForceN: number,
  g = 10,
): NewtonInclineMetrics {
  const rad = (inclineDeg * Math.PI) / 180;
  const weightN = massKg * g;
  const gxN = weightN * Math.sin(rad);
  const gyN = weightN * Math.cos(rad);
  const normalN = gyN;
  // Positive netForce is UP the incline (in direction of appliedForceN)
  const netForceN = appliedForceN - gxN;
  const accelerationMs2 = Math.abs(netForceN) < 0.05 ? 0 : netForceN / massKg;

  let motionDirection: NewtonInclineMetrics['motionDirection'] = 'denge';
  if (accelerationMs2 > 0.05) motionDirection = 'yukari';
  else if (accelerationMs2 < -0.05) motionDirection = 'asagi';

  return {
    weightN: Number(weightN.toFixed(1)),
    gxN: Number(gxN.toFixed(1)),
    gyN: Number(gyN.toFixed(1)),
    normalN: Number(normalN.toFixed(1)),
    netForceN: Number(netForceN.toFixed(1)),
    accelerationMs2: Number(accelerationMs2.toFixed(2)),
    motionDirection,
  };
}

export function isNewtonMissionComplete(
  observedSteepIncline: boolean,
  observedUpwardAccel: boolean,
): boolean {
  return observedSteepIncline && observedUpwardAccel;
}

/* -------------------------------------------------------------------------- */
/*  4. FIZ-U1-K4: Statik ve Kinetik Sürtünme Kuvveti                          */
/* -------------------------------------------------------------------------- */

export type SurfaceTypeId = 'buz' | 'ahsap' | 'kaucuk';

export interface SurfaceSpec {
  id: SurfaceTypeId;
  label: string;
  muStatic: number;
  muKinetic: number;
}

export const SURFACE_SPECS: Record<SurfaceTypeId, SurfaceSpec> = {
  buz: { id: 'buz', label: 'Buz', muStatic: 0.12, muKinetic: 0.08 },
  ahsap: { id: 'ahsap', label: 'Ahşap', muStatic: 0.5, muKinetic: 0.35 },
  kaucuk: { id: 'kaucuk', label: 'Kauçuk', muStatic: 0.85, muKinetic: 0.65 },
};

export interface FrictionMetrics {
  normalN: number;
  maxStaticN: number;
  kineticN: number;
  activeFrictionN: number;
  netForceN: number;
  accelerationMs2: number;
  regime: 'statik' | 'kinetik';
}

export function computeFrictionMetrics(
  surfaceId: SurfaceTypeId,
  massKg: number,
  appliedForceN: number,
  g = 10,
): FrictionMetrics {
  const spec = SURFACE_SPECS[surfaceId];
  const normalN = massKg * g;
  const maxStaticN = spec.muStatic * normalN;
  const kineticN = spec.muKinetic * normalN;

  const isMoving = appliedForceN > maxStaticN;
  const activeFrictionN = isMoving ? kineticN : appliedForceN;
  const netForceN = isMoving ? appliedForceN - kineticN : 0;
  const accelerationMs2 = isMoving ? netForceN / massKg : 0;

  return {
    normalN: Number(normalN.toFixed(1)),
    maxStaticN: Number(maxStaticN.toFixed(1)),
    kineticN: Number(kineticN.toFixed(1)),
    activeFrictionN: Number(activeFrictionN.toFixed(1)),
    netForceN: Number(netForceN.toFixed(1)),
    accelerationMs2: Number(accelerationMs2.toFixed(2)),
    regime: isMoving ? 'kinetik' : 'statik',
  };
}

export function isFrictionMissionComplete(
  observedStatic: boolean,
  observedKinetic: boolean,
  switchedSurface: boolean,
): boolean {
  return observedStatic && observedKinetic && switchedSurface;
}

/* -------------------------------------------------------------------------- */
/*  5. FIZ-U1-K5: Paraşütçü Limit Hız                                         */
/* -------------------------------------------------------------------------- */

export interface TerminalVelocityMetrics {
  weightN: number;
  dragFactorK: number;
  terminalSpeedMs: number;
  currentSpeedMs: number;
  dragForceAtCurrentN: number;
  netForceN: number;
  reachedTerminal: boolean;
  speedCurve: Array<{ t: number; v: number }>;
}

export function computeTerminalVelocity(
  massKg: number,
  parachuteOpen: boolean,
  airDensityKgM3: number,
  elapsedT: number,
  g = 10,
): TerminalVelocityMetrics {
  const weightN = massKg * g;
  // Effective area * Cd * 0.5 * rho: closed skydiver ~ 0.28 * (rho/1.225), open parachute ~ 18.0 * (rho/1.225)
  const rhoFactor = airDensityKgM3 / 1.225;
  const dragFactorK = (parachuteOpen ? 18.0 : 0.28) * rhoFactor;
  const terminalSpeedMs = Math.sqrt(weightN / dragFactorK);

  // Analytical solution for v(0)=0 under mg - k v^2: v(t) = vt * tanh((g / vt) * t)
  const evalSpeed = (t: number) => terminalSpeedMs * Math.tanh((g / terminalSpeedMs) * Math.max(0, t));
  const currentSpeedMs = evalSpeed(elapsedT);
  const dragForceAtCurrentN = dragFactorK * currentSpeedMs * currentSpeedMs;
  const netForceN = Math.max(0, weightN - dragForceAtCurrentN);

  const speedCurve: Array<{ t: number; v: number }> = [];
  for (let i = 0; i <= 20; i += 1) {
    const t = i; // 0..20 seconds
    speedCurve.push({ t, v: Number(evalSpeed(t).toFixed(2)) });
  }

  return {
    weightN: Number(weightN.toFixed(1)),
    dragFactorK: Number(dragFactorK.toFixed(2)),
    terminalSpeedMs: Number(terminalSpeedMs.toFixed(1)),
    currentSpeedMs: Number(currentSpeedMs.toFixed(1)),
    dragForceAtCurrentN: Number(dragForceAtCurrentN.toFixed(1)),
    netForceN: Number(netForceN.toFixed(1)),
    reachedTerminal: currentSpeedMs >= terminalSpeedMs * 0.96,
    speedCurve,
  };
}

export function isTerminalMissionComplete(
  observedClosedHighSpeed: boolean,
  observedParachuteOpen: boolean,
): boolean {
  return observedClosedHighSpeed && observedParachuteOpen;
}

/* -------------------------------------------------------------------------- */
/*  6. FIZ-U1-K6: Düzgün Çembersel Hareket ve Viraj                           */
/* -------------------------------------------------------------------------- */

export interface CircularMotionMetrics {
  periodS: number;
  frequencyHz: number;
  linearSpeedMs: number;
  centripetalAccelMs2: number;
  centripetalForceN: number;
  maxSafeSpeedMs: number;
  isSafeTurn: boolean;
}

export function computeCircularMotion(
  radiusM: number,
  angularVelocityRadS: number,
  massKg: number,
  roadFrictionMu = 0.6,
  g = 10,
): CircularMotionMetrics {
  const omega = Math.max(0.5, angularVelocityRadS);
  const r = Math.max(0.5, radiusM);
  const periodS = (2 * Math.PI) / omega;
  const frequencyHz = 1 / periodS;
  const linearSpeedMs = omega * r;
  const centripetalAccelMs2 = omega * omega * r;
  const centripetalForceN = massKg * centripetalAccelMs2;
  const maxSafeSpeedMs = Math.sqrt(roadFrictionMu * g * r);

  return {
    periodS: Number(periodS.toFixed(2)),
    frequencyHz: Number(frequencyHz.toFixed(2)),
    linearSpeedMs: Number(linearSpeedMs.toFixed(1)),
    centripetalAccelMs2: Number(centripetalAccelMs2.toFixed(1)),
    centripetalForceN: Number(centripetalForceN.toFixed(1)),
    maxSafeSpeedMs: Number(maxSafeSpeedMs.toFixed(1)),
    isSafeTurn: linearSpeedMs <= maxSafeSpeedMs + 0.05,
  };
}

export function isCircularMissionComplete(
  observedHighOmega: boolean,
  observedStringCut: boolean,
): boolean {
  return observedHighOmega && observedStringCut;
}

/* -------------------------------------------------------------------------- */
/*  7. FIZ-U2-K1: Elektrik Alan Haritası ve Faraday Kafesi                    */
/* -------------------------------------------------------------------------- */

export type ChargePresetId = 'dipol' | 'iki-pozitif' | 'tek-pozitif';

export interface PointCharge {
  x: number; // -100..100 (SVG local coords centered at 0)
  y: number;
  qMicroC: number;
}

export interface ElectricFieldProbe {
  ex: number;
  ey: number;
  magnitudeKNPerC: number;
  angleDeg: number;
  insideFaradayCage: boolean;
}

export function getPresetCharges(preset: ChargePresetId, magnitudeMicroC: number): PointCharge[] {
  const q = Math.max(1, Math.min(10, magnitudeMicroC));
  if (preset === 'dipol') {
    return [
      { x: -72, y: 0, qMicroC: q },
      { x: 72, y: 0, qMicroC: -q },
    ];
  }
  if (preset === 'iki-pozitif') {
    return [
      { x: -72, y: 0, qMicroC: q },
      { x: 72, y: 0, qMicroC: q },
    ];
  }
  return [{ x: -72, y: 0, qMicroC: q }];
}

export function computeElectricFieldAt(
  px: number,
  py: number,
  charges: PointCharge[],
  faradayCageEnabled: boolean,
  cageCenter = { x: 0, y: 0, r: 44 },
): ElectricFieldProbe {
  const distToCage = Math.hypot(px - cageCenter.x, py - cageCenter.y);
  const insideFaradayCage = faradayCageEnabled && distToCage <= cageCenter.r;
  if (insideFaradayCage) {
    return {
      ex: 0,
      ey: 0,
      magnitudeKNPerC: 0,
      angleDeg: 0,
      insideFaradayCage: true,
    };
  }

  // Scale: 100 SVG units = 1 meter -> k = 9e9, q in microC (1e-6) => E in kN/C = 9 * qMicroC / r_m^2
  let ex = 0;
  let ey = 0;
  for (const c of charges) {
    const dx = (px - c.x) / 100;
    const dy = (py - c.y) / 100;
    const r2 = Math.max(0.04, dx * dx + dy * dy);
    const r = Math.sqrt(r2);
    const eMag = (9 * c.qMicroC) / r2;
    ex += eMag * (dx / r);
    ey += eMag * (dy / r);
  }
  const mag = Math.hypot(ex, ey);
  const angleDeg = (Math.atan2(ey, ex) * 180) / Math.PI;

  return {
    ex: Number(ex.toFixed(2)),
    ey: Number(ey.toFixed(2)),
    magnitudeKNPerC: Number(mag.toFixed(1)),
    angleDeg: Number(angleDeg.toFixed(1)),
    insideFaradayCage: false,
  };
}

export function isElectricFieldMissionComplete(
  observedTwoPresets: boolean,
  observedFaradayZero: boolean,
): boolean {
  return observedTwoPresets && observedFaradayZero;
}

/* -------------------------------------------------------------------------- */
/*  8. FIZ-U2-K2: Elektromıknatıs ve Basit Elektrik Motoru                    */
/* -------------------------------------------------------------------------- */

export interface MagneticMotorMetrics {
  wireFieldMicroT: number;
  magneticForceN: number;
  torqueNm: number;
  motorRpm: number;
  rotationDirection: 'saat-yonu' | 'saat-tersi';
  compassDirectionLabel: string;
}

export function computeMagneticMotorMetrics(
  currentA: number,
  currentReversed: boolean,
  magneticFieldT: number,
  turnsN: number,
): MagneticMotorMetrics {
  const I = Math.max(0.5, currentA);
  const B = Math.max(0.1, magneticFieldT);
  const N = Math.max(5, turnsN);
  // Straight wire B at r = 5 cm (0.05 m): B = 2e-7 * I / r => in microT: 0.2 * I / 0.05 = 4 * I
  const wireFieldMicroT = 4 * I;
  // Single arm length L = 0.08 m, frame width w = 0.06 m => F = N * B * I * L, max torque = F * w
  const L = 0.08;
  const w = 0.06;
  const magneticForceN = N * B * I * L;
  const torqueNm = magneticForceN * w;
  const motorRpm = Math.round(torqueNm * 420);

  return {
    wireFieldMicroT: Number(wireFieldMicroT.toFixed(1)),
    magneticForceN: Number(magneticForceN.toFixed(2)),
    torqueNm: Number(torqueNm.toFixed(3)),
    motorRpm,
    rotationDirection: currentReversed ? 'saat-tersi' : 'saat-yonu',
    compassDirectionLabel: currentReversed
      ? 'Saat Yönünün Tersi (İçe Doğru Akım)'
      : 'Saat Yönü (Dışa Doğru Akım)',
  };
}

export function isMagneticMotorMissionComplete(
  observedReversedCurrent: boolean,
  observedHighMotorTorque: boolean,
): boolean {
  return observedReversedCurrent && observedHighMotorTorque;
}
