import type { TopicContentData } from '../../curriculum-index';

const SISTEM_ORKESTRASI_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="100%" role="img" aria-label="Sıcak havada maraton koşusu sırasında Sinir, Endokrin, Dolaşım, Solunum ve Boşaltım sistemlerinin homeostatik eş güdüm ağı">
  <rect x="0" y="0" width="640" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">5 Sistemin Homeostazi Orkestrası (Örnek Vaka: Sıcak Havada Maraton)</text>

  <!-- Merkez -->
  <circle cx="320" cy="148" r="52" fill="#ecfdf5" stroke="#059669" stroke-width="2.4"/>
  <text x="320" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">HOMEOSTAZİ</text>
  <text x="320" y="158" text-anchor="middle" font-size="9.5" fill="#047857">Isı • Su • pH • Glikoz</text>

  <!-- 1. Üst: Sinir Sistemi -->
  <rect x="218" y="38" width="204" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="320" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Sinir Sistemi (Hipotalamus &amp; O. Soğanı)</text>
  <text x="320" y="72" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Terleme, sempatik hızlanma, solunum uyarısı</text>
  <line x1="320" y1="82" x2="320" y2="96" stroke="#2563eb" stroke-width="2"/>

  <!-- 2. Sol Üst: Endokrin -->
  <rect x="20" y="102" width="174" height="58" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="107" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Endokrin Sistem</text>
  <text x="107" y="138" text-anchor="middle" font-size="9.5" fill="#6d28d9">Adrenalin + Glukagon (glikoz)</text>
  <text x="107" y="151" text-anchor="middle" font-size="9.5" fill="#6d28d9">ADH + Aldosteron (su/tuz)</text>
  <line x1="194" y1="136" x2="269" y2="144" stroke="#7c3aed" stroke-width="2"/>

  <!-- 3. Sağ Üst: Solunum -->
  <rect x="446" y="102" width="174" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="533" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Solunum Sistemi</text>
  <text x="533" y="138" text-anchor="middle" font-size="9.5" fill="#b45309">Hızlı soluk alıp verme</text>
  <text x="533" y="151" text-anchor="middle" font-size="9.5" fill="#b45309">Fazla CO2 atar, pH’ı korur</text>
  <line x1="446" y1="136" x2="371" y2="144" stroke="#d97706" stroke-width="2"/>

  <!-- 4. Sol Alt: Dolaşım -->
  <rect x="46" y="198" width="210" height="58" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="151" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Dolaşım Sistemi</text>
  <text x="151" y="234" text-anchor="middle" font-size="9.5" fill="#b91c1c">Nabız artar, kaslara O2/glikoz taşır</text>
  <text x="151" y="247" text-anchor="middle" font-size="9.5" fill="#b91c1c">Deri kılcalları genişleyip ısı atar</text>
  <line x1="226" y1="198" x2="284" y2="184" stroke="#dc2626" stroke-width="2"/>

  <!-- 5. Sağ Alt: Boşaltım -->
  <rect x="384" y="198" width="210" height="58" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
  <text x="489" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Boşaltım Sistemi (Nefron)</text>
  <text x="489" y="234" text-anchor="middle" font-size="9.5" fill="#0369a1">ADH etkisiyle su geri emilimi artar</text>
  <text x="489" y="247" text-anchor="middle" font-size="9.5" fill="#0369a1">Az hacimli, yoğun idrar; H+ atımı</text>
  <line x1="414" y1="198" x2="356" y2="184" stroke="#0284c7" stroke-width="2"/>
