import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  KIM_T3_EK_MATCHING_PAIRS,
  KIM_T3_EK_PAROLLA_ITEMS,
  KIM_T3_EK_UNIT_EXAM_QUESTIONS,
  KIM_T3_K1_EK_BLOCKS,
  KIM_T3_K1_EK_QUESTIONS,
  KIM_T3_K2_EK_BLOCKS,
  KIM_T3_K2_EK_QUESTIONS,
  KIM_T3_K3_EK_BLOCKS,
  KIM_T3_K3_EK_QUESTIONS,
} from './tema-3-surdurulebilirlik.ek.data';

export const KIM_T3_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'kim-t3-m1',
    concept: 'Yeşil Hidrojen',
    definition: 'Yenilenebilir enerji veya organik atıkların biyolojik fermantasyonuyla karbon salımı yapmadan üretilen H₂ yakıtı.',
  },
  {
    id: 'kim-t3-m2',
    concept: 'Karanlık Fermantasyon',
    definition: 'Oksijensiz ortamda mikroorganizmaların evsel organik atıkları parçalayarak H₂ gazı üretmesi süreci.',
  },
  {
    id: 'kim-t3-m3',
    concept: 'Nanometre (nm)',
    definition: 'Metrenin milyarda biri (10⁻⁹ m) olan, nanoteknolojide temel alınan uzunluk ölçüsü.',
  },
  {
    id: 'kim-t3-m4',
    concept: 'Nanotoksisite',
    definition: 'Nano boyuttaki parçacıkların hücre zarlarından geçerek canlı dokularda oluşturabileceği toksik risk.',
  },
  {
    id: 'kim-t3-m5',
    concept: 'Birincil Mikroplastik',
    definition: 'Kozmetik, temizlik veya sanayi için doğrudan 5 mm’den küçük boyutta üretilen plastik tanecikler.',
  },
  {
    id: 'kim-t3-m6',
    concept: 'Biyobirikim',
    definition: 'Mikroplastik ve toksik maddelerin besin zincirinin üst basamaklarındaki canlılarda giderek yoğunlaşması.',
  },
  ...KIM_T3_EK_MATCHING_PAIRS,
];

export const KIM_T3_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'kim-t3-tf1',
    statement: 'Hidrojen gazı yakıt hücresinde kullanıldığında atmosfere yalnızca su buharı salınır.',
    isTrue: true,
    correction: 'H₂’nin oksijenle tepkimesinden CO₂ değil yalnızca H₂O oluşur.',
  },
  {
    id: 'kim-t3-tf2',
    statement: 'Bir madde nano boyuta bölündüğünde toplam hacmi değişmez ancak yüzey alanı/hacim oranı çok büyük oranda artar.',
    isTrue: true,
    correction: 'Yüzey alanı/hacim oranındaki dramatik artış nanomateryallerin kimyasal etkinliğini değiştirir.',
  },
  {
    id: 'kim-t3-tf3',
    statement: 'Mikroplastikler yalnızca okyanuslarda bulunur; kara ekosistemlerinde ve içme suyunda rastlanmaz.',
    isTrue: false,
    correction: 'Mikroplastikler toprak, hava, tatlı su, sofra tuzu ve deniz ürünlerinde tespit edilmiştir.',
  },
  {
    id: 'kim-t3-tf4',
    statement: 'Doğalgazdan buhar reformasyonu ile karbon yakalama olmadan üretilen hidrojen "yeşil hidrojen" olarak adlandırılır.',
    isTrue: false,
    correction: 'Fosil yakıttan karbon salımıyla üretilen hidrojen gri hidrojendir; yeşil hidrojen yenilenebilir kaynaklardan üretilir.',
  },
  {
    id: 'kim-t3-tf5',
    statement: 'İkincil mikroplastikler, büyük plastik atıkların güneşin UV ışığı ve mekanik aşınmayla parçalanması sonucu oluşur.',
    isTrue: true,
    correction: 'Pet şişeler, poşetler ve sentetik tekstil lifleri zamanla ikincil mikroplastiklere dönüşür.',
  },
  {
    id: 'kim-t3-tf6',
    statement: 'Nanoteknolojik ürünlerin tamamı insan sağlığı ve çevre açısından tamamen risksizdir.',
    isTrue: false,
    correction: 'Nanopartiküller küçük boyutları nedeniyle akciğer ve hücre zarlarını aşabileceğinden nanotoksisite açısından dikkatle denetlenmelidir.',
  },
];

