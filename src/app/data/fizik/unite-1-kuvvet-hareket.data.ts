import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  FIZ_U1_EK_MATCHING_PAIRS,
  FIZ_U1_EK_PAROLLA_ITEMS,
  FIZ_U1_EK_UNIT_EXAM_QUESTIONS,
  FIZ_U1_K1_EK_BLOCKS,
  FIZ_U1_K1_EK_QUESTIONS,
  FIZ_U1_K2_EK_BLOCKS,
  FIZ_U1_K2_EK_QUESTIONS,
  FIZ_U1_K3_EK_BLOCKS,
  FIZ_U1_K3_EK_QUESTIONS,
  FIZ_U1_K4_EK_BLOCKS,
  FIZ_U1_K4_EK_QUESTIONS,
  FIZ_U1_K5_EK_BLOCKS,
  FIZ_U1_K5_EK_QUESTIONS,
  FIZ_U1_K6_EK_BLOCKS,
  FIZ_U1_K6_EK_QUESTIONS,
} from './unite-1-kuvvet-hareket.ek.data';

export const FIZ_U1_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'fiz-u1-m1',
    concept: 'Serbest Düşme',
    definition: 'Hava direncinin ihmal edildiği ortamda ilk hızsız, yalnızca yer çekimi ivmesiyle yapılan düşey hareket.',
  },
  {
    id: 'fiz-u1-m2',
    concept: 'Serbest Cisim Diyagramı',
    definition: 'Seçilen tek bir cisme etki eden tüm dış kuvvetlerin yön ve doğrultularıyla gösterildiği şema.',
  },
  {
    id: 'fiz-u1-m3',
    concept: 'Statik Sürtünme Kuvveti',
    definition: 'Duran bir cismin kaymasını engelleyen ve uygulanan kuvvete göre maksimum değerine kadar değişen sürtünme.',
  },
  {
    id: 'fiz-u1-m4',
    concept: 'Limit Hız',
    definition: 'Akışkan direncinin cismin ağırlığına eşitlendiği anda cismin ulaştığı sabit düşme hızı.',
  },
  {
    id: 'fiz-u1-m5',
    concept: 'Açısal Hız (ω)',
    definition: 'Çembersel hareket yapan cismin yarıçap vektörünün birim zamanda taradığı radyan cinsinden açı.',
  },
  {
    id: 'fiz-u1-m6',
    concept: 'Merkezcil İvme',
    definition: 'Çembersel yörüngede hızın yön değişiminden kaynaklanan ve daima yörünge merkezine yönelen ivme.',
  },
  ...FIZ_U1_EK_MATCHING_PAIRS,
];

export const FIZ_U1_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'fiz-u1-tf1',
    statement: 'Havası boşaltılmış ortamda ağır ve hafif iki cisim aynı yükseklikten bırakıldığında yere aynı anda ulaşır.',
    isTrue: true,
    correction: 'Vakumda düşme ivmesi g kütleden bağımsızdır.',
  },
  {
    id: 'fiz-u1-tf2',
    statement: 'Eğik atış hareketinde hava direnci ihmal edilirse yatay hız bileşeni hareket boyunca sabit kalır.',
    isTrue: true,
    correction: 'Yatay doğrultuda net kuvvet sıfır olduğundan yatay hız değişmez.',
  },
  {
    id: 'fiz-u1-tf3',
    statement: 'Etki ve tepki kuvvetleri aynı cisme etki ettikleri için birbirini dengeler.',
    isTrue: false,
    correction: 'Etki-tepki çiftleri farklı iki cisme etki eder; bu yüzden birbirini yok etmez.',
  },
  {
    id: 'fiz-u1-tf4',
    statement: 'Bir cisim hareket etmediği sürece statik sürtünme kuvveti her zaman f_s,max = μ_s·N değerine eşittir.',
    isTrue: false,
    correction: 'Statik sürtünme yalnızca uygulanan yatay kuvvete eşit olur; μ_s·N yalnızca üst sınırdır.',
  },
  {
    id: 'fiz-u1-tf5',
    statement: 'Paraşüt açıldığında kesit alanı arttığı için cismin limit hızı küçülür.',
    isTrue: true,
    correction: 'v_L = √(mg / (kA)) bağıntısına göre A arttıkça limit hız azalır.',
  },
  {
    id: 'fiz-u1-tf6',
    statement: 'Düzgün çembersel hareket yapan bir cismin sürati sabit olduğu için ivmesi sıfırdır.',
    isTrue: false,
    correction: 'Hız vektörünün yönü sürekli değiştiği için merkeze yönelik merkezcil ivme vardır.',
  },
];

