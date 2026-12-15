import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  MAT_T3_EK_MATCHING_PAIRS,
  MAT_T3_EK_PAROLLA_ITEMS,
  MAT_T3_EK_UNIT_EXAM_QUESTIONS,
  MAT_T3_K1_EK_BLOCKS,
  MAT_T3_K1_EK_QUESTIONS,
  MAT_T3_K2_EK_BLOCKS,
  MAT_T3_K2_EK_QUESTIONS,
} from './tema-3-trigonometri.ek.data';

export const MAT_T3_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'mat-t3-m1',
    concept: 'Birim Çember',
    definition: 'Merkezi orijin (0,0) ve yarıçapı 1 birim olan x² + y² = 1 çemberi.',
  },
  {
    id: 'mat-t3-m2',
    concept: 'Esas Ölçü',
    definition: 'Bir açının [0°, 360°) veya [0, 2π) aralığındaki denk ölçüsü.',
  },
  {
    id: 'mat-t3-m3',
    concept: 'Periyot (T)',
    definition: 'Periyodik bir fonksiyonun grafik değerlerinin kendini tekrarladığı en küçük pozitif aralık.',
  },
  {
    id: 'mat-t3-m4',
    concept: 'Genlik (|k|)',
    definition: 'Sinüs veya kosinüs dalgasının denge ekseninden maksimum sapma yüksekliği.',
  },
  {
    id: 'mat-t3-m5',
    concept: 'Düşey Asimptot',
    definition: 'Tanjant ve kotanjant fonksiyonlarının tanımsız olduğu ve grafiğin sonsuza yaklaştığı dikey doğru.',
  },
  {
    id: 'mat-t3-m6',
    concept: 'Trigonometrik Denklem',
    definition: 'Bilinmeyeni trigonometrik fonksiyonların içinde yer alan ve sonsuz periyodik köke sahip denklem.',
  },
  ...MAT_T3_EK_MATCHING_PAIRS,
];

export const MAT_T3_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'mat-t3-tf1',
    statement: 'f(x) = sin(x) ve g(x) = cos(x) fonksiyonlarının görüntü kümesi [-1, 1] kapalı aralığıdır.',
    isTrue: true,
    correction: 'Birim çember üzerindeki noktaların apsis ve ordinatları -1 ile +1 arasında kalır.',
  },
  {
    id: 'mat-t3-tf2',
    statement: 'f(x) = sin(3x) fonksiyonunun esas periyodu 6π’dir.',
    isTrue: false,
    correction: 'Periyot T = 2π / |m| = 2π / 3 olur.',
  },
  {
    id: 'mat-t3-tf3',
    statement: 'f(x) = tan(x) fonksiyonunun esas periyodu π’dir.',
    isTrue: true,
    correction: 'Tanjant ve kotanjant değerleri her π radyanda bir tekrar eder.',
  },
  {
    id: 'mat-t3-tf4',
    statement: 'sin(x) = 2 denkleminin reel sayılarda sonsuz tane çözümü vardır.',
    isTrue: false,
    correction: '-1 ≤ sin(x) ≤ 1 olduğundan sin(x) = 2 denkleminin reel çözümü yoktur (ÇK = ∅).',
  },
  {
    id: 'mat-t3-tf5',
    statement: 'g(x) = 4·cos(2x) - 1 fonksiyonunun alabileceği en büyük değer 3’tür.',
    isTrue: true,
    correction: 'cos(2x) en fazla 1 olacağından 4·1 - 1 = 3 elde edilir.',
  },
  {
    id: 'mat-t3-tf6',
    statement: 'cos(x) = cos(α) denkleminin kökleri x = α + 2kπ ve x = -α + 2kπ (k ∈ ℤ) biçimindedir.',
    isTrue: true,
    correction: 'Kosinüs çift fonksiyon olduğundan α ve -α açıları aynı kosinüs değerine sahiptir.',
  },
];

