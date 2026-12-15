import type {
  ContentBlock,
  MaarifApproach,
  MaarifPedagogy,
  MatchingPair,
  QuizQuestion,
  SimulationEngine,
  SimulationSpec,
  SubjectIconType,
  SubjectId,
  SubjectThemeColor,
  TrueFalseCard,
} from '../core/models/curriculum.models';

export interface PlannedSimulationMeta extends SimulationSpec {
  engine: SimulationEngine;
}

export interface TopicMeta {
  id: string;
  unitId: string;
  subjectId: SubjectId;
  order: number;
  title: string;
  summary: string;
  estimatedMinutes: number;
  quizCount: number;
  keyConcepts: string[];
  maarifApproach: MaarifApproach;
  plannedSimulations: PlannedSimulationMeta[];
}

export interface UnitMeta {
  id: string;
  subjectId: SubjectId;
  order: number;
  title: string;
  officialName: string;
  hours: number;
  outcomesRange: string;
  summary: string;
  unitExamQuestionCount: number;
  parollaWordCount: number;
  topics: TopicMeta[];
}

export interface SubjectMeta {
  id: SubjectId;
  title: string;
  grade: number;
  curriculum: string;
  weeklyHours: number;
  totalHours: number;
  themeColor: SubjectThemeColor;
  icon: SubjectIconType;
  description: string;
  maarifPedagogy: MaarifPedagogy;
  units: UnitMeta[];
}

export interface CurriculumIndex {
  schemaVersion: string;
  grade: number;
  curriculum: string;
  subjects: SubjectMeta[];
}

export interface TopicContentData {
  id: string;
  blocks: ContentBlock[];
  questions?: QuizQuestion[];
  matchingPairs?: MatchingPair[];
  trueFalseCards?: TrueFalseCard[];
  isContentReady?: boolean;
}

export type TopicDataLoader = () => Promise<TopicContentData>;

export type TopicLoadResult =
  | {
      status: 'ready';
      topicId: string;
      data: TopicContentData;
    }
  | {
      status: 'preparing';
      topicId: string;
      reason: 'not-authored' | 'load-error';
    };

/**
 * Konu içerik modülleri dinamik import() ile yalnızca ilgili konu açıldığında yüklenir.
 * Yeni bir konu içeriği yazıldığında yalnızca ilgili dersin data/topics/ klasörüne
 * dosya eklenip bu kayıt haritasına bağlanması yeterlidir.
 *
 * Örnek kayıt:
 * 'mat-t3-k1': () => import('./matematik/topics/mat-t3-k1.data').then((m) => m.TOPIC_CONTENT),
 */
export const TOPIC_DATA_LOADERS: Readonly<Partial<Record<string, TopicDataLoader>>> = {
  'mat-t1-k1': () =>
    import('./matematik/tema-1-istatistik.data').then((m) => m.MAT_T1_K1_CONTENT),
  'mat-t1-k2': () =>
    import('./matematik/tema-1-istatistik.data').then((m) => m.MAT_T1_K2_CONTENT),
  'mat-t2-k1': () =>
    import('./matematik/tema-2-geometri.data').then((m) => m.MAT_T2_K1_CONTENT),
  'mat-t2-k2': () =>
    import('./matematik/tema-2-geometri.data').then((m) => m.MAT_T2_K2_CONTENT),
  'mat-t2-k3': () =>
    import('./matematik/tema-2-geometri.data').then((m) => m.MAT_T2_K3_CONTENT),
  'mat-t3-k1': () =>
    import('./matematik/tema-3-trigonometri.data').then((m) => m.MAT_T3_K1_CONTENT),
  'mat-t3-k2': () =>
    import('./matematik/tema-3-trigonometri.data').then((m) => m.MAT_T3_K2_CONTENT),
  'mat-t4-k1': () =>
    import('./matematik/tema-4-ustel-logaritma.data').then((m) => m.MAT_T4_K1_CONTENT),
  'mat-t4-k2': () =>
    import('./matematik/tema-4-ustel-logaritma.data').then((m) => m.MAT_T4_K2_CONTENT),
  'mat-t4-k3': () =>
    import('./matematik/tema-4-ustel-logaritma.data').then((m) => m.MAT_T4_K3_CONTENT),
  'mat-t5-k1': () =>
    import('./matematik/tema-5-bileske-dort-islem.data').then((m) => m.MAT_T5_K1_CONTENT),
  'mat-t5-k2': () =>
    import('./matematik/tema-5-bileske-dort-islem.data').then((m) => m.MAT_T5_K2_CONTENT),
  'fiz-u1-k1': () =>
    import('./fizik/unite-1-kuvvet-hareket.data').then((m) => m.FIZ_U1_K1_CONTENT),
  'fiz-u1-k2': () =>
    import('./fizik/unite-1-kuvvet-hareket.data').then((m) => m.FIZ_U1_K2_CONTENT),
  'fiz-u1-k3': () =>
    import('./fizik/unite-1-kuvvet-hareket.data').then((m) => m.FIZ_U1_K3_CONTENT),
  'fiz-u1-k4': () =>
    import('./fizik/unite-1-kuvvet-hareket.data').then((m) => m.FIZ_U1_K4_CONTENT),
  'fiz-u1-k5': () =>
    import('./fizik/unite-1-kuvvet-hareket.data').then((m) => m.FIZ_U1_K5_CONTENT),
  'fiz-u1-k6': () =>
    import('./fizik/unite-1-kuvvet-hareket.data').then((m) => m.FIZ_U1_K6_CONTENT),
  'fiz-u2-k1': () =>
    import('./fizik/unite-2-elektrik-manyetizma.data').then((m) => m.FIZ_U2_K1_CONTENT),
  'fiz-u2-k2': () =>
    import('./fizik/unite-2-elektrik-manyetizma.data').then((m) => m.FIZ_U2_K2_CONTENT),
  'fiz-u2-k3': () =>
    import('./fizik/unite-2-elektrik-manyetizma.data').then((m) => m.FIZ_U2_K3_CONTENT),
  'fiz-u2-k4': () =>
    import('./fizik/unite-2-elektrik-manyetizma.data').then((m) => m.FIZ_U2_K4_CONTENT),
  'fiz-u3-k1': () =>
    import('./fizik/unite-3-optik.data').then((m) => m.FIZ_U3_K1_CONTENT),
  'fiz-u3-k2': () =>
    import('./fizik/unite-3-optik.data').then((m) => m.FIZ_U3_K2_CONTENT),
  'fiz-u3-k3': () =>
    import('./fizik/unite-3-optik.data').then((m) => m.FIZ_U3_K3_CONTENT),
  'fiz-u3-k4': () =>
    import('./fizik/unite-3-optik.data').then((m) => m.FIZ_U3_K4_CONTENT),
  'kim-t1-k1': () =>
    import('./kimya/tema-1-etkilesim.data').then((m) => m.KIM_T1_K1_CONTENT),
  'kim-t1-k2': () =>
    import('./kimya/tema-1-etkilesim.data').then((m) => m.KIM_T1_K2_CONTENT),
  'kim-t1-k3': () =>
    import('./kimya/tema-1-etkilesim.data').then((m) => m.KIM_T1_K3_CONTENT),
  'kim-t1-k4': () =>
    import('./kimya/tema-1-etkilesim.data').then((m) => m.KIM_T1_K4_CONTENT),
  'kim-t2-k1': () =>
    import('./kimya/tema-2-cesitlilik.data').then((m) => m.KIM_T2_K1_CONTENT),
  'kim-t2-k2': () =>
    import('./kimya/tema-2-cesitlilik.data').then((m) => m.KIM_T2_K2_CONTENT),
  'kim-t2-k3': () =>
    import('./kimya/tema-2-cesitlilik.data').then((m) => m.KIM_T2_K3_CONTENT),
  'kim-t2-k4': () =>
    import('./kimya/tema-2-cesitlilik.data').then((m) => m.KIM_T2_K4_CONTENT),
  'kim-t2-k5': () =>
    import('./kimya/tema-2-cesitlilik.data').then((m) => m.KIM_T2_K5_CONTENT),
  'kim-t3-k1': () =>
    import('./kimya/tema-3-surdurulebilirlik.data').then((m) => m.KIM_T3_K1_CONTENT),
  'kim-t3-k2': () =>
    import('./kimya/tema-3-surdurulebilirlik.data').then((m) => m.KIM_T3_K2_CONTENT),
  'kim-t3-k3': () =>
    import('./kimya/tema-3-surdurulebilirlik.data').then((m) => m.KIM_T3_K3_CONTENT),
  'biyo-t1-k1': () =>
    import('./biyoloji/tema-1-tepki.data').then((m) => m.BIYO_T1_K1_CONTENT),
  'biyo-t1-k2': () =>
    import('./biyoloji/tema-1-tepki.data').then((m) => m.BIYO_T1_K2_CONTENT),
  'biyo-t1-k3': () =>
    import('./biyoloji/tema-1-tepki.data').then((m) => m.BIYO_T1_K3_CONTENT),
  'biyo-t1-k4': () =>
    import('./biyoloji/tema-1-tepki.data').then((m) => m.BIYO_T1_K4_CONTENT),
  'biyo-t1-k5': () =>
    import('./biyoloji/tema-1-tepki.data').then((m) => m.BIYO_T1_K5_CONTENT),
  'biyo-t2-k1': () =>
    import('./biyoloji/tema-2-homeostazi.data').then((m) => m.BIYO_T2_K1_CONTENT),
  'biyo-t2-k2': () =>
    import('./biyoloji/tema-2-homeostazi.data').then((m) => m.BIYO_T2_K2_CONTENT),
  'biyo-t2-k3': () =>
    import('./biyoloji/tema-2-homeostazi.data').then((m) => m.BIYO_T2_K3_CONTENT),
  'biyo-t2-k4': () =>
    import('./biyoloji/tema-2-homeostazi.data').then((m) => m.BIYO_T2_K4_CONTENT),
  'biyo-t2-k5': () =>
    import('./biyoloji/tema-2-homeostazi.data').then((m) => m.BIYO_T2_K5_CONTENT),
  'biyo-t2-k6': () =>
    import('./biyoloji/tema-2-homeostazi.data').then((m) => m.BIYO_T2_K6_CONTENT),
};

export function hasTopicContentLoader(topicId: string): boolean {
  return typeof TOPIC_DATA_LOADERS[topicId] === 'function';
}

export async function loadTopicData(topicId: string): Promise<TopicLoadResult> {
  const loader = TOPIC_DATA_LOADERS[topicId];
  if (!loader) {
    return {
      status: 'preparing',
      topicId,
      reason: 'not-authored',
    };
  }

  try {
    const data = await loader();
    if (!data || !Array.isArray(data.blocks) || data.blocks.length === 0) {
      return {
        status: 'preparing',
        topicId,
        reason: 'not-authored',
      };
    }

    return {
      status: 'ready',
      topicId,
      data,
    };
  } catch {
    return {
      status: 'preparing',
      topicId,
      reason: 'load-error',
    };
  }
}

