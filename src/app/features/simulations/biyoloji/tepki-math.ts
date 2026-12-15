export type LightDirection = 'left' | 'top' | 'right';

export type ColeoptileTreatment =
  | 'intact'
  | 'cut-tip'
  | 'opaque-cap'
  | 'transparent-cap'
  | 'mica-dark'
  | 'mica-lit'
  | 'agar-block';

export interface TropismState {
  leftAuxinPct: number;
  rightAuxinPct: number;
  /** Negative bends left, positive bends right, 0 grows straight upward */
  bendDeg: number;
  growthRateMmDay: number;
  canSenseLight: boolean;
  auxinBlocked: boolean;
  outcomeLabel: string;
  mechanismNote: string;
}

export function clampNum(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function computeTropismState(
  lightDirection: LightDirection,
  treatment: ColeoptileTreatment,
  lightIntensityPct: number,
): TropismState {
  const intensity = clampNum(lightIntensityPct, 0, 100) / 100;

  if (treatment === 'cut-tip') {
    return {
      leftAuxinPct: 0,
      rightAuxinPct: 0,
      bendDeg: 0,
      growthRateMmDay: 0,
      canSenseLight: false,
      auxinBlocked: true,
      outcomeLabel: 'Büyüme ve Yönelme Yok',
      mechanismNote:
        'Koleoptil ucu kesildiğinde oksin sentezlenemez; bu nedenle hücre uzaması ve ışığa yönelme gerçekleşmez.',
    };
  }

  if (treatment === 'opaque-cap') {
    return {
      leftAuxinPct: 50,
      rightAuxinPct: 50,
      bendDeg: 0,
      growthRateMmDay: Number((4.8 + intensity * 0.4).toFixed(1)),
      canSenseLight: false,
      auxinBlocked: false,
      outcomeLabel: 'Dik Uzama (Yönelme Yok)',
      mechanismNote:
        'Işık geçirmeyen başlık ucun ışığı algılamasını engeller. Oksin her iki tarafa eşit (%50 / %50) dağılır ve bitki dik uzar.',
    };
  }

  if (lightDirection === 'top' || intensity < 0.05) {
    return {
      leftAuxinPct: 50,
      rightAuxinPct: 50,
      bendDeg: 0,
      growthRateMmDay: Number((4.8 + intensity * 0.8).toFixed(1)),
      canSenseLight: true,
      auxinBlocked: false,
      outcomeLabel: 'Simetrik Dik Uzama',
      mechanismNote:
        'Işık tepeden eşit geldiğinde oksin koleoptilin iki yanında eşit dağılır; gövde bükülmeden dik büyür.',
    };
  }

  // Side light (left or right)
  const shift = Math.round(22 * intensity); // up to 72% dark / 28% lit
  const darkPct = 50 + shift;
  const litPct = 50 - shift;

  if (treatment === 'mica-dark') {
    return {
      leftAuxinPct: lightDirection === 'right' ? 10 : litPct,
      rightAuxinPct: lightDirection === 'left' ? 10 : litPct,
      bendDeg: 0,
      growthRateMmDay: 1.6,
      canSenseLight: true,
      auxinBlocked: true,
      outcomeLabel: 'Yönelme Engellendi (Mika)',
      mechanismNote:
        'Karanlık tarafa yerleştirilen geçirimsiz mika levha, oksinin uzama bölgesine inmesini engeller; bükülme oluşmaz.',
    };
  }

  const maxBend = treatment === 'agar-block' ? 28 : 34;
  const magnitude = Math.round(maxBend * intensity);
  const bendDeg = lightDirection === 'left' ? -magnitude : magnitude;
  const leftAuxinPct = lightDirection === 'left' ? litPct : darkPct;
  const rightAuxinPct = lightDirection === 'left' ? darkPct : litPct;

  const treatmentSuffix =
    treatment === 'transparent-cap'
      ? 'Saydam başlık ışığı geçirdiği için uç ışığı algılar ve pozitif fototropizma sürer.'
      : treatment === 'mica-lit'
        ? 'Mika aydınlık tarafta olduğu için karanlık taraftaki oksin akışı kesilmez; bitki yine ışığa yönelir.'
        : treatment === 'agar-block'
          ? 'Oksin suda çözündüğü için geçirgen agar bloktan aşağı süzülür ve bükülme devam eder.'
          : 'Oksin ışıktan kaçarak karanlık tarafta birikir; o taraftaki hücreler daha hızlı uzayarak gövdeyi ışığa büker.';

  return {
    leftAuxinPct,
    rightAuxinPct,
    bendDeg,
    growthRateMmDay: Number((5.2 + intensity * 1.4).toFixed(1)),
    canSenseLight: true,
    auxinBlocked: false,
    outcomeLabel:
      lightDirection === 'left'
        ? 'Sola Pozitif Fototropizma'
        : 'Sağa Pozitif Fototropizma',
    mechanismNote: treatmentSuffix,
  };
}

export interface NastiState {
  pulvinusTurgorPct: number;
  leafletFoldDeg: number;
  statusLabel: string;
}

export function computeNastiState(touched: boolean): NastiState {
  if (!touched) {
    return {
      pulvinusTurgorPct: 96,
      leafletFoldDeg: 0,
      statusLabel: 'Açık (Yüksek Turgor)',
    };
  }
  return {
    pulvinusTurgorPct: 28,
    leafletFoldDeg: 68,
    statusLabel: 'Kapalı (Sismonasti — Turgor Kaybı)',
  };
}

export function isTropismMissionComplete(
  observedBending: boolean,
  observedBlock: boolean,
  observedNasti: boolean,
): boolean {
  return observedBending && observedBlock && observedNasti;
}

// ============================================================================
// BIYO T1-K2: Aksiyon Potansiyeli, Sinaps & Göz Uyumu
// ============================================================================

export const RESTING_POTENTIAL_MV = -70;
export const THRESHOLD_POTENTIAL_MV = -55;
export const PEAK_POTENTIAL_MV = 40;
export const HYPERPOLARIZATION_MV = -80;

export interface ActionPotentialMetrics {
  fired: boolean;
  /** Membrane potential in mV at time tMs (0..6 ms) */
  membraneMv: number;
  phaseLabel: string;
  naChannelOpen: boolean;
  kChannelOpen: boolean;
  conductionVelocityMs: number;
  impulseFrequencyHz: number;
  synapticReleasePct: number;
}

/**
 * Evaluates a realistic neuronal membrane potential curve at time `tMs` (0..6 ms).
 * Stimulus begins at t = 0.8 ms. Threshold stimulus delta is 15 mV (-70 -> -55 mV).
 */
export function evaluateMembranePotential(
  tMs: number,
  stimulusMv: number,
): number {
  const t = clampNum(tMs, 0, 6);
  const stim = clampNum(stimulusMv, 0, 40);

  if (t < 0.8) {
    return RESTING_POTENTIAL_MV;
  }

  // Below threshold: local graded depolarization that decays back to -70 mV
  if (stim < 15) {
    const bump = stim * 0.72 * Math.exp(-Math.pow((t - 1.35) / 0.45, 2));
    return Number((RESTING_POTENTIAL_MV + bump).toFixed(1));
  }

  // Above threshold: All-or-None action potential (same peak +40 mV regardless of stimulus size)
  if (t < 1.15) {
    // Rising to threshold (-70 -> -55)
    const frac = (t - 0.8) / 0.35;
    return Number((RESTING_POTENTIAL_MV + frac * 15).toFixed(1));
  }
  if (t < 2.0) {
    // Rapid depolarization (-55 -> +40)
    const frac = (t - 1.15) / 0.85;
    const eased = Math.sin((frac * Math.PI) / 2);
    return Number((THRESHOLD_POTENTIAL_MV + eased * (PEAK_POTENTIAL_MV - THRESHOLD_POTENTIAL_MV)).toFixed(1));
  }
  if (t < 3.1) {
    // Repolarization (+40 -> -80)
    const frac = (t - 2.0) / 1.1;
    return Number((PEAK_POTENTIAL_MV - frac * (PEAK_POTENTIAL_MV - HYPERPOLARIZATION_MV)).toFixed(1));
  }
  if (t < 4.5) {
    // Hyperpolarization recovery (-80 -> -70)
    const frac = (t - 3.1) / 1.4;
    return Number((HYPERPOLARIZATION_MV + frac * (RESTING_POTENTIAL_MV - HYPERPOLARIZATION_MV)).toFixed(1));
  }
  return RESTING_POTENTIAL_MV;
}

export function computeActionPotentialMetrics(
  tMs: number,
  stimulusMv: number,
  myelinated: boolean,
): ActionPotentialMetrics {
  const t = clampNum(tMs, 0, 6);
  const stim = clampNum(stimulusMv, 0, 40);
  const fired = stim >= 15;
  const membraneMv = evaluateMembranePotential(t, stim);

  const conductionVelocityMs = myelinated ? 120 : 12;
  const impulseFrequencyHz = fired ? Math.round(25 + (stim - 15) * 3.4) : 0;

  let phaseLabel = 'Polarizasyon (Dinlenme)';
  let naChannelOpen = false;
  let kChannelOpen = false;
  let synapticReleasePct = 0;

  if (!fired) {
    phaseLabel =
      t >= 0.8 && t <= 2.2
        ? 'Eşik Altı Uyarı (İmpuls Oluşmaz)'
        : 'Polarizasyon (Dinlenme)';
  } else if (t < 0.8) {
    phaseLabel = 'Polarizasyon (Dinlenme)';
  } else if (t < 2.0) {
    phaseLabel = 'Depolarizasyon (Na⁺ Girişi)';
    naChannelOpen = true;
  } else if (t < 3.1) {
    phaseLabel = 'Repolarizasyon (K⁺ Çıkışı)';
    kChannelOpen = true;
  } else if (t < 4.5) {
    phaseLabel = 'Hiperpolarizasyon (Refrakter)';
    kChannelOpen = true;
  } else {
    phaseLabel = 'Na⁺/K⁺ Pompası — Yeniden Denge';
  }

  if (fired && t >= 2.6) {
    // Synaptic vesicles fuse & release neurotransmitters across cleft
    const releaseWave = Math.sin(clampNum((t - 2.6) / 2.6, 0, 1) * Math.PI);
    synapticReleasePct = Math.round(releaseWave * 100);
  }

  return {
    fired,
    membraneMv,
    phaseLabel,
    naChannelOpen,
    kChannelOpen,
    conductionVelocityMs,
    impulseFrequencyHz,
    synapticReleasePct,
  };
}

export type EyeCondition = 'normal' | 'miyop' | 'hipermetrop';

export interface EyeAccommodationState {
  /** Negative = focal point in front of retina (miyop); 0 = on retina; positive = behind retina (hipermetrop) */
  focusOffsetPx: number;
  lensThicknessPx: number;
  ciliaryStateLabel: string;
  correctiveLensLabel: string;
  clarityLabel: string;
  isFocusedOnRetina: boolean;
}

export function computeEyeAccommodation(
  objectDistanceM: number,
  condition: EyeCondition,
  correctiveLensOn: boolean,
): EyeAccommodationState {
  const dist = clampNum(objectDistanceM, 0.25, 6);
  // Closer objects require thicker lens (ciliary muscles contract, suspensory ligaments loosen)
  const nearFactor = 1 - (dist - 0.25) / (6 - 0.25); // 1 near, 0 far
  const lensThicknessPx = Number((14 + nearFactor * 12).toFixed(1));
  const ciliaryStateLabel =
    nearFactor >= 0.55
      ? 'Kirpiksi kaslar kasılı · Mercek şişkin (Yakın uyum)'
      : 'Kirpiksi kaslar gevşek · Mercek yassı (Uzak uyum)';

  let focusOffsetPx = 0;
  let correctiveLensLabel = 'Mercek gerekmez';

  if (condition === 'miyop') {
    correctiveLensLabel = 'Kalın Kenarlı (Iraksak) Mercek';
    focusOffsetPx = correctiveLensOn ? 0 : -28;
  } else if (condition === 'hipermetrop') {
    correctiveLensLabel = 'İnce Kenarlı (Yakınsak) Mercek';
    focusOffsetPx = correctiveLensOn ? 0 : 28;
  }

  const isFocusedOnRetina = focusOffsetPx === 0;
  const clarityLabel = isFocusedOnRetina
    ? 'Net Görüntü (Sarı Benek / Retina Üzerinde)'
    : focusOffsetPx < 0
      ? 'Bulanık (Görüntü Retinanın Önünde Oluştu)'
      : 'Bulanık (Görüntü Retinanın Arkasında Oluştu)';

  return {
    focusOffsetPx,
    lensThicknessPx,
    ciliaryStateLabel,
    correctiveLensLabel,
    clarityLabel,
    isFocusedOnRetina,
  };
}

export function isNeuronMissionComplete(
  firedMyelinatedSpike: boolean,
  correctedEyeDefect: boolean,
): boolean {
  return firedMyelinatedSpike && correctedEyeDefect;
}

// ============================================================================
// BIYO T1-K3: Refleks Yayı & İnteraktif Beyin Haritası
// ============================================================================

export type ReflexType = 'sicak-nesne' | 'diz-kapagi';

export interface ReflexStageState {
  timeMs: number;
  activeStepIndex: number; // 0..5
  activeNodeLabel: string;
  muscleContracted: boolean;
  brainPainPerceived: boolean;
  signalProgressPct: number;
  /** 0..1 progress along sensory, interneuron (if 3-neuron), motor, and brain pathways */
  sensoryProgress: number;
  interneuronProgress: number;
  motorProgress: number;
  brainProgress: number;
}

export function computeReflexStage(
  timeMs: number,
  reflexType: ReflexType,
): ReflexStageState {
  const t = clampNum(timeMs, 0, 120);
  const isThreeNeuron = reflexType === 'sicak-nesne';

  const sensoryProgress = clampNum(t / 22, 0, 1);
  const interneuronProgress = isThreeNeuron ? clampNum((t - 22) / 14, 0, 1) : 0;
  const motorStart = isThreeNeuron ? 36 : 22;
  const motorProgress = clampNum((t - motorStart) / 22, 0, 1);
  const brainProgress = clampNum((t - 24) / 70, 0, 1);

  const muscleContracted = t >= motorStart + 18;
  const brainPainPerceived = t >= 94;

  let activeStepIndex = 0;
  let activeNodeLabel = '1. Reseptör (Uyarı Algılama)';
  if (t >= 94) {
    activeStepIndex = 5;
    activeNodeLabel = '6. Uç Beyin (Acı Bilinci — El Çekildikten Sonra)';
  } else if (muscleContracted) {
    activeStepIndex = 4;
    activeNodeLabel = '5. Efektör Kas Kasıldı (Hızlı Refleks Tepkisi)';
  } else if (t >= motorStart) {
    activeStepIndex = 3;
    activeNodeLabel = '4. Motor Nöron (Ön Boynuzdan Kasa İletim)';
  } else if (isThreeNeuron && t >= 22) {
    activeStepIndex = 2;
    activeNodeLabel = '3. Ara Nöron (Omurilik Boz Maddede Bütünleştirme)';
  } else if (t >= 4) {
    activeStepIndex = 1;
    activeNodeLabel = '2. Duyu Nöronu (Arka Kökten Omuriliğe Giriş)';
  }

  return {
    timeMs: Math.round(t),
    activeStepIndex,
    activeNodeLabel,
    muscleContracted,
    brainPainPerceived,
    signalProgressPct: Math.round((t / 120) * 100),
    sensoryProgress,
    interneuronProgress,
    motorProgress,
    brainProgress,
  };
}

export interface BrainRegionInfo {
  id: string;
  name: string;
  division: string;
  duties: string;
  damageEffect: string;
}

export const BRAIN_REGIONS: readonly BrainRegionInfo[] = [
  {
    id: 'frontal',
    name: 'Ön Lob (Frontal)',
    division: 'Uç Beyin',
    duties: 'İstemli kas hareketleri, planlama, problem çözme, konuşma motor merkezi ve karar verme.',
    damageEffect: 'İstemli hareketlerde koordinasyon bozukluğu ve planlama/karar güçlüğü görülür.',
  },
  {
    id: 'parietal',
    name: 'Yan Lob (Parietal)',
    division: 'Uç Beyin',
    duties: 'Dokunma, basınç, sıcaklık, acı duyularının işlenmesi ve uzaysal farkındalık.',
    damageEffect: 'Dokunma duyusu ve yön/mekân algısında zayıflama ortaya çıkar.',
  },
  {
    id: 'occipital',
    name: 'Arka Lob (Oksipital)',
    division: 'Uç Beyin',
    duties: 'Retinadan gelen görsel sinyallerin renk, şekil ve hareket olarak yorumlanması.',
    damageEffect: 'Göz sağlıklı olsa bile görsel algıda kayıp (kortikal görme bozukluğu) oluşur.',
  },
  {
    id: 'temporal',
    name: 'Şakak Lobu (Temporal)',
    division: 'Uç Beyin',
    duties: 'İşitme, koku alma, dil anlama ve uzun süreli hafıza merkezleri.',
    damageEffect: 'Duyulan konuşmaları anlamlandırma ve hafıza kayıtlarında aksaklık yaşanır.',
  },
  {
    id: 'cerebellum',
    name: 'Beyincik (Hayat Ağacı)',
    division: 'Arka Beyin',
    duties: 'Kas tonusu, denge, ince motor koordinasyon ve duruşun korunması.',
    damageEffect: 'Yürürken yalpalama, titreme ve hassas el-göz eş güdümünde kayıp görülür.',
  },
  {
    id: 'medulla',
    name: 'Omurilik Soğanı (Hayat Düğümü)',
    division: 'Arka Beyin (Beyin Sapı)',
    duties: 'Solunum, kalp atışı, kan basıncı, yutma, öksürme ve hapşırma gibi hayati refleksler.',
    damageEffect: 'Hayati iç organ refleksleri ve solunum ritmi doğrudan tehlikeye girer.',
  },
  {
    id: 'hypothalamus',
    name: 'Hipotalamus & Talamus',
    division: 'Ara Beyin',
    duties: 'Talamus koku hariç duyuları dağıtır; hipotalamus vücut ısısı, su dengesi, açlık ve hipofizi yönetir.',
    damageEffect: 'Homeostazi (ısı, su, uyku ve hormon dengesi) bozulur.',
  },
];

export function isReflexMissionComplete(
  completedHotReflex: boolean,
  inspectedRegionCount: number,
): boolean {
  return completedHotReflex && inspectedRegionCount >= 3;
}
