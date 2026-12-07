import type { TopicContentData } from '../../curriculum-index';

const STARLING_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 275" width="100%" role="img" aria-label="Starling hipotezi: kılcal damar boyunca kan basıncı ile kan ozmotik basıncının değişimi, süzülme ve geri emilim bölgeleri">
  <rect x="0" y="0" width="640" height="275" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Starling Hipotezi: Kılcal Damarda Süzülme ve Geri Emilim Dengesi</text>

  <!-- Grafik Eksenleri -->
  <line x1="78" y1="46" x2="78" y2="212" stroke="#334155" stroke-width="2"/>
  <line x1="78" y1="212" x2="588" y2="212" stroke="#334155" stroke-width="2"/>
  <text x="26" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 26 130)">Basınç (mmHg)</text>

  <!-- Süzülme ve Geri Emilim Dolguları -->
  <polygon points="88,68 332,124 88,124" fill="#fee2e2" opacity="0.72"/>
  <polygon points="332,124 568,176 568,124" fill="#dbeafe" opacity="0.72"/>

  <!-- Sabit Kan Ozmotik Basıncı (25 mmHg) -->
  <line x1="88" y1="124" x2="568" y2="124" stroke="#2563eb" stroke-width="2.8" stroke-dasharray="7 4"/>
  <text x="70" y="128" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">25</text>
  <text x="568" y="116" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">Kan Ozmotik Basıncı (KOB = 25 mmHg, Sabit)</text>

  <!-- Azalan Kan Basıncı (40 -> 15 mmHg) -->
  <line x1="88" y1="68" x2="568" y2="176" stroke="#dc2626" stroke-width="3.2"/>
  <text x="70" y="72" text-anchor="end" font-size="10.5" font-weight="700" fill="#b91c1c">40</text>
  <text x="70" y="180" text-anchor="end" font-size="10.5" font-weight="700" fill="#b91c1c">15</text>
  <text x="155" y="64" font-size="10.5" font-weight="700" fill="#b91c1c">Kan Basıncı (KB)</text>

  <!-- Bölge Etiketleri -->
  <text x="182" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">SÜZÜLME (KB &gt; KOB)</text>
  <text x="182" y="119" text-anchor="middle" font-size="9.5" fill="#b91c1c">O2, glikoz, su dokuya geçer</text>

  <text x="466" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">GERİ EMİLİM (KOB &gt; KB)</text>
  <text x="466" y="161" text-anchor="middle" font-size="9.5" fill="#1d4ed8">CO2, atıklar, su kılcala döner</text>

  <!-- Kesişim Noktası -->
  <circle cx="332" cy="124" r="5" fill="#0f172a"/>
  <line x1="332" y1="124" x2="332" y2="212" stroke="#64748b" stroke-dasharray="4 4"/>

  <!-- Alt Kılcal Damar Uçları -->
  <text x="130" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Atardamar Ucu</text>
  <text x="332" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Kılcal Damar Ortası</text>
  <text x="530" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Toplardamar Ucu</text>
  <text x="320" y="258" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">Kılcala dönemeyen fazla doku sıvısı lenf kılcallarıyla toplanarak kana geri kazandırılır</text>
</svg>`;

const DAMAR_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 195" width="100%" role="img" aria-label="Atardamar, kılcal damar ve toplardamarda kan akış hızı ve toplam kesit alanı karşılaştırma grafiği">
  <rect x="0" y="0" width="580" height="195" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Damar Çeşitleri Boyunca I ve II Eğrilerinin Değişimi</text>

  <line x1="68" y1="38" x2="68" y2="156" stroke="#334155" stroke-width="2"/>
  <line x1="68" y1="156" x2="540" y2="156" stroke="#334155" stroke-width="2"/>

  <!-- Dikey Bölge Çizgileri -->
  <line x1="225" y1="38" x2="225" y2="156" stroke="#cbd5e1" stroke-dasharray="4 4"/>
  <line x1="385" y1="38" x2="385" y2="156" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <text x="146" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Atardamar</text>
  <text x="305" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Kılcal Damar</text>
  <text x="462" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Toplardamar</text>

  <!-- Eğri I: Toplam Kesit Alanı (kılcalda tepe) -->
  <path d="M 78 144 Q 185 140 235 88 Q 305 42 375 88 Q 425 138 532 140" fill="none" stroke="#059669" stroke-width="3"/>
  <text x="305" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">I Eğrisi</text>

  <!-- Eğri II: Kan Akış Hızı (atarda yüksek, kılcalda dip, toplarda orta) -->
  <path d="M 78 58 Q 180 68 235 130 Q 305 150 375 130 Q 435 102 532 94" fill="none" stroke="#dc2626" stroke-width="3"/>
  <text x="148" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">II Eğrisi</text>
</svg>`;

