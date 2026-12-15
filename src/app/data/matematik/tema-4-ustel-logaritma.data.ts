import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  MAT_T4_EK_MATCHING_PAIRS,
  MAT_T4_EK_PAROLLA_ITEMS,
  MAT_T4_EK_UNIT_EXAM_QUESTIONS,
  MAT_T4_K1_EK_BLOCKS,
  MAT_T4_K1_EK_QUESTIONS,
  MAT_T4_K2_EK_BLOCKS,
  MAT_T4_K2_EK_QUESTIONS,
  MAT_T4_K3_EK_BLOCKS,
  MAT_T4_K3_EK_QUESTIONS,
} from './tema-4-ustel-logaritma.ek.data';

export const MAT_T4_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'mat-t4-m1',
    concept: 'Üstel Fonksiyon',
    definition: 'a ∈ ℝ⁺ - {1} olmak üzere f(x) = aˣ biçiminde tanımlanan bire bir ve örten fonksiyon.',
  },
  {
    id: 'mat-t4-m2',
    concept: 'Euler Sayısı (e)',
    definition: 'Yaklaşık 2,71828 değerine sahip olan ve doğal logaritmanın tabanını oluşturan irrasyonel sayı.',
  },
  {
    id: 'mat-t4-m3',
    concept: 'Logaritmik Fonksiyon',
    definition: 'y = aˣ üstel fonksiyonunun tersi olan x = aʸ ⇔ y = logₐ(x) fonksiyonu.',
  },
  {
    id: 'mat-t4-m4',
    concept: 'Doğal Logaritma (ln)',
    definition: 'Tabanı e sayısı olan logₑ(x) = ln(x) logaritma fonksiyonu.',
  },
  {
    id: 'mat-t4-m5',
    concept: 'Yatay Asimptot',
    definition: 'f(x) = aˣ grafiğinin x sonsuza giderken yaklaştığı ancak kesmediği y = 0 doğrusu.',
  },
  {
    id: 'mat-t4-m6',
    concept: 'Taban Değiştirme Kuralı',
    definition: 'logₐ(b) ifadesini istenen pozitif c ≠ 1 tabanında log_c(b) / log_c(a) olarak yazma kuralı.',
  },
  ...MAT_T4_EK_MATCHING_PAIRS,
];

export const MAT_T4_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'mat-t4-tf1',
    statement: 'f(x) = (1/2)ˣ üstel fonksiyonu tüm reel sayılarda azalandır.',
    isTrue: true,
    correction: '0 < a < 1 olduğundan x büyüdükçe (1/2)ˣ değeri sıfıra doğru azalır.',
  },
  {
    id: 'mat-t4-tf2',
    statement: 'log₂(x) fonksiyonunun grafiği y = 2ˣ grafiğinin y = x doğrusuna göre simetriğidir.',
    isTrue: true,
    correction: 'Birbirinin tersi olan tüm fonksiyonların grafikleri y = x doğrusuna göre simetriktir.',
  },
  {
    id: 'mat-t4-tf3',
    statement: 'log₁₀(0) değeri 1’e eşittir.',
    isTrue: false,
    correction: 'Logaritmanın içi kesinlikle pozitif olmalıdır (x > 0); log₁₀(1) = 0’dır.',
  },
  {
    id: 'mat-t4-tf4',
    statement: 'logₐ(x · y) = logₐ(x) + logₐ(y) eşitliği pozitif x ve y değerleri için geçerlidir.',
    isTrue: true,
    correction: 'Çarpımın logaritması, aynı tabandaki logaritmaların toplamına eşittir.',
  },
  {
    id: 'mat-t4-tf5',
    statement: '0 < a < 1 tabanlı logaritmik eşitsizlikte logaritma kaldırılırken eşitsizlik yönü değişmez.',
    isTrue: false,
    correction: '0 < a < 1 iken logₐ(x) azalan olduğu için eşitsizlik yön değiştirir.',
  },
  {
    id: 'mat-t4-tf6',
    statement: 'f(x) = 3ˣ fonksiyonunun görüntü kümesi pozitif reel sayılar (0, +∞) aralığıdır.',
    isTrue: true,
    correction: 'Pozitif bir sayının hiçbir reel kuvveti 0 veya negatif olamaz.',
  },
];

