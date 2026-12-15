import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  MAT_T2_EK_MATCHING_PAIRS,
  MAT_T2_EK_PAROLLA_ITEMS,
  MAT_T2_EK_UNIT_EXAM_QUESTIONS,
  MAT_T2_K1_EK_BLOCKS,
  MAT_T2_K1_EK_QUESTIONS,
  MAT_T2_K2_EK_BLOCKS,
  MAT_T2_K2_EK_QUESTIONS,
  MAT_T2_K3_EK_BLOCKS,
  MAT_T2_K3_EK_QUESTIONS,
} from './tema-2-geometri.ek.data';

export const MAT_T2_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'mat-t2-m1',
    concept: 'Varignon Paralelkenarı',
    definition: 'Herhangi bir dörtgenin kenar orta noktalarının birleştirilmesiyle oluşan paralelkenar.',
  },
  {
    id: 'mat-t2-m2',
    concept: 'Yamuk',
    definition: 'En az bir çift karşılıklı kenarı birbirine paralel olan dörtgen.',
  },
  {
    id: 'mat-t2-m3',
    concept: 'Eşkenar Dörtgen',
    definition: 'Tüm kenar uzunlukları eşit, köşegenleri birbirini dik ortalayan paralelkenar.',
  },
  {
    id: 'mat-t2-m4',
    concept: 'Deltoid',
    definition: 'Tabanları ortak iki ikizkenar üçgenden oluşan, köşegenleri dik kesişen dörtgen.',
  },
  {
    id: 'mat-t2-m5',
    concept: 'Dışbükey Çokgen',
    definition: 'Tüm iç açıları 180°’den küçük olan ve köşegenlerinin tamamı iç bölgede kalan çokgen.',
  },
  {
    id: 'mat-t2-m6',
    concept: 'Düzgün Çokgen',
    definition: 'Tüm kenar uzunlukları ve tüm iç/dış açıları birbirine eşit olan dışbükey çokgen.',
  },
  ...MAT_T2_EK_MATCHING_PAIRS,
];

export const MAT_T2_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'mat-t2-tf1',
    statement: 'Her kare aynı zamanda bir dikdörtgen, bir eşkenar dörtgen ve bir paralelkenardır.',
    isTrue: true,
    correction: 'Kare bu özel dörtgenlerin tüm tanımlayıcı koşullarını aynı anda sağlar.',
  },
  {
    id: 'mat-t2-tf2',
    statement: 'Herhangi bir dışbükey çokgenin dış açıları toplamı kenar sayısı n arttıkça artar.',
    isTrue: false,
    correction: 'Tüm dışbükey çokgenlerde dış açılar toplamı kenar sayısından bağımsız olarak 360°’dir.',
  },
  {
    id: 'mat-t2-tf3',
    statement: 'Köşegenleri dik kesişen bir dörtgenin alanı, köşegen uzunlukları çarpımının yarısına eşittir.',
    isTrue: true,
    correction: 'Alan = (e·f·sin90°)/2 = (e·f)/2 formülünden elde edilir.',
  },
  {
    id: 'mat-t2-tf4',
    statement: 'Her paralelkenarın köşegen uzunlukları birbirine eşittir.',
    isTrue: false,
    correction: 'Köşegenler paralelkenarda birbirini ortalar; eşit olmaları için açıların 90° (dikdörtgen/kare) olması gerekir.',
  },
  {
    id: 'mat-t2-tf5',
    statement: 'n kenarlı bir dışbükey çokgenin bir köşesinden çizilen köşegenler çokgeni (n - 2) üçgene ayırır.',
    isTrue: true,
    correction: 'Bu nedenle iç açılar toplamı (n - 2)·180° olur.',
  },
  {
    id: 'mat-t2-tf6',
    statement: 'İç açılarından en az biri 180°’den büyük olan çokgenlere içbükey (konkav) çokgen denir.',
    isTrue: true,
    correction: 'İçbükey çokgenlerde en az bir köşegen çokgenin dış bölgesinden geçer.',
  },
];

