import type { TopicContentData } from '../../curriculum-index';

const SOLUNUM_PH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 270" width="100%" role="img" aria-label="Doku ve alveol kılcallarında CO2 taşınması, bikarbonat tampon sistemi ve kan pH dengesinin omurilik soğanı kontrolü">
  <rect x="0" y="0" width="640" height="270" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Karbondioksit Taşınımı (Bikarbonat Sistemi) ve Kan pH Düzenlemesi</text>

  <!-- Sol Panel: Doku Kılcalları -->
  <rect x="20" y="42" width="286" height="162" rx="10" fill="#fff7ed" stroke="#f97316" stroke-width="1.6"/>
  <text x="163" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">1. Doku Kılcalları (CO2 Yüksek)</text>
  <rect x="34" y="74" width="258" height="34" rx="8" fill="#ffffff" stroke="#fdba74"/>
  <text x="163" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">CO2 + H2O → H2CO3 → H+ + HCO3-</text>
  <text x="163" y="124" text-anchor="middle" font-size="10" fill="#7c2d12">• Tepkime alyuvarda Karbonik Anhidraz ile olur</text>
  <text x="163" y="142" text-anchor="middle" font-size="10" fill="#7c2d12">• HCO3- (bikarbonat) plazmaya çıkar (~%70)</text>
  <text x="163" y="160" text-anchor="middle" font-size="10" fill="#7c2d12">• H+ hemoglobine bağlanır (HbH), pH korunur</text>
  <text x="163" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">Bohr Etkisi: pH düşüşü Hb’den O2 bırakır</text>

  <!-- Sağ Panel: Alveol Kılcalları -->
  <rect x="334" y="42" width="286" height="162" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>
  <text x="477" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">2. Alveol Kılcalları (O2 Yüksek)</text>
  <rect x="348" y="74" width="258" height="34" rx="8" fill="#ffffff" stroke="#6ee7b7"/>
  <text x="477" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">H+ + HCO3- → H2CO3 → CO2 + H2O</text>
  <text x="477" y="124" text-anchor="middle" font-size="10" fill="#064e3b">• Plazmadaki HCO3- tekrar alyuvara girer</text>
  <text x="477" y="142" text-anchor="middle" font-size="10" fill="#064e3b">• H+ ve HCO3- birleşip CO2 ve H2O’ya dönüşür</text>
  <text x="477" y="160" text-anchor="middle" font-size="10" fill="#064e3b">• CO2 difüzyonla alveole geçip solukla atılır</text>
  <text x="477" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">Hb + O2 → HbO2 (Oksihemoglobin oluşur)</text>

  <!-- Alt Şerit: Solunum Kontrolü -->
  <rect x="20" y="216" width="600" height="40" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="320" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Solunum Hızı Kontrolü: Kanda CO2 Artışı → H+ Artar (pH Düşer)</text>
  <text x="320" y="248" text-anchor="middle" font-size="10" fill="#1d4ed8">Omurilik Soğanı ve Pons uyarılır → Diyafram ve kaburga kasları hızlanır → CO2 atılıp pH 7,4’e döner</text>
</svg>`;

const BOHR_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 205" width="100%" role="img" aria-label="Normal kan pH 7,4 ve egzersiz pH 7,2 eğrileriyle hemoglobinin oksijen doygunluğu Bohr etkisi grafiği">
  <rect x="0" y="0" width="580" height="205" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Kan pH Değerine Göre Hemoglobinin O2 Doygunluğu (Bohr Etkisi)</text>

  <line x1="74" y1="36" x2="74" y2="168" stroke="#334155" stroke-width="2"/>
  <line x1="74" y1="168" x2="540" y2="168" stroke="#334155" stroke-width="2"/>
  <text x="24" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" transform="rotate(-90 24 102)">Hb O2 Doygunluğu (%)</text>
  <text x="308" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Oksijen Kısmi Basıncı (PO2 - mmHg)</text>

  <!-- Y ekseni işaretleri -->
  <text x="66" y="48" text-anchor="end" font-size="9.5" fill="#334155">100</text>
  <text x="66" y="108" text-anchor="end" font-size="9.5" fill="#334155">50</text>
  <text x="66" y="168" text-anchor="end" font-size="9.5" fill="#334155">0</text>

  <!-- pH 7.4 (dinlenme - üst/sol eğri) -->
  <path d="M 76 166 Q 130 156 175 104 Q 230 56 320 48 L 526 45" fill="none" stroke="#059669" stroke-width="3"/>
  <text x="88" y="58" font-size="10.5" font-weight="700" fill="#047857">pH = 7,4 (Dinlenme)</text>

  <!-- pH 7.2 (egzersiz - sağa kaymış eğri) -->
  <path d="M 76 166 Q 165 160 225 114 Q 285 68 380 54 L 526 48" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/>
  <text x="335" y="106" font-size="10.5" font-weight="700" fill="#b91c1c">pH = 7,2 (Aktif Doku)</text>

  <!-- PO2 = 40 mmHg dikey çizgi -->
  <line x1="210" y1="42" x2="210" y2="168" stroke="#64748b" stroke-dasharray="4 4"/>
  <text x="210" y="180" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">40 mmHg (Doku)</text>
</svg>`;