export const FIZ_U1_K1_CONTENT: TopicContentData = {
  id: 'fiz-u1-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u1-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Vakum Tüpünde Kuş Tüyü ile Bowling Topundan Hangisi Önce Düşer?',
      content:
        'Havası boşaltılmış bir tüpte bir kuş tüyü ile bir bowling topu aynı yükseklikten aynı anda serbest bırakılırsa hangisi yere önce çarpar? Kütle düşme süresini neden değiştirmez?',
    },
    {
      id: 'fiz-u1-k1-b2',
      type: 'text',
      title: '1. Yer Çekimi İvmesi ve Serbest Düşme Hareketi',
      paragraphs: [
        'Hava direncinin ihmal edildiği ortamda ilk hızsız ($v_0 = 0$) bırakılan her cisim, kütlesinden bağımsız olarak sabit $g \\approx 10\\text{ m/s}^2$ yer çekimi ivmesiyle hızlanır. Bu nedenle hız-zaman grafiği orijinden çıkan doğrusal, konum-zaman grafiği ise paraboliktir.',
        'Cismin her saniye hızı $10\\text{ m/s}$ artar ve ardışık eşit 1 saniyelik zaman aralıklarında aldığı yollar $5\\text{ m}, 15\\text{ m}, 25\\text{ m}, \\dots$ ($h, 3h, 5h, \\dots$) şeklinde ilerler.',
      ],
    },
    {
      id: 'fiz-u1-k1-b3',
      type: 'formula',
      title: 'Serbest Düşme Temel Denklemleri',
      latex: 'v = g \\cdot t, \\qquad h = \\frac{1}{2} g t^2, \\qquad v^2 = 2 g h',
      displayMode: true,
      description:
        'Hava direnci ihmal edildiğinde tüm serbest düşme denklemleri kütleden (m) bağımsızdır.',
      variables: [
        { symbol: 'g', meaning: 'Yer çekimi ivmesi (yaklaşık 9,8 veya 10 m/s²)' },
        { symbol: 'h', meaning: 'Düşülen düşey yükseklik (m)' },
        { symbol: 'v, t', meaning: 'Anlık hız (m/s) ve geçen süre (s)' },
      ],
    },
    {
      id: 'fiz-u1-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Ağır Cisimler Daha Hızlı Düşmez!',
      content:
        'Newton’ın temel yasasına göre m·g = m·a denkleminde kütleler (m) sadeleşir ve a = g kalır. Günlük hayatta tüyün yavaş düşmesinin sebebi kütlesinin küçük olması değil, yüzey alanına göre hava direncinin büyük olmasıdır.',
    },
    {
      id: 'fiz-u1-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Serbest Bırakılan Cismin Düşüşü',
      paragraphs: [
        'Soru: Hava sürtünmesinin önemsiz olduğu ortamda $80\\text{ m}$ yükseklikten serbest bırakılan bir taş yere kaç saniyede ve hangi hızla çarpar? ($g = 10\\text{ m/s}^2$)',
        'Adım 1: $h = \\frac{1}{2} g t^2 \\implies 80 = 5 t^2 \\implies t^2 = 16 \\implies t = 4\\text{ s}$.',
        'Adım 2: Yere çarpma hızı $v = g \\cdot t = 10 \\cdot 4 = 40\\text{ m/s}$ bulunur.',
      ],
    },
    {
      id: 'fiz-u1-k1-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-serbest-dusme',
      title: 'Vakum Odası Serbest Düşme ve Grafik Laboratuvarı',
      intro: 'Dünya, Ay ve Mars ortamlarında serbest düşme grafiklerini kıyaslayın.',
    },
    ...FIZ_U1_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u1-k1-q1',
      topicId: 'fiz-u1-k1',
      subtopicTag: 'Serbest Düşme Süresi',
      difficulty: 'temel',
      question:
        'Hava direncinin ihmal edildiği ortamda $45\\text{ m}$ yükseklikten serbest bırakılan bir cisim yere kaç saniyede ulaşır? ($g = 10\\text{ m/s}^2$)',
      options: ['$2$', '$3$', '$4$', '$4{,}5$', '$5$'],
      correctIndex: 1,
      solutionSteps: [
        '$h = \\frac{1}{2} g t^2 \\implies 45 = 5 t^2 \\implies t^2 = 9 \\implies t = 3\\text{ s}$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k1-q2',
      topicId: 'fiz-u1-k1',
      subtopicTag: 'Son Saniyede Alınan Yol',
      difficulty: 'orta',
      question:
        'Serbest bırakılan bir cisim yere $5\\text{ s}$’de düşüyor. Cismin hareketinin son saniyesinde aldığı yol kaç metredir? ($g = 10\\text{ m/s}^2$)',
      options: ['$25$', '$35$', '$45$', '$50$', '$55$'],
      correctIndex: 2,
      solutionSteps: [
        'Saniyelerde alınan yollar $5, 15, 25, 35, 45\\text{ m}$ dizisini izler (veya $h_5 - h_4 = 125 - 80 = 45\\text{ m}$).',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k1-q3',
      topicId: 'fiz-u1-k1',
      subtopicTag: 'Zamansız Hız Denklemi',
      difficulty: 'ileri',
      question:
        'Kütlesi $2\\text{ kg}$ ve $8\\text{ kg}$ olan iki cisim havasız ortamda sırasıyla $h$ ve $4h$ yüksekliklerinden serbest bırakılıyor. Yere çarpma hızlarının oranı $\\frac{v_1}{v_2}$ kaçtır?',
      options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$1$', '$2$', '$4$'],
      correctIndex: 1,
      solutionSteps: [
        '$v = \\sqrt{2gh}$ kütleden bağımsızdır.',
        '$\\frac{v_1}{v_2} = \\sqrt{\\frac{h}{4h}} = \\frac{1}{2}$. Doğru cevap B şıkkıdır.',
      ],
    },
    ...FIZ_U1_K1_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U1_MATCHING_PAIRS,
  trueFalseCards: FIZ_U1_TRUE_FALSE_CARDS,
};

