import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  MAT_T1_EK_MATCHING_PAIRS,
  MAT_T1_EK_PAROLLA_ITEMS,
  MAT_T1_EK_UNIT_EXAM_QUESTIONS,
  MAT_T1_K1_EK_BLOCKS,
  MAT_T1_K1_EK_QUESTIONS,
  MAT_T1_K2_EK_BLOCKS,
  MAT_T1_K2_EK_QUESTIONS,
} from './tema-1-istatistik.ek.data';

export const MAT_T1_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'mat-t1-m1',
    concept: 'Serpme Diyagramı',
    definition: 'İki nicel değişken arasındaki ilişkiyi koordinat düzleminde noktalarla gösteren grafik.',
  },
  {
    id: 'mat-t1-m2',
    concept: 'Korelasyon Katsayısı (r)',
    definition: 'İki nicel değişken arasındaki doğrusal ilişkinin yönünü ve gücünü -1 ile +1 arasında ölçen değer.',
  },
  {
    id: 'mat-t1-m3',
    concept: 'Pozitif Korelasyon',
    definition: 'Bir değişken artarken diğerinin de genel olarak artma eğilimi göstermesi (r > 0).',
  },
  {
    id: 'mat-t1-m4',
    concept: 'Negatif Korelasyon',
    definition: 'Bir değişken artarken diğerinin genel olarak azalma eğilimi göstermesi (r < 0).',
  },
  {
    id: 'mat-t1-m5',
    concept: 'Nedensellik',
    definition: 'Bir değişkendeki değişimin doğrudan diğer değişkendeki değişimi meydana getirmesi.',
  },
  {
    id: 'mat-t1-m6',
    concept: 'Örneklem Yanlılığı',
    definition: 'Seçilen örneklemin evreni adil temsil etmemesi sonucu çıkarımların gerçeği saptırması.',
  },
  ...MAT_T1_EK_MATCHING_PAIRS,
];

export const MAT_T1_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'mat-t1-tf1',
    statement: 'Korelasyon katsayısının r = -0,92 olması, iki değişken arasında zayıf bir ilişki olduğunu gösterir.',
    isTrue: false,
    correction: 'İlişkinin gücünü |r| belirler; |-0,92| = 0,92 çok güçlü bir negatif doğrusal ilişkidir.',
  },
  {
    id: 'mat-t1-tf2',
    statement: 'İki değişken arasında güçlü korelasyon bulunması, birinin diğerinin nedeni olduğunu tek başına kanıtlamaz.',
    isTrue: true,
    correction: 'Üçüncü bir gizli değişken her iki değişkeni aynı anda etkileyebilir.',
  },
  {
    id: 'mat-t1-tf3',
    statement: 'Düşey (y) ekseni sıfırdan başlatılmayan sütun grafikleri küçük farkları olduğundan büyük gösterebilir.',
    isTrue: true,
    correction: 'Eksenin kesilmesi görsel algıyı abartarak yanıltıcı yorumlara yol açar.',
  },
  {
    id: 'mat-t1-tf4',
    statement: 'Serpme diyagramı yalnızca kategorik (nitel) verilerin karşılaştırılmasında kullanılır.',
    isTrue: false,
    correction: 'Serpme diyagramı iki nicel (sayısal) değişkenin birlikte değişimini inceler.',
  },
  {
    id: 'mat-t1-tf5',
    statement: 'Aykırı değerler (uç veriler) korelasyon katsayısını ve eğilim çizgisini belirgin biçimde etkileyebilir.',
    isTrue: true,
    correction: 'Korelasyon ortalamalara dayandığı için uç noktalar r değerini saptırabilir.',
  },
  {
    id: 'mat-t1-tf6',
    statement: 'Korelasyon katsayısı her zaman -1 ≤ r ≤ 1 aralığında değer alır.',
    isTrue: true,
    correction: 'r = +1 tam pozitif, r = -1 tam negatif doğrusal ilişkiyi, r = 0 doğrusal ilişki olmadığını gösterir.',
  },
];

