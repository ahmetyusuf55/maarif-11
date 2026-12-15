import {
  ContentBlock,
  MatchingPair,
  ParollaItem,
  QuizQuestion,
} from '../../core/models/curriculum.models';

// ============================================================================
// KİMYA TEMA 3: SÜRDÜRÜLEBİLİRLİK — GENİŞLETME PAKETİ (APPEND-ONLY)
// ============================================================================

export const KIM_T3_K1_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'kim-t3-k1-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Karanlık Fermantasyonda Yeşil Hidrojen Verimi',
    paragraphs: [
      'Soru: Evsel meyve-sebze atıklarından elde edilen 360 g glikoz ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, $M_A = 180\\text{ g/mol}$), oksijensiz bir biyoreaktörde asetik asit yoluyla karanlık fermantasyona uğramaktadır:',
      '$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{CH}_3\\text{COOH} + 2\\text{CO}_2 + 4\\text{H}_2$',
      'Süreç %75 verimle gerçekleştiğine göre açığa çıkan $\\text{H}_2$ gazı kaç moldür ve normal koşullarda (NŞA) kaç litre hacim kaplar?',
      'Çözüm Adım 1 (Glikoz mol sayısı): $n(\\text{C}_6\\text{H}_{12}\\text{O}_6) = \\frac{360}{180} = 2\\text{ mol}$ glikoz reaktöre girer.',
      'Çözüm Adım 2 (Kuramsal hidrojen miktarı): Denklem katsayılarına göre 1 mol glikozdan en fazla 4 mol $\\text{H}_2$ oluşur. 2 mol glikozdan kuramsal olarak $2 \\times 4 = 8\\text{ mol}$ $\\text{H}_2$ beklenir.',
      'Çözüm Adım 3 (Gerçek verim ve NŞA hacmi): %75 verimle elde edilen hidrojen $8 \\times 0{,}75 = 6\\text{ mol}$ $\\text{H}_2$ olur. NŞA\'da 1 mol gaz 22,4 L hacim kapladığından $V = 6 \\times 22{,}4 = 134{,}4\\text{ L}$ yeşil hidrojen üretilir.',
    ],
  },
  {
    id: 'kim-t3-k1-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Hidrojen Enerji Yoğunluğu ve Temiz Yanma Hesabı',
    paragraphs: [
      'Soru: Organik atıktan üretilen 400 g yeşil hidrojen gazı ($M_A = 2\\text{ g/mol}$), bir yakıt hücresinde tam olarak oksijenle tepkimeye girdiğinde kaç gram su buharı oluşur ve hidrojenin ısıl değeri $120\\text{ kJ/g}$ alındığında toplam kaç MJ enerji açığa çıkar? ($M_A(\\text{H}_2\\text{O}) = 18\\text{ g/mol}$)',
      'Çözüm Adım 1 (Tepkime ve mol hesabı): $2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O}(g)$ denklemine göre 1 mol $\\text{H}_2$ yandığında 1 mol $\\text{H}_2\\text{O}$ oluşur. $n(\\text{H}_2) = \\frac{400}{2} = 200\\text{ mol}$.',
      'Çözüm Adım 2 (Oluşan su kütlesi): $n(\\text{H}_2\\text{O}) = 200\\text{ mol}$ olduğundan $m(\\text{H}_2\\text{O}) = 200 \\times 18 = 3600\\text{ g} = 3{,}6\\text{ kg}$ temiz su buharı oluşur; karbon monoksit veya karbondioksit salınmaz.',
      'Çözüm Adım 3 (Açığa çıkan enerji): $Q = 400\\text{ g} \\times 120\\text{ kJ/g} = 48\\,000\\text{ kJ} = 48\\text{ MJ}$. Bu yüksek kütle başı enerji yoğunluğu, hidrojeni sürdürülebilir taşımacılık ve enerji depolama için cazip kılar.',
    ],
  },
  {
    id: 'kim-t3-k1-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Karanlık fermantasyonla hidrojen üretimi için reaktörün sürekli güneş ışığı alması şarttır.',
        'Yanlış',
        'Karanlık fermantasyon anaerobik bakterilerle ışık gerektirmeden, 24 saat kesintisiz gerçekleşebilir.',
      ],
      [
        '2',
        'Yeşil hidrojen yakıldığında atmosfere yalnızca su buharı salınır, sera gazı olan CO₂ üretilmez.',
        'Doğru',
        '2H₂ + O₂ → 2H₂O tepkimesi karbonsuz bir enerji dönüşümü sağlar.',
      ],
      [
        '3',
        'Doğal gazın karbon yakalama yapılmadan buhar reformasyonuyla elde edilen hidrojen yeşil hidrojendir.',
        'Yanlış',
        'Fosil kaynaklı ve karbon yakalamasız üretim gri hidrojendir; yeşil hidrojen yenilenebilir kaynaklardan üretilir.',
      ],
      [
        '4',
        'Karanlık fermantasyon öncesi çamura uygulanan ısıl ön işlem, hidrojeni tüketen metanojenleri baskılar.',
        'Doğru',
        'Spor oluşturan hidrojen üretici bakteriler ısıya dayanırken, metanojen mikroorganizmalar inaktif hale gelir.',
      ],
      [
        '5',
        'Asetik asit yolunun kuramsal hidrojen verimi (4 mol H₂/mol glikoz), bütirik asit yolundan (2 mol H₂/mol glikoz) yüksektir.',
        'Doğru',
        'Asetat yolağı glikoz başına en yüksek stokiometrik hidrojen verimini sunar.',
      ],
    ],
    caption: 'Yeşil hidrojen üretimi ve karanlık fermantasyon temel kavram taraması.',
  },
];

export const KIM_T3_K2_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'kim-t3-k2-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Nanoboyutta Yüzey Alanı / Hacim Oranı (A/V) Artışı',
    paragraphs: [
      'Soru: Kenar uzunluğu $a_1 = 1\\text{ cm} = 10^7\\text{ nm}$ olan küp biçimindeki bir katalizör bloğu, toplam hacmi korunacak biçimde kenar uzunluğu $a_2 = 10\\text{ nm}$ olan özdeş nanoküplere bölünmektedir. Toplam yüzey alanı ve $A/V$ oranı kaç katına çıkar?',
      'Çözüm Adım 1 (Bölünme katsayısı $n$): Bir kenar boyunca oluşan parça sayısı $n = \\frac{a_1}{a_2} = \\frac{10^7\\text{ nm}}{10\\text{ nm}} = 10^6$ olur.',
      'Çözüm Adım 2 (Küplerin sayısı ve hacim korunumu): Toplam nanoküp sayısı $N = n^3 = (10^6)^3 = 10^{18}$ adettir. Toplam hacim $V = a_1^3$ sabit kalır.',
      'Çözüm Adım 3 (Yüzey alanı ve $A/V$ oranı): Tek küp için $\\frac{A_1}{V_1} = \\frac{6}{a_1}$, nanoküp için $\\frac{A_2}{V_2} = \\frac{6}{a_2}$. Oran $\\frac{6/a_2}{6/a_1} = \\frac{a_1}{a_2} = 10^6$ katına çıkar. Bu dev yüzey artışı nanokatalizörlerin çok az kütleyle yüksek kimyasal etkinlik göstermesini açıklar.',
    ],
  },
  {
    id: 'kim-t3-k2-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Nanomalzeme Fayda-Risk Dengesi Değerlendirmesi',
    paragraphs: [
      'Soru: Gümüş nanoparçacık (AgNP) kaplı antibakteriyel spor tekstillerinin yaygın kullanımını hem yarar hem de çevresel/sağlık riski açısından değerlendiriniz.',
      'Çözüm Adım 1 (Fayda analizi): 1–100 nm boyutundaki AgNP\'ler yüksek yüzey/hacim oranı sayesinde çok düşük derişimlerde bile $\\text{Ag}^+$ iyonları salarak bakteri hücre zarını bozar, kötü kokuyu ve mikrobiyal çoğalmayı engeller.',
      'Çözüm Adım 2 (Risk analizi): Tekstiller yıkandıkça kumaştan kopan gümüş nanoparçacıklar atık suya karışabilir; arıtma tesislerindeki faydalı biyolojik çamur bakterilerine ve sucul canlılara zarar verebilir (ekotoksisite).',
      'Çözüm Adım 3 (Sürdürülebilir çözüm): Nanoparçacıkların liflere kovalent veya güçlü bağlarla sabitlenmesi (sızmanın önlenmesi), yalnızca tıbbi gereklilik olan ürünlerde kullanılması ve yaşam döngüsü risk analizi yapılması sorumlu nanoteknolojinin temelidir.',
    ],
  },
  {
    id: 'kim-t3-k2-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Nanoteknoloji genellikle en az bir boyutu 1 nm ile 100 nm aralığında olan yapılarla ilgilenir.',
        'Doğru',
        '1 nm = 10⁻⁹ m ölçeğinde yüzey ve kuantum etkileri belirgin hale gelir.',
      ],
      [
        '2',
        'Altın (Au) makro ölçekte sarı ve kimyasal olarak inert olduğu için nanoboyutta da her zaman aynı renk ve tepkisizliği gösterir.',
        'Yanlış',
        'Altın nanoparçacıklar boyutuna göre yakut kırmızısı veya mor renk alabilir ve yüksek katalitik etkinlik sergiler.',
      ],
      [
        '3',
        'Bir cisim toplam hacmi sabit kalarak nanoboyuta bölündüğünde yüzey alanı/hacim (A/V) oranı azalır.',
        'Yanlış',
        'A/V = 6/a bağıntısına göre kenar uzunluğu küçüldükçe A/V oranı ters orantılı olarak hızla büyür.',
      ],
      [
        '4',
        'Nanoparçacıklar küçük boyutları nedeniyle solunduğunda akciğer alveollerine kadar ulaşabilir ve güvenlik önlemi gerektirir.',
        'Doğru',
        'Nanotoksisite riskine karşı üretim ve laboratuvarda kapalı sistemler, HEPA filtreler ve koruyucu ekipman kullanılır.',
      ],
      [
        '5',
        'TiO₂ nanoparçacıklar güneş ışığı altında organik kirleri parçalayan fotokatalitik kendi kendini temizleyen yüzeylerde kullanılır.',
        'Doğru',
        'TiO₂ UV ışığı soğurarak hidroksil radikalleri üretir ve yüzeydeki kirleticileri parçalar.',
      ],
    ],
    caption: 'Nanoboyut fiziği, uygulamaları ve nanotoksisite kavram taraması.',
  },
];

