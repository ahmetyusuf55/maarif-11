import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  FIZ_U3_EK_MATCHING_PAIRS,
  FIZ_U3_EK_PAROLLA_ITEMS,
  FIZ_U3_EK_UNIT_EXAM_QUESTIONS,
  FIZ_U3_K1_EK_BLOCKS,
  FIZ_U3_K1_EK_QUESTIONS,
  FIZ_U3_K2_EK_BLOCKS,
  FIZ_U3_K2_EK_QUESTIONS,
  FIZ_U3_K3_EK_BLOCKS,
  FIZ_U3_K3_EK_QUESTIONS,
  FIZ_U3_K4_EK_BLOCKS,
  FIZ_U3_K4_EK_QUESTIONS,
} from './unite-3-optik.ek.data';

export const FIZ_U3_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'fiz-u3-m1',
    concept: 'Işık Şiddeti (I)',
    definition: 'Bir ışık kaynağının birim zamanda belirli doğrultuda yaydığı ışık enerjisinin ölçüsü (birimi candela - cd).',
  },
  {
    id: 'fiz-u3-m2',
    concept: 'Aydınlanma Şiddeti (E)',
    definition: 'Birim yüzeye dik olarak düşen ışık akısı miktarı (birimi lüks - lx).',
  },
  {
    id: 'fiz-u3-m3',
    concept: 'Sanal (Zahiri) Görüntü',
    definition: 'Yansıyan veya kırılan ışınların kendilerinin değil, uzantılarının kesişmesiyle oluşan düz görüntü.',
  },
  {
    id: 'fiz-u3-m4',
    concept: 'Snell Kırılma Yasası',
    definition: 'Işığın ortam değiştirirken gelme ve kırılma açıları ile kırıcılık indisleri arasındaki n₁·sinθ₁ = n₂·sinθ₂ ilişkisi.',
  },
  {
    id: 'fiz-u3-m5',
    concept: 'Tam Yansıma',
    definition: 'Çok yoğun ortamdan az yoğun ortama sınır açısından büyük açıyla gelen ışının diğer ortama geçmeden geri yansıması.',
  },
  {
    id: 'fiz-u3-m6',
    concept: 'Yakınsak (İnce Kenarlı) Mercek',
    definition: 'Asal eksene paralel gelen ışık ışınlarını odak noktasında toplayan mercek türü.',
  },
  ...FIZ_U3_EK_MATCHING_PAIRS,
];

export const FIZ_U3_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'fiz-u3-tf1',
    statement: 'Noktasal ışık kaynağını merkeze alan kürenin yarıçapı artarsa kürenin iç yüzeyindeki toplam ışık akısı değişmez.',
    isTrue: true,
    correction: 'Toplam ışık akısı Φ = 4πI yalnızca kaynak şiddetine bağlıdır; yarıçap arttıkça aydınlanma azalır ama toplam akı sabit kalır.',
  },
  {
    id: 'fiz-u3-tf2',
    statement: 'Tümsek ayna, önündeki her cismin her zaman düz, sanal ve cisimden küçük görüntüsünü oluşturur.',
    isTrue: true,
    correction: 'Bu nedenle otomobil yan aynalarında geniş görüş alanı sağlamak için tümsek ayna kullanılır.',
  },
  {
    id: 'fiz-u3-tf3',
    statement: 'Işık az yoğun ortamdan çok yoğun ortama geçerken tam yansıma yapabilir.',
    isTrue: false,
    correction: 'Tam yansıma yalnızca çok yoğun ortamdan az yoğun ortama (n₁ > n₂) geçişte gerçekleşir.',
  },
  {
    id: 'fiz-u3-tf4',
    statement: 'Havadan suya bakan bir gözlemci suyun dibindeki balığı gerçek derinliğinden daha yakın (sığ) görür.',
    isTrue: true,
    correction: 'Az yoğundan çok yoğuna bakıldığında görünür derinlik h_g = h·(n_göz / n_cisim) < h olur.',
  },
  {
    id: 'fiz-u3-tf5',
    statement: 'Beyaz ışık cam prizmadan geçerken kırmızı ışık en çok, mor ışık en az kırılır.',
    isTrue: false,
    correction: 'Dalga boyu en büyük olan kırmızı ışık en az, dalga boyu en küçük olan mor ışık en çok kırılır.',
  },
  {
    id: 'fiz-u3-tf6',
    statement: 'Kalın kenarlı (ıraksak) mercek paralel gelen ışık ışınlarını odak noktasından geliyormuş gibi dağıtır.',
    isTrue: true,
    correction: 'Iraksak mercek daima düz, sanal ve cisimden küçük görüntü oluşturur.',
  },
];