export const FIZ_U1_K2_CONTENT: TopicContentData = {
  id: 'fiz-u1-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u1-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Yatay Atılan Top ile Serbest Bırakılan Top Neden Aynı Anda Yere Çarpar?',
      content:
        'Bir masanın kenarından yatay hızla yuvarlanan bilye ile aynı anda serbest bırakılan özdeş bilye neden aynı anda yere düşer? Yatay ve düşey hareketler birbirinden nasıl bağımsızdır?',
    },
    {
      id: 'fiz-u1-k2-b2',
      type: 'text',
      title: '1. Yatay ve Eğik Atışta Bağımsız Bileşenler',
      paragraphs: [
        'Hava direncinin önemsiz olduğu iki boyutta sabit ivmeli harekette cismin hareketi iki bağımsız eksene ayrılır: Yatay doğrultuda net kuvvet sıfır olduğundan sabit hızlı hareket ($v_x = v_0 \\cos\\alpha$), düşey doğrultuda ise yer çekimi ivmesiyle sabit ivmeli hareket ($v_{0y} = v_0 \\sin\\alpha$) gerçekleşir.',
        'Tepe noktasında düşey hız anlık olarak $v_y = 0$ olur fakat cismin yatay hızı ($v_x$) sıfır değildir. Simetrik bir eğik atışta çıkış ve iniş süreleri birbirine eşittir.',
      ],
    },
    {
      id: 'fiz-u1-k2-b3',
      type: 'formula',
      title: 'Eğik ve Yatay Atış Denklemleri',
      latex: 't_{\\text{uçuş}} = \\frac{2 v_0 \\sin\\alpha}{g}, \\qquad h_{\\max} = \\frac{v_{0y}^2}{2g}, \\qquad x_{\\text{menzil}} = v_{0x} \\cdot t_{\\text{uçuş}}',
      displayMode: true,
      description:
        'Yatay atışta α = 0° olduğundan v₀y = 0, uçuş süresi serbest düşmedeki gibi h = (1/2)gt² bağıntısıyla bulunur.',
      variables: [
        { symbol: 'v_{0x}, v_{0y}', meaning: 'İlk hızın yatay (v₀cosα) ve düşey (v₀sinα) bileşenleri' },
        { symbol: 'x_{\\text{menzil}}', meaning: 'Cismin yatayda aldığı toplam yol (m)' },
      ],
    },
    {
      id: 'fiz-u1-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Tepe Noktasında İvme ve Hız Sıfır Değildir!',
      content:
        'Eğik atılan bir cisim yörüngenin tepe noktasındayken yalnızca düşey hız bileşeni v_y = 0 olur. Yatay hız v_x hâlâ sabittir ve yer çekimi ivmesi g aşağı doğru kesintisiz etki etmeye devam eder.',
    },
    {
      id: 'fiz-u1-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Eğik Atışta Maksimum Yükseklik ve Menzil',
      paragraphs: [
        'Soru: Yatayla $37^\\circ$ açı yapacak biçimde $v_0 = 50\\text{ m/s}$ ilk hızla atılan cismin uçuş süresini, maksimum yüksekliğini ve yatay menzilini bulunuz. ($\\sin 37^\\circ = 0{,}6;\\; \\cos 37^\\circ = 0{,}8;\\; g = 10\\text{ m/s}^2$)',
        'Adım 1: Bileşenler: $v_{0x} = 50 \\cdot 0{,}8 = 40\\text{ m/s}$, $v_{0y} = 50 \\cdot 0{,}6 = 30\\text{ m/s}$.',
        'Adım 2: Çıkış süresi $t_{\\text{ç}} = \\frac{30}{10} = 3\\text{ s} \\implies t_{\\text{uçuş}} = 6\\text{ s}$.',
        'Adım 3: $h_{\\max} = \\frac{30^2}{20} = 45\\text{ m}$ ve $x_{\\text{menzil}} = 40 \\cdot 6 = 240\\text{ m}$ bulunur.',
      ],
    },
    {
      id: 'fiz-u1-k2-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-iki-boyut-hareket',
      title: 'İki Boyutta Hareket Bileşen Poligonu',
      intro: 'Atış açısı ve ilk hızı değiştirerek Vx ve Vy vektörlerinin değişimini izleyin.',
    },
    ...FIZ_U1_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u1-k2-q1',
      topicId: 'fiz-u1-k2',
      subtopicTag: 'Yatay Atış',
      difficulty: 'temel',
      question:
        '$20\\text{ m}$ yükseklikten $15\\text{ m/s}$ yatay hızla atılan bir cisim, atıldığı noktanın düşey izinden yatayda kaç metre uzağa düşer? ($g = 10\\text{ m/s}^2$)',
      options: ['$15$', '$20$', '$30$', '$45$', '$60$'],
      correctIndex: 2,
      solutionSteps: [
        'Düşeyde $20 = 5 t^2 \\implies t = 2\\text{ s}$.',
        'Yatay menzil $x = v_x \\cdot t = 15 \\cdot 2 = 30\\text{ m}$. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k2-q2',
      topicId: 'fiz-u1-k2',
      subtopicTag: 'Eğik Atış Tepe Noktası',
      difficulty: 'orta',
      question:
        'Yatayla $53^\\circ$ açı yaparak $50\\text{ m/s}$ hızla eğik atılan bir cismin maksimum yükseklikteki (tepe noktası) anlık hız büyüklüğü kaç $\\text{m/s}$’dir? ($\\cos 53^\\circ = 0{,}6$)',
      options: ['$0$', '$20$', '$30$', '$40$', '$50$'],
      correctIndex: 2,
      solutionSteps: [
        'Tepe noktasında $v_y = 0$ olduğundan hız yalnızca yatay bileşene eşittir.',
        '$v_x = 50 \\cdot \\cos 53^\\circ = 50 \\cdot 0{,}6 = 30\\text{ m/s}$. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k2-q3',
      topicId: 'fiz-u1-k2',
      subtopicTag: 'Maksimum Menzil',
      difficulty: 'ileri',
      question:
        'Sürtünmesiz yatay düzlemden aynı $v_0$ süratiyle farklı açılarla fırlatılan cisimlerin hangi atış açısında yatay menzili en büyük olur ve $30^\\circ$ ile aynı menzili veren diğer açı hangisidir?',
      options: [
        '$30^\\circ$ ve $45^\\circ$',
        '$45^\\circ$ ve $60^\\circ$',
        '$45^\\circ$ ve $75^\\circ$',
        '$60^\\circ$ ve $30^\\circ$',
        '$90^\\circ$ ve $60^\\circ$',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Menzil $x = \\frac{v_0^2 \\sin(2\\alpha)}{g}$ bağıntısına göre $\\sin(2\\alpha) = 1 \\implies \\alpha = 45^\\circ$ iken en büyüktür.',
        'Birbirini $90^\\circ$’ye tamamlayan açılar eşit menzil verir; $30^\\circ$’nin tümleri $60^\\circ$’dir. Doğru cevap B şıkkıdır.',
      ],
    },
    ...FIZ_U1_K2_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U1_MATCHING_PAIRS,
  trueFalseCards: FIZ_U1_TRUE_FALSE_CARDS,
};

