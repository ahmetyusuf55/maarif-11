import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  FIZ_U2_EK_MATCHING_PAIRS,
  FIZ_U2_EK_PAROLLA_ITEMS,
  FIZ_U2_EK_UNIT_EXAM_QUESTIONS,
  FIZ_U2_K1_EK_BLOCKS,
  FIZ_U2_K1_EK_QUESTIONS,
  FIZ_U2_K2_EK_BLOCKS,
  FIZ_U2_K2_EK_QUESTIONS,
  FIZ_U2_K3_EK_BLOCKS,
  FIZ_U2_K3_EK_QUESTIONS,
  FIZ_U2_K4_EK_BLOCKS,
  FIZ_U2_K4_EK_QUESTIONS,
} from './unite-2-elektrik-manyetizma.ek.data';

export const FIZ_U2_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'fiz-u2-m1',
    concept: 'Coulomb Kuvveti',
    definition: 'İki noktasal yük arasındaki yükler çarpımıyla doğru, aradaki uzaklığın karesiyle ters orantılı etkileşim kuvveti.',
  },
  {
    id: 'fiz-u2-m2',
    concept: 'Faraday Kafesi',
    definition: 'Dış elektrik alanı engelleyerek iç bölgede elektrik alanı sıfırlayan kapalı iletken yapı.',
  },
  {
    id: 'fiz-u2-m3',
    concept: 'Elektrik Motoru',
    definition: 'Manyetik alanda akım geçen çerçeveye etki eden torkla elektrik enerjisini mekanik enerjiye çeviren aygıt.',
  },
  {
    id: 'fiz-u2-m4',
    concept: 'Manyetik Akı (Φ)',
    definition: 'Bir yüzeyden dik olarak geçen manyetik alan çizgilerinin toplam ölçüsü (Φ = B·A·cosθ).',
  },
  {
    id: 'fiz-u2-m5',
    concept: 'Lenz Yasası',
    definition: 'İndüksiyon akımının yönünün, kendisini oluşturan manyetik akı değişimine karşı koyacak biçimde olması ilkesi.',
  },
  {
    id: 'fiz-u2-m6',
    concept: 'Transformatör',
    definition: 'Elektromanyetik indüksiyonla alternatif gerilimi (AC) yükselten veya alçaltan düzenek.',
  },
  ...FIZ_U2_EK_MATCHING_PAIRS,
];

export const FIZ_U2_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'fiz-u2-tf1',
    statement: 'Elektrik alan çizgileri pozitif (+) yükten dışarı doğru çıkar, negatif (-) yüke doğru girer ve asla kesişmez.',
    isTrue: true,
    correction: 'Bir noktada elektrik alanın tek bir yönü olabileceğinden çizgiler kesişemez.',
  },
  {
    id: 'fiz-u2-tf2',
    statement: 'Transformatörler doğru akım (DC) kaynaklarıyla da sürekli ve verimli biçimde çalışır.',
    isTrue: false,
    correction: 'Sabit DC akımı manyetik akıyı değiştirmez; indüksiyon için alternatif akım (AC) şarttır.',
  },
  {
    id: 'fiz-u2-tf3',
    statement: 'İdeal bir transformatörde giriş (primer) gücü çıkış (sekonder) gücüne eşittir.',
    isTrue: true,
    correction: 'V_p · I_p = V_s · I_s eşitliğiyle gerilim yükseltilirken akım aynı oranda düşürülür.',
  },
  {
    id: 'fiz-u2-tf4',
    statement: 'Elektrik enerjisini şehirler arası hatlarda çok yüksek gerilimle taşımak, tellerdeki ısı kaybını (I²R) azaltır.',
    isTrue: true,
    correction: 'Gerilim yükseltilince iletim akımı I küçülür ve ısı kaybı I² oranında düşer.',
  },
  {
    id: 'fiz-u2-tf5',
    statement: 'Bir bobinin içindeki sabit ve hiç değişmeyen çok güçlü manyetik alan sürekli indüksiyon akımı üretir.',
    isTrue: false,
    correction: 'İndüksiyon emk için manyetik alanın güçlü olması değil, manyetik akının zamanla değişmesi (ΔΦ/Δt ≠ 0) gerekir.',
  },
  {
    id: 'fiz-u2-tf6',
    statement: 'Yıldırım çarpan kapalı metal gövdeli bir uçağın içi Faraday kafesi gibi davranarak yolcuları korur.',
    isTrue: true,
    correction: 'Elektrik yükleri iletkenin dış yüzeyinde toplanır, iç bölgede elektrik alan sıfır kalır.',
  },
];