</svg>`;

const DIYALIZ_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 195" width="100%" role="img" aria-label="Hemodiyaliz makinesinde yarı geçirgen zardan üre ve fazla potasyumun diyalizata geçişi, glikoz ve proteinlerin kanda kalması">
  <rect x="0" y="0" width="580" height="195" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Hemodiyaliz Yarı Geçirgen Zar Modeli</text>

  <!-- Sol: Hasta Kanı -->
  <rect x="32" y="42" width="210" height="132" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="137" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Hasta Kanı (Giriş)</text>
  <text x="137" y="84" text-anchor="middle" font-size="10" fill="#7f1d1d">• Yüksek Üre ve Kreatinin</text>
  <text x="137" y="104" text-anchor="middle" font-size="10" fill="#7f1d1d">• Normal Glikoz (90 mg/dL)</text>
  <text x="137" y="124" text-anchor="middle" font-size="10" fill="#7f1d1d">• Plazma Proteinleri &amp; Alyuvar</text>
  <text x="137" y="144" text-anchor="middle" font-size="10" fill="#7f1d1d">• Fazla K+ iyonu</text>

  <!-- Orta: Yarı Geçirgen Zar -->
  <line x1="290" y1="44" x2="290" y2="174" stroke="#0f172a" stroke-width="3" stroke-dasharray="7 5"/>
  <text x="290" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Yarı Geçirgen Zar</text>

  <!-- Geçiş Okları -->
  <line x1="246" y1="82" x2="332" y2="82" stroke="#059669" stroke-width="2.4"/>
  <text x="290" y="76" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">Üre →</text>
  <line x1="246" y1="142" x2="332" y2="142" stroke="#059669" stroke-width="2.4"/>
  <text x="290" y="136" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">Fazla K+ →</text>

  <!-- Sağ: Diyalizat Sıvısı -->
  <rect x="338" y="42" width="210" height="132" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="443" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Taze Diyalizat Sıvısı</text>
  <text x="443" y="84" text-anchor="middle" font-size="10" fill="#1e3a8a">• Üre = 0 (Hiç yok)</text>
  <text x="443" y="104" text-anchor="middle" font-size="10" fill="#1e3a8a">• Normal Glikoz (90 mg/dL)</text>
  <text x="443" y="124" text-anchor="middle" font-size="10" fill="#1e3a8a">• Dengeli Na+ ve HCO3-</text>
  <text x="443" y="144" text-anchor="middle" font-size="10" fill="#1e3a8a">• Düşük K+ derişimi</text>
</svg>`;