export const MAT_T1_K1_CONTENT: TopicContentData = {
  id: 'mat-t1-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t1-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Ekran Süresi ile Uyku Süresi Arasında Sayısal Bir Bağ Var mı?',
      content:
        'Bir öğrencinin günlük ekran süresi arttıkça uyku süresi azalıyor mu? İki ölçüm arasındaki ilişkiyi sezgiye bırakmadan serpme diyagramı ve korelasyon katsayısı ile sayısal olarak nasıl kanıtlarız?',
    },
    {
      id: 'mat-t1-k1-b2',
      type: 'text',
      title: '1. İki Nicel Değişken ve Serpme Diyagramı',
      paragraphs: [
        'Aynı bireyden veya gözlem biriminden ölçülen iki sayısal (nicel) büyüklüğe iki nicel değişken denir (örneğin çalışma süresi $x$ ve sınav puanı $y$). Her veri çifti $(x_i, y_i)$ dik koordinat düzleminde bir nokta olarak işaretlendiğinde serpme (saçılım) diyagramı elde edilir.',
        'Serpme diyagramındaki noktalar soldan sağa yükseliyorsa pozitif yönlü, alçalıyorsa negatif yönlü bir ilişki vardır. Noktalar bir doğru etrafında ne kadar sıkı toplanıyorsa doğrusal ilişki o kadar güçlüdür.',
      ],
    },
    {
      id: 'mat-t1-k1-b3',
      type: 'formula',
      title: 'Bölgelere Göre Sayım Oranı ve Korelasyon Katsayısı',
      latex: 'r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\cdot \\sum (y_i - \\bar{y})^2}}, \\quad -1 \\le r \\le 1',
      displayMode: true,
      description:
        'Ortalama doğruları x = x̄ ve y = ȳ düzlemi 4 bölgeye ayırır; noktalar I ve III. bölgelerde yoğunlaşırsa r > 0, II ve IV. bölgelerde yoğunlaşırsa r < 0 olur.',
      variables: [
        { symbol: 'r', meaning: 'Doğrusal korelasyon katsayısı (-1 ile +1 arası)' },
        { symbol: '\\bar{x}, \\bar{y}', meaning: 'x ve y değişkenlerinin aritmetik ortalamaları' },
      ],
    },
    {
      id: 'mat-t1-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Negatif Korelasyon "Zayıf İlişki" Demek Değildir!',
      content:
        'Öğrenciler sıkça r = -0,88 değerinin r = +0,40 değerinden daha zayıf bir ilişki gösterdiğini sanır. Oysa işaret yalnızca yönü (+ artış, - ters yönlü değişim) belirtir; ilişkinin gücü mutlak değer |r| ile ölçülür. |-0,88| > |+0,40| olduğundan r = -0,88 çok daha güçlü bir ilişkidir.',
    },
    {
      id: 'mat-t1-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Serpme Diyagramında Yön ve Güç Yorumlama',
      paragraphs: [
        'Soru: 4 öğrencinin günlük ekran süresi $x$ (saat) ve uyku süresi $y$ (saat) verileri $(1, 9), (2, 8), (4, 6), (5, 5)$ olarak ölçülmüştür. Bu iki değişkenin ortalamalarını ve korelasyon katsayısını yorumlayınız.',
        'Adım 1: Ortalamaları bulalım: $\\bar{x} = \\frac{1+2+4+5}{4} = 3$ ve $\\bar{y} = \\frac{9+8+6+5}{4} = 7$.',
        'Adım 2: Her veri çiftinde $x + y = 10$, yani $y = 10 - x$ tam doğrusal ilişkisi vardır. $x$ bir birim arttığında $y$ tam bir birim azaldığından noktalar negatif eğimli tek bir doğru üzerindedir.',
        'Adım 3: Sonuç olarak $r = -1$ (tam negatif doğrusal korelasyon) elde edilir.',
      ],
    },
    {
      id: 'mat-t1-k1-b6',
      type: 'simulation',
      simulationId: 'sim-mat-serpme-korelasyon',
      title: 'Serpme Diyagramı ve Canlı Korelasyon (r) Laboratuvarı',
      intro: 'Noktaları sürükleyerek ve aykırı değer ekleyerek r katsayısının nasıl değiştiğini gözlemleyin.',
    },
    ...MAT_T1_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t1-k1-q1',
      topicId: 'mat-t1-k1',
      subtopicTag: 'Korelasyon Gücü',
      difficulty: 'temel',
      question:
        'Aşağıdaki korelasyon katsayılarından hangisi iki nicel değişken arasında en güçlü doğrusal ilişkiyi gösterir?',
      options: ['$r = 0{,}84$', '$r = -0{,}93$', '$r = 0{,}12$', '$r = -0{,}45$', '$r = 0{,}79$'],
      correctIndex: 1,
      solutionSteps: [
        'Doğrusal ilişkinin gücü $|r|$ değerinin $1$’e yakınlığı ile ölçülür.',
        '$|-0{,}93| = 0{,}93$ verilenler içinde $1$’e en yakın değerdir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'mat-t1-k1-q2',
      topicId: 'mat-t1-k1',
      subtopicTag: 'Bölgelere Göre Sayım',
      difficulty: 'orta',
      question:
        'Bir serpme diyagramında $x = \\bar{x}$ ve $y = \\bar{y}$ doğrularıyla oluşturulan 4 bölgeden 18 nokta II. ve IV. bölgelerde, 2 nokta ise I. ve III. bölgelerde yer almaktadır. Bu veri seti için en doğru yorum hangisidir?',
      options: [
        'Güçlü pozitif doğrusal ilişki vardır.',
        'Güçlü negatif doğrusal ilişki vardır.',
        'Değişkenler arasında hiç ilişki yoktur.',
        'Korelasyon katsayısı kesinlikle $+1$’dir.',
        'Veriler yalnızca kategorik değişkenlerden oluşur.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'II. bölge ($x < \\bar{x}, y > \\bar{y}$) ve IV. bölge ($x > \\bar{x}, y < \\bar{y}$) ters yönlü değişimi gösterir.',
        'Noktaların büyük çoğunluğu (%90) II. ve IV. bölgelerde yoğunlaştığından güçlü negatif ilişki vardır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'mat-t1-k1-q3',
      topicId: 'mat-t1-k1',
      subtopicTag: 'Doğrusal Korelasyon',
      difficulty: 'ileri',
      question:
        'Bir veri kümesindeki tüm $(x_i, y_i)$ noktaları $y = 3x - 4$ doğrusu üzerinde yer almaktadır. Buna göre bu veri kümesinin korelasyon katsayısı $r$ kaçtır?',
      options: ['$-1$', '$-\\frac{1}{3}$', '$0$', '$\\frac{1}{3}$', '$+1$'],
      correctIndex: 4,
      solutionSteps: [
        'Noktaların tamamı tek bir doğru üzerinde olduğundan $|r| = 1$ olur.',
        'Doğrunun eğimi $m = 3 > 0$ olduğundan ilişki pozitif yönlüdür; yani $r = +1$’dir.',
        'Doğru cevap E şıkkıdır.',
      ],
    },
    ...MAT_T1_K1_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T1_MATCHING_PAIRS,
  trueFalseCards: MAT_T1_TRUE_FALSE_CARDS,
};