export const FIZ_U1_K3_CONTENT: TopicContentData = {
  id: 'fiz-u1-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u1-k3-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Etki ve Tepki Kuvvetleri Eşitse Cisimler Nasıl Harekete Geçer?',
      content:
        'Bir arabayı iterken araba da bize eşit büyüklükte ve zıt yönlü tepki kuvveti uygular. Öyleyse bu iki kuvvet neden birbirini sıfırlayıp hareketi engellemez?',
    },
    {
      id: 'fiz-u1-k3-b2',
      type: 'text',
      title: '1. Newton’ın Üç Hareket Yasası ve Serbest Cisim Diyagramı',
      paragraphs: [
        '1. Yasa (Eylemsizlik): Bir cisim üzerine etki eden net kuvvet sıfırsa ($\\sum \\vec{F} = 0$) cisim duruyorsa durmaya, hareket ediyorsa sabit hızla doğrusal hareketine devam eder. 2. Yasa (Temel Yasa): Net kuvvet cisimde kütlesiyle ters orantılı bir ivme oluşturur ($\\vec{F}_{\\text{net}} = m\\vec{a}$).',
        '3. Yasa (Etki-Tepki): Etkileşen iki cismin birbirine uyguladığı kuvvetler eşit büyüklükte, zıt yönlü ve farklı cisimler üzerindedir. Dinamik problemlerini hatasız çözmek için her cisme etki eden gerçek dış kuvvetler (ağırlık $G$, normal kuvvet $N$, ip gerilmesi $T$, sürtünme $f_s$) Serbest Cisim Diyagramında ayrı ayrı gösterilir.',
      ],
    },
    {
      id: 'fiz-u1-k3-b3',
      type: 'formula',
      title: 'Newton’ın Temel Yasası ve Eğik Düzlem Bileşenleri',
      latex: '\\vec{F}_{\\text{net}} = m \\cdot \\vec{a}, \\qquad G_{\\parallel} = m g \\sin\\theta, \\qquad N = m g \\cos\\theta',
      displayMode: true,
      description:
        'Birbirine bağlı kütlelerde sistemin ortak ivmesi a = F_net / m_toplam bağıntısıyla, aradaki ip gerilmesi ise tek bir cismin serbest cisim diyagramından bulunur.',
      variables: [
        { symbol: '\\vec{F}_{\\text{net}}', meaning: 'Cisme etki eden tüm kuvvetlerin vektörel toplamı (N)' },
        { symbol: 'N', meaning: 'Yüzeyin cisme uyguladığı dik tepki (normal) kuvveti (N)' },
      ],
    },
    {
      id: 'fiz-u1-k3-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Serbest Cisim Diyagramına "m·a" Kuvvet Olarak Çizilmez!',
      content:
        'm·a bir dış kuvvet değil, cisme etki eden gerçek kuvvetlerin bileşkesinin yarattığı sonuçtur! Diyagramda yalnızca ağırlık, normal kuvvet, ip gerilmesi, sürtünme ve uygulanan dış itme/çekme kuvvetleri gösterilir.',
    },
    {
      id: 'fiz-u1-k3-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: İple Bağlı İki Cismin İvmesi ve İp Gerilmesi',
      paragraphs: [
        'Soru: Sürtünmesiz yatay düzlemde iple bağlı $m_1 = 2\\text{ kg}$ ve $m_2 = 3\\text{ kg}$ kütleli cisimler, $m_2$’den yatay $F = 20\\text{ N}$ kuvvetle çekiliyor. Sistemin ivmesini ve ip gerilmesini ($T$) bulunuz.',
        'Adım 1: Toplam kütle $m_T = 2 + 3 = 5\\text{ kg} \\implies a = \\frac{20}{5} = 4\\text{ m/s}^2$.',
        'Adım 2: Arkadaki $m_1$ cismine yatayda yalnızca $T$ etki eder: $T = m_1 \\cdot a = 2 \\cdot 4 = 8\\text{ N}$.',
      ],
    },
    {
      id: 'fiz-u1-k3-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-newton-scd',
      title: 'Serbest Cisim Diyagramı ve Newton Dinamik Tezgahı',
      intro: 'Kütle ve eğik düzlem açısını değiştirerek kuvvet vektörlerinin ivmeye etkisini görün.',
    },
    ...FIZ_U1_K3_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u1-k3-q1',
      topicId: 'fiz-u1-k3',
      subtopicTag: 'Etki-Tepki',
      difficulty: 'temel',
      question:
        'Yatay masa üzerinde duran bir kitabın ağırlığına karşılık etki-tepki çiftini oluşturan kuvvet aşağıdakilerden hangisidir?',
      options: [
        'Masanın kitaba uyguladığı yukarı yönlü normal kuvvet',
        'Kitabın Dünya’ya uyguladığı yukarı yönlü kütle çekim kuvveti',
        'Kitap ile masa arasındaki statik sürtünme kuvveti',
        'Masanın yere uyguladığı ağırlık kuvveti',
        'Havanın kitaba uyguladığı kaldırma kuvveti',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Ağırlık, Dünya’nın kitaba uyguladığı çekim kuvvetidir; bunun etki-tepki eşi kitabın Dünya’ya uyguladığı eşit ve zıt kütle çekim kuvvetidir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k3-q2',
      topicId: 'fiz-u1-k3',
      subtopicTag: 'Eğik Düzlem',
      difficulty: 'orta',
      question:
        'Sürtünmesiz $30^\\circ$ eğimli bir düzlemden serbest bırakılan $4\\text{ kg}$ kütleli bloğun ivmesi kaç $\\text{m/s}^2$’dir? ($g = 10\\text{ m/s}^2,\\; \\sin 30^\\circ = 0{,}5$)',
      options: ['$2{,}5$', '$4$', '$5$', '$8$', '$10$'],
      correctIndex: 2,
      solutionSteps: [
        '$m g \\sin 30^\\circ = m a \\implies a = g \\sin 30^\\circ = 10 \\cdot 0{,}5 = 5\\text{ m/s}^2$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k3-q3',
      topicId: 'fiz-u1-k3',
      subtopicTag: 'Atwood Makarası',
      difficulty: 'ileri',
      question:
        'Sürtünmesiz sabit makaradan geçirilen ipin uçlarına $m_1 = 3\\text{ kg}$ ve $m_2 = 7\\text{ kg}$ kütleler asılıp serbest bırakılıyor. İpteki gerilme kuvveti $T$ kaç Newton’dur? ($g = 10\\text{ m/s}^2$)',
      options: ['$21$', '$30$', '$42$', '$49$', '$70$'],
      correctIndex: 2,
      solutionSteps: [
        'Sistem ivmesi $a = \\frac{(7 - 3) \\cdot 10}{7 + 3} = 4\\text{ m/s}^2$.',
        '$m_1$ yukarı ivmelendiğinden $T - 30 = 3 \\cdot 4 \\implies T = 42\\text{ N}$. Doğru cevap C şıkkıdır.',
      ],
    },
    ...FIZ_U1_K3_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U1_MATCHING_PAIRS,
  trueFalseCards: FIZ_U1_TRUE_FALSE_CARDS,
};