export const BIYO_T2_K6_CONTENT: TopicContentData = {
  id: 'biyo-t2-k6',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t2-k6-b1',
      type: 'text',
      title: '1. Sistemlerin Eş Güdümlü Çalışması: Homeostazi Orkestrası',
      paragraphs: [
        'İnsan vücudundaki hiçbir fizyolojik sistem tek başına yalıtılmış biçimde çalışmaz. Örneğin sıcak bir günde maraton koşan bir sporcunun kaslarında yoğun oksijenli solunum başlar; bu tek bir olay beş büyük sistemi anında senkronize eder:',
        'Kaslarda üretilen yüksek $CO_2$ kan pH’ını düşürür -> Sinir sistemi (omurilik soğanı) soluk alıp vermeyi ve sempatik uyarıyla kalp atışını hızlandırır -> Solunum sistemi fazla $CO_2$’yi dışarı atarak pH’ı korur ve bol $O_2$ alır -> Dolaşım sistemi kaslara $O_2$ ve glikoz taşırken deri kılcallarını genişleterek iç ısıyı yüzeye aktarır -> Endokrin sistem kan glikozunu sürdürmek için glukagon ve adrenalin, terlemeyle kaybedilen suyu telafi etmek için ise ADH ve aldosteron salgılar -> Boşaltım sistemi (nefronlar) ADH etkisiyle suyu maksimum düzeyde geri emerek az hacimli, derişik idrar oluşturur ve $H^+$ salgılayarak pH dengesine destek verir.',
      ],
    },
    {
      id: 'biyo-t2-k6-b2',
      type: 'visual',
      title: 'Sıcak Havada Maraton Koşusunda 5 Sistemin Eş Güdüm Ağı',
      description:
        'Sinir, endokrin, dolaşım, solunum ve boşaltım sistemleri tek bir stresör (maraton koşusu) karşısında ısı, su, elektrolit, kan şekeri ve pH dengesini korumak için karşılıklı geri bildirimlerle eş güdümlü çalışır. Bir sistemde meydana gelen bozulma, zincirleme biçimde diğer sistemlerin homeostatik yükünü artırır.',
      svgMarkup: SISTEM_ORKESTRASI_SVG,
      caption: 'Şekil 2.6: Vücut iç dengesinin korunmasında beş fizyolojik sistemin etkileşim ağı.',
    },
    {
      id: 'biyo-t2-k6-b3',
      type: 'text',
      title: '2. Başlıca Homeostazi Bozuklukları ve Biyolojik Temelleri',
      paragraphs: [
        'Geri bildirim döngülerinden biri bozulduğunda veya bir organ işlevini yitirdiğinde homeostazi bozuklukları ortaya çıkar. Bu hastalıkların neden-sonuç ilişkilerini anlamak, hem bilimsel hipotez kurma hem de koruyucu sağlık bilinci açısından büyük önem taşır.',
        'Diyabet (Şeker Hastalığı / Diabetes Mellitus): Kan glikozunun kronik yüksekliğiyle (hiperglisemi) seyreder. Tip-1 diyabet genellikle otoimmün bir süreçle pankreas beta hücrelerinin tahrip olması sonucu insülin üretilememesidir ve ömür boyu dışarıdan insülin gerektirir. Tip-2 diyabet ise daha çok genetik yatkınlık, hareketsizlik ve obeziteye bağlı olarak hedef hücrelerin insüline duyarsızlaşmasıyla (insülin direnci) gelişir. Her iki durumda da kan glikozu böbrek geri emilim eşik değerini aştığından idrarda glikoz görülür (glikozüri), idrar ozmotik basıncı artar, sık idrara çıkma ve aşırı susama başlar.',
        'Hipertansiyon (Yüksek Tansiyon): Atardamar içi kan basıncının dinlenme hâlinde sürekli normalin ($120/80\\text{ mmHg}$) üzerinde seyretmesidir. Kalbin iş yükünü artırır, kılcal damarlarda Starling dengesini bozarak ödem riskini yükseltir ve uzun vadede böbrek nefronları, retina ve beyin damarlarında kalıcı hasara yol açar.',
        'Böbrek Yetmezliği ve Hemodiyaliz: Nefronların süzme ve iyon/pH düzenleme yeteneğini kaybetmesi sonucu kanda üre, kreatinin, $K^+$ ve $H^+$ birikir (üremi). İleri yetmezlikte hemodiyaliz uygulanır: Hasta kanı yarı geçirgen bir zar boyunca özel bileşimli diyalizat sıvısıyla karşılaştırılır. Diyalizatta üre hiç bulunmadığı için üre difüzyonla kandan diyalizata geçer; buna karşılık diyalizatta normal kan düzeyinde glikoz ve dengeli elektrolit bulunduğu için hastanın yararlı besinleri kandan kaybedilmez.',
        'KOAH (Kronik Obstrüktif Akciğer Hastalığı): Başta tütün dumanı ve hava kirliliği nedeniyle hava yollarının daralması ve alveol duvarlarının yıkılmasıyla (amfizem) gaz değişim yüzeyinin küçülmesidir. Kanda $O_2$ düşer, $CO_2$ birikir ve kronik solunumsal asidoz riski gelişir.',
      ],
    },
    {
      id: 'biyo-t2-k6-b4',
      type: 'table',
      title: 'Başlıca Homeostazi Bozuklukları: Etkilenen Sistem, Mekanizma ve Sonuçlar',
      headers: ['Hastalık / Bozukluk', 'Bozulan Ana Denge', 'Temel Biyolojik Mekanizma', 'Başlıca Klinik / Sistemik Etki'],
      rows: [
        ['Tip-1 Diyabet', 'Kan glikozu dengesi', 'Pankreas beta hücre hasarı -> insülin üretilemez', 'Hiperglisemi, idrarda glikoz, sık idrar, kilo kaybı; insülin tedavisi gerekir'],
        ['Tip-2 Diyabet', 'Kan glikozu dengesi', 'Hedef hücrelerde insülin reseptör direnci', 'Yüksek kan şekeri, damar ve böbrek hasarı; yaşam tarzı + ilaç'],
        ['Hipertansiyon', 'Kan basıncı dengesi', 'Damar elastikiyet kaybı, yüksek tuz/stres, böbrek düzensizliği', 'Kalp büyümesi, inme, böbrek nefron hasarı ve ödem riski'],
        ['Böbrek Yetmezliği', 'Su, elektrolit, pH ve atık dengesi', 'Nefron harabiyetiyle süzme ve salgılama kaybı', 'Kanda üre/K⁺ artışı, ödem, anemi (eritropoietin eksikliği) -> diyaliz/nakil'],
        ['KOAH', 'Solunum gazı ve kan pH dengesi', 'Alveol yıkımı ve bronş daralması', 'Nefes darlığı, dokularda kronik hipoksi, kanda CO₂ birikimi'],
      ],
    },
    {
      id: 'biyo-t2-k6-b5',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Diyaliz Sıvısı Saf Su Değildir!',
      content:
        'Birçok öğrenci hemodiyaliz makinesindeki sıvının saf su olduğunu sanır. Eğer diyalizat saf su olsaydı, hastanın kanındaki glikoz, amino asit ve hayati Na⁺ iyonları da difüzyonla kandan çıkıp gider, üstelik alyuvarlar ozmozla su alıp patlardı (hemoliz)! Bu nedenle taze diyalizat sıvısı kanla izotonik hazırlanır; normal düzeyde glikoz ve Na⁺/HCO₃⁻ içerirken üre ve kreatinin hiç içermez. Böylece yalnızca atıklar difüzyonla kandan uzaklaştırılır.',
    },
    {
      id: 'biyo-t2-k6-b6',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Kronik Böbrek Hastalarında Neden Kansızlık (Anemi) Görülür?',
      content:
        'Sistemlerin birbirine ne kadar bağlı olduğunun en çarpıcı klinik kanıtlarından biri kronik böbrek yetmezliği ile kansızlık (anemi) ilişkisidir. Böbrekler yalnızca idrar oluşturmaz; aynı zamanda kemik iliğinde alyuvar üretimini uyaran eritropoietin hormonunun yaklaşık %90’ını salgılar. Böbrek dokusu hasar gördüğünde eritropoietin üretimi düşer, dolaşımdaki alyuvar sayısı azalır ve solunum gazlarının taşınması da dolaylı olarak sekteye uğrar.',
    },
    {
      id: 'biyo-t2-k6-b7',
      type: 'simulation',
      simulationId: 'sim-biyo-sistem-orkestrasi',
      title: 'Tüm Vücut Homeostazi Orkestrası ve Vaka Laboratuvarı',
      intro:
        'Maraton Koşusu, Susuzluk, Tip-1 Diyabet ve Hipertansiyon vakalarını seçerek 5 sistemin zincirleme tepkilerini ve doğru müdahale seçeneklerini test edin.',
    },
  ],
  questions: [
    {
      id: 'biyo-t2-k6-q1',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'Diyabet Çeşitleri',
      difficulty: 'temel',
      question:
        'Tip-1 diyabet ile Tip-2 diyabet arasındaki temel biyolojik fark aşağıdakilerden hangisidir?',
      options: [
        'Tip-1 diyabet ADH eksikliğinden, Tip-2 diyabet tiroksin fazlalığından kaynaklanır.',
        'Tip-1 diyabette pankreas beta hücreleri tahrip olduğu için insülin üretilemez; Tip-2 diyabette ise hedef hücrelerde insülin direnci gelişir.',
        'Tip-1 diyabette kan şekeri düşüktür, Tip-2 diyabette yüksektir.',
        'Yalnızca Tip-2 diyabette idrarda glikoz görülebilir.',
        'Tip-1 diyabet yalnızca böbrek nefronlarının glikoz üretmesiyle oluşur.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Tip-1 diyabet çoğunlukla otoimmün tahribat sonucu pankreasın insülin üretememesidir.',
        'Tip-2 diyabette ise pankreas başlangıçta insülin üretse de hedef doku reseptörleri insüline yeterince yanıt vermez (insülin direnci).',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k6-q2',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'Böbrek Yetmezliği ve Diyaliz',
      difficulty: 'orta',
      svgVisual: DIYALIZ_SORU_SVG,
      question:
        'Şekildeki hemodiyaliz düzeneğinde taze diyalizat sıvısının içine sağlıklı kan düzeyinde glikoz ($90\\text{ mg/dL}$) konulup üre ($0\\text{ mg/dL}$) hiç konulmamasının temel amacı nedir?',
      options: [
        'Hastanın kanına diyalizattan ekstra glikoz pompalamak',
        'Derişim farkı oluşturarak ürenin kandan diyalizata difüzyonla geçmesini sağlamak, buna karşın kandaki glikozun difüzyonla kaybedilmesini önlemek',
        'Diyaliz zarındaki gözenekleri glikozla tıkamak',
        'Kandaki tüm alyuvarları diyalizat sıvısına çekmek',
        'Üreyi diyalizat içinde glikoza dönüştürmek',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Hemodiyaliz, yarı geçirgen zar üzerinden konsantrasyon farkına dayalı pasif difüzyon ilkesiyle çalışır.',
        'Diyalizatta üre 0 olduğundan kandan diyalizata hızla üre geçer; glikoz ise kanla eşit derişimde tutulduğu için net glikoz kaybı yaşanmaz.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k6-q3',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'Sistemlerin Eş Güdümü',
      difficulty: 'temel',
      question:
        'Sıcak bir yaz gününde 10 km koşan ve yeterince su içmeyen bir sporcuda aşağıdakilerden hangilerinin birlikte artması beklenir?',
      options: [
        'ADH salgısı, solunum hızı, kalp atım hızı ve terleme miktarı',
        'İdrar hacmi, parasempatik aktivite ve deri kılcallarının daralması',
        'İnsülin salgısı, idrar seyreltikliği ve uyku hâli',
        'Kalsitonin salgısı, titreme ve soğuk reseptör aktivitesi',
        'Kandaki O2 basıncı, idrar hacmi ve vazokonstriksiyon',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Sıcak havada koşu sırasında artan ısı terlemeyi, artan metabolizma solunum ve kalp atım hızını, terlemeyle su kaybı ise kan ozmotik basıncını yükseltip ADH salgısını artırır.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k6-q4',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'Diyabet Fizyolojisi',
      difficulty: 'orta',
      question:
        'Kontrolsüz şeker hastalığı (diabetes mellitus) olan bir bireyde çok sık idrara çıkma (poliüri) ve şiddetli susama (polidipsi) belirtilerinin gelişmesinin fizyolojik açıklaması hangisidir?',
      options: [
        'Nefron kanallarında geri emilemeyip kalan fazla glikozun ozmotik etkiyle suyu tutarak idrarla birlikte aşırı su kaybına yol açması',
        'Böbreklerin süzmeyi tamamen durdurması',
        'Akciğerlerin soluk vermeyle aşırı glikoz atması',
        'Hipotalamusun susama merkezinin tamamen felç olması',
        'İnsülin fazlalığının mide asidini tamamen nötralize etmesi',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Kan glikozu böbrek proksimal tüpünün taşıyıcı kapasitesini (eşik değeri) aştığında fazla glikoz süzüntüde kalır.',
        'Süzüntüde kalan glikoz ozmotik basıncı yükselttiği için suyun geri emilimini zorlaştırır; bol idrarla su kaybedilince kan ozmotik basıncı artar ve hasta sürekli susar.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k6-q5',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'KOAH ve Solunum Dengesi',
      difficulty: 'orta',
      question:
        'İleri evre KOAH (amfizem) hastalarında alveol duvarlarının harap olup geniş hava keselerine dönüşmesi doğrudan hangi homeostatik soruna yol açar?',
      options: [
        'Gaz değişim yüzey alanının daralması, kanda $CO_2$ birikimi ve kan pH’ının asidik yöne kayması',
        'Akciğerlerin oksijen üretiminin iki katına çıkması',
        'Kanın protein ozmotik basıncının sıfırlanması',
        'Kanda glikozun üreye dönüşmesi',
        'Diyafram kasının düz kasa dönüşmesi',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Alveol bölmeleri yıkıldıkça akciğerin toplam difüzyon yüzey alanı ciddi biçimde azalır.',
        'Yetersiz gaz alışverişi nedeniyle dokulara giden O2 azalır, kanda CO2 birikir ve H+ artışı nedeniyle kronik solunumsal asidoz gelişir.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k6-q6',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'Hipertansiyon',
      difficulty: 'orta',
      question:
        'Uzun yıllar tedavi edilmeyen kronik hipertansiyon (yüksek kan basıncı) aşağıdaki organ ve mekanizmalardan hangisinde doğrudan olumsuz etki oluşturur?',
      options: [
        'Glomerulus kılcallarında aşırı basınçla nefron hasarı ve doku kılcallarında süzülme artışına bağlı ödem riski',
        'İskelet kemiklerinde epifiz plağının yeniden açılması',
        'Mide asidinin bazikleşerek pH 10’a çıkması',
        'Koku reseptörlerinin talamusa bağlanması',
        'Pankreasın tiroksin salgılaması',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Kronik yüksek kan basıncı özellikle hassas böbrek glomerulus kılcallarına, retina ve beyin damarlarına zarar verir; ayrıca Starling dengesinde KB’yi artırarak ödem eğilimini yükseltir.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k6-q7',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'Sistemler Arası Etkileşim',
      difficulty: 'orta',
      question:
        'Kronik böbrek yetmezliği tanısı konan bir hastada aynı zamanda ağır kansızlık (anemi) gelişmesinin temel nedeni aşağıdakilerden hangisidir?',
      options: [
        'Böbreklerin alyuvar üretimini uyaran eritropoietin hormonunu yeterince salgılayamaması',
        'Böbreklerin kan plazmasındaki tüm oksijeni tüketmesi',
        'İdrar kesesinin alyuvarları depolaması',
        'Böbrek yetmezliğinde akciğer alveollerinin tamamen kapanması',
        'Karaciğerin demir depolamayı bırakması',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Kırmızı kemik iliğinde alyuvar yapımını tetikleyen eritropoietin hormonunun büyük bölümü sağlıklı böbrek hücrelerince üretilir.',
        'Böbrek yetmezliğinde bu hormon azaldığından kemik iliğinde yeni alyuvar üretimi yavaşlar ve anemi gelişir.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k6-q8',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'Homeostazi ve Hipotez Kurma',
      difficulty: 'orta',
      question:
        'Bir hastada şu bulgular birlikte gözlenmektedir: Kanda $K^+$ yüksek, $Na^+$ düşük, kan basıncı düşük, idrarda glikoz YOK. Bu hastanın durumunu açıklamak için kurulabilecek en güçlü biyolojik hipotez hangisidir?',
      options: [
        'Pankreastan aşırı insülin salgılanmaktadır.',
        'Böbrek üstü bezinin kabuk bölgesinden yeterli aldosteron salgılanamamaktadır.',
        'Tiroid bezinden aşırı kalsitonin salgılanmaktadır.',
        'Alveollerde sürfaktan üretimi iki katına çıkmıştır.',
        'Hemoglobinin oksijene ilgisi tamamen kaybolmuştur.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Aldosteron böbreklerden Na+ geri emilimini ve K+ atılımını düzenler.',
        'Eksikliğinde Na+ idrarla kaybedilir, K+ kanda birikir, su kaybıyla kan hacmi ve tansiyon düşer; kan şekeri mekanizması doğrudan etkilenmediğinden idrarda glikoz yoktur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k6-q9',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'Asit-Baz Telafisi',
      difficulty: 'ileri',
      question:
        'Ağır kontrolsüz Tip-1 diyabette hücreler glikozu kullanamadığı için aşırı yağ yıkımı gerçekleşir ve kanda asidik keton cisimleri birikerek kan pH’ını düşürür (diyabetik ketoasidoz). Bu hastanın solunum sisteminde görülen çok derin ve hızlı nefes alıp verme (Kussmaul solunumu) tepkisinin homeostatik amacı nedir?',
      options: [
        'Akciğerlerden kanda biriken glikozu buharlaştırarak atmak',
        'Hızlı solunumla kandan daha fazla $CO_2$ uzaklaştırarak $H^+$ derişimini azaltmak ve düşen kan pH’ını dengelemeye çalışmak',
        'Kana daha fazla karbondioksit çekerek kanı daha da asitleştirmek',
        'Böbreklerdeki süzülmeyi tamamen durdurmak',
        'Pankreas beta hücrelerini mekanik basınçla yenilemek',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Metabolik asidozda kan pH’ı tehlikeli biçimde düşer ($H^+$ artar).',
        'Omurilik soğanı bu asitliği telafi etmek için solunum sistemini hızlandırır; nefesle bol CO2 atıldıkça $H^+ + HCO_3^- \\to CO_2 + H_2O$ yönünde serbest H+ tüketilir ve kan pH’ı yükseltilmeye çalışılır.',
        'Bu olay solunum ve metabolik/endokrin sistemler arasındaki güçlü eş güdümün örneğidir. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k6-q10',
      topicId: 'biyo-t2-k6',
      subtopicTag: 'Homeostazi Koruma Stratejileri',
      difficulty: 'ileri',
      question:
        'Aşırı tuzlu beslenmenin uzun vadede hipertansiyona yol açma zinciri aşağıdakilerden hangisinde doğru neden-sonuç sırasıyla verilmiştir?',
      options: [
        'Aşırı tuz -> Kan ozmotik basıncı artar -> Susama ve ADH artışı -> Su tutulur ve kan hacmi artar -> Damar içi kan basıncı (tansiyon) yükselir',
        'Aşırı tuz -> Kan ozmotik basıncı düşer -> ADH sıfırlanır -> Kan hacmi yarıya iner -> Tansiyon yükselir',
        'Aşırı tuz -> Alyuvar sayısı üçe katlanır -> Glikoz emilimi durur -> Tansiyon yükselir',
        'Aşırı tuz -> İnsülin artar -> Damarlar tamamen gevşer -> Tansiyon yükselir',
        'Aşırı tuz -> Diyafram kasılır -> CO2 sıfırlanır -> Tansiyon yükselir',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Yüksek tuz (NaCl) alımı kanın ozmotik basıncını yükseltir.',
        'Buna yanıt olarak susama merkezi ve ADH salgısı uyarılır; böbrekler daha fazla su tutar, toplam kan hacmi artar ve kapalı damar sisteminde hidrostatik kan basıncı (tansiyon) yükselir.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t2-k6-m1',
      concept: 'Tip-1 Diyabet',
      definition: 'Pankreas beta hücrelerinin tahribatı sonucu insülin üretilememesiyle oluşan otoimmün hastalık.',
    },
    {
      id: 'biyo-t2-k6-m2',
      concept: 'Tip-2 Diyabet',
      definition: 'Hedef doku hücrelerinin insüline karşı direnç geliştirmesiyle ortaya çıkan kan şekeri bozukluğu.',
    },
    {
      id: 'biyo-t2-k6-m3',
      concept: 'Hemodiyaliz',
      definition: 'Böbrek yetmezliğinde hasta kanının yarı geçirgen zar ve izotonik diyalizatla atıklardan arındırılması.',
    },
    {
      id: 'biyo-t2-k6-m4',
      concept: 'Hipertansiyon',
      definition: 'Atardamar içi kan basıncının kronik olarak normal sınırların üzerinde seyretmesi.',
    },
    {
      id: 'biyo-t2-k6-m5',
      concept: 'KOAH',
      definition: 'Bronş daralması ve alveol harabiyetiyle solunum gazı alışverişinin ve kan pH dengesinin bozulması.',
    },
    {
      id: 'biyo-t2-k6-m6',
      concept: 'Üremi',
      definition: 'Böbreklerin süzme işlevini yitirmesi sonucu kanda üre ve azotlu atıkların zehirli düzeyde birikmesi.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t2-k6-tf1',
      statement: 'Hemodiyaliz makinesindeki taze diyalizat sıvısı, kandaki tüm maddeleri hızla çekebilmek için saf sudan oluşur.',
      isTrue: false,
      correction: 'Yanlıştır; diyalizat kanla izotoniktir, normal düzeyde glikoz ve elektrolit içerir, yalnızca üre ve fazla atıkları içermez.',
      subtopicTag: 'Böbrek Yetmezliği ve Diyaliz',
    },
    {
      id: 'biyo-t2-k6-tf2',
      statement: 'Kronik böbrek yetmezliği olan bireylerde eritropoietin hormonunun azalmasına bağlı olarak kansızlık (anemi) gelişebilir.',
      isTrue: true,
      correction: 'Doğrudur; böbrekler alyuvar yapımını uyaran eritropoietinin ana kaynağıdır.',
      subtopicTag: 'Sistemler Arası Etkileşim',
    },
    {
      id: 'biyo-t2-k6-tf3',
      statement: 'Tip-2 diyabetin temel mekanizması pankreasın doğuştan tamamen yok olmasıdır.',
      isTrue: false,
      correction: 'Yanlıştır; Tip-2 diyabette temel sorun hedef hücrelerde insülin direnci gelişmesidir.',
      subtopicTag: 'Diyabet Çeşitleri',
    },
    {
      id: 'biyo-t2-k6-tf4',
      statement: 'Aşırı tuz tüketimi su tutulmasını ve kan hacmini artırarak kronik hipertansiyon riskini yükseltir.',
      isTrue: true,
      correction: 'Doğrudur; artan kan ozmotik basıncı ADH ve su tutulumunu artırıp damar içi basıncı yükseltir.',
      subtopicTag: 'Hipertansiyon',
    },
    {
      id: 'biyo-t2-k6-tf5',
      statement: 'KOAH hastalarında alveol yüzey alanının azalması kanda CO2 birikimine ve solunumsal asidoz riskine yol açar.',
      isTrue: true,
      correction: 'Doğrudur; yeterince atılamayan CO2 kanda H+ derişimini artırıp pH’ı düşürür.',
      subtopicTag: 'KOAH ve Solunum Dengesi',
    },
    {
      id: 'biyo-t2-k6-tf6',
      statement: 'Metabolik asit birikiminde solunum sistemi yavaşlayarak vücutta daha fazla CO2 biriktirmeye çalışır.',
      isTrue: false,
      correction: 'Yanlıştır; tam tersine solunum hızlanıp derinleşerek fazla CO2’yi atar ve kan pH’ını yükseltmeye çalışır.',
      subtopicTag: 'Asit-Baz Telafisi',
    },
  ],
};