export const MAT_T3_K1_CONTENT: TopicContentData = {
  id: 'mat-t3-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t3-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Dönme Dolap Kabininin Yüksekliği Nasıl Bir Grafik Çizer?',
      content:
        'Sabit hızla dönen bir dönme dolaptaki kabinin yerden yüksekliği zamanla periyodik olarak yükselip alçalır. Birim çember üzerindeki dönme hareketi sin(x), cos(x), tan(x) ve cot(x) grafiklerine nasıl dönüşür?',
    },
    {
      id: 'mat-t3-k1-b2',
      type: 'text',
      title: '1. Birim Çember ve Referans Trigonometrik Fonksiyonlar',
      paragraphs: [
        'Birim çember üzerinde başlangıç kenarı $+x$ ekseni olan $\\theta$ açısının bitim noktasının koordinatları $P(\\cos\\theta, \\sin\\theta)$’dir. Bu nedenle her reel $x$ için $-1 \\le \\sin x \\le 1$, $-1 \\le \\cos x \\le 1$ ve $\\sin^2 x + \\cos^2 x = 1$ özdeşliği sağlanır.',
        '$\\tan x = \\frac{\\sin x}{\\cos x}$ fonksiyonu $\\cos x = 0$ noktalarında ($x = \\frac{\\pi}{2} + k\\pi$), $\\cot x = \\frac{\\cos x}{\\sin x}$ fonksiyonu ise $\\sin x = 0$ noktalarında ($x = k\\pi$) tanımsızdır ve bu noktalarda düşey asimptotlara sahiptir.',
      ],
    },
    {
      id: 'mat-t3-k1-b3',
      type: 'formula',
      title: 'Trigonometrik Dönüşüm, Genlik ve Periyot',
      latex: 'g(x) = k \\cdot \\sin(mx + r) + s \\implies \\text{Genlik} = |k|, \\quad T = \\frac{2\\pi}{|m|}, \\quad \\text{Görüntü} = [s - |k|,\\, s + |k|]',
      displayMode: true,
      description:
        'tan(mx + r) ve cot(mx + r) fonksiyonlarının esas periyodu T = π / |m| formülüyle hesaplanır.',
      variables: [
        { symbol: '|k|', meaning: 'Düşey ölçekleme (dalganın genliği)' },
        { symbol: 'm', meaning: 'Yatay sıkıştırma/genişletme katsayısı (periyodu belirler)' },
        { symbol: 's', meaning: 'Düşey öteleme miktarı (denge ekseni y = s)' },
      ],
    },
    {
      id: 'mat-t3-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: m Katsayısı Büyüdükçe Periyot Büyümez, Küçülür!',
      content:
        'f(x) = sin(2x) grafiğinde x’in katsayısı 2 katına çıktığında dalga yatayda 2 kat sıkışır; yani bir tam salınım süresi (periyot) 4π değil, 2π/2 = π olur.',
    },
    {
      id: 'mat-t3-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Dönüştürülmüş Sinüs Fonksiyonu Analizi',
      paragraphs: [
        'Soru: $g(x) = 3\\sin(2x - \\frac{\\pi}{3}) + 5$ fonksiyonunun esas periyodunu, genliğini ve görüntü kümesini bulunuz.',
        'Adım 1: Genlik $|k| = |3| = 3$ birimdir.',
        'Adım 2: Esas periyot $T = \\frac{2\\pi}{|2|} = \\pi$ radyandır.',
        'Adım 3: $-1 \\le \\sin(2x - \\frac{\\pi}{3}) \\le 1$ olduğundan $5 - 3 \\le g(x) \\le 5 + 3$, yani görüntü kümesi $[2, 8]$ olur.',
      ],
    },
    {
      id: 'mat-t3-k1-b6',
      type: 'simulation',
      simulationId: 'sim-mat-birim-cember-dalga',
      title: 'Birim Çember ve Trigonometrik Dönüşüm Stüdyosu',
      intro: 'Açıyı sürükleyerek birim çember üzerindeki sin, cos, tan, cot değerlerini canlı inceleyin.',
    },
    ...MAT_T3_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t3-k1-q1',
      topicId: 'mat-t3-k1',
      subtopicTag: 'Periyot',
      difficulty: 'temel',
      question:
        '$f(x) = 5\\cos(4x + \\frac{\\pi}{6}) - 2$ fonksiyonunun esas periyodu kaçtır?',
      options: ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$\\pi$', '$2\\pi$', '$8\\pi$'],
      correctIndex: 1,
      solutionSteps: [
        'Kosinüs fonksiyonunda esas periyot $T = \\frac{2\\pi}{|m|}$ formülüyle bulunur.',
        '$m = 4$ olduğundan $T = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$ olur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'mat-t3-k1-q2',
      topicId: 'mat-t3-k1',
      subtopicTag: 'Görüntü Kümesi',
      difficulty: 'orta',
      question:
        '$g(x) = -4\\sin(3x) + 7$ fonksiyonunun alabileceği en küçük ve en büyük değerlerin toplamı kaçtır?',
      options: ['$8$', '$10$', '$11$', '$14$', '$18$'],
      correctIndex: 3,
      solutionSteps: [
        'En küçük değer $7 - |-4| = 3$, en büyük değer $7 + |-4| = 11$’dir.',
        'Toplamları $3 + 11 = 14$ bulunur.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'mat-t3-k1-q3',
      topicId: 'mat-t3-k1',
      subtopicTag: 'Tanjant Periyodu',
      difficulty: 'ileri',
      question:
        '$h(x) = 2\\tan(\\frac{x}{3} - \\frac{\\pi}{4}) + 1$ fonksiyonunun esas periyodu kaçtır?',
      options: ['$\\frac{\\pi}{3}$', '$\\pi$', '$2\\pi$', '$3\\pi$', '$6\\pi$'],
      correctIndex: 3,
      solutionSteps: [
        'Tanjant fonksiyonunda esas periyot $T = \\frac{\\pi}{|m|}$’dir.',
        '$m = \\frac{1}{3}$ olduğundan $T = \\frac{\\pi}{1/3} = 3\\pi$ olur.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    ...MAT_T3_K1_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T3_MATCHING_PAIRS,
  trueFalseCards: MAT_T3_TRUE_FALSE_CARDS,
};

export const MAT_T3_K2_CONTENT: TopicContentData = {
  id: 'mat-t3-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t3-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Gelgit Yüksekliğinin Güvenli Olduğu Saatleri Nasıl Hesaplarız?',
      content:
        'Deniz seviyesinin sinüzoidal değişimini modelleyen bir trigonometrik denklemde, su seviyesinin tam 4 metre olduğu anlar tek bir kez değil periyodik olarak tekrarlanır. Tüm kökleri eksiksiz nasıl yazarız?',
    },
    {
      id: 'mat-t3-k2-b2',
      type: 'text',
      title: '1. Temel Trigonometrik Denklemlerin Çözüm Kümeleri',
      paragraphs: [
        'Trigonometrik fonksiyonlar periyodik olduğundan bir denklemin tek bir kökü değil, $k \\in \\mathbb{Z}$ tam sayılarıyla üretilen sonsuz kökü vardır. İstenen kapalı aralıktaki kökleri bulmak için $k = 0, \\pm 1, \\pm 2, \\dots$ değerleri denenir.',
        'Birim çemberde sinüs değerleri I. ve II. bölgelerde ($\\alpha$ ve $\\pi - \\alpha$), kosinüs değerleri I. ve IV. bölgelerde ($\\alpha$ ve $-\\alpha$), tanjant/kotanjant değerleri ise $\\pi$ radyan farkla tekrarlanır.',
      ],
    },
    {
      id: 'mat-t3-k2-b3',
      type: 'formula',
      title: 'Genel Çözüm Formülleri (k ∈ ℤ)',
      latex: '\\begin{aligned} \\sin x = \\sin\\alpha &\\iff x = \\alpha + 2k\\pi \\;\\lor\\; x = (\\pi - \\alpha) + 2k\\pi \\\\ \\cos x = \\cos\\alpha &\\iff x = \\alpha + 2k\\pi \\;\\lor\\; x = -\\alpha + 2k\\pi \\\\ \\tan x = \\tan\\alpha &\\iff x = \\alpha + k\\pi \\end{aligned}',
      displayMode: true,
      description:
        'Denklemde argüman ax + b biçimindeyse önce ax + b = α + 2kπ yazılır, ardından tüm terimler a’ya bölünür.',
      variables: [
        { symbol: '\\alpha', meaning: 'Denklemi sağlayan temel (özel) açı' },
        { symbol: 'k \\in \\mathbb{Z}', meaning: 'Tam tur sayısını temsil eden tam sayı' },
      ],
    },
    {
      id: 'mat-t3-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: 2kπ Terimini Katsayıya Bölmeyi Unutmayın!',
      content:
        'sin(2x) = 1/2 denkleminde 2x = 30° + 360°k yazıldıktan sonra x’i yalnız bırakırken yalnızca 30° değil, 360°k terimi de 2’ye bölünmelidir (x = 15° + 180°k). Aksi hâlde aralıktaki köklerin yarısı kaybolur!',
    },
    {
      id: 'mat-t3-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Kapalı Aralıkta Kök Bulma',
      paragraphs: [
        'Soru: $[0, 2\\pi)$ aralığında $2\\cos x - 1 = 0$ denkleminin köklerini bulunuz.',
        'Adım 1: $\\cos x = \\frac{1}{2} = \\cos\\frac{\\pi}{3}$ biçiminde düzenleyelim.',
        'Adım 2: Genel çözüm: $x = \\frac{\\pi}{3} + 2k\\pi$ veya $x = -\\frac{\\pi}{3} + 2k\\pi$.',
        'Adım 3: $k = 0$ için $x_1 = \\frac{\\pi}{3}$ ($60^\\circ$); ikinci kolda $k = 1$ için $x_2 = -\\frac{\\pi}{3} + 2\\pi = \\frac{5\\pi}{3}$ ($300^\\circ$). Çözüm kümesi $\\{\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\}$ olur.',
      ],
    },
    {
      id: 'mat-t3-k2-b6',
      type: 'simulation',
      simulationId: 'sim-mat-trigo-denklem',
      title: 'Trigonometrik Denklem Kök Bulucu',
      intro: 'y = c yatay doğrusunu kaydırarak dalga grafiğiyle kesişen tüm periyodik kökleri inceleyin.',
    },
    ...MAT_T3_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t3-k2-q1',
      topicId: 'mat-t3-k2',
      subtopicTag: 'Sinüs Denklemi',
      difficulty: 'temel',
      question:
        '$[0^\\circ, 360^\\circ)$ aralığında $\\sin x = \\frac{\\sqrt{3}}{2}$ denkleminin çözüm kümesi aşağıdakilerden hangisidir?',
      options: [
        '$\\{30^\\circ, 150^\\circ\\}$',
        '$\\{60^\\circ, 120^\\circ\\}$',
        '$\\{60^\\circ, 300^\\circ\\}$',
        '$\\{45^\\circ, 135^\\circ\\}$',
        '$\\{120^\\circ, 240^\\circ\\}$',
      ],
      correctIndex: 1,
      solutionSteps: [
        '$\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ olduğundan $x_1 = 60^\\circ$ ve $x_2 = 180^\\circ - 60^\\circ = 120^\\circ$ olur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'mat-t3-k2-q2',
      topicId: 'mat-t3-k2',
      subtopicTag: 'Katlı Açı Kök Sayısı',
      difficulty: 'orta',
      question:
        '$[0, 2\\pi)$ aralığında $\\sin(2x) = \\frac{1}{2}$ denkleminin kaç farklı reel kökü vardır?',
      options: ['$1$', '$2$', '$3$', '$4$', '$6$'],
      correctIndex: 3,
      solutionSteps: [
        '$2x = 30^\\circ + 360^\\circ k \\implies x = 15^\\circ + 180^\\circ k$ ($15^\\circ, 195^\\circ$).',
        '$2x = 150^\\circ + 360^\\circ k \\implies x = 75^\\circ + 180^\\circ k$ ($75^\\circ, 255^\\circ$).',
        'Toplam 4 farklı kök vardır. Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'mat-t3-k2-q3',
      topicId: 'mat-t3-k2',
      subtopicTag: 'Tanjant Denklemi',
      difficulty: 'ileri',
      question:
        '$[0, 2\\pi)$ aralığında $\\tan x - 1 = 0$ denkleminin köklerinin toplamı kaç radyandır?',
      options: ['$\\frac{\\pi}{2}$', '$\\pi$', '$\\frac{3\\pi}{2}$', '$2\\pi$', '$\\frac{5\\pi}{2}$'],
      correctIndex: 2,
      solutionSteps: [
        '$\\tan x = 1 = \\tan\\frac{\\pi}{4} \\implies x = \\frac{\\pi}{4} + k\\pi$.',
        '$[0, 2\\pi)$ aralığındaki kökler $\\frac{\\pi}{4}$ ve $\\frac{5\\pi}{4}$’tür; toplamları $\\frac{6\\pi}{4} = \\frac{3\\pi}{2}$ olur.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...MAT_T3_K2_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T3_MATCHING_PAIRS,
  trueFalseCards: MAT_T3_TRUE_FALSE_CARDS,
};

export const MAT_T3_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'mat-t3-exam-q1',
    topicId: 'mat-t3-k1',
    subtopicTag: 'Esas Ölçü',
    difficulty: 'temel',
    question: '$1140^\\circ$’lik açının esas ölçüsü kaç derecedir?',
    options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$120^\\circ$', '$300^\\circ$'],
    correctIndex: 2,
    solutionSteps: [
      '$1140 = 3 \\cdot 360 + 60$ olduğundan esas ölçü $60^\\circ$’dir.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t3-exam-q2',
    topicId: 'mat-t3-k1',
    subtopicTag: 'Birim Çember Özdeşliği',
    difficulty: 'temel',
    question:
      'Dar açı $x$ için $\\sin x = \\frac{3}{5}$ olduğuna göre $\\tan x$ değeri kaçtır?',
    options: ['$\\frac{3}{4}$', '$\\frac{4}{5}$', '$\\frac{4}{3}$', '$\\frac{5}{4}$', '$\\frac{5}{3}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\cos x = \\sqrt{1 - (3/5)^2} = \\frac{4}{5}$ (I. bölgede pozitif).',
      '$\\tan x = \\frac{\\sin x}{\\cos x} = \\frac{3/5}{4/5} = \\frac{3}{4}$.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'mat-t3-exam-q3',
    topicId: 'mat-t3-k1',
    subtopicTag: 'Dönüşümler',
    difficulty: 'orta',
    question:
      'Bir dönme dolabın kabin yüksekliği $h(t) = 15 - 12\\cos(\\frac{\\pi}{30} t)$ metre olarak modellenmiştir. Kabinin bir tam turu kaç saniyedir ve ulaştığı en yüksek nokta kaç metredir?',
    options: [
      '$30\\text{ s}$ ve $27\\text{ m}$',
      '$60\\text{ s}$ ve $27\\text{ m}$',
      '$60\\text{ s}$ ve $15\\text{ m}$',
      '$120\\text{ s}$ ve $27\\text{ m}$',
      '$60\\text{ s}$ ve $12\\text{ m}$',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Bir tam tur süresi periyottur: $T = \\frac{2\\pi}{\\pi/30} = 60\\text{ s}$.',
      'Maksimum yükseklik $\\cos(\\dots) = -1$ iken $15 - 12(-1) = 27\\text{ m}$ olur.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'mat-t3-exam-q4',
    topicId: 'mat-t3-k2',
    subtopicTag: 'Kosinüs Denklemi',
    difficulty: 'orta',
    question:
      '$[0^\\circ, 360^\\circ)$ aralığında $\\cos x = -\\frac{1}{2}$ denkleminin kökleri hangileridir?',
    options: [
      '$60^\\circ$ ve $300^\\circ$',
      '$120^\\circ$ ve $240^\\circ$',
      '$150^\\circ$ ve $210^\\circ$',
      '$135^\\circ$ ve $225^\\circ$',
      '$120^\\circ$ ve $300^\\circ$',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Kosinüs II. ve III. bölgelerde negatiftir; $\\cos 120^\\circ = \\cos 240^\\circ = -\\frac{1}{2}$.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'mat-t3-exam-q5',
    topicId: 'mat-t3-k2',
    subtopicTag: 'Çözüm Varlığı',
    difficulty: 'orta',
    question:
      'Aşağıdaki denklemlerden hangisinin reel sayılarda çözüm kümesi BOŞ KÜMEDİR?',
    options: [
      '$\\sin x = -1$',
      '$\\tan x = 100$',
      '$\\cos x = \\frac{\\sqrt{5}}{2}$',
      '$\\cot x = -5$',
      '$\\sin(2x) = 0$',
    ],
    correctIndex: 2,
    solutionSteps: [
      '$\\frac{\\sqrt{5}}{2} \\approx 1{,}12 > 1$ olduğundan $\\cos x$ bu değeri alamaz.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t3-exam-q6',
    topicId: 'mat-t3-k2',
    subtopicTag: 'Karma Denklem',
    difficulty: 'ileri',
    question:
      '$[0, \\pi]$ aralığında $\\sin x = \\cos x$ denklemini sağlayan $x$ açısı kaç radyandır?',
    options: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{6}$'],
    correctIndex: 1,
    solutionSteps: [
      'Her iki taraf $\\cos x$’e bölünürse $\\tan x = 1$ elde edilir ($\\cos x = 0$ çözüm değildir).',
      '$[0, \\pi]$ aralığında $\\tan x = 1$ sağlayan tek açı $x = \\frac{\\pi}{4}$’tür.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  ...MAT_T3_EK_UNIT_EXAM_QUESTIONS,
];

export const MAT_T3_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'mat-t3-par-1',
    letter: 'A',
    prompt: 'Tanjant veya kotanjant grafiğinin tanımsız olduğu yerde sonsuza yaklaşarak değmediği doğru.',
    acceptedAnswers: ['asimptot', 'düşey asimptot'],
    explanation: 'tan(x) fonksiyonunun x = π/2 + kπ doğrularında düşey asimptotları vardır.',
  },
  {
    id: 'mat-t3-par-2',
    letter: 'B',
    prompt: 'Merkezi orijin, yarıçapı 1 birim olan trigonometrik çember.',
    acceptedAnswers: ['birim çember', 'birim cember'],
    explanation: 'Birim çemberde apsis kosinüsü, ordinat sinüsü verir.',
  },
  {
    id: 'mat-t3-par-3',
    letter: 'E',
    prompt: 'Bir açının 0° ile 360° arasındaki denk karşılığı.',
    acceptedAnswers: ['esas ölçü', 'esas olcu'],
    explanation: 'Açının 360°’ye bölümünden kalan pozitif açı esas ölçüdür.',
  },
  {
    id: 'mat-t3-par-4',
    letter: 'G',
    prompt: 'Sinüs veya kosinüs dalgasının denge çizgisinden maksimum yüksekliği.',
    acceptedAnswers: ['genlik'],
    explanation: 'k·sin(mx) fonksiyonunun genliği |k| değeridir.',
  },
  {
    id: 'mat-t3-par-5',
    letter: 'K',
    prompt: 'Birim çember üzerindeki noktanın x eksenindeki (apsis) izdüşümü.',
    acceptedAnswers: ['kosinüs', 'kosinus', 'cos'],
    explanation: 'Kosinüs çift bir fonksiyondur: cos(-x) = cos(x).',
  },
  {
    id: 'mat-t3-par-6',
    letter: 'Ö',
    prompt: 'Grafiğin şekli bozulmadan yatay veya düşey doğrultuda kaydırılması dönüşümü.',
    acceptedAnswers: ['öteleme', 'oteleme'],
    explanation: 'f(x) + s düşey, f(x - r) yatay öteleme oluşturur.',
  },
  {
    id: 'mat-t3-par-7',
    letter: 'P',
    prompt: 'Trigonometrik fonksiyon değerlerinin kendini tekrar ettiği en küçük pozitif aralık.',
    acceptedAnswers: ['periyot', 'esas periyot'],
    explanation: 'sin ve cos için 2π/|m|, tan ve cot için π/|m| formülü kullanılır.',
  },
  {
    id: 'mat-t3-par-8',
    letter: 'R',
    prompt: 'Yarıçap uzunluğundaki yayı gören merkez açının ölçü birimi.',
    acceptedAnswers: ['radyan'],
    explanation: 'π radyan 180 dereceye eşittir.',
  },
  {
    id: 'mat-t3-par-9',
    letter: 'S',
    prompt: 'Birim çember üzerindeki noktanın y eksenindeki (ordinat) izdüşümü.',
    acceptedAnswers: ['sinüs', 'sinus', 'sin'],
    explanation: 'Sinüs tek bir fonksiyondur: sin(-x) = -sin(x).',
  },
  {
    id: 'mat-t3-par-10',
    letter: 'T',
    prompt: 'Sinüsün kosinüse oranı olarak tanımlanan ve periyodu π olan trigonometrik fonksiyon.',
    acceptedAnswers: ['tanjant', 'tan'],
    explanation: 'tan(x) = sin(x) / cos(x) şeklinde tanımlanır.',
  },
  ...MAT_T3_EK_PAROLLA_ITEMS,
];