export const KIM_T3_K3_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'kim-t3-k3-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Besin Zincirinde Mikroplastik Biyomagnifikasyonu',
    paragraphs: [
      'Soru: Bir deniz ekosisteminde fitoplanktonda $0{,}02\\text{ mg/kg}$ düzeyinde ölçülen plastik bağlantılı kalıcı organik kirleticinin, her bir üst trofik basamağa geçerken derişiminin 10 kat arttığı (biyomagnifikasyon katsayısı = 10) varsayılıyor. Fitoplankton $\\rightarrow$ Zooplankton $\\rightarrow$ Küçük Balık $\\rightarrow$ Büyük Avcı Balık zincirinde büyük avcı balıktaki kirletici derişimi kaç $\\text{mg/kg}$ olur?',
      'Çözüm Adım 1 (Trofik basamak geçişleri): Fitoplanktondan zooplanktona (1. geçiş): $0{,}02 \\times 10 = 0{,}2\\text{ mg/kg}$.',
      'Çözüm Adım 2 (Küçük balık basamağı): Zooplanktondan küçük balığa (2. geçiş): $0{,}2 \\times 10 = 2\\text{ mg/kg}$.',
      'Çözüm Adım 3 (Büyük avcı balık basamağı): Küçük balıktan büyük avcı balığa (3. geçiş): $2 \\times 10 = 20\\text{ mg/kg}$. Toplam artış $10^3 = 1000$ kattır; bu durum üst tüketicilerin (insanlar dahil) neden daha yüksek toksik yüke maruz kaldığını gösterir.',
    ],
  },
  {
    id: 'kim-t3-k3-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Birincil ve İkincil Mikroplastik Kaynaklarının Ayrımı',
    paragraphs: [
      'Soru: Aşağıdaki kirletici örneklerini birincil ve ikincil mikroplastik olarak sınıflandırınız ve azaltım stratejisi öneriniz: (I) Yüz temizleme jellerindeki polietilen mikroboncuklar, (II) Sahilde güneş UV ışını ve dalga etkisiyle parçalanan PET şişe kırıntıları, (III) Plastik fabrikalarına taşınırken denize dökülen 3 mm\'lik ham madde plastik peletleri (nurdle), (IV) Otoyolda sürtünmeyle aşınan araç lastiği parçacıkları.',
      'Çözüm Adım 1 (Birincil mikroplastikler): Doğrudan 5 mm\'den küçük boyutta üretilerek çevreye giren (I) kozmetik mikroboncuklar ve (III) endüstriyel plastik peletler birincil mikroplastiklerdir.',
      'Çözüm Adım 2 (İkincil mikroplastikler): Başlangıçta büyük plastik ürün olup fotodegradasyon, oksidasyon ve mekanik aşınma ile 5 mm altına ufalanan (II) PET kırıntıları ve (IV) lastik aşınma parçacıkları ikincil mikroplastiklerdir.',
      'Çözüm Adım 3 (Azaltım stratejisi): Kozmetik mikroboncukların yasal olarak yasaklanması ve doğal aşındırıcılarla değiştirilmesi; tek kullanımlık PET yerine yeniden kullanılabilir ambalajların ve biyobozunur polimerlerin (PLA, PHA) yaygınlaştırılması kirliliği kaynağında keser.',
    ],
  },
  {
    id: 'kim-t3-k3-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Mikroplastikler, çapı veya en uzun boyutu 5 mm\'den küçük olan plastik parçacıklarıdır.',
        'Doğru',
        '5 mm üstü makroplastik, 5 mm altı mikroplastik, 1 µm (veya 100 nm) altı nanoplastik olarak sınıflandırılır.',
      ],
      [
        '2',
        'Plastikler denizde güneş ışığıyla küçük parçalara ayrıldığında tamamen zararsız karbondioksit ve suya dönüşmüş olur.',
        'Yanlış',
        'Mekanik ve UV parçalanma plastiği yok etmez; daha küçük ve canlılar tarafından yutulabilir mikro/nanoplastiklere dönüştürür.',
      ],
      [
        '3',
        'Mikroplastiklerin hidrofobik yüzeyleri sudaki pestisit ve ağır metalleri adsorbe ederek toksik taşıyıcı (vektör) görevi görebilir.',
        'Doğru',
        'Apolar polimer yüzeyi kalıcı organik kirleticileri tutarak canlı dokularına taşır.',
      ],
      [
        '4',
        'Sentetik (polyester, naylon) giysilerin çamaşır makinesinde yıkanması suya çok sayıda mikroplastik lif salar.',
        'Doğru',
        'Mikrofiber tutucu filtreler ve doğal lifli kumaşlar bu kirliliği önemli ölçüde azaltır.',
      ],
      [
        '5',
        'Biyobirikim yalnızca tek bir canlının dokusunda zamanla madde artışını, biyomagnifikasyon ise besin zinciri boyunca üst basamaklara doğru artışı ifade eder.',
        'Doğru',
        'İki kavram yakından ilişkili olsa da ölçekleri (birey vs. besin zinciri) farklıdır.',
      ],
    ],
    caption: 'Mikroplastik, nanoplastik, biyobirikim ve çözüm stratejileri kontrol listesi.',
  },
];