export const MAT_T1_K2_CONTENT: TopicContentData = {
  id: 'mat-t1-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'mat-t1-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Dondurma Satışları Boğulma Vakalarına mı Sebep Olur?',
      content:
        'Yaz aylarında dondurma satışları arttığında denizde boğulma vakaları da artar. İki grafik neredeyse aynı biçimde yükseliyorken dondurmanın boğulmaya neden olduğunu iddia etmek neden hatalıdır?',
    },
    {
      id: 'mat-t1-k2-b2',
      type: 'text',
      title: '1. İlişkililik (Korelasyon) ile Nedensellik Farkı',
      paragraphs: [
        'İki değişkenin birlikte artması veya azalması (korelasyon), birinin diğerini doğrudan doğurduğu (nedensellik) anlamına gelmez. Çoğu zaman üçüncü bir gizli (karıştırıcı) değişken her iki olguyu birden etkiler: Örneğin hava sıcaklığının artması hem dondurma satışlarını hem de yüzme sıklığını artırır.',
        'Nedensellik iddia edebilmek için rastgele atamalı kontrollü deneyler yapılması veya karıştırıcı etkenlerin bilimsel olarak elenmesi gerekir.',
      ],
    },
    {
      id: 'mat-t1-k2-b3',
      type: 'text',
      title: '2. Yanıltıcı Grafikler ve Örneklem Yanlılığı',
      paragraphs: [
        'Medyada ve reklamlarda istatistiksel sonuçları çarpıtmanın en yaygın yolları; düşey ekseni $0$’dan başlatmayarak küçük artışları devasa göstermek, eksen aralıklarını eşit almamak ve evreni temsil etmeyen yanlı bir örneklem seçmektir.',
        'Eleştirel bir okuyucu her grafikte şu üç soruyu sorar: Örneklem nasıl ve kaç kişiden seçildi? Eksen başlangıç noktası ve ölçeği dürüst mü? Korelasyon nedensellik gibi mi sunulmuş?',
      ],
    },
    {
      id: 'mat-t1-k2-b4',
      type: 'formula',
      title: 'Görsel Abartı Oranı Kontrolü',
      latex: '\\text{Gerçek Oran} = \\frac{y_2}{y_1}, \\qquad \\text{Kesilmiş Eksen Görsel Oranı} = \\frac{y_2 - y_0}{y_1 - y_0}',
      displayMode: true,
      description:
        'Düşey eksen 0 yerine y₀ değerinden başlatıldığında sütun boyları gerçek orandan çok daha büyük görünür.',
      variables: [
        { symbol: 'y_1, y_2', meaning: 'Karşılaştırılan iki gerçek ölçüm değeri' },
        { symbol: 'y_0', meaning: 'Grafiğin kesilerek başlatıldığı düşey eksen değeri (y₀ > 0)' },
      ],
    },
    {
      id: 'mat-t1-k2-b5',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Büyük Örneklem Yanlılığı Otomatik Olarak Yok Etmez!',
      content:
        'Sadece spor salonu çıkışında 5.000 kişiyle yapılan bir anket, örneklem sayısı büyük olsa bile toplumun genel spor alışkanlığını yansıtmaz. Önemli olan yalnızca örneklem büyüklüğü değil, örneklemin evreni yansız (rastgele) temsil etmesidir.',
    },
    {
      id: 'mat-t1-k2-b6',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Kesilmiş Eksenli Grafiği Çürütme',
      paragraphs: [
        'Soru: Bir haber grafiğinde A şirketinin memnuniyet oranı %96, B şirketinin %98 gösterilmiş; ancak y ekseni %95’ten başlatılmıştır. B sütunu A sütununun kaç katı uzunluğunda görünür ve gerçek oran nedir?',
        'Adım 1: Gerçek oran $\\frac{98}{96} \\approx 1{,}02$ (yaklaşık %2’lik çok küçük bir fark).',
        'Adım 2: Eksen $y_0 = 95$’ten başladığı için sütun yükseklikleri $96 - 95 = 1$ birim ve $98 - 95 = 3$ birim çizilir.',
        'Adım 3: Görsel oran $\\frac{3}{1} = 3$ kat görünür; böylece %2’lik fark grafikte %200’lük bir üstünlük gibi algılanır.',
      ],
    },
    {
      id: 'mat-t1-k2-b7',
      type: 'simulation',
      simulationId: 'sim-mat-grafik-dedektifi',
      title: 'Yanıltıcı Grafik ve Nedensellik Dedektifi',
      intro: 'Eksen başlangıç noktasını ve karıştırıcı değişkeni değiştirerek grafik algısını test edin.',
    },
    ...MAT_T1_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'mat-t1-k2-q1',
      topicId: 'mat-t1-k2',
      subtopicTag: 'İlişkililik-Nedensellik',
      difficulty: 'temel',
      question:
        'Bir şehirde itfaiye araçlarının yangın yerine gönderilme sayısı ile yangındaki maddi hasar arasında $r = +0{,}87$ korelasyon bulunmuştur. Buna göre aşağıdaki yorumlardan hangisi bilimsel olarak doğrudur?',
      options: [
        'İtfaiye araçları yangındaki hasarı artırmaktadır.',
        'Daha az itfaiye aracı gönderilirse maddi hasar azalır.',
        'Yangının büyüklüğü hem gönderilen itfaiye sayısını hem de hasarı artıran gizli değişkendir.',
        'Korelasyon pozitif olduğu için kesin nedensellik kanıtlanmıştır.',
        'İki değişken arasında hiçbir ilişki bulunmamaktadır.',
      ],
      correctIndex: 2,
      solutionSteps: [
        'İki değişken arasındaki güçlü pozitif korelasyon, yangının büyüklüğü adlı üçüncü değişkenden kaynaklanır.',
        'Büyük yangınlara daha fazla itfaiye sevk edilir ve büyük yangınlar daha çok hasar verir.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t1-k2-q2',
      topicId: 'mat-t1-k2',
      subtopicTag: 'Yanıltıcı Grafik',
      difficulty: 'orta',
      question:
        'İki okulun başarı ortalamaları 82 ve 86 iken bir sütun grafiğinde düşey eksen 80’den başlatılmıştır. Bu grafikte 86 puanlı okulun sütunu, 82 puanlı okulun sütununun kaç katı uzunluğunda görünür?',
      options: ['$1{,}05$', '$2$', '$3$', '$4$', '$6$'],
      correctIndex: 2,
      solutionSteps: [
        'Eksen $80$’den başladığı için görünen uzunluklar $82 - 80 = 2$ birim ve $86 - 80 = 6$ birim olur.',
        'Görsel oran $\\frac{6}{2} = 3$ kat olarak algılanır.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'mat-t1-k2-q3',
      topicId: 'mat-t1-k2',
      subtopicTag: 'Örneklem Yanlılığı',
      difficulty: 'ileri',
      question:
        'Bir belediye yeni bisiklet yolu projesine halkın desteğini ölçmek için yalnızca bisiklet kulüplerinin sosyal medya gruplarında anket yapıp "%94 destek var" sonucunu açıklamıştır. Bu araştırmadaki temel istatistiksel hata nedir?',
      options: [
        'Nicel yerine nitel veri toplanması',
        'Serpme diyagramı çizilmemesi',
        'Evreni temsil etmeyen yanlı örneklem seçilmesi',
        'Korelasyon katsayısının negatif çıkması',
        'Yüzde hesabında paydanın 100 alınması',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Yalnızca bisiklet kulübü üyeleri şehirdeki tüm vatandaşları (evreni) yansız temsil etmez.',
        'Bu durum tipik bir örneklem seçme yanlılığıdır (selection bias).',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...MAT_T1_K2_EK_QUESTIONS,
  ],
  matchingPairs: MAT_T1_MATCHING_PAIRS,
  trueFalseCards: MAT_T1_TRUE_FALSE_CARDS,
};

export const MAT_T1_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'mat-t1-exam-q1',
    topicId: 'mat-t1-k1',
    subtopicTag: 'Korelasyon Yorumu',
    difficulty: 'temel',
    question:
      'Bir veri kümesinde $r = -0{,}85$ bulunmuştur. Bu değerle ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'İki değişken arasında güçlü pozitif doğrusal ilişki vardır.',
      'Bir değişken artarken diğerinin genel olarak azaldığı güçlü doğrusal ilişki vardır.',
      'İki değişken arasında doğrusal ilişki yok denecek kadar zayıftır.',
      'Korelasyon katsayısı hatalı hesaplanmıştır, negatif olamaz.',
      'İlk değişken ikinci değişkenin kesin sebebidir.',
    ],
    correctIndex: 1,
    solutionSteps: [
      '$r < 0$ ters yönlü (negatif) ilişkiyi, $|r| = 0{,}85$ ise güçlü doğrusal ilişkiyi ifade eder.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'mat-t1-exam-q2',
    topicId: 'mat-t1-k1',
    subtopicTag: 'Serpme Diyagramı',
    difficulty: 'temel',
    question:
      'Serpme diyagramındaki noktalar yatay eksene paralel bir şerit hâlinde dağınık duruyor ve artma ya da azalma eğilimi göstermiyorsa korelasyon katsayısı $r$ hangi değere en yakındır?',
    options: ['$-1$', '$-0{,}9$', '$0$', '$+0{,}85$', '$+1$'],
    correctIndex: 2,
    solutionSteps: [
      'Belirgin bir doğrusal artış veya azalış eğilimi olmadığında doğrusal korelasyon katsayısı $0$’a yakındır.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t1-exam-q3',
    topicId: 'mat-t1-k1',
    subtopicTag: 'Aykırı Değer',
    difficulty: 'orta',
    question:
      'Pozitif doğrusal eğilimli bir serpme diyagramına, $x$ değeri çok büyük fakat $y$ değeri çok küçük tek bir aykırı nokta eklenirse $r$ korelasyon katsayısı nasıl etkilenir?',
    options: [
      'Kesinlikle $+1$ olur.',
      'Değişmeden aynı kalır.',
      'Değeri düşerek doğrusal ilişki daha zayıf görünür.',
      '$+1$’den büyük bir değere çıkar.',
      'Tanımsız hâle gelir.',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Eğilime ters konumdaki aykırı değer, noktaların doğru etrafındaki saçılımını bozar ve pozitif $r$ değerini küçültür.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'mat-t1-exam-q4',
    topicId: 'mat-t1-k2',
    subtopicTag: 'İlişkililik-Nedensellik',
    difficulty: 'orta',
    question:
      'İlkokul öğrencilerinin ayakkabı numarası ile okuma hızı arasında güçlü pozitif korelasyon tespit edilmiştir. Bu durumu en iyi açıklayan karıştırıcı (üçüncü) değişken hangisidir?',
    options: [
      'Ayakkabının markası',
      'Öğrencinin yaşı ve sınıf düzeyi',
      'Sınıfın duvar rengi',
      'Kitabın sayfa ağırlığı',
      'Okulun bulunduğu ilçe',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Yaş büyüdükçe hem ayak boyu hem de okuma becerisi birlikte artar; ayakkabı numarası okuma hızını artırmaz.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'mat-t1-exam-q5',
    topicId: 'mat-t1-k2',
    subtopicTag: 'Yanıltıcı Grafik',
    difficulty: 'orta',
    question:
      'Aşağıdakilerden hangisi istatistiksel bir grafiğin okuyucuyu yanıltmasına neden olan uygulamalardan biri DEĞİLDİR?',
    options: [
      'Düşey ekseni sıfır yerine büyük bir sayıdan başlatmak',
      'Yatay eksende zaman aralıklarını eşit olmayan adımlarla vermek',
      'Üç boyutlu pasta grafiğinde öndeki dilimi perspektifle büyük göstermek',
      'Eksen birimlerini, veri kaynağını ve örneklem büyüklüğünü açıkça yazmak',
      'Sadece işine gelen kısa bir zaman dilimini seçip genel eğilimi gizlemek',
    ],
    correctIndex: 3,
    solutionSteps: [
      'Birim, kaynak ve örneklem bilgisini açıkça belirtmek dürüst ve şeffaf veri sunumunun gereğidir.',
      'Doğru cevap D şıkkıdır.',
    ],
  },
  {
    id: 'mat-t1-exam-q6',
    topicId: 'mat-t1-k1',
    subtopicTag: 'Doğrusal Model',
    difficulty: 'ileri',
    question:
      'Bir sınıfta çalışma süresi $x$ (saat) ile deneme neti $y$ arasındaki eğilim doğrusu $y = 4x + 20$ ve $r = 0{,}91$ olarak modellenmiştir. Bu modele göre çalışma süresini 3 saat artıran bir öğrencinin beklenen net artışı kaçtır?',
    options: ['$4$', '$8$', '$12$', '$20$', '$32$'],
    correctIndex: 2,
    solutionSteps: [
      'Eğilim doğrusunun eğimi $m = 4$, $x$’teki her 1 saatlik artışa karşılık beklenen $y$ artışının $4$ net olduğunu gösterir.',
      '$3$ saatlik artış için beklenen net artışı $4 \\times 3 = 12$ olur.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  ...MAT_T1_EK_UNIT_EXAM_QUESTIONS,
];

export const MAT_T1_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'mat-t1-par-1',
    letter: 'A',
    prompt: 'Veri kümesinin genel eğiliminden belirgin biçimde uzak duran uç gözlem.',
    acceptedAnswers: ['aykırı değer', 'aykiri deger', 'aykırı'],
    explanation: 'Aykırı değerler korelasyon katsayısını ve ortalamayı saptırabilir.',
  },
  {
    id: 'mat-t1-par-2',
    letter: 'Ç',
    prompt: 'Hatalı bir istatistiksel iddiayı veri ve kanıtlarla geçersiz kılma süreci.',
    acceptedAnswers: ['çürütme', 'curutme'],
    explanation: 'Eleştirel istatistik okuryazarlığı zayıf çıkarımları kanıtla çürütmeyi içerir.',
  },
  {
    id: 'mat-t1-par-3',
    letter: 'D',
    prompt: 'İki değişkenin serpme diyagramında bir doğru boyunca dizilme eğilimi.',
    acceptedAnswers: ['doğrusal', 'dogrusal', 'doğrusal ilişki'],
    explanation: 'Pearson korelasyon katsayısı doğrusal ilişkinin yönünü ve gücünü ölçer.',
  },
  {
    id: 'mat-t1-par-4',
    letter: 'E',
    prompt: 'İstatistiksel araştırmada hakkında genelleme yapılmak istenen tüm birimlerin kümesi.',
    acceptedAnswers: ['evren', 'anakütle'],
    explanation: 'Örneklem, evreni yansız temsil edecek şekilde seçilmelidir.',
  },
  {
    id: 'mat-t1-par-5',
    letter: 'K',
    prompt: 'İki nicel değişken arasındaki doğrusal ilişkinin yönünü ve gücünü gösteren -1 ile +1 arası ölçü.',
    acceptedAnswers: ['korelasyon', 'korelasyon katsayısı', 'korelasyon katsayisi'],
    explanation: 'Korelasyon katsayısı r ile gösterilir ve -1 ≤ r ≤ 1 aralığındadır.',
  },
  {
    id: 'mat-t1-par-6',
    letter: 'N',
    prompt: 'Bir değişkendeki değişimin diğerinde doğrudan değişim yaratması durumu.',
    acceptedAnswers: ['nedensellik', 'neden sonuç'],
    explanation: 'Korelasyon tek başına nedensellik anlamına gelmez.',
  },
  {
    id: 'mat-t1-par-7',
    letter: 'Ö',
    prompt: 'Evreni temsil etmek üzere seçilen alt veri grubu.',
    acceptedAnswers: ['örneklem', 'orneklem'],
    explanation: 'Rastgele ve yansız örneklem doğru istatistiksel çıkarımın temelidir.',
  },
  {
    id: 'mat-t1-par-8',
    letter: 'P',
    prompt: 'Bir değişken artarken diğerinin de artma eğilimi gösterdiği korelasyon yönü.',
    acceptedAnswers: ['pozitif', 'pozitif korelasyon'],
    explanation: 'Pozitif korelasyonda r > 0 olur.',
  },
  {
    id: 'mat-t1-par-9',
    letter: 'S',
    prompt: 'İki nicel değişkenin değer çiftlerini koordinat düzleminde noktalarla gösteren grafik türü.',
    acceptedAnswers: ['serpme diyagramı', 'serpme diyagrami', 'serpme', 'saçılım'],
    explanation: 'Serpme diyagramı iki değişkenin birlikte değişim örüntüsünü görselleştirir.',
  },
  {
    id: 'mat-t1-par-10',
    letter: 'Y',
    prompt: 'Örneklemin evreni adil temsil etmemesi nedeniyle sonuçların sistematik olarak sapması durumu.',
    acceptedAnswers: ['yanlılık', 'yanlilik', 'örneklem yanlılığı'],
    explanation: 'Yanlı örneklem büyük olsa dahi güvenilir sonuç üretmez.',
  },
  ...MAT_T1_EK_PAROLLA_ITEMS,
];