export const MAT_T4_K1_CONTENT: TopicContentData = {
  id: 'mat-t4-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t4-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Bakteri Çoğalması ve Radyoaktif Yarılanma Nasıl Modellenir?',
      content:
        'Bir bakteri kültürü her saatte ikiye katlanarak büyürken, radyoaktif bir izotop belirli aralıklarla yarıya iner. Bu hızlı büyüme ve azalma süreçlerini doğrusal değil üstel fonksiyonlarla nasıl ifade ederiz?',
    },
    {
      id: 'mat-t4-k1-b2',
      type: 'text',
      title: '1. Üstel Fonksiyonun Tanımı ve Nitel Özellikleri',
      paragraphs: [
        '$a \\in \\mathbb{R}^+ \\setminus \\{1\\}$ olmak üzere $f: \\mathbb{R} \\to \\mathbb{R}^+$, $f(x) = a^x$ fonksiyonuna üstel fonksiyon denir. Taban $a > 1$ ise fonksiyon artan (üstel büyüme), $0 < a < 1$ ise fonksiyon azalan (üstel azalma) olur.',
        'Her üstel fonksiyon $f(0) = a^0 = 1$ olduğundan $(0, 1)$ noktasından geçer, $y = 0$ (x ekseni) yatay asimptotudur ve $\\mathbb{R}$’den $\\mathbb{R}^+$’ya bire bir ve örtendir.',
      ],
    },
    {
      id: 'mat-t4-k1-b3',
      type: 'formula',
      title: 'Üstel Büyüme-Azalma ve Dönüşüm Modeli',
      latex: 'f(x) = a^x \\;(a > 0,\\; a \\ne 1), \\qquad g(x) = k \\cdot a^{mx + r} + s \\quad (\\text{Yatay Asimptot: } y = s)',
      displayMode: true,
      description:
        'Euler sayısı e ≈ 2,71828 tabanlı f(x) = eˣ fonksiyonu sürekli büyüme ve bileşik faiz modellerinin temelidir.',
      variables: [
        { symbol: 'a', meaning: 'Pozitif ve 1’den farklı üstel taban' },
        { symbol: 'y = s', meaning: 'Düşey öteleme sonrası yeni yatay asimptot doğrusu' },
      ],
    },
    {
      id: 'mat-t4-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: f(x) = 1ˣ ve f(x) = (-2)ˣ Üstel Fonksiyon Değildir!',
      content:
        'Taban a = 1 alındığında 1ˣ = 1 sabit fonksiyon olur (bire bir değildir). Negatif tabanlarda ise x = 1/2 gibi rasyonel üslerde reel sonuç çıkmadığı için taban mutlaka a > 0 ve a ≠ 1 olmalıdır.',
    },
    {
      id: 'mat-t4-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Bakteri Popülasyonu Modellemesi',
      paragraphs: [
        'Soru: Başlangıçta $200$ bakteri bulunan bir kültürde bakteri sayısı her saatte $3$ katına çıkmaktadır. $t$ saat sonraki bakteri sayısını veren $N(t)$ fonksiyonunu yazıp $t = 4$ saat sonraki sayıyı hesaplayınız.',
        'Adım 1: Her saat 3 kat artış olduğundan model $N(t) = 200 \\cdot 3^t$ biçimindedir.',
        'Adım 2: $t = 4$ için $N(4) = 200 \\cdot 3^4 = 200 \\cdot 81 = 16\\,200$ bakteri bulunur.',
      ],
    },
    {
      id: 'mat-t4-k1-b6',
      type: 'simulation',
      simulationId: 'sim-mat-ustel-lab',
      title: 'Üstel Büyüme-Azalma ve Dönüşüm Laboratuvarı',
      intro: 'Taban a değerini 0 < a < 1 ve a > 1 aralıklarında değiştirerek eğri davranışını gözlemleyin.',
    },
    ...MAT_T4_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t4-k1-q1',
      topicId: 'mat-t4-k1',
      subtopicTag: 'Üstel Fonksiyon Tanımı',
      difficulty: 'temel',
      question:
        '$f(x) = (2m - 5)^x$ fonksiyonu $\\mathbb{R}$’de artan bir üstel fonksiyon olduğuna göre $m$’nin alabileceği en küçük tam sayı değeri kaçtır?',
      options: ['$2$', '$3$', '$4$', '$5$', '$6$'],
      correctIndex: 2,
      solutionSteps: [
        'Artan üstel fonksiyon için taban $1$’den büyük olmalıdır: $2m - 5 > 1 \\implies 2m > 6 \\implies m > 3$.',
        'En küçük tam sayı değeri $m = 4$’tür. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t4-k1-q2',
      topicId: 'mat-t4-k1',
      subtopicTag: 'Yatay Asimptot',
      difficulty: 'orta',
      question:
        '$g(x) = 2^{x - 1} + 3$ fonksiyonunun yatay asimptot doğrusu ve görüntü kümesi aşağıdakilerden hangisidir?',
      options: [
        '$y = 1$ ve $(1, +\\infty)$',
        '$y = 3$ ve $(3, +\\infty)$',
        '$y = -3$ ve $(-3, +\\infty)$',
        '$y = 0$ ve $(0, +\\infty)$',
        '$y = 2$ ve $(2, +\\infty)$',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Her $x \\in \\mathbb{R}$ için $2^{x - 1} > 0$ olduğundan $g(x) > 3$ olur.',
        'Yatay asimptot $y = 3$ ve görüntü kümesi $(3, +\\infty)$’dur. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'mat-t4-k1-q3',
      topicId: 'mat-t4-k1',
      subtopicTag: 'Üstel Azalma',
      difficulty: 'ileri',
      question:
        'Başlangıç kütlesi $64\\text{ g}$ olan radyoaktif bir maddenin yarılanma süresi $5$ yıldır. $15$ yıl sonunda geriye kaç gram madde kalır?',
      options: ['$2$', '$4$', '$8$', '$16$', '$32$'],
      correctIndex: 2,
      solutionSteps: [
        'Model $M(t) = 64 \\cdot (\\frac{1}{2})^{t/5}$ şeklindedir.',
        '$t = 15$ için $M(15) = 64 \\cdot (\\frac{1}{2})^3 = 64 \\cdot \\frac{1}{8} = 8\\text{ g}$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...MAT_T4_K1_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T4_MATCHING_PAIRS,
  trueFalseCards: MAT_T4_TRUE_FALSE_CARDS,
};

export const MAT_T4_K2_CONTENT: TopicContentData = {
  id: 'mat-t4-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t4-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Depremler ve Ses Şiddeti Neden Logaritmik Ölçekle Ölçülür?',
      content:
        '7 büyüklüğündeki bir deprem, 5 büyüklüğündeki bir depremden yalnızca 2 birim değil, yüzlerce kat daha fazla enerji açığa çıkarır. Çok geniş büyüklük aralıklarını yönetilebilir sayılara sıkıştıran logaritma nasıl çalışır?',
    },
    {
      id: 'mat-t4-k2-b2',
      type: 'text',
      title: '1. Üstel Fonksiyonun Tersi: Logaritma ve Tanım Koşulları',
      paragraphs: [
        '$a > 0, a \\ne 1$ olmak üzere $y = a^x$ üstel fonksiyonunun tersi $x = \\log_a y$ biçiminde tanımlanır; yani $\\log_a b = c \\iff a^c = b$ denkliği geçerlidir. Grafiksel olarak $y = \\log_a x$, $y = a^x$ eğrisinin $y = x$ doğrusuna göre simetriğidir ve $x = 0$ düşey asimptotudur.',
        'Tabanı $10$ olan logaritmaya onluk logaritma ($\\log x$), tabanı $e$ olan logaritmaya doğal logaritma ($\\ln x$) denir. $\\log_a(f(x))$ ifadesinin tanımlı olması için $a > 0$, $a \\ne 1$ ve $f(x) > 0$ koşullarının üçü birden sağlanmalıdır.',
      ],
    },
    {
      id: 'mat-t4-k2-b3',
      type: 'formula',
      title: 'Temel Logaritma İşlem Kuralları',
      latex: '\\log_a(x\\cdot y) = \\log_a x + \\log_a y, \\quad \\log_a\\!\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y, \\quad \\log_{a^m}(x^n) = \\frac{n}{m}\\log_a x, \\quad \\log_a b = \\frac{\\log_c b}{\\log_c a}',
      displayMode: true,
      description:
        'Ayrıca logₐ(1) = 0, logₐ(a) = 1 ve a^(logₐ b) = b temel özdeşlikleri tüm hesaplamalarda kullanılır.',
      variables: [
        { symbol: '\\log x', meaning: '10 tabanında onluk logaritma' },
        { symbol: '\\ln x', meaning: 'e tabanında doğal logaritma (ln e = 1)' },
      ],
    },
    {
      id: 'mat-t4-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: log(x + y) ≠ log(x) + log(y)!',
      content:
        'Toplamın logaritması ayrı ayrı logaritmaların toplamına eşit değildir! Toplama kuralı yalnızca çarpımın logaritması için geçerlidir: logₐ(x · y) = logₐ(x) + logₐ(y).',
    },
    {
      id: 'mat-t4-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Logaritma İşlemleri ve Taban Değiştirme',
      paragraphs: [
        'Soru: $\\log_2 24 - \\log_2 3 + \\ln e^4$ ifadesinin değerini hesaplayınız.',
        'Adım 1: Aynı tabandaki farkı bölüme çevirelim: $\\log_2 24 - \\log_2 3 = \\log_2\\!\\left(\\frac{24}{3}\\right) = \\log_2 8 = \\log_2(2^3) = 3$.',
        'Adım 2: $\\ln e^4 = 4 \\cdot \\ln e = 4 \\cdot 1 = 4$.',
        'Adım 3: Toplam değer $3 + 4 = 7$ olur.',
      ],
    },
    {
      id: 'mat-t4-k2-b6',
      type: 'simulation',
      simulationId: 'sim-mat-ustel-log-ayna',
      title: 'Üstel-Logaritma (y = x) Ayna Simetrisi ve Ölçek Labı',
      intro: 'aˣ ve logₐ(x) grafiklerinin y = x doğrusuna göre katlanarak çakışmasını izleyin.',
    },
    ...MAT_T4_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t4-k2-q1',
      topicId: 'mat-t4-k2',
      subtopicTag: 'Logaritma Tanım Kümesi',
      difficulty: 'temel',
      question:
        '$f(x) = \\log_3(2x - 8)$ fonksiyonunun en geniş tanım kümesi aşağıdakilerden hangisidir?',
      options: ['$(-\\infty, 4)$', '$(4, +\\infty)$', '$[4, +\\infty)$', '$(8, +\\infty)$', '$\\mathbb{R} \\setminus \\{4\\}$'],
      correctIndex: 1,
      solutionSteps: [
        'Logaritmanın içi kesinlikle pozitif olmalıdır: $2x - 8 > 0 \\implies x > 4$.',
        'En geniş tanım kümesi $(4, +\\infty)$ olur. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'mat-t4-k2-q2',
      topicId: 'mat-t4-k2',
      subtopicTag: 'Logaritma İşlemleri',
      difficulty: 'orta',
      question:
        '$\\log_6 4 + \\log_6 9 + \\log_5 125$ işleminin sonucu kaçtır?',
      options: ['$3$', '$4$', '$5$', '$6$', '$7$'],
      correctIndex: 2,
      solutionSteps: [
        '$\\log_6 4 + \\log_6 9 = \\log_6(4 \\cdot 9) = \\log_6 36 = 2$.',
        '$\\log_5 125 = \\log_5(5^3) = 3$. Toplam $2 + 3 = 5$ olur.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t4-k2-q3',
      topicId: 'mat-t4-k2',
      subtopicTag: 'Taban Değiştirme',
      difficulty: 'ileri',
      question:
        '$\\log_2 3 \\cdot \\log_3 5 \\cdot \\log_5 16$ çarpımının değeri kaçtır?',
      options: ['$2$', '$3$', '$4$', '$8$', '$16$'],
      correctIndex: 2,
      solutionSteps: [
        'Zincir (taban değiştirme) kuralıyla ara tabanlar sadeleşir: $\\log_2 16 = \\log_2(2^4) = 4$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...MAT_T4_K2_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T4_MATCHING_PAIRS,
  trueFalseCards: MAT_T4_TRUE_FALSE_CARDS,
};

export const MAT_T4_K3_CONTENT: TopicContentData = {
  id: 'mat-t4-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t4-k3-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Bir Popülasyon Hedef Büyüklüğe Ne Zaman Ulaşır?',
      content:
        'Bilinmeyenin üste çıktığı 2ᵗ = 10 gibi bir denklemde t süresini tam olarak nasıl bulur, logaritmik eşitsizliklerde tabanın 1’den küçük olduğu durumlarda çözüm aralığını hatasız nasıl belirleriz?',
    },
    {
      id: 'mat-t4-k3-b2',
      type: 'text',
      title: '1. Üstel ve Logaritmik Denklemler',
      paragraphs: [
        'Üstel denklemlerde tabanlar eşitlenebiliyorsa $a^{f(x)} = a^{g(x)} \\iff f(x) = g(x)$ kullanılır; tabanlar eşitlenemiyorsa iki tarafın logaritması alınır ($a^x = b \\iff x = \\log_a b$).',
        'Logaritmik denklemlerde $\\log_a f(x) = c \\iff f(x) = a^c$ veya $\\log_a f(x) = \\log_a g(x) \\iff f(x) = g(x)$ uygulanır; ancak bulunan her kök mutlaka tanım koşulu ($f(x) > 0, g(x) > 0$) ile kontrol edilmelidir.',
      ],
    },
    {
      id: 'mat-t4-k3-b3',
      type: 'formula',
      title: 'Logaritmik Eşitsizliklerde Taban Kuralı',
      latex: '\\begin{aligned} a > 1 &: \\quad \\log_a f(x) < \\log_a g(x) \\iff 0 < f(x) < g(x) \\\\ 0 < a < 1 &: \\quad \\log_a f(x) < \\log_a g(x) \\iff f(x) > g(x) > 0 \\end{aligned}',
      displayMode: true,
      description:
        'Taban 1’den büyükse eşitsizlik yönü korunur; taban 0 ile 1 arasındaysa eşitsizlik yön değiştirir ve pozitiflik şartı asla unutulmaz.',
      variables: [
        { symbol: 'a > 1', meaning: 'Artan logaritma (yön aynı kalır)' },
        { symbol: '0 < a < 1', meaning: 'Azalan logaritma (yön ters döner)' },
      ],
    },
    {
      id: 'mat-t4-k3-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Tanım Kümesini İhmal Edip Yalancı Kök Almak!',
      content:
        'log₂(x - 1) + log₂(x - 3) = 3 denkleminden x = 5 ve x = -1 çıkar. x = -1 değeri logaritmanın içini negatif yaptığı için geçersiz (yalancı) köktür ve çözüm kümesine kesinlikle alınmaz!',
    },
    {
      id: 'mat-t4-k3-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Azalan Tabanlı Logaritmik Eşitsizlik',
      paragraphs: [
        'Soru: $\\log_{1/2}(x - 3) \\ge -2$ eşitsizliğinin çözüm aralığını bulunuz.',
        'Adım 1: Tanım şartı gereği $x - 3 > 0 \\implies x > 3$ olmalıdır.',
        'Adım 2: Taban $a = \\frac{1}{2} \\in (0, 1)$ olduğundan eşitsizlik yön değiştirir: $x - 3 \\le (\\frac{1}{2})^{-2} = 4 \\implies x \\le 7$.',
        'Adım 3: İki koşul kesiştirildiğinde çözüm kümesi $(3, 7]$ bulunur.',
      ],
    },
    {
      id: 'mat-t4-k3-b6',
      type: 'simulation',
      simulationId: 'sim-mat-log-esitsizlik',
      title: 'Logaritmik Eşitsizlik ve Tanım Aralığı Görselleştiricisi',
      intro: 'Tabanı 1’den büyük ve küçük seçerek çözüm bölgesinin nasıl değiştiğini gözlemleyin.',
    },
    ...MAT_T4_K3_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t4-k3-q1',
      topicId: 'mat-t4-k3',
      subtopicTag: 'Logaritmik Denklem',
      difficulty: 'temel',
      question:
        '$\\log_2(3x - 5) = 4$ denklemini sağlayan $x$ değeri kaçtır?',
      options: ['$5$', '$6$', '$7$', '$8$', '$9$'],
      correctIndex: 2,
      solutionSteps: [
        '$3x - 5 = 2^4 = 16 \\implies 3x = 21 \\implies x = 7$.',
        'Kontrol: $3(7) - 5 = 16 > 0$ (geçerli). Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t4-k3-q2',
      topicId: 'mat-t4-k3',
      subtopicTag: 'Üstel Denklem',
      difficulty: 'orta',
      question:
        '$9^x - 4 \\cdot 3^x + 3 = 0$ denkleminin reel köklerinin toplamı kaçtır?',
      options: ['$0$', '$1$', '$2$', '$3$', '$4$'],
      correctIndex: 1,
      solutionSteps: [
        '$u = 3^x$ dönüşümüyle $u^2 - 4u + 3 = 0 \\implies (u - 1)(u - 3) = 0$.',
        '$3^x = 1 \\implies x_1 = 0$ ve $3^x = 3 \\implies x_2 = 1$; toplam $0 + 1 = 1$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'mat-t4-k3-q3',
      topicId: 'mat-t4-k3',
      subtopicTag: 'Logaritmik Eşitsizlik',
      difficulty: 'ileri',
      question:
        '$\\log_3(2x - 1) \\le 2$ eşitsizliğini sağlayan kaç farklı $x$ tam sayısı vardır?',
      options: ['$3$', '$4$', '$5$', '$6$', '$7$'],
      correctIndex: 2,
      solutionSteps: [
        'Tanım şartı: $2x - 1 > 0 \\implies x > 0{,}5$.',
        'Taban $3 > 1$ olduğundan yön korunur: $2x - 1 \\le 3^2 = 9 \\implies x \\le 5$.',
        '$0{,}5 < x \\le 5$ aralığındaki tam sayılar $\\{1, 2, 3, 4, 5\\}$ olup 5 tanedir. Doğru cevap C şıkkıdır.',
      ],
    },
    ...MAT_T4_K3_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T4_MATCHING_PAIRS,
  trueFalseCards: MAT_T4_TRUE_FALSE_CARDS,
};

export const MAT_T4_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'mat-t4-exam-q1',
    topicId: 'mat-t4-k1',
    subtopicTag: 'Üstel Fonksiyon',
    difficulty: 'temel',
    question:
      '$f(x) = 4 \\cdot 2^x$ olduğuna göre $f(3) - f(1)$ değeri kaçtır?',
    options: ['$8$', '$16$', '$24$', '$28$', '$32$'],
    correctIndex: 2,
    solutionSteps: [
      '$f(3) = 4 \\cdot 8 = 32$ ve $f(1) = 4 \\cdot 2 = 8$.',
      'Fark $32 - 8 = 24$ olur. Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t4-exam-q2',
    topicId: 'mat-t4-k2',
    subtopicTag: 'Ters Fonksiyon',
    difficulty: 'orta',
    question:
      '$f(x) = 3^{x - 2} + 1$ fonksiyonunun tersi olan $f^{-1}(x)$ aşağıdakilerden hangisidir?',
    options: [
      '$\\log_3(x - 1) + 2$',
      '$\\log_3(x + 1) - 2$',
      '$\\log_3(x - 2) + 1$',
      '$3^{x + 2} - 1$',
      '$\\log_3(x - 1) - 2$',
    ],
    correctIndex: 0,
    solutionSteps: [
      '$y = 3^{x - 2} + 1 \\implies y - 1 = 3^{x - 2} \\implies \\log_3(y - 1) = x - 2 \\implies x = \\log_3(y - 1) + 2$.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'mat-t4-exam-q3',
    topicId: 'mat-t4-k2',
    subtopicTag: 'Logaritma Özellikleri',
    difficulty: 'orta',
    question:
      '$\\log 2 = a$ olduğuna göre $\\log 50$ ifadesinin $a$ türünden eşiti nedir?',
    options: ['$1 + a$', '$2 - a$', '$2 + a$', '$1 - 2a$', '$a - 2$'],
    correctIndex: 1,
    solutionSteps: [
      '$\\log 50 = \\log\\!\\left(\\frac{100}{2}\\right) = \\log 100 - \\log 2 = 2 - a$.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'mat-t4-exam-q4',
    topicId: 'mat-t4-k2',
    subtopicTag: 'Gerçek Yaşam Ölçeği',
    difficulty: 'orta',
    question:
      'Kimyada $\\text{pH} = -\\log[\\text{H}^+]$ formülü kullanılır. $[\\text{H}^+] = 10^{-4}\\text{ M}$ olan bir çözeltinin pH değeri kaçtır?',
    options: ['$2$', '$3$', '$4$', '$7$', '$10$'],
    correctIndex: 2,
    solutionSteps: [
      '$\\text{pH} = -\\log(10^{-4}) = -(-4) = 4$ bulunur.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t4-exam-q5',
    topicId: 'mat-t4-k3',
    subtopicTag: 'Logaritmik Denklem',
    difficulty: 'ileri',
    question:
      '$\\log_2(x - 2) + \\log_2(x) = 3$ denkleminin çözüm kümesi aşağıdakilerden hangisidir?',
    options: ['$\\{-2, 4\\}$', '$\\{4\\}$', '$\\{2, 4\\}$', '$\\{3\\}$', '$\\emptyset$'],
    correctIndex: 1,
    solutionSteps: [
      '$\\log_2(x(x - 2)) = 3 \\implies x^2 - 2x - 8 = 0 \\implies (x - 4)(x + 2) = 0$.',
      'Tanım şartı $x > 2$ olduğundan $x = -2$ elenir, tek kök $x = 4$ olur. Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'mat-t4-exam-q6',
    topicId: 'mat-t4-k3',
    subtopicTag: 'Logaritmik Eşitsizlik',
    difficulty: 'ileri',
    question:
      '$\\log_{1/3}(x + 1) > -1$ eşitsizliğinin en geniş çözüm aralığı nedir?',
    options: ['$(-1, 2)$', '$(2, +\\infty)$', '$(-1, 3)$', '$(0, 2)$', '$(-\\infty, 2)$'],
    correctIndex: 0,
    solutionSteps: [
      'Tanım şartı: $x + 1 > 0 \\implies x > -1$.',
      'Taban $1/3 < 1$ olduğundan yön değişir: $x + 1 < (1/3)^{-1} = 3 \\implies x < 2$.',
      'Kesişim $(-1, 2)$ olur. Doğru cevap A şıkkıdır.',
    ],
  },
  ...MAT_T4_EK_UNIT_EXAM_QUESTIONS,
];

export const MAT_T4_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'mat-t4-par-1',
    letter: 'A',
    prompt: 'a > 1 tabanlı üstel ve logaritmik fonksiyonların x büyüdükçe gösterdiği değişim yönü.',
    acceptedAnswers: ['artan', 'artan fonksiyon'],
    explanation: 'Taban 1’den büyükken hem aˣ hem de logₐ(x) artandır.',
  },
  {
    id: 'mat-t4-par-2',
    letter: 'B',
    prompt: 'Üstel fonksiyonun tersinin var olabilmesi için sağlaması gereken, farklı girdilerin farklı çıktılara gitmesi özelliği.',
    acceptedAnswers: ['bire bir', 'birebir'],
    explanation: 'Üstel fonksiyon ℝ’den ℝ⁺’ya bire bir ve örtendir.',
  },
  {
    id: 'mat-t4-par-3',
    letter: 'D',
    prompt: 'Tabanı Euler sayısı e olan ve ln(x) sembolüyle gösterilen logaritma türü.',
    acceptedAnswers: ['doğal logaritma', 'dogal logaritma', 'ln'],
    explanation: 'ln(e) = 1 ve ln(1) = 0 temel değerleridir.',
  },
  {
    id: 'mat-t4-par-4',
    letter: 'E',
    prompt: 'Yaklaşık 2,71828 değerine sahip olan doğal logaritma tabanı sayısı.',
    acceptedAnswers: ['euler sayısı', 'euler sayisi', 'euler'],
    explanation: 'Sürekli büyüme ve bileşik faiz problemlerinin temel sabitidir.',
  },
  {
    id: 'mat-t4-par-5',
    letter: 'L',
    prompt: 'Üstel fonksiyonun tersi olarak tanımlanan ve büyük ölçekleri sıkıştıran fonksiyon.',
    acceptedAnswers: ['logaritma', 'logaritmik fonksiyon'],
    explanation: 'aʸ = x ⇔ y = logₐ(x) denkliğiyle tanımlanır.',
  },
  {
    id: 'mat-t4-par-6',
    letter: 'O',
    prompt: 'Tabanı 10 olan ve tabanı yazılmadan log(x) diye gösterilen logaritma türü.',
    acceptedAnswers: ['onluk logaritma', 'onluk'],
    explanation: 'pH ve Richter ölçekleri 10 tabanlı onluk logaritma kullanır.',
  },
  {
    id: 'mat-t4-par-7',
    letter: 'R',
    prompt: 'Deprem büyüklüklerini onluk logaritma ile ölçen bilimsel ölçek.',
    acceptedAnswers: ['richter', 'richter ölçeği', 'richter olcegi'],
    explanation: 'Richter ölçeğindeki her 1 birim artış genlikte 10 kat artışa karşılık gelir.',
  },
  {
    id: 'mat-t4-par-8',
    letter: 'T',
    prompt: 'f(x) = aˣ ve g(x) = logₐ(x) arasındaki, grafiklerini y = x doğrusuna göre simetrik kılan ilişki.',
    acceptedAnswers: ['ters fonksiyon', 'ters'],
    explanation: 'Üstel ve logaritmik fonksiyonlar aynı tabanda birbirinin tersidir.',
  },
  {
    id: 'mat-t4-par-9',
    letter: 'Ü',
    prompt: 'Değişkenin tabanda değil üste yer aldığı f(x) = aˣ biçimindeki fonksiyon.',
    acceptedAnswers: ['üstel fonksiyon', 'ustel fonksiyon', 'üstel'],
    explanation: 'Bakteri çoğalması ve radyoaktif yarılanma üstel fonksiyonla modellenir.',
  },
  {
    id: 'mat-t4-par-10',
    letter: 'Y',
    prompt: 'Radyoaktif bir izotopun kütlesinin yarıya inmesi için geçen sabit süre.',
    acceptedAnswers: ['yarılanma süresi', 'yarilanma suresi', 'yarı ömür'],
    explanation: 'Üstel azalma modellerinde (1/2)^(t/T) çarpanıyla ifade edilir.',
  },
  ...MAT_T4_EK_PAROLLA_ITEMS,
];