export const FIZ_U2_K1_CONTENT: TopicContentData = {
  id: 'fiz-u2-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u2-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Yıldırım Çarpan Uçaktaki Yolcular Neden Korunur?',
      content:
        'Gökyüzünde yıldırım isabet eden metal gövdeli bir uçağın veya otomobilin içindeki insanlar neden elektrik çarpmasından etkilenmez? Yük dağılımı ve Faraday kafesi nasıl çalışır?',
    },
    {
      id: 'fiz-u2-k1-b2',
      type: 'text',
      title: '1. Coulomb Yasası, Elektrik Alan ve Faraday Kafesi',
      paragraphs: [
        'İki noktasal yük arasındaki elektriksel etkileşim kuvveti, yük büyüklüklerinin çarpımıyla doğru, aralarındaki uzaklığın karesiyle ters orantılıdır (Coulomb yasası). Aynı işaretli yükler birbirini iter, zıt işaretli yükler çeker.',
        'Bir noktadaki elektrik alan $\\vec{E}$, o noktaya konulan $+1\\text{ C}$ birim deneme yüküne etki eden kuvvettir. Kapalı bir iletken kabuğun (Faraday kafesi) üzerine gelen yükler yalnızca dış yüzeyde dağılır; bu nedenle iletken içindeki net elektrik alan sıfır ($E_{\\text{iç}} = 0$) olur ve hassas cihazlar veya yolcular elektrostatik etkilerden korunur.',
      ],
    },
    {
      id: 'fiz-u2-k1-b3',
      type: 'formula',
      title: 'Coulomb Kuvveti ve Noktasal Yükün Elektrik Alanı',
      latex: 'F = k \\frac{|q_1 \\cdot q_2|}{d^2}, \\qquad E = \\frac{F}{q_0} = k \\frac{|q|}{d^2}',
      displayMode: true,
      description:
        'Kuvvet ve elektrik alan vektörel büyüklüklerdir; birden fazla yük varsa bileşke vektörel toplama ile bulunur.',
      variables: [
        { symbol: 'k', meaning: 'Coulomb sabiti (boşlukta ≈ 9×10⁹ N·m²/C²)' },
        { symbol: 'E', meaning: 'Elektrik alan şiddeti (N/C veya V/m)' },
      ],
    },
    {
      id: 'fiz-u2-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Elektrik Alan Formülüne Yükün İşareti (-) Yazılmaz!',
      content:
        'F ve E formüllerinde yüklerin mutlak değerleri kullanılarak büyüklük hesaplanır; yükün artı ya da eksi işareti yalnızca vektörün yönünü (itme/çekme veya dışa/içe) belirlemek için kullanılır.',
    },
    {
      id: 'fiz-u2-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: İki Yük Arasındaki Bileşke Elektrik Alan',
      paragraphs: [
        'Soru: Aralarında $2d$ mesafe bulunan $+q$ ve $-q$ yüklerinin tam orta noktasındaki $O$ noktasında bileşke elektrik alan büyüklüğü kaç $\\frac{kq}{d^2}$ olur?',
        'Adım 1: $+q$ yükü $O$’daki $+1$ deneme yükünü sağa (kendinden uzağa) iter: $E_1 = \\frac{kq}{d^2}$ (sağa).',
        'Adım 2: $-q$ yükü de $O$’daki $+1$ deneme yükünü sağa (kendine doğru) çeker: $E_2 = \\frac{kq}{d^2}$ (sağa).',
        'Adım 3: İki vektör aynı yönlü olduğundan $E_{\\text{net}} = E_1 + E_2 = 2\\frac{kq}{d^2}$ olur.',
      ],
    },
    {
      id: 'fiz-u2-k1-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-elektrik-alan-faraday',
      title: 'Elektrik Alan Haritası ve Faraday Kafesi Testi',
      intro: 'Yükleri sürükleyerek alan çizgilerini ve Faraday kafesi içindeki sıfır alanı inceleyin.',
    },
    ...FIZ_U2_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u2-k1-q1',
      topicId: 'fiz-u2-k1',
      subtopicTag: 'Coulomb Yasası',
      difficulty: 'temel',
      question:
        'Aralarındaki uzaklık $d$ olan iki noktasal yük arasındaki elektriksel kuvvet $F$’dir. Yüklerden biri $2$ katına çıkarılıp aralarındaki uzaklık yarıya ($d/2$) indirilirse yeni kuvvet kaç $F$ olur?',
      options: ['$2F$', '$4F$', '$6F$', '$8F$', '$16F$'],
      correctIndex: 3,
      solutionSteps: [
        '$F\' = k \\frac{(2q_1) q_2}{(d/2)^2} = \\frac{2}{1/4} F = 8F$.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u2-k1-q2',
      topicId: 'fiz-u2-k1',
      subtopicTag: 'Faraday Kafesi',
      difficulty: 'orta',
      question:
        'Aşağıdaki uygulamalardan hangisi doğrudan Faraday kafesi ilkesine dayanır?',
      options: [
        'Tost makinesinin telinin ısınması',
        'MR (Emar) odalarının dış radyo sinyallerini engellemek için metal ağla kaplanması',
        'Baraj suyunun türbin kanatlarını döndürmesi',
        'Pusula ibresinin kuzeyi göstermesi',
        'Güneş panelinin ışıkla elektrik üretmesi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'MR odalarındaki iletken metal kafes dış elektromanyetik alanları engelleyerek temiz görüntüleme sağlar.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u2-k1-q3',
      topicId: 'fiz-u2-k1',
      subtopicTag: 'Sıfır Elektrik Alan Noktası',
      difficulty: 'ileri',
      question:
        'Aralarında $6\\text{ m}$ mesafe bulunan $+q$ ve $+4q$ yüklerini birleştiren doğru üzerinde bileşke elektrik alanın sıfır olduğu nokta $+q$ yükünden kaç metre uzaktadır?',
      options: ['$1$', '$2$', '$3$', '$4$', '$4{,}5$'],
      correctIndex: 1,
      solutionSteps: [
        'İki pozitif yük arasında $+q$’dan $x$ uzakta $\\frac{kq}{x^2} = \\frac{k(4q)}{(6 - x)^2} \\implies \\frac{1}{x} = \\frac{2}{6 - x}$.',
        '$6 - x = 2x \\implies 3x = 6 \\implies x = 2\\text{ m}$. Doğru cevap B şıkkıdır.',
      ],
    },
    ...FIZ_U2_K1_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U2_MATCHING_PAIRS,
  trueFalseCards: FIZ_U2_TRUE_FALSE_CARDS,
};

