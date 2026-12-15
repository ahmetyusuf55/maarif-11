import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  MAT_T5_EK_MATCHING_PAIRS,
  MAT_T5_EK_PAROLLA_ITEMS,
  MAT_T5_EK_UNIT_EXAM_QUESTIONS,
  MAT_T5_K1_EK_BLOCKS,
  MAT_T5_K1_EK_QUESTIONS,
  MAT_T5_K2_EK_BLOCKS,
  MAT_T5_K2_EK_QUESTIONS,
} from './tema-5-bileske-dort-islem.ek.data';

export const MAT_T5_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'mat-t5-m1',
    concept: 'Bileşke Fonksiyon (f∘g)',
    definition: 'Önce g, ardından f fonksiyonunun uygulanmasıyla elde edilen (f∘g)(x) = f(g(x)) fonksiyonu.',
  },
  {
    id: 'mat-t5-m2',
    concept: 'Birim Fonksiyon (I)',
    definition: 'Her elemanı kendisine eşleyen I(x) = x fonksiyonu (bileşke işleminde etkisiz eleman).',
  },
  {
    id: 'mat-t5-m3',
    concept: 'Ortak Tanım Kümesi',
    definition: 'f ve g fonksiyonlarında dört işlem yapabilmek için gerekli A ∩ B kesişim kümesi.',
  },
  {
    id: 'mat-t5-m4',
    concept: 'Payda Sıfırı Kısıtı',
    definition: '(f/g)(x) bölüm fonksiyonunda g(x) = 0 yapan x değerlerinin tanım kümesinden çıkarılması.',
  },
  {
    id: 'mat-t5-m5',
    concept: 'Çift Fonksiyon',
    definition: 'Her x için f(-x) = f(x) koşulunu sağlayan ve grafiği y eksenine göre simetrik fonksiyon.',
  },
  {
    id: 'mat-t5-m6',
    concept: 'Tek Fonksiyon',
    definition: 'Her x için f(-x) = -f(x) koşulunu sağlayan ve grafiği orijine göre simetrik fonksiyon.',
  },
  ...MAT_T5_EK_MATCHING_PAIRS,
];

export const MAT_T5_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'mat-t5-tf1',
    statement: 'Fonksiyonlarda bileşke işleminin genel olarak değişme özelliği vardır; yani daima f∘g = g∘f olur.',
    isTrue: false,
    correction: 'Uygulama sırası sonucu değiştirir; genel olarak (f∘g)(x) ≠ (g∘f)(x).',
  },
  {
    id: 'mat-t5-tf2',
    statement: 'Bir fonksiyonun tersi ile bileşkesi birim fonksiyonu verir: (f∘f⁻¹)(x) = x.',
    isTrue: true,
    correction: 'Ters fonksiyon yapılan işlemi geri alarak girdiyi aynen döndürür.',
  },
  {
    id: 'mat-t5-tf3',
    statement: 'f + g toplam fonksiyonunun tanım kümesi, f ve g’nin tanım kümelerinin birleşimidir.',
    isTrue: false,
    correction: 'Her iki fonksiyonun da aynı anda tanımlı olması gerektiğinden tanım kümesi kesişim (A ∩ B) olur.',
  },
  {
    id: 'mat-t5-tf4',
    statement: '(f∘g)⁻¹ = g⁻¹∘f⁻¹ ters alma kuralında fonksiyonların sırası ters çevrilir.',
    isTrue: true,
    correction: 'Önce en dışta uygulanan f geri alınır, sonra g geri alınır.',
  },
  {
    id: 'mat-t5-tf5',
    statement: 'Artan iki fonksiyonun bileşkesi her zaman artan bir fonksiyondur.',
    isTrue: true,
    correction: 'x₁ < x₂ ⇒ g(x₁) < g(x₂) ⇒ f(g(x₁)) < f(g(x₂)) olduğundan artanlık korunur.',
  },
  {
    id: 'mat-t5-tf6',
    statement: '(f / g)(x) fonksiyonunun tanım kümesinde g(x) = 0 yapan noktalar da yer alabilir.',
    isTrue: false,
    correction: 'Paydayı sıfır yapan noktalar bölme işlemini tanımsız kıldığı için tanım kümesinden çıkarılır.',
  },
];