export const FIZ_U1_K4_CONTENT: TopicContentData = {
  id: 'fiz-u1-k4',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u1-k4-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Ağır Bir Dolabı Hareket Ettirmek Neden Kaydırmaya Devam Etmekten Zordur?',
      content:
        'Duran bir dolabı ilk kez yerinden oynatmak için büyük bir kuvvet gerekirken, dolap kaymaya başladıktan sonra daha küçük bir kuvvetle sabit hızla itilebilir. Statik ve kinetik sürtünme arasındaki fark nedir?',
    },
    {
      id: 'fiz-u1-k4-b2',
      type: 'text',
      title: '1. Statik ve Kinetik Sürtünme Kuvveti',
      paragraphs: [
        'Temas eden iki yüzeyin birbirine göre bağıl hareketine karşı koyan kuvvete sürtünme kuvveti denir. Cisim yüzeyde kaymıyorsa statik sürtünme ($f_s$) etki eder; bu kuvvet uygulanan kuvvetle birlikte $0$’dan başlayarak maksimum $f_{s,\\max} = \\mu_s \\cdot N$ değerine kadar artar.',
        'Uygulanan kuvvet $f_{s,\\max}$’ı aştığında cisim kaymaya başlar ve sabit büyüklükteki kinetik sürtünme ($f_k = \\mu_k \\cdot N$) devreye girer. Genellikle $\\mu_s > \\mu_k$ olduğundan hareketi başlatmak, sürdürmekten daha zordur.',
      ],
    },
    {
      id: 'fiz-u1-k4-b3',
      type: 'formula',
      title: 'Statik ve Kinetik Sürtünme Bağıntıları',
      latex: '0 \\le f_s \\le \\mu_s \\cdot N, \\qquad f_k = \\mu_k \\cdot N, \\qquad \\mu_s > \\mu_k',
      displayMode: true,
      description:
        'Sürtünme kuvveti temas yüzeylerinin cinsine (μ) ve yüzeyin normal tepki kuvvetine (N) bağlıdır; klasik modelde temas alanından bağımsızdır.',
      variables: [
        { symbol: '\\mu_s, \\mu_k', meaning: 'Birimisiz statik ve kinetik sürtünme katsayıları' },
        { symbol: 'N', meaning: 'Yüzeyin cisme uyguladığı dik normal kuvvet (N)' },
      ],
    },
    {
      id: 'fiz-u1-k4-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Sürtünme Kuvveti Her Zaman Hareket Yönüne Zıt Değildir!',
      content:
        'Sürtünme kuvveti hareket yönüne değil, yüzeyler arasındaki kayma eğilimine zıttır. Örneğin yürürken ayağımız yeri geriye iter, statik sürtünme ise bizi ileri doğru iter! Benzer şekilde dönerek hızlanan bir otomobilin tahrik tekerleğine etki eden sürtünme hareket yönündedir.',
    },
    {
      id: 'fiz-u1-k4-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Statik Eşik ve Kinetik İvme Hesabı',
      paragraphs: [
        'Soru: Yatay zeminde duran $m = 5\\text{ kg}$ kütleli sandık ile zemin arasında $\\mu_s = 0{,}5$ ve $\\mu_k = 0{,}4$’tür. Sandığa yatay $F_1 = 18\\text{ N}$ ve ardından $F_2 = 30\\text{ N}$ uygulanırsa sürtünme kuvveti ve ivme ne olur? ($g = 10\\text{ m/s}^2$)',
        'Adım 1: Normal kuvvet $N = mg = 50\\text{ N}$, $f_{s,\\max} = 0{,}5 \\cdot 50 = 25\\text{ N}$ ve $f_k = 0{,}4 \\cdot 50 = 20\\text{ N}$.',
        'Adım 2: $F_1 = 18\\text{ N} < 25\\text{ N}$ olduğundan sandık kıpırdamaz; sürtünme $f_s = 18\\text{ N}$, ivme $a = 0$.',
        'Adım 3: $F_2 = 30\\text{ N} > 25\\text{ N}$ olduğundan sandık kayar; kinetik sürtünme $f_k = 20\\text{ N}$ olur ve $a = \\frac{30 - 20}{5} = 2\\text{ m/s}^2$ bulunur.',
      ],
    },
    {
      id: 'fiz-u1-k4-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-surtunme',
      title: 'Statik-Kinetik Sürtünme Kuvveti Grafiği Labı',
      intro: 'İtme kuvvetini artırarak statik tepenin kırılma anını grafik üzerinde gözlemleyin.',
    },
    ...FIZ_U1_K4_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u1-k4-q1',
      topicId: 'fiz-u1-k4',
      subtopicTag: 'Statik Sürtünme',
      difficulty: 'temel',
      question:
        'Yatay zeminde duran $4\\text{ kg}$ kütleli cisme yatay $12\\text{ N}$ kuvvet uygulanıyor. Yüzeyin statik sürtünme katsayısı $\\mu_s = 0{,}5$ olduğuna göre cisme etki eden sürtünme kuvveti kaç Newton’dur? ($g = 10\\text{ m/s}^2$)',
      options: ['$0$', '$8$', '$12$', '$20$', '$40$'],
      correctIndex: 2,
      solutionSteps: [
        '$f_{s,\\max} = 0{,}5 \\cdot 40 = 20\\text{ N}$. Uygulanan $12\\text{ N} < 20\\text{ N}$ olduğundan cisim durur.',
        'Duran cisme etki eden statik sürtünme uygulanan kuvvete eşittir: $f_s = 12\\text{ N}$. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k4-q2',
      topicId: 'fiz-u1-k4',
      subtopicTag: 'Kinetik Sürtünme',
      difficulty: 'orta',
      question:
        'Kinetik sürtünme katsayısı $\\mu_k = 0{,}3$ olan yatay yolda $2\\text{ kg}$ kütleli cisim yatay $16\\text{ N}$ kuvvetle çekilirse ivmesi kaç $\\text{m/s}^2$ olur? ($g = 10\\text{ m/s}^2$)',
      options: ['$3$', '$4$', '$5$', '$6$', '$8$'],
      correctIndex: 2,
      solutionSteps: [
        '$f_k = 0{,}3 \\cdot 20 = 6\\text{ N}$.',
        '$a = \\frac{16 - 6}{2} = 5\\text{ m/s}^2$. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k4-q3',
      topicId: 'fiz-u1-k4',
      subtopicTag: 'Düşey Duvar Sürtünmesi',
      difficulty: 'ileri',
      question:
        '$2\\text{ kg}$ kütleli bir kitap, statik sürtünme katsayısı $\\mu_s = 0{,}4$ olan düşey duvara yatay $F$ kuvvetiyle bastırılarak düşmeden tutulmaktadır. $F$ kuvveti en az kaç Newton olmalıdır? ($g = 10\\text{ m/s}^2$)',
      options: ['$20$', '$30$', '$40$', '$50$', '$80$'],
      correctIndex: 3,
      solutionSteps: [
        'Düşey duvarda normal kuvvet $N = F$’dir. Kitabın kaymaması için $f_{s,\\max} = \\mu_s F \\ge mg$ olmalıdır.',
        '$0{,}4 F \\ge 20 \\implies F \\ge 50\\text{ N}$. Doğru cevap D şıkkıdır.',
      ],
    },
    ...FIZ_U1_K4_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U1_MATCHING_PAIRS,
  trueFalseCards: FIZ_U1_TRUE_FALSE_CARDS,
};