export const FIZ_U2_K2_CONTENT: TopicContentData = {
  id: 'fiz-u2-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u2-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Elektrikli Araçlarda Batarya Enerjisi Tekerlekleri Nasıl Döndürür?',
      content:
        'İçinden elektrik akımı geçen bir tel çevresinde manyetik alan oluşturur ve başka bir manyetik alan içine konulduğunda itilip çekilir. Elektrik motoru bu kuvvetle dönme hareketini nasıl üretir?',
    },
    {
      id: 'fiz-u2-k2-b2',
      type: 'text',
      title: '1. Akımın Manyetik Etkisi, Elektromıknatıs ve Manyetik Kuvvet',
      paragraphs: [
        'Üzerinden $I$ akımı geçen sonsuz uzun düz tel çevresinde çembersel manyetik alan oluşur (yönü sağ el kuralıyla bulunur: başparmak akımı, bükülen dört parmak manyetik alan çizgilerini gösterir). Akım makarasının (bobin) içine demir çekirdek yerleştirilerek elektromıknatıs elde edilir.',
        'Düzgün $\\vec{B}$ manyetik alanına konulan $L$ uzunluğundaki akım taşıyan tele $F = B I L \\sin\\theta$ büyüklüğünde manyetik kuvvet etki eder. Elektrik motorunda tel çerçevenin karşılıklı kenarlarına etki eden zıt yönlü manyetik kuvvetler bir döndürme momenti (tork) oluşturur.',
      ],
    },
    {
      id: 'fiz-u2-k2-b3',
      type: 'formula',
      title: 'Düz Telin Manyetik Alanı ve Tele Etki Eden Manyetik Kuvvet',
      latex: 'B_{\\text{tel}} = \\frac{2 K I}{d}, \\qquad F = B \\cdot I \\cdot L \\cdot \\sin\\theta',
      displayMode: true,
      description:
        'Akım taşıyan tel manyetik alan çizgilerine paralel (θ = 0°) yerleştirilirse tele etki eden manyetik kuvvet sıfır olur.',
      variables: [
        { symbol: 'B', meaning: 'Manyetik alan şiddeti (Tesla - T)' },
        { symbol: 'I, L', meaning: 'Telden geçen akım (A) ve telin manyetik alandaki boyu (m)' },
      ],
    },
    {
      id: 'fiz-u2-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Manyetik Alan İçindeki Akımsız veya Paralel Tele Kuvvet Etki Etmez!',
      content:
        'Manyetik kuvvetin oluşabilmesi için telden akım geçmesi (I ≠ 0) ve telin manyetik alana paralel olmaması (sinθ ≠ 0) gerekir; tel alana paralel ise sin0° = 0 olduğundan manyetik kuvvet sıfırdır.',
    },
    {
      id: 'fiz-u2-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Manyetik Alandaki Akım Taşıyan Tele Etki Eden Kuvvet',
      paragraphs: [
        'Soru: Şiddeti $B = 0{,}5\\text{ T}$ olan düzgün manyetik alana dik olarak yerleştirilen $L = 0{,}4\\text{ m}$ uzunluğundaki telden $I = 6\\text{ A}$ akım geçiyor. Tele etki eden manyetik kuvvet kaç Newton’dur?',
        'Adım 1: Tel alana dik olduğundan $\\sin 90^\\circ = 1$ alınır.',
        'Adım 2: $F = B \\cdot I \\cdot L = 0{,}5 \\cdot 6 \\cdot 0{,}4 = 1{,}2\\text{ N}$ bulunur.',
      ],
    },
    {
      id: 'fiz-u2-k2-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-manyetik-motor',
      title: 'Elektromıknatıs ve Basit Elektrik Motoru Laboratuvarı',
      intro: 'Akım yönü ve sarım sayısını değiştirerek bobin kutuplaşmasını ve motor dönüşünü izleyin.',
    },
    ...FIZ_U2_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u2-k2-q1',
      topicId: 'fiz-u2-k2',
      subtopicTag: 'Düz Telin Manyetik Alanı',
      difficulty: 'temel',
      question:
        'Üzerinden $I$ akımı geçen düz telden $d$ uzaklıktaki manyetik alan şiddeti $B$’dir. Akım $3I$ yapılıp uzaklık $2d$’ye çıkarılırsa manyetik alan kaç $B$ olur?',
      options: ['$\\frac{2}{3}B$', '$\\frac{3}{2}B$', '$3B$', '$6B$', '$\\frac{3}{4}B$'],
      correctIndex: 1,
      solutionSteps: [
        '$B \\propto \\frac{I}{d}$ olduğundan $B\' = \\frac{3}{2} B$ bulunur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u2-k2-q2',
      topicId: 'fiz-u2-k2',
      subtopicTag: 'Manyetik Kuvvet',
      difficulty: 'orta',
      question:
        'Düzgün $B = 2\\text{ T}$ manyetik alanla $30^\\circ$ açı yapan $L = 0{,}5\\text{ m}$ boyundaki telden $4\\text{ A}$ akım geçmektedir. Tele etki eden manyetik kuvvet kaç Newton’dur?',
      options: ['$1$', '$2$', '$2\\sqrt{3}$', '$4$', '$8$'],
      correctIndex: 1,
      solutionSteps: [
        '$F = B I L \\sin 30^\\circ = 2 \\cdot 4 \\cdot 0{,}5 \\cdot 0{,}5 = 2\\text{ N}$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u2-k2-q3',
      topicId: 'fiz-u2-k2',
      subtopicTag: 'Elektromıknatıs',
      difficulty: 'ileri',
      question:
        'Bir elektromıknatısın çekme gücünü artırmak için;\nI. Bobinin birim uzunluktaki sarım sayısını artırmak\nII. Bobinden geçen akım şiddetini artırmak\nIII. Bobinin içindeki demir çekirdeği çıkarıp tahta koymak\nişlemlerinden hangileri yapılmalıdır?',
      options: ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'],
      correctIndex: 2,
      solutionSteps: [
        'Sarım yoğunluğu ve akım şiddeti manyetik alanı artırır; demir çekirdeği tahtayla değiştirmek manyetik geçirgenliği büyük ölçüde azaltır.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...FIZ_U2_K2_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U2_MATCHING_PAIRS,
  trueFalseCards: FIZ_U2_TRUE_FALSE_CARDS,
};

export const FIZ_U2_K3_CONTENT: TopicContentData = {
  id: 'fiz-u2-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u2-k3-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Rüzgar ve Baraj Suyunun Hareketi Evimizdeki Elektriğe Nasıl Dönüşür?',
      content:
        'Elektrik motoru elektrikten hareket üretirken, santrallerdeki jeneratörler bunun tam tersini yapar: dönen bir mıknatıs veya bobin pil olmadan nasıl elektrik akımı doğurur?',
    },
    {
      id: 'fiz-u2-k3-b2',
      type: 'text',
      title: '1. Faraday ve Lenz Yasaları ile Alternatif Akım (AC)',
      paragraphs: [
        'Bir iletken çerçeveden geçen manyetik akı ($\\Phi = B A \\cos\\theta$) zamanla değiştiğinde çerçevede bir indüksiyon elektromotor kuvveti ($\\varepsilon$) ve kapalı devre varsa indüksiyon akımı oluşur (Faraday yasası). Lenz yasasına göre oluşan indüksiyon akımı, kendisini doğuran akı değişimine karşı koyacak yönde manyetik alan üretir.',
        'Jeneratörlerde türbin tarafından sabit açısal hızla döndürülen tel çerçevenin açısı sürekli değiştiği için indüklenen gerilim ve akım sinüzoidal biçimde yön ve büyüklük değiştirir; buna alternatif akım (AC) denir.',
      ],
    },
    {
      id: 'fiz-u2-k3-b3',
      type: 'formula',
      title: 'Manyetik Akı ve Faraday İndüksiyon Yasası',
      latex: '\\Phi = B \\cdot A \\cdot \\cos\\theta, \\qquad \\varepsilon = -N \\frac{\\Delta \\Phi}{\\Delta t}',
      displayMode: true,
      description:
        'Eksi işareti Lenz yasasını (akı değişimine karşı koyma yönünü) ifade eder; sarım sayısı N veya değişim hızı arttıkça emk büyür.',
      variables: [
        { symbol: '\\Phi', meaning: 'Manyetik akı (Weber - Wb)' },
        { symbol: '\\varepsilon', meaning: 'İndüksiyon elektromotor kuvveti (Volt - V)' },
        { symbol: 'N', meaning: 'Bobindeki sarım sayısı' },
      ],
    },
    {
      id: 'fiz-u2-k3-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Mıknatıs Bobin İçinde Hareketsiz Durursa Akım Oluşmaz!',
      content:
        'Çok güçlü bir mıknatısı bobinin içine koyup sabit bırakırsanız manyetik akı büyüktür ama değişimi ΔΦ = 0 olduğundan galvanometre sıfır gösterir! Akım yalnızca mıknatıs yaklaşırken, uzaklaşırken veya bobin dönerken üretilir.',
    },
    {
      id: 'fiz-u2-k3-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Faraday Yasasıyla Ortalama İndüksiyon EMK Hesabı',
      paragraphs: [
        'Soru: $N = 100$ sarımlı bir bobinden geçen manyetik akı $0{,}2\\text{ s}$ içinde $0{,}05\\text{ Wb}$’den $0{,}13\\text{ Wb}$’ye düzgün artıyor. Bobinde oluşan indüksiyon emk’sinin büyüklüğü kaç Volt’tur?',
        'Adım 1: Akı değişimi $\\Delta\\Phi = 0{,}13 - 0{,}05 = 0{,}08\\text{ Wb}$.',
        'Adım 2: $|\\varepsilon| = N \\frac{\\Delta\\Phi}{\\Delta t} = 100 \\cdot \\frac{0{,}08}{0{,}2} = 40\\text{ V}$ bulunur.',
      ],
    },
    {
      id: 'fiz-u2-k3-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-induksiyon-ac',
      title: 'Faraday İndüksiyon Bobini ve AC Jeneratör',
      intro: 'Mıknatıs hızını ve sarım sayısını değiştirerek galvanometre sapmasını ve AC dalgasını inceleyin.',
    },
    ...FIZ_U2_K3_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u2-k3-q1',
      topicId: 'fiz-u2-k3',
      subtopicTag: 'Faraday Yasası',
      difficulty: 'temel',
      question:
        '$N = 50$ sarımlı bir bobindeki manyetik akı $0{,}5\\text{ s}$’de $0{,}2\\text{ Wb}$ azalırsa oluşan indüksiyon emk’sinin büyüklüğü kaç Volt olur?',
      options: ['$5$', '$10$', '$20$', '$40$', '$50$'],
      correctIndex: 2,
      solutionSteps: [
        '$|\\varepsilon| = 50 \\cdot \\frac{0{,}2}{0{,}5} = 20\\text{ V}$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u2-k3-q2',
      topicId: 'fiz-u2-k3',
      subtopicTag: 'Lenz Yasası',
      difficulty: 'orta',
      question:
        'Bir çubuk mıknatısın N kutbu bir bobine doğru hızla yaklaştırılırken bobinin mıknatısa bakan ucunda hangi kutup oluşur ve neden?',
      options: [
        'S kutbu oluşur, mıknatısı içeri çeker.',
        'N kutbu oluşur, Lenz yasası gereği yaklaşmayı engellemek için mıknatısı iter.',
        'Kutup oluşmaz, yalnızca ısı açığa çıkar.',
        'Mıknatısın kutupları ters döner.',
        'Akım yalnızca mıknatıs durduktan sonra başlar.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Lenz yasasına göre indüksiyon akımı artan akıya karşı koymak için yaklaşan N kutbunu itecek biçimde aynı (N) kutbu oluşturur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u2-k3-q3',
      topicId: 'fiz-u2-k3',
      subtopicTag: 'Jeneratör ve AC',
      difficulty: 'ileri',
      question:
        'Düzgün manyetik alanda sabit frekansla dönen bir AC jeneratörünün dönme frekansı $2$ katına çıkarılırsa üretilen alternatif gerilimin maksimum değeri ($\\varepsilon_{\\max}$) ve frekansı nasıl değişir?',
      options: [
        'İkisi de değişmez.',
        'Frekans $2$ katına çıkar, $\\varepsilon_{\\max}$ yarıya iner.',
        'İkisi de $2$ katına çıkar.',
        'Frekans değişmez, $\\varepsilon_{\\max}$ $4$ katına çıkar.',
        'İkisi de yarıya iner.',
      ],
      correctIndex: 2,
      solutionSteps: [
        '$\\varepsilon_{\\max} = N B A \\omega = N B A (2\\pi f)$ olduğundan frekans 2 katına çıkınca hem AC frekansı hem de maksimum emk 2 katına çıkar.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...FIZ_U2_K3_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U2_MATCHING_PAIRS,
  trueFalseCards: FIZ_U2_TRUE_FALSE_CARDS,
};

export const FIZ_U2_K4_CONTENT: TopicContentData = {
  id: 'fiz-u2-k4',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u2-k4-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Elektrik Hatlarda Neden Çok Yüksek Gerilimle Taşınır?',
      content:
        'Santrallerde üretilen elektrik şehirler arası kablolarda yüz binlerce volta çıkarılır, mahalle trafolarında 220 V’a, telefon adaptöründe ise 5 V’a indirilir. Transformatör bunu enerji yok etmeden nasıl başarır?',
    },
    {
      id: 'fiz-u2-k4-b2',
      type: 'text',
      title: '1. Transformatörlerin Yapısı ve Çalışma İlkesi',
      paragraphs: [
        'Transformatör, ortak bir yumuşak demir çekirdek üzerine sarılmış giriş (primer, $N_p$) ve çıkış (sekonder, $N_s$) bobinlerinden oluşur. Primer bobine uygulanan alternatif gerilim çekirdekte sürekli değişen manyetik akı yaratır ve sekonder bobinde gerilim indükler.',
        '$N_s > N_p$ ise yükseltici, $N_s < N_p$ ise alçaltıcı transformatördür. Uzun mesafeli güç iletiminde gerilim yükseltilerek akım ($I = P/V$) küçültülür; böylece tellerdeki $P_{\\text{kayıp}} = I^2 R$ ısı kaybı büyük ölçüde önlenir.',
      ],
    },
    {
      id: 'fiz-u2-k4-b3',
      type: 'formula',
      title: 'İdeal Transformatör Denklemleri ve Verim',
      latex: '\\frac{V_p}{V_s} = \\frac{N_p}{N_s}, \\qquad V_p \\cdot I_p = V_s \\cdot I_s \\;(\\text{ideal}), \\qquad \\eta = \\frac{V_s \\cdot I_s}{V_p \\cdot I_p}',
      displayMode: true,
      description:
        'İdeal (%100 verimli) transformatörde gerilim hangi oranda yükselirse akım da aynı oranda düşer; güç korunur.',
      variables: [
        { symbol: 'N_p, N_s', meaning: 'Primer (giriş) ve sekonder (çıkış) sarım sayıları' },
        { symbol: '\\eta', meaning: 'Transformatör verimi (çıkış gücü / giriş gücü)' },
      ],
    },
    {
      id: 'fiz-u2-k4-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Yükseltici Transformatör Enerji veya Güç Üretmez!',
      content:
        'Gerilimi 10 katına çıkaran bir transformatör enerjiyi 10 katına çıkarmaz! Enerjinin korunumu gereği gerilim 10 kat artarken akım 10 kat azalır ve ideal durumda çıkış gücü giriş gücünü asla geçemez.',
    },
    {
      id: 'fiz-u2-k4-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: İdeal Alçaltıcı Transformatör Hesabı',
      paragraphs: [
        'Soru: Primerinde $N_p = 1000$, sekonderinde $N_s = 250$ sarım bulunan ideal bir transformatörün girişine $V_p = 220\\text{ V}$ AC uygulanıyor. Çıkış akımı $I_s = 4\\text{ A}$ ise çıkış gerilimi $V_s$ ve giriş akımı $I_p$ kaçtır?',
        'Adım 1: $\\frac{220}{V_s} = \\frac{1000}{250} = 4 \\implies V_s = 55\\text{ V}$.',
        'Adım 2: İdeal olduğundan $V_p I_p = V_s I_s \\implies 220 \\cdot I_p = 55 \\cdot 4 \\implies I_p = 1\\text{ A}$ bulunur.',
      ],
    },
    {
      id: 'fiz-u2-k4-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-transformator',
      title: 'Transformatör ve Güç İletim Hattı Tezgahı',
      intro: 'Sarım sayılarını ve AC/DC anahtarını değiştirerek çıkış gerilimini test edin.',
    },
    ...FIZ_U2_K4_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u2-k4-q1',
      topicId: 'fiz-u2-k4',
      subtopicTag: 'Sarım-Gerilim Oranı',
      difficulty: 'temel',
      question:
        '$N_p = 400$ ve $N_s = 1200$ sarımlı bir transformatörün primerine $60\\text{ V}$ alternatif gerilim uygulanırsa sekonder gerilimi kaç Volt olur?',
      options: ['$20$', '$60$', '$120$', '$180$', '$240$'],
      correctIndex: 3,
      solutionSteps: [
        '$\\frac{60}{V_s} = \\frac{400}{1200} = \\frac{1}{3} \\implies V_s = 180\\text{ V}$.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u2-k4-q2',
      topicId: 'fiz-u2-k4',
      subtopicTag: 'AC/DC Çalışma Koşulu',
      difficulty: 'orta',
      question:
        '$N_p = 100$ ve $N_s = 500$ sarımlı bir transformatörün girişine $12\\text{ V}$’luk sabit doğru akım (DC) pili bağlanırsa sürekli durumda çıkış gerilimi kaç Volt ölçülür?',
      options: ['$0$', '$2{,}4$', '$12$', '$60$', '$120$'],
      correctIndex: 0,
      solutionSteps: [
        'Sabit DC gerilimi çekirdekte değişen manyetik akı oluşturmaz; bu nedenle sekonderde gerilim indüklenmez ($V_s = 0\\text{ V}$).',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u2-k4-q3',
      topicId: 'fiz-u2-k4',
      subtopicTag: 'Verim',
      difficulty: 'ileri',
      question:
        'Verimi %80 olan bir transformatörün giriş gücü $500\\text{ W}$ ve çıkış gerilimi $100\\text{ V}$’tur. Çıkış akımı $I_s$ kaç Amper’dir?',
      options: ['$2$', '$3$', '$4$', '$5$', '$6{,}25$'],
      correctIndex: 2,
      solutionSteps: [
        'Çıkış gücü $P_s = 0{,}80 \\cdot 500 = 400\\text{ W}$.',
        '$P_s = V_s \\cdot I_s \\implies 400 = 100 \\cdot I_s \\implies I_s = 4\\text{ A}$. Doğru cevap C şıkkıdır.',
      ],
    },
    ...FIZ_U2_K4_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U2_MATCHING_PAIRS,
  trueFalseCards: FIZ_U2_TRUE_FALSE_CARDS,
};

export const FIZ_U2_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'fiz-u2-exam-q1',
    topicId: 'fiz-u2-k1',
    subtopicTag: 'Elektrik Alan',
    difficulty: 'temel',
    question:
      'Elektrik alan çizgileri ile ilgili aşağıdakilerden hangisi YANLIŞTIR?',
    options: [
      'Pozitif yükten dışa, negatif yüke içe yönelirler.',
      'Çizgilerin sıklaştığı yerde elektrik alan daha şiddetlidir.',
      'İki elektrik alan çizgisi uzayda bir noktada dik kesişebilir.',
      'Yük büyüklüğü arttıkça yükten çıkan çizgi sayısı artar.',
      'Kapalı iletken Faraday kafesi içinde net elektrik alan sıfırdır.',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Elektrik alan çizgileri hiçbir noktada kesişmez; kesişselerdi aynı noktada iki farklı alan yönü olurdu.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u2-exam-q2',
    topicId: 'fiz-u2-k2',
    subtopicTag: 'Manyetik Kuvvet',
    difficulty: 'orta',
    question:
      'Aynı yönde akım taşıyan paralel iki uzun düz tel birbirine nasıl bir manyetik kuvvet uygular?',
    options: [
      'Birbirini çeker.',
      'Birbirini iter.',
      'Hiç kuvvet uygulamaz.',
      'Yalnızca büyük akımlı tel diğerini iter.',
      'Telleri kendi ekseninde döndürür.',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Sağ el kuralına göre aynı yönde akım taşıyan paralel teller birbirini çeker, zıt yönlü akımlar birbirini iter.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u2-exam-q3',
    topicId: 'fiz-u2-k2',
    subtopicTag: 'Elektrik Motoru',
    difficulty: 'temel',
    question:
      'Elektrik motoru ve jeneratörün temel enerji dönüşümleri sırasıyla hangisidir?',
    options: [
      'Motor: Mekanik → Elektrik | Jeneratör: Elektrik → Mekanik',
      'Motor: Elektrik → Mekanik | Jeneratör: Mekanik → Elektrik',
      'Motor: Isı → Elektrik | Jeneratör: Işık → Mekanik',
      'Her ikisi de yalnızca mekanik enerjiyi ısıya çevirir.',
      'Her ikisi de yalnızca kimyasal enerjiyi depolamak için kullanılır.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Elektrik motoru elektrik enerjisini dönme (mekanik) enerjisine, jeneratör ise mekanik hareketi elektrik enerjisine dönüştürür.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u2-exam-q4',
    topicId: 'fiz-u2-k3',
    subtopicTag: 'İndüksiyon EMK',
    difficulty: 'orta',
    question:
      'Yüzey alanı $0{,}2\\text{ m}^2$ olan tek sarımlı çerçeve $B = 0{,}5\\text{ T}$ manyetik alana dik iken $0{,}1\\text{ s}$’de alan dışına tamamen çıkarılıyor. Ortalama indüksiyon emk’si kaç Volt’tur?',
    options: ['$0{,}1$', '$0{,}5$', '$1$', '$2$', '$5$'],
    correctIndex: 2,
    solutionSteps: [
      'İlk akı $\\Phi_1 = 0{,}5 \\cdot 0{,}2 = 0{,}1\\text{ Wb}$, son akı $\\Phi_2 = 0$.',
      '$|\\varepsilon| = \\frac{0{,}1}{0{,}1} = 1\\text{ V}$. Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u2-exam-q5',
    topicId: 'fiz-u2-k4',
    subtopicTag: 'Transformatör Akımı',
    difficulty: 'orta',
    question:
      'İdeal bir yükseltici transformatör giriş gerilimini $5$ katına çıkarıyorsa giriş akımının çıkış akımına oranı $\\frac{I_p}{I_s}$ kaçtır?',
    options: ['$\\frac{1}{25}$', '$\\frac{1}{5}$', '$1$', '$5$', '$25$'],
    correctIndex: 3,
    solutionSteps: [
      '$V_p I_p = V_s I_s \\implies \\frac{I_p}{I_s} = \\frac{V_s}{V_p} = 5$.',
      'Doğru cevap D şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u2-exam-q6',
    topicId: 'fiz-u2-k4',
    subtopicTag: 'Güç İletimi',
    difficulty: 'ileri',
    question:
      'Bir enerji hattında taşınan güç sabit tutulup iletim gerilimi $10$ katına çıkarılırsa, aynı kablolarda ısıya dönüşen güç kaybı ($I^2 R$) nasıl değişir?',
    options: [
      '$10$ katına çıkar.',
      '$10$’da birine iner.',
      '$100$’de birine iner.',
      'Değişmez.',
      '$100$ katına çıkar.',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Güç sabitken gerilim $10$ kat artınca akım $I$ değeri $10$’da birine iner.',
      'Isı kaybı $I^2 R$ ile orantılı olduğundan $(1/10)^2 = 1/100$’üne düşer. Doğru cevap C şıkkıdır.',
    ],
  },
  ...FIZ_U2_EK_UNIT_EXAM_QUESTIONS,
];

export const FIZ_U2_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'fiz-u2-par-1',
    letter: 'A',
    prompt: 'Yönü ve şiddeti zamanla sinüzoidal olarak değişen akım türü (AC).',
    acceptedAnswers: ['alternatif akım', 'alternatif akim', 'ac'],
    explanation: 'Transformatörler yalnızca alternatif akım ile çalışır.',
  },
  {
    id: 'fiz-u2-par-2',
    letter: 'C',
    prompt: 'İki noktasal yük arasındaki itme-çekme kuvvetini tanımlayan yasanın adı.',
    acceptedAnswers: ['coulomb yasası', 'coulomb yasasi', 'coulomb'],
    explanation: 'F = k·|q₁q₂|/d² bağıntısıyla ifade edilir.',
  },
  {
    id: 'fiz-u2-par-3',
    letter: 'E',
    prompt: 'Akım geçen bobinin içine demir çekirdek yerleştirilerek yapılan, açılıp kapatılabilen mıknatıs.',
    acceptedAnswers: ['elektromıknatıs', 'elektromiknatis'],
    explanation: 'Akım kesildiğinde manyetik özelliğini yitirir.',
  },
  {
    id: 'fiz-u2-par-4',
    letter: 'F',
    prompt: 'İç bölgesindeki elektrik alanı sıfırlayarak yıldırım ve elektromanyetik etkilerden koruyan iletken yapı.',
    acceptedAnswers: ['faraday kafesi', 'faraday'],
    explanation: 'Uçak gövdeleri ve MR odaları Faraday kafesi ilkesiyle korunur.',
  },
  {
    id: 'fiz-u2-par-5',
    letter: 'İ',
    prompt: 'Manyetik akı değişimi sonucu devrede pil olmadan oluşan gerilim ve akım olgusu.',
    acceptedAnswers: ['İndüksiyon', 'indüksiyon', 'induksiyon', 'indüksiyon akımı'],
    explanation: 'Faraday yasasına göre ε = -N·ΔΦ/Δt ile hesaplanır.',
  },
  {
    id: 'fiz-u2-par-6',
    letter: 'J',
    prompt: 'Mekanik dönme enerjisini elektromanyetik indüksiyonla elektrik enerjisine çeviren makine.',
    acceptedAnswers: ['jeneratör', 'jenerator', 'üreteç'],
    explanation: 'Hidroelektrik ve rüzgar santrallerinin kalbidir.',
  },
  {
    id: 'fiz-u2-par-7',
    letter: 'L',
    prompt: 'İndüksiyon akımının kendisini oluşturan akı değişimine karşı koyacak yönde oluştuğunu belirten yasa.',
    acceptedAnswers: ['lenz yasası', 'lenz yasasi', 'lenz'],
    explanation: 'Faraday denklemindeki eksi işareti Lenz yasasını temsil eder.',
  },
  {
    id: 'fiz-u2-par-8',
    letter: 'M',
    prompt: 'Bir yüzeyden dik geçen manyetik alan çizgilerinin toplam ölçüsü (birimi Weber).',
    acceptedAnswers: ['manyetik akı', 'manyetik aki'],
    explanation: 'Φ = B·A·cosθ formülüyle hesaplanır.',
  },
  {
    id: 'fiz-u2-par-9',
    letter: 'P',
    prompt: 'Transformatörde alternatif gerilimin uygulandığı giriş bobini.',
    acceptedAnswers: ['primer', 'primer bobin'],
    explanation: 'Çıkış bobinine ise sekonder bobin denir.',
  },
  {
    id: 'fiz-u2-par-10',
    letter: 'T',
    prompt: 'Alternatif gerilimi sarım sayıları oranında yükseltip alçaltabilen aygıt.',
    acceptedAnswers: ['transformatör', 'transformator', 'trafo'],
    explanation: 'V_p / V_s = N_p / N_s oranıyla çalışır.',
  },
  ...FIZ_U2_EK_PAROLLA_ITEMS,
];