export const KIM_T3_K1_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'kim-t3-k1-q-ek1',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Yeşil Hidrojen Tanımı',
    difficulty: 'temel',
    question:
      'Aşağıdaki hidrojen üretim yöntemlerinden hangisi yenilenebilir kaynaklı ve sürdürülebilir olduğu için "yeşil hidrojen" kapsamında değerlendirilir?',
    options: [
      'Kömürün oksijenle yüksek sıcaklıkta gazlaştırılması',
      'Doğal gazın karbon yakalama yapılmadan buhar reformasyonu',
      'Güneş veya rüzgâr elektriğiyle suyun elektrolizi ya da organik atıkların biyolojik fermantasyonu',
      'Ham petrolün katalitik parçalanması sonucu elde edilen yan ürün hidrojen',
      'Fosil linyit yakıtlı termik santral elektriğiyle suyun elektrolizi',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Yeşil hidrojen, fosil yakıt kullanılmadan yenilenebilir enerji kaynakları veya organik biyokütle/atık süreçleriyle net karbon salımı olmadan üretilen hidrojendir.',
      'Güneş/rüzgâr destekli elektroliz ve organik atıkların karanlık fermantasyonu yeşil hidrojen sınıfındadır.',
    ],
  },
  {
    id: 'kim-t3-k1-q-ek2',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Karanlık Fermantasyon Koşulları',
    difficulty: 'temel',
    question:
      'Evsel organik atıklardan karanlık fermantasyonla $\\text{H}_2$ üretimini gerçekleştiren biyoreaktör için aşağıdaki çalışma koşullarından hangisi gereklidir?',
    options: [
      'Sürekli yüksek şiddette UV ışığı verilmesi',
      'Oksijensiz (anaerobik) ortam sağlanması',
      'Reaktörün sürekli saf oksijenle havalandırılması',
      'Ortam sıcaklığının 0 °C\'nin altında tutulması',
      'Ortam pH değerinin 13\'ün üzerine çıkarılması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Karanlık fermantasyon, ışık gerektirmeyen anaerobik (oksijensiz) bakteriler tarafından yürütülür.',
      'Oksijen varlığı hidrojenaz enzimlerini inhibe eder ve aerobik solunuma yol açarak hidrojen üretimini durdurur.',
    ],
  },
  {
    id: 'kim-t3-k1-q-ek3',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Hidrojenin Yanması',
    difficulty: 'temel',
    question:
      'Hidrojen yakıt hücrelerinde ve temiz yanma sistemlerinde $2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O}(g)$ tepkimesi gerçekleşir. Bu tepkimenin çevre açısından en temel üstünlüğü nedir?',
    options: [
      'Tepkime sonucunda yüksek miktarda kükürt dioksit ($\\text{SO}_2$) oluşması',
      'Yalnızca su buharı açığa çıkıp karbon oksitleri ve partikül madde salınmaması',
      'Tepkimenin endotermik olup ortamı soğutması',
      'Atmosferdeki azot gazını tamamen tüketmesi',
      'Oluşan suyun asit yağmuruna neden olması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Hidrojen molekülünde karbon veya kükürt atomu bulunmadığından yanma ürünü yalnızca temiz su buharıdır ($\\text{H}_2\\text{O}$).',
      'Böylece yerel hava kirliliği ve doğrudan $\\text{CO}_2$ emisyonu sıfıra iner.',
    ],
  },
  {
    id: 'kim-t3-k1-q-ek4',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Stokiyometrik Hidrojen Hesabı',
    difficulty: 'orta',
    question:
      'Asetik asit yolağında $\\text{C}_6\\text{H}_{12}\\text{O}_6 + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{CH}_3\\text{COOH} + 2\\text{CO}_2 + 4\\text{H}_2$ denklemine göre 90 g glikoz ($M_A = 180\\text{ g/mol}$) %100 verimle fermente edildiğinde kaç gram $\\text{H}_2$ gazı elde edilir? ($M_A(\\text{H}_2) = 2\\text{ g/mol}$)',
    options: ['1', '2', '4', '8', '16'],
    correctIndex: 2,
    solutionSteps: [
      'Glikozun mol sayısı: $n = \\frac{90}{180} = 0{,}5\\text{ mol}$.',
      '1 mol glikozdan 4 mol $\\text{H}_2$ oluştuğundan $0{,}5 \\times 4 = 2\\text{ mol}$ $\\text{H}_2$ açığa çıkar.',
      'Kütlesi: $m = 2\\text{ mol} \\times 2\\text{ g/mol} = 4\\text{ g}$.',
    ],
  },
  {
    id: 'kim-t3-k1-q-ek5',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Metanojen Baskılama',
    difficulty: 'orta',
    question:
      'Evsel atık çamurundan karanlık fermantasyonla hidrojen üretilirken aşı kültürüne 90–100 °C\'de kısa süreli ısıl ön işlem uygulanmasının temel amacı nedir?',
    options: [
      'Glikozu tamamen kömürleştirmek',
      'Üretilen hidrojeni tüketen metanojen mikroorganizmaları etkisizleştirip spor oluşturan hidrojen üretici bakterileri seçmek',
      'Biyoreaktördeki tüm mikroorganizmaları sterilize ederek tamamen yok etmek',
      'Reaktöre çözünmüş oksijen kazandırmak',
      'Ortamda amonyak üretimini hızlandırmak',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Doğal anaerobik çamurda üretilen $\\text{H}_2$ gazını hızla metana ($\\text{CH}_4$) çeviren metanojenler bulunur.',
      'Isıl ön işlem spor oluşturamayan metanojenleri yok ederken, ısıya dayanıklı sporlu Clostridium gibi $\\text{H}_2$ üretici bakterilerin hayatta kalmasını sağlar.',
    ],
  },
  {
    id: 'kim-t3-k1-q-ek6',
    topicId: 'kim-t3-k1',
    subtopicTag: 'pH ve Süreç Optimizasyonu',
    difficulty: 'orta',
    question:
      'Karanlık fermantasyon sırasında oluşan asetik asit ve bütirik asit gibi uçucu yağ asitleri biriktikçe reaktör pH\'ı aşırı düşerse (pH < 4,5) ne beklenir?',
    options: [
      'Hidrojen üretim hızı sonsuza kadar artar',
      'Bakterilerin hidrojenaz enzim etkinliği azalır ve hidrojen üretimi durma noktasına gelir',
      'Tepkime kendiliğinden suya oksijen salmaya başlar',
      'Reaktördeki glikoz kendiliğinden proteine dönüşür',
      'Asetik asit otomatik olarak yeşil hidrojene dönüşür',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Karanlık fermantasyon bakterileri genellikle pH 5,5–6,0 aralığında en yüksek hidrojen verimine ulaşır.',
      'Uçucu yağ asitlerinin birikmesi pH\'ı aşırı düşürürse enzim aktivitesi bozulur; bu nedenle tamponlama veya baz ilavesiyle pH kontrol altında tutulur.',
    ],
  },
  {
    id: 'kim-t3-k1-q-ek7',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Hidrojen Renk Kodları',
    difficulty: 'orta',
    question:
      'Hidrojen ekonomisinde kullanılan gri, mavi ve yeşil hidrojen sınıflandırmasıyla ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Üç hidrojen türü farklı kimyasal formüllere sahip üç ayrı elementtir',
      'Mavi hidrojen fosil yakıttan üretilir ancak oluşan $\\text{CO}_2$ yakalanıp depolanır (CCS); yeşil hidrojen yenilenebilir kaynaklıdır',
      'Gri hidrojen yalnızca güneş enerjisiyle suyun elektrolizinden elde edilir',
      'Yeşil hidrojen doğada yeşil renkli bir gaz olarak bulunur',
      'Mavi hidrojen sadece deniz suyunun donmasıyla oluşur',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Tüm sınıflardaki ürün kimyasal olarak aynı renksiz $\\text{H}_2$ gazıdır; renk kodları üretim yöntemini ve karbon ayak izini ifade eder.',
      'Gri (fosil, karbon yakalamasız), mavi (fosil + karbon yakalama ve depolama) ve yeşil (yenilenebilir enerji veya biyokütle) şeklinde tanımlanır.',
    ],
  },
  {
    id: 'kim-t3-k1-q-ek8',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Döngüsel Ekonomi Analizi',
    difficulty: 'ileri',
    question:
      'Bir belediye, pazar yeri sebze-meyve atıklarını düzenli depolama alanına gömmek yerine iki aşamalı bir biyoreaktöre (1. aşama karanlık fermantasyon ile $\\text{H}_2$, 2. aşama kalan uçucu yağ asitlerinden biyogaz/elektrik + organik gübre) yönlendirmektedir. Bu yaklaşım sürdürülebilir kimya açısından hangi kazanımları birlikte sağlar?\nI. Atık bertaraf yükünün ve kontrolsüz metan salımının azaltılması\nII. Tek aşamalı fermantasyona göre karbonhidrat enerjisinin çok daha yüksek oranda geri kazanılması\nIII. Fosil yakıtlara bağımlılığın artması',
    options: ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'],
    correctIndex: 2,
    solutionSteps: [
      'Organik atıkların gömülmesi kontrolsüz metan salımına yol açar; biyoreaktörde işlenmesi bu riski azaltır (I doğru).',
      'Karanlık fermantasyonda kalan asetik/bütirik asitlerin ikinci aşamada işlenmesi toplam enerji geri kazanımını büyük ölçüde yükseltir (II doğru).',
      'Bu sistem fosil yakıtlara bağımlılığı artırmaz, azaltır (III yanlış).',
    ],
  },
  {
    id: 'kim-t3-k1-q-ek9',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Bütirik vs Asetik Yol Karşılaştırması',
    difficulty: 'ileri',
    question:
      'Bir laboratuvar deneyinde iki özdeş reaktöre 1\'er mol glikoz konuluyor. A reaktöründe yalnızca asetik asit yolu ($4\\text{ mol H}_2 / \\text{mol glikoz}$), B reaktöründe yalnızca bütirik asit yolu ($2\\text{ mol H}_2 / \\text{mol glikoz}$) işliyor. A reaktörü %60, B reaktörü %90 verimle çalıştığına göre elde edilen hidrojen miktarlarının oranı $\\frac{n_A}{n_B}$ kaçtır?',
    options: ['$\\frac{2}{3}$', '$\\frac{4}{3}$', '$\\frac{3}{2}$', '$2$', '$\\frac{8}{3}$'],
    correctIndex: 1,
    solutionSteps: [
      'A reaktöründe oluşan hidrojen: $n_A = 4 \\times 0{,}60 = 2{,}4\\text{ mol}$.',
      'B reaktöründe oluşan hidrojen: $n_B = 2 \\times 0{,}90 = 1{,}8\\text{ mol}$.',
      'Oran: $\\frac{n_A}{n_B} = \\frac{2{,}4}{1{,}8} = \\frac{4}{3}$.',
    ],
  },
];