export const KIM_T3_K1_CONTENT: TopicContentData = {
  id: 'kim-t3-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t3-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Mutfak Atıkları Sıfır Emisyonlu Yakıta Nasıl Dönüşür?',
      content:
        'Evlerden her gün tonlarca meyve-sebze kabuğu ve yemek artığı çıkıyor. Bu organik biyokütleyi çöplükte çürütmek yerine oksijensiz bir biyoreaktörde yeşil hidrojen yakıtına dönüştürmek nasıl mümkün olur?',
    },
    {
      id: 'kim-t3-k1-b2',
      type: 'text',
      title: '1. Biyokütle ve Fermantasyonla Yeşil Hidrojen Üretimi',
      paragraphs: [
        'Hidrojen ($\\text{H}_2$) doğada serbest hâlde nadir bulunur; üretim yöntemine göre gri (fosil yakıttan), mavi (karbon yakalamalı fosilden) ve yeşil (yenilenebilir enerji veya biyolojik süreçlerle) olarak sınıflandırılır. Evsel organik atıkların oksijensiz (anaerobik) ortamda karanlık fermantasyon bakterileriyle parçalanması hem atık hacmini azaltır hem de temiz $\\text{H}_2$ gazı üretir.',
        'Fermantasyon verimi biyoreaktörün sıcaklığına ($\\approx 35\\text{--}55^\\circ\\text{C}$), ortamın $\\text{pH}$ değerine ($\\approx 5{,}5\\text{--}6{,}5$) ve karbonhidratça zengin atık içeriğine bağlıdır. Üretilen hidrojen yakıt hücrelerinde kullanıldığında yalnızca su buharı açığa çıkararak karbon ayak izini düşürür.',
      ],
    },
    {
      id: 'kim-t3-k1-b3',
      type: 'formula',
      title: 'Karanlık Fermantasyon ve Hidrojen Enerji Dönüşümü',
      latex: '\\text{C}_6\\text{H}_{12}\\text{O}_6 + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{fermantasyon}} 2\\text{CH}_3\\text{COOH} + 2\\text{CO}_2 + 4\\text{H}_2(g)',
      displayMode: true,
      description:
        'Organik atıklardaki glikoz benzeri karbonhidratlardan 1 mol başına teorik olarak 4 mol’e kadar H₂ gazı elde edilebilir; H₂ + ½O₂ → H₂O + enerji.',
      variables: [
        { symbol: '\\text{C}_6\\text{H}_{12}\\text{O}_6', meaning: 'Evsel organik atıktaki fermente edilebilir şeker bileşeni' },
        { symbol: '4\\text{H}_2(g)', meaning: 'Biyoreaktörde toplanan yeşil hidrojen gazı' },
      ],
    },
    {
      id: 'kim-t3-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Her Hidrojen Yakıtı "Yeşil" Değildir!',
      content:
        'Hidrojen yandığında su oluşturur ancak fosil yakıtlardan (kömür/doğal gaz) yüksek CO₂ salımıyla üretildiyse çevreci sayılmaz. Gerçek sürdürülebilirlik için üretimin de yenilenebilir elektrikle (elektroliz) veya biyolojik fermantasyonla yapılması gerekir.',
    },
    {
      id: 'kim-t3-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Fermantasyondan Elde Edilen Hidrojen Enerjisi',
      paragraphs: [
        'Soru: Yukarıdaki karanlık fermantasyon tepkimesine göre $90\\text{ g}$ glikoz ($\\text{C}_6\\text{H}_{12}\\text{O}_6 = 180\\text{ g/mol}$) içeren organik atıktan en fazla kaç $\\text{mol}$ ve kaç $\\text{gram}$ $\\text{H}_2$ gazı üretilebilir? ($\\text{H}_2 = 2\\text{ g/mol}$)',
        'Adım 1: Glikoz mol sayısı $n = \\frac{90}{180} = 0{,}5\\text{ mol}$.',
        'Adım 2: $1\\text{ mol}$ glikozdan $4\\text{ mol}$ $\\text{H}_2$ oluştuğuna göre $0{,}5 \\cdot 4 = 2\\text{ mol}$ $\\text{H}_2$ elde edilir.',
        'Adım 3: Kütlesi $m = 2 \\cdot 2 = 4\\text{ g}$ $\\text{H}_2$ bulunur.',
      ],
    },
    {
      id: 'kim-t3-k1-b6',
      type: 'simulation',
      simulationId: 'sim-kim-yesil-hidrojen',
      title: 'Biyoreaktör Yeşil Hidrojen Üretim Simülatörü',
      intro: 'Atık türü, sıcaklık ve pH değerini optimize ederek en yüksek H₂ verimini ve CO₂ tasarrufunu yakalayın.',
    },
    ...KIM_T3_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t3-k1-q1',
      topicId: 'kim-t3-k1',
      subtopicTag: 'Yeşil Hidrojen Tanımı',
      difficulty: 'temel',
      question: 'Aşağıdaki yöntemlerden hangisiyle üretilen hidrojen "yeşil hidrojen" sınıfına girer?',
      options: [
        'Kömür gazlaştırma yöntemiyle',
        'Doğal gazın karbon yakalamasız buhar reformasyonuyla',
        'Güneş/rüzgâr enerjisiyle suyun elektrolizi veya organik atık fermantasyonuyla',
        'Petrol rafineri atıklarının yakılmasıyla',
        'Fuel-oil termik santral elektriğiyle',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Yeşil hidrojen üretiminde fosil kaynak kullanılmaz; yenilenebilir enerji veya biyolojik fermantasyon esas alınır.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t3-k1-q2',
      topicId: 'kim-t3-k1',
      subtopicTag: 'Karanlık Fermantasyon Koşulları',
      difficulty: 'orta',
      question:
        'Evsel organik atıklardan karanlık fermantasyonla yeşil hidrojen üretiminde biyoreaktör için aşağıdakilerden hangisi gereklidir?',
      options: [
        'Oksijensiz (anaerobik) ortam ve kontrollü pH-sıcaklık',
        'Yüksek oksijen basıncı ve 500 °C sıcaklık',
        'Sadece plastik ve metal atıkların kullanımı',
        'Kuvvetli asitle tüm bakterilerin yok edilmesi',
        'Doğrudan güneş ışığı olmadan hiç çalışmaması',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Karanlık fermantasyon ışık gerektirmez, oksijensiz ortamda hidrojen üreten bakterilerin uygun sıcaklık ve pH’de çalışmasıyla ilerler.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'kim-t3-k1-q3',
      topicId: 'kim-t3-k1',
      subtopicTag: 'Yeşil Hidrojen Hesabı',
      difficulty: 'ileri',
      question:
        '$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{CH}_3\\text{COOH} + 2\\text{CO}_2 + 4\\text{H}_2$ tepkimesi $\\%50$ verimle gerçekleştiğinde $360\\text{ g}$ glikozdan kaç $\\text{mol}$ $\\text{H}_2$ elde edilir? ($\\text{C}_6\\text{H}_{12}\\text{O}_6 = 180\\text{ g/mol}$)',
      options: ['$2$', '$4$', '$6$', '$8$', '$16$'],
      correctIndex: 1,
      solutionSteps: [
        '$n_{\\text{glikoz}} = \\frac{360}{180} = 2\\text{ mol} \\implies$ teorik $\\text{H}_2 = 2 \\cdot 4 = 8\\text{ mol}$.',
        '$\\%50$ verimle $8 \\cdot 0{,}5 = 4\\text{ mol}$ $\\text{H}_2$ elde edilir. Doğru cevap B şıkkıdır.',
      ],
    },
    ...KIM_T3_K1_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T3_MATCHING_PAIRS,
  trueFalseCards: KIM_T3_TRUE_FALSE_CARDS,
};