export const MAT_T2_K1_CONTENT: TopicContentData = {
  id: 'mat-t2-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t2-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Üçgen Bilgisinden Dörtgenin Alanına Nasıl Ulaşırız?',
      content:
        'Üçgenlerde bildiğimiz açı ve sinüslü alan kurallarını kullanarak, kenar uzunluklarını bilmediğimiz herhangi bir dörtgenin alanını yalnızca köşegen uzunlukları ve aralarındaki açıdan nasıl türetebiliriz?',
    },
    {
      id: 'mat-t2-k1-b2',
      type: 'text',
      title: '1. Dörtgenlerde Açı ve Üçgensel Ayrıştırma',
      paragraphs: [
        'Bir dışbükey dörtgenin herhangi bir köşegeni çizildiğinde şekil iki üçgene ayrılır. Her üçgenin iç açıları toplamı $180^\\circ$ olduğundan, bir dörtgenin iç açıları toplamı $2 \\cdot 180^\\circ = 360^\\circ$ ve dış açıları toplamı da $360^\\circ$ olur.',
        'Bir dörtgenin dört kenarının orta noktaları sırayla birleştirildiğinde her zaman bir paralelkenar (Varignon paralelkenarı) oluşur; bu paralelkenarın çevresi dörtgenin köşegenleri toplamına, alanı ise dörtgenin alanının yarısına eşittir.',
      ],
    },
    {
      id: 'mat-t2-k1-b3',
      type: 'formula',
      title: 'Genel Dörtgende Köşegenli Alan ve Dik Köşegen Bağıntısı',
      latex: 'A(ABCD) = \\frac{1}{2} \\cdot |AC| \\cdot |BD| \\cdot \\sin\\alpha, \\qquad [AC] \\perp [BD] \\implies a^2 + c^2 = b^2 + d^2',
      displayMode: true,
      description:
        'Dörtgenin alanı köşegenler çarpımı ile aralarındaki açının sinüsünün çarpımının yarısıdır. Köşegenler dik kesişirse karşılıklı kenar kareleri toplamı birbirine eşittir.',
      variables: [
        { symbol: '|AC|, |BD|', meaning: 'Dörtgenin köşegen uzunlukları' },
        { symbol: '\\alpha', meaning: 'Köşegenler arasındaki açı' },
      ],
    },
    {
      id: 'mat-t2-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Köşegenlerin Alanı Dört Eşit Parçaya Bölmesi',
      content:
        'Genel bir dörtgende köşegenler dörtgeni dört küçük üçgene ayırır; ancak bu dört üçgenin alanları birbirine eşit olmak zorunda değildir! Yalnızca karşılıklı üçgenlerin alanları çarpımı eşittir: S₁ · S₃ = S₂ · S₄.',
    },
    {
      id: 'mat-t2-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Köşegenli Alan ve Karşılıklı Alan Çarpımı',
      paragraphs: [
        'Soru: Bir $ABCD$ dörtgeninde köşegen uzunlukları $|AC| = 10\\text{ cm}$, $|BD| = 12\\text{ cm}$ ve köşegenler arasındaki açı $30^\\circ$’dir. $A(ABCD)$ kaç $\\text{cm}^2$’dir?',
        'Adım 1: Genel dörtgen alan formülünü yazalım: $A(ABCD) = \\frac{1}{2} \\cdot |AC| \\cdot |BD| \\cdot \\sin 30^\\circ$.',
        'Adım 2: $\\sin 30^\\circ = \\frac{1}{2}$ değerini yerine koyalım: $A = \\frac{1}{2} \\cdot 10 \\cdot 12 \\cdot \\frac{1}{2} = 30\\text{ cm}^2$.',
      ],
    },
    {
      id: 'mat-t2-k1-b6',
      type: 'simulation',
      simulationId: 'sim-mat-dortgen-ispat',
      title: 'Dinamik Dörtgen ve Köşegen Alan Stüdyosu',
      intro: 'Dörtgenin köşelerini sürükleyerek Varignon paralelkenarını ve alan bağıntısını test edin.',
    },
    ...MAT_T2_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t2-k1-q1',
      topicId: 'mat-t2-k1',
      subtopicTag: 'Dörtgende Alan',
      difficulty: 'temel',
      question:
        'Köşegenleri dik kesişen bir $ABCD$ dörtgeninde $|AC| = 8\\text{ cm}$ ve $|BD| = 15\\text{ cm}$ olduğuna göre dörtgenin alanı kaç $\\text{cm}^2$’dir?',
      options: ['$40$', '$50$', '$60$', '$90$', '$120$'],
      correctIndex: 2,
      solutionSteps: [
        'Köşegenler dik kesiştiğinden $\\sin 90^\\circ = 1$ olur.',
        '$A = \\frac{1}{2} \\cdot 8 \\cdot 15 \\cdot 1 = 60\\text{ cm}^2$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t2-k1-q2',
      topicId: 'mat-t2-k1',
      subtopicTag: 'Dik Köşegen Bağıntısı',
      difficulty: 'orta',
      question:
        'Köşegenleri dik kesişen bir $ABCD$ dörtgeninde $|AB| = 5$, $|BC| = 7$ ve $|CD| = 9$ birim ise $|AD|$ kaç birimdir?',
      options: ['$\\sqrt{51}$', '$\\sqrt{57}$', '$\\sqrt{61}$', '$8$', '$\\sqrt{67}$'],
      correctIndex: 1,
      solutionSteps: [
        'Dik köşegenli dörtgende $a^2 + c^2 = b^2 + d^2$ bağıntısı geçerlidir.',
        '$5^2 + 9^2 = 7^2 + |AD|^2 \\implies 25 + 81 = 49 + |AD|^2 \\implies |AD|^2 = 57 \\implies |AD| = \\sqrt{57}$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'mat-t2-k1-q3',
      topicId: 'mat-t2-k1',
      subtopicTag: 'Köşegen Alan Parçaları',
      difficulty: 'ileri',
      question:
        'Bir $ABCD$ dörtgeninin köşegenleri $E$ noktasında kesişmektedir. $A(ABE) = 6$, $A(BCE) = 9$ ve $A(CDE) = 12$ birimkare olduğuna göre $A(ADE)$ kaç birimkaredir?',
      options: ['$6$', '$7$', '$8$', '$9$', '$10$'],
      correctIndex: 2,
      solutionSteps: [
        'Karşılıklı üçgenlerin alanları çarpımı eşittir: $A(ABE) \\cdot A(CDE) = A(BCE) \\cdot A(ADE)$.',
        '$6 \\cdot 12 = 9 \\cdot A(ADE) \\implies 72 = 9 \\cdot A(ADE) \\implies A(ADE) = 8$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...MAT_T2_K1_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T2_MATCHING_PAIRS,
  trueFalseCards: MAT_T2_TRUE_FALSE_CARDS,
};

export const MAT_T2_K2_CONTENT: TopicContentData = {
  id: 'mat-t2-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t2-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Her Kare Bir Dikdörtgen ve Eşkenar Dörtgen midir?',
      content:
        'Özel dörtgenler birbirinden kopuk şekiller değil, kapsama ilişkisiyle bağlı bir aile ağacıdır. Kenar, açı ve köşegen koşullarını ekledikçe yamuktan kareye nasıl ulaşırız?',
    },
    {
      id: 'mat-t2-k2-b2',
      type: 'text',
      title: '1. Özel Dörtgenler Hiyerarşisi',
      paragraphs: [
        'En az bir çift karşılıklı kenarı paralel olan dörtgen yamuktur. İki çift karşılıklı kenarı da paralel olursa paralelkenar oluşur; paralelkenarda karşılıklı kenarlar ve açılar eşit, köşegenler birbirini ortalar.',
        'Paralelkenarın açıları $90^\\circ$ yapılırsa dikdörtgen (köşegenler eşit), kenarları eşit yapılırsa eşkenar dörtgen (köşegenler dik ve açıortay) elde edilir. Hem dikdörtgen hem eşkenar dörtgen özelliklerini taşıyan şekil karedir.',
      ],
    },
    {
      id: 'mat-t2-k2-b3',
      type: 'formula',
      title: 'Yamuk ve Eşkenar Dörtgen Temel Alan Bağıntıları',
      latex: 'A_{\\text{yamuk}} = \\frac{a + c}{2} \\cdot h, \\qquad A_{\\text{paralelkenar}} = a \\cdot h_a, \\qquad A_{\\text{eşkenar dörtgen}} = \\frac{e \\cdot f}{2}',
      displayMode: true,
      description:
        'Yamuğun orta tabanı (a + c)/2 olup alanı orta taban ile yüksekliğin çarpımına eşittir.',
      variables: [
        { symbol: 'a, c', meaning: 'Yamuğun paralel alt ve üst taban uzunlukları' },
        { symbol: 'h', meaning: 'Paralel kenarlar arasındaki dik yükseklik' },
        { symbol: 'e, f', meaning: 'Eşkenar dörtgen veya deltoidin dik köşegen uzunlukları' },
      ],
    },
    {
      id: 'mat-t2-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Eşkenar Dörtgende Köşegenler Eşit Değildir!',
      content:
        'Eşkenar dörtgenin köşegenleri birbirini dik ortalar ve açıortaydır; ancak şekil kare olmadığı sürece köşegen uzunlukları birbirine eşit değildir. Dikdörtgende ise köşegenler eşittir ama kare olmadıkça dik kesişmez.',
    },
    {
      id: 'mat-t2-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Yamukta Orta Taban ve Alan',
      paragraphs: [
        'Soru: Alt tabanı $a = 14\\text{ cm}$, üst tabanı $c = 6\\text{ cm}$ ve yüksekliği $h = 7\\text{ cm}$ olan bir yamuğun orta taban uzunluğunu ve alanını bulunuz.',
        'Adım 1: Orta taban $m = \\frac{a + c}{2} = \\frac{14 + 6}{2} = 10\\text{ cm}$.',
        'Adım 2: Yamuğun alanı $A = m \\cdot h = 10 \\cdot 7 = 70\\text{ cm}^2$ olur.',
      ],
    },
    {
      id: 'mat-t2-k2-b6',
      type: 'simulation',
      simulationId: 'sim-mat-ozel-dortgen-agaci',
      title: 'Özel Dörtgen Dönüşüm ve Hiyerarşi Tahtası',
      intro: 'Kenar ve açı kısıtlarını açıp kapatarak özel dörtgenler arası geçişi inceleyin.',
    },
    ...MAT_T2_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t2-k2-q1',
      topicId: 'mat-t2-k2',
      subtopicTag: 'Dörtgen Hiyerarşisi',
      difficulty: 'temel',
      question:
        'Aşağıdaki özel dörtgenlerden hangisinde köşegenler her zaman hem birbirine eşit hem de birbirine diktir?',
      options: ['Paralelkenar', 'Dikdörtgen', 'Eşkenar dörtgen', 'Kare', 'Deltoid'],
      correctIndex: 3,
      solutionSteps: [
        'Dikdörtgende köşegenler eşittir, eşkenar dörtgende diktir; her iki özelliği birden daima sağlayan kare olur.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'mat-t2-k2-q2',
      topicId: 'mat-t2-k2',
      subtopicTag: 'Eşkenar Dörtgen',
      difficulty: 'orta',
      question:
        'Köşegen uzunlukları $12\\text{ cm}$ ve $16\\text{ cm}$ olan bir eşkenar dörtgenin çevresi kaç $\\text{cm}$’dir?',
      options: ['$28$', '$36$', '$40$', '$48$', '$56$'],
      correctIndex: 2,
      solutionSteps: [
        'Köşegenler birbirini dik ortaladığından dik üçgenin dik kenarları $6\\text{ cm}$ ve $8\\text{ cm}$ olur.',
        'Pisagor teoremiyle bir kenar $\\sqrt{6^2 + 8^2} = 10\\text{ cm}$, çevre $4 \\cdot 10 = 40\\text{ cm}$ bulunur.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t2-k2-q3',
      topicId: 'mat-t2-k2',
      subtopicTag: 'Yamuk',
      difficulty: 'ileri',
      question:
        'Bir yamuğun orta taban uzunluğu $11\\text{ cm}$ ve yüksekliği $8\\text{ cm}$’dir. Üst taban uzunluğu $7\\text{ cm}$ olduğuna göre alt taban uzunluğu ve alan sırasıyla kaçtır?',
      options: ['$13\\text{ cm}$ ve $88\\text{ cm}^2$', '$15\\text{ cm}$ ve $88\\text{ cm}^2$', '$15\\text{ cm}$ ve $176\\text{ cm}^2$', '$14\\text{ cm}$ ve $80\\text{ cm}^2$', '$16\\text{ cm}$ ve $96\\text{ cm}^2$'],
      correctIndex: 1,
      solutionSteps: [
        'Orta taban $\\frac{a + 7}{2} = 11 \\implies a = 15\\text{ cm}$.',
        'Alan $= \\text{orta taban} \\times h = 11 \\cdot 8 = 88\\text{ cm}^2$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    ...MAT_T2_K2_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T2_MATCHING_PAIRS,
  trueFalseCards: MAT_T2_TRUE_FALSE_CARDS,
};

export const MAT_T2_K3_CONTENT: TopicContentData = {
  id: 'mat-t2-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t2-k3-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Arılar Peteklerde Neden Düzgün Altıgen Tercih Eder?',
      content:
        'Aynı çevre uzunluğuyla en geniş alanı boşluk bırakmadan kaplayan düzgün çokgen altıgendir. Kenar sayısı n değiştikçe çokgenlerin açı, köşegen ve alan bağıntılarını nasıl genelleriz?',
    },
    {
      id: 'mat-t2-k3-b2',
      type: 'text',
      title: '1. İçbükey ve Dışbükey Çokgenlerin Sınıflandırılması',
      paragraphs: [
        'Tüm iç açıları $180^\\circ$’den küçük olan ve herhangi iki iç noktasını birleştiren doğru parçası tamamen iç bölgede kalan çokgenlere dışbükey (konveks), en az bir iç açısı $180^\\circ$’den büyük olanlara içbükey (konkav) çokgen denir.',
        '$n$ kenarlı bir dışbükey çokgende bir köşeden $(n - 3)$ adet köşegen çizilebilir ve bu köşegenler çokgeni $(n - 2)$ üçgene ayırır.',
      ],
    },
    {
      id: 'mat-t2-k3-b3',
      type: 'formula',
      title: 'n Kenarlı Dışbükey ve Düzgün Çokgen Formülleri',
      latex: '\\text{İç Açılar Toplamı} = (n - 2) \\cdot 180^\\circ, \\quad \\text{Toplam Köşegen} = \\frac{n(n - 3)}{2}, \\quad \\text{Düzgün Dış Açı} = \\frac{360^\\circ}{n}',
      displayMode: true,
      description:
        'Bir düzgün n-gende her bir dış açı 360°/n, her bir iç açı ise 180° - 360°/n ile hızla hesaplanır.',
      variables: [
        { symbol: 'n', meaning: 'Çokgenin kenar (köşe) sayısı (n ≥ 3)' },
      ],
    },
    {
      id: 'mat-t2-k3-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Kenarları Eşit Her Çokgen Düzgün Çokgen Değildir!',
      content:
        'Örneğin eşkenar dörtgenin dört kenarı da eşittir ama açıları 90° olmadıkça düzgün çokgen sayılmaz. Bir çokgenin düzgün olması için hem tüm kenarları hem de tüm iç açıları eşit olmalıdır.',
    },
    {
      id: 'mat-t2-k3-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Düzgün Altıgenin Açısı ve Alanı',
      paragraphs: [
        'Soru: Bir kenar uzunluğu $4\\text{ cm}$ olan düzgün altıgenin bir iç açısını ve alanını hesaplayınız.',
        'Adım 1: Bir dış açı $\\frac{360^\\circ}{6} = 60^\\circ$, dolayısıyla bir iç açı $180^\\circ - 60^\\circ = 120^\\circ$’dir.',
        'Adım 2: Düzgün altıgen, kenarı $4\\text{ cm}$ olan 6 adet eşkenar üçgenden oluşur.',
        'Adım 3: Alan $= 6 \\cdot \\frac{4^2 \\sqrt{3}}{4} = 24\\sqrt{3}\\text{ cm}^2$ bulunur.',
      ],
    },
    {
      id: 'mat-t2-k3-b6',
      type: 'simulation',
      simulationId: 'sim-mat-cokgen-ucgenleme',
      title: 'Çokgen Üçgenleme ve İçbükey/Dışbükey Analizörü',
      intro: 'Kenar sayısını değiştirerek (n-3) köşegeni ve (n-2) üçgensel bölgeyi gözlemleyin.',
    },
    ...MAT_T2_K3_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t2-k3-q1',
      topicId: 'mat-t2-k3',
      subtopicTag: 'Düzgün Çokgen Açıları',
      difficulty: 'temel',
      question:
        'Bir iç açısının ölçüsü $144^\\circ$ olan düzgün çokgen kaç kenarlıdır?',
      options: ['$8$', '$9$', '$10$', '$12$', '$15$'],
      correctIndex: 2,
      solutionSteps: [
        'Bir dış açı $180^\\circ - 144^\\circ = 36^\\circ$’dir.',
        'Kenar sayısı $n = \\frac{360^\\circ}{36^\\circ} = 10$ bulunur.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t2-k3-q2',
      topicId: 'mat-t2-k3',
      subtopicTag: 'Köşegen Sayısı',
      difficulty: 'orta',
      question:
        'Toplam köşegen sayısı $20$ olan dışbükey çokgenin iç açıları toplamı kaç derecedir?',
      options: ['$720^\\circ$', '$900^\\circ$', '$1080^\\circ$', '$1260^\\circ$', '$1440^\\circ$'],
      correctIndex: 2,
      solutionSteps: [
        '$\\frac{n(n - 3)}{2} = 20 \\implies n(n - 3) = 40 \\implies n = 8$ (sekizgen).',
        'İç açılar toplamı $(8 - 2) \\cdot 180^\\circ = 1080^\\circ$ olur.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t2-k3-q3',
      topicId: 'mat-t2-k3',
      subtopicTag: 'Düzgün Altıgen Alanı',
      difficulty: 'ileri',
      question:
        'En uzun köşegeni $12\\text{ cm}$ olan bir düzgün altıgenin alanı kaç $\\text{cm}^2$’dir?',
      options: ['$24\\sqrt{3}$', '$36\\sqrt{3}$', '$48\\sqrt{3}$', '$54\\sqrt{3}$', '$72\\sqrt{3}$'],
      correctIndex: 3,
      solutionSteps: [
        'Düzgün altıgende en uzun köşegen $2a = 12 \\implies a = 6\\text{ cm}$’dir.',
        'Alan $= 6 \\cdot \\frac{a^2\\sqrt{3}}{4} = 6 \\cdot \\frac{36\\sqrt{3}}{4} = 54\\sqrt{3}\\text{ cm}^2$.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    ...MAT_T2_K3_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T2_MATCHING_PAIRS,
  trueFalseCards: MAT_T2_TRUE_FALSE_CARDS,
};

export const MAT_T2_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'mat-t2-exam-q1',
    topicId: 'mat-t2-k1',
    subtopicTag: 'Varignon Paralelkenarı',
    difficulty: 'temel',
    question:
      'Köşegen uzunlukları $10\\text{ cm}$ ve $14\\text{ cm}$ olan bir $ABCD$ dörtgeninin kenar orta noktalarının birleştirilmesiyle elde edilen dörtgenin çevresi kaç $\\text{cm}$’dir?',
    options: ['$12$', '$18$', '$24$', '$36$', '$48$'],
    correctIndex: 2,
    solutionSteps: [
      'Kenar orta noktalarının birleştirilmesiyle oluşan Varignon paralelkenarının çevresi köşegenler toplamına eşittir.',
      'Çevre $= 10 + 14 = 24\\text{ cm}$.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t2-exam-q2',
    topicId: 'mat-t2-k1',
    subtopicTag: 'Dörtgende Alan',
    difficulty: 'orta',
    question:
      'Bir dörtgende köşegenler $|AC| = 8\\sqrt{2}$ ve $|BD| = 10$ birim olup aralarındaki açı $45^\\circ$’dir. Dörtgenin alanı kaç birimkaredir?',
    options: ['$20$', '$40$', '$40\\sqrt{2}$', '$80$', '$80\\sqrt{2}$'],
    correctIndex: 1,
    solutionSteps: [
      '$A = \\frac{1}{2} \\cdot 8\\sqrt{2} \\cdot 10 \\cdot \\sin 45^\\circ = 40\\sqrt{2} \\cdot \\frac{\\sqrt{2}}{2} = 40$.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'mat-t2-exam-q3',
    topicId: 'mat-t2-k2',
    subtopicTag: 'Özel Dörtgen Hiyerarşisi',
    difficulty: 'temel',
    question:
      'Aşağıdaki ifadelerden hangisi HER ZAMAN doğrudur?',
    options: [
      'Her dikdörtgen bir karedir.',
      'Her eşkenar dörtgen bir dikdörtgendir.',
      'Her paralelkenar bir yamuktur.',
      'Her yamuk bir paralelkenardır.',
      'Her deltoid bir eşkenar dörtgendir.',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Yamuk "en az bir çift karşılıklı kenarı paralel olan dörtgen" olduğundan, iki çifti paralel olan her paralelkenar aynı zamanda bir yamuktur.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t2-exam-q4',
    topicId: 'mat-t2-k2',
    subtopicTag: 'Deltoid Alanı',
    difficulty: 'orta',
    question:
      'Simetri köşegeni $14\\text{ cm}$, diğer köşegeni $9\\text{ cm}$ olan bir deltoidin alanı kaç $\\text{cm}^2$’dir?',
    options: ['$46$', '$54$', '$63$', '$84$', '$126$'],
    correctIndex: 2,
    solutionSteps: [
      'Deltoidin köşegenleri dik kesiştiğinden $A = \\frac{14 \\cdot 9}{2} = 63\\text{ cm}^2$ bulunur.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t2-exam-q5',
    topicId: 'mat-t2-k3',
    subtopicTag: 'Çokgende Açı',
    difficulty: 'orta',
    question:
      'Bir dışbükey çokgende bir köşeden çizilen köşegenler çokgeni $7$ üçgene ayırmaktadır. Bu çokgenin toplam köşegen sayısı kaçtır?',
    options: ['$14$', '$20$', '$27$', '$35$', '$44$'],
    correctIndex: 2,
    solutionSteps: [
      '$n - 2 = 7 \\implies n = 9$ (dokuzgen).',
      'Toplam köşegen $= \\frac{9 \\cdot 6}{2} = 27$.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t2-exam-q6',
    topicId: 'mat-t2-k3',
    subtopicTag: 'Düzgün Çokgen',
    difficulty: 'ileri',
    question:
      'Bir düzgün çokgenin bir iç açısı bir dış açısının $5$ katıdır. Bu çokgenin kenar sayısı kaçtır?',
    options: ['$8$', '$10$', '$12$', '$15$', '$18$'],
    correctIndex: 2,
    solutionSteps: [
      'Dış açı $x$ ise iç açı $5x$ olur: $x + 5x = 180^\\circ \\implies x = 30^\\circ$.',
      'Kenar sayısı $n = \\frac{360^\\circ}{30^\\circ} = 12$ bulunur.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  ...MAT_T2_EK_UNIT_EXAM_QUESTIONS,
];

export const MAT_T2_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'mat-t2-par-1',
    letter: 'Ç',
    prompt: 'En az üç doğru parçasının uç uca eklenmesiyle oluşan kapalı geometrik şekil.',
    acceptedAnswers: ['çokgen', 'cokgen'],
    explanation: 'n kenarlı dışbükey çokgenin iç açılar toplamı (n-2)·180°’dir.',
  },
  {
    id: 'mat-t2-par-2',
    letter: 'D',
    prompt: 'Tabanları ortak iki ikizkenar üçgenden oluşan, köşegenleri dik kesişen özel dörtgen.',
    acceptedAnswers: ['deltoid'],
    explanation: 'Deltoidin bir simetri ekseni vardır ve alanı köşegenler çarpımının yarısıdır.',
  },
  {
    id: 'mat-t2-par-3',
    letter: 'E',
    prompt: 'Tüm kenar uzunlukları eşit olan paralelkenar.',
    acceptedAnswers: ['eşkenar dörtgen', 'eskenar dortgen'],
    explanation: 'Eşkenar dörtgende köşegenler birbirini dik ortalar ve açıortaydır.',
  },
  {
    id: 'mat-t2-par-4',
    letter: 'İ',
    prompt: 'En az bir iç açısı 180°’den büyük olan çokgen türü.',
    acceptedAnswers: ['İçbükey', 'içbükey', 'icbukey', 'içbükey çokgen', 'konkav'],
    explanation: 'İçbükey çokgenlerde en az bir köşegen dış bölgeden geçer.',
  },
  {
    id: 'mat-t2-par-5',
    letter: 'K',
    prompt: 'Çokgende ardışık olmayan iki köşeyi birleştiren doğru parçası.',
    acceptedAnswers: ['köşegen', 'kosegen'],
    explanation: 'n kenarlı çokgende toplam n(n-3)/2 köşegen vardır.',
  },
  {
    id: 'mat-t2-par-6',
    letter: 'O',
    prompt: 'Yamukta yan kenarların orta noktalarını birleştiren ve tabanların aritmetik ortalamasına eşit doğru parçası.',
    acceptedAnswers: ['orta taban', 'ortataban'],
    explanation: 'Yamuğun alanı orta taban ile yüksekliğin çarpımıdır.',
  },
  {
    id: 'mat-t2-par-7',
    letter: 'P',
    prompt: 'Karşılıklı iki çift kenarı birbirine paralel olan özel dörtgen.',
    acceptedAnswers: ['paralelkenar'],
    explanation: 'Paralelkenarda köşegenler birbirini ortalar ve karşılıklı açılar eşittir.',
  },
  {
    id: 'mat-t2-par-8',
    letter: 'S',
    prompt: 'Bir şekli katlandığında tam çakışan iki eş parçaya ayıran doğru.',
    acceptedAnswers: ['simetri ekseni', 'simetri'],
    explanation: 'Karenin 4, dikdörtgenin 2, eşkenar dörtgenin 2 simetri ekseni vardır.',
  },
  {
    id: 'mat-t2-par-9',
    letter: 'V',
    prompt: 'Herhangi bir dörtgenin kenar orta noktalarını birleştirince oluşan paralelkenara adını veren matematikçi.',
    acceptedAnswers: ['varignon', 'varignon paralelkenarı'],
    explanation: 'Varignon paralelkenarının alanı ana dörtgenin alanının yarısıdır.',
  },
  {
    id: 'mat-t2-par-10',
    letter: 'Y',
    prompt: 'En az bir çift karşılıklı kenarı paralel olan dörtgen.',
    acceptedAnswers: ['yamuk'],
    explanation: 'Yamuk, özel dörtgenler hiyerarşisinin en geniş paralel kenarlı sınıfıdır.',
  },
  ...MAT_T2_EK_PAROLLA_ITEMS,
];