export const CURRICULUM_INDEX: CurriculumIndex = {
  schemaVersion: '1.0.0',
  grade: 11,
  curriculum: 'Türkiye Yüzyılı Maarif Modeli (TYMM) - 11. Sınıf Sayısal Çekirdek',
  subjects: [
    {
      id: 'matematik',
      title: 'Matematik',
      grade: 11,
      curriculum: 'Türkiye Yüzyılı Maarif Modeli (TYMM)',
      weeklyHours: 6,
      totalHours: 206,
      themeColor: 'blue',
      icon: 'function',
      description:
        'Matematiksel muhakeme, cebirsel-grafiksel temsil geçişleri, varsayım kurma ve gerçek yaşam modellemesi.',
      maarifPedagogy: {
        style:
          'Matematiksel muhakeme, cebirsel-grafiksel temsil geçişleri, varsayım kurma ve gerçek yaşam modellemesi.',
        lessonFlow: [
          'Köprü Kurma (Gerçek Yaşam Problemi)',
          'Keşif ve Temsil (Grafik/Tablo)',
          'Genelleme ve İspat',
          'Uygulama ve Değerlendirme',
        ],
      },
      units: [
        {
          id: 'mat-t1',
          subjectId: 'matematik',
          order: 1,
          title: '1. Tema: İstatistiksel Araştırma Süreci',
          officialName: '1. Tema: İstatistiksel Araştırma Süreci',
          hours: 24,
          outcomesRange: 'MAT.11.1.1 - MAT.11.1.2',
          summary:
            'İki nicel değişkenli verilerin serpme diyagramı ve korelasyon ile çözümlenmesi; istatistiksel çıkarımların eleştirel değerlendirilmesi.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'mat-t1-k1',
              unitId: 'mat-t1',
              subjectId: 'matematik',
              order: 1,
              title: 'İki Nicel Değişkenli Veriler, Serpme Diyagramı ve Korelasyon',
              summary:
                'Gerçek yaşam verileriyle serpme diyagramı oluşturma, bölgelere göre sayım oranı ve korelasyon katsayısı ile doğrusal ilişkiyi yorumlama.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'iki nicel değişken',
                'serpme diyagramı',
                'bölgelere göre sayım oranı',
                'korelasyon katsayısı',
                'pozitif ilişki',
                'negatif ilişki',
                'doğrusal eğilim',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Bir öğrencinin günlük ekran süresi arttıkça uyku süresi azalıyor mu? İki ölçüm arasındaki ilişkiyi sayısal olarak nasıl kanıtlarız?',
                skillFocus:
                  'Gerçek yaşam verisi toplama, serpme diyagramı oluşturma, korelasyon yönünü ve gücünü yorumlama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-serpme-korelasyon',
                  title: 'Serpme Diyagramı ve Canlı Korelasyon (r) Laboratuvarı',
                  engine: 'canvas',
                  controls: [
                    'Grafiğe nokta ekle/sürükle',
                    'Aykırı değer ekle',
                    'Bölgelere göre sayım çizgileri',
                  ],
                  visuals:
                    'Noktalar sürüklendikçe canlı güncellenen korelasyon katsayısı (r) ve en iyi uyum eğilim çizgisi.',
                },
              ],
            },
            {
              id: 'mat-t1-k2',
              unitId: 'mat-t1',
              subjectId: 'matematik',
              order: 2,
              title: 'Başkaları Tarafından Oluşturulan İstatistiksel Sonuçları Eleştirel İnceleme',
              summary:
                'İlişkililik ile nedensellik farkını ayırt etme, örneklem yanlılığı ve eksen manipülasyonu içeren yanıltıcı grafikleri tespit etme.',
              estimatedMinutes: 25,
              quizCount: 12,
              keyConcepts: [
                'ilişkililik',
                'nedensellik',
                'yanıltıcı grafik',
                'örneklem yanlılığı',
                'istatistiksel çıkarım',
                'çürütme',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Dondurma satışları arttığında boğulma vakaları da artıyor; o halde dondurma boğulmaya mı sebep olur?',
                skillFocus:
                  'İlişkililik ile nedensellik farkını ayırt etme, haber/medya grafiklerindeki istatistiksel hataları çürütme veya kabul etme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-grafik-dedektifi',
                  title: 'Yanıltıcı Grafik ve Nedensellik Dedektifi',
                  engine: 'svg',
                  controls: [
                    'Y ekseni başlangıç noktası kaydırıcısı',
                    'Örneklem boyutu seçici',
                    'Üçüncü gizli değişken anahtarı',
                  ],
                  visuals:
                    'Aynı verinin eksen manipülasyonuyla nasıl farklı göründüğünü gösteren karşılaştırmalı grafik.',
                },
              ],
            },
          ],
        },
        {
          id: 'mat-t2',
          subjectId: 'matematik',
          order: 2,
          title: '2. Tema: Geometrik Şekiller',
          officialName: '2. Tema: Geometrik Şekiller',
          hours: 62,
          outcomesRange: 'MAT.11.2.1 - MAT.11.2.5',
          summary:
            'Üçgensel ayrıştırma ve varsayım kurma yoluyla dörtgenler, özel dörtgen hiyerarşisi ve çokgen özelliklerinin ispatı.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'mat-t2-k1',
              unitId: 'mat-t2',
              subjectId: 'matematik',
              order: 1,
              title: 'Dörtgenlerin Açı, Kenar, Köşegen, Simetri ve Alan Özellikleri',
              summary:
                'Üçgen özelliklerinden hareketle dörtgenlerde açı, köşegen, Varignon paralelkenarı ve sinüslü alan bağıntılarının kanıtlanması.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'dörtgen',
                'köşegen',
                'iç açılar toplamı',
                'simetri ekseni',
                'üçgensel bölgeye ayırma',
                'benzerlik',
                'alan bağıntısı',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Üçgenlerde bildiğimiz açı ve alan kurallarını kullanarak herhangi bir dörtgenin alanını köşegenlerden nasıl türetebiliriz?',
                skillFocus:
                  'Üçgen özelliklerinden varsayım oluşturarak dörtgen teoremlerini ispatlama ve doğrulama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-dortgen-ispat',
                  title: 'Dinamik Dörtgen ve Köşegen Alan Stüdyosu',
                  engine: 'svg',
                  controls: [
                    'Sürüklenebilir 4 köşe',
                    'Köşegen açısını göster',
                    'Orta noktaları birleştir (Varignon paralelkenarı)',
                  ],
                  visuals:
                    'Köşeler değiştikçe iç açı toplamının 360° sabit kalması ve köşegen çarpımı-sinüs alan ilişkisinin canlı doğrulaması.',
                },
              ],
            },
            {
              id: 'mat-t2-k2',
              unitId: 'mat-t2',
              subjectId: 'matematik',
              order: 2,
              title: 'Özel Dörtgenler ve Aralarındaki Hiyerarşik İlişkiler',
              summary:
                'Yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen, kare ve deltoidin kenar, açı ve köşegen ölçütlerine göre kapsama ilişkileri.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'yamuk',
                'paralelkenar',
                'eşkenar dörtgen',
                'dikdörtgen',
                'kare',
                'deltoid',
                'hiyerarşik sınıflandırma',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Her kare bir dikdörtgen ve aynı zamanda bir eşkenar dörtgen midir? Şekiller arasındaki aile ağacını nasıl kurarız?',
                skillFocus:
                  'Kenar, açı, köşegen ve simetri ölçütlerine göre özel dörtgenler arasında hiyerarşik/nedensel yapı kurma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-ozel-dortgen-agaci',
                  title: 'Özel Dörtgen Dönüşüm ve Hiyerarşi Tahtası',
                  engine: 'svg',
                  controls: [
                    'Kısıtlama anahtarları (Karşılıklı kenar paralel, Açılar 90°, Kenarlar eşit)',
                    'Köşegen dikliği/eşitliği',
                  ],
                  visuals:
                    'Kısıtlamalar açıldıkça genel dörtgenin yamuk -> paralelkenar -> dikdörtgen/eşkenar dörtgen -> kareye canlı dönüşümü.',
                },
              ],
            },
            {
              id: 'mat-t2-k3',
              unitId: 'mat-t2',
              subjectId: 'matematik',
              order: 3,
              title: 'Çokgenlerin Sınıflandırılması (İçbükey / Dışbükey) ve Çokgen Problemleri',
              summary:
                'İçbükey ve dışbükey çokgenlerin ayırt edilmesi, üçgenleme ile iç/dış açı toplamlarının ve düzgün çokgen alanlarının hesaplanması.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'dışbükey çokgen',
                'içbükey çokgen',
                'düzgün çokgen',
                'köşegen sayısı',
                'dış açı',
                'çokgen alanı',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Bal arıları petek yapımında neden kare ya da beşgen yerine düzgün altıgen tercih eder?',
                skillFocus:
                  'Çokgenleri ölçütlere göre sınıflandırma, üçgenlere ayırarak açı ve alan genellemelerine ulaşma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-cokgen-ucgenleme',
                  title: 'Çokgen Üçgenleme ve İçbükey/Dışbükey Analizörü',
                  engine: 'svg',
                  controls: [
                    'Kenar sayısı (n: 3-12)',
                    'Serbest köşe sürükleme',
                    'Düzgün çokgen kilidi',
                  ],
                  visuals:
                    'Bir köşeden çizilen (n-3) köşegenle oluşan (n-2) üçgen animasyonu ve içbükeylik tespiti.',
                },
              ],
            },
          ],
        },
        {
          id: 'mat-t3',
          subjectId: 'matematik',
          order: 3,
          title: '3. Tema: Nicelikler ve Değişimler (1) - Trigonometrik Fonksiyonlar',
          officialName: '3. Tema: Nicelikler ve Değişimler (1) - Trigonometrik Fonksiyonlar',
          hours: 42,
          outcomesRange: 'MAT.11.3.1 - MAT.11.3.2',
          summary:
            'Birim çember temelli trigonometrik referans fonksiyonlar, grafiksel dönüşümler ve periyodik denklem çözümleri.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'mat-t3-k1',
              unitId: 'mat-t3',
              subjectId: 'matematik',
              order: 1,
              title: 'Trigonometrik Referans Fonksiyonlar, Nitel Özellikleri ve Dönüşümleri',
              summary:
                'sin, cos, tan ve cot referans fonksiyonlarının birim çember üzerindeki anlamı, periyot-genlik analizi ve öteleme/ölçekleme dönüşümleri.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'referans fonksiyon',
                'sinüs',
                'kosinüs',
                'tanjant',
                'kotanjant',
                'periyot',
                'genlik',
                'tanım kümesi',
                'görüntü kümesi',
                'öteleme',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Dönme dolaptaki bir kabinin yerden yüksekliği zamana göre nasıl bir grafik çizer?',
                skillFocus:
                  'sin(x), cos(x), tan(x), cot(x) referans fonksiyonlarını tanıma ve g(x) = k·f(mx ± r) ± s dönüşümlerinin grafiksel-cebirsel etkisini muhakeme etme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-birim-cember-dalga',
                  title: 'Birim Çember ve Trigonometrik Dönüşüm Stüdyosu',
                  engine: 'svg',
                  controls: [
                    'Fonksiyon seçici (sin/cos/tan/cot)',
                    'k, m, r, s dönüşüm sürgüleri',
                    'Açı animasyonu',
                  ],
                  visuals:
                    'Birim çemberdeki hareketle eşzamanlı çizilen referans ve dönüştürülmüş trigonometrik grafikler, periyot ve asimptot çizgileri.',
                },
              ],
            },
            {
              id: 'mat-t3-k2',
              unitId: 'mat-t3',
              subjectId: 'matematik',
              order: 2,
              title: 'Trigonometrik Denklemler ve Problem Çözme',
              summary:
                'Periyodik olayları modelleyen trigonometrik denklemlerin çözüm kümelerinin bulunması ve birim çember ile doğrulanması.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'trigonometrik denklem',
                'çözüm kümesi',
                'esas ölçü',
                'periyodik çözüm',
                'grafiksel doğrulama',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Gelgit yüksekliğinin yılın hangi günlerinde liman girişi için güvenli seviyede olacağını nasıl hesaplarız?',
                skillFocus:
                  'Trigonometrik fonksiyonlarla modellenen gerçek yaşam problemlerinde denklem çözme ve kökleri grafik üzerinde doğrulama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-trigo-denklem',
                  title: 'Trigonometrik Denklem Kök Bulucu',
                  engine: 'canvas',
                  controls: [
                    'Hedef y = c yatay çizgi sürgüsü',
                    'Çözüm aralığı [0, 2π] veya [-2π, 2π]',
                  ],
                  visuals:
                    'Yatay doğrunun dalga grafiğini kestiği tüm periyodik kök noktalarının hem grafikte hem birim çemberde eşzamanlı işaretlenmesi.',
                },
              ],
            },
          ],
        },
        {
          id: 'mat-t4',
          subjectId: 'matematik',
          order: 4,
          title: '3. Tema: Nicelikler ve Değişimler (2) - Üstel ve Logaritmik Fonksiyonlar',
          officialName: '3. Tema: Nicelikler ve Değişimler (2) - Üstel ve Logaritmik Fonksiyonlar',
          hours: 42,
          outcomesRange: 'MAT.11.3.3 - MAT.11.3.6',
          summary:
            'Üstel büyüme-azalma modelleri, ters fonksiyon ilişkisiyle logaritmik fonksiyon ve üstel-logaritmik denklem/eşitsizlik çözümleri.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'mat-t4-k1',
              unitId: 'mat-t4',
              subjectId: 'matematik',
              order: 1,
              title: 'Üstel Referans Fonksiyonlar ve Nitel Özellikleri',
              summary:
                'a^x ve e^x üstel fonksiyonlarının artanlık-azalanlık, bire birlik ve yatay asimptot özelliklerinin dönüşümlerle incelenmesi.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'üstel fonksiyon',
                'büyüme',
                'azalma',
                'yatay asimptot',
                'bire birlik',
                'örtenlik',
                'Euler sayısı (e)',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Bir bakteri kültürü her saatte ikiye katlanırken, radyoaktif bir izotopun yarılanma süreci nasıl modellenir?',
                skillFocus:
                  'f(x) = a^x referans fonksiyonu ve g(x) = k·f(mx ± r) ± s dönüşümlerinin nitel özelliklerini (işaret, artanlık-azalanlık, sıfırları) genelleme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-ustel-lab',
                  title: 'Üstel Büyüme-Azalma ve Dönüşüm Laboratuvarı',
                  engine: 'canvas',
                  controls: [
                    'Taban (a) sürgüsü (0 < a < 1 ve a > 1)',
                    'e tabanı kısayolu',
                    'k, m, r, s sürgüleri',
                  ],
                  visuals:
                    'Canlı üstel eğri, yatay asimptot çizgisi ve bakteri/radyoaktif bozunma gerçek yaşam sayacı.',
                },
              ],
            },
            {
              id: 'mat-t4-k2',
              unitId: 'mat-t4',
              subjectId: 'matematik',
              order: 2,
              title: 'Üstel Fonksiyonun Tersi: Logaritmik Fonksiyon ve İşlem Özellikleri',
              summary:
                'y = x doğrusuna göre simetri üzerinden logaritmik fonksiyonun tanımlanması, doğal/onluk logaritma ve taban değiştirme kuralları.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'logaritma',
                'ters fonksiyon',
                'doğal logaritma (ln)',
                'onluk logaritma',
                'düşey asimptot',
                'taban değiştirme',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Deprem büyüklüklerini (Richter) ve ses şiddetini (Desibel) ölçerken neden doğrusal değil logaritmik ölçek kullanılır?',
                skillFocus:
                  'Üstel fonksiyonun tersinden logaritmik fonksiyona ulaşma, y=x simetrisini inceleme ve logaritma işlem özelliklerini doğrulama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-ustel-log-ayna',
                  title: 'Üstel-Logaritma (y = x) Ayna Simetrisi ve Ölçek Labı',
                  engine: 'canvas',
                  controls: [
                    'Taban (a) sürgüsü',
                    'y = x katlama animasyonu',
                    'Richter/pH gerçek yaşam ölçeği',
                  ],
                  visuals:
                    'a^x ve log_a(x) grafiklerinin y=x doğrusuna göre katlanarak üst üste binmesi.',
                },
              ],
            },
            {
              id: 'mat-t4-k3',
              unitId: 'mat-t4',
              subjectId: 'matematik',
              order: 3,
              title: 'Üstel ve Logaritmik Denklem ve Eşitsizlikler',
              summary:
                'Tanım aralığı kısıtları ve taban değerine (a > 1 veya 0 < a < 1) bağlı eşitsizlik yönü gözetilerek denklem/eşitsizlik çözümü.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'üstel denklem',
                'logaritmik denklem',
                'tanım kümesi kısıtı',
                'eşitsizlik yönü',
                'gerçek yaşam modelleme',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Belirli bir oranda büyüyen bir yatırımın veya popülasyonun hedef değere ne zaman ulaşacağını nasıl buluruz?',
                skillFocus:
                  'Tanım kümesi koşullarını gözeterek üstel ve logaritmik denklem/eşitsizlik çözme ve grafikle doğrulama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-log-esitsizlik',
                  title: 'Logaritmik Eşitsizlik ve Tanım Aralığı Görselleştiricisi',
                  engine: 'canvas',
                  controls: [
                    'Taban seçimi (a > 1 vs 0 < a < 1)',
                    'Eşitsizlik sınırı',
                  ],
                  visuals:
                    "Taban 1'den küçük olduğunda eşitsizliğin neden yön değiştirdiğini gösteren renkli çözüm bölgesi.",
                },
              ],
            },
          ],
        },
        {
          id: 'mat-t5',
          subjectId: 'matematik',
          order: 5,
          title: '3. Tema: Nicelikler ve Değişimler (3) - Bileşke Fonksiyon ve Dört İşlem',
          officialName: '3. Tema: Nicelikler ve Değişimler (3) - Bileşke Fonksiyon ve Dört İşlem',
          hours: 36,
          outcomesRange: 'MAT.11.3.7 - MAT.11.3.8',
          summary:
            'Fonksiyonların bileşkesi (f∘g ve g∘f) ile fonksiyonlarda dört işlemin tanım kümesi ve grafiksel temsillerinin incelenmesi.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'mat-t5-k1',
              unitId: 'mat-t5',
              subjectId: 'matematik',
              order: 1,
              title: 'Fonksiyonların Bileşkesi ve Nitel Özellikleri',
              summary:
                'Ardışık fonksiyon uygulamalarının cebirsel ve grafiksel analizi; teklik-çiftlik, artanlık-azalanlık ve uç değer davranışlarının ispatı.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'bileşke fonksiyon',
                'fog(x)',
                'gof(x)',
                'artanlık-azalanlık',
                'maksimum-minimum',
                'teklik-çiftlik',
                'sıfırlar',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Bir mağazada önce %20 indirim yapıp sonra 100 TL kupon düşmekle, önce kupon düşüp sonra indirim yapmak aynı sonucu verir mi?',
                skillFocus:
                  'Bileşke fonksiyonların bileşenlerini cebirsel/grafiksel belirleme, değişme özelliğinin olmamasını ve nitel özellik değişimlerini ispatlama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-bileske-makinesi',
                  title: 'İki Aşamalı Fonksiyon Bileşke Makinesi (f∘g vs g∘f)',
                  engine: 'canvas',
                  controls: [
                    'f(x) ve g(x) kural seçici',
                    'Giriş değeri (x) kaydırıcısı',
                    'Sırayı değiştir (f∘g / g∘f)',
                  ],
                  visuals:
                    'x değerinin önce g makinesinden sonra f makinesinden geçiş animasyonu ve iki bileşke grafiğinin üst üste kıyaslanması.',
                },
              ],
            },
            {
              id: 'mat-t5-k2',
              unitId: 'mat-t5',
              subjectId: 'matematik',
              order: 2,
              title: 'Fonksiyonlarda Dört İşlem',
              summary:
                'İki fonksiyonun ortak tanım kümesi üzerinde toplama, çıkarma, çarpma ve payda sıfırı hariç bölme işlemlerinin grafikle birleştirilmesi.',
              estimatedMinutes: 25,
              quizCount: 12,
              keyConcepts: [
                'fonksiyonlarda toplama',
                'çıkarma',
                'çarpma',
                'bölme',
                'ortak tanım kümesi',
                'payda sıfırı',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Bir işletmenin gelir fonksiyonundan maliyet fonksiyonunu çıkararak kâr fonksiyonunun grafiğini nasıl elde ederiz?',
                skillFocus:
                  'Dört işlemin yapılabilme koşullarını (tanım kümelerinin kesişimi) inceleme ve işlemleri grafik üzerinde noktasal birleştirme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-mat-fonksiyon-dort-islem',
                  title: 'Grafiksel Fonksiyon Birleştirici (f ± g, f·g, f/g)',
                  engine: 'canvas',
                  controls: ['İşlem seçici (+, -, ×, ÷)', 'x dikey tarama çubuğu'],
                  visuals:
                    'Seçilen her x noktasında f(x) ve g(x) yüksekliklerinin canlı toplanıp/çarpılıp yeni grafiği çizmesi; g(x)=0 noktalarında bölme tanımsızlığı uyarısı.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'fizik',
      title: 'Fizik',
      grade: 11,
      curriculum: 'Türkiye Yüzyılı Maarif Modeli (TYMM)',
      weeklyHours: 4,
      totalHours: 138,
      themeColor: 'indigo',
      icon: 'atom',
      description:
        'Tümevarımsal akıl yürütme, bilimsel model oluşturma, serbest cisim diyagramları ve deneysel kanıtla matematiksel modele ulaşma.',
      maarifPedagogy: {
        style:
          'Tümevarımsal akıl yürütme, bilimsel model oluşturma, serbest cisim diyagramları ve deneysel kanıtla matematiksel modele ulaşma.',
        lessonFlow: [
          'Günlük Hayat Olayı (Köprü Kurma)',
          'Gözlem ve Değişken Analizi',
          'Matematiksel ve Görsel Modelleme',
          'Teknoloji ve Mühendislik Uygulaması',
        ],
      },
      units: [
        {
          id: 'fiz-u1',
          subjectId: 'fizik',
          order: 1,
          title: '1. Ünite: Kuvvet ve Hareket',
          officialName: '1. Ünite: Kuvvet ve Hareket',
          hours: 54,
          outcomesRange: 'FİZ.11.1.1 - FİZ.11.1.12',
          summary:
            'Serbest düşme, iki boyutta sabit ivmeli hareket, Newton yasaları, sürtünme, limit hız ve düzgün çembersel hareketin kuvvet-ivme analizi.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'fiz-u1-k1',
              unitId: 'fiz-u1',
              subjectId: 'fizik',
              order: 1,
              title: 'Serbest Düşme',
              summary:
                'Hava direncinin ihmal edildiği ortamda yer çekimi ivmesiyle düşen cisimlerin konum-zaman ve hız-zaman grafiklerinin modellenmesi.',
              estimatedMinutes: 25,
              quizCount: 12,
              keyConcepts: [
                'serbest düşme',
                'yer çekimi ivmesi',
                'hız-zaman grafiği',
                'konum-zaman grafiği',
                'hava direnci ihmali',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Havası boşaltılmış bir tüpte bir kuş tüyü ile bir bowling topu aynı anda bırakılırsa hangisi yere önce düşer?',
                skillFocus:
                  'Düşen cisimleri gözlemleyerek ivme ve hız değişimi arasındaki ilişkiden tümevarımsal genellemeye ulaşma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-serbest-dusme',
                  title: 'Vakum Odası Serbest Düşme ve Grafik Laboratuvarı',
                  engine: 'canvas',
                  controls: [
                    'Bırakma yüksekliği (h)',
                    'Ortam (Dünya/Ay/Mars)',
                    'Vakum / Hava ortamı anahtarı',
                  ],
                  visuals:
                    'Eşzamanlı düşen tüy ve metal küre animasyonu + canlı v-t ve x-t grafikleri.',
                },
              ],
            },
            {
              id: 'fiz-u1-k2',
              unitId: 'fiz-u1',
              subjectId: 'fizik',
              order: 2,
              title: 'İki Boyutta Sabit İvmeli Hareket',
              summary:
                'Atış hareketlerinin sabit yatay hız ve ivmeli düşey hız bileşenlerine ayrılarak menzil, maksimum yükseklik ve uçuş süresinin analizi.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'iki boyutta hareket',
                'yatay bileşen',
                'düşey bileşen',
                'trigonometrik bileşenler',
                'yörünge',
                'menzil',
                'uçuş süresi',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Yatay fırlatılan bir top ile aynı yükseklikten serbest bırakılan özdeş top neden yere aynı anda çarpar?',
                skillFocus:
                  'Hareketi birbirinden bağımsız yatay (sabit hızlı) ve düşey (sabit ivmeli) bileşenlere ayırarak analiz etme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-iki-boyut-hareket',
                  title: 'İki Boyutta Hareket Bileşen Poligonu',
                  engine: 'canvas',
                  controls: [
                    'İlk hız (v0)',
                    'Atış açısı (0° - 90°)',
                    'Başlangıç yüksekliği',
                    'Vektör bileşenlerini göster',
                  ],
                  visuals:
                    'Hareket boyunca sabit kalan Vx ve değişen Vy hız okları, anlık konum izleri ve maksimum yükseklik/menzil verileri.',
                },
              ],
            },
            {
              id: 'fiz-u1-k3',
              unitId: 'fiz-u1',
              subjectId: 'fizik',
              order: 3,
              title: "Newton'ın Hareket Yasaları ve Serbest Cisim Diyagramı",
              summary:
                'Eylemsizlik, temel yasa ve etki-tepki çiftlerinin serbest cisim diyagramlarıyla çizilmesi ve sistem ivmesinin belirlenmesi.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'eylemsizlik',
                'bileşke kuvvet',
                'ivme',
                'etki-tepki kuvvetleri',
                'serbest cisim diyagramı',
                'normal kuvvet',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Etki ve tepki kuvvetleri eşit büyüklükte ve zıt yönlü ise cisimler nasıl harekete geçebiliyor?',
                skillFocus:
                  'Farklı sistemlerdeki kuvvetleri serbest cisim diyagramıyla gösterme ve net kuvvet-ivme ilişkisini kurma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-newton-scd',
                  title: 'Serbest Cisim Diyagramı ve Newton Dinamik Tezgahı',
                  engine: 'svg',
                  controls: [
                    'Kütle (m1, m2)',
                    'Eğik düzlem açısı',
                    'Uygulanan kuvvet (F)',
                    'Kuvvet okları katmanı',
                  ],
                  visuals:
                    'Düzlem ve makaralı sistemlerde tüm kuvvet vektörlerinin (G, N, T, F) canlı çizimi ve ivme ölçer.',
                },
              ],
            },
            {
              id: 'fiz-u1-k4',
              unitId: 'fiz-u1',
              subjectId: 'fizik',
              order: 4,
              title: 'Sürtünme Kuvveti',
              summary:
                'Statik ve kinetik sürtünme kuvvetlerinin yüzey özelliklerine ve normal kuvvete bağlılığının grafiksel olarak incelenmesi.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'sürtünme kuvveti',
                'statik sürtünme',
                'kinetik sürtünme',
                'sürtünme katsayısı',
                'yüzey tepki kuvveti',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Ağır bir dolabı ilk kez yerinden oynatmak neden onu kaydırmaya devam ettirmekten daha zordur?',
                skillFocus:
                  'Statik ve kinetik sürtünmeyi deneysel verilerle karşılaştırma ve sürtünme-uygulanan kuvvet grafiğini yorumlama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-surtunme',
                  title: 'Statik-Kinetik Sürtünme Kuvveti Grafiği Labı',
                  engine: 'canvas',
                  controls: [
                    'Yüzey türü (Buz/Ahşap/Kauçuk)',
                    'Cismin kütlesi',
                    'İtme kuvveti sürgüsü',
                  ],
                  visuals:
                    'Uygulanan kuvvet arttıkça statik sürtünmenin tepe yapıp kırıldığı ve sabit kinetik sürtünmeye düştüğü canlı grafik.',
                },
              ],
            },
            {
              id: 'fiz-u1-k5',
              unitId: 'fiz-u1',
              subjectId: 'fizik',
              order: 5,
              title: 'Limit Hız',
              summary:
                'Akışkan ortamda hareket eden cisimlere etki eden direnç kuvvetinin ağırlığa eşitlenmesiyle oluşan limit hızın değişken analizi.',
              estimatedMinutes: 25,
              quizCount: 12,
              keyConcepts: [
                'limit hız',
                'hava direnci',
                'kesit alanı',
                'sürüklenme katsayısı',
                'dengelenmiş kuvvetler',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Kilometrelerce yükseklikten düşen yağmur damlaları neden başımıza bir mermi gibi çarpmaz?',
                skillFocus:
                  'Akışkan direncinin ağırlığa eşitlendiği anı analiz ederek kesit alanı, kütle ve ortam yoğunluğunun limit hıza etkisini yorumlama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-limit-hiz',
                  title: 'Paraşütçü Limit Hız Simülatörü',
                  engine: 'canvas',
                  controls: [
                    'Paraşüt aç/kapa butonu',
                    'Cismin kütlesi',
                    'Kesit alanı (A)',
                    'Hava yoğunluğu',
                  ],
                  visuals:
                    'Aşağı yönlü ağırlık (mg) ile büyüyen hava direnci (Fd) vektörlerinin eşitlenmesi ve hız-zaman grafiğinin yataylaşması.',
                },
              ],
            },
            {
              id: 'fiz-u1-k6',
              unitId: 'fiz-u1',
              subjectId: 'fizik',
              order: 6,
              title: 'Çembersel Hareket',
              summary:
                'Periyot, frekans, çizgisel-açısal hız, merkezcil ivme ve merkezcil kuvvet kavramlarıyla güvenli viraj ve dönen sistem analizi.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'düzgün çembersel hareket',
                'periyot',
                'frekans',
                'çizgisel sürat',
                'çizgisel hız',
                'açısal hız',
                'merkezcil ivme',
                'merkezcil kuvvet',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Sabit süratle virajı dönen bir arabanın hızı sabit midir, ivmesi sıfır mıdır?',
                skillFocus:
                  'Çizgisel hız, açısal hız, merkezcil ivme ve merkezcil kuvvet arasındaki ilişkileri kurma; güvenli viraj ve dönme uygulamalarını analiz etme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-cembersel',
                  title: 'Düzgün Çembersel Hareket ve Viraj Laboratuvarı',
                  engine: 'svg',
                  controls: [
                    'Yarıçap (r)',
                    'Açısal hız (ω)',
                    'Kütle (m)',
                    'İpi kes / Serbest bırak butonu',
                  ],
                  visuals:
                    'Daima teğet çizgisel hız vektörü, merkeze yönelik ivme/kuvvet vektörü ve ip kesildiğinde teğet doğrultuda fırlama animasyonu.',
                },
              ],
            },
          ],
        },
        {
          id: 'fiz-u2',
          subjectId: 'fizik',
          order: 2,
          title: '2. Ünite: Elektrik ve Manyetizma',
          officialName: '2. Ünite: Elektrik ve Manyetizma',
          hours: 48,
          outcomesRange: 'FİZ.11.2.1 - FİZ.11.2.11',
          summary:
            'Elektrik alan ve Faraday kafesinden elektromanyetik kuvvet, elektrik motoru, indüksiyon akımı, AC ve transformatör teknolojilerine uzanan süreç.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'fiz-u2-k1',
              unitId: 'fiz-u2',
              subjectId: 'fizik',
              order: 1,
              title: 'Elektriksel Kuvvet, Elektriksel Alan ve Faraday Kafesi',
              summary:
                'Coulomb yasası ile yükler arası etkileşim, elektrik alan çizgileri ve iletken kabuklarda elektrostatik koruma ilkesi.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'Coulomb kuvveti',
                'elektrik alan',
                'elektrik alan çizgileri',
                'deneme yükü',
                'Faraday kafesi',
                'elektrostatik koruma',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Yıldırım düşen bir uçağın veya otomobilin içindeki yolcular neden elektrik çarpmasından korunur?',
                skillFocus:
                  'Yükler arası etkileşimin matematiksel modelini kurma, alan çizgilerini yorumlama ve Faraday kafesi teknolojilerini araştırma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-elektrik-alan-faraday',
                  title: 'Elektrik Alan Haritası ve Faraday Kafesi Testi',
                  engine: 'canvas',
                  controls: [
                    'Pozitif/Negatif yük ekle-sürükle',
                    'Alan sensörü',
                    'İletken kafes modu',
                  ],
                  visuals:
                    'Dinamik alan vektör okları, bileşke kuvvet hesaplayıcı ve iletken kafes içinde elektrik alanın sıfırlanması.',
                },
              ],
            },
            {
              id: 'fiz-u2-k2',
              unitId: 'fiz-u2',
              subjectId: 'fizik',
              order: 2,
              title: 'Manyetik Alan, Manyetik Kuvvet ve Elektrik Motoru',
              summary:
                'Akım geçen düz tel ve bobinin oluşturduğu manyetik alan, sağ el kuralı ve manyetik torkla çalışan elektrik motorları.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'manyetik alan',
                'akım geçen düz tel',
                'akım makarası (bobin)',
                'elektromıknatıs',
                'manyetik kuvvet',
                'sağ el kuralı',
                'elektrik motoru',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Elektrikli otomobillerde bataryadaki elektrik enerjisi tekerlekleri döndüren harekete nasıl dönüşür?',
                skillFocus:
                  'Akım geçen tel ve makaranın manyetik alanını modelleme, elektromıknatıs ve elektrik motorunun çalışma ilkesini açıklama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-manyetik-motor',
                  title: 'Elektromıknatıs ve Basit Elektrik Motoru Laboratuvarı',
                  engine: 'canvas',
                  controls: [
                    'Akım şiddeti ve yönü',
                    'Bobin sarım sayısı',
                    'Manyetik kutup yönü',
                  ],
                  visuals:
                    'Düz tel çevresinde pusula sapması, bobin kutuplaşması ve manyetik torkla dönen motor çerçevesi.',
                },
              ],
            },
            {
              id: 'fiz-u2-k3',
              unitId: 'fiz-u2',
              subjectId: 'fizik',
              order: 3,
              title: 'İndüksiyon Akımı, Jeneratörler ve Alternatif Akım',
              summary:
                'Faraday ve Lenz yasalarıyla manyetik akı değişiminden indüksiyon emk üretimi, jeneratörler ve sinüzoidal alternatif akım.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'manyetik akı',
                'indüksiyon emk',
                'indüksiyon akımı',
                'Lenz yasası',
                'jeneratör',
                'alternatif akım (AC)',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Hidroelektrik veya rüzgar santrallerinde su ve rüzgarın hareketi nasıl evlerimizdeki elektriğe dönüşür?',
                skillFocus:
                  'Manyetik akı değişimini etkileyen değişkenleri deneyerek indüksiyon gerilimi, elektrik motoru-jeneratör tersinirliği ve AC ilişkisini kurma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-induksiyon-ac',
                  title: 'Faraday İndüksiyon Bobini ve AC Jeneratör',
                  engine: 'canvas',
                  controls: [
                    'Mıknatıs hızı / Sürükleme',
                    'Sarım sayısı (N)',
                    'Türbin dönüş hızı',
                  ],
                  visuals:
                    'Akı değişimine göre sapan galvanometre, yanan ampul ve eşzamanlı sinüzoidal alternatif akım grafiği.',
                },
              ],
            },
            {
              id: 'fiz-u2-k4',
              unitId: 'fiz-u2',
              subjectId: 'fizik',
              order: 4,
              title: 'Transformatörler',
              summary:
                'Primer ve sekonder sarım sayılarına göre alternatif gerilimin yükseltilip alçaltılması ve uzun mesafeli güç iletimindeki verimlilik.',
              estimatedMinutes: 25,
              quizCount: 12,
              keyConcepts: [
                'transformatör',
                'primer bobin',
                'sekonder bobin',
                'yükseltici transformatör',
                'alçaltıcı transformatör',
                'enerji iletimi',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Santrallerde üretilen elektrik şehirler arası kablolarda neden çok yüksek gerilimle taşınır, sonra telefon şarj adaptöründe 5 volta düşürülür?',
                skillFocus:
                  'Transformatörlerin yapısını, sarım sayısı-gerilim ilişkisini ve enerji iletimindeki kayıpları azaltma rolünü analiz etme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-transformator',
                  title: 'Transformatör ve Güç İletim Hattı Tezgahı',
                  engine: 'svg',
                  controls: [
                    'Primer sarım (Np)',
                    'Sekonder sarım (Ns)',
                    'AC / DC giriş anahtarı',
                  ],
                  visuals:
                    'Çekirdek içindeki değişen manyetik akı çizgileri, çıkış voltmetresi ve DC verildiğinde transformatörün neden çalışmadığının gösterimi.',
                },
              ],
            },
          ],
        },
        {
          id: 'fiz-u3',
          subjectId: 'fizik',
          order: 3,
          title: '3. Ünite: Optik',
          officialName: '3. Ünite: Optik',
          hours: 36,
          outcomesRange: 'FİZ.11.3.1 - FİZ.11.3.10',
          summary:
            'Aydınlanma fotometrisi, düzlem/küresel aynalarda yansıma, Snell kırılma yasası, fiber optik tam yansıma, prizmalar ve merceklerde görüntü.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'fiz-u3-k1',
              unitId: 'fiz-u3',
              subjectId: 'fizik',
              order: 1,
              title: 'Işık Şiddeti, Işık Akısı ve Aydınlanma',
              summary:
                'Candela, lümen ve lüks birimlerinin ayrımı; uzaklık ve gelme açısına bağlı yüzey aydınlanma şiddeti hesaplamaları.',
              estimatedMinutes: 25,
              quizCount: 12,
              keyConcepts: [
                'ışık şiddeti (candela)',
                'ışık akısı (lümen)',
                'aydınlanma şiddeti (lüks)',
                'noktasal kaynak',
                'gelme açısı',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Aynı lambayı çalışma masasına yaklaştırdığımızda veya eğik tuttuğumuzda kağıdın parlaklığı neden değişir?',
                skillFocus:
                  'Işık şiddeti, akı ve aydınlanma kavramlarını ayırt etme; mesafe ve açının aydınlanmaya etkisini modelleme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-aydinlanma',
                  title: 'Lüksmetre ve Aydınlanma Şiddeti Stüdyosu',
                  engine: 'svg',
                  controls: ['Işık şiddeti (I)', 'Mesafe (d)', 'Yüzey eğim açısı (θ)'],
                  visuals:
                    'Yüzeye düşen ışık ışın yoğunluğu ve canlı lüksmetre göstergesi (E = I·cosθ / d²).',
                },
              ],
            },
            {
              id: 'fiz-u3-k2',
              unitId: 'fiz-u3',
              subjectId: 'fizik',
              order: 2,
              title: 'Düzlem ve Küresel Aynalar',
              summary:
                'Yansıma yasaları, görüş alanı ve çukur/tümsek aynalarda özel ışın çizimleriyle gerçek-sanal görüntü özelliklerinin analizi.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'yansıma yasaları',
                'düzlem ayna',
                'görüş alanı',
                'çukur ayna',
                'tümsek ayna',
                'odak noktası',
                'gerçek görüntü',
                'sanal görüntü',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Otopark çıkışlarında ve otomobil yan aynalarında neden düzlem değil tümsek ayna kullanılır?',
                skillFocus:
                  'Özel ışın çizimleriyle düzlem, çukur ve tümsek aynalarda görüntü özelliklerini belirleme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-aynalar',
                  title: 'Düzlem ve Küresel Ayna Işın İzleme Masası',
                  engine: 'svg',
                  controls: [
                    'Ayna türü (Düzlem/Çukur/Tümsek)',
                    'Odak uzaklığı (f)',
                    'Sürüklenebilir cisim',
                  ],
                  visuals:
                    'Canlı yansıyan ışınlar, uzantılar, oluşan görüntünün boyu, yönü (düz/ters) ve türü (gerçek/sanal).',
                },
              ],
            },
            {
              id: 'fiz-u3-k3',
              unitId: 'fiz-u3',
              subjectId: 'fizik',
              order: 3,
              title: 'Işığın Kırılması, Görünür Derinlik, Tam Yansıma ve Fiber Optik',
              summary:
                'Snell kırılma yasası, farklı ortamlarda görünür derinlik değişimi, sınır açısı ve tam yansımaya dayalı fiber optik iletim.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'kırıcılık indisi',
                'Snell yasası',
                'görünür derinlik',
                'sınır açısı',
                'tam yansıma',
                'fiber optik',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'İnternet verileri okyanus altındaki saç teli inceliğindeki cam kabloların içinden ışık hızına yakın hızda nasıl kaçmadan ilerler?',
                skillFocus:
                  'Snell yasası, görünür derinlik ve tam yansıma ilkelerini fiber optik iletişim teknolojisiyle ilişkilendirme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-kirilma-fiber',
                  title: 'Snell Kırılma ve Fiber Optik Tam Yansıma Labı',
                  engine: 'canvas',
                  controls: [
                    'Ortam 1 ve Ortam 2 indisleri (n1, n2)',
                    'Lazer gelme açısı',
                    'Fiber optik kablo sekmesi',
                  ],
                  visuals:
                    'Kırılan/yansıyan ışın, sınır açısı aşımında tam yansıma ve bükümlü fiber kablo içinde ilerleyen ışık sinyali.',
                },
              ],
            },
            {
              id: 'fiz-u3-k4',
              unitId: 'fiz-u3',
              subjectId: 'fizik',
              order: 4,
              title: 'Prizmalar ve Mercekler',
              summary:
                'Işık prizmasında renk ayrımı ve tam yansıma ile ince/kalın kenarlı merceklerde odaklanma ve görüntü oluşumunun incelenmesi.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'ışık prizması',
                'renklere ayrılma',
                'tam yansımalı prizma',
                'ince kenarlı (yakınsak) mercek',
                'kalın kenarlı (ıraksak) mercek',
                'odak uzaklığı',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Beyaz ışık prizmadan geçince neden gökkuşağı renklerine ayrılır ve bir büyüteç güneş ışığını nasıl tek noktada toplar?',
                skillFocus:
                  'Prizmada ışığın izlediği yolu ve yakınsak/ıraksak merceklerde görüntü oluşumunu deneysel/geometrik olarak inceleme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-fiz-prizma-mercek',
                  title: 'Prizma Spektrumu ve Mercek Optik Tezgahı',
                  engine: 'svg',
                  controls: [
                    'Mod (Prizma / Yakınsak Mercek / Iraksak Mercek)',
                    'Cisim konumu',
                    'Mercek odak uzaklığı',
                  ],
                  visuals:
                    'Prizmada dalga boyuna göre renk ayrımı ve merceklerde canlı ışın kırılması + görüntü özellikleri.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'kimya',
      title: 'Kimya',
      grade: 11,
      curriculum: 'Türkiye Yüzyılı Maarif Modeli (TYMM)',
      weeklyHours: 4,
      totalHours: 138,
      themeColor: 'amber',
      icon: 'flask',
      description:
        'Makroskopik-alt mikro-sembolik temsil geçişi, deneysel veri tablosu okuma, bilimsel sorgulama ve sürdürülebilirlik farkındalığı.',
      maarifPedagogy: {
        style:
          'Makroskopik-alt mikro-sembolik temsil geçişi, deneysel veri tablosu okuma, bilimsel sorgulama ve sürdürülebilirlik farkındalığı.',
        lessonFlow: [
          'Köprü Kurma (Deney/Olay)',
          'Alt Mikro Tanecik Modeli',
          'Veriye Dayalı Hesaplama ve İlke',
          'Çevre ve Sürdürülebilirlik Bağlantısı',
        ],
      },
      units: [
        {
          id: 'kim-t1',
          subjectId: 'kimya',
          order: 1,
          title: '1. Tema: Etkileşim',
          officialName: '1. Tema: Etkileşim',
          hours: 48,
          outcomesRange: 'KİM.11.1.1 - KİM.11.1.8',
          summary:
            'Fiziksel-kimyasal enerji değişimleri, bağ enerjisi ve oluşum entalpileri, çarpışma teorisi ve tepkime hızına etki eden faktörler.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'kim-t1-k1',
              unitId: 'kim-t1',
              subjectId: 'kimya',
              order: 1,
              title: 'Enerji: Fiziksel-Kimyasal Olaylarda Enerji Değişimi ve Enerji Kaynakları',
              summary:
                'Endotermik/ekzotermik olaylar, yanma entalpisi üzerinden yakıt verimliliği ve enerji kaynaklarının çevresel etkilerinin karşılaştırılması.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'endotermik',
                'ekzotermik',
                'entalpi değişimi',
                'yanma tepkimesi',
                'yakıt verimliliği',
                'kalori',
                'potansiyel enerji diyagramı',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Doğal gaz, kömür ve hidrojen gazından hangisi gram başına daha fazla enerji verir ve çevreye etkisi nasıldır?',
                skillFocus:
                  'Enerji değişimi deneyi tasarlama, yanma tepkimeleri üzerinden yakıtların ve besinlerin enerji kaynağı olma potansiyelini hipotezlerle test etme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-kalorimetre',
                  title: 'Sanal Kalorimetre ve Yakıt Enerjisi Laboratuvarı',
                  engine: 'canvas',
                  controls: [
                    'Yakıt seçici (Metan, Etanol, Hidrojen)',
                    'Su miktarı',
                    'Başlat/Yak butonu',
                  ],
                  visuals:
                    'Su sıcaklığı termometre artışı, salınan ısı (kJ/g) ve CO2 emisyonu karşılaştırma grafiği.',
                },
              ],
            },
            {
              id: 'kim-t1-k2',
              unitId: 'kim-t1',
              subjectId: 'kimya',
              order: 2,
              title: 'Bağ Enerjileri ve Standart Oluşum Entalpileri ile Tepkime Entalpisi',
              summary:
                'Kırılan ve oluşan kimyasal bağ enerjileri ile standart oluşum entalpilerinden ΔH° tepkime ısısının hesaplanması.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'bağ enerjisi',
                'bağ kırılması',
                'bağ oluşumu',
                'standart oluşum entalpisi',
                'standart tepkime entalpisi (ΔH°)',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Bir tepkimeyi laboratuvarda yakmadan, sadece moleküllerdeki bağ kuvvetlerine bakarak ısı verip vermeyeceğini önceden bilebilir miyiz?',
                skillFocus:
                  'Kırılan-oluşan bağ enerjilerinden tümevarımla ΔH modeli oluşturma ve standart oluşum entalpi verileriyle tahmin yapma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-bag-entalpi',
                  title: 'Bağ Kırılma-Oluşma ve Entalpi Hesaplama Stüdyosu',
                  engine: 'svg',
                  controls: [
                    'Tepkime seçici',
                    'Bağları kır / Yeni bağları oluştur adım kaydırıcısı',
                  ],
                  visuals:
                    'Alt mikro düzeyde atomların ayrılıp yeniden bağlanması ve eşzamanlı potansiyel enerji basamakları (ΔH = ΣKırılan - ΣOluşan).',
                },
              ],
            },
            {
              id: 'kim-t1-k3',
              unitId: 'kim-t1',
              subjectId: 'kimya',
              order: 3,
              title: 'Kimyasal Tepkimelerde Hız: Çarpışma Teorisi ve Ortalama Hız',
              summary:
                'Etkin çarpışma şartları, eşik enerjisi (Ea), aktifleşmiş kompleks ve derişim-zaman verilerinden ortalama tepkime hızı hesabı.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'çarpışma teorisi',
                'etkin çarpışma',
                'aktivasyon enerjisi (Ea)',
                'aktifleşmiş kompleks',
                'ortalama tepkime hızı',
                'derişim-zaman',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Demirin paslanması yıllar sürerken kibritin yanması neden saniyeler içinde gerçekleşir?',
                skillFocus:
                  'Alt mikro çarpışma gösterimlerinden tepkime şartlarını kanıtlama ve zaman aralıklarına göre ortalama hız hesaplama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-carpisma-hiz',
                  title: 'Alt Mikro Çarpışma Odası ve Ortalama Hız Grafiği',
                  engine: 'canvas',
                  controls: [
                    'Tanecik kinetik enerjisi',
                    'Çarpışma açısı görünümü',
                    'Zaman aralığı [t1, t2] seçici',
                  ],
                  visuals:
                    'Yeterli enerji ve doğru doğrultudaki etkin çarpışmaların ürüne dönüşümü ve canlı derişim-zaman eğrisi.',
                },
              ],
            },
            {
              id: 'kim-t1-k4',
              unitId: 'kim-t1',
              subjectId: 'kimya',
              order: 4,
              title: 'Tepkime Hızına Etki Eden Faktörler ve Deneysel Hız Denklemi',
              summary:
                'Derişim, sıcaklık, temas yüzeyi ve katalizörün hız sabiti k üzerindeki etkisinin deneysel başlangıç hızı tablolarıyla çözümlenmesi.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'tepken cinsi',
                'derişim',
                'sıcaklık',
                'temas yüzeyi',
                'katalizör',
                'hız sabiti (k)',
                'hız denklemi',
                'tepkime derecesi',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Küp şeker mi yoksa pudra şekeri mi daha hızlı çözünür/reaksiyona girer? Bir deney tablosuna bakıp hız denklemini nasıl çıkarırız?',
                skillFocus:
                  'Değişken kontrolü yaparak hız faktörlerini sorgulama ve hazır başlangıç hızı veri setlerinden tek basamaklı hız denklemini bulma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-hiz-faktor-deney',
                  title: 'Katalizör, Sıcaklık ve Veri Tablosu Hız Laboratuvarı',
                  engine: 'canvas',
                  controls: [
                    'Sıcaklık',
                    'Derişim',
                    'Katı tanecik boyutu (Blok/Toz)',
                    'Katalizör ekle/çıkar',
                  ],
                  visuals:
                    'Maxwell-Boltzmann eşik enerjisi dağılımı + potansiyel enerji eğrisinde Ea düşüşü + deneysel veri tablosu üreteci.',
                },
              ],
            },
          ],
        },
        {
          id: 'kim-t2',
          subjectId: 'kimya',
          order: 2,
          title: '2. Tema: Çeşitlilik',
          officialName: '2. Tema: Çeşitlilik',
          hours: 70,
          outcomesRange: 'KİM.11.2.1 - KİM.11.2.14',
          summary:
            'Dinamik kimyasal denge, Le Chatelier ilkesi, asit-baz teorileri ve pH, titrasyon eğrileri ile az çözünen tuzlarda Kçç çözünürlük dengesi.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'kim-t2-k1',
              unitId: 'kim-t2',
              subjectId: 'kimya',
              order: 1,
              title: 'Denge: Tersinir Tepkimeler, Denge Sabiti (Kc) ve Tepkime Oranı (Qc)',
              summary:
                'İleri ve geri hız eşitliğiyle kurulan dinamik denge, derişimler cinsinden denge sabiti Kc ve Qc ile yön tayini.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'tersinir tepkime',
                'dinamik denge',
                'fiziksel denge',
                'kimyasal denge',
                'denge sabiti (Kc)',
                'tepkime oranı (Qc)',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Kapalı bir su şişesinde buharlaşma durmuş gibi görünürken moleküler düzeyde gerçekten hiçbir şey olmuyor mu?',
                skillFocus:
                  'Dinamik dengeyi alt mikro düzeyde kavrama, denge sabiti ifadesi yazma ve Qc ile Kc karşılaştırarak tepkime yönünü tahmin etme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-dinamik-denge',
                  title: 'Dinamik Denge ve Qc / Kc Yön Bulucu',
                  engine: 'canvas',
                  controls: [
                    'Başlangıç giren/ürün derişimleri',
                    'İleri-geri hız grafiği görünümü',
                  ],
                  visuals:
                    'İleri ve geri hızlar eşitlendiğinde derişimlerin sabitlenmesi; Qc < Kc, Qc = Kc, Qc > Kc canlı göstergesi.',
                },
              ],
            },
            {
              id: 'kim-t2-k2',
              unitId: 'kim-t2',
              subjectId: 'kimya',
              order: 2,
              title: 'Dengeyi Etkileyen Faktörler (Le Chatelier İlkesi)',
              summary:
                'Derişim, hacim-basınç, sıcaklık ve katalizör etkilerinin Le Chatelier ilkesi ve Haber-Bosch amonyak sentezi bağlamında analizi.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'Le Chatelier ilkesi',
                'derişim etkisi',
                'hacim-basınç etkisi',
                'sıcaklık etkisi',
                'katalizörün dengeye etkisi',
                'Haber-Bosch süreci',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Sanayide gübre üretimi için amonyak sentezlenirken (Haber-Bosch) mühendisler verimi artırmak için basınç ve sıcaklığı nasıl ayarlar?',
                skillFocus:
                  "Dengeye dış etki yapıldığında sistemin tepkisini ve Kc'nin yalnızca sıcaklıkla değiştiğini grafiklerle açıklama.",
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-le-chatelier',
                  title: 'Le Chatelier Dinamik Denge Reaktörü',
                  engine: 'canvas',
                  controls: [
                    'Madde ekle/çek',
                    'Piston hacmini değiştir',
                    'Isıt/Soğut',
                    'Katalizör ekle',
                  ],
                  visuals:
                    'Etki anında derişim-zaman grafiğindeki ani kırılmalar, dengenin kayma yönü ve Kc değişim alarmı.',
                },
              ],
            },
            {
              id: 'kim-t2-k3',
              unitId: 'kim-t2',
              subjectId: 'kimya',
              order: 3,
              title: 'Asit ve Baz Çözeltilerinde Denge: Teoriler, Otoiyonizasyon ve pH',
              summary:
                'Arrhenius ve Brønsted-Lowry konjuge asit-baz çiftleri, suyun otoiyonizasyonu ile kuvvetli/zayıf asit-baz pH hesaplamaları.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'suyun otoiyonizasyonu (Ksu)',
                'Arrhenius teorisi',
                'Brønsted-Lowry teorisi',
                'konjuge asit-baz çifti',
                'kuvvetli/zayıf asit-baz',
                'pH',
                'pOH',
                'Ka',
                'Kb',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Amonyak (NH3) yapısında OH- grubu içermediği halde suda neden bazik özellik gösterir?',
                skillFocus:
                  'Arrhenius ve Brønsted-Lowry teorilerini karşılaştırma, kuvvetli ve zayıf asit-bazlarda iyonlaşma yüzdesi ve pH hesaplama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-asit-baz-ph',
                  title: 'Kuvvetli vs Zayıf Asit-Baz İyonlaşma ve pH Laboratuvarı',
                  engine: 'canvas',
                  controls: [
                    'Çözelti seçici (HCl, CH3COOH, NaOH, NH3)',
                    'Derişim (M)',
                    'Su ekle (Seyreltme)',
                  ],
                  visuals:
                    'Kuvvetli asitte %100 iyonlaşma ile zayıf asitte kısmi denge iyonlaşmasının molekül görünümü ve dijital pH metre.',
                },
              ],
            },
            {
              id: 'kim-t2-k4',
              unitId: 'kim-t2',
              subjectId: 'kimya',
              order: 4,
              title: 'Nötralleşme Tepkimeleri, Titrasyon ve Asidik-Bazik Ürün Seçimi',
              summary:
                'Kuvvetli asit-baz titrasyonlarında eşdeğerlik noktası ve indikatör seçimi; günlük asidik-bazik ürünlerde güvenli kullanım bilinci.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'nötralleşme',
                'titrasyon',
                'eşdeğerlik noktası',
                'dönüm noktası',
                'indikatör',
                'büret',
                'güvenli ürün seçimi',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Bir sirkenin veya atık suyun asitlik derişimini tam olarak nasıl ölçeriz? Ev temizliğinde asidik ve bazik ürünleri karıştırmak neden tehlikelidir?',
                skillFocus:
                  'Kuvvetli asit-kuvvetli baz titrasyon eğrilerini oluşturup yorumlama ve günlük yaşam ürünlerinde güvenlik farkındalığı geliştirme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-titrasyon',
                  title: 'Sanal Büret ve Asit-Baz Titrasyon Laboratuvarı',
                  engine: 'canvas',
                  controls: [
                    'Büret musluğu (Damla/Akış)',
                    'Analit derişimi',
                    'İndikatör seçici (Fenolftalein, Bromtimol Mavisi)',
                  ],
                  visuals:
                    'Damla eklendikçe renk değiştiren erlenmayer ve eşdeğerlik noktasında dikleşen canlı pH-Hacim titrasyon eğrisi.',
                },
              ],
            },
            {
              id: 'kim-t2-k5',
              unitId: 'kim-t2',
              subjectId: 'kimya',
              order: 5,
              title: 'Çözünürlük Dengesi (Kçç), Sıcaklık ve Ortak İyon Etkisi',
              summary:
                'Az çözünen iyonik katıların çözünürlük çarpımı (Kçç), çökelme şartı ve sıcaklık ile ortak iyonun molar çözünürlüğe etkisi.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'az çözünen tuz',
                'molar çözünürlük',
                'çözünürlük çarpımı (Kçç)',
                'çökelme şartı',
                'ortak iyon etkisi',
                'sıcaklık etkisi',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Pamukkale travertenleri, mağara sarkıtları ve böbrek taşları kimyasal olarak nasıl oluşur?',
                skillFocus:
                  'Suda az çözünen tuzlarda Kçç hesaplama, sıcaklık ve ortak iyonun çözünürlüğe etkisini verilerle kanıtlama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-kcc-ortak-iyon',
                  title: 'Çözünme-Çökelme ve Ortak İyon Simülatörü',
                  engine: 'canvas',
                  controls: [
                    'Tuz seçici (AgCl, CaCO3, PbI2)',
                    'Ortak iyon ekle (NaCl vb.)',
                    'Sıcaklık',
                  ],
                  visuals:
                    'Dipteki katı kristal ile çözeltideki iyonlar arasındaki dinamik geçiş ve ortak iyonla çökelmenin artması.',
                },
              ],
            },
          ],
        },
        {
          id: 'kim-t3',
          subjectId: 'kimya',
          order: 3,
          title: '3. Tema: Sürdürülebilirlik',
          officialName: '3. Tema: Sürdürülebilirlik',
          hours: 20,
          outcomesRange: 'KİM.11.3.1 - KİM.11.3.3',
          summary:
            'Evsel atıklardan yeşil hidrojen üretimi, nanoteknolojik ürünlerin fayda-risk dengesi ve mikro/nanoplastik kirliliği.',
          unitExamQuestionCount: 20,
          parollaWordCount: 20,
          topics: [
            {
              id: 'kim-t3-k1',
              unitId: 'kim-t3',
              subjectId: 'kimya',
              order: 1,
              title: 'Evsel Atıklardan Fermantasyonla Yeşil Hidrojen Enerjisi',
              summary:
                'Organik evsel atıkların oksijensiz fermantasyonla temiz yeşil hidrojen yakıtına dönüştürülmesi ve karbon ayak izi azaltımı.',
              estimatedMinutes: 25,
              quizCount: 12,
              keyConcepts: [
                'yeşil hidrojen',
                'fermantasyon',
                'biyokütle',
                'evsel organik atık',
                'karbon ayak izi',
                'temiz enerji',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Mutfaktan çıkan organik çöpleri hem çevre kirliliğini azaltacak hem de sıfır emisyonlu yakıta dönüştürecek bir sistem nasıl çalışır?',
                skillFocus:
                  'Fermantasyon yoluyla yeşil hidrojen üretim süreçlerini ve sürdürülebilir enerji dönüşümündeki önemini sorgulama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-yesil-hidrojen',
                  title: 'Biyoreaktör Yeşil Hidrojen Üretim Simülatörü',
                  engine: 'svg',
                  controls: [
                    'Organik atık türü',
                    'Sıcaklık ve pH ayarı',
                    'Oksijensiz ortam kilidi',
                  ],
                  visuals:
                    'Fermantasyon reaktöründe toplanan H2 gazı miktarı ve fosil yakıta göre azaltılan CO2 karşılaştırması.',
                },
              ],
            },
            {
              id: 'kim-t3-k2',
              unitId: 'kim-t3',
              subjectId: 'kimya',
              order: 2,
              title: 'Nanoteknolojik Ürünlerin Faydaları ve Olası Zararları',
              summary:
                'Nanometre ölçeğinde artan yüzey alanı/hacim oranının tıp, tekstil ve enerjideki uygulamaları ile nanotoksisite riskleri.',
              estimatedMinutes: 25,
              quizCount: 12,
              keyConcepts: [
                'nanometre',
                'nanoteknoloji',
                'yüzey alanı/hacim oranı',
                'nanopartikül',
                'akıllı malzeme',
                'nanotoksisite',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Kir tutmayan kumaşlar ve hedefe yönelik kanser ilaçları nasıl geliştiriliyor; peki nano boyuttaki maddelerin vücuda görünmez riskleri var mı?',
                skillFocus:
                  'Nanoteknolojik ürünlerin tıp, tekstil ve enerjideki faydalarını olası sağlık/çevre riskleriyle eleştirel biçimde tartma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-nano-olcek',
                  title: 'Nano Ölçek Yüzey Alanı/Hacim Karşılaştırıcısı',
                  engine: 'svg',
                  controls: [
                    'Bölme sayısı (1 küpten 1000 nanoküpe)',
                    'Ölçek yakınlaştırıcı (Metre -> Nanometre)',
                  ],
                  visuals:
                    'Toplam hacim sabit kalırken küp nano parçalara bölündükçe toplam yüzey alanının ve tepkime etkinliğinin dramatik artışı.',
                },
              ],
            },
            {
              id: 'kim-t3-k3',
              unitId: 'kim-t3',
              subjectId: 'kimya',
              order: 3,
              title: 'Mikroplastik ve Nanoplastiklerin Çevre ve Sağlık Etkileri',
              summary:
                'Birincil ve ikincil mikro/nanoplastiklerin ekosistemlerdeki parçalanma süreci, besin zincirinde biyobirikimi ve sürdürülebilir alternatifler.',
              estimatedMinutes: 25,
              quizCount: 12,
              keyConcepts: [
                'mikroplastik',
                'nanoplastik',
                'birincil/ikincil mikroplastik',
                'besin zinciri',
                'biyobirikim',
                'sürdürülebilir alternatifler',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Denize atılan tek bir plastik şişe yıllar sonra soframızdaki tuzun veya balığın içine nasıl ulaşır?',
                skillFocus:
                  'Mikro ve nanoplastiklerin ekosistemlerdeki dağılımını, canlı sağlığına etkilerini inceleme ve çözüm önerileri geliştirme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-kim-mikroplastik-dongu',
                  title: 'Mikroplastik Parçalanma ve Besin Zinciri Biyobirikim Haritası',
                  engine: 'svg',
                  controls: [
                    'UV ışık ve dalga aşındırma zamanı (Yıl)',
                    'Plastik azaltım senaryosu',
                  ],
                  visuals:
                    'Makroplastiğin mikro/nanoplastiğe dönüşümü ve plankton -> küçük balık -> büyük balık -> insan zincirindeki birikim yoğunluğu.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'biyoloji',
      title: 'Biyoloji',
      grade: 11,
      curriculum: 'Türkiye Yüzyılı Maarif Modeli (TYMM)',
      weeklyHours: 4,
      totalHours: 138,
      themeColor: 'emerald',
      icon: 'dna',
      description:
        'Canlılar arası karşılaştırmalı (analojik) akıl yürütme, bilimsel model oluşturma, deney tasarlama ve sistemlerin eş güdümünü sorgulama.',
      maarifPedagogy: {
        style:
          'Canlılar arası karşılaştırmalı (analojik) akıl yürütme, bilimsel model oluşturma, deney tasarlama ve sistemlerin eş güdümünü sorgulama.',
        lessonFlow: [
          'Köprü Kurma (Canlı/Günlük Yaşam Örneği)',
          'Yapı-Görev Çözümlemesi',
          'Süreç ve Mekanizma Modeli',
          'Sağlık ve Teknoloji Bağlantısı',
        ],
      },
      units: [
        {
          id: 'biyo-t1',
          subjectId: 'biyoloji',
          order: 1,
          title: '1. Tema: Tepki',
          officialName: '1. Tema: Tepki',
          hours: 78,
          outcomesRange: 'BİY.11.1.1 - BİY.11.1.12',
          summary:
            'Bitkisel hareket ve hormonlar, duyu reseptörleri ve impuls iletimi, sinir sistemi, destek-hareket mekanizması ile bağışıklık ve alerji yanıtları.',
          unitExamQuestionCount: 20,
          parollaWordCount: 22,
          topics: [
            {
              id: 'biyo-t1-k1',
              unitId: 'biyo-t1',
              subjectId: 'biyoloji',
              order: 1,
              title: 'Farklı Canlıların Uyaranlara Tepkileri, Bitkisel Hormonlar ve Bitkilerde Hareket',
              summary:
                'Bitkisel hormonların (oksin vb.) düzenleyici rolleri ile uyaran yönüne bağlı tropizma ve turgor temelli nasti hareketlerinin analizi.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'uyaran',
                'tepki',
                'oksin',
                'giberellin',
                'sitokinin',
                'etilen',
                'absisik asit',
                'tropizma',
                'fototropizma',
                'geotropizma',
                'nasti',
                'irkilme',
                'koleoptil',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Sinir sistemi olmayan bir ayçiçeği güneşi nasıl takip eder, küstüm otu dokunulunca yapraklarını nasıl anında kapatır?',
                skillFocus:
                  'Tek hücrelilerden bitkilere tepki örüntülerini bulma, bitkisel hormonların etkilerini ve yönelme (tropizma) ile irkilme (nasti) farkını deneyle analiz etme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-bitki-tropizma',
                  title: 'Oksin ve Fototropizma (Koleoptil) Deney Laboratuvarı',
                  engine: 'svg',
                  controls: [
                    'Işık yönü (Sol/Üst/Sağ)',
                    'Uç kesme / Işık geçirmeyen başlık / Mika engel seçici',
                    'Küstüm otu dokunma sekmesi',
                  ],
                  visuals:
                    'Oksin hormonunun karanlık tarafa birikerek asimetrik hücre uzamasıyla yönelme sağlaması ve nastide turgor basıncı değişimi.',
                },
              ],
            },
            {
              id: 'biyo-t1-k2',
              unitId: 'biyo-t1',
              subjectId: 'biyoloji',
              order: 2,
              title: 'Duyu Reseptörleri, Nöronlar, Sinaps ve Duyu Organları',
              summary:
                'Reseptör çeşitleri, nöronda aksiyon potansiyeli ve atlamalı impuls iletimi, sinaptik aktarım ve duyu organlarının çalışma mekanizmaları.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'reseptör',
                'fotoreseptör',
                'mekanoreseptör',
                'kemoreseptör',
                'termoreseptör',
                'nöron',
                'akson',
                'dendrit',
                'miyelin kılıf',
                'aksiyon potansiyeli',
                'sinaps',
                'nörotransmitter',
                'retina',
                'korti organı',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Gözümüze gelen ışık ile kulağımıza gelen ses dalgası beyne aslında aynı türden elektriksel sinyallerle gidiyorsa, beynimiz bunları nasıl ayırt eder?',
                skillFocus:
                  'Duyu reseptörlerini ve organlarını sınıflandırma, uyaranın elektrokimyasal impulsa dönüşümünü ve sinaptik iletimi çözümleme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-noron-duyu',
                  title: 'Aksiyon Potansiyeli, Sinaps ve Göz Uyumu Stüdyosu',
                  engine: 'canvas',
                  controls: [
                    'Uyarı şiddeti (Eşik değer)',
                    'Miyelin kılıf aç/kapa',
                    'Göz kusuru/mercek sekmesi',
                  ],
                  visuals:
                    'Na+/K+ kanalları ile -70mV/+40mV aksiyon potansiyeli grafiği, sinaptik boşlukta nörotransmitter salınımı ve gözde ışık odaklanması.',
                },
              ],
            },
            {
              id: 'biyo-t1-k3',
              unitId: 'biyo-t1',
              subjectId: 'biyoloji',
              order: 3,
              title: 'Hayvanlarda Sinir Sistemi Farklılıkları, İnsan Sinir Sistemi ve Refleksler',
              summary:
                'Canlılarda sinir sistemi organizasyonu, merkezi ve çevresel sinir sistemi bölümleri ile omurilik refleks yayının incelenmesi.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'ağsı sinir sistemi',
                'merdiven sinir sistemi',
                'merkezi sinir sistemi',
                'çevresel sinir sistemi',
                'beyin lobları',
                'beyincik',
                'omurilik soğanı',
                'omurilik',
                'refleks yayı',
                'bütünleştirme',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Elimiz sıcak bir sobaya değdiğinde acıyı hissetmeden önce elimizi nasıl çekebiliyoruz?',
                skillFocus:
                  'Omurgasızlardan omurgalılara sinir sistemi evrimsel/yapısal farklılıklarını analojiyle inceleme, insan sinir sistemini ve refleks yayını çözümleme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-refleks-yayi',
                  title: 'İnteraktif Beyin Haritası ve Refleks Yayı Animasyonu',
                  engine: 'svg',
                  controls: [
                    'Sıcak cisim uyarısı başlat',
                    'Beyin bölgesi tıklama kaşifi',
                    'Duyu/Ara/Motor nöron katmanları',
                  ],
                  visuals:
                    'Uyarının reseptör -> duyu nöronu -> omurilik (arka/ön boynuz) -> motor nöron -> efektör kas yolunu milisaniyelik izlemesi.',
                },
              ],
            },
            {
              id: 'biyo-t1-k4',
              unitId: 'biyo-t1',
              subjectId: 'biyoloji',
              order: 4,
              title: 'Destek ve Hareket: Kemik, Eklem ve Kas Kasılma Mekanizması',
              summary:
                'Kemik, kıkırdak ve eklem yapılarıyla antagonist kasların çalışması; Huxley kayan iplikler hipoteziyle sarkomer kasılma modeli.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'iskelet',
                'kemik doku',
                'kıkırdak',
                'oynar eklem',
                'antagonist kas',
                'sarkomer',
                'aktin',
                'miyozin',
                'Z çizgisi',
                'H bandı',
                'kayan iplikler hipotezi',
                'kalsiyum iyonu',
                'ATP',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Kolumuzu bükerken bir kas kasılırken diğerinin gevşemesi neden zorunludur ve kas lifi mikroskop altında nasıl kısalır?',
                skillFocus:
                  'Kemik-eklem-kas eş güdümünü eleştirel değerlendirme ve Huxley kayan iplikler kasılma mekanizmasını bilimsel modelle açıklama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-sarkomer-eklem',
                  title: 'Sarkomer Kasılma ve Antagonist Kas Modeli',
                  engine: 'svg',
                  controls: [
                    'Kasılma / Gevşeme sürgüsü',
                    'Ca++ ve ATP seviyesi',
                    'Kol bükme görünümü',
                  ],
                  visuals:
                    'Z çizgilerinin yaklaşması, I ve H bantlarının daralması, A bandı ile aktin-miyozin boylarının sabit kalmasının canlı ölçümü.',
                },
              ],
            },
            {
              id: 'biyo-t1-k5',
              unitId: 'biyo-t1',
              subjectId: 'biyoloji',
              order: 5,
              title: 'Bağışıklık Sistemi (Doğal ve Kazanılmış Bağışıklık) ve Alerji',
              summary:
                'Savunma hatları, B ve T lenfositleriyle aktif/pasif bağışıklık, aşı-serum farkı ile histamin temelli alerji mekanizması.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'doğal bağışıklık',
                'kazanılmış bağışıklık',
                'fagositoz',
                'iltihaplanma',
                'antijen',
                'antikor',
                'B lenfosit',
                'T lenfosit',
                'hafıza hücresi',
                'aşı',
                'serum',
                'alerjen',
                'histamin',
                'anafilaksi',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Suçiçeğini bir kez geçiren kişi neden genelde bir daha geçirmez; peki polen gibi zararsız bir madde nasıl alerjik krize yol açar?',
                skillFocus:
                  'Savunma hatlarını ve bağışıklık çeşitlerini sınıflandırma, aşı-serum farkını yorumlama ve alerji mekanizmasını (histamin tepkisi) açıklama.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-bagisiklik-alerji',
                  title: 'Antikor Hafıza Eğrisi ve Alerji Tepki Simülatörü',
                  engine: 'canvas',
                  controls: [
                    'Antijen 1. temas / 2. temas',
                    'Aşı vs Serum karşılaştır',
                    'Alerjen + Histamin salınımı sekmesi',
                  ],
                  visuals:
                    'Birincil ve ikincil bağışıklıkta antikor hızı/yoğunluğu grafiği ile mast hücresinden histamin salınımı animasyonu.',
                },
              ],
            },
          ],
        },
        {
          id: 'biyo-t2',
          subjectId: 'biyoloji',
          order: 2,
          title: '2. Tema: Homeostazi',
          officialName: '2. Tema: Homeostazi',
          hours: 60,
          outcomesRange: 'BİY.11.2.1 - BİY.11.2.10',
          summary:
            'Geri bildirim mekanizmaları ile sinir, endokrin, dolaşım, solunum ve boşaltım sistemlerinin iç dengeyi koruyan eş güdümlü çalışması.',
          unitExamQuestionCount: 20,
          parollaWordCount: 22,
          topics: [
            {
              id: 'biyo-t2-k1',
              unitId: 'biyo-t2',
              subjectId: 'biyoloji',
              order: 1,
              title: 'Homeostazinin Önemi, Homeostatik Süreçler ve Geri Bildirim Mekanizmaları',
              summary:
                'Farklı canlılarda iç denge yapıları (kontraktil koful, stoma) ile negatif ve pozitif geri bildirim döngülerinin karşılaştırılması.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'homeostazi',
                'iç denge',
                'ısı dengesi',
                'su dengesi',
                'elektrolit dengesi',
                'pH dengesi',
                'negatif geri bildirim',
                'pozitif geri bildirim',
                'kontraktil koful',
                'stoma',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Akıllı bir oda termostatı ile soğukta titreyip sıcakta terleyen insan vücudu arasındaki mekanizma benzerliği nedir?',
                skillFocus:
                  'Farklı canlılardaki homeostatik yapıları inceleme, pozitif ve negatif geri bildirim mekanizmalarını benzerlik ve farklılıklarıyla karşılaştırma.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-termostat-feedback',
                  title: 'Negatif ve Pozitif Geri Bildirim (Feedback) Döngüsü',
                  engine: 'svg',
                  controls: [
                    'Ortam sıcaklığı (0°C - 45°C)',
                    'Mod (Vücut Isısı - Negatif / Doğum Oksitosin - Pozitif)',
                  ],
                  visuals:
                    'Damar genişlemesi/daralması, terleme/titreme tepkileriyle vücut sıcaklığının 36.5°C etrafında dengelenme grafiği.',
                },
              ],
            },
            {
              id: 'biyo-t2-k2',
              unitId: 'biyo-t2',
              subjectId: 'biyoloji',
              order: 2,
              title: 'Sinir Sistemi ve Endokrin Sistemin Homeostazideki Rolü',
              summary:
                'Hipotalamus-hipofiz ekseni, otonom sinirler ve hormonların (insülin, glukagon, tiroksin, ADH) kan şekeri ve metabolizma dengesi.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'hipotalamus',
                'otonom sinir sistemi',
                'sempatik',
                'parasempatik',
                'hipofiz',
                'tiroksin',
                'insülin',
                'glukagon',
                'adrenalin',
                'kalsitonin',
                'parathormon',
                'ADH',
                'aldosteron',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Yemek yedikten sonra yükselen kan şekerimiz veya sınav anında hızlanan kalp atışımız tekrar normale nasıl döner?',
                skillFocus:
                  'Hipotalamus-hipofiz ekseni, otonom sinirler ve hormonların kan şekeri, kalsiyum, metabolizma ve stres dengesindeki rolünü çözümleme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-endokrin-denge',
                  title: 'Kan Şekeri ve Tiroid Hormon Geri Bildirim Labı',
                  engine: 'svg',
                  controls: [
                    'Senaryo (Öğün sonrası / Uzun açlık / Stres)',
                    'İnsülin-Glukagon ve TSH-Tiroksin sekmeleri',
                  ],
                  visuals:
                    'Pankreas-karaciğer ekseninde glikoz <-> glikojen dönüşümü ve canlı kan glikoz seviyesi grafiği.',
                },
              ],
            },
            {
              id: 'biyo-t2-k3',
              unitId: 'biyo-t2',
              subjectId: 'biyoloji',
              order: 3,
              title: 'Dolaşım Sisteminin Homeostazideki Rolü',
              summary:
                'Kalp döngüsü, damarlarda kan basıncı, Starling hipotezine göre kılcal damar madde alışverişi ve lenf sisteminin ödem önleyici görevi.',
              estimatedMinutes: 35,
              quizCount: 12,
              keyConcepts: [
                'kalp döngüsü',
                'kan basıncı',
                'atardamar',
                'toplardamar',
                'kılcal damar',
                'Starling hipotezi',
                'doku sıvısı',
                'lenf sistemi',
                'ödem',
                'kan pH tamponu',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Bir şehrin su ve ulaşım şebekesi durursa ne olur? Kan damarları hem ısıyı hem besini hem de atıkları dengede tutmayı nasıl başarır?',
                skillFocus:
                  'Dolaşım sistemi-homeostazi ilişkisini modelleme; kan basıncı, madde alışverişi (Starling) ve ısı dağıtımı dengesini analiz etme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-dolasim-starling',
                  title: 'Kalp Atımı, Kan Basıncı ve Starling Kılcal Damar Labı',
                  engine: 'canvas',
                  controls: [
                    'Egzersiz/Dinlenme nabzı',
                    'Kan basıncı ve ozmotik basınç sürgüleri',
                  ],
                  visuals:
                    'Kılcal damar boyunca süzülme-geri emilim dengesi ve basınç bozulduğunda dokuda ödem birikimi.',
                },
              ],
            },
            {
              id: 'biyo-t2-k4',
              unitId: 'biyo-t2',
              subjectId: 'biyoloji',
              order: 4,
              title: 'Solunum Sisteminin Homeostazideki Rolü',
              summary:
                'Alveol gaz değişimi, hemoglobin ve bikarbonat taşınımı ile kan CO2/pH değişimlerinin omurilik soğanı üzerinden solunum hızını düzenlemesi.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'diyafram',
                'alveol',
                'gaz değişimi',
                'hemoglobin',
                'oksihemoglobin',
                'bikarbonat iyonu',
                'kan pH dengesi',
                'omurilik soğanı',
                'Bohr etkisi',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Nefesimizi sonsuza kadar tutamayız ve koşarken soluk alışımız kendiliğinden hızlanır; bunu tetikleyen asıl sinyal oksijen azlığı mı, karbondioksit artışı mıdır?',
                skillFocus:
                  "Kandaki CO2 artışının pH'ı düşürerek solunum merkezini uyarmasını ve gaz taşınımının iç dengeye katkısını verilerle kanıtlama.",
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-solunum-ph',
                  title: 'Solunum Hızı, CO2 ve Kan pH Dengesi Simülatörü',
                  engine: 'canvas',
                  controls: [
                    'Aktivite düzeyi (Uyku / Yürüyüş / Koşu)',
                    'Rakım (Yükseklik)',
                  ],
                  visuals:
                    'Diyafram hareketi, alveol-kılcal gaz geçişi, canlı kan pH metre ve CO2 + H2O <-> H2CO3 <-> H+ + HCO3- denge göstergesi.',
                },
              ],
            },
            {
              id: 'biyo-t2-k5',
              unitId: 'biyo-t2',
              subjectId: 'biyoloji',
              order: 5,
              title: 'Boşaltım Sisteminin (Nefron) Homeostazideki Rolü',
              summary:
                'Nefronlarda süzülme, geri emilim ve salgılama basamaklarıyla su, elektrolit, pH ve azotlu atık (üre) dengesinin sağlanması.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'böbrek',
                'nefron',
                'glomerulus',
                'Bowman kapsülü',
                'süzülme',
                'geri emilim',
                'salgılama',
                'üre',
                'ozmoregülasyon',
                'ADH',
                'aldosteron',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Bir su arıtma tesisi gibi çalışan böbrekler, günde yaklaşık 180 litre sıvıyı süzüp nasıl sadece 1.5 litre idrar oluşturur?',
                skillFocus:
                  'Nefronun yapı ve görevlerini tanımlama; su, tuz, pH ve azotlu atık dengesinin süzülme-geri emilim-salgılama süreçleriyle nasıl korunduğunu değerlendirme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-nefron-denge',
                  title: 'İnteraktif Nefron Su ve Elektrolit Dengesi Haritası',
                  engine: 'svg',
                  controls: [
                    'Su tüketimi (Düşük/Normal/Yüksek)',
                    'Tuz alımı',
                    'Madde filtresi (Glikoz, Su, Na+, Üre)',
                  ],
                  visuals:
                    'Nefron kanalları boyunca her maddenin geri emilim yüzdesi ve ADH/Aldosteron etkisinin idrar yoğunluğuna yansıması.',
                },
              ],
            },
            {
              id: 'biyo-t2-k6',
              unitId: 'biyo-t2',
              subjectId: 'biyoloji',
              order: 6,
              title: 'Sistemlerin Eş Güdümlü Çalışması ve Homeostazi Bozuklukları',
              summary:
                'Sinir, endokrin, dolaşım, solunum ve boşaltım sistemlerinin bütüncül eş güdümü; diyabet, hipertansiyon ve böbrek yetmezliği vakaları.',
              estimatedMinutes: 30,
              quizCount: 12,
              keyConcepts: [
                'eş güdüm',
                'homeostazi bozukluğu',
                'diyabet',
                'hipertansiyon',
                'böbrek yetmezliği',
                'diyaliz',
                'KOAH',
                'hipotez kurma',
              ],
              maarifApproach: {
                bridgeQuestion:
                  'Sıcak bir günde maraton koşan bir sporcunun sinir, endokrin, dolaşım, solunum ve boşaltım sistemleri aynı anda nasıl bir orkestra gibi iş birliği yapar?',
                skillFocus:
                  'Sistemler arası koordinasyonu eleştirel analiz etme ve homeostazi bozulduğunda ortaya çıkan sağlık sorunlarına (diyabet, hipertansiyon vb.) yönelik hipotez geliştirme.',
              },
              plannedSimulations: [
                {
                  id: 'sim-biyo-sistem-orkestrasi',
                  title: 'Tüm Vücut Homeostazi Orkestrası ve Vaka Laboratuvarı',
                  engine: 'svg',
                  controls: [
                    'Vaka seçici (Maraton Koşusu / Susuzluk / Tip-1 Diyabet / Hipertansiyon)',
                    'Müdahale seçenekleri',
                  ],
                  visuals:
                    '5 sistemin (Sinir, Endokrin, Dolaşım, Solunum, Boşaltım) canlı etkileşim ağı ve bir sistem bozulduğunda diğerlerinde oluşan zincirleme uyarılar.',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export function isCurriculumSubjectId(value: string | undefined): value is SubjectId {
  return (
    value === 'matematik' ||
    value === 'fizik' ||
    value === 'kimya' ||
    value === 'biyoloji'
  );
}

export function getSubjectMetaById(subjectId: string | undefined): SubjectMeta | undefined {
  if (!isCurriculumSubjectId(subjectId)) {
    return undefined;
  }
  return CURRICULUM_INDEX.subjects.find((subject) => subject.id === subjectId);
}

export function getUnitMetaById(
  subjectId: string | undefined,
  unitId: string | undefined
): { subject: SubjectMeta; unit: UnitMeta } | undefined {
  const subject = getSubjectMetaById(subjectId);
  if (!subject || !unitId) {
    return undefined;
  }
  const unit = subject.units.find((item) => item.id === unitId);
  if (!unit) {
    return undefined;
  }
  return { subject, unit };
}

export function getTopicMetaById(
  subjectId: string | undefined,
  unitId: string | undefined,
  topicId: string | undefined
): { subject: SubjectMeta; unit: UnitMeta; topic: TopicMeta } | undefined {
  const unitResult = getUnitMetaById(subjectId, unitId);
  if (!unitResult || !topicId) {
    return undefined;
  }
  const topic = unitResult.unit.topics.find((item) => item.id === topicId);
  if (!topic) {
    return undefined;
  }
  return { ...unitResult, topic };
}

export function findTopicMetaById(
  topicId: string | undefined
): { subject: SubjectMeta; unit: UnitMeta; topic: TopicMeta } | undefined {
  if (!topicId) {
    return undefined;
  }
  for (const subject of CURRICULUM_INDEX.subjects) {
    for (const unit of subject.units) {
      const topic = unit.topics.find((item) => item.id === topicId);
      if (topic) {
        return { subject, unit, topic };
      }
    }
  }
  return undefined;
}

export function getCurriculumIndexTotals(): {
  subjectCount: number;
  unitCount: number;
  topicCount: number;
  totalHours: number;
} {
  const subjectCount = CURRICULUM_INDEX.subjects.length;
  const unitCount = CURRICULUM_INDEX.subjects.reduce((acc, s) => acc + s.units.length, 0);
  const topicCount = CURRICULUM_INDEX.subjects.reduce(
    (acc, s) => acc + s.units.reduce((uAcc, u) => uAcc + u.topics.length, 0),
    0
  );
  const totalHours = CURRICULUM_INDEX.subjects.reduce((acc, s) => acc + s.totalHours, 0);
  return { subjectCount, unitCount, topicCount, totalHours };
}