export const KIM_T3_K2_CONTENT: TopicContentData = {
  id: 'kim-t3-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t3-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Nano Boyutta Madde Neden Bambaşka Özellikler Gösterir?',
      content:
        'Kir tutmayan tekstil yüzeyleri, güneş kremlerindeki şeffaf UV filtreleri ve hedefe yönelik kanser ilaçları nasıl tasarlanır? Peki bu görünmez nanopartiküllerin sağlık ve çevre açısından riskleri nelerdir?',
    },
    {
      id: 'kim-t3-k2-b2',
      type: 'text',
      title: '1. Nanometre Ölçeği, Faydalar ve Olası Zararlar',
      paragraphs: [
        'Nanoteknoloji, maddelerin $1\\text{--}100\\text{ nm}$ ($1\\text{ nm} = 10^{-9}\\text{ m}$) boyut aralığında tasarlanıp kullanılmasıdır. Bir katı sabit hacimde kalacak şekilde nano parçalara bölündüğünde yüzey alanı/hacim oranı devasa biçimde büyür; bu da maddenin kimyasal tepkime etkinliğini, optik rengini, dayanıklılığını ve iletkenliğini değiştirir.',
        'Faydaları arasında hedefe yönelik ilaç taşıma, kendi kendini temizleyen yüzeyler, yüksek verimli güneş pilleri ve su arıtma membranları yer alır. Buna karşılık nanopartiküller çok küçük oldukları için solunum veya deri yoluyla hücrelere geçip oksidatif stres ve nanotoksisite oluşturabilir; su ekosistemlerinde birikebilir.',
      ],
    },
    {
      id: 'kim-t3-k2-b3',
      type: 'formula',
      title: 'Küp Bölünmesinde Yüzey Alanı / Hacim Oranı',
      latex: '\\frac{A}{V} = \\frac{6 a^2}{a^3} = \\frac{6}{a}, \\qquad 1\\text{ nm} = 10^{-9}\\text{ m}',
      displayMode: true,
      description:
        'Kenar uzunluğu a küçüldükçe (örneğin 1 cm’den 10 nm’ye indikçe) yüzey alanı / hacim oranı 1 milyon kat artar.',
      variables: [
        { symbol: 'A / V', meaning: 'Yüzey alanının hacme oranı (1/uzunluk)' },
        { symbol: 'a', meaning: 'Küp parçacığın bir kenar uzunluğu' },
      ],
    },
    {
      id: 'kim-t3-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Nanoteknoloji Yalnızca "Küçültme" Değildir!',
      content:
        'Bir malzemeyi nano ölçeğe indirmek yalnızca boyutunu küçültmez; örneğin makro ölçekte sarı ve tepkimeye ilgisiz olan altın, 20 nm boyutunda kırmızımsı renk alır ve güçlü bir katalizöre dönüşür.',
    },
    {
      id: 'kim-t3-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Küpün Küçük Küplere Bölünmesiyle Yüzey Alanı Artışı',
      paragraphs: [
        'Soru: Kenarı $10\\text{ cm}$ olan bir küp, toplam hacmi korunacak biçimde kenarı $1\\text{ cm}$ olan küçük küplere ayrılıyor. Toplam yüzey alanı kaç katına çıkar?',
        'Adım 1: Büyük küpün hacmi $10^3 = 1000\\text{ cm}^3$ olduğundan $1000$ adet küçük küp oluşur. İlk yüzey alanı $A_1 = 6 \\cdot 10^2 = 600\\text{ cm}^2$.',
        'Adım 2: Her küçük küpün yüzey alanı $6 \\cdot 1^2 = 6\\text{ cm}^2$ olduğundan toplam alan $A_2 = 1000 \\cdot 6 = 6000\\text{ cm}^2$.',
        'Adım 3: Oran $\\frac{A_2}{A_1} = \\frac{6000}{600} = 10$ katına çıkar (genel olarak kenar $n$ kat küçülürse yüzey alanı $n$ kat artar).',
      ],
    },
    {
      id: 'kim-t3-k2-b6',
      type: 'simulation',
      simulationId: 'sim-kim-nano-olcek',
      title: 'Nano Ölçek Yüzey Alanı/Hacim Karşılaştırıcısı',
      intro: 'Bölme sayısını artırarak toplam hacim sabitken yüzey alanının ve kimyasal etkinliğin nasıl fırladığını görün.',
    },
    ...KIM_T3_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t3-k2-q1',
      topicId: 'kim-t3-k2',
      subtopicTag: 'Nanometre Ölçeği',
      difficulty: 'temel',
      question: '$50\\text{ nanometre}$ ($50\\text{ nm}$) uzunluğu metre cinsinden aşağıdakilerden hangisine eşittir?',
      options: [
        '$5 \\cdot 10^{-6}\\text{ m}$',
        '$5 \\cdot 10^{-7}\\text{ m}$',
        '$5 \\cdot 10^{-8}\\text{ m}$',
        '$5 \\cdot 10^{-9}\\text{ m}$',
        '$5 \\cdot 10^{-10}\\text{ m}$',
      ],
      correctIndex: 2,
      solutionSteps: [
        '$1\\text{ nm} = 10^{-9}\\text{ m}$ olduğundan $50\\text{ nm} = 50 \\cdot 10^{-9}\\text{ m} = 5 \\cdot 10^{-8}\\text{ m}$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t3-k2-q2',
      topicId: 'kim-t3-k2',
      subtopicTag: 'Yüzey Alanı / Hacim Oranı',
      difficulty: 'orta',
      question:
        'Bir katı küp, toplam hacmi sabit kalarak kenar uzunluğu ilk kenarın $\\frac{1}{100}$’ü olan özdeş küçük küplere bölünürse toplam yüzey alanı nasıl değişir?',
      options: [
        'Değişmez',
        '$10$ katına çıkar',
        '$100$ katına çıkar',
        '$1000$ katına çıkar',
        '$100$ kat azalır',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Toplam hacim sabitken $A / V = 6/a$ oranına göre kenar $100$ kat küçülürse toplam yüzey alanı $100$ katına çıkar.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t3-k2-q3',
      topicId: 'kim-t3-k2',
      subtopicTag: 'Nanoteknoloji Risk Değerlendirmesi',
      difficulty: 'ileri',
      question:
        'Nanoteknolojik ürünlerin sağlık ve çevre açısından potansiyel riski (nanotoksisite) en çok hangi özelliğinden kaynaklanır?',
      options: [
        'Çok ağır ve büyük kütleli olmaları',
        'Hücre zarları ve akciğer bariyerlerini aşabilecek kadar küçük olup yüksek yüzey reaktifliği göstermeleri',
        'Suda kesinlikle dağılamamaları',
        'Yalnızca metal atomlarından oluşmaları',
        'Elektriği hiç iletmemeleri',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Nanopartiküller biyolojik bariyerleri kolayca geçebilir ve geniş yüzey alanları nedeniyle hücre içi istenmeyen tepkimelere yol açabilir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    ...KIM_T3_K2_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T3_MATCHING_PAIRS,
  trueFalseCards: KIM_T3_TRUE_FALSE_CARDS,
};

export const KIM_T3_K3_CONTENT: TopicContentData = {
  id: 'kim-t3-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t3-k3-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Denize Atılan Plastik Şişe Soframıza Nasıl Geri Döner?',
      content:
        'Doğaya bırakılan tek bir plastik şişe güneş ışığı ve dalgalarla yok olmaz; gözle zor görülen milyonlarca parçaya ayrılır. Bu mikro ve nanoplastikler deniz canlılarından insan vücuduna hangi yolla ulaşır?',
    },
    {
      id: 'kim-t3-k3-b2',
      type: 'text',
      title: '1. Mikroplastik, Nanoplastik ve Besin Zincirinde Biyobirikim',
      paragraphs: [
        'Çapı $5\\text{ mm}$’den küçük plastik parçacıklara mikroplastik, $1\\,\\mu\\text{m}$ ($1000\\text{ nm}$)’den küçük olanlara ise nanoplastik denir. Doğrudan küçük üretilenler (bazı kozmetik tanecikleri, endüstriyel peletler) birincil mikroplastik; büyük plastik atıkların UV ışığı, dalga ve çamaşır yıkama gibi mekanik aşınmalarla parçalanmasıyla oluşanlar ikincil mikroplastiktir.',
        'Mikro ve nanoplastikler ağır metalleri ve kalıcı organik kirleticileri yüzeylerinde adsorbe ederek taşırlar. Planktonlarca yutulan bu parçacıklar besin zincirinde (plankton $\\to$ küçük balık $\\to$ büyük balık $\\to$ insan) biyobirikime uğrayarak sindirim, bağışıklık ve endokrin sistem sağlığını tehdit eder.',
      ],
    },
    {
      id: 'kim-t3-k3-b3',
      type: 'formula',
      title: 'Boyut Sınıflandırması ve Biyobirikim Basamağı',
      latex: '\\text{Nanoplastik} < 1\\,\\mu\\text{m} \\;\\; < \\;\\; \\text{Mikroplastik} < 5\\text{ mm} \\;\\; \\le \\;\\; \\text{Makroplastik}',
      displayMode: true,
      description:
        '1 mm = 1000 μm ve 1 μm = 1000 nm’dir. Çözüm için tek kullanımlık plastikleri azaltmak, doğal lifli tekstil ve biyobozunur ambalaj tercih etmek temel ilkedir.',
      variables: [
        { symbol: '1\\,\\mu\\text{m}', meaning: '1 mikrometre (10⁻⁶ m = 1000 nm)' },
        { symbol: '5\\text{ mm}', meaning: 'Mikroplastik üst boyut sınırı' },
      ],
    },
    {
      id: 'kim-t3-k3-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Plastiklerin Doğada "Parçalanması" Biyobozunma Değildir!',
      content:
        'Güneş ışığı ve mekanik etkiyle plastik şişenin gözden kaybolması zararsız hâle geldiği anlamına gelmez; aksine canlı dokulara daha kolay girebilen milyonlarca mikro ve nanoplastik taneciğine dönüşmesi demektir.',
    },
    {
      id: 'kim-t3-k3-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Sentetik Tekstil Yıkamada Mikroplastik Salımı Analizi',
      paragraphs: [
        'Soru: Bir polyester kazağın tek bir yıkamada ortalama $2 \\cdot 10^5$ mikroplastik lif saldığı ve bir hanenin yılda $50$ kez sentetik çamaşır yıkadığı varsayılıyor. Bu haneden bir yılda atık suya karışan toplam lif sayısını ve bunu azaltmak için alınabilecek iki kimyasal/günlük önlemi belirtiniz.',
        'Adım 1: Yıllık lif sayısı $= 50 \\cdot 2 \\cdot 10^5 = 1 \\cdot 10^7$ (10 milyon) mikroplastik lif.',
        'Adım 2: Önlemler: (1) Polyester yerine pamuk, keten, yün gibi doğal lifli giysiler tercih etmek; (2) Çamaşır makinelerinde mikrofiber tutucu filtre kullanmak ve düşük sıcaklık/kısa program seçmek.',
      ],
    },
    {
      id: 'kim-t3-k3-b6',
      type: 'simulation',
      simulationId: 'sim-kim-mikroplastik-dongu',
      title: 'Mikroplastik Parçalanma ve Besin Zinciri Biyobirikim Haritası',
      intro: 'UV aşındırma yıllarını ilerleterek besin zincirindeki biyobirikimi ve plastik azaltım senaryosunun etkisini inceleyin.',
    },
    ...KIM_T3_K3_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t3-k3-q1',
      topicId: 'kim-t3-k3',
      subtopicTag: 'Birincil ve İkincil Mikroplastik',
      difficulty: 'temel',
      question: 'Aşağıdakilerden hangisi ikincil mikroplastik oluşumuna örnektir?',
      options: [
        'Yüz temizleme jeline doğrudan eklenen polietilen mikroboncuklar',
        'Denizdeki bir PET şişenin güneş ışığı ve dalgalarla 2 mm’lik parçalara ayrılması',
        'Cam şişenin kum hâline gelmesi',
        'Pamuk lifinin suda ıslanması',
        'Gıda tuzunun kristallenmesi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Büyük plastik atıkların fiziksel/fotokimyasal aşınmayla küçülmesi ikincil mikroplastik oluşturur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'kim-t3-k3-q2',
      topicId: 'kim-t3-k3',
      subtopicTag: 'Biyobirikim',
      difficulty: 'orta',
      question:
        'Su ekosisteminde plankton $\\to$ küçük balık $\\to$ büyük balık $\\to$ insan besin zincirinde mikroplastiklerin taşıdığı toksik maddelerin birim kütledeki yoğunluğu en fazla hangi basamakta görülür?',
      options: ['Su kütlesi', 'Fitoplankton', 'Küçük balık', 'Büyük balık ve insan (üst trofik basamak)', 'Tüm basamaklarda eşittir'],
      correctIndex: 3,
      solutionSteps: [
        'Biyobirikim nedeniyle parçalanamayan maddeler besin zincirinin en üst basamaklarında en yüksek derişime ulaşır.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'kim-t3-k3-q3',
      topicId: 'kim-t3-k3',
      subtopicTag: 'Sürdürülebilir Çözümler',
      difficulty: 'ileri',
      question:
        'Mikroplastik ve nanoplastik kirliliğini kaynağında azaltmaya yönelik en etkili bireysel ve endüstriyel strateji hangisidir?',
      options: [
        'Plastikleri açık havada yakmak',
        'Tek kullanımlık plastikleri azaltmak, cam/çelik/biyobozunur alternatiflere yönelmek ve çamaşır makinelerinde mikrofiber filtre kullanmak',
        'Plastik atıkları daha küçük parçalara öğütüp denize bırakmak',
        'Yalnızca sentetik tekstil ürünlerini tercih etmek',
        'Plastikleri yüksek sıcaklıkta uzun süre yıkamak',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kaynağında azaltım, yeniden kullanım, doğal lif seçimi ve filtreleme sürdürülebilir çözümün temelidir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    ...KIM_T3_K3_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T3_MATCHING_PAIRS,
  trueFalseCards: KIM_T3_TRUE_FALSE_CARDS,
};

export const KIM_T3_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'kim-t3-exam-q1',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Yeşil Hidrojen ve Karbon Ayak İzi',
    difficulty: 'temel',
    question:
      'Evsel organik atıklardan fermantasyonla yeşil hidrojen üretmenin sürdürülebilirlik açısından en önemli ikili faydası nedir?',
    options: [
      'Fosil yakıt tüketimini artırmak ve plastik üretmek',
      'Hem organik atık kirliliğini azaltmak hem de yakıldığında $\\text{CO}_2$ salmayan temiz enerji elde etmek',
      'Atmosferdeki oksijen oranını düşürmek',
      'Ağır metal üretimini hızlandırmak',
      'Yalnızca katı kömür elde etmek',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Biyolojik fermantasyon atığı kaynağa dönüştürür (döngüsel ekonomi) ve temiz $\\text{H}_2$ yakıtı sağlar.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'kim-t3-exam-q2',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Hidrojen Renk Sınıflandırması',
    difficulty: 'orta',
    question:
      'Aşağıdaki hidrojen üretim yollarından hangisinde karbon ayak izi en düşüktür?',
    options: [
      'Kömürden hidrojen üretimi (kahverengi/siyah hidrojen)',
      'Doğal gazdan karbon yakalamasız üretim (gri hidrojen)',
      'Rüzgâr enerjisiyle beslenen elektrolizör ile üretim (yeşil hidrojen)',
      'Dizel jeneratör elektriğiyle elektroliz',
      'Plastik atıkların yakılması',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Yenilenebilir enerjiyle suyun elektrolizi (yeşil hidrojen) sıfıra yakın karbon ayak izi sağlar.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'kim-t3-exam-q3',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nanomalzeme Özellikleri',
    difficulty: 'temel',
    question:
      'Maddelerin $1\\text{--}100\\text{ nm}$ ölçeğinde makro ölçekten farklı fiziksel ve kimyasal özellikler göstermesinin temel nedeni nedir?',
    options: [
      'Atom numaralarının değişmesi',
      'Yüzey alanı/hacim oranının olağanüstü artması ve kuantum boyut etkilerinin öne çıkması',
      'Kütlelerinin sıfırlanması',
      'Sadece sıvı fazda bulunabilmeleri',
      'Elektron sayılarının yok olması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Nano ölçekte yüzeydeki atomların oranı dramatik biçimde artar ve kuantum etkileri belirginleşir.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'kim-t3-exam-q4',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nanoteknoloji Uygulamaları ve Riskleri',
    difficulty: 'orta',
    question:
      'Nanoteknoloji için aşağıdakilerden hangisi hem fayda hem de dikkat edilmesi gereken olası zarar eşleştirmesini doğru verir?',
    options: [
      'Fayda: Hedefe yönelik ilaç taşıma / Risk: Hücre zarını aşan nanopartiküllerin toksisitesi',
      'Fayda: Karbon salımını artırma / Risk: Su tasarrufu sağlama',
      'Fayda: Daha ağır uçak gövdesi / Risk: Dayanıklılığın artması',
      'Fayda: Mikroplastik üretme / Risk: Biyobozunma',
      'Fayda: Verimsiz güneş pili / Risk: Sıfır enerji',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Tıpta hedefli ilaç taşıma önemli bir faydadır; kontrolsüz nanopartikül maruziyeti ise nanotoksisite riski taşır.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'kim-t3-exam-q5',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Mikroplastik ve Nanoplastik Boyutu',
    difficulty: 'orta',
    question:
      'Çapı $500\\text{ nm}$ ($0{,}5\\,\\mu\\text{m}$) olan bir polistiren parçacığı hangi sınıfa girer ve biyolojik sistemler için neden daha kritiktir?',
    options: [
      'Makroplastiktir; yalnızca midelerde kalır',
      'Nanoplastiktir; hücre zarlarını ve doku bariyerlerini mikroplastiklere göre daha kolay geçebilir',
      'Biyobozunur doğal şekerdir; zararsızdır',
      'Sadece katı yüzeylerde kalır, suya karışmaz',
      'Çapı $5\\text{ mm}$’den büyüktür',
    ],
    correctIndex: 1,
    solutionSteps: [
      '$1\\,\\mu\\text{m}$ ($1000\\text{ nm}$) altındaki plastikler nanoplastiktir ve doku/hücre bariyerlerini geçebildiği için yüksek biyolojik risk taşır.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'kim-t3-exam-q6',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Sürdürülebilirlik ve Döngüsel Ekonomi',
    difficulty: 'ileri',
    question:
      'Bir kent belediyesi hem mikroplastik kirliliğini azaltmak hem de temiz enerji üretmek için entegre bir proje tasarlıyor. Aşağıdaki ikili uygulamalardan hangisi bu hedefe en uygundur?',
    options: [
      'Tek kullanımlık plastiği teşvik edip kömür santrali kurmak',
      'Organik atıkları kaynağında ayırıp biyoreaktörde yeşil hidrojene dönüştürmek ve atık su tesislerine ileri mikroplastik filtrasyonu eklemek',
      'Tüm çöpleri denize boşaltmak',
      'Organik atıklarla plastikleri birlikte yakmak',
      'Doğal tekstil kullanımını yasaklamak',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Kaynağında ayrıştırılan organik atıktan yeşil hidrojen üretimi ve atık su mikroplastik filtrasyonu sürdürülebilir kimya ilkeleriyle tam uyumludur.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  ...KIM_T3_EK_UNIT_EXAM_QUESTIONS,
];

export const KIM_T3_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'kim-t3-par-1',
    letter: 'A',
    prompt: 'Karanlık fermantasyonun gerçekleştiği oksijensiz ortamı tanımlayan biyokimyasal terim.',
    acceptedAnswers: ['anaerobik', 'oksijensiz'],
    explanation: 'Anaerobik bakteriler oksijensiz ortamda organik atıktan H₂ üretir.',
  },
  {
    id: 'kim-t3-par-2',
    letter: 'B',
    prompt: 'Mikroplastik ve toksik maddelerin besin zincirinde üst canlılarda giderek yoğunlaşması olayı.',
    acceptedAnswers: ['biyobirikim'],
    explanation: 'Biyobirikim nedeniyle büyük balıklar ve insanlar en yüksek maruziyete uğrar.',
  },
  {
    id: 'kim-t3-par-3',
    letter: 'D',
    prompt: 'Atıkları çöp yerine yeni hammadde ve enerjiye dönüştürmeyi hedefleyen sürdürülebilir üretim modeli (... ekonomi).',
    acceptedAnswers: ['Döngüsel', 'dongusel', 'dongusel ekonomi'],
    explanation: 'Döngüsel ekonomi atık azaltımını ve kaynak verimliliğini merkeze alır.',
  },
  {
    id: 'kim-t3-par-4',
    letter: 'F',
    prompt: 'Mikroorganizmaların organik atıkları oksijensiz parçalayarak yeşil hidrojen üretmesi süreci.',
    acceptedAnswers: ['fermantasyon', 'karanlik fermantasyon'],
    explanation: 'Karanlık fermantasyon evsel organik atıklardan H₂ üretimini sağlar.',
  },
  {
    id: 'kim-t3-par-5',
    letter: 'İ',
    prompt: 'Büyük plastik atıkların UV ışığı ve mekanik aşınmayla parçalanması sonucu oluşan mikroplastik türü (... mikroplastik).',
    acceptedAnswers: ['İkincil', 'ikincil', 'ikincil mikroplastik'],
    explanation: 'Denizlerdeki mikroplastiklerin büyük çoğunluğu ikincil kaynaklıdır.',
  },
  {
    id: 'kim-t3-par-6',
    letter: 'K',
    prompt: 'Birey veya faaliyetlerin atmosfere saldığı toplam sera gazının CO₂ eşdeğeri ölçüsü (... ayak izi).',
    acceptedAnswers: ['karbon', 'karbon ayak izi'],
    explanation: 'Yeşil hidrojen kullanımı karbon ayak izini önemli ölçüde azaltır.',
  },
  {
    id: 'kim-t3-par-7',
    letter: 'M',
    prompt: 'Çapı 5 mm’den küçük olan ve ekosistemlerde biriken plastik parçacıkların genel adı.',
    acceptedAnswers: ['mikroplastik'],
    explanation: 'Mikroplastikler su, toprak ve besin zinciri yoluyla canlılara ulaşır.',
  },
  {
    id: 'kim-t3-par-8',
    letter: 'N',
    prompt: 'Metrenin milyarda biri (10⁻⁹ m) olan ve nanoteknolojide kullanılan temel uzunluk birimi.',
    acceptedAnswers: ['nanometre'],
    explanation: '1–100 nm aralığında maddelerin yüzey alanı/hacim oranı olağanüstü artar.',
  },
  {
    id: 'kim-t3-par-9',
    letter: 'S',
    prompt: 'Bugünün ihtiyaçlarını gelecek kuşakların kaynaklarını tüketmeden karşılama ilkesi.',
    acceptedAnswers: ['Sürdürülebilirlik', 'surdurulebilirlik'],
    explanation: 'Sürdürülebilir kimya çevre dostu enerji ve malzeme tasarımını hedefler.',
  },
  {
    id: 'kim-t3-par-10',
    letter: 'Y',
    prompt: 'Yenilenebilir enerji veya biyolojik fermantasyonla karbon salımı olmadan üretilen temiz hidrojen türü (... hidrojen).',
    acceptedAnswers: ['Yeşil', 'yesil', 'yesil hidrojen'],
    explanation: 'Yeşil hidrojen temiz enerji dönüşümünün temel yapı taşlarından biridir.',
  },
  ...KIM_T3_EK_PAROLLA_ITEMS,
];