export const BIYO_T2_K3_CONTENT: TopicContentData = {
  id: 'biyo-t2-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t2-k3-b1',
      type: 'text',
      title: '1. Dolaşım Sisteminin İç Dengedeki Çok Yönlü Rolü',
      paragraphs: [
        'Dolaşım sistemi (kalp, kan damarları, kan ve lenf sistemi), trilyonlarca vücut hücresinin çevresindeki doku sıvısının bileşimini sabit tutan yaşamsal ulaşım ağıdır. Yalnızca oksijen ve besin taşımakla kalmaz; karbondioksit ve üre gibi metabolik atıkları boşaltım organlarına götürür, hormonları hedef dokulara ulaştırır, kan pH tamponlarıyla asit-baz dengesini korur, bağışıklık hücrelerini enfeksiyon bölgesine sevk eder ve derin organlarda üretilen metabolik ısıyı deriye taşıyarak termoregülasyonu sağlar.',
        'Kalbin ritmik çalışması kendi içindeki özelleşmiş iletim sistemiyle (SA düğümü -> AV düğümü -> His demetleri -> Purkinje lifleri) başlar; ancak otonom sinirler (sempatik hızlandırır, parasempatik/vagus yavaşlatır) ve hormonlar (adrenalin, tiroksin) vücudun anlık ihtiyacına göre kalp atım hızını ve kan basıncını homeostatik olarak ayarlar.',
      ],
    },
    {
      id: 'biyo-t2-k3-b2',
      type: 'table',
      title: 'Kan Damarlarının Yapısal ve Fizyolojik Özelliklerinin Karşılaştırılması',
      headers: ['Özellik', 'Atardamar', 'Kılcal Damar', 'Toplardamar'],
      rows: [
        ['Duvar yapısı', 'Kalın elastik lifli ve düz kaslı 3 tabaka', 'Tek katlı yassı epitel (endotel)', 'İnce düz kaslı 3 tabaka, geniş lümen'],
        ['Kan basıncı', 'En yüksek (aortta en fazla)', 'Atar ucundan toplar ucuna doğru düşer', 'En düşük'],
        ['Toplam kesit alanı', 'En dar', 'En geniş (milyarlarca dallanma)', 'Orta'],
        ['Kan akış hızı', 'En hızlı', 'En yavaş (madde alışverişine süre tanır)', 'Orta (kılcaldan hızlı, atardan yavaş)'],
        ['Tek yönlü kapakçık', 'Yalnızca kalp çıkışında (yarım ay)', 'Yok', 'Kalbin alt seviyesindeki toplardamarlarda var'],
      ],
    },
    {
      id: 'biyo-t2-k3-b3',
      type: 'text',
      title: '2. Starling Hipotezi: Kılcal Damar–Doku Sıvısı Madde Alışverişi',
      paragraphs: [
        'Kan ile doku hücreleri arasındaki madde alışverişi yalnızca tek katlı epitelden oluşan kılcal damarlarda gerçekleşir. Bu alışverişin yönünü iki zıt basınç arasındaki fark belirler (Starling Hipotezi):',
        '1. Kan Hidrostatik Basıncı (KB): Kalbin pompalamasıyla oluşan ve sıvıyı damar dışına iten basınçtır. Kılcalın atardamar ucunda yaklaşık $40\\text{ mmHg}$ (veya $32\\text{ mmHg}$) iken sürtünme nedeniyle toplardamar ucunda yaklaşık $15\\text{ mmHg}$’ye düşer.',
        '2. Kanın Protein Ozmotik Basıncı (KOB): Damar dışına çıkamayan büyük plazma proteinlerinin (özellikle albümin) suyu damar içine çekme kuvvetidir ve kılcal damar boyunca yaklaşık $25\\text{ mmHg}$ değerinde sabittir.',
        'Kılcalın atardamar ucunda $KB > KOB$ olduğu için su, oksijen, glikoz ve amino asitler doku sıvısına geçer (süzülme). Toplardamar ucuna yaklaşıldığında $KOB > KB$ hâline geldiğinden su, karbondioksit ve metabolik atıklar doku sıvısından kılcal damara geri emilir (geri emilim).',
      ],
    },
    {
      id: 'biyo-t2-k3-b4',
      type: 'visual',
      title: 'Starling Hipotezine Göre Kılcal Damarda Basınç Grafiği',
      description:
        'Atardamar ucunda kan basıncı (40 mmHg) sabit kan ozmotik basıncından (25 mmHg) büyük olduğu için süzülme gerçekleşir; toplardamar ucunda kan basıncı 15 mmHg’ye düşünce ozmotik basınç baskın gelir ve geri emilim gerçekleşir. Süzülen sıvının toplardamar ucundan geri emilemeyen küçük bölümü lenf kılcallarınca toplanarak doku sıvısı hacmini sabit tutar.',
      svgMarkup: STARLING_SVG,
      caption: 'Şekil 2.3: Kılcal damar boyunca KB ve KOB ilişkisiyle süzülme–geri emilim dengesi.',
    },
    {
      id: 'biyo-t2-k3-b5',
      type: 'text',
      title: '3. Lenf Sistemi ve Ödem Oluşum Mekanizması',
      paragraphs: [
        'Kılcal damarlardan doku sıvısına süzülen sıvı miktarı, toplardamar ucunda geri emilen miktardan her zaman bir miktar fazladır. Eğer bu fazlalık uzaklaştırılmasaydı dokular hızla şişer ve kan hacmi düşerdi. Bir ucu kapalı lenf kılcalları, bu fazla doku sıvısını ve damar dışına kaçan küçük proteinleri toplayarak lenf düğümlerinden geçirir (bağışıklık süzgeci) ve göğüs/sağ lenf kanalıyla tekrar toplardamar kanına kazandırır.',
        'Doku sıvısının normalin üzerinde birikerek dokularda şişlik oluşturmasına ödem denir. Ödeme yol açan başlıca nedenler şunlardır: (1) Lenf damarlarının tıkanması, (2) Kan hidrostatik basıncının aşırı yükselmesi (hipertansiyon), (3) Kan proteinlerinin azalması sonucu kan ozmotik basıncının (KOB) düşmesi (karaciğer/böbrek hastalığı veya protein yetersizliği), (4) İltihaplanma ve alerjide histamin etkisiyle kılcal geçirgenliğinin artması, (5) Aşırı tuz tüketimiyle doku sıvısı ozmotik basıncının yükselmesi.',
      ],
    },
    {
      id: 'biyo-t2-k3-b6',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Kılcal Damarda Kan Basıncı Değil, Kan Akış Hızı En Yavaştır!',
      content:
        'Damar grafiklerinde en sık karıştırılan iki büyüklük kan basıncı ve kan akış hızıdır. Kan basıncı atardamar -> kılcal damar -> toplardamar boyunca sürekli azalır (en düşük toplardamardadır!). Buna karşılık kan akış hızı kılcal damarlarda toplam kesit alanı devasa genişlediği için en yavaş hâle gelir, ardından toplardamarlarda kesit alanı tekrar daraldığı için yeniden bir miktar hızlanır (Atar > Toplar > Kılcal).',
    },
    {
      id: 'biyo-t2-k3-b7',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Uzun Süre Ayakta Kalınca Ayakların Şişmesi ve Varis',
      content:
        'Saatlerce hareketsiz ayakta durduğumuzda yer çekimi nedeniyle bacak toplardamarlarında kan göllenmesi artar ve bacak kılcallarındaki kan basıncı yükselir. Starling dengesine göre süzülme artıp geri emilim azaldığından ayak bileklerinde hafif ödem oluşur. Yürüyüş yaptığımızda ise bacak iskelet kasları toplardamarları ritmik biçimde sıkıştırarak (kas pompası) tek yönlü kapakçıklar sayesinde kanın kalbe dönüşünü kolaylaştırır.',
    },
    {
      id: 'biyo-t2-k3-b8',
      type: 'simulation',
      simulationId: 'sim-biyo-dolasim-starling',
      title: 'Kalp Atımı, Kan Basıncı ve Starling Kılcal Damar Labı',
      intro:
        'Kan basıncı ve plazma protein ozmotik basıncı sürgülerini değiştirerek süzülme–geri emilim alanlarının nasıl değiştiğini ve hangi durumda ödem oluştuğunu canlı izleyin.',
    },
  ],
  questions: [
    {
      id: 'biyo-t2-k3-q1',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Damar Fizyolojisi',
      difficulty: 'temel',
      question:
        'İnsan dolaşım sistemindeki damar çeşitlerinde kan basıncının yüksekten düşüğe doğru sıralaması hangisidir?',
      options: [
        'Atardamar > Toplardamar > Kılcal damar',
        'Atardamar > Kılcal damar > Toplardamar',
        'Kılcal damar > Atardamar > Toplardamar',
        'Toplardamar > Kılcal damar > Atardamar',
        'Kılcal damar > Toplardamar > Atardamar',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kan kalpten pompalandıktan sonra damar duvarıyla sürtünme nedeniyle basıncını giderek kaybeder.',
        'Dolayısıyla kan basıncı sırası Atardamar > Kılcal damar > Toplardamar şeklindedir. (Kan akış hızı sırası ise Atar > Toplar > Kılcaldır.)',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k3-q2',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Damar Grafikleri',
      difficulty: 'orta',
      svgVisual: DAMAR_SORU_SVG,
      question:
        'Grafikte atardamar, kılcal damar ve toplardamar boyunca değişen iki farklı büyüklük I ve II eğrileriyle gösterilmiştir. Buna göre I ve II eğrileri sırasıyla hangi büyüklükleri temsil etmektedir?',
      options: [
        'I: Kan basıncı | II: Toplam kesit alanı',
        'I: Toplam kesit alanı | II: Kan akış hızı',
        'I: Kan akış hızı | II: Kan ozmotik basıncı',
        'I: Damar duvarı kalınlığı | II: Kan basıncı',
        'I: Oksijen derişimi | II: Karbondioksit derişimi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'I eğrisi kılcal damarlarda maksimum tepe yapmaktadır; bu milyarlarca kılcalın oluşturduğu TOPLAM KESİT ALANI’dır.',
        'II eğrisi atardamarda en yüksek, kılcal damarda en düşük ve toplardamarda orta düzeydedir; bu KAN AKIŞ HIZI’dır (toplam kesit alanıyla ters orantılıdır).',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k3-q3',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Starling Hipotezi',
      difficulty: 'temel',
      question:
        'Starling hipotezine göre bir kılcal damarın atardamar ucundan toplardamar ucuna doğru ilerlenirken kanın protein ozmotik basıncı (KOB) nasıl değişir?',
      options: [
        'Sürekli artarak iki katına çıkar.',
        'Büyük plazma proteinleri kılcal duvardan dokuya geçemediği için kılcal boyunca yaklaşık sabit kalır.',
        'Toplardamar ucunda sıfıra düşer.',
        'Yalnızca atardamar ucunda etkilidir, ortada kaybolur.',
        'Kan basıncıyla doğru orantılı olarak hızla azalır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kan ozmotik basıncını oluşturan albümin gibi büyük plazma proteinleri normal kılcal damar endotelinden dışarı çıkamaz.',
        'Bu nedenle KOB, kılcal damarın başından sonuna kadar yaklaşık 25 mmHg değerinde sabit kalır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k3-q4',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Ödem Mekanizması',
      difficulty: 'orta',
      question:
        'Aşağıdaki durumlardan hangisi doku sıvısında aşırı su birikmesine (ödem) neden OLMAZ?',
      options: [
        'Lenf kılcallarının parazit veya tümör nedeniyle tıkanması',
        'Uzun süreli protein açlığı sonucu kandaki albümin (kan ozmotik basıncı) düzeyinin düşmesi',
        'İltihaplanma sırasında histamin etkisiyle kılcal damar geçirgenliğinin artması',
        'Kan hidrostatik basıncının kronik olarak yüksek seyretmesi (hipertansiyon)',
        'Kanın protein ozmotik basıncının normalin üzerine çıkarak doku sıvısını kılcala çekmesi',
      ],
      correctIndex: 4,
      solutionSteps: [
        'Lenf tıkanması, KOB’nin düşmesi, kılcal geçirgenliğin artması ve kan basıncının yükselmesi dokuda sıvı birikimine (ödem) yol açar.',
        'Kanın protein ozmotik basıncının yükselmesi ise suyu doku sıvısından kılcal içine daha güçlü çekeceğinden ödem oluşturmaz, aksine dokudaki fazla sıvıyı azaltır.',
        'Doğru cevap E şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k3-q5',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Starling Hipotezi',
      difficulty: 'orta',
      question:
        'Bir kılcal damarın atardamar ucunda kan basıncı $42\\text{ mmHg}$, toplardamar ucunda $16\\text{ mmHg}$ ve sabit kan ozmotik basıncı $25\\text{ mmHg}$ olarak ölçülmüştür. Kılcalın tam toplardamar ucunda su ve çözünmüş atıkların net hareket yönü ve itici basınç farkı hangisidir?',
      options: [
        'Kandan doku sıvısına doğru, $17\\text{ mmHg}$ farkla süzülme',
        'Doku sıvısından kana doğru, $9\\text{ mmHg}$ farkla geri emilim',
        'Kandan doku sıvısına doğru, $9\\text{ mmHg}$ farkla süzülme',
        'Doku sıvısından kana doğru, $17\\text{ mmHg}$ farkla geri emilim',
        'Net madde hareketi sıfırdır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Toplardamar ucunda $KB = 16\\text{ mmHg}$ ve $KOB = 25\\text{ mmHg}$’dir.',
        'KOB, KB’den $25 - 16 = 9\\text{ mmHg}$ daha büyük olduğundan net sıvı hareketi doku sıvısından kılcal damara (kana) doğru geri emilim yönündedir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k3-q6',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Lenf Sistemi',
      difficulty: 'temel',
      question:
        'İnsan vücudundaki lenf sisteminin homeostaziye katkıları arasında aşağıdakilerden hangisi YER ALMAZ?',
      options: [
        'Kılcal damarlara geri emilemeyen fazla doku sıvısını toplayıp kan dolaşımına kazandırmak',
        'İnce bağırsaktan emilen yağ asidi, gliserol ve A, D, E, K vitaminlerini dolaşıma taşımak',
        'Lenf düğümlerinde akyuvar (lenfosit) üreterek ve patojenleri süzerek bağışıklığa destek olmak',
        'Alyuvar taşıyarak dokulara doğrudan hemoglobinle oksijen ulaştırmak',
        'Doku sıvısı hacmini dengeleyerek ödem oluşumunu önlemek',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Lenf sıvısında ("ak kan") alyuvar ve hemoglobin BULUNMAZ; bu nedenle lenf sisteminin oksijen taşıma görevi yoktur.',
        'A, B, C ve E seçenekleri lenf sisteminin temel homeostatik görevleridir. Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k3-q7',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Kalp Döngüsü ve Kontrol',
      difficulty: 'orta',
      question:
        'Egzersize başlayan bir sporcunun dokulara daha fazla oksijen ve glikoz ulaştırabilmek için kalp atım hızının artmasında aşağıdakilerden hangisi ETKİLİDİR?',
      options: [
        'Parasempatik (vagus) sinirlerin asetilkolin salgılayarak SA düğümünü uyarması',
        'Sempatik sinir aktivasyonu, adrenalin salgısı ve kanda artan $CO_2$’nin kan pH’ını düşürmesi',
        'Kan sıcaklığının belirgin biçimde düşmesi',
        'Tiroksin hormonunun kanda tamamen sıfırlanması',
        'Toplardamar kapakçıklarının tamamen kapanması',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Sempatik sinirler, adrenalin/noradrenalin, tiroksin, vücut sıcaklığı artışı ve kandaki CO2 artışı (pH düşüşü) kalp atım hızını artırır.',
        'Parasempatik sinirler (vagus — asetilkolin) ise kalp atışını yavaşlatır. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k3-q8',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Kanın Homeostatik Görevleri',
      difficulty: 'temel',
      question:
        'Aşağıdakilerden hangisi kılcal damarlarda kan akış hızının çok yavaş olmasının canlıya sağladığı temel homeostatik avantajdır?',
      options: [
        'Kanın pıhtılaşmasını hızlandırmak',
        'Kan ile doku sıvısı arasında oksijen, besin ve metabolik atık alışverişi için yeterli süre tanımak',
        'Kalbin karıncıklarının kasılma basıncını sıfırlamak',
        'Büyük plazma proteinlerinin tamamını dokulara geçirmek',
        'Alyuvarların damar dışına çıkarak mitoz bölünme yapmasını sağlamak',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kılcal damarlar tek katlı endotelden oluşur ve toplam kesit alanları çok geniş olduğu için kan burada en yavaş hızla akar.',
        'Bu yavaşlama, gazların, besinlerin ve atıkların difüzyon ve Starling mekanizmasıyla eksiksiz değiş tokuş edilmesine zaman kazandırır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k3-q9',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Ödem ve Karaciğer İlişkisi',
      difficulty: 'ileri',
      question:
        'İleri derecede karaciğer yetmezliği gelişen bir hastada plazma albümin proteininin sentezi ciddi biçimde azalmıştır. Bu hastanın kılcal damarlarındaki Starling dengesinde aşağıdakilerden hangisi meydana gelir?',
      options: [
        'Kan ozmotik basıncı (KOB) düşer; kılcal boyunca süzülme artıp geri emilim azaldığından yaygın ödem gelişir.',
        'Kan ozmotik basıncı (KOB) aşırı yükselir ve tüm dokular kurur.',
        'Atardamar ucundaki kan basıncı sıfırlanır ve kan geriye akar.',
        'Lenf damarları alyuvar üretmeye başlar.',
        'Kılcal damar duvarı üç katlı düz kasa dönüşür.',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Plazma proteinlerinin (özellikle albüminin) temel sentez yeri karaciğerdir.',
        'Albümin azaldığında kanın protein ozmotik basıncı (KOB) 25 mmHg’nin altına düşer; böylece KB > KOB bölgesi genişler, geri emilim zayıflar ve karın boşluğu ile bacaklarda yaygın ödem oluşur.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k3-q10',
      topicId: 'biyo-t2-k3',
      subtopicTag: 'Toplardamar Dönüşü',
      difficulty: 'ileri',
      question:
        'Kalbin alt hizasındaki bacak toplardamarlarında bulunan kanın yer çekimine karşı yukarı (kalbe) doğru taşınmasında;\nI. Çevredeki iskelet kaslarının kasılıp damarları sıkıştırması\nII. Damar içindeki tek yönlü kapakçıkların kanın geri kaçmasını önlemesi\nIII. Soluk alma sırasında göğüs boşluğu basıncının düşmesiyle oluşan emme kuvveti\nfaktörlerinden hangileri etkilidir?',
      options: ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'],
      correctIndex: 4,
      solutionSteps: [
        'Alt ekstremite toplardamarlarında kan basıncı çok düşüktür; bu yüzden kanın kalbe dönüşü iskelet kaslarının sağma etkisi (I), tek yönlü toplardamar kapakçıkları (II) ve soluk alma sırasında göğüs boşluğundaki negatif emme basıncıyla (III) desteklenir.',
        'Dolayısıyla üç faktörün tamamı etkilidir. Doğru cevap E şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t2-k3-m1',
      concept: 'Starling Hipotezi',
      definition: 'Kılcal damar ile doku sıvısı arasındaki madde alışverişini KB ve KOB farkıyla açıklayan model.',
    },
    {
      id: 'biyo-t2-k3-m2',
      concept: 'Ödem',
      definition: 'Starling veya lenf dengesinin bozulmasıyla doku sıvısında aşırı su birikmesi sonucu oluşan şişlik.',
    },
    {
      id: 'biyo-t2-k3-m3',
      concept: 'Kılcal Damar',
      definition: 'Tek katlı endotelden oluşan, en geniş toplam kesit alanına ve en yavaş kan akış hızına sahip damar.',
    },
    {
      id: 'biyo-t2-k3-m4',
      concept: 'Lenf Sistemi',
      definition: 'Fazla doku sıvısını, yağların sindirim ürünlerini ve bağışıklık hücrelerini dolaşıma kazandıran sistem.',
    },
    {
      id: 'biyo-t2-k3-m5',
      concept: 'Kan Ozmotik Basıncı',
      definition: 'Plazma proteinlerinin suyu kılcal içine çekme kuvveti; kılcal boyunca ~25 mmHg değerinde sabittir.',
    },
    {
      id: 'biyo-t2-k3-m6',
      concept: 'SA (Sinoatriyal) Düğüm',
      definition: 'Kalbin sağ kulakçık duvarında yer alarak kalp atım ritmini başlatan doğal uyarı merkezi.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t2-k3-tf1',
      statement: 'Kan basıncının en düşük olduğu damar çeşidi kılcal damarlardır.',
      isTrue: false,
      correction: 'Yanlıştır; kan basıncı toplardamarlarda en düşüktür (Atar > Kılcal > Toplar). Kılcal damarlarda en düşük olan büyüklük kan akış hızıdır.',
      subtopicTag: 'Damar Fizyolojisi',
    },
    {
      id: 'biyo-t2-k3-tf2',
      statement: 'Starling hipotezine göre kılcalın atardamar ucunda süzülme, toplardamar ucunda geri emilim gerçekleşir.',
      isTrue: true,
      correction: 'Doğrudur; atardamar ucunda KB > KOB olduğundan süzülme, toplardamar ucunda KOB > KB olduğundan geri emilim olur.',
      subtopicTag: 'Starling Hipotezi',
    },
    {
      id: 'biyo-t2-k3-tf3',
      statement: 'Lenf sıvısı alyuvar içerdiği için kırmızı renklidir ve oksijen taşınmasında görev alır.',
      isTrue: false,
      correction: 'Yanlıştır; lenf sıvısında alyuvar ve hemoglobin bulunmaz, bu yüzden renksiz/açık sarı ("ak kan") görünür.',
      subtopicTag: 'Lenf Sistemi',
    },
    {
      id: 'biyo-t2-k3-tf4',
      statement: 'Kandaki plazma proteinlerinin azalması kan ozmotik basıncını düşürerek ödem oluşumuna yol açar.',
      isTrue: true,
      correction: 'Doğrudur; KOB düşünce kılcalın toplardamar ucunda sıvı yeterince geri emilemez ve dokuda birikir.',
      subtopicTag: 'Ödem Mekanizması',
    },
    {
      id: 'biyo-t2-k3-tf5',
      statement: 'Parasempatik (vagus) sinirlerin uyarılması kalp atışını hızlandırır ve kan basıncını artırır.',
      isTrue: false,
      correction: 'Yanlıştır; vagus (parasempatik) sinir kalp atışını yavaşlatır; hızlandıran sempatik sinirler ve adrenalindir.',
      subtopicTag: 'Kalp Döngüsü ve Kontrol',
    },
    {
      id: 'biyo-t2-k3-tf6',
      statement: 'Kılcal damarlarda toplam kesit alanının çok geniş olması kan akış hızını yavaşlatarak madde alışverişini kolaylaştırır.',
      isTrue: true,
      correction: 'Doğrudur; yavaş akış oksijen, besin ve atıkların değiş tokuşu için yeterli zaman sağlar.',
      subtopicTag: 'Damar Fizyolojisi',
    },
  ],
};