export const KIM_T3_K2_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'kim-t3-k2-q-ek1',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nano Ölçek Tanımı',
    difficulty: 'temel',
    question:
      '1 nanometre ($1\\text{ nm}$) uzunluğu metre cinsinden aşağıdakilerden hangisine eşittir?',
    options: ['$10^{-3}\\text{ m}$', '$10^{-6}\\text{ m}$', '$10^{-9}\\text{ m}$', '$10^{-12}\\text{ m}$', '$10^{9}\\text{ m}$'],
    correctIndex: 2,
    solutionSteps: [
      'Nano ön eki milyarda bir anlamına gelir: $1\\text{ nm} = 10^{-9}\\text{ m}$.',
      'Karşılaştırma için $1\\text{ \\mu m} = 10^{-6}\\text{ m} = 1000\\text{ nm}$\'dir.',
    ],
  },
  {
    id: 'kim-t3-k2-q-ek2',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Yüzey Alanı / Hacim Oranı',
    difficulty: 'temel',
    question:
      'Kenar uzunluğu $a$ olan bir küpün yüzey alanı / hacim ($A/V$) oranı hangi bağıntı ile ifade edilir?',
    options: ['$\\frac{a}{6}$', '$\\frac{6}{a}$', '$\\frac{6}{a^2}$', '$6a$', '$a^3$'],
    correctIndex: 1,
    solutionSteps: [
      'Küpün toplam yüzey alanı $A = 6a^2$, hacmi $V = a^3$\'tür.',
      'Oranlandığında $\\frac{A}{V} = \\frac{6a^2}{a^3} = \\frac{6}{a}$ bulunur; yani boyut küçüldükçe $A/V$ büyür.',
    ],
  },
  {
    id: 'kim-t3-k2-q-ek3',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nanoteknoloji Uygulamaları',
    difficulty: 'temel',
    question:
      'Güneş ışığı (UV) altında cam yüzeydeki organik kirleri parçalayarak "kendi kendini temizleyen yüzey" oluşturmada yaygın olarak kullanılan nanomalzeme hangisidir?',
    options: [
      'Sodyum klorür ($\\text{NaCl}$) kristali',
      'Titanyum dioksit ($\\text{TiO}_2$) nanoparçacıkları',
      'Kalsiyum karbonat ($\\text{CaCO}_3$) tebeşiri',
      'Sıvı azot ($\\text{N}_2$)',
      'Kükürt tozu ($\\text{S}_8$)',
    ],
    correctIndex: 1,
    solutionSteps: [
      '$\\text{TiO}_2$ nanoparçacıkları fotokatalitik ve süperhidrofilik özellik gösterir.',
      'UV ışığı altında organik kirleri parçalar ve yağmur suyuyla yüzeyin kolayca temizlenmesini sağlar.',
    ],
  },
  {
    id: 'kim-t3-k2-q-ek4',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Küp Bölünme Hesabı',
    difficulty: 'orta',
    question:
      'Kenar uzunluğu $200\\text{ nm}$ olan bir küp, hacmi korunacak biçimde kenar uzunluğu $20\\text{ nm}$ olan özdeş nanoküplere ayrılıyor. Oluşan nanoküp sayısı ve toplam yüzey alanındaki artış katı sırasıyla hangisidir?',
    options: [
      '100 nanoküp — 10 kat',
      '1000 nanoküp — 10 kat',
      '1000 nanoküp — 100 kat',
      '100 nanoküp — 100 kat',
      '10 nanoküp — 1000 kat',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Kenar oranı $n = \\frac{200}{20} = 10$\'dur.',
      'Oluşan küp sayısı $N = n^3 = 10^3 = 1000$ adettir.',
      'Toplam yüzey alanı ve $A/V$ oranı $n = 10$ katına çıkar.',
    ],
  },
  {
    id: 'kim-t3-k2-q-ek5',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nanoboyutta Özellik Değişimi',
    difficulty: 'orta',
    question:
      'Aynı elementten yapılmış makro ölçekli bir metal külçesi ile 15 nm boyutundaki nanoparçacıkları karşılaştırıldığında aşağıdaki özelliklerden hangisinin değişmesi beklenir?\nI. Atomların yüzde kaçının yüzeyde bulunduğu\nII. Optik renk ve ışık soğurma spektrumu\nIII. Erime noktası ve katalitik etkinlik',
    options: ['Yalnız I', 'Yalnız II', 'I ve III', 'II ve III', 'I, II ve III'],
    correctIndex: 4,
    solutionSteps: [
      'Nanoboyutta atomların çok büyük bölümü yüzeyde yer alır (I doğru).',
      'Kuantum sınırlama ve yüzey plazmon rezonansı nedeniyle optik renk değişir (ör. nanoyapılı altın kırmızı görünür, II doğru).',
      'Yüzey atomlarının koordinasyon sayısı daha düşük olduğundan erime noktası düşer ve katalitik etkinlik artar (III doğru).',
    ],
  },
  {
    id: 'kim-t3-k2-q-ek6',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nanotıp ve İlaç Taşıma',
    difficulty: 'orta',
    question:
      'Kanser tedavisinde nanokapsül veya lipozom tabanlı hedefe yönelik ilaç taşıyıcı sistemlerin geleneksel kemoterapiye göre başlıca üstünlüğü nedir?',
    options: [
      'İlacı vücuttaki tüm sağlıklı organlara eşit ve yüksek dozda yayması',
      'İlacı seçici olarak tümör dokusuna iletip sağlıklı hücrelerdeki yan etkileri azaltması',
      'İlacın kimyasal olarak tamamen etkisiz hale getirilmesi',
      'Yalnızca makro ölçekli cerrahi aletlerde kullanılması',
      'Vücut sıcaklığını sürekli 50 °C\'ye yükseltmesi',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Yüzeyi hedefleyici moleküllerle işlevselleştirilen nanotaşıyıcılar ilacı doğrudan hastalık bölgesine ulaştırır.',
      'Bu sayede daha düşük toplam dozla daha yüksek tedavi etkinliği ve daha az yan etki elde edilir.',
    ],
  },
  {
    id: 'kim-t3-k2-q-ek7',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nanotoksisite ve İş Güvenliği',
    difficulty: 'orta',
    question:
      'Toz halindeki karbon nanotüp ve metal oksit nanoparçacıklarla çalışılan bir araştırma laboratuvarında hangi önlemin alınması nanotoksisite riskini azaltmak için önceliklidir?',
    options: [
      'Nanotozların açık tezgâhta vantilatörle havaya dağıtılması',
      'Kapalı çeker ocak, HEPA filtrasyon ve uygun solunum koruyucu ekipman kullanılması',
      'Nanoparçacıkların doğrudan lavabodan kanalizasyona dökülmesi',
      'Parçacıklar çıplak gözle görülmediği için hiçbir koruyucu donanım kullanılmaması',
      'Çalışma ortamının neminin tamamen sıfırlanması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Havada asılı kalan nanoparçacıklar solunum yoluyla akciğer alveollerine ve dolaşıma geçebilir.',
      'Mühendislik kontrolleri (kapalı sistem, HEPA filtreli çeker ocak) ve kişisel koruyucu donanım temel iş güvenliği şartıdır.',
    ],
  },
  {
    id: 'kim-t3-k2-q-ek8',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Küre Nanoparçacık A/V Karşılaştırması',
    difficulty: 'ileri',
    question:
      'Aynı kütleden üretilen X ve Y küresel katalizör parçacıklarından X\'in yarıçapı $r_X = 5\\text{ nm}$, Y\'nin yarıçapı $r_Y = 500\\text{ nm}$\'dir. Küre için $\\frac{A}{V} = \\frac{3}{r}$ olduğuna göre, X parçacıklarının toplam yüzey alanının Y parçacıklarının toplam yüzey alanına oranı kaçtır?',
    options: ['10', '50', '100', '1000', '10000'],
    correctIndex: 2,
    solutionSteps: [
      'Aynı kütle ve aynı yoğunlukta toplam hacim $V$ eşittir; dolayısıyla toplam yüzey alanı $A = V \\cdot \\frac{3}{r}$ ile $r$\'ye ters orantılıdır.',
      '$\\frac{A_X}{A_Y} = \\frac{r_Y}{r_X} = \\frac{500\\text{ nm}}{5\\text{ nm}} = 100$ bulunur.',
    ],
  },
  {
    id: 'kim-t3-k2-q-ek9',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Sorumlu Nanoteknoloji',
    difficulty: 'ileri',
    question:
      'Yeni geliştirilen bir nanoparçacık katkılı su arıtma membranının ticarileştirilmeden önce "yaşam döngüsü ve risk değerlendirmesi" yapılmasında aşağıdakilerden hangisi en kapsamlı bilimsel yaklaşımı temsil eder?',
    options: [
      'Yalnızca üretim maliyetinin ucuz olup olmadığına bakılması',
      'Sadece ilk günkü süzme hızının ölçülüp uzun vadeli aşınmanın göz ardı edilmesi',
      'Üretim, kullanım sırasında suya nanoparçacık sızması (leaching), insan sağlığı ve kullanım ömrü sonu bertaraf etkilerinin birlikte incelenmesi',
      'Nanoparçacık boyutu küçük olduğu için doğada kendiliğinden yok olacağının varsayılması',
      'Ürün etiketinde nanomalzeme içeriğinin gizli tutulması',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Sürdürülebilir ve sorumlu nanoteknoloji, beşikten mezara (yaşam döngüsü) bakış açısıyla üretim, kullanım sızıntısı ve bertaraf aşamalarının tamamındaki riskleri değerlendirir.',
      'Şeffaflık ve önleyici güvenlik analizi çevresel tahribatı engeller.',
    ],
  },
];