export const MAT_T5_K1_CONTENT: TopicContentData = {
  id: 'mat-t5-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t5-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Önce %20 İndirim Sonra 100 TL Kupon mu, Yoksa Tam Tersi mi?',
      content:
        'Bir mağazada iki kampanya arka arkaya uygulandığında sıra değişirse ödeyeceğimiz fiyat neden değişir? Ardışık iki işlemi tek kuralda birleştiren bileşke fonksiyon nasıl işler?',
    },
    {
      id: 'mat-t5-k1-b2',
      type: 'text',
      title: '1. Bileşke Fonksiyonun Tanımı ve Özellikleri',
      paragraphs: [
        '$g: A \\to B$ ve $f: B \\to C$ fonksiyonları için $A$’daki her $x$ elemanını önce $g(x)$’e, ardından $f(g(x))$’e götüren fonksiyona $f$ ile $g$’nin bileşkesi denir ve $(f \\circ g)(x) = f(g(x))$ biçiminde gösterilir.',
        'Bileşke işleminin birleşme özelliği vardır: $f \\circ (g \\circ h) = (f \\circ g) \\circ h$. Ancak genel olarak değişme özelliği yoktur ($f \\circ g \\ne g \\circ f$). Ayrıca iki artan ya da iki azalan fonksiyonun bileşkesi artan; biri artan diğeri azalan iki fonksiyonun bileşkesi azalandır.',
      ],
    },
    {
      id: 'mat-t5-k1-b3',
      type: 'formula',
      title: 'Bileşke ve Ters Bileşke Özdeşlikleri',
      latex: '(f \\circ g)(x) = f(g(x)), \\qquad (f \\circ g)^{-1}(x) = (g^{-1} \\circ f^{-1})(x), \\qquad (f \\circ f^{-1})(x) = I(x) = x',
      displayMode: true,
      description:
        'İki fonksiyonun bileşkesinin tersi alınırken sıranın yer değiştirdiğine dikkat edilmelidir.',
      variables: [
        { symbol: 'f \\circ g', meaning: 'Önce g sonra f uygulanarak oluşan bileşke fonksiyon' },
        { symbol: 'I(x) = x', meaning: 'Bileşke işleminde etkisiz (birim) fonksiyon' },
      ],
    },
    {
      id: 'mat-t5-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: (f∘g)(x) İşlemi Soldan Sağa Değil, Sağdan Sola Okunur!',
      content:
        '(f∘g)(x) yazıldığında x değeri önce f’ye değil, x’e en yakın olan sağdaki g fonksiyonuna yazılır; çıkan g(x) sonucu ardından f fonksiyonuna girdi olarak verilir.',
    },
    {
      id: 'mat-t5-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: İndirim ve Kupon Sırası (f∘g vs g∘f)',
      paragraphs: [
        'Soru: $f(x) = 0{,}8x$ (%20 indirim) ve $g(x) = x - 100$ (100 TL kupon) olsun. $1000\\text{ TL}$’lik bir üründe $(f \\circ g)(1000)$ ve $(g \\circ f)(1000)$ değerlerini kıyaslayınız.',
        'Adım 1: $(f \\circ g)(1000) = f(g(1000)) = f(900) = 0{,}8 \\cdot 900 = 720\\text{ TL}$ (önce kupon, sonra indirim).',
        'Adım 2: $(g \\circ f)(1000) = g(f(1000)) = g(800) = 800 - 100 = 700\\text{ TL}$ (önce indirim, sonra kupon).',
        'Adım 3: $(g \\circ f)(1000) < (f \\circ g)(1000)$ olduğundan bileşkede sıra önemlidir ve önce yüzde indirim uygulanması tüketici lehinedir.',
      ],
    },
    {
      id: 'mat-t5-k1-b6',
      type: 'simulation',
      simulationId: 'sim-mat-bileske-makinesi',
      title: 'İki Aşamalı Fonksiyon Bileşke Makinesi (f∘g vs g∘f)',
      intro: 'f ve g sıralamasını değiştirerek çıktı değerinin ve grafiğin nasıl farklılaştığını gözlemleyin.',
    },
    ...MAT_T5_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t5-k1-q1',
      topicId: 'mat-t5-k1',
      subtopicTag: 'Bileşke Hesaplama',
      difficulty: 'temel',
      question:
        '$f(x) = 2x + 3$ ve $g(x) = x^2 - 1$ olduğuna göre $(f \\circ g)(2)$ değeri kaçtır?',
      options: ['$6$', '$7$', '$9$', '$11$', '$48$'],
      correctIndex: 2,
      solutionSteps: [
        'Önce $g(2) = 2^2 - 1 = 3$ bulunur.',
        'Ardından $f(3) = 2(3) + 3 = 9$ elde edilir. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t5-k1-q2',
      topicId: 'mat-t5-k1',
      subtopicTag: 'Bileşke Kuralı Bulma',
      difficulty: 'orta',
      question:
        '$f(x) = 3x - 2$ ve $(f \\circ g)(x) = 6x + 7$ olduğuna göre $g(x)$ fonksiyonu aşağıdakilerden hangisidir?',
      options: ['$2x + 3$', '$2x + 5$', '$3x + 2$', '$2x - 3$', '$6x + 9$'],
      correctIndex: 0,
      solutionSteps: [
        '$f(g(x)) = 3g(x) - 2 = 6x + 7 \\implies 3g(x) = 6x + 9 \\implies g(x) = 2x + 3$.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'mat-t5-k1-q3',
      topicId: 'mat-t5-k1',
      subtopicTag: 'Nitel Özellikler',
      difficulty: 'ileri',
      question:
        '$f$ çift fonksiyon ve $g$ tek fonksiyon olmak üzere $h(x) = (f \\circ g)(x)$ fonksiyonu için aşağıdakilerden hangisi HER ZAMAN doğrudur?',
      options: [
        '$h$ tek fonksiyondur.',
        '$h$ çift fonksiyondur.',
        '$h$ sabit fonksiyondur.',
        '$h$ ne tek ne çifttir.',
        '$h(0) = 0$ olmak zorundadır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        '$h(-x) = f(g(-x)) = f(-g(x))$ ($g$ tek olduğundan).',
        '$f$ çift olduğundan $f(-g(x)) = f(g(x)) = h(x)$; yani $h$ daima çift fonksiyondur. Doğru cevap B şıkkıdır.',
      ],
    },
    ...MAT_T5_K1_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T5_MATCHING_PAIRS,
  trueFalseCards: MAT_T5_TRUE_FALSE_CARDS,
};

