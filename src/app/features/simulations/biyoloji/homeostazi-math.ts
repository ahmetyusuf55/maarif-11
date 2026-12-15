export function clampHomeo(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

// ============================================================================
// BIYO T2-K1: Negatif ve Pozitif Geri Bildirim (Termostat & Oksitosin)
// ============================================================================

export type FeedbackMode = 'negatif-isi' | 'pozitif-oksitosin';

export interface ThermoregulationState {
  ambientTempC: number;
  coreTempC: number;
  vesselState: 'daralmis' | 'normal' | 'genislemis';
  vesselLabel: string;
  effectorResponse: string;
  sweatRatePct: number;
  shiverRatePct: number;
  curvePointsC: number[];
}

export function computeThermoregulation(ambientTempC: number): ThermoregulationState {
  const amb = clampHomeo(ambientTempC, 0, 45);
  const deviation = amb - 22; // 22°C comfortable neutral ambient

  // Body compensates strongly so core stays close to 36.5–37.0°C
  const coreTempC = Number((36.6 + deviation * 0.025).toFixed(2));
  const sweatRatePct = amb > 26 ? Math.round(clampHomeo((amb - 26) * 5.2, 0, 100)) : 0;
  const shiverRatePct = amb < 15 ? Math.round(clampHomeo((15 - amb) * 6.5, 0, 100)) : 0;

  let vesselState: 'daralmis' | 'normal' | 'genislemis' = 'normal';
  let vesselLabel = 'Normal Damar Çapı';
  let effectorResponse = 'Dengeli ısı alışverişi · Hipotalamus sabit durumda';

  if (amb >= 30) {
    vesselState = 'genislemis';
    vesselLabel = 'Vazodilatasyon (Damar Genişlemesi)';
    effectorResponse = 'Ter bezleri aktif + deri kılcalları genişledi → Isı kaybı artıyor';
  } else if (amb <= 12) {
    vesselState = 'daralmis';
    vesselLabel = 'Vazokonstriksiyon (Damar Daralması)';
    effectorResponse = 'İskelet kaslarında titreme + deri kılcalları daraldı → Isı korunuyor';
  }

  // Simulated damped negative-feedback convergence back toward 36.6°C over 8 time ticks
  const initialDisturbance = deviation * 0.06;
  const curvePointsC = [0, 1, 2, 3, 4, 5, 6, 7].map((step) => {
    const damped =
      36.6 + initialDisturbance * Math.exp(-step * 0.45) * Math.cos(step * 0.8);
    return Number(damped.toFixed(2));
  });

  return {
    ambientTempC: amb,
    coreTempC,
    vesselState,
    vesselLabel,
    effectorResponse,
    sweatRatePct,
    shiverRatePct,
    curvePointsC,
  };
}

export interface OxytocinLoopState {
  stage: number; // 1..4
  oxytocinLevelPct: number;
  contractionStrengthPct: number;
  stageLabel: string;
}

export function computeOxytocinLoop(stage: number): OxytocinLoopState {
  const s = Math.round(clampHomeo(stage, 1, 4));
  const map: Record<number, OxytocinLoopState> = {
    1: {
      stage: 1,
      oxytocinLevelPct: 28,
      contractionStrengthPct: 30,
      stageLabel: '1. Başlangıç Gerilimi: Serviks uyarısı hipotalamusa iletilir',
    },
    2: {
      stage: 2,
      oxytocinLevelPct: 58,
      contractionStrengthPct: 62,
      stageLabel: '2. Yükselen Döngü: Arka hipofiz oksitosin salar, kasılmalar sıklaşır',
    },
    3: {
      stage: 3,
      oxytocinLevelPct: 92,
      contractionStrengthPct: 94,
      stageLabel: '3. Zirve Amplifikasyon: Kasılma daha çok oksitosin tetikler (Pozitif)',
    },
    4: {
      stage: 4,
      oxytocinLevelPct: 18,
      contractionStrengthPct: 12,
      stageLabel: '4. Sonlanma: Doğum tamamlanır, gerilim biter ve döngü durur',
    },
  };
  return map[s];
}

export function isFeedbackMissionComplete(
  testedCold: boolean,
  testedHot: boolean,
  testedPositive: boolean,
): boolean {
  return testedCold && testedHot && testedPositive;
}

// ============================================================================
// BIYO T2-K2: Endokrin Sistem (Kan Şekeri & TSH-Tiroksin Geri Bildirimi)
// ============================================================================

export type EndocrineScenario = 'ogun' | 'aclik' | 'stres';

export interface BloodGlucoseState {
  scenario: EndocrineScenario;
  bloodGlucoseMgDl: number;
  insulinPct: number;
  glucagonPct: number;
  adrenalinePct: number;
  liverAction: string;
  statusLabel: string;
  curveMgDl: number[];
}

export function computeBloodGlucoseState(
  scenario: EndocrineScenario,
  timeMin: number,
): BloodGlucoseState {
  const t = clampHomeo(timeMin, 0, 120);
  const progress = t / 120;

  if (scenario === 'ogun') {
    const peak = 165 - progress * 70; // 165 -> 95 mg/dL via insulin
    const insulinPct = Math.round(clampHomeo(92 - progress * 55, 25, 95));
    const curveMgDl = [0, 20, 40, 60, 80, 100, 120].map((m) =>
      Math.round(92 + 78 * Math.exp(-m / 48)),
    );
    return {
      scenario,
      bloodGlucoseMgDl: Math.round(peak),
      insulinPct,
      glucagonPct: 12,
      adrenalinePct: 10,
      liverAction: 'Glikoz → Glikojen (Karaciğer ve kaslarda depolanır)',
      statusLabel:
        peak > 125
          ? 'Yüksek Kan Şekeri · Pankreas Beta Hücreleri İnsülin Salıyor'
          : 'Kan Şekeri Normal Aralığa (90–100 mg/dL) Döndü',
      curveMgDl,
    };
  }

  if (scenario === 'aclik') {
    const level = 62 + progress * 30; // 62 -> 92 mg/dL via glucagon
    const glucagonPct = Math.round(clampHomeo(90 - progress * 50, 25, 92));
    const curveMgDl = [0, 20, 40, 60, 80, 100, 120].map((m) =>
      Math.round(92 - 32 * Math.exp(-m / 50)),
    );
    return {
      scenario,
      bloodGlucoseMgDl: Math.round(level),
      insulinPct: 10,
      glucagonPct,
      adrenalinePct: 18,
      liverAction: 'Glikojen → Glikoz (Karaciğerden kana verilir)',
      statusLabel:
        level < 75
          ? 'Düşük Kan Şekeri · Pankreas Alfa Hücreleri Glukagon Salıyor'
          : 'Kan Şekeri Glukagon ile Normale Yükseltildi',
      curveMgDl,
    };
  }

  // Stres (Sempatik + Adrenalin)
  const level = 100 + Math.sin(progress * Math.PI) * 52;
  const curveMgDl = [0, 20, 40, 60, 80, 100, 120].map((m) =>
    Math.round(96 + 54 * Math.sin((m / 120) * Math.PI)),
  );
  return {
    scenario,
    bloodGlucoseMgDl: Math.round(level),
    insulinPct: 22,
    glucagonPct: 45,
    adrenalinePct: Math.round(30 + Math.sin(progress * Math.PI) * 68),
    liverAction: 'Adrenalin ile Hızlı Glikojen Yıkımı (Savaş ya da Kaç)',
    statusLabel: 'Sempatik Uyarı: Böbrek Üstü Öz Bölgesinden Adrenalin Salındı',
    curveMgDl,
  };
}

export interface ThyroidAxisState {
  thyroxinePct: number;
  trhPct: number;
  tshPct: number;
  metabolicRateLabel: string;
  feedbackNote: string;
}

export function computeThyroidAxis(thyroxinePct: number): ThyroidAxisState {
  const t4 = clampHomeo(thyroxinePct, 10, 100);
  // Negative feedback: high thyroxine suppresses TRH & TSH; low thyroxine boosts TRH & TSH
  const trhPct = Math.round(clampHomeo(110 - t4 * 0.95, 10, 98));
  const tshPct = Math.round(clampHomeo(108 - t4 * 0.92, 10, 96));

  let metabolicRateLabel = 'Normal Metabolizma Hızı';
  let feedbackNote = 'Tiroksin ideal düzeyde; hipotalamus-hipofiz ekseni dengede.';
  if (t4 >= 72) {
    metabolicRateLabel = 'Yüksek Metabolizma (Hipertiroidi Eğilimi)';
    feedbackNote =
      'Yüksek tiroksin negatif geri bildirimle hipotalamusu (TRH) ve ön hipofizi (TSH) baskılar.';
  } else if (t4 <= 32) {
    metabolicRateLabel = 'Yavaş Metabolizma (Hipotiroidi / Guatr Riski)';
    feedbackNote =
      'Düşük tiroksin negatif baskıyı kaldırır; TSH yükselerek tiroid bezini sürekli uyarır.';
  }

  return {
    thyroxinePct: t4,
    trhPct,
    tshPct,
    metabolicRateLabel,
    feedbackNote,
  };
}

export function isEndocrineMissionComplete(
  testedMeal: boolean,
  testedFasting: boolean,
  testedThyroidSuppression: boolean,
): boolean {
  return testedMeal && testedFasting && testedThyroidSuppression;
}

// ============================================================================
// BIYO T2-K3: Dolaşım Sistemi & Starling Hipotezi (Kılcal Damar & Ödem)
// ============================================================================

export interface StarlingMetrics {
  arterialBpMmHg: number;
  venousBpMmHg: number;
  osmoticPressureMmHg: number;
  netFiltrationAtArterial: number;
  netReabsorptionAtVenous: number;
  edemaIndex: number;
  hasEdemaRisk: boolean;
  edemaLabel: string;
  heartRateBpm: number;
  cardiacOutputLMin: number;
}

export function computeStarlingMetrics(
  arterialBpMmHg: number,
  osmoticPressureMmHg: number,
  isExercise: boolean,
): StarlingMetrics {
  const artBp = clampHomeo(arterialBpMmHg, 25, 60);
  const osm = clampHomeo(osmoticPressureMmHg, 12, 36);
  const venBp = Math.round(artBp * 0.375); // e.g., 40 -> 15 mmHg

  const netFiltrationAtArterial = Number((artBp - osm).toFixed(1));
  const netReabsorptionAtVenous = Number((osm - venBp).toFixed(1));
  // Positive edemaIndex means filtration greatly exceeds reabsorption
  const edemaIndex = Number(
    (netFiltrationAtArterial - netReabsorptionAtVenous).toFixed(1),
  );
  const hasEdemaRisk = edemaIndex > 7 || osm <= 20;

  let edemaLabel = 'Dengeli Starling Alışverişi (Lenf Fazlayı Topluyor)';
  if (hasEdemaRisk) {
    edemaLabel =
      osm <= 20
        ? 'Ödem Riski Yüksek (Kan Protein/Ozmotik Basıncı Düşük)'
        : 'Ödem Riski Yüksek (Kılcal Kan Basıncı Aşırı Yüksek)';
  }

  const heartRateBpm = isExercise ? 138 : 72;
  const cardiacOutputLMin = isExercise ? 14.2 : 5.2;

  return {
    arterialBpMmHg: artBp,
    venousBpMmHg: venBp,
    osmoticPressureMmHg: osm,
    netFiltrationAtArterial,
    netReabsorptionAtVenous,
    edemaIndex,
    hasEdemaRisk,
    edemaLabel,
    heartRateBpm,
    cardiacOutputLMin,
  };
}

export function isStarlingMissionComplete(
  observedEdema: boolean,
  observedExercise: boolean,
): boolean {
  return observedEdema && observedExercise;
}

// ============================================================================
// BIYO T2-K4: Solunum Sistemi, CO2, Kan pH & Bohr Etkisi
// ============================================================================

export type ActivityLevel = 'uyku' | 'yuruyus' | 'kosu';

export interface RespirationPhMetrics {
  activity: ActivityLevel;
  altitudeM: number;
  bloodCo2MmHg: number;
  bloodPh: number;
  breathsPerMin: number;
  bohrO2ReleasePct: number;
  ambientO2Pct: number;
  medullaSignalLabel: string;
}

export function computeRespirationPh(
  activity: ActivityLevel,
  altitudeM: number,
): RespirationPhMetrics {
  const alt = clampHomeo(altitudeM, 0, 4000);
  const altFactor = alt / 4000;

  const baseMap: Record<
    ActivityLevel,
    { co2: number; ph: number; bpm: number; bohr: number }
  > = {
    uyku: { co2: 38, ph: 7.42, bpm: 12, bohr: 24 },
    yuruyus: { co2: 42, ph: 7.39, bpm: 18, bohr: 42 },
    kosu: { co2: 52, ph: 7.31, bpm: 36, bohr: 76 },
  };

  const base = baseMap[activity];
  const breathsPerMin = Math.round(base.bpm + altFactor * 9);
  const ambientO2Pct = Number((100 - altFactor * 36).toFixed(0));

  let medullaSignalLabel = 'Dengeli solunum ritmi (pH normal)';
  if (activity === 'kosu') {
    medullaSignalLabel =
      'CO₂ artışı H⁺ oluşturup kan pH’ını düşürdü → Omurilik soğanı solunumu hızlandırdı';
  } else if (alt >= 2500) {
    medullaSignalLabel =
      'Yüksek rakımda O₂ kısmi basıncı düştü → Solunum derinleşti, eritropoietin tetiklenir';
  }

  return {
    activity,
    altitudeM: alt,
    bloodCo2MmHg: base.co2,
    bloodPh: base.ph,
    breathsPerMin,
    bohrO2ReleasePct: base.bohr,
    ambientO2Pct,
    medullaSignalLabel,
  };
}

export function isRespirationMissionComplete(
  observedRunPhDrop: boolean,
  observedHighAltitude: boolean,
): boolean {
  return observedRunPhDrop && observedHighAltitude;
}

// ============================================================================
// BIYO T2-K5: Boşaltım Sistemi (Nefron, ADH & Aldosteron)
// ============================================================================

export type IntakeLevel = 'dusuk' | 'normal' | 'yuksek';
export type SoluteFilter = 'glikoz' | 'su' | 'sodyum' | 'ure';

export interface NephronMetrics {
  adhLevelPct: number;
  aldosteroneLevelPct: number;
  waterReabsorptionPct: number;
  sodiumReabsorptionPct: number;
  glucoseReabsorptionPct: number;
  ureaReabsorptionPct: number;
  urineVolumeLDay: number;
  urineConcentrationLabel: string;
  selectedSoluteNote: string;
}

export function computeNephronMetrics(
  waterIntake: IntakeLevel,
  saltIntake: IntakeLevel,
  solute: SoluteFilter,
): NephronMetrics {
  const adhMap: Record<IntakeLevel, { adh: number; waterReabs: number; vol: number; conc: string }> = {
    dusuk: {
      adh: 90,
      waterReabs: 99.6,
      vol: 0.7,
      conc: 'Hipertonik (Çok Yoğun, Az Hacimli İdrar)',
    },
    normal: {
      adh: 48,
      waterReabs: 99.1,
      vol: 1.5,
      conc: 'Normal Yoğunlukta İdrar',
    },
    yuksek: {
      adh: 14,
      waterReabs: 97.6,
      vol: 3.4,
      conc: 'Hipotonik (Seyreltik, Bol Hacimli İdrar)',
    },
  };

  const saltMap: Record<IntakeLevel, { aldo: number; naReabs: number }> = {
    dusuk: { aldo: 86, naReabs: 99.7 },
    normal: { aldo: 46, naReabs: 99.2 },
    yuksek: { aldo: 16, naReabs: 97.4 },
  };

  const w = adhMap[waterIntake];
  const s = saltMap[saltIntake];

  const soluteNotes: Record<SoluteFilter, string> = {
    glikoz:
      'Sağlıklı bireyde süzülen glikozun %100’ü proksimal tüpte aktif taşıma ile geri emilir; idrarda glikoz bulunmaz.',
    su: `Günlük ~180 L süzüntünün %${w.waterReabs}’i geri emilir; ADH distal tüp ve toplama kanalında su geçirgenliğini belirler.`,
    sodyum: `Aldosteron hormonu distal tüpte Na⁺ geri emilimini (%${s.naReabs}) ve K⁺ atılımını düzenler.`,
    ure: 'Ürenin yaklaşık %50’si pasif difüzyonla geri emilir, kalan %50’si azotlu atık olarak idrarla uzaklaştırılır.',
  };

  return {
    adhLevelPct: w.adh,
    aldosteroneLevelPct: s.aldo,
    waterReabsorptionPct: w.waterReabs,
    sodiumReabsorptionPct: s.naReabs,
    glucoseReabsorptionPct: 100,
    ureaReabsorptionPct: 50,
    urineVolumeLDay: w.vol,
    urineConcentrationLabel: w.conc,
    selectedSoluteNote: soluteNotes[solute],
  };
}

export function isNephronMissionComplete(
  testedLowWater: boolean,
  testedHighWater: boolean,
  inspectedGlucose: boolean,
): boolean {
  return testedLowWater && testedHighWater && inspectedGlucose;
}

// ============================================================================
// BIYO T2-K6: Sistemlerin Eş Güdümlü Çalışması & Homeostazi Vakaları
// ============================================================================

export type ClinicalCaseId = 'maraton' | 'susuzluk' | 'diyabet' | 'hipertansiyon';
export type InterventionId =
  | 'none'
  | 'sivi-elektrolit'
  | 'insulin'
  | 'tuz-kisitlama'
  | 'dinlenme-sogutma';

export interface SystemNodeStatus {
  id: 'sinir' | 'endokrin' | 'dolasim' | 'solunum' | 'bosaltim';
  label: string;
  state: 'dengeli' | 'uyari' | 'alarm';
  note: string;
}

export interface OrchestraCaseOutcome {
  caseId: ClinicalCaseId;
  caseTitle: string;
  requiredIntervention: InterventionId;
  isStabilized: boolean;
  homeostasisScorePct: number;
  systems: SystemNodeStatus[];
  clinicalSummary: string;
}

export function evaluateOrchestraCase(
  caseId: ClinicalCaseId,
  intervention: InterventionId,
): OrchestraCaseOutcome {
  const requiredMap: Record<ClinicalCaseId, InterventionId> = {
    maraton: 'dinlenme-sogutma',
    susuzluk: 'sivi-elektrolit',
    diyabet: 'insulin',
    hipertansiyon: 'tuz-kisitlama',
  };

  const titleMap: Record<ClinicalCaseId, string> = {
    maraton: 'Sıcak Havada Maraton Koşusu',
    susuzluk: 'Şiddetli Dehidrasyon (Susuzluk)',
    diyabet: 'Tip-1 Diyabet (İnsülin Eksikliği)',
    hipertansiyon: 'Kronik Hipertansiyon',
  };

  const required = requiredMap[caseId];
  const isStabilized = intervention === required;

  if (isStabilized) {
    return {
      caseId,
      caseTitle: titleMap[caseId],
      requiredIntervention: required,
      isStabilized: true,
      homeostasisScorePct: 96,
      systems: [
        { id: 'sinir', label: 'Sinir Sistemi', state: 'dengeli', note: 'Hipotalamus ve otonom denge normal' },
        { id: 'endokrin', label: 'Endokrin', state: 'dengeli', note: 'Hormon salınımı hedef aralıkta' },
        { id: 'dolasim', label: 'Dolaşım', state: 'dengeli', note: 'Nabız ve kan basıncı stabilize' },
        { id: 'solunum', label: 'Solunum', state: 'dengeli', note: 'Kan CO₂ ve pH (7,40) dengede' },
        { id: 'bosaltim', label: 'Boşaltım', state: 'dengeli', note: 'Su-elektrolit süzülmesi normal' },
      ],
      clinicalSummary:
        'Doğru müdahale uygulandı! Beş organ sistemi eş güdümlü çalışarak vücut iç dengesini (homeostazi) yeniden sağladı.',
    };
  }

  const caseDetails: Record<
    ClinicalCaseId,
    { score: number; summary: string; systems: SystemNodeStatus[] }
  > = {
    maraton: {
      score: 64,
      summary:
        'Kas metabolizması yüksek ısı ve CO₂ üretiyor; terleme su kaybını artırırken tüm 5 sistem aşırı yük altında eş güdümle çalışıyor.',
      systems: [
        { id: 'sinir', label: 'Sinir Sistemi', state: 'uyari', note: 'Hipotalamus terleme ve vazodilatasyonu tetikliyor' },
        { id: 'endokrin', label: 'Endokrin', state: 'uyari', note: 'Adrenalin ve ADH yükseldi' },
        { id: 'dolasim', label: 'Dolaşım', state: 'alarm', note: 'Kalp debisi 3 kat arttı (165 atım/dk)' },
        { id: 'solunum', label: 'Solunum', state: 'alarm', note: 'CO₂ atımı için hızlı solunum' },
        { id: 'bosaltim', label: 'Boşaltım', state: 'uyari', note: 'Su korumak için idrar azaltıldı' },
      ],
    },
    susuzluk: {
      score: 48,
      summary:
        'Kan ozmotik basıncı yükseldi, kan hacmi azaldı; hipotalamus susama hissini ve ADH salınımını en üst düzeye çıkardı.',
      systems: [
        { id: 'sinir', label: 'Sinir Sistemi', state: 'alarm', note: 'Hipotalamus susama merkezi alarmda' },
        { id: 'endokrin', label: 'Endokrin', state: 'alarm', note: 'Maksimum ADH & Aldosteron salınımı' },
        { id: 'dolasim', label: 'Dolaşım', state: 'uyari', note: 'Kan hacmi düştü, nabız hızlandı' },
        { id: 'solunum', label: 'Solunum', state: 'dengeli', note: 'Solunum hızı hafif artmış' },
        { id: 'bosaltim', label: 'Boşaltım', state: 'alarm', note: 'Nefron maksimum su geri emilimi yapıyor' },
      ],
    },
    diyabet: {
      score: 42,
      summary:
        'İnsülin yetersizliği nedeniyle glikoz hücrelere giremiyor; hiperglisemi, sık idrara çıkma (glikozüri) ve ketoasidoz riski oluşuyor.',
      systems: [
        { id: 'sinir', label: 'Sinir Sistemi', state: 'uyari', note: 'Halsizlik ve yoğun susama sinyali' },
        { id: 'endokrin', label: 'Endokrin', state: 'alarm', note: 'Pankreas insülin üretemiyor' },
        { id: 'dolasim', label: 'Dolaşım', state: 'alarm', note: 'Kan şekeri > 280 mg/dL, kan yoğun' },
        { id: 'solunum', label: 'Solunum', state: 'uyari', note: 'Asidozu dengelemek için derin solunum' },
        { id: 'bosaltim', label: 'Boşaltım', state: 'alarm', note: 'İdrarda glikoz ve aşırı su kaybı' },
      ],
    },
    hipertansiyon: {
      score: 52,
      summary:
        'Atardamar basıncı sürekli yüksek (165/105 mmHg); kalp kası, damar duvarı ve böbrek glomerulus kılcalları hasar riski taşıyor.',
      systems: [
        { id: 'sinir', label: 'Sinir Sistemi', state: 'uyari', note: 'Baroreseptörler yüksek basınç bildiriyor' },
        { id: 'endokrin', label: 'Endokrin', state: 'uyari', note: 'Renin-Aldosteron dengesi bozuk' },
        { id: 'dolasim', label: 'Dolaşım', state: 'alarm', note: 'Atardamar basıncı kritik yüksek' },
        { id: 'solunum', label: 'Solunum', state: 'dengeli', note: 'Gaz değişimi normal aralıkta' },
        { id: 'bosaltim', label: 'Boşaltım', state: 'alarm', note: 'Glomerulus yüksek basınç altında' },
      ],
    },
  };

  const detail = caseDetails[caseId];
  return {
    caseId,
    caseTitle: titleMap[caseId],
    requiredIntervention: required,
    isStabilized: false,
    homeostasisScorePct: detail.score,
    systems: detail.systems,
    clinicalSummary:
      intervention === 'none'
        ? detail.summary
        : `Seçilen müdahale bu vakanın temel nedenini tam çözmedi. ${detail.summary}`,
  };
}

export function isOrchestraMissionComplete(stabilizedCaseCount: number): boolean {
  return stabilizedCaseCount >= 2;
}