export const KIM_T3_K3_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'kim-t3-k3-q-ek1',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Mikroplastik Boyut Sınırı',
    difficulty: 'temel',
    question:
      'Çevre kimyasında genel kabul gören tanıma göre mikroplastiklerin üst boyut sınırı aşağıdakilerden hangisidir?',
    options: ['50 cm', '5 cm', '5 mm', '5 nm', '0,5 nm'],
    correctIndex: 2,
    solutionSteps: [
      'Boyutu 5 mm\'den küçük plastik parçacıkları mikroplastik olarak adlandırılır.',
      '1 µm (veya kimi standartlarda 100 nm) altındaki çok daha küçük plastik parçaları ise nanoplastik sınıfına girer.',
    ],
  },
  {
    id: 'kim-t3-k3-q-ek2',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Birincil vs İkincil Mikroplastik',
    difficulty: 'temel',
    question:
      'Aşağıdakilerden hangisi ikincil (sekonder) mikroplastik oluşumuna doğrudan bir örnektir?',
    options: [
      'Kozmetik peeling ürünlerine kasıtlı eklenen polietilen mikroboncuklar',
      'Denize atılan plastik poşet ve şişelerin güneş UV ışığı ile dalga aşınması sonucu küçük parçalara ufalanması',
      'Plastik enjeksiyon fabrikaları için 2 mm boyutunda üretilen ham madde peletleri',
      'Sanayide yüzey temizleme (kumlama) amacıyla mikro boyutta üretilen akrilik tanecikler',
      'Laboratuvarda kalibrasyon için 10 µm çapında sentezlenen polistiren kürecikler',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Büyük plastik atıkların çevrede UV ışınımı (fotodegradasyon), oksidasyon ve mekanik sürtünme ile parçalanması sonucu oluşan mikroplastikler ikincil mikroplastiklerdir.',
      'Diğer seçeneklerin tamamı doğrudan mikro boyutta üretilen birincil mikroplastik örnekleridir.',
    ],
  },
  {
    id: 'kim-t3-k3-q-ek3',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Biyobirikim Kavramı',
    difficulty: 'temel',
    question:
      'Bir midyenin deniz suyunu süzerek beslenirken yaşamı boyunca dokularında giderek daha fazla mikroplastik ve ağır metal biriktirmesi hangi kavramla açıklanır?',
    options: ['Buharlaşma', 'Biyobirikim', 'Nötralleşme', 'Elektroliz', 'Sublimleşme'],
    correctIndex: 1,
    solutionSteps: [
      'Biyobirikim, bir canlının çevreden aldığı kirleticiyi vücuttan atma hızından daha hızlı alarak dokularında zamanla biriktirmesi sürecidir.',
      'Midye gibi suyu süzerek beslenen canlılar mikroplastik biyobirikimine karşı yüksek duyarlılık gösterir.',
    ],
  },
  {
    id: 'kim-t3-k3-q-ek4',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Biyomagnifikasyon',
    difficulty: 'orta',
    question:
      'Sucul bir besin zincirinde (Alg $\\rightarrow$ Zooplankton $\\rightarrow$ Sardalya $\\rightarrow$ Ton Balığı) plastik yüzeyine tutunmuş kalıcı organik kirletici derişiminin ton balığında alglere göre yüzlerce kat yüksek ölçülmesinin nedeni nedir?',
    options: [
      'Ton balığının yalnızca saf yağmur suyu içmesi',
      'Kirleticinin her besin basamağında sindirilip yok edilmesi',
      'Biyomagnifikasyon (biyobüyüme) yoluyla kirleticinin üst trofik düzeylerde yoğunlaşması',
      'Alglere güneş ışığının ulaşmaması',
      'Ton balığının vücudunda plastiğin kendi kendine sentezlenmesi',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Üst düzey avcılar yaşamları boyunca çok sayıda alt düzey canlı tüketir ve yağda çözünen/kalıcı kirleticiler vücuttan kolayca atılamaz.',
      'Bunun sonucunda besin zincirinin tepesine doğru kirletici derişimi katlanarak artar (biyomagnifikasyon).',
    ],
  },
  {
    id: 'kim-t3-k3-q-ek5',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Nanoplastiklerin Biyolojik Engelleri Aşması',
    difficulty: 'orta',
    question:
      'Nanoplastiklerin ($< 1\\text{ \\mu m}$) insan ve hayvan sağlığı açısından daha büyük mikroplastiklere göre özel bir endişe kaynağı olmasının temel nedeni aşağıdakilerden hangisidir?',
    options: [
      'Çıplak gözle kolayca seçilip elle toplanabilmeleri',
      'Çok küçük boyutları ve yüksek yüzey/hacim oranları nedeniyle bağırsak, akciğer veya hücre zarlarını aşarak organlara taşınabilmeleri',
      'Suda tamamen çözünerek vitaminlere dönüşmeleri',
      'Yalnızca metal alaşımlarından üretilmeleri',
      'Atmosferde hemen helyuma dönüşmeleri',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Nanoplastikler mikrometre altı boyutları sayesinde biyolojik bariyerleri geçme ve dolaşım sistemine girme potansiyeline sahiptir.',
      'Ayrıca yüksek yüzey/hacim oranları nedeniyle yüzeylerinde daha fazla kimyasal kirletici taşıyabilirler.',
    ],
  },
  {
    id: 'kim-t3-k3-q-ek6',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Truva Atı (Adsorpsiyon) Etkisi',
    difficulty: 'orta',
    question:
      'Polietilen (PE) ve polipropilen (PP) gibi mikroplastiklerin su ortamında "Truva atı" (vektör) etkisi göstermesi ne anlama gelir?',
    options: [
      'Plastiklerin sudaki tüm oksijeni üreterek balıkları koruması',
      'Hidrofobik plastik yüzeylerinin sudaki pestisit, PCB ve ağır metalleri adsorbe edip canlı vücuduna taşıması',
      'Plastiklerin deniz tabanında hızla gübreye dönüşmesi',
      'Mikroplastiklerin yalnızca tahta gemilere zarar vermesi',
      'Plastiklerin suyu tamamen tuzsuzlaştırması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Apolar ve hidrofobik yapıdaki polimer yüzeyler, sudaki apolar kalıcı organik kirleticileri (POP) ve bazı metal iyonlarını yüzeyinde toplar.',
      'Canlı bu mikroplastiği yuttuğunda sindirim ortamında salınan toksik kimyasallar dokulara geçer.',
    ],
  },
  {
    id: 'kim-t3-k3-q-ek7',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Tekstil Mikrofiberleri',
    difficulty: 'orta',
    question:
      'Evsel atık sularla denizlere ulaşan en büyük mikroplastik kaynaklarından biri sentetik (polyester, akrilik, naylon) giysilerin yıkanmasıdır. Bu kaynağı bireysel ve teknolojik düzeyde azaltmak için en etkili uygulama kombinasyonu hangisidir?',
    options: [
      'Giysileri daha yüksek sıcaklıkta ve daha uzun sürede yıkamak',
      'Çamaşır makinelerinde mikrofiber tutucu filtre kullanmak, düşük devirde yıkamak ve doğal lifli kumaşları tercih etmek',
      'Daha fazla ağartıcı kimyasal eklemek',
      'Sentetik giysileri her kullanımdan sonra çöpe atmak',
      'Atık suyu arıtmadan doğrudan akarsuya vermek',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Yüksek sıcaklık ve mekanik sürtünme sentetik kumaşlardan lif kopmasını hızlandırarak atık suya mikrofiber salımını artırır.',
      'Mikrofiber tutucu filtreler, düşük devir/sıcaklıkta yıkama ve pamuk/keten/yün gibi doğal liflerin tercih edilmesi bu kirliliği kaynağında azaltır.',
    ],
  },
  {
    id: 'kim-t3-k3-q-ek8',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Biyomagnifikasyon Sayısal Analiz',
    difficulty: 'ileri',
    question:
      'Bir gölde sudaki mikroplastik kaynaklı toksik madde derişimi $5 \\times 10^{-4}\\text{ mg/L}$\'dir. Plankton bu maddeyi suya göre 200 kat, küçük balık planktona göre 5 kat, su kuşu ise küçük balığa göre 4 kat yoğunlaştırmaktadır. Su kuşunun dokusundaki derişim kaç $\\text{mg/kg}$ olur?',
    options: ['0,2', '0,5', '2', '4', '20'],
    correctIndex: 2,
    solutionSteps: [
      'Plankton derişimi: $5 \\times 10^{-4} \\times 200 = 0{,}1\\text{ mg/kg}$.',
      'Küçük balık derişimi: $0{,}1 \\times 5 = 0{,}5\\text{ mg/kg}$.',
      'Su kuşu derişimi: $0{,}5 \\times 4 = 2\\text{ mg/kg}$. (Toplam yoğunlaşma katsayısı $200 \\times 5 \\times 4 = 4000$ kattır.)',
    ],
  },
  {
    id: 'kim-t3-k3-q-ek9',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Biyobozunur Polimer ve Çözüm Politikası',
    difficulty: 'ileri',
    question:
      'Mikroplastik kirliliğiyle mücadelede "PLA (polilaktik asit) gibi biyobozunur polimerlere geçmek tek başına tüm sorunu çözer" iddiasını eleştiren bir kimyager hangi bilimsel gerekçeyi öne sürmelidir?',
    options: [
      'PLA petrol kökenli olduğu için hiç parçalanmaz',
      'PLA\'nın hızlı bozunması için genellikle endüstriyel kompostlama (yüksek sıcaklık ve özel mikroorganizma) gerekir; soğuk deniz suyunda uzun süre kalabilir, bu yüzden öncelik tüketimi azaltmak ve geri dönüşümü sağlamaktır',
      'PLA metallerden daha ağırdır ve yanmaz',
      'Biyobozunur plastikler yalnızca laboratuvarda 1 gram üretilebilir',
      'PLA atmosferdeki oksijeni tamamen yok eder',
    ],
    correctIndex: 1,
    solutionSteps: [
      'PLA gibi biyoplastikler uygun endüstriyel kompostlama koşullarında (55–60 °C, nem, mikroorganizma) hızla bozunur, ancak soğuk okyanus suyunda parçalanması çok yavaştır.',
      'Bu nedenle sürdürülebilir çözüm hiyerarşisinde önce tek kullanımlık tüketimi azaltma, yeniden kullanım, doğru atık toplama ve uygun koşullarda kompostlama birlikte uygulanmalıdır.',
    ],
  },
];