export const BIYO_T2_K4_CONTENT: TopicContentData = {
  id: 'biyo-t2-k4',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t2-k4-b1',
      type: 'text',
      title: '1. Soluk Alıp Verme Mekaniği ve Alveollerin Yapısal Uyumu',
      paragraphs: [
        'Hücrelerimizde ATP üretimi için gerekli oksijenin ($O_2$) dış ortamdan alınması ve hücresel solunum sonucu oluşan asidik karbondioksitin ($CO_2$) dışarı atılması solunum sistemiyle sağlanır. Bu süreç yalnızca gaz alışverişi değil, aynı zamanda kanın asit-baz (pH = 7,35–7,45) dengesinin korunmasında da başrol oynar.',
        'Soluk alma aktif ve enerji (ATP) gerektiren bir süreçtir: Diyafram kası kasılıp düzleşir, kaburgalar arası dış kaslar kasılır, göğüs kafesi hacmi artar, akciğer iç basıncı atmosfer basıncının altına düşer ve hava akciğerlere dolar. Dinlenme hâlinde soluk verme ise çoğunlukla pasif geri yaylanmadır: Diyafram gevşeyip kubbeleşir, kaburga kasları gevşer, göğüs hacmi daralır, iç basınç atmosfer basıncını aşar ve hava dışarı çıkar.',
        'Gaz değişiminin gerçekleştiği mikroskobik hava kesecikleri olan alveoller, tek katlı yassı epitelden oluşur ve yoğun kılcal damar ağıyla sarılıdır. Alveol iç yüzeyinden salgılanan lipoprotein yapılı sürfaktan maddesi, su moleküllerinin yüzey gerilimini düşürerek soluk vermede alveollerin birbirine yapışıp sönmesini önler ve su kaybını azaltır.',
      ],
    },
    {
      id: 'biyo-t2-k4-b2',
      type: 'table',
      title: 'Soluk Alma ve Soluk Verme Süreçlerinin Karşılaştırılması',
      headers: ['Fizyolojik Değişken', 'Soluk Alma (İnspirasyon)', 'Soluk Verme (Ekspirasyon)'],
      rows: [
        ['Diyafram kası', 'Kasılır ve aşağı doğru düzleşir', 'Gevşer ve yukarı doğru kubbeleşir'],
        ['Kaburgalar arası kaslar', 'Kasılır (kaburgalar yukarı-dışa hareket eder)', 'Gevşer (kaburgalar aşağı-içe iner)'],
        ['Göğüs boşluğu hacmi', 'Artar', 'Azalır'],
        ['Akciğer iç basıncı', 'Azalır (atmosfer basıncından düşük)', 'Artar (atmosfer basıncından yüksek)'],
        ['Karın boşluğu hacmi ve basıncı', 'Hacim azalır, basınç artar', 'Hacim artar, basınç azalır'],
      ],
    },
    {
      id: 'biyo-t2-k4-b3',
      type: 'text',
      title: '2. Solunum Gazlarının Taşınması, Kan pH Tamponu ve Bohr Etkisi',
      paragraphs: [
        'Oksijenin yaklaşık %98’i alyuvarlardaki demirli solunum pigmenti olan hemoglobin ile tersinir bağlanarak oksihemoglobin ($HbO_2$) şeklinde, kalan %2’si ise kan plazmasında çözünmüş olarak taşınır. Karbondioksit ise üç yolla taşınır: yaklaşık %70’i plazmada bikarbonat iyonu ($HCO_3^-$) hâlinde, %23’ü hemoglobine bağlı karbaminohemoglobin ($HbCO_2$) hâlinde ve %7’si plazmada çözünmüş olarak.',
        'Doku kılcallarında alyuvarlara giren $CO_2$, karbonik anhidraz enziminin katalizörlüğünde suyla birleşip karbonik asit ($H_2CO_3$) oluşturur; bu asit hızla $H^+$ ve $HCO_3^-$ iyonlarına ayrışır. Bikarbonat plazmaya çıkarak kanın en güçlü pH tampon sistemini oluştururken, serbest $H^+$ iyonları hemoglobine bağlanarak kanın aşırı asitleşmesini engeller. Alveol kılcallarında tüm tepkimeler tersine işler ve açığa çıkan $CO_2$ difüzyonla dışarı atılır.',
        'Aktif çalışan kas dokularında yoğun $CO_2$ üretimi kan pH’ını hafifçe düşürür (ör. $7{,}4 \\to 7{,}2$). Bu pH düşüşü hemoglobinin $O_2$’ye olan ilgisini azaltarak oksijeni aktif dokulara çok daha kolay bırakmasını sağlar; bu uyuma Bohr etkisi denir.',
      ],
    },
    {
      id: 'biyo-t2-k4-b4',
      type: 'formula',
      title: 'Kanda Karbondioksit – Bikarbonat Tampon Dengesi',
      latex: '\\mathrm{CO_2 + H_2O \\xrightleftharpoons{\\text{Karbonik Anhidraz}} H_2CO_3 \\rightleftharpoons H^+ + HCO_3^-}',
      displayMode: true,
      description:
        'Doku kılcallarında tepkime sağa doğru ilerleyerek CO2’yi bikarbonat şeklinde taşır; alveol kılcallarında ise sola doğru ilerleyerek CO2’nin solukla dışarı atılmasını sağlar.',
      variables: [
        { symbol: 'H_2CO_3', meaning: 'Karbonik asit (alyuvar içinde hızla ayrışır)' },
        { symbol: 'HCO_3^-', meaning: 'Bikarbonat iyonu (kan plazmasının temel pH tamponu)' },
        { symbol: 'H^+', meaning: 'Hidrojen iyonu (artışı kan pH’ını düşürür, hemoglobine bağlanarak tamponlanır)' },
      ],
    },
    {
      id: 'biyo-t2-k4-b5',
      type: 'visual',
      title: 'Doku ve Alveol Kılcallarında Gaz Taşınımı ve Kan pH Kontrolü',
      description:
        'Doku kılcallarında alyuvar içinde karbonik anhidraz enzimiyle oluşan bikarbonat (HCO3-) plazmaya geçerken, H+ hemoglobine bağlanır. Alveol kılcallarında tepkime tersine döner ve CO2 dışarı atılır. Kanda CO2 birikip pH düştüğünde omurilik soğanı ve pons uyarılır, solunum hızlanarak fazla CO2 uzaklaştırılır.',
      svgMarkup: SOLUNUM_PH_SVG,
      caption: 'Şekil 2.4: Solunum sisteminin bikarbonat dengesi aracılığıyla kan pH homeostazisini sürdürmesi.',
    },
    {
      id: 'biyo-t2-k4-b6',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Solunum Hızını Artıran Asıl Uyaran Oksijen Azlığı Değil, CO2 Artışıdır!',
      content:
        'Koştuğumuzda veya nefesimizi tuttuğumuzda soluk alma dürtüsünü tetikleyen temel kimyasal uyaran kandaki oksijenin azalması DEĞİL, kandaki CO₂ derişiminin artması ve buna bağlı kan pH’ının düşmesidir (H⁺ artışı)! Omurilik soğanındaki ve aort/şah damarındaki kemoreseptörler pH düşüşüne aşırı duyarlıdır. Bu nedenle nefesinizi sonsuza kadar tutamazsınız; artan CO₂ kısa sürede omurilik soğanını zorunlu olarak ateşler.',
    },
    {
      id: 'biyo-t2-k4-b7',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Yüksek Rakımda Sporcu Kampı ve Karbonmonoksit Zehirlenmesi',
      content:
        'Atletler yarışmalardan önce yüksek rakımlı (ör. Erzurum Palandöken gibi) kamplara giderler; çünkü yükseklerde atmosferik O₂ kısmi basıncı düşüktür. Böbrekler buna yanıt olarak eritropoietin hormonu salgılar ve kemik iliği daha fazla alyuvar üreterek kanın oksijen taşıma kapasitesini artırır. Soba dumanındaki karbonmonoksit (CO) gazı ise hemoglobine oksijenden ~200 kat daha sıkı bağlandığı için O₂ taşınmasını engelleyerek ölümcül zehirlenmeye yol açar.',
    },
    {
      id: 'biyo-t2-k4-b8',
      type: 'simulation',
      simulationId: 'sim-biyo-solunum-ph',
      title: 'Solunum Hızı, CO2 ve Kan pH Dengesi Simülatörü',
      intro:
        'Aktivite düzeyini (Uyku / Yürüyüş / Koşu) ve rakımı değiştirerek diyafram hızını, bikarbonat dengesini ve canlı kan pH göstergesini analiz edin.',
    },
  ],
  questions: [
    {
      id: 'biyo-t2-k4-q1',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Soluk Alıp Verme Mekaniği',
      difficulty: 'temel',
      question:
        'Sağlıklı bir insanda normal soluk alma (inspirasyon) sırasında aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'Diyafram gevşer, kubbeleşir ve göğüs boşluğu hacmi azalır.',
        'Diyafram kasılır, düzleşir, göğüs boşluğu hacmi artar ve akciğer iç basıncı düşer.',
        'Kaburgalar arası kaslar gevşer ve akciğer iç basıncı atmosfer basıncının üzerine çıkar.',
        'Karın boşluğu hacmi artar ve karın iç basıncı sıfırlanır.',
        'Soluk alma tamamen pasiftir ve hiçbir kas ATP harcamaz.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Soluk alma sırasında diyafram kası kasılıp düzleşir, kaburgalar arası kaslar kasılır.',
        'Göğüs kafesinin hacmi büyüyünce akciğer iç basıncı atmosfer basıncının altına düşer ve hava içeri dolar.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k4-q2',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Alveol ve Sürfaktan',
      difficulty: 'temel',
      question:
        'Akciğer alveollerinin iç yüzeyinden salgılanan lipoprotein yapılı sürfaktan maddesinin temel homeostatik işlevi aşağıdakilerden hangisidir?',
      options: [
        'Hemoglobin sentezini hızlandırmak',
        'Yüzey gerilimini düşürerek soluk vermede alveollerin birbirine yapışıp çökmesini önlemek',
        'Karbondioksiti doğrudan glikoza dönüştürmek',
        'Diyafram kasının kasılmasını durdurmak',
        'Soluk borusundaki kıkırdak halkaları eritmek',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Alveol içindeki ince su tabakasının yüksek yüzey gerilimi, soluk vermede keseciklerin kapanmasına neden olabilir.',
        'Sürfaktan yüzey gerilimini azaltarak alveollerin açık kalmasını, kolay şişmesini ve su kaybının azalmasını sağlar.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k4-q3',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Solunum Kontrolü',
      difficulty: 'temel',
      question:
        'Tempolu koşuya başlayan bir bireyde soluk alıp verme hızının ve derinliğinin artmasını tetikleyen birincil fizyolojik uyaran ve bunu değerlendiren merkez hangisidir?',
      options: [
        'Kanda $O_2$ artışı – Beyincik',
        'Kanda $CO_2$ artışı ve kan pH’ının düşmesi – Omurilik soğanı ve pons',
        'Kanda glikoz artışı – Hipofiz bezi',
        'Kanda kalsiyum düşüşü – Orta beyin',
        'Kanda üre azalması – Talamus',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Egzersizde artan hücresel solunum kana bol CO2 verir; CO2 suyla karbonik asit oluşturarak H+ derişimini artırır ve kan pH’ını düşürür.',
        'Bu pH düşüşü omurilik soğanı ve ponstaki solunum merkezlerini uyararak solunumu hızlandırır. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k4-q4',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Gaz Taşınımı',
      difficulty: 'orta',
      question:
        'İnsan kanında hücresel solunum sonucu oluşan karbondioksitin ($CO_2$) en büyük bölümü (~%70) hangi biçimde ve nerede taşınarak akciğerlere ulaştırılır?',
      options: [
        'Alyuvarlarda karbaminohemoglobin ($HbCO_2$) şeklinde',
        'Kan plazmasında çözünmüş gaz ($CO_2$) şeklinde',
        'Kan plazmasında bikarbonat iyonu ($HCO_3^-$) şeklinde',
        'Akyuvarların çekirdeğinde karbonik asit şeklinde',
        'Lenf damarlarında üre molekülüne bağlı olarak',
      ],
      correctIndex: 2,
      solutionSteps: [
        'CO2 doku kılcallarında alyuvara girip karbonik anhidraz enzimiyle H+ ve HCO3- iyonlarına dönüşür.',
        'Oluşan bikarbonat (HCO3-) iyonları alyuvardan çıkıp KAN PLAZMASINDA akciğerlere taşınır; tüm CO2 taşınımının yaklaşık %70’i bu yolla olur.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k4-q5',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Bohr Etkisi',
      difficulty: 'orta',
      svgVisual: BOHR_SORU_SVG,
      question:
        'Grafikte dinlenme ($\\text{pH}=7{,}4$) ve yoğun egzersiz ($\\text{pH}=7{,}2$) durumlarında hemoglobinin oksijen doygunluğu (Bohr etkisi) gösterilmiştir. Buna göre doku kılcalındaki $P_{O_2} = 40\\text{ mmHg}$ düzeyinde pH’ın $7{,}4$’ten $7{,}2$’ye düşmesinin fizyolojik sonucu hangisidir?',
      options: [
        'Hemoglobinin oksijene ilgisi artar ve oksijeni dokulara bırakmaz.',
        'Hemoglobinin oksijen doygunluğu düşer; yani hemoglobin taşıdığı oksijenin daha büyük kısmını aktif kas dokusuna bırakır.',
        'Hemoglobin molekülü tamamen parçalanır ve oksijen taşıma yeteneği kalıcı olarak biter.',
        'Alyuvarlar pH düşüşünde oksijen yerine yalnızca azot bağlar.',
        'Alveollerde oksijen alımı tamamen durur.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Grafikte 40 mmHg dikey çizgisi izlendiğinde pH=7,2 eğrisinin (kırmızı) pH=7,4 eğrisinin (yeşil) belirgin biçimde altında olduğu görülür.',
        'Doygunluğun düşük olması, hemoglobinin O2’ye ilgisinin azaldığını ve aktif çalışan (asidik) kas dokusuna daha fazla O2 serbest bıraktığını gösterir (Bohr etkisi).',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k4-q6',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Doku ve Alveol Kılcalları',
      difficulty: 'orta',
      question:
        'Aşağıdaki kimyasal tepkimelerden hangisi alveol kılcallarından geçmekte olan alyuvarların içinde gerçekleşir?',
      options: [
        '$Hb + O_2 \\to HbO_2$ ve $H^+ + HCO_3^- \\to H_2CO_3 \\to CO_2 + H_2O$',
        '$HbO_2 \\to Hb + O_2$ ve $CO_2 + H_2O \\to H_2CO_3$',
        '$Hb + CO_2 \\to HbCO_2$ ve $H_2CO_3 \\to H^+ + HCO_3^-$',
        'Yalnızca glikozun laktik aside dönüşümü',
        'Amonyağın üreye dönüştürülmesi',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Alveol kılcallarında O2 derişimi yüksektir; bu nedenle hemoglobin oksijenle birleşerek oksihemoglobin (HbO2) oluşturur.',
        'Eş zamanlı olarak plazmadan alyuvara giren HCO3-, H+ ile birleşip H2CO3 üzerinden CO2 ve H2O’ya parçalanır ve CO2 alveole verilir.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k4-q7',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Karbonik Anhidraz',
      difficulty: 'orta',
      question:
        'Karbonik anhidraz enzimiyle ilgili;\nI. Alyuvar hücrelerinin içinde bulunur.\nII. Çift yönlü (tersinir) çalışarak hem doku hem alveol kılcallarında görev yapar.\nIII. $CO_2 + H_2O \\rightleftharpoons H_2CO_3$ tepkimesini hızlandırır.\nyargılarından hangileri doğrudur?',
      options: ['Yalnız I', 'I ve II', 'I ve III', 'II ve III', 'I, II ve III'],
      correctIndex: 4,
      solutionSteps: [
        'Karbonik anhidraz alyuvar sitoplazmasında yer alır (I doğru).',
        'Doku kılcallarında karbonik asit oluşumunu, alveol kılcallarında ise karbonik asidin CO2 ve H2O’ya yıkımını katalizler (II ve III doğru).',
        'Doğru cevap E şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k4-q8',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Yüksek Rakım Uyumu',
      difficulty: 'orta',
      question:
        'Deniz seviyesinde yaşayan bir sporcu 2500 metre rakımlı bir yaylaya kamp yapmaya gittiğinde birkaç hafta içinde kanında hangi homeostatik uyumun gelişmesi beklenir?',
      options: [
        'Alyuvar sayısının ve kan hemoglobin derişiminin artması',
        'Alyuvar sayısının yarıya düşerek kanın sulanması',
        'Diyafram kasının çalışmayı tamamen bırakması',
        'Karbonik anhidraz enziminin kalıcı olarak inhibe edilmesi',
        'Alveol yüzey alanının dörtte bire inmesi',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Yüksek rakımda atmosferik O2 kısmi basıncı düşük olduğu için dokulara giden O2 başlangıçta azalır.',
        'Böbreklerden salgılanan eritropoietin hormonu kırmızı kemik iliğini uyararak alyuvar ve hemoglobin üretimini artırır.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k4-q9',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Kan pH Dengesi',
      difficulty: 'ileri',
      question:
        'Panik atak sırasında çok hızlı ve derin soluk alıp veren (hiperventilasyon) bir bireyin kanından normalden fazla $CO_2$ dışarı atılmaktadır. Bu durumda bireyin kanında kısa sürede hangi değişimin ortaya çıkması beklenir?',
      options: [
        'Kanda $H^+$ derişimi artar ve kan aşırı asitleşir (asidoz).',
        'Kanda $H^+$ derişimi azalır ve kan pH’ı normalin üzerine çıkar (solunumsal alkaloz).',
        'Hemoglobin oksijeni tamamen bırakıp karbonmonoksit üretir.',
        'Böbrekler acilen kandan tüm bikarbonatı geri emer.',
        'Kan pH’ı $CO_2$ düzeyinden tamamen bağımsız olduğu için değişmez.',
      ],
      correctIndex: 1,
      solutionSteps: [
        '$CO_2 + H_2O \\rightleftharpoons H^+ + HCO_3^-$ dengesine göre aşırı solunumla $CO_2$ hızla atılırsa tepkime sola kayar.',
        'Tepkimenin sola kayması ortamdaki serbest $H^+$ iyonlarını tüketir; $H^+$ azaldıkça kan pH’ı yükselir (bazikleşme / solunumsal alkaloz) ve baş dönmesi-karıncalanma gelişebilir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k4-q10',
      topicId: 'biyo-t2-k4',
      subtopicTag: 'Hemoglobin ve Zehirlenme',
      difficulty: 'ileri',
      question:
        'Doğal gaz veya soba kaynaklı karbonmonoksit (CO) gazının çok düşük derişimlerde bile kısa sürede bilinç kaybına ve ölüme yol açmasının temel biyokimyasal nedeni nedir?',
      options: [
        'CO gazının alveollerdeki sürfaktanı anında dondurması',
        'CO’nun hemoglobine oksijenden yüzlerce kat daha güçlü ve neredeyse geri dönüşsüz bağlanarak doku hücrelerini oksijensiz bırakması',
        'CO’nun omurilik soğanındaki sinir hücrelerini fiziksel olarak eritmesi',
        'CO’nun kan plazmasındaki glikozu alkole fermente etmesi',
        'CO’nun diyafram kasında aşırı kalsiyum depolanmasına yol açması',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Hemoglobin, karbonmonoksit (CO) gazına oksijenden yaklaşık 200–250 kat daha yüksek ilgi gösterir ve karboksihemoglobin (HbCO) oluşturur.',
        'Hemoglobin bağlanma bölgeleri CO ile işgal edildiğinden dokulara (özellikle beyne ve kalbe) yeterli O2 taşınamaz ve hücresel solunum durur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t2-k4-m1',
      concept: 'Bikarbonat (HCO3-)',
      definition: 'Kandaki CO2’nin ~%70’inin taşındığı ve kan pH’ını dengeleyen temel plazma tampon iyonu.',
    },
    {
      id: 'biyo-t2-k4-m2',
      concept: 'Bohr Etkisi',
      definition: 'Aktif dokularda CO2 artıp kan pH’ı düştüğünde hemoglobinin O2’ye ilgisinin azalarak oksijeni bırakması.',
    },
    {
      id: 'biyo-t2-k4-m3',
      concept: 'Sürfaktan',
      definition: 'Alveol iç yüzeyinde yüzey gerilimini düşürerek keseciklerin sönmesini önleyen lipoprotein salgı.',
    },
    {
      id: 'biyo-t2-k4-m4',
      concept: 'Karbonik Anhidraz',
      definition: 'Alyuvarlarda CO2 + H2O <-> H2CO3 tepkimesini çift yönlü katalizleyen solunum enzimi.',
    },
    {
      id: 'biyo-t2-k4-m5',
      concept: 'Oksihemoglobin (HbO2)',
      definition: 'Alveol kılcallarında oksijenin hemoglobine tersinir bağlanmasıyla oluşan ve O2’nin ~%98’ini taşıyan bileşik.',
    },
    {
      id: 'biyo-t2-k4-m6',
      concept: 'Diyafram',
      definition: 'Soluk almada kasılıp düzleşerek göğüs boşluğu hacmini artıran çizgili kas yapılı bölme.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t2-k4-tf1',
      statement: 'Koşu sırasında solunumun hızlanmasını tetikleyen temel kimyasal uyaran kandaki oksijen azalmasıdır.',
      isTrue: false,
      correction: 'Yanlıştır; solunum merkezini uyaran asıl sinyal kandaki CO2 artışı ve buna bağlı kan pH’ının düşmesidir.',
      subtopicTag: 'Solunum Kontrolü',
    },
    {
      id: 'biyo-t2-k4-tf2',
      statement: 'Kandaki karbondioksitin büyük çoğunluğu (~%70) kan plazmasında bikarbonat iyonu (HCO3-) hâlinde taşınır.',
      isTrue: true,
      correction: 'Doğrudur; alyuvarda üretilen HCO3- plazmaya geçerek hem CO2 taşınmasını hem kan pH tamponlanmasını sağlar.',
      subtopicTag: 'Gaz Taşınımı',
    },
    {
      id: 'biyo-t2-k4-tf3',
      statement: 'Soluk alma sırasında diyafram gevşeyip kubbeleşir ve göğüs boşluğu hacmi artar.',
      isTrue: false,
      correction: 'Yanlıştır; soluk almada diyafram kasılıp düzleşir; gevşeyip kubbeleşmesi soluk verme sırasında olur.',
      subtopicTag: 'Soluk Alıp Verme Mekaniği',
    },
    {
      id: 'biyo-t2-k4-tf4',
      statement: 'Bohr etkisine göre aktif dokularda kan pH’ı hafifçe düştüğünde hemoglobin oksijeni dokulara daha kolay bırakır.',
      isTrue: true,
      correction: 'Doğrudur; pH düşüşü hemoglobinin O2’ye ilgisini azaltarak çalışan kasların oksijenlenmesini artırır.',
      subtopicTag: 'Bohr Etkisi',
    },
    {
      id: 'biyo-t2-k4-tf5',
      statement: 'Karbonik anhidraz enzimi kan plazmasında serbest hâlde çalışır ve yalnızca tek yönlüdür.',
      isTrue: false,
      correction: 'Yanlıştır; karbonik anhidraz alyuvar hücrelerinin içinde bulunur ve çift yönlü (tersinir) çalışır.',
      subtopicTag: 'Karbonik Anhidraz',
    },
    {
      id: 'biyo-t2-k4-tf6',
      statement: 'Yüksek rakımda uzun süre kalan sporcuların kanında alyuvar sayısı artarak düşük oksijen basıncına uyum sağlanır.',
      isTrue: true,
      correction: 'Doğrudur; böbreklerden salgılanan eritropoietin hormonu kırmızı kemik iliğinde alyuvar üretimini hızlandırır.',
      subtopicTag: 'Yüksek Rakım Uyumu',
    },
  ],
};