export const MAT_T5_K2_CONTENT: TopicContentData = {
  id: 'mat-t5-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t5-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Gelir ve Maliyet Fonksiyonlarından Kâr Fonksiyonuna Nasıl Ulaşırız?',
      content:
        'Bir işletmenin üretim adedine bağlı gelir fonksiyonu R(x) ve maliyet fonksiyonu C(x) biliniyorsa, kâr fonksiyonu K(x) = (R - C)(x) hangi ortak üretim aralığında tanımlı olur?',
    },
    {
      id: 'mat-t5-k2-b2',
      type: 'text',
      title: '1. Fonksiyonlarda Dört İşlem ve Ortak Tanım Kümesi',
      paragraphs: [
        '$f: A \\to \\mathbb{R}$ ve $g: B \\to \\mathbb{R}$ fonksiyonları için toplama, çıkarma ve çarpma işlemleri yalnızca her iki fonksiyonun da tanımlı olduğu $A \\cap B$ kesişim kümesi üzerinde yapılabilir.',
        'Bölme işleminde ise $A \\cap B$ kümesinden ayrıca paydayı sıfır yapan $\\{x \\in A \\cap B : g(x) = 0\\}$ noktaları çıkarılmalıdır.',
      ],
    },
    {
      id: 'mat-t5-k2-b3',
      type: 'formula',
      title: 'Fonksiyonlarda Dört İşlem Tanımları (x ∈ A ∩ B)',
      latex: '\\begin{aligned} (f \\pm g)(x) &= f(x) \\pm g(x), \\qquad (f \\cdot g)(x) = f(x) \\cdot g(x) \\\\ \\left(\\frac{f}{g}\\right)(x) &= \\frac{f(x)}{g(x)} \\quad (g(x) \\ne 0) \\end{aligned}',
      displayMode: true,
      description:
        'Grafiksel olarak (f + g)(x) değeri, her x apsisinde f(x) ve g(x) ordinatlarının düşey toplamıdır.',
      variables: [
        { symbol: 'A \\cap B', meaning: 'f ve g fonksiyonlarının ortak tanım kümesi' },
        { symbol: 'g(x) \\ne 0', meaning: 'Bölüm fonksiyonunun tanımlılık koşulu' },
      ],
    },
    {
      id: 'mat-t5-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Tanım Kümeleri Ayrıksa Dört İşlem Yapılamaz!',
      content:
        'Sıralı ikili listesiyle verilen f ve g fonksiyonları toplanırken yalnızca her iki listede ortak birinci bileşene (aynı x değerine) sahip ikililerin görüntüleri toplanır; ortak olmayan x değerleri sonuca eklenmez.',
    },
    {
      id: 'mat-t5-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Kesişim Tanım Kümesinde Dört İşlem',
      paragraphs: [
        'Soru: $f = \\{(1, 4), (2, 6), (3, 10)\\}$ ve $g = \\{(2, 3), (3, 0), (4, 5)\\}$ fonksiyonları için $(2f - g)$ ve $(f / g)$ fonksiyonlarını yazınız.',
        'Adım 1: Ortak tanım kümesi $A \\cap B = \\{1, 2, 3\\} \\cap \\{2, 3, 4\\} = \\{2, 3\\}$’tür.',
        'Adım 2: $(2f - g)(2) = 2(6) - 3 = 9$ ve $(2f - g)(3) = 2(10) - 0 = 20 \\implies 2f - g = \\{(2, 9), (3, 20)\\}$.',
        'Adım 3: $g(3) = 0$ olduğundan $x = 3$ bölmede atılır; $(f/g)(2) = \\frac{6}{3} = 2 \\implies f/g = \\{(2, 2)\\}$ olur.',
      ],
    },
    {
      id: 'mat-t5-k2-b6',
      type: 'simulation',
      simulationId: 'sim-mat-fonksiyon-dort-islem',
      title: 'Grafiksel Fonksiyon Birleştirici (f ± g, f·g, f/g)',
      intro: 'Dört işlem seçicisiyle her x noktasında fonksiyon grafiklerinin nasıl birleştiğini inceleyin.',
    },
    ...MAT_T5_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t5-k2-q1',
      topicId: 'mat-t5-k2',
      subtopicTag: 'Ortak Tanım Kümesi',
      difficulty: 'temel',
      question:
        'Tanım kümesi $[-2, 5]$ olan $f$ ve $[1, 8]$ olan $g$ fonksiyonları için $(f + g)(x)$ fonksiyonunun tanım kümesi hangisidir?',
      options: ['$[-2, 8]$', '$[1, 5]$', '$[-2, 1]$', '$[5, 8]$', '$(1, 5)$'],
      correctIndex: 1,
      solutionSteps: [
        'Toplam fonksiyonunun tanım kümesi kesişimdir: $[-2, 5] \\cap [1, 8] = [1, 5]$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'mat-t5-k2-q2',
      topicId: 'mat-t5-k2',
      subtopicTag: 'Dört İşlem Değer Bulma',
      difficulty: 'orta',
      question:
        '$f(x) = x^2 + 1$ ve $g(x) = 3x - 2$ olduğuna göre $(f \\cdot g)(2) + (f - g)(1)$ işleminin sonucu kaçtır?',
      options: ['$18$', '$20$', '$21$', '$22$', '$25$'],
      correctIndex: 2,
      solutionSteps: [
        '$f(2) = 5, g(2) = 4 \\implies (f \\cdot g)(2) = 20$.',
        '$f(1) = 2, g(1) = 1 \\implies (f - g)(1) = 1$. Toplam $20 + 1 = 21$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t5-k2-q3',
      topicId: 'mat-t5-k2',
      subtopicTag: 'Bölüm Fonksiyonu Tanım Kümesi',
      difficulty: 'ileri',
      question:
        '$f(x) = \\sqrt{x + 2}$ ve $g(x) = x^2 - 9$ fonksiyonları veriliyor. $(f / g)(x)$ fonksiyonunun en geniş tanım kümesi aşağıdakilerden hangisidir?',
      options: [
        '$[-2, +\\infty)$',
        '$[-2, +\\infty) \\setminus \\{3\\}$',
        '$[-2, +\\infty) \\setminus \\{-3, 3\\}$',
        '$(-2, +\\infty) \\setminus \\{3\\}$',
        '$\\mathbb{R} \\setminus \\{-3, 3\\}$',
      ],
      correctIndex: 1,
      solutionSteps: [
        '$f$ için $x + 2 \\ge 0 \\implies x \\ge -2$.',
        '$g(x) = 0 \\implies x = -3$ veya $x = 3$; $[-2, +\\infty)$ aralığında kalan payda sıfırı yalnızca $x = 3$’tür.',
        'Tanım kümesi $[-2, +\\infty) \\setminus \\{3\\}$ olur. Doğru cevap B şıkkıdır.',
      ],
    },
    ...MAT_T5_K2_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T5_MATCHING_PAIRS,
  trueFalseCards: MAT_T5_TRUE_FALSE_CARDS,
};