export const KIM_T3_EK_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'kim-t3-exam-q-ek1',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Karanlık Fermantasyon Verimi',
    difficulty: 'temel',
    question:
      'Evsel organik atıklardan karanlık fermantasyon ile yeşil hidrojen üretimi hakkında aşağıdakilerden hangisi yanlıştır?',
    options: [
      'Oksijensiz ortamda anaerobik bakteriler tarafından gerçekleştirilir',
      'Işık enerjisine doğrudan bağımlı olmadan gece-gündüz çalışabilir',
      'Organik atıkların değerlendirilmesiyle döngüsel ekonomiye katkı sağlar',
      'Ürün olarak açığa çıkan hidrojenin yanması yalnızca su buharı oluşturur',
      'Yüksek verim için reaktöre sürekli saf oksijen basılması gerekir',
    ],
    correctIndex: 4,
    solutionSteps: [
      'Karanlık fermantasyon anaerobik bir süreçtir; oksijen verilmesi hidrojen üreten enzimleri baskılar.',
      'Diğer tüm ifadeler karanlık fermantasyonun temel sürdürülebilirlik avantajlarıdır.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek2',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Yüzey Alanı / Hacim Yasası',
    difficulty: 'temel',
    question:
      'Kenar uzunluğu $100\\text{ nm}$ olan küp biçimli bir gümüş parçacığının $A/V$ oranı $r_1$, kenar uzunluğu $25\\text{ nm}$ olan küpün $A/V$ oranı $r_2$\'dir. $\\frac{r_2}{r_1}$ oranı kaçtır?',
    options: ['0,25', '2', '4', '16', '64'],
    correctIndex: 2,
    solutionSteps: [
      'Küp biçimli bir parçacık için yüzey alanı / hacim oranı $A/V = \\frac{6a^2}{a^3} = \\frac{6}{a}$ bağıntısıyla kenar uzunluğuna ters orantılıdır.',
      'Oranlandığında $\\frac{r_2}{r_1} = \\frac{6/25}{6/100} = \\frac{100}{25} = 4$ bulunur.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek3',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Mikroplastik Sınıflandırması',
    difficulty: 'temel',
    question:
      'Aşağıdaki boyut-sınıf eşleştirmelerinden hangisi doğrudur?',
    options: [
      '12 cm plastik şişe kapağı → Nanoplastik',
      '2 mm denizde ufalanmış polietilen parçası → İkincil mikroplastik',
      '50 nm polistiren parçacığı → Makroplastik',
      '8 mm balık ağı ipi → Nanoplastik',
      '300 nm parçacık → Makroplastik',
    ],
    correctIndex: 1,
    solutionSteps: [
      '2 mm (< 5 mm) boyutundaki parçalanmış plastik parçası ikincil mikroplastik tanımına tam olarak uyar.',
      '5 mm üstü makroplastik, 1 µm (veya 100 nm) altı nanoplastiktir.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek4',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Stokiyometri ve Gaz Hacmi',
    difficulty: 'orta',
    question:
      'Asetik asit yoluna göre ($\\text{C}_6\\text{H}_{12}\\text{O}_6 + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{CH}_3\\text{COOH} + 2\\text{CO}_2 + 4\\text{H}_2$) 45 g glikozdan ($M_A = 180\\text{ g/mol}$) %80 verimle elde edilen yeşil hidrojen gazı NŞA\'da kaç litre hacim kaplar?',
    options: ['8,96', '17,92', '22,4', '35,84', '44,8'],
    correctIndex: 1,
    solutionSteps: [
      '$n(\\text{glikoz}) = \\frac{45}{180} = 0{,}25\\text{ mol}$.',
      'Kuramsal $\\text{H}_2$: $0{,}25 \\times 4 = 1\\text{ mol}$.',
      '%80 verimle: $n(\\text{H}_2) = 0{,}8\\text{ mol} \\implies V = 0{,}8 \\times 22{,}4 = 17{,}92\\text{ L}$.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek5',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nanokatalizör Etkinliği',
    difficulty: 'orta',
    question:
      'Platin (Pt) çok pahalı bir katalizör olmasına rağmen hidrojen yakıt hücrelerinde nanoboyutlu (2–5 nm) parçacıklar halinde karbon destek üzerine dağıtıldığında kullanılan platin kütlesi %90\'a varan oranda azaltılabilmektedir. Bu kazanımın temel fizikokimyasal nedeni nedir?',
    options: [
      'Platinin nanoboyutta radyoaktif elemente dönüşmesi',
      'Yüzey alanı / hacim oranının dev ölçüde artmasıyla birim kütle başına aktif yüzey atomu sayısının çok yükselmesi',
      'Platinin yoğunluğunun sıfıra düşmesi',
      'Yakıt hücresinde artık hidrojen gerekmemesi',
      'Nanoboyutta platinin suya dönüşmesi',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Katalizör tepkimeleri yalnızca yüzeyde gerçekleşir; makro kütledeki iç atomlar tepkimeye katılmaz.',
      'Nanoboyuta inildiğinde atomların büyük kısmı yüzeyde yer alır ve çok daha az platinle aynı elektrokimyasal etkinlik elde edilir.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek6',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Deney Verisi Yorumlama',
    difficulty: 'orta',
    question:
      'Bir araştırma ekibi aynı kıyıdan aldığı üç farklı örnekteki ortalama mikroplastik sayısını şöyle ölçmüştür: Yüzey suyu 4 parçacık/L, Midye dokusu 18 parçacık/g, Avcı balık sindirim sistemi 65 parçacık/birey. Ayrıca parçacıkların %72\'sinin polyester ve naylon lif olduğu belirlenmiştir. Bu verilerden aşağıdaki sonuçlardan hangisine ulaşılamaz?',
    options: [
      'Bölgedeki mikroplastik kirliliğinde sentetik tekstil lifleri baskın paya sahiptir',
      'Suyu süzerek beslenen midyelerde mikroplastik birikimi gerçekleşmektedir',
      'Mikroplastikler kıyı besin ağına dahil olmuştur',
      'Bölgedeki tüm mikroplastikler yalnızca kozmetik mikroboncuklardan kaynaklanmaktadır',
      'Çamaşır makinesi mikrofiber filtreleri bölgedeki kirliliği azaltmada etkili bir strateji olabilir',
    ],
    correctIndex: 3,
    solutionSteps: [
      'Ölçülen parçacıkların %72\'si polyester ve naylon lif (tekstil kaynaklı) olduğundan "yalnızca kozmetik mikroboncuklardan kaynaklanır" yargısı verilerle çelişir.',
      'Diğer seçenekler deney verileriyle doğrudan uyumludur.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek7',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Hidrojen Enerji Karşılaştırması',
    difficulty: 'orta',
    question:
      'Aşağıdaki tabloda üç yakıtın yaklaşık kütle başı ısıl değerleri verilmiştir: Hidrojen = 120 MJ/kg, Doğal gaz (metan) = 50 MJ/kg, Benzin = 44 MJ/kg. 220 MJ enerji üretmek için gereken yakıt kütleleri karşılaştırıldığında en az kütleli yakıt ve yaklaşık kütlesi hangisidir? (Hidrojen için 120 MJ/kg alınacaktır.)',
    options: [
      'Benzin — 5,0 kg',
      'Doğal gaz — 4,4 kg',
      'Hidrojen — 1,83 kg',
      'Hidrojen — 5,0 kg',
      'Benzin — 1,83 kg',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Gereken kütleler: Benzin $220 / 44 = 5{,}0\\text{ kg}$; Doğal gaz $220 / 50 = 4{,}4\\text{ kg}$; Hidrojen $220 / 120 \\approx 1{,}83\\text{ kg}$.',
      'Hidrojen en yüksek kütle başı enerji yoğunluğuna sahiptir.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek8',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nanomalzeme-Uygulama Eşleştirme',
    difficulty: 'orta',
    question:
      'Aşağıdaki nanomalzeme — kullanım alanı eşleştirmelerinden hangisi yanlıştır?',
    options: [
      'Gümüş nanoparçacık (AgNP) → Antibakteriyel yara örtüleri ve tıbbi kaplamalar',
      'Grafen / Karbon nanotüp → Yüksek mekanik dayanımlı hafif kompozitler ve iletken elektrotlar',
      'Titanyum dioksit ($\\text{TiO}_2$) nanoparçacık → UV korumalı güneş kremi ve fotokatalitik cam kaplama',
      'Nanogözenekli membran → Tuzlu veya kirli sulardan iyon ve mikroplastik giderimi',
      'Nanoplastik atıklar → İçme suyunu besleyici hale getirmek için doğrudan suya eklenmesi',
    ],
    correctIndex: 4,
    solutionSteps: [
      'Nanoplastikler faydalı bir katkı değil, biyolojik bariyerleri aşabilen zararlı bir çevre kirleticisidir.',
      'Diğer dört eşleştirme nanoteknolojinin yerleşik uygulama alanlarıdır.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek9',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Fotodegradasyon ve Parçalanma',
    difficulty: 'orta',
    question:
      'Kumsalda uzun süre güneş ışığına ve dalgalara maruz kalan bir polietilen şişe zamanla kırılganlaşıp milimetrenin altındaki binlerce parçaya ayrılır. Bu süreç için aşağıdakilerden hangisi doğrudur?',
    options: [
      'Plastik molekülleri tamamen mineralleşip zararsız tuza dönüşmüştür',
      'Toplam plastik yüzey alanı arttığından çevredeki toksik maddeleri adsorbe etme kapasitesi artar',
      'Parçacıklar büyüdüğü için canlıların yutma riski sıfırlanır',
      'Bu olay yalnızca karanlık ve donmuş ortamlarda gerçekleşir',
      'Süreç sonunda oluşan parçalar birincil mikroplastik olarak adlandırılır',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Büyük plastik parçalandıkça aynı kütlenin toplam yüzey alanı hızla büyür; bu da sudaki kalıcı organik kirleticilerin ve ağır metallerin yüzeye tutunmasını artırır.',
      'Ayrıca parçalar küçüldükçe planktondan balıklara kadar daha geniş bir canlı grubunca yutulabilir hale gelir.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek10',
    topicId: 'kim-t3-k1',
    subtopicTag: 'pH-Verim Grafiği Yorumlama',
    difficulty: 'ileri',
    question:
      'Bir karanlık fermantasyon deneyinde başlangıç pH değeri 4,0 – 8,0 arasında değiştirilerek üretilen $\\text{H}_2$ hacmi ölçülüyor: pH 4,0\'te 120 mL, pH 5,0\'te 480 mL, pH 5,8\'de 820 mL, pH 7,0\'de 390 mL (yüksek $\\text{CH}_4$ gözlenmiş), pH 8,0\'de 110 mL. pH 7,0\'de hidrojen veriminin düşüp metan ($\\text{CH}_4$) oluşumunun artmasının en olası bilimsel açıklaması nedir?',
    options: [
      'pH 7,0\'de suyun kaynaması',
      'Nötr pH civarında metanojen bakterilerin etkinleşerek üretilen $\\text{H}_2$\'yi metana dönüştürmesi',
      'pH 7,0\'de glikozun tamamen buharlaşması',
      'Hidrojen gazının nötr suda tamamen katılaşması',
      'Asetik asidin pH 7,0\'de oksijen gazına dönüşmesi',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Metanojenler nötr pH (6,8–7,5) aralığında en aktiftir ve $\\text{CO}_2 + 4\\text{H}_2 \\rightarrow \\text{CH}_4 + 2\\text{H}_2\\text{O}$ tepkimesiyle üretilen hidrojeni tüketir.',
      'Hafif asidik pH (~5,5–6,0) metanojenleri baskılayarak hidrojen verimini maksimize eder.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek11',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Nanoteknoloji ve Mikroplastik Kesişimi',
    difficulty: 'ileri',
    question:
      'Atık su arıtma tesislerinde mikroplastik ve nanoplastikleri sudan uzaklaştırmak için manyetik demir oksit ($\\text{Fe}_3\\text{O}_4$) nanoparçacıkları kullanılmaktadır. Parçacıklar plastik yüzeyine tutunduktan sonra dış manyetik alanla sudan toplanır. Bu teknolojinin sürdürülebilir olması için hangi tasarım ölçütü zorunludur?',
    options: [
      'Manyetik nanoparçacıkların her kullanımdan sonra akarsuya bırakılması',
      'Nanoparçacıkların sudan %100\'e yakın geri kazanılıp yeniden kullanılabilmesi ve toksik kaplama içermemesi',
      'Yalnızca makro boyutlu cam şişelerin toplanması',
      'Suyun pH\'ının 1\'e düşürülmesi',
      'Arıtma sırasında suya ekstra mikroplastik eklenmesi',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Bir çevre kirliliğini (mikroplastik) temizlerken başka bir kirlilik (serbest nanoparçacık salımı) oluşturmamak yeşil kimyanın temel ilkesidir.',
      'Yüksek geri kazanım, yeniden kullanılabilirlik ve biyolojik uyumluluk zorunludur.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek12',
    topicId: 'kim-t3-k3',
    subtopicTag: 'Trofik Düzey Karşılaştırması',
    difficulty: 'ileri',
    question:
      'Aşağıdaki canlı gruplarından hangisi aynı kirlenmiş deniz ekosisteminde birim doku kütlesi başına kalıcı organik kirletici (POP) taşıyan mikroplastik etkisine biyomagnifikasyon nedeniyle en yüksek düzeyde maruz kalır?',
    options: [
      'Fitoplankton (üretici)',
      'Zooplankton (birincil tüketici)',
      'Hamsi (ikincil tüketici)',
      'Palamut (üçüncül tüketici)',
      'Kılıç balığı / Orkinos (tepe avcı)',
    ],
    correctIndex: 4,
    solutionSteps: [
      'Biyomagnifikasyon nedeniyle kalıcı organik kirleticiler besin zincirinin her bir üst basamağında canlı dokularında yoğunlaşır.',
      'Besin piramidinin en üstündeki uzun ömürlü tepe avcılar (kılıç balığı, orkinos) alt basamaklardan gelen kirletici yükünü en yüksek derişimde biriktirir.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek13',
    topicId: 'kim-t3-k2',
    subtopicTag: 'Büyükten Küçüğe vs Küçükten Büyüğe Üretim',
    difficulty: 'ileri',
    question:
      'Nanomalzeme sentezinde iki temel yaklaşım vardır: "Yukarıdan aşağıya" (top-down: makro malzemenin öğütme/litografi ile küçültülmesi) ve "Aşağıdan yukarıya" (bottom-up: atom veya moleküllerin kimyasal kendiliğinden düzenlenme ile birleştirilmesi). Sürdürülebilir yeşil kimya açısından aşağıdan yukarıya (bottom-up) yönteminin başlıca üstünlüğü nedir?',
    options: [
      'Çok daha fazla katı atık ve enerji kaybı oluşturması',
      'Daha az malzeme israfı ile atomik düzeyde kontrollü, tekdüze boyutlu nanoyapılar üretilebilmesi',
      'Yalnızca çekiçle kırma işlemine dayanması',
      'Nanoboyuta hiç ulaşamaması',
      'Sadece radyoaktif elementlerde çalışması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Yukarıdan aşağıya yöntemde makro kütlenin yontulması malzeme kaybına ve yüzey kusurlarına yol açabilir.',
      'Aşağıdan yukarıya kimyasal sentez ise molekülleri hedef yapıda birleştirerek atom ekonomisini artırır ve daha tekdüze nanoyapılar üretir.',
    ],
  },
  {
    id: 'kim-t3-exam-q-ek14',
    topicId: 'kim-t3-k1',
    subtopicTag: 'Bütüncül Sürdürülebilirlik Değerlendirmesi',
    difficulty: 'ileri',
    question:
      '11. Sınıf Kimya Sürdürülebilirlik teması kapsamında ele alınan üç ana başlık (yeşil hidrojen, nanoteknoloji, mikroplastik kirliliği) birlikte düşünüldüğünde aşağıdaki sentez yargılarından hangisi en doğrudur?',
    options: [
      'Yeni teknolojiler her zaman sıfır risklidir; çevresel izlemeye gerek yoktur',
      'Kimya bilimi yalnızca yeni malzeme üretmekle değil, bu malzemelerin enerji verimliliğini, toksisitesini ve yaşam döngüsü sonundaki çevresel kaderini yönetmekle de sorumludur',
      'Plastik kullanımı tamamen yasaklanmadan hiçbir bilimsel araştırma yapılamaz',
      'Hidrojen yalnızca laboratuvar deneylerinde kullanılan teorik bir gazdır',
      'Nanoparçacıklar büyük cisimlerle birebir aynı kimyasal özelliklere sahiptir',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Yeşil hidrojen temiz enerji dönüşümünü, nanoteknoloji verimli malzeme/katalizör tasarımını, mikroplastik analizi ise kirlilik önleme sorumluluğunu temsil eder.',
      'Sürdürülebilir kimya, yeni ürünlerin yalnızca faydasını değil tüm yaşam döngüsü boyunca enerji, sağlık ve çevre etkilerini birlikte değerlendirir.',
    ],
  },
];

export const KIM_T3_EK_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'kim-t3-par-ek1',
    letter: 'Ç',
    prompt:
      'Atıkların geri kazanılarak yeni hammaddeye dönüştürülmesi ve doğaya zarar verilmemesi esasına dayanan "çevreci" ekonomik yaklaşım (döngüsel ekonominin temel odağı: ... dostu).',
    acceptedAnswers: ['Çevre', 'Çevreci', 'Çevre dostu'],
    explanation:
      'Çevre odaklı yeşil kimya, kirliliği oluştuktan sonra temizlemek yerine kaynağında önlemeyi hedefler.',
  },
  {
    id: 'kim-t3-par-ek2',
    letter: 'E',
    prompt:
      'Güneş veya rüzgâr enerjisi kullanılarak elektrik akımıyla suyun hidrojen ve oksijen gazlarına ayrıştırılması yöntemi.',
    acceptedAnswers: ['Elektroliz', 'Su elektrolizi'],
    explanation:
      'Yenilenebilir elektrikle yapılan su elektrolizi sıfır karbonlu yeşil hidrojen üretim yöntemidir.',
  },
  {
    id: 'kim-t3-par-ek3',
    letter: 'G',
    prompt:
      'Tek atom kalınlığında altıgen karbon ağından oluşan, olağanüstü mekanik dayanıma ve elektrik iletkenliğine sahip iki boyutlu nanomalzeme.',
    acceptedAnswers: ['Grafen'],
    explanation:
      'Grafen yüksek yüzey alanı ve iletkenliği sayesinde batarya, sensör ve su arıtma membranlarında kullanılır.',
  },
  {
    id: 'kim-t3-par-ek4',
    letter: 'H',
    prompt:
      'Suyu iten, apolar özellikte olduğu için sudaki kalıcı organik kirleticileri yüzeyine tutabilen mikroplastik yüzey karakteri.',
    acceptedAnswers: ['Hidrofobik', 'Hidrofob'],
    explanation:
      'Mikroplastiklerin hidrofobik yüzeyleri pestisit ve ağır metalleri adsorbe ederek canlılara taşır.',
  },
  {
    id: 'kim-t3-par-ek5',
    letter: 'O',
    prompt:
      'Karanlık fermantasyon reaktöründe bulunmaması gereken, varlığında hidrojenaz enzimlerini inhibe eden atmosfer gazı.',
    acceptedAnswers: ['Oksijen'],
    explanation:
      'Karanlık fermantasyon anaerobik (oksijensiz) ortamda yürütülür; oksijen hidrojen verimini düşürür.',
  },
  {
    id: 'kim-t3-par-ek6',
    letter: 'Ö',
    prompt:
      'Aşı çamurundaki metanojenleri etkisizleştirip hidrojen üreten sporlu bakterileri seçmek için fermantasyon öncesi uygulanan ısıl veya asidik işlem.',
    acceptedAnswers: ['Ön işlem', 'Önişlem', 'Isıl ön işlem'],
    explanation:
      'Isıl ön işlem hidrojen tüketen metanojenleri baskılayarak biyohidrojen verimini artırır.',
  },
  {
    id: 'kim-t3-par-ek7',
    letter: 'P',
    prompt:
      'Çok sayıda küçük monomerin kovalent bağlarla birleşmesiyle oluşan, plastiklerin temel yapı taşını oluşturan dev molekül.',
    acceptedAnswers: ['Polimer'],
    explanation:
      'Polietilen, polipropilen ve PET yaygın sentetik polimerlerdir; PLA ise biyobozunur bir polimerdir.',
  },
  {
    id: 'kim-t3-par-ek8',
    letter: 'T',
    prompt:
      'Nanoparçacıkların veya mikroplastiklerin canlı hücre ve ekosistemler üzerinde oluşturabileceği zehirli etki düzeyi.',
    acceptedAnswers: ['Toksisite', 'Nanotoksisite'],
    explanation:
      'Nanomalzemelerin güvenli kullanımı için nanotoksisite ve ekotoksisite testleri zorunludur.',
  },
  {
    id: 'kim-t3-par-ek9',
    letter: 'U',
    prompt:
      'Güneş ışığının plastikleri kırılganlaştırıp ikincil mikroplastiklere parçalamasına (fotodegradasyon) yol açan morötesi ışınım kısaltması.',
    acceptedAnswers: ['UV', 'Ultraviyole', 'UV ışını'],
    explanation:
      'UV ışınları polimer zincirlerindeki bağları kırarak büyük plastiklerin mikroplastiğe ufalanmasını hızlandırır.',
  },
  {
    id: 'kim-t3-par-ek10',
    letter: 'Z',
    prompt:
      'Sucul ekosistemde fitoplanktonla beslenip mikroplastikleri küçük balıklara aktaran birincil tüketici mikroskobik canlı grubu.',
    acceptedAnswers: ['Zooplankton'],
    explanation:
      'Zooplankton mikroplastikleri besin sanarak yutar ve kirleticilerin besin zincirinde üst basamaklara geçmesine aracılık eder.',
  },
];

export const KIM_T3_EK_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'kim-t3-match-ek1',
    concept: 'Asetik asit yolağı (karanlık fermantasyon)',
    definition: '1 mol glikozdan kuramsal olarak en fazla 4 mol H₂ üretir.',
  },
  {
    id: 'kim-t3-match-ek2',
    concept: 'Bütirik asit yolağı (karanlık fermantasyon)',
    definition: '1 mol glikozdan kuramsal olarak 2 mol H₂ üretir.',
  },
  {
    id: 'kim-t3-match-ek3',
    concept: 'Metanojenlerin ısıl ön işlemle baskılanması',
    definition: 'Üretilen H₂ gazının metana dönüştürülerek kaybedilmesini önler.',
  },
  {
    id: 'kim-t3-match-ek4',
    concept: 'Küp parçacıkta A/V = 6/a',
    definition: 'Boyut 10 kat küçüldüğünde toplam yüzey alanı 10 katına çıkar.',
  },
  {
    id: 'kim-t3-match-ek5',
    concept: 'TiO₂ nanoparçacık kaplama',
    definition: 'UV ışığı altında fotokatalitik kendi kendini temizleyen yüzey sağlar.',
  },
  {
    id: 'kim-t3-match-ek6',
    concept: 'Gümüş nanoparçacık (AgNP)',
    definition: 'Tıbbi malzemelerde güçlü antibakteriyel etki sunar, atık suya sızması risklidir.',
  },
  {
    id: 'kim-t3-match-ek7',
    concept: 'Birincil mikroplastik',
    definition: 'Kozmetik mikroboncuklar ve endüstriyel ham madde plastik peletleri.',
  },
  {
    id: 'kim-t3-match-ek8',
    concept: 'İkincil mikroplastik',
    definition: 'Büyük plastiklerin UV ışığı ve dalga aşınmasıyla 5 mm altına parçalanması.',
  },
  {
    id: 'kim-t3-match-ek9',
    concept: 'Biyomagnifikasyon (Biyobüyüme)',
    definition: 'Besin zincirinin üst trofik basamaklarına çıkıldıkça kirletici derişiminin katlanarak artması.',
  },
];