export const FIZ_U1_K5_CONTENT: TopicContentData = {
  id: 'fiz-u1-k5',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u1-k5-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Yağmur Damlaları Kilometrelerce Yüksekten Neden Mermi Gibi Çarpmaz?',
      content:
        'Hava direnci olmasaydı 2 km yükseklikten düşen bir yağmur damlası 200 m/s hızla yere çarpardı. Havanın oluşturduğu sürüklenme kuvveti damlanın hızını nasıl sabitler?',
    },
    {
      id: 'fiz-u1-k5-b2',
      type: 'text',
      title: '1. Akışkan Direnci ve Limit Hıza Ulaşma Süreci',
      paragraphs: [
        'Hava gibi bir akışkan içinde düşen cisme hareket yönüne ters yönde $F_d = k A v^2$ büyüklüğünde hava direnci etki eder. Cisim hızlandıkça $F_d$ büyür, net kuvvet ($mg - F_d$) ve dolayısıyla ivme giderek küçülür.',
        'Hava direnci cismin ağırlığına eşitlendiği anda ($F_d = mg$) net kuvvet sıfır, ivme sıfır olur ve cisim o andan itibaren yere kadar sabit limit hızla ($v_L$) düşmeye devam eder.',
      ],
    },
    {
      id: 'fiz-u1-k5-b3',
      type: 'formula',
      title: 'Hava Direnci ve Limit Hız Bağıntısı',
      latex: 'F_d = k \\cdot A \\cdot v^2, \\qquad F_d = m g \\implies v_L = \\sqrt{\\frac{m g}{k \\cdot A}}',
      displayMode: true,
      description:
        'Aynı maddeden yapılmış daha büyük kesit alanlı bir paraşüt açıldığında A artar, F_d aniden mg’den büyük olur, cisim yavaşlar ve daha küçük bir yeni limit hıza oturur.',
      variables: [
        { symbol: 'k', meaning: 'Cismin şekline ve ortam yoğunluğuna bağlı sürüklenme katsayısı' },
        { symbol: 'A', meaning: 'Cismin hareket doğrultusuna dik en büyük kesit alanı (m²)' },
        { symbol: 'v_L', meaning: 'Cismin ulaştığı sabit limit hız (m/s)' },
      ],
    },
    {
      id: 'fiz-u1-k5-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Paraşüt Açıldığında Paraşütçü Yukarı Çıkmaz!',
      content:
        'Paraşüt açıldığı anda yukarı yönlü hava direnci ağırlıktan büyük olur; ancak bu durum paraşütçüyü yukarı doğru hareket ettirmez, yalnızca aşağı yönlü hızını hızla azaltır (yavaşlatır) ve yeni, güvenli limit hızda dengeler.',
    },
    {
      id: 'fiz-u1-k5-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Kesit Alanı ve Kütlenin Limit Hıza Etkisi',
      paragraphs: [
        'Soru: Aynı şekil katsayısına ($k$) sahip X ve Y kürelerinden X’in kütlesi $m$, kesit alanı $A$; Y’nin kütlesi $4m$, kesit alanı $A$’dır. Limit hızları oranı $\\frac{v_X}{v_Y}$ kaçtır?',
        'Adım 1: $v_X = \\sqrt{\\frac{mg}{kA}}$ ve $v_Y = \\sqrt{\\frac{4mg}{kA}} = 2\\sqrt{\\frac{mg}{kA}}$.',
        'Adım 2: Oran $\\frac{v_X}{v_Y} = \\frac{1}{2}$ bulunur.',
      ],
    },
    {
      id: 'fiz-u1-k5-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-limit-hiz',
      title: 'Paraşütçü Limit Hız Simülatörü',
      intro: 'Paraşütü açıp kapatarak hız-zaman grafiğinin yataylaşmasını ve kuvvet dengesini inceleyin.',
    },
    ...FIZ_U1_K5_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u1-k5-q1',
      topicId: 'fiz-u1-k5',
      subtopicTag: 'Limit Hız Dengesi',
      difficulty: 'temel',
      question:
        'Hava ortamında serbest bırakılan bir cisim limit hıza ulaştığı andan itibaren cisme etki eden net kuvvet ve ivme için ne söylenebilir?',
      options: [
        'Net kuvvet $mg$, ivme $g$’dir.',
        'Net kuvvet sıfır, ivme sıfırdır.',
        'Net kuvvet yukarı yönlüdür, cisim yükselir.',
        'İvme sürekli artar, hız sabit kalır.',
        'Hava direnci sıfırlanır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Limit hızda $F_d = mg$ olduğundan net kuvvet sıfır ve ivme sıfırdır; cisim sabit hızla düşer.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k5-q2',
      topicId: 'fiz-u1-k5',
      subtopicTag: 'Limit Hız Değişkenleri',
      difficulty: 'orta',
      question:
        'Aynı ortamda bırakılan ve sürüklenme katsayısı eşit iki cisimden K’nin kütlesi $2m$, kesit alanı $A$; L’nin kütlesi $2m$, kesit alanı $4A$’dır. $\\frac{v_K}{v_L}$ oranı kaçtır?',
      options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$1$', '$2$', '$4$'],
      correctIndex: 3,
      solutionSteps: [
        'Kütleler eşit olduğundan $v_L \\propto \\frac{1}{\\sqrt{A}}$ olur.',
        '$\\frac{v_K}{v_L} = \\sqrt{\\frac{4A}{A}} = 2$. Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k5-q3',
      topicId: 'fiz-u1-k5',
      subtopicTag: 'Yüksek Hızla Atış',
      difficulty: 'ileri',
      question:
        'Limit hızı $v_L = 20\\text{ m/s}$ olan bir top, yüksek bir kuleden aşağı doğru $v_0 = 30\\text{ m/s}$ ilk hızla fırlatılıyor. Topun yere inene kadar hız-zaman davranışı nasıl olur?',
      options: [
        'Sürekli hızlanarak $50\\text{ m/s}$’ye ulaşır.',
        'Azalan ivmeyle yavaşlayarak $20\\text{ m/s}$ limit hızına yaklaşır.',
        'Anında durup $0\\text{ m/s}$ olur.',
        'Sabit $30\\text{ m/s}$ hızla düşer.',
        'Önce hızlanır, sonra sıfırlanır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        '$v_0 > v_L$ olduğundan başlangıçta hava direnci $F_d > mg$ olur; net kuvvet yukarı yönlüdür ve cisim yavaşlayarak $20\\text{ m/s}$’de dengelenir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    ...FIZ_U1_K5_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U1_MATCHING_PAIRS,
  trueFalseCards: FIZ_U1_TRUE_FALSE_CARDS,
};

export const FIZ_U1_K6_CONTENT: TopicContentData = {
  id: 'fiz-u1-k6',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u1-k6-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Sabit Süratle Virajı Dönen Arabanın İvmesi Sıfır mıdır?',
      content:
        'Hız göstergesi tam 60 km/h gösterirken çembersel bir kavşaktan dönen otomobilin sürati değişmese de hareket yönü sürekli değişir. Bu yön değişimini sağlayan merkezcil kuvvetin kaynağı nedir?',
    },
    {
      id: 'fiz-u1-k6-b2',
      type: 'text',
      title: '1. Düzgün Çembersel Hareket ve Temel Büyüklükler',
      paragraphs: [
        'Çembersel bir yörüngede eşit zaman aralıklarında eşit yaylar tarayan cisim düzgün çembersel hareket yapar. Bir tam tur süresine periyot ($T$), 1 saniyedeki tur sayısına frekans ($f = 1/T$) denir.',
        'Çizgisel hız vektörü $\\vec{v}$ daima yörüngeye teğettir; hızın büyüklüğü sabit kalsa da yönü sürekli değiştiği için daima merkeze yönelen bir merkezcil ivme ($\\vec{a}_m$) ve bunu oluşturan merkezcil net kuvvet ($\\vec{F}_m$) vardır.',
      ],
    },
    {
      id: 'fiz-u1-k6-b3',
      type: 'formula',
      title: 'Çembersel Hareket ve Güvenli Yatay Viraj Bağıntıları',
      latex: '\\omega = \\frac{2\\pi}{T} = 2\\pi f, \\quad v = \\omega r, \\quad a_m = \\frac{v^2}{r} = \\omega^2 r, \\quad F_m = \\frac{m v^2}{r}, \\quad v_{\\text{viraj}} \\le \\sqrt{\\mu g r}',
      displayMode: true,
      description:
        'Yatay virajda merkezcil kuvveti lastikler ile yol arasındaki statik sürtünme sağlar; güvenli dönüş için f_s ≥ mv²/r koşulu aranır.',
      variables: [
        { symbol: '\\omega, v', meaning: 'Açısal hız (rad/s) ve çizgisel hız (m/s)' },
        { symbol: 'a_m, F_m', meaning: 'Merkezcil ivme (m/s²) ve merkezcil net kuvvet (N)' },
      ],
    },
    {
      id: 'fiz-u1-k6-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Merkezcil Kuvvet Yeni Bir Temel Kuvvet Türü Değildir!',
      content:
        'Merkezcil kuvvet serbest cisim diyagramına fazladan çizilen ayrı bir kuvvet değildir; yörünge merkezine doğru yönelen mevcut gerçek kuvvetlerin (ip gerilmesi, sürtünme, kütle çekimi veya normal kuvvet) bileşkesinin adıdır!',
    },
    {
      id: 'fiz-u1-k6-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Yatay Virajda Güvenli Maksimum Sürat',
      paragraphs: [
        'Soru: Yarıçapı $r = 45\\text{ m}$ olan yatay virajda otomobil lastikleri ile asfalt arasındaki statik sürtünme katsayısı $\\mu_s = 0{,}8$’dir. Aracın kaymadan dönebileceği en büyük sürat kaç $\\text{m/s}$’dir? ($g = 10\\text{ m/s}^2$)',
        'Adım 1: Merkezcil kuvveti sürtünme sağlar: $\\mu_s m g = \\frac{m v^2}{r} \\implies v_{\\max} = \\sqrt{\\mu_s g r}$.',
        'Adım 2: $v_{\\max} = \\sqrt{0{,}8 \\cdot 10 \\cdot 45} = \\sqrt{360} = 6\\sqrt{10}\\text{ m/s}$ (yaklaşık $19\\text{ m/s}$) bulunur.',
      ],
    },
    {
      id: 'fiz-u1-k6-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-cembersel',
      title: 'Düzgün Çembersel Hareket ve Viraj Laboratuvarı',
      intro: 'Yarıçapı ve açısal hızı değiştirin, ipi keserek cismin teğet doğrultuda fırlayışını izleyin.',
    },
    ...FIZ_U1_K6_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u1-k6-q1',
      topicId: 'fiz-u1-k6',
      subtopicTag: 'Açısal ve Çizgisel Hız',
      difficulty: 'temel',
      question:
        'Yarıçapı $2\\text{ m}$ olan çembersel yörüngede periyodu $T = 3\\text{ s}$ olan düzgün çembersel hareket yapan cismin çizgisel sürati kaç $\\text{m/s}$’dir? ($\\pi = 3$)',
      options: ['$2$', '$3$', '$4$', '$6$', '$12$'],
      correctIndex: 2,
      solutionSteps: [
        '$v = \\frac{2\\pi r}{T} = \\frac{2 \\cdot 3 \\cdot 2}{3} = 4\\text{ m/s}$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k6-q2',
      topicId: 'fiz-u1-k6',
      subtopicTag: 'Merkezcil Kuvvet',
      difficulty: 'orta',
      question:
        'Sürtünmesiz yatay masa üzerinde $0{,}5\\text{ m}$ uzunluğundaki ipe bağlı $2\\text{ kg}$ kütleli cisim $4\\text{ rad/s}$ açısal hızla döndürülüyor. İpteki gerilme kuvveti kaç Newton’dur?',
      options: ['$8$', '$12$', '$16$', '$24$', '$32$'],
      correctIndex: 2,
      solutionSteps: [
        'İp gerilmesi merkezcil kuvvete eşittir: $T = m \\omega^2 r = 2 \\cdot 4^2 \\cdot 0{,}5 = 16\\text{ N}$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u1-k6-q3',
      topicId: 'fiz-u1-k6',
      subtopicTag: 'Yatay Viraj',
      difficulty: 'ileri',
      question:
        'Yarıçapı $50\\text{ m}$ olan yatay virajda sürtünme katsayısı $\\mu_s = 0{,}5$’tir. Bir otomobilin kaymadan dönebileceği en büyük hız kaç $\\text{m/s}$’dir? ($g = 10\\text{ m/s}^2$)',
      options: ['$10$', '$15$', '$15\\sqrt{2}$', '$5\\sqrt{10}$', '$25$'],
      correctIndex: 3,
      solutionSteps: [
        '$v_{\\max} = \\sqrt{\\mu_s g r} = \\sqrt{0{,}5 \\cdot 10 \\cdot 50} = \\sqrt{250} = 5\\sqrt{10}\\text{ m/s}$.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    ...FIZ_U1_K6_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U1_MATCHING_PAIRS,
  trueFalseCards: FIZ_U1_TRUE_FALSE_CARDS,
};

export const FIZ_U1_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'fiz-u1-exam-q1',
    topicId: 'fiz-u1-k1',
    subtopicTag: 'Serbest Düşme',
    difficulty: 'temel',
    question:
      'Hava direncinin ihmal edildiği ortamda serbest bırakılan bir cisim yere $60\\text{ m/s}$ hızla çarpıyor. Cisim kaç metre yükseklikten bırakılmıştır? ($g = 10\\text{ m/s}^2$)',
      options: ['$90$', '$120$', '$150$', '$180$', '$360$'],
    correctIndex: 3,
    solutionSteps: [
      '$v^2 = 2gh \\implies 3600 = 20h \\implies h = 180\\text{ m}$.',
      'Doğru cevap D şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u1-exam-q2',
    topicId: 'fiz-u1-k2',
    subtopicTag: 'İki Boyutta Hareket',
    difficulty: 'orta',
    question:
      'Yerden $80\\text{ m}$ yükseklikten $25\\text{ m/s}$ yatay hızla fırlatılan bir paketin yatayda aldığı yol kaç metredir? ($g = 10\\text{ m/s}^2$)',
    options: ['$50$', '$75$', '$100$', '$125$', '$200$'],
    correctIndex: 2,
    solutionSteps: [
      '$80 = 5t^2 \\implies t = 4\\text{ s}$ ve $x = 25 \\cdot 4 = 100\\text{ m}$.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u1-exam-q3',
    topicId: 'fiz-u1-k3',
    subtopicTag: 'Newton Yasaları',
    difficulty: 'orta',
    question:
      'Sürtünmesiz yatay düzlemde temas hâlindeki $m_1 = 4\\text{ kg}$ ve $m_2 = 6\\text{ kg}$ kütleli bloklar, $m_1$’den yatay $30\\text{ N}$ ile itiliyor. $m_1$’in $m_2$’ye uyguladığı etki kuvveti kaç Newton’dur?',
    options: ['$12$', '$15$', '$18$', '$20$', '$30$'],
    correctIndex: 2,
    solutionSteps: [
      '$a = \\frac{30}{4 + 6} = 3\\text{ m/s}^2$; $m_2$’yi yalnızca temas kuvveti iter: $F_{12} = 6 \\cdot 3 = 18\\text{ N}$.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u1-exam-q4',
    topicId: 'fiz-u1-k4',
    subtopicTag: 'Sürtünme Kuvveti',
    difficulty: 'orta',
    question:
      'Yatay yolda $v_0 = 20\\text{ m/s}$ hızla fırlatılan bir blok, kinetik sürtünme katsayısı $\\mu_k = 0{,}5$ olan zeminde kaç saniyede durur? ($g = 10\\text{ m/s}^2$)',
    options: ['$2$', '$3$', '$4$', '$5$', '$10$'],
    correctIndex: 2,
    solutionSteps: [
      'Yavaşlama ivmesi $a = \\mu_k g = 0{,}5 \\cdot 10 = 5\\text{ m/s}^2$.',
      'Durma süresi $t = \\frac{v_0}{a} = \\frac{20}{5} = 4\\text{ s}$. Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u1-exam-q5',
    topicId: 'fiz-u1-k5',
    subtopicTag: 'Limit Hız',
    difficulty: 'temel',
    question:
      'Hava ortamında serbest düşmeye bırakılan bir yağmur damlası limit hıza ulaşıncaya kadar geçen sürede aşağıdakilerden hangisi azalır?',
    options: [
      'Damlanın ağırlığı',
      'Damlaya etki eden hava direnci',
      'Damlanın anlık sürati',
      'Damlanın aşağı yönlü ivmesinin büyüklüğü',
      'Damlanın kesit alanı',
    ],
    correctIndex: 3,
    solutionSteps: [
      'Hız arttıkça hava direnci artar, net kuvvet $mg - F_d$ küçülür ve ivme azalarak sıfıra yaklaşır.',
      'Doğru cevap D şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u1-exam-q6',
    topicId: 'fiz-u1-k6',
    subtopicTag: 'Çembersel Hareket',
    difficulty: 'ileri',
    question:
      'Aynı eksen etrafında sabit açısal hızla dönen bir diskin merkezinden $r$ ve $3r$ uzaklıktaki X ve Y noktalarının merkezcil ivmeleri oranı $\\frac{a_X}{a_Y}$ kaçtır?',
    options: ['$\\frac{1}{9}$', '$\\frac{1}{3}$', '$1$', '$3$', '$9$'],
    correctIndex: 1,
    solutionSteps: [
      'Aynı disk üzerindeki tüm noktaların açısal hızı ($\\omega$) eşittir; $a_m = \\omega^2 r$.',
      '$\\frac{a_X}{a_Y} = \\frac{\\omega^2 r}{\\omega^2 (3r)} = \\frac{1}{3}$. Doğru cevap B şıkkıdır.',
    ],
  },
  ...FIZ_U1_EK_UNIT_EXAM_QUESTIONS,
];

export const FIZ_U1_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'fiz-u1-par-1',
    letter: 'A',
    prompt: 'Çembersel harekette yarıçap vektörünün birim zamanda taradığı açı (ω).',
    acceptedAnswers: ['açısal hız', 'acisal hiz'],
    explanation: 'Açısal hız ω = 2π/T = 2πf formülüyle rad/s cinsinden hesaplanır.',
  },
  {
    id: 'fiz-u1-par-2',
    letter: 'E',
    prompt: 'Cisimlerin mevcut durgunluk veya sabit hızlı hareket durumunu koruma eğilimi.',
    acceptedAnswers: ['eylemsizlik'],
    explanation: 'Newton’ın 1. hareket yasası eylemsizlik ilkesini tanımlar.',
  },
  {
    id: 'fiz-u1-par-3',
    letter: 'F',
    prompt: 'Düzgün çembersel harekette bir saniyedeki tur sayısı (birimi Hz).',
    acceptedAnswers: ['frekans'],
    explanation: 'Frekans ile periyodun çarpımı her zaman 1’dir (f·T = 1).',
  },
  {
    id: 'fiz-u1-par-4',
    letter: 'İ',
    prompt: 'Birim zamandaki hız değişimi (birimi m/s²).',
    acceptedAnswers: ['İvme', 'ivme'],
    explanation: 'Net kuvvet cisimde a = F_net / m büyüklüğünde ivme oluşturur.',
  },
  {
    id: 'fiz-u1-par-5',
    letter: 'K',
    prompt: 'Yüzey üzerinde kaymakta olan bir cisme etki eden sabit büyüklüklü sürtünme türü.',
    acceptedAnswers: ['kinetik sürtünme', 'kinetik surtunme', 'kinetik'],
    explanation: 'Kinetik sürtünme f_k = μ_k·N bağıntısıyla hesaplanır.',
  },
  {
    id: 'fiz-u1-par-6',
    letter: 'L',
    prompt: 'Hava direnci ağırlığa eşitlendiğinde düşen cismin ulaştığı sabit hız.',
    acceptedAnswers: ['limit hız', 'limit hiz'],
    explanation: 'Limit hızda net kuvvet ve ivme sıfırlanır.',
  },
  {
    id: 'fiz-u1-par-7',
    letter: 'M',
    prompt: 'İki boyutta atış hareketinde cismin yatay doğrultuda aldığı toplam uzaklık.',
    acceptedAnswers: ['menzil', 'yatay menzil'],
    explanation: 'Menzil sabit yatay hız ile uçuş süresinin çarpımına eşittir.',
  },
  {
    id: 'fiz-u1-par-8',
    letter: 'N',
    prompt: 'Bir yüzeyin kendisine temas eden cisme dik olarak uyguladığı tepki kuvveti.',
    acceptedAnswers: ['normal kuvvet', 'normal', 'tepki kuvveti'],
    explanation: 'Sürtünme kuvveti yüzeyin normal tepki kuvvetiyle doğru orantılıdır.',
  },
  {
    id: 'fiz-u1-par-9',
    letter: 'P',
    prompt: 'Çembersel hareket yapan bir cismin bir tam turu tamamlaması için geçen süre.',
    acceptedAnswers: ['periyot'],
    explanation: 'Periyot T sembolüyle gösterilir ve birimi saniyedir.',
  },
  {
    id: 'fiz-u1-par-10',
    letter: 'S',
    prompt: 'Hava direncinin ihmal edildiği ortamda ilk hızsız bırakılan cismin yalnızca yer çekimiyle yaptığı hareket.',
    acceptedAnswers: ['serbest düşme', 'serbest dusme'],
    explanation: 'Serbest düşmede cisim her saniye hızını g kadar artırır.',
  },
  ...FIZ_U1_EK_PAROLLA_ITEMS,
];