export const MAT_T5_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'mat-t5-exam-q1',
    topicId: 'mat-t5-k1',
    subtopicTag: 'Bileşke Hesaplama',
    difficulty: 'temel',
    question:
      '$f(x) = 4x - 1$ ve $g(x) = x + 5$ ise $(g \\circ f)(3)$ değeri kaçtır?',
    options: ['$11$', '$14$', '$16$', '$24$', '$31$'],
    correctIndex: 2,
    solutionSteps: [
      '$f(3) = 4(3) - 1 = 11$, ardından $g(11) = 11 + 5 = 16$.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t5-exam-q2',
    topicId: 'mat-t5-k1',
    subtopicTag: 'Ters Bileşke',
    difficulty: 'orta',
    question:
      '$f(x) = 2x - 1$ ve $g(x) = 3x + 2$ olduğuna göre $(f \\circ g)^{-1}(9)$ değeri kaçtır?',
    options: ['$0$', '$1$', '$2$', '$3$', '$4$'],
    correctIndex: 1,
    solutionSteps: [
      '$(f \\circ g)(x) = 9 \\implies f(g(x)) = 9 \\implies 2g(x) - 1 = 9 \\implies g(x) = 5$.',
      '$3x + 2 = 5 \\implies x = 1$. Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'mat-t5-exam-q3',
    topicId: 'mat-t5-k1',
    subtopicTag: 'Artanlık-Azalanlık',
    difficulty: 'orta',
    question:
      'Reel sayılarda $f$ azalan ve $g$ azalan iki fonksiyondur. Buna göre $(f \\circ g)(x)$ fonksiyonu için ne söylenebilir?',
    options: [
      'Her zaman artandır.',
      'Her zaman azalandır.',
      'Her zaman sabittir.',
      'Yalnızca $x > 0$ için azalandır.',
      'Kesinlikle çift fonksiyondur.',
    ],
    correctIndex: 0,
    solutionSteps: [
      '$x_1 < x_2 \\implies g(x_1) > g(x_2)$ ($g$ azalan) $\\implies f(g(x_1)) < f(g(x_2))$ ($f$ azalan).',
      'İki azalan fonksiyonun bileşkesi daima artandır. Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'mat-t5-exam-q4',
    topicId: 'mat-t5-k2',
    subtopicTag: 'Dört İşlem',
    difficulty: 'temel',
    question:
      '$(f + g)(x) = 5x + 1$ ve $(f - g)(x) = x + 7$ olduğuna göre $f(2)$ değeri kaçtır?',
    options: ['$6$', '$8$', '$10$', '$12$', '$14$'],
    correctIndex: 2,
    solutionSteps: [
      'İki eşitlik taraf tarafa toplanırsa $2f(x) = 6x + 8 \\implies f(x) = 3x + 4$.',
      '$f(2) = 3(2) + 4 = 10$. Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t5-exam-q5',
    topicId: 'mat-t5-k2',
    subtopicTag: 'Kâr Modellemesi',
    difficulty: 'orta',
    question:
      'Bir atölyede $x$ adet ürün için gelir $R(x) = 90x$ ve maliyet $C(x) = 40x + 1500$ TL’dir. Kâr fonksiyonu $(R - C)(x)$’in sıfır olduğu başa baş üretim adedi kaçtır?',
    options: ['$20$', '$25$', '$30$', '$35$', '$40$'],
    correctIndex: 2,
    solutionSteps: [
      '$(R - C)(x) = 90x - (40x + 1500) = 50x - 1500 = 0 \\implies x = 30$.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t5-exam-q6',
    topicId: 'mat-t5-k2',
    subtopicTag: 'Payda Kısıtı',
    difficulty: 'ileri',
    question:
      '$f = \\{(-1, 2), (0, 5), (2, 8)\\}$ ve $g = \\{(-1, 0), (0, 2), (2, 4), (3, 1)\\}$ olduğuna göre $(f / g)$ fonksiyonunun görüntü kümesi hangisidir?',
    options: ['$\\{0, 2, 2{,}5\\}$', '$\\{2, 2{,}5\\}$', '$\\{2, 4\\}$', '$\\{2{,}5, 4\\}$', '$\\{2\\}$'],
    correctIndex: 1,
    solutionSteps: [
      'Ortak apsisler $\\{-1, 0, 2\\}$’dir; $g(-1) = 0$ olduğundan $-1$ atılır.',
      '$(f/g)(0) = 5/2 = 2{,}5$ ve $(f/g)(2) = 8/4 = 2$; görüntü kümesi $\\{2, 2{,}5\\}$. Doğru cevap B şıkkıdır.',
    ],
  },
  ...MAT_T5_EK_UNIT_EXAM_QUESTIONS,
];

export const MAT_T5_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'mat-t5-par-1',
    letter: 'A',
    prompt: 'x₁ < x₂ iken f(x₁) > f(x₂) koşulunu sağlayan fonksiyon davranışı.',
    acceptedAnswers: ['azalan', 'azalan fonksiyon'],
    explanation: 'İki azalan fonksiyonun bileşkesi artan olur.',
  },
  {
    id: 'mat-t5-par-2',
    letter: 'B',
    prompt: 'İki fonksiyonun (f∘g)(x) = f(g(x)) şeklinde arka arkaya uygulanması işlemi.',
    acceptedAnswers: ['bileşke', 'bileske', 'bileşke fonksiyon'],
    explanation: 'Bileşke işleminde birleşme özelliği vardır ama değişme özelliği yoktur.',
  },
  {
    id: 'mat-t5-par-3',
    letter: 'Ç',
    prompt: 'f(-x) = f(x) eşitliğini sağlayan, grafiği y eksenine simetrik fonksiyon türü.',
    acceptedAnswers: ['çift fonksiyon', 'cift fonksiyon', 'çift'],
    explanation: 'Örneğin f(x) = x² ve cos(x) çift fonksiyonlardır.',
  },
  {
    id: 'mat-t5-par-4',
    letter: 'D',
    prompt: 'f∘g ≠ g∘f eşitliğiyle bileşke işleminin genel olarak sağlamadığı cebirsel özellik.',
    acceptedAnswers: ['değişme özelliği', 'degisme ozelligi', 'değişme'],
    explanation: 'Fonksiyonlarda toplama ve çarpma değişmelidir ama bileşke değildir.',
  },
  {
    id: 'mat-t5-par-5',
    letter: 'E',
    prompt: 'Birim fonksiyon I(x) = x’in bileşke işlemindeki rolü.',
    acceptedAnswers: ['etkisiz eleman', 'etkisiz'],
    explanation: 'f∘I = I∘f = f eşitliği her fonksiyon için sağlanır.',
  },
  {
    id: 'mat-t5-par-6',
    letter: 'G',
    prompt: 'Fonksiyonun tanım kümesindeki elemanların eşlendiği tüm çıktıların oluşturduğu küme.',
    acceptedAnswers: ['görüntü kümesi', 'goruntu kumesi', 'görüntü'],
    explanation: 'Bileşke (f∘g) için g’nin görüntü kümesi f’nin tanım kümesinde yer almalıdır.',
  },
  {
    id: 'mat-t5-par-7',
    letter: 'K',
    prompt: 'İki fonksiyonda dört işlem yapabilmek için tanım kümelerine uygulanan küme işlemi.',
    acceptedAnswers: ['kesişim', 'kesisim', 'ortak tanım kümesi'],
    explanation: 'f + g, f - g ve f · g işlemleri A ∩ B üzerinde tanımlanır.',
  },
  {
    id: 'mat-t5-par-8',
    letter: 'S',
    prompt: 'Bir fonksiyonun x eksenini kestiği, yani f(x) = 0 yapan x değerleri.',
    acceptedAnswers: ['sıfırlar', 'sifirlar', 'kökler', 'sıfır'],
    explanation: 'Bölme işleminde paydadaki fonksiyonun sıfırları tanım kümesinden atılır.',
  },
  {
    id: 'mat-t5-par-9',
    letter: 'T',
    prompt: 'f(-x) = -f(x) koşulunu sağlayan, grafiği orijine göre simetrik fonksiyon türü.',
    acceptedAnswers: ['tek fonksiyon', 'tek'],
    explanation: 'Örneğin f(x) = x³ ve sin(x) tek fonksiyonlardır.',
  },
  {
    id: 'mat-t5-par-10',
    letter: 'U',
    prompt: 'Fonksiyonun bir aralıkta aldığı en büyük (maksimum) veya en küçük (minimum) değerler.',
    acceptedAnswers: ['uç değer', 'uc deger', 'uç değerler', 'ekstremum'],
    explanation: 'Bileşke ve dört işlem fonksiyonların uç değerlerini değiştirebilir.',
  },
  ...MAT_T5_EK_PAROLLA_ITEMS,
];