export const FIZ_U3_K1_CONTENT: TopicContentData = {
  id: 'fiz-u3-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u3-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Çalışma Lambasını Yaklaştırınca veya Eğince Parlaklık Neden Değişir?',
      content:
        'Aynı ampul masaya yaklaştığında sayfa çok daha parlak görünürken, ışık eğik açıyla geldiğinde loşlaşır. Işık şiddeti, ışık akısı ve aydınlanma şiddeti birbirinden nasıl ayrılır?',
    },
    {
      id: 'fiz-u3-k1-b2',
      type: 'text',
      title: '1. Fotometri Büyüklükleri: Candela, Lümen ve Lüks',
      paragraphs: [
        'Işık şiddeti ($I$, birimi candela - $\\text{cd}$) kaynağın gücünü, ışık akısı ($\\Phi$, birimi lümen - $\\text{lm}$) bir yüzeye birim zamanda düşen toplam ışık miktarını, aydınlanma şiddeti ($E$, birimi lüks - $\\text{lx}$) ise birim yüzeye dik düşen ışık akısını ifade eder.',
        'Noktasal kaynağın çevresindeki kapalı küre yüzeyine düşen toplam akı $\\Phi = 4\\pi I$ olup küre yarıçapından bağımsızdır; buna karşılık yüzeydeki aydınlanma şiddeti uzaklığın karesiyle ters orantılıdır.',
      ],
    },
    {
      id: 'fiz-u3-k1-b3',
      type: 'formula',
      title: 'Işık Akısı ve Aydınlanma Şiddeti Bağıntıları',
      latex: '\\Phi = 4\\pi I, \\qquad E = \\frac{\\Phi}{A}, \\qquad E = \\frac{I \\cdot \\cos\\theta}{d^2}',
      displayMode: true,
      description:
        'θ, ışık ışınının yüzeyin normali ile yaptığı gelme açısıdır; ışın yüzeye dik geldiğinde cos0° = 1 ve aydınlanma maksimum olur.',
      variables: [
        { symbol: 'I', meaning: 'Işık şiddeti (cd)' },
        { symbol: '\\Phi', meaning: 'Işık akısı (lm)' },
        { symbol: 'E', meaning: 'Aydınlanma şiddeti (lx = lm/m²)' },
      ],
    },
    {
      id: 'fiz-u3-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Kaynağı Uzaklaştırmak Toplam Işık Akısını Azaltmaz!',
      content:
        'Bir lambayı daha büyük yarıçaplı bir kürenin merkezine koyduğunuzda aynı toplam ışık akısı daha geniş bir alana yayılır; bu yüzden aydınlanma şiddeti (E) azalır ama küre yüzeyindeki toplam akı (Φ = 4πI) değişmez.',
    },
    {
      id: 'fiz-u3-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Eğik Yüzeyde Aydınlanma Şiddeti',
      paragraphs: [
        'Soru: Işık şiddeti $I = 160\\text{ cd}$ olan noktasal kaynak, bir masa yüzeyinden $d = 2\\text{ m}$ uzakta olup ışınlar yüzey normaliyle $\\theta = 60^\\circ$ açı yapmaktadır. Aydınlanma şiddeti kaç lükstür? ($\\cos 60^\\circ = 0{,}5$)',
        'Adım 1: $E = \\frac{I \\cos\\theta}{d^2} = \\frac{160 \\cdot 0{,}5}{2^2}$.',
        'Adım 2: $E = \\frac{80}{4} = 20\\text{ lx}$ bulunur.',
      ],
    },
    {
      id: 'fiz-u3-k1-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-aydinlanma',
      title: 'Lüksmetre ve Aydınlanma Şiddeti Stüdyosu',
      intro: 'Işık şiddeti, mesafe ve yüzey açısını değiştirerek canlı lüksmetre okumasını inceleyin.',
    },
    ...FIZ_U3_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u3-k1-q1',
      topicId: 'fiz-u3-k1',
      subtopicTag: 'Aydınlanma Şiddeti',
      difficulty: 'temel',
      question:
        'Işık şiddeti $I = 90\\text{ cd}$ olan noktasal kaynaktan $3\\text{ m}$ uzakta, ışınlara dik duran bir yüzeydeki aydınlanma şiddeti kaç lükstür?',
      options: ['$5$', '$10$', '$15$', '$30$', '$45$'],
      correctIndex: 1,
      solutionSteps: [
        '$E = \\frac{I}{d^2} = \\frac{90}{3^2} = 10\\text{ lx}$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u3-k1-q2',
      topicId: 'fiz-u3-k1',
      subtopicTag: 'Işık Akısı',
      difficulty: 'orta',
      question:
        'Yarıçapları $r$ ve $2r$ olan içi boş iki kürenin merkezlerine özdeş $I$ şiddetli ışık kaynakları konuluyor. Küre yüzeylerindeki toplam ışık akıları oranı $\\frac{\\Phi_1}{\\Phi_2}$ ve aydınlanmaları oranı $\\frac{E_1}{E_2}$ sırasıyla nedir?',
      options: ['$1$ ve $4$', '$4$ ve $1$', '$1$ ve $2$', '$2$ ve $4$', '$1$ ve $\\frac{1}{4}$'],
      correctIndex: 0,
      solutionSteps: [
        'Toplam akı $\\Phi = 4\\pi I$ yarıçaptan bağımsızdır: $\\frac{\\Phi_1}{\\Phi_2} = 1$.',
        'Aydınlanma $E = \\frac{I}{r^2}$ olduğundan $\\frac{E_1}{E_2} = \\frac{(2r)^2}{r^2} = 4$. Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u3-k1-q3',
      topicId: 'fiz-u3-k1',
      subtopicTag: 'Eşit Aydınlanma',
      difficulty: 'ileri',
      question:
        'Bir perdenin iki yanına dik olarak konulan $I_1 = 25\\text{ cd}$ ve $I_2 = 100\\text{ cd}$ kaynaklar perdede eşit aydınlanma oluşturuyor. $I_1$’in perdeye uzaklığı $2\\text{ m}$ ise $I_2$’nin uzaklığı kaç metredir?',
      options: ['$2$', '$3$', '$4$', '$6$', '$8$'],
      correctIndex: 2,
      solutionSteps: [
        '$\\frac{25}{2^2} = \\frac{100}{d_2^2} \\implies d_2^2 = 16 \\implies d_2 = 4\\text{ m}$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...FIZ_U3_K1_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U3_MATCHING_PAIRS,
  trueFalseCards: FIZ_U3_TRUE_FALSE_CARDS,
};

export const FIZ_U3_K2_CONTENT: TopicContentData = {
  id: 'fiz-u3-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u3-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Otomobil Yan Aynalarında Neden Düzlem Değil Tümsek Ayna Kullanılır?',
      content:
        'Otopark çıkışlarında ve araçların yan aynalarında cisimleri olduğundan küçük gösteren tümsek aynalar tercih edilirken, makyaj ve dişçi aynalarında neden çukur ayna kullanılır?',
    },
    {
      id: 'fiz-u3-k2-b2',
      type: 'text',
      title: '1. Düzlem, Çukur ve Tümsek Aynalarda Görüntü Oluşumu',
      paragraphs: [
        'Yansıma yasalarına göre gelme açısı yansıma açısına eşittir ($i = r$). Düzlem aynada görüntü daima sanal, düz, cisimle eşit boyda ve aynaya göre simetriktir.',
        'Çukur ayna ışığı odakta ($F$) toplar; cisim $F$ dışında ise gerçek ve ters, $F$ ile tepe noktası ($T$) arasında ise sanal, düz ve büyük görüntü oluşturur. Tümsek ayna ise ışığı dağıtır ve önündeki tüm cisimlerin aynanın arkasında ($T$-$F$ arasında), düz, sanal ve küçük görüntüsünü vererek geniş görüş alanı sağlar.',
      ],
    },
    {
      id: 'fiz-u3-k2-b3',
      type: 'formula',
      title: 'Küresel Aynalarda Odak Uzaklığı ve Özel Konumlar',
      latex: 'f = \\frac{R}{2}, \\qquad \\text{Çukur: } (3f \\leftrightarrow 1{,}5f), \\quad (2f \\leftrightarrow 2f), \\quad (\\tfrac{f}{2} \\leftrightarrow -f)',
      displayMode: true,
      description:
        'Küresel aynanın odak uzaklığı f, yalnızca eğrilik yarıçapı R’ye bağlıdır; ışığın rengine veya ortamın kırıcılık indisine bağlı değildir.',
      variables: [
        { symbol: 'f, R', meaning: 'Odak uzaklığı ve eğrilik yarıçapı (M = 2f merkez)' },
      ],
    },
    {
      id: 'fiz-u3-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Küresel Aynanın Odak Uzaklığı Işığın Rengine Bağlı Değildir!',
      content:
        'Aynalarda kırılma değil yansıma gerçekleşir. Yansıma yasası ışığın renginden ve ortamdan bağımsız olduğundan, bir aynayı suya batırmak veya kırmızı yerine mor ışık kullanmak odak uzaklığını (f = R/2) değiştirmez.',
    },
    {
      id: 'fiz-u3-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Çukur Aynada Görüntü Özellikleri',
      paragraphs: [
        'Soru: Odak uzaklığı $f = 12\\text{ cm}$ olan çukur aynanın önüne, aynadan $24\\text{ cm}$ uzakta $6\\text{ cm}$ boyunda bir cisim konuluyor. Görüntünün yerini, boyunu ve türünü belirleyiniz.',
        'Adım 1: $d_c = 24\\text{ cm} = 2f = M$ (merkez noktası).',
        'Adım 2: Merkezdeki cismin görüntüsü yine merkezde ($24\\text{ cm}$ önde), gerçek, ters ve cisimle aynı boyda ($6\\text{ cm}$) oluşur.',
      ],
    },
    {
      id: 'fiz-u3-k2-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-aynalar',
      title: 'Düzlem ve Küresel Ayna Işın İzleme Masası',
      intro: 'Cismi çukur ve tümsek ayna önünde sürükleyerek gerçek ve sanal görüntü geçişlerini gözlemleyin.',
    },
    ...FIZ_U3_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u3-k2-q1',
      topicId: 'fiz-u3-k2',
      subtopicTag: 'Tümsek Ayna',
      difficulty: 'temel',
      question:
        'Tümsek aynanın önüne konulan bir cismin görüntüsü ile ilgili aşağıdakilerden hangisi HER ZAMAN doğrudur?',
      options: [
        'Gerçek ve terstir.',
        'Sanal, düz ve cisimden küçüktür.',
        'Sanal, düz ve cisimden büyüktür.',
        'Aynanın merkez noktasında oluşur.',
        'Cisim yaklaştıkça görüntü küçülür.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Tümsek aynada görüntü daima odak ile ayna arasında, sanal, düz ve cisimden küçüktür.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u3-k2-q2',
      topicId: 'fiz-u3-k2',
      subtopicTag: 'Çukur Ayna Özel Konum',
      difficulty: 'orta',
      question:
        'Odak uzaklığı $f = 10\\text{ cm}$ olan çukur aynanın önüne, aynadan $5\\text{ cm}$ uzakta konulan cismin görüntüsünün özellikleri nedir?',
      options: [
        'Aynanın önünde $10\\text{ cm}$’de, gerçek ve ters',
        'Aynanın arkasında $10\\text{ cm}$’de, sanal, düz ve $2$ kat büyük',
        'Sonsuzda oluşur',
        'Aynanın arkasında $5\\text{ cm}$’de, eşit boyda',
        'Aynanın önünde $20\\text{ cm}$’de, küçük ve ters',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Cisim $f/2 = 5\\text{ cm}$ konumunda olduğundan görüntüsü aynanın arkasında $f = 10\\text{ cm}$’de, sanal, düz ve cismin $2$ katı boyda olur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u3-k2-q3',
      topicId: 'fiz-u3-k2',
      subtopicTag: 'Düzlem Ayna',
      difficulty: 'ileri',
      question:
        'Boyu $180\\text{ cm}$ olan bir kişinin düzlem aynada tepeden tırnağa tüm vücudunu görebilmesi için düşey düzlem aynanın boyu en az kaç $\\text{cm}$ olmalıdır?',
      options: ['$45$', '$60$', '$90$', '$120$', '$180$'],
      correctIndex: 2,
      solutionSteps: [
        'Benzer üçgenler kuralından tam boy görünüm için gereken minimum ayna boyu kişi boyunun yarısıdır: $180 / 2 = 90\\text{ cm}$ (kişinin aynaya uzaklığından bağımsızdır).',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...FIZ_U3_K2_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U3_MATCHING_PAIRS,
  trueFalseCards: FIZ_U3_TRUE_FALSE_CARDS,
};

export const FIZ_U3_K3_CONTENT: TopicContentData = {
  id: 'fiz-u3-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u3-k3-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: İnternet Verileri Saç Teli İnceliğindeki Cam Kablolarda Nasıl Kaçmadan İlerler?',
      content:
        'Okyanus altından geçen fiber optik kablolar büküldüğü hâlde içindeki lazer ışığı dışarı sızmadan binlerce kilometre ilerler. Kırılma ve tam yansıma ilkeleri bunu nasıl mümkün kılar?',
    },
    {
      id: 'fiz-u3-k3-b2',
      type: 'text',
      title: '1. Snell Yasası, Görünür Derinlik ve Fiber Optik',
      paragraphs: [
        'Işık kırıcılık indisi farklı saydam bir ortama geçtiğinde ortalama hızı değişir ve doğrultu değiştirir (kırılma). Az yoğun ortamdan çok yoğun ortama ($n_1 < n_2$) giren ışın normale yaklaşır, çok yoğundan az yoğuna ($n_1 > n_2$) geçerken normalden uzaklaşır.',
        'Çok yoğun ortamdan az yoğun ortama gönderilen ışının kırılma açısı $90^\\circ$ olduğunda gelme açısına sınır açısı ($\\theta_s$) denir. Gelme açısı $\\theta_s$’den büyükse ışın diğer ortama geçemez ve tam yansıma yapar. Fiber optik kablolar, yüksek indisli cam çekirdek içinde ardışık tam yansımalarla ışık sinyallerini kayıpsız taşır.',
      ],
    },
    {
      id: 'fiz-u3-k3-b3',
      type: 'formula',
      title: 'Snell Yasası, Sınır Açısı ve Görünür Derinlik',
      latex: 'n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2, \\qquad \\sin\\theta_s = \\frac{n_{\\text{az}}}{n_{\\text{çok}}}, \\qquad h_{\\text{görünür}} = h \\cdot \\frac{n_{\\text{gözlemci}}}{n_{\\text{cisim}}}',
      displayMode: true,
      description:
        'Işığın bir ortamdaki hızı v = c / n ile ters orantılıdır; kırıcılık indisi büyüdükçe ışık yavaşlar ancak frekansı değişmez.',
      variables: [
        { symbol: 'n_1, n_2', meaning: 'Saydam ortamların kırıcılık indisleri' },
        { symbol: '\\theta_s', meaning: 'Tam yansımanın başladığı sınır açısı' },
      ],
    },
    {
      id: 'fiz-u3-k3-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Kırılma Sırasında Işığın Frekansı (Rengi) Değişmez!',
      content:
        'Işık havadan suya veya cama geçtiğinde hızı ve dalga boyu azalır; ancak ışığın frekansı yalnızca kaynağa bağlı olduğu için ortam değiştirirken kesinlikle sabit kalır.',
    },
    {
      id: 'fiz-u3-k3-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Havuzda Görünür Derinlik Hesabı',
      paragraphs: [
        'Soru: Kırıcılık indisi $n_{\\text{su}} = \\frac{4}{3}$ olan $2\\text{ m}$ derinliğindeki havuzun dibine havadan ($n_{\\text{hava}} = 1$) normale yakın bakan bir kişi tabanı kaç metre derinde görür?',
        'Adım 1: $h_{\\text{görünür}} = h \\cdot \\frac{n_{\\text{hava}}}{n_{\\text{su}}} = 2 \\cdot \\frac{1}{4/3}$.',
        'Adım 2: $h_{\\text{görünür}} = \\frac{6}{4} = 1{,}5\\text{ m}$ (gerçekten daha sığ) görülür.',
      ],
    },
    {
      id: 'fiz-u3-k3-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-kirilma-fiber',
      title: 'Snell Kırılma ve Fiber Optik Tam Yansıma Labı',
      intro: 'Ortam indislerini ve gelme açısını değiştirerek sınır açısını ve fiber kablo iletimini test edin.',
    },
    ...FIZ_U3_K3_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u3-k3-q1',
      topicId: 'fiz-u3-k3',
      subtopicTag: 'Tam Yansıma Şartı',
      difficulty: 'temel',
      question:
        'Işığın iki saydam ortam arasındaki ara yüzeyde tam yansıma yapabilmesi için hangi iki koşul birlikte sağlanmalıdır?',
      options: [
        'Az yoğundan çok yoğuna geçmeli ve gelme açısı sınır açısından küçük olmalıdır.',
        'Çok yoğundan az yoğuna geçmeli ve gelme açısı sınır açısından büyük olmalıdır.',
        'İki ortamın kırıcılık indisleri eşit olmalıdır.',
        'Işın yüzeye dik ($0^\\circ$) gelmelidir.',
        'Işın mutlaka tek renkli kırmızı ışık olmalıdır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Tam yansıma için $n_1 > n_2$ ve gelme açısı $\\theta_1 > \\theta_s$ şartı gereklidir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u3-k3-q2',
      topicId: 'fiz-u3-k3',
      subtopicTag: 'Sınır Açısı',
      difficulty: 'orta',
      question:
        'Kırıcılık indisi $n_1 = 2$ olan saydam ortamdan $n_2 = 1$ (hava) ortamına geçişte sınır açısı kaç derecedir?',
      options: ['$15^\\circ$', '$30^\\circ$', '$45^\\circ$', '$53^\\circ$', '$60^\\circ$'],
      correctIndex: 1,
      solutionSteps: [
        '$\\sin\\theta_s = \\frac{n_2}{n_1} = \\frac{1}{2} \\implies \\theta_s = 30^\\circ$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u3-k3-q3',
      topicId: 'fiz-u3-k3',
      subtopicTag: 'Snell Yasası',
      difficulty: 'ileri',
      question:
        'Havadan ($n_1 = 1$) kırıcılık indisi $n_2 = \\sqrt{2}$ olan cama $45^\\circ$ gelme açısıyla giren ışının kırılma açısı kaç derecedir?',
      options: ['$15^\\circ$', '$30^\\circ$', '$37^\\circ$', '$45^\\circ$', '$60^\\circ$'],
      correctIndex: 1,
      solutionSteps: [
        '$1 \\cdot \\sin 45^\\circ = \\sqrt{2} \\cdot \\sin\\theta_2 \\implies \\frac{\\sqrt{2}}{2} = \\sqrt{2} \\sin\\theta_2 \\implies \\sin\\theta_2 = \\frac{1}{2} \\implies \\theta_2 = 30^\\circ$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    ...FIZ_U3_K3_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U3_MATCHING_PAIRS,
  trueFalseCards: FIZ_U3_TRUE_FALSE_CARDS,
};

export const FIZ_U3_K4_CONTENT: TopicContentData = {
  id: 'fiz-u3-k4',
  isContentReady: true,
  blocks: [
    {
      id: 'fiz-u3-k4-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Prizma Beyaz Işığı Nasıl Renklere Ayırır, Büyüteç Işığı Nasıl Toplar?',
      content:
        'Beyaz güneş ışığı üçgen bir cam prizmadan geçince gökkuşağı tayfına ayrılırken, büyüteç güneş ışığını tek bir noktada toplayarak kağıdı yakabilir. Prizma ve merceklerde kırılma nasıl yönlendirilir?',
    },
    {
      id: 'fiz-u3-k4-b2',
      type: 'text',
      title: '1. Işık Prizmaları ve İnce/Kalın Kenarlı Mercekler',
      paragraphs: [
        'Camın kırıcılık indisi ışığın dalga boyuna göre küçük farklılıklar gösterir; bu nedenle beyaz ışık prizmadan geçerken kırmızı en az, mor en çok saparak Kırmızı-Turuncu-Sarı-Yeşil-Mavi-Mor tayfına ayrılır. $45^\\circ$-$45^\\circ$-$90^\\circ$ tam yansımalı prizmalar ise dürbün ve periskoplarda ışığı kayıpsız $90^\\circ$ veya $180^\\circ$ döndürür.',
        'İnce kenarlı (yakınsak) mercek asal eksene paralel ışınları karşı odakta toplar (büyüteç, hipermetrop gözlüğü); kalın kenarlı (ıraksak) mercek ise ışınları odak noktasından çıkıyormuş gibi dağıtır (miyop gözlüğü) ve daima düz, sanal, küçük görüntü oluşturur.',
      ],
    },
    {
      id: 'fiz-u3-k4-b3',
      type: 'formula',
      title: 'İnce Mercek ve Yakınsama Gücü Bağıntısı',
      latex: '\\frac{1}{f} = \\frac{1}{d_c} + \\frac{1}{d_g}, \\qquad P = \\frac{1}{f\\;(\\text{metre})} \\;(\\text{diyoptri})',
      displayMode: true,
      description:
        'Aynalardan farklı olarak merceğin odak uzaklığı hem merceğin eğrilik yarıçapına, hem mercek ve ortam indislerine hem de ışığın rengine bağlıdır (f_kırmızı > f_mor).',
      variables: [
        { symbol: 'f', meaning: 'Merceğin odak uzaklığı (yakınsakta +, ıraksakta -)' },
        { symbol: 'P', meaning: 'Merceğin kırıcılık gücü (diyoptri - dpt)' },
      ],
    },
    {
      id: 'fiz-u3-k4-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Mercek Ortam İndisi Mercekten Büyükse Karakter Değiştirir!',
      content:
        'İnce kenarlı bir cam mercek (n = 1,5), kendisinden daha yoğun saydam bir sıvıya (ör. n = 1,7) batırılırsa ışığı toplamak yerine dağıtmaya başlar; yani yakınsak mercek ıraksak gibi davranır!',
    },
    {
      id: 'fiz-u3-k4-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: İnce Kenarlı Mercekte Görüntü Konumu',
      paragraphs: [
        'Soru: Odak uzaklığı $f = 15\\text{ cm}$ olan ince kenarlı merceğin önüne $d_c = 30\\text{ cm}$ uzağa bir cisim konuluyor. Görüntünün yerini ve özelliklerini bulunuz.',
        'Adım 1: $d_c = 30\\text{ cm} = 2f$ konumundadır. $\\frac{1}{15} = \\frac{1}{30} + \\frac{1}{d_g} \\implies d_g = 30\\text{ cm}$.',
        'Adım 2: Görüntü merceğin diğer tarafında $2f$ ($30\\text{ cm}$) uzaklıkta, gerçek, ters ve cisimle aynı boyda oluşur.',
      ],
    },
    {
      id: 'fiz-u3-k4-b6',
      type: 'simulation',
      simulationId: 'sim-fiz-prizma-mercek',
      title: 'Prizma Spektrumu ve Mercek Optik Tezgahı',
      intro: 'Prizma, yakınsak ve ıraksak mercek modlarını seçerek ışın kırılmasını gözlemleyin.',
    },
    ...FIZ_U3_K4_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'fiz-u3-k4-q1',
      topicId: 'fiz-u3-k4',
      subtopicTag: 'Prizmada Renk Ayrımı',
      difficulty: 'temel',
      question:
        'Beyaz ışık cam prizmadan geçirildiğinde oluşan renk tayfında en az ve en çok kırılan renkler sırasıyla hangileridir?',
      options: [
        'Mor ve Kırmızı',
        'Kırmızı ve Mor',
        'Sarı ve Yeşil',
        'Mavi ve Turuncu',
        'Tüm renkler aynı açıyla kırılır',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Dalga boyu en büyük olan kırmızı ışık en az, dalga boyu en küçük olan mor ışık en çok kırılır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u3-k4-q2',
      topicId: 'fiz-u3-k4',
      subtopicTag: 'Göz Kusurları ve Mercekler',
      difficulty: 'orta',
      question:
        'Uzağı net göremeyen miyop ve yakını net göremeyen hipermetrop göz kusurlarının düzeltilmesinde kullanılan mercek türleri sırasıyla hangisidir?',
      options: [
        'Miyop: İnce kenarlı | Hipermetrop: Kalın kenarlı',
        'Miyop: Kalın kenarlı | Hipermetrop: İnce kenarlı',
        'Her ikisi de düzlem cam',
        'Her ikisi de kalın kenarlı',
        'Miyop: Tümsek ayna | Hipermetrop: Çukur ayna',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Miyopta görüntü retinanın önüne düştüğünden ışığı dağıtan kalın kenarlı (ıraksak), hipermetropta arkaya düştüğünden ince kenarlı (yakınsak) mercek kullanılır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'fiz-u3-k4-q3',
      topicId: 'fiz-u3-k4',
      subtopicTag: 'Mercek Odak Uzaklığı',
      difficulty: 'ileri',
      question:
        'Aynı ince kenarlı cam merceğe sırasıyla kırmızı, yeşil ve mor paralel ışık demetleri gönderildiğinde odak uzaklıkları $f_K, f_Y, f_M$ arasındaki sıralama nasıl olur?',
      options: [
        '$f_K = f_Y = f_M$',
        '$f_K > f_Y > f_M$',
        '$f_M > f_Y > f_K$',
        '$f_Y > f_K > f_M$',
        '$f_K > f_M > f_Y$',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Mor ışık en çok kırıldığı için merceğe en yakın noktada odaklanır ($f_M$ en küçük), kırmızı en az kırıldığı için en uzağa odaklanır ($f_K$ en büyük).',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    ...FIZ_U3_K4_EK_QUESTIONS,
  ],
  matchingPairs: FIZ_U3_MATCHING_PAIRS,
  trueFalseCards: FIZ_U3_TRUE_FALSE_CARDS,
};

export const FIZ_U3_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'fiz-u3-exam-q1',
    topicId: 'fiz-u3-k1',
    subtopicTag: 'Fotometri Birimleri',
    difficulty: 'temel',
    question:
      'Işık şiddeti, ışık akısı ve aydınlanma şiddetinin SI birimleri sırasıyla aşağıdakilerden hangisidir?',
    options: [
      'Lümen, Lüks, Candela',
      'Candela, Lümen, Lüks',
      'Lüks, Candela, Lümen',
      'Candela, Watt, Lüks',
      'Lümen, Candela, Lüks',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Işık şiddeti candela (cd), ışık akısı lümen (lm), aydınlanma şiddeti lüks (lx) ile ölçülür.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u3-exam-q2',
    topicId: 'fiz-u3-k2',
    subtopicTag: 'Yansıma',
    difficulty: 'temel',
    question:
      'Bir düzlem ayna yüzeyi ile $35^\\circ$ açı yaparak gelen ışık ışınının, yansıyan ışın ile arasında oluşan açı kaç derecedir?',
    options: ['$35^\\circ$', '$55^\\circ$', '$70^\\circ$', '$110^\\circ$', '$145^\\circ$'],
    correctIndex: 3,
    solutionSteps: [
      'Yüzeyle açı $35^\\circ$ ise normalle yapılan gelme açısı $i = 90^\\circ - 35^\\circ = 55^\\circ$’dir.',
      'Gelen ve yansıyan ışın arası $i + r = 55^\\circ + 55^\\circ = 110^\\circ$ olur. Doğru cevap D şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u3-exam-q3',
    topicId: 'fiz-u3-k2',
    subtopicTag: 'Küresel Aynalar',
    difficulty: 'orta',
    question:
      'Diş hekimlerinin diş yüzeyini düz ve büyütülmüş görmek için kullandıkları ayna türü ve dişin aynaya göre konumu hangisidir?',
    options: [
      'Tümsek ayna, merkez dışında',
      'Çukur ayna, odak ile ayna (T-F) arasında',
      'Çukur ayna, merkez ile odak arasında',
      'Düzlem ayna, odak noktasında',
      'Tümsek ayna, odak noktasında',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Çukur aynada cisim T-F arasındayken görüntü düz, sanal ve cisimden büyük oluşur.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u3-exam-q4',
    topicId: 'fiz-u3-k3',
    subtopicTag: 'Kırılma ve Hız',
    difficulty: 'orta',
    question:
      'X, Y ve Z saydam ortamlarının kırıcılık indisleri $n_X < n_Y < n_Z$ biçimindedir. Işığın bu ortamlardaki ortalama hızları $v_X, v_Y, v_Z$ arasındaki ilişki nasıldır?',
    options: [
      '$v_X < v_Y < v_Z$',
      '$v_X > v_Y > v_Z$',
      '$v_X = v_Y = v_Z$',
      '$v_Y > v_X > v_Z$',
      '$v_Z > v_X > v_Y$',
    ],
    correctIndex: 1,
    solutionSteps: [
      '$v = c / n$ olduğundan kırıcılık indisi küçük olan ortamda ışık daha hızlı ilerler: $v_X > v_Y > v_Z$.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u3-exam-q5',
    topicId: 'fiz-u3-k3',
    subtopicTag: 'Fiber Optik',
    difficulty: 'orta',
    question:
      'Fiber optik kablolarda çekirdek camının kırıcılık indisi $n_{\\text{çekirdek}}$ ve dış kılıfın indisi $n_{\\text{kılıf}}$ arasında nasıl bir ilişki olmalıdır?',
    options: [
      '$n_{\\text{çekirdek}} > n_{\\text{kılıf}}$',
      '$n_{\\text{çekirdek}} < n_{\\text{kılıf}}$',
      '$n_{\\text{çekirdek}} = n_{\\text{kılıf}}$',
      'Kılıf mutlaka opak demirden yapılmalıdır.',
      'İndislerin oranı ışık sinyali hızını etkilemez.',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Işığın çekirdek içinde tam yansıma yapabilmesi için çekirdeğin kılıftan daha yoğun ($n_{\\text{çekirdek}} > n_{\\text{kılıf}}$) olması şarttır.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'fiz-u3-exam-q6',
    topicId: 'fiz-u3-k4',
    subtopicTag: 'Mercekler',
    difficulty: 'ileri',
    question:
      'Odak uzaklığı $f = 20\\text{ cm}$ olan ince kenarlı bir merceğin önüne $d_c = 60\\text{ cm}$ uzakta yerleştirilen cismin görüntüsü mercekten kaç $\\text{cm}$ uzakta oluşur?',
    options: ['$15$', '$20$', '$30$', '$40$', '$60$'],
    correctIndex: 2,
    solutionSteps: [
      '$\\frac{1}{20} = \\frac{1}{60} + \\frac{1}{d_g} \\implies \\frac{1}{d_g} = \\frac{2}{60} = \\frac{1}{30} \\implies d_g = 30\\text{ cm}$ ($3f \\leftrightarrow 1{,}5f$).',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  ...FIZ_U3_EK_UNIT_EXAM_QUESTIONS,
];

export const FIZ_U3_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'fiz-u3-par-1',
    letter: 'A',
    prompt: 'Birim yüzeye dik olarak düşen ışık akısı miktarı (birimi lüks).',
    acceptedAnswers: ['aydınlanma', 'aydinlanma', 'aydınlanma şiddeti'],
    explanation: 'E = I·cosθ / d² formülüyle hesaplanır.',
  },
  {
    id: 'fiz-u3-par-2',
    letter: 'C',
    prompt: 'SI birim sisteminde temel büyüklük olan ışık şiddetinin birimi.',
    acceptedAnswers: ['candela', 'kandela', 'cd'],
    explanation: 'Işık şiddeti I sembolü ve cd birimiyle gösterilir.',
  },
  {
    id: 'fiz-u3-par-3',
    letter: 'F',
    prompt: 'Cam çekirdek içinde tam yansıma ilkesiyle veriyi ışık hızına yakın taşıyan iletişim kablosu.',
    acceptedAnswers: ['fiber optik', 'fiber'],
    explanation: 'Yüksek hızda ve düşük kayıpla uzun mesafe veri iletir.',
  },
  {
    id: 'fiz-u3-par-4',
    letter: 'I',
    prompt: 'Asal eksene paralel ışınları dağıtan kalın kenarlı merceğin diğer adı.',
    acceptedAnswers: ['ıraksak mercek', 'iraksak mercek', 'ıraksak'],
    explanation: 'Miyop göz kusurunun düzeltilmesinde kullanılır.',
  },
  {
    id: 'fiz-u3-par-5',
    letter: 'K',
    prompt: 'Işığın boşluktaki hızının bir ortamdaki hızına oranı (n = c/v).',
    acceptedAnswers: ['Kırıcılık İndisi', 'kırıcılık indisi', 'kiricilik indisi'],
    explanation: 'Kırıcılık indisi arttıkça ışığın ortamdaki hızı azalır.',
  },
  {
    id: 'fiz-u3-par-6',
    letter: 'L',
    prompt: 'Işık akısının SI birimi.',
    acceptedAnswers: ['lümen', 'lumen', 'lm'],
    explanation: 'Kapalı küredeki toplam ışık akısı Φ = 4πI lümen olur.',
  },
  {
    id: 'fiz-u3-par-7',
    letter: 'O',
    prompt: 'Asal eksene paralel gelen ışınların ayna veya mercekten sonra toplandığı ya da uzantılarının kesiştiği nokta.',
    acceptedAnswers: ['odak', 'odak noktası', 'odak noktasi'],
    explanation: 'Küresel aynalarda odak uzaklığı f = R/2’dir.',
  },
  {
    id: 'fiz-u3-par-8',
    letter: 'P',
    prompt: 'Beyaz ışığı kırıcılık farkıyla gökkuşağı renklerine ayıran üçgen kesitli saydam cisim.',
    acceptedAnswers: ['prizma', 'ışık prizması'],
    explanation: 'Kırmızı ışık en az, mor ışık en çok kırılır.',
  },
  {
    id: 'fiz-u3-par-9',
    letter: 'S',
    prompt: 'Çok yoğun ortamdan az yoğun ortama geçerken kırılma açısını 90° yapan gelme açısı.',
    acceptedAnswers: ['sınır açısı', 'sinir acisi'],
    explanation: 'Sınır açısından büyük açıyla gelen ışın tam yansıma yapar.',
  },
  {
    id: 'fiz-u3-par-10',
    letter: 'T',
    prompt: 'Önündeki her cismin düz, sanal ve küçük görüntüsünü vererek geniş görüş alanı sağlayan küresel ayna.',
    acceptedAnswers: ['tümsek ayna', 'tumsek ayna'],
    explanation: 'Araç yan aynalarında ve kavşak güvenlik aynalarında kullanılır.',
  },
  ...FIZ_U3_EK_PAROLLA_ITEMS,
];
