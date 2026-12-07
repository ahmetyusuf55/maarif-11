import type { TopicContentData } from '../../curriculum-index';

const KAN_SEKERI_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 275" width="100%" role="img" aria-label="Pankreas insülin ve glukagon hormonları ile karaciğer arasında kan şekeri negatif geri bildirim döngüsü">
  <rect x="0" y="0" width="640" height="275" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Pankreas–Karaciğer Ekseni: İnsülin ve Glukagon ile Kan Şekeri Dengesi</text>

  <!-- Merkez Normal Denge -->
  <rect x="224" y="114" width="192" height="48" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <text x="320" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">Normal Kan Glikozu</text>
  <text x="320" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">(~70 - 110 mg/dL)</text>

  <!-- Üst Döngü: Yemek Sonrası / İnsülin -->
  <rect x="22" y="42" width="166" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="105" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Öğün Sonrası Artış</text>
  <text x="105" y="80" text-anchor="middle" font-size="9.5" fill="#b45309">Kan glikozu yükselir</text>

  <rect x="224" y="42" width="192" height="54" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="320" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Pankreas Beta Hücreleri</text>
  <text x="320" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">İNSÜLİN salgılar</text>

  <rect x="452" y="42" width="168" height="54" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="536" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Glikoz → Glikojen</text>
  <text x="536" y="80" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Hücrelere geçiş artar</text>

  <line x1="188" y1="69" x2="222" y2="69" stroke="#d97706" stroke-width="2.2"/>
  <line x1="416" y1="69" x2="450" y2="69" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 536 96 Q 536 138 418 138" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 3"/>

  <!-- Alt Döngü: Uzun Açlık / Glukagon -->
  <rect x="22" y="186" width="166" height="54" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="105" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Uzun Açlık / Egzersiz</text>
  <text x="105" y="224" text-anchor="middle" font-size="9.5" fill="#b91c1c">Kan glikozu düşer</text>

  <rect x="224" y="186" width="192" height="54" rx="10" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="320" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Pankreas Alfa Hücreleri</text>
  <text x="320" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">GLUKAGON salgılar</text>

  <rect x="452" y="186" width="168" height="54" rx="10" fill="#faf5ff" stroke="#9333ea" stroke-width="1.6"/>
  <text x="536" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Glikojen → Glikoz</text>
  <text x="536" y="224" text-anchor="middle" font-size="9.5" fill="#6b21a8">Karaciğer kana glikoz verir</text>

  <line x1="188" y1="213" x2="222" y2="213" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="416" y1="213" x2="450" y2="213" stroke="#7c3aed" stroke-width="2.2"/>
  <path d="M 536 186 Q 536 144 418 144" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 3"/>

  <text x="320" y="263" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">İnsülin ve glukagon birbirine zıt (antagonist) çalışarak kan şekerini dengede tutar</text>
</svg>`;

const TIROID_FEEDBACK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 195" width="100%" role="img" aria-label="Hipotalamus TRH, Hipofiz TSH ve Tiroid Tiroksin arasındaki negatif geri bildirim ekseni">
  <rect x="0" y="0" width="580" height="195" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Hipotalamus – Hipofiz – Tiroid Geri Bildirim Ekseni</text>

  <rect x="36" y="64" width="132" height="54" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="102" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Hipotalamus</text>
  <text x="102" y="105" text-anchor="middle" font-size="9.5" fill="#1d4ed8">TRH salgılar</text>

  <rect x="224" y="64" width="132" height="54" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="290" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">Ön Hipofiz</text>
  <text x="290" y="105" text-anchor="middle" font-size="9.5" fill="#6d28d9">TSH salgılar</text>

  <rect x="412" y="64" width="132" height="54" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
  <text x="478" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Tiroid Bezi</text>
  <text x="478" y="105" text-anchor="middle" font-size="9.5" fill="#047857">Tiroksin salgılar</text>

  <!-- İleri uyarı okları -->
  <line x1="168" y1="91" x2="222" y2="91" stroke="#2563eb" stroke-width="2.4"/>
  <text x="195" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">(+)</text>
  <line x1="356" y1="91" x2="410" y2="91" stroke="#7c3aed" stroke-width="2.4"/>
  <text x="383" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">(+)</text>

  <!-- Geri bildirim (Negatif) -->
  <path d="M 478 118 L 478 158 L 102 158 L 102 120" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/>
  <line x1="290" y1="158" x2="290" y2="120" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/>
  <rect x="196" y="146" width="188" height="24" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="290" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Yüksek Tiroksin: Negatif Baskılama (-)</text>
</svg>`;

export const BIYO_T2_K2_CONTENT: TopicContentData = {
  id: 'biyo-t2-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t2-k2-b1',
      type: 'text',
      title: '1. Sinir Sistemi ile Endokrin Sistemin Eş Güdümü',
      paragraphs: [
        'İnsan vücudunda homeostazi, birbirini tamamlayan iki büyük düzenleyici sistem tarafından yönetilir: Sinir sistemi ve Endokrin (hormonal) sistem. Sinir sistemi elektriksel impulslarla milisaniyeler içinde hızlı fakat kısa süreli yanıtlar üretirken; endokrin sistem kana salgılanan organik haberciler (hormonlar) aracılığıyla daha yavaş başlayan ancak uzun süre kalıcı düzenlemeler gerçekleştirir.',
        'İki sistemin kesişim noktası ara beyinde yer alan hipotalamustur. Hipotalamus bir yandan otonom sinir sistemini (sempatik ve parasempatik dallar) denetlerken, diğer yandan salgılatıcı (RF) ve durdurucu faktörlerle endokrin sistemin yöneticisi olan hipofiz bezini kontrol eder. Özellikle ADH (vazopressin) ve oksitosin hormonları doğrudan hipotalamusun sinir hücrelerinde sentezlenir, arka hipofizde depolanarak gerektiğinde kana verilir.',
      ],
    },
    {
      id: 'biyo-t2-k2-b2',
      type: 'table',
      title: 'Homeostazide Görev Alan Başlıca Hormonlar ve Etki Mekanizmaları',
      headers: ['Hormon', 'Salgılandığı Bez', 'Hedef Organ(lar)', 'Homeostatik Görevi'],
      rows: [
        ['İnsülin', 'Pankreas (Beta hücreleri)', 'Karaciğer, kas ve yağ dokusu (beyin hariç çoğu hücre)', 'Yükselen kan glikozunun hücrelere geçişini ve karaciğerde glikojen depolanmasını artırarak kan şekerini düşürür.'],
        ['Glukagon', 'Pankreas (Alfa hücreleri)', 'Karaciğer ve yağ dokusu', 'Düşen kan şekerini yükseltmek için karaciğerdeki glikojenin glikoza parçalanıp kana verilmesini sağlar.'],
        ['Tiroksin', 'Tiroid bezi (TSH uyarısıyla)', 'Tüm vücut hücreleri', 'Oksijenli solunumu ve bazal metabolizma hızını artırır; iyot eksikliğinde guatr oluşur.'],
        ['Kalsitonin', 'Tiroid bezi', 'Kemikler, böbrekler', 'Kandaki fazla Ca²⁺ iyonlarının kemiğe geçişini uyararak kan kalsiyumunu düşürür.'],
        ['Parathormon (PTH)', 'Paratiroid bezleri', 'Kemikler, böbrekler, ince bağırsak (D vit. ile)', 'Kemikten kana Ca²⁺ geçişini ve böbrek/bağırsaktan emilimi artırarak kan kalsiyumunu yükseltir.'],
        ['ADH (Vazopressin)', 'Hipotalamus üretir, arka hipofiz salgılar', 'Böbrek toplama kanalları ve distal tüp', 'Böbreklerden suyun geri emilimini artırarak kanın ozmotik basıncını dengeler.'],
        ['Aldosteron', 'Böbrek üstü bezi (Kabuk)', 'Böbrek nefron kanalları', 'Na⁺ ve Cl⁻ iyonlarının geri emilimini, K⁺ iyonunun idrarla atılımını artırır; kan hacmini ve basıncını korur.'],
        ['Adrenalin / Kortizol', 'Böbrek üstü bezi (Öz / Kabuk)', 'Kalp, damarlar, karaciğer, kaslar', 'Stres ve acil durumda kalp atışını, solunumu ve kan glikozunu artırarak vücudu strese uyarlar.'],
      ],
    },
    {
      id: 'biyo-t2-k2-b3',
      type: 'visual',
      title: 'Pankreas–Karaciğer Ekseni: İnsülin ve Glukagon Dengesi',
      description:
        'Karbonhidratlı bir öğünden sonra yükselen kan şekeri, pankreasın beta hücrelerinden insülin salgılanmasını uyarır; insülin glikozun hücrelere alınmasını ve karaciğerde glikojen olarak depolanmasını sağlayarak kan şekerini normale indirir. Uzun süreli açlıkta ise pankreasın alfa hücrelerinden salgılanan glukagon, karaciğerdeki glikojeni glikoza parçalayıp kana vererek kan şekerini yeniden normal sınıra yükseltir.',
      svgMarkup: KAN_SEKERI_SVG,
      caption: 'Şekil 2.2: Antagonist çalışan insülin ve glukagon hormonlarının negatif geri bildirimle kan glikozunu dengelemesi.',
    },
    {
      id: 'biyo-t2-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: İskelet Kasındaki Glikojen Kana Glikoz Olarak Verilmez!',
      content:
        'Öğrenciler glukagon hormonunun hem karaciğerdeki hem de iskelet kaslarındaki glikojeni kana glikoz olarak verdiğini düşünebilmektedir. Oysa iskelet kasları glikoz-6-fosfataz enzimini taşımadığı için kendi depoladığı glikojeni yalnızca kendi kasılma enerjisi için kullanır; kana serbest glikoz veremez! Kan şekerini yükseltmek üzere glikojeni glikoza çevirip kana verebilen temel organ karaciğerdir. İkinci önemli nokta ise beyin hücrelerinin glikoz alımının insüline bağımlı olmamasıdır.',
    },
    {
      id: 'biyo-t2-k2-b5',
      type: 'text',
      title: '2. Su–Tuz Dengesinde ADH ve Aldosteronun Kritik Rolü',
      paragraphs: [
        'Sıcak bir günde çok terlediğimizde veya uzun süre su içmediğimizde kanımızın su oranı azalır, yani kanın ozmotik basıncı yükselir. Hipotalamustaki ozmoreseptörler bu yükselişi anında algılar ve arka hipofizden kana ADH (antidiüretik hormon / vazopressin) salgılanmasını sağlar. ADH böbreklerin distal tüp ve toplama kanallarında su geçirgenliğini artırarak bol miktarda suyun kana geri emilmesini sağlar; böylece daha az hacimli ve koyu (derişik) idrar çıkarılır.',
        'Kanın $Na^+$ (sodyum) düzeyi veya kan basıncı düştüğünde ise böbrek üstü bezinin kabuk bölgesinden aldosteron salgılanır. Aldosteron böbreklerden $Na^+$ ve $Cl^-$ geri emilimini, $K^+$ atılımını artırır. $Na^+$ geri emildikçe su da ozmozla onu izlediği için kan hacmi ve tansiyon normale döner. Aldosteron yetersizliğinde kanda $Na^+$ düşer, $K^+$ artar, tansiyon düşer ve deride bronzlaşma (Addison hastalığı) görülür.',
      ],
    },
    {
      id: 'biyo-t2-k2-b6',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: İyotlu Tuz Kullanımı ve Basit Guatr',
      content:
        'Tiroid bezinin ürettiği tiroksin hormonunun kimyasal yapısında iyot elementi bulunur. Beslenmeyle yeterli iyot alınamadığında tiroid bezi yeterli tiroksin üretemez; kandaki düşük tiroksin düzeyi hipofize negatif geri bildirim yapamadığı için hipofiz sürekli yüksek miktarda TSH salgılamaya devam eder. Sürekli TSH uyarısına maruz kalan tiroid bezinin büyüyerek boyunda şişlik oluşturmasına basit guatr denir. Sofra tuzlarının iyotlanması bu endokrin bozukluğu büyük ölçüde önlemiştir.',
    },
    {
      id: 'biyo-t2-k2-b7',
      type: 'simulation',
      simulationId: 'sim-biyo-endokrin-denge',
      title: 'Kan Şekeri ve Tiroid Hormon Geri Bildirim Labı',
      intro:
        'Öğün sonrası, uzun açlık ve stres senaryolarını seçerek insülin–glukagon ve TSH–tiroksin eksenlerindeki canlı hormon değişimlerini inceleyin.',
    },
  ],
  questions: [
    {
      id: 'biyo-t2-k2-q1',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Endokrin ve Sinir Sistemi',
      difficulty: 'temel',
      question:
        'Aşağıdaki hormonlardan hangisi hipotalamustaki nöronlar tarafından sentezlenip arka hipofizde depolandıktan sonra kana salgılanır?',
      options: ['İnsülin', 'Tiroksin', 'ADH (Vazopressin)', 'Parathormon', 'Aldosteron'],
      correctIndex: 2,
      solutionSteps: [
        'Arka hipofiz bezinden kana verilen iki hormon vardır: ADH (vazopressin) ve oksitosin.',
        'Bu iki hormon gerçekte hipotalamusta üretilir, aksonlarla arka hipofize taşınıp depolanır ve gerektiğinde kana salgılanır.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k2-q2',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Kan Şekeri Düzenlemesi',
      difficulty: 'temel',
      question:
        'Uzun süre yemek yemeyen sağlıklı bir bireyin kan şekerinin kritik düzeyin altına düşmesini önlemek için pankreastan salgılanan hormon ve bu hormonun temel hedef organı hangisidir?',
      options: [
        'İnsülin – Böbrekler',
        'Glukagon – Karaciğer',
        'Kalsitonin – İskelet kasları',
        'ADH – Pankreas',
        'Aldosteron – Tiroid bezi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Açlıkta kan şekeri düştüğünde pankreasın alfa hücrelerinden glukagon salgılanır.',
        'Glukagon karaciğerdeki glikojen depolarının glikoza hidrolizini uyararak kana glikoz verilmesini sağlar.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k2-q3',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Kalsiyum Dengesi',
      difficulty: 'temel',
      question:
        'Kandaki kalsiyum ($Ca^{2+}$) düzeyi normalin altına düştüğünde paratiroid bezinden salgılanan parathormon (PTH) aşağıdakilerden hangisini gerçekleştirerek kalsiyum homeostazisini sağlar?',
      options: [
        'Kandaki kalsiyumun kemik dokusuna depolanmasını hızlandırır.',
        'Böbreklerden kalsiyumun idrarla atılımını artırır.',
        'Kemiklerden kana kalsiyum geçişini, böbrek ve bağırsaklardan ise kalsiyum emilimini artırır.',
        'Pankreastan insülin salgısını artırarak kalsiyumu glikojene dönüştürür.',
        'Tiroid bezinden kalsitonin salgılanmasını hızlandırır.',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Parathormon (PTH), kan kalsiyumunu yükselten hormondur (kalsitonine antagonist çalışır).',
        'Kemik yıkımını uyararak kemikten kana Ca2+ geçmesini, böbreklerden Ca2+ geri emilimini ve aktif D vitamini aracılığıyla bağırsaktan Ca2+ emilimini artırır.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k2-q4',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Tiroid Geri Bildirimi',
      difficulty: 'orta',
      svgVisual: TIROID_FEEDBACK_SVG,
      question:
        'Şemadaki hipotalamus–hipofiz–tiroid eksenine göre, uzun süre iyot eksikliği yaşayan bir bireyin kan değerlerinde ve tiroid bezinde aşağıdakilerden hangisinin görülmesi beklenir?',
      options: [
        'Tiroksin yüksek, TSH düşük, tiroid bezi küçülmüş',
        'Tiroksin düşük, TSH yüksek, sürekli uyarım nedeniyle tiroid bezi büyümüş (basit guatr)',
        'Hem TRH hem TSH tamamen sıfırlanmış, tiroksin aşırı yükselmiş',
        'Kanda kalsiyum sıfırlanmış, insülin düzeyi aşırı artmış',
        'Tiroid bezi iyot olmadan iki kat fazla tiroksin sentezlemiştir',
      ],
      correctIndex: 1,
      solutionSteps: [
        'İyot, tiroksin hormonunun yapısına doğrudan katıldığı için iyot eksikliğinde yeterli tiroksin sentezlenemez (tiroksin düşer).',
        'Kandaki tiroksin düşük kalınca hipotalamus ve ön hipofize negatif baskılama yapılamaz; bunun sonucunda hipofiz sürekli yüksek miktarda TSH salgılar.',
        'Sürekli TSH uyarısı tiroid bezinin büyümesine (basit guatr) yol açar. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k2-q5',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Su ve Elektrolit Hormonları',
      difficulty: 'orta',
      question:
        'Çok tuzlu bir yemek yedikten sonra uzun süre su içmeyen bir bireyin vücudunda meydana gelen olayların doğru sırası aşağıdakilerden hangisidir?\n1. Böbrek toplama kanallarından suyun geri emiliminin artması\n2. Kanın ozmotik basıncının yükselmesi\n3. Arka hipofizden kana ADH salgılanması\n4. Hipotalamustaki ozmoreseptörlerin uyarılması',
      options: ['2 - 4 - 3 - 1', '4 - 2 - 3 - 1', '2 - 3 - 4 - 1', '3 - 2 - 4 - 1', '1 - 2 - 4 - 3'],
      correctIndex: 0,
      solutionSteps: [
        'Tuzlu yemek ve susuzluk önce kanın çözünen yoğunluğunu yani ozmotik basıncını yükseltir (2).',
        'Bu yükselme hipotalamustaki ozmoreseptörleri uyarır (4) ve arka hipofizden kana ADH salgılanır (3).',
        'ADH böbreklerden su geri emilimini artırarak kanın ozmotik basıncını normale döndürür (1). Sıra: 2 - 4 - 3 - 1 (A şıkkı).',
      ],
    },
    {
      id: 'biyo-t2-k2-q6',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Su ve Elektrolit Hormonları',
      difficulty: 'orta',
      question:
        'Hipofiz bezinden yeterli ADH (vazopressin) salgılanamaması sonucu ortaya çıkan "şekersiz diyabet (diabetes insipidus)" hastasında aşağıdakilerden hangisi gözlenir?',
      options: [
        'İdrarda yoğun miktarda glikoz bulunması',
        'Çok az miktarda ve aşırı koyu (derişik) idrar çıkarılması',
        'Böbreklerden su geri emilemediği için çok sık, bol ve seyreltik (sulu) idrara çıkılması ve aşırı susama',
        'Kanda insülin hormonunun tamamen kaybolması',
        'Kanda $Na^+$ miktarının artıp $K^+$ miktarının sıfırlanması',
      ],
      correctIndex: 2,
      solutionSteps: [
        'ADH eksikliğinde böbrek distal tüp ve toplama kanalları suya yeterince geçirgen olamaz ve su geri emilemez.',
        'Sonuç olarak birey günde çok yüksek hacimde seyreltik idrar çıkarır ve kaybettiği suyu telafi etmek için aşırı susar; ancak insülin normal olduğundan idrarda glikoz YOKTUR.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k2-q7',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Hormon Etkileşimleri',
      difficulty: 'orta',
      question:
        'Aşağıdaki hormon çiftlerinden hangisi insan vücudunda belirli bir iç denge değişkeni üzerinde birbirine zıt (antagonist) etki gösterir?',
      options: [
        'Adrenalin – Glukagon',
        'Kalsitonin – Parathormon',
        'Adrenalin – Kortizol',
        'TSH – Tiroksin (hedef metabolizma hızı bakımından)',
        'ADH – Aldosteron (kan hacmi bakımından)',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kalsitonin kan Ca2+ düzeyini düşürürken parathormon (PTH) kan Ca2+ düzeyini yükseltir; yani tam antagonist çift oluştururlar.',
        'Adrenalin, glukagon ve kortizol ise kan şekerini aynı yönde (yükseltici) etkiler; ADH ve aldosteron da kan hacmini destekler.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k2-q8',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Böbrek Üstü Bezi Hormonları',
      difficulty: 'orta',
      question:
        'Böbrek üstü bezinin kabuk bölgesinden salgılanan aldosteron hormonunun kanda normalin altına düşmesi durumunda aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'Böbreklerden $Na^+$ geri emilimi azalır, kanda $K^+$ birikir ve kan basıncı düşer.',
        'Kanda $Na^+$ aşırı yükselir ve hipertansiyon gelişir.',
        'Karaciğerdeki tüm glikojen birkaç dakikada kana boşalır.',
        'Böbreklerden glikoz geri emilimi tamamen durur.',
        'Kandaki oksijen taşıma kapasitesi iki katına çıkar.',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Aldosteron normalde böbreklerden Na+ geri emilimini ve K+ atılımını artırır.',
        'Eksikliğinde (ör. Addison hastalığı) Na+ idrarla kaybedilir, K+ kanda birikir, su kaybına bağlı kan hacmi ve tansiyon düşer.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k2-q9',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Stres Hormonları',
      difficulty: 'ileri',
      question:
        'Uzun süreli psikolojik veya fiziksel stres altında böbrek üstü bezi kabuğundan salgılanan kortizol hormonunun uzun süre yüksek kalması bireyde aşağıdaki sonuçlardan hangisine yol açabilir?',
      options: [
        'Kan şekerinin kronik olarak düşmesi (hipoglisemi)',
        'Protein ve yağların glikoza dönüşümünün artması, kan şekerinin yükselmesi ve bağışıklık yanıtının baskılanması',
        'Kemiklerde kalsiyum birikiminin aşırı artması',
        'Kalp atışının dakikada 30’un altına düşmesi',
        'Tiroid bezinden iyot salgılanması',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kortizol uzun süreli stres hormonudur; amino asit (protein) ve yağ asitlerinden karaciğerde glikoz sentezini (glukoneogenez) uyararak kan şekerini yükseltir.',
        'Aynı zamanda yüksek düzeyde ve uzun süreli kortizol, lenfosit aktivitesini azaltarak bağışıklık sistemini baskılar.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k2-q10',
      topicId: 'biyo-t2-k2',
      subtopicTag: 'Kan Şekeri ve Karaciğer',
      difficulty: 'ileri',
      question:
        'Sağlıklı bir bireyin 12 saatlik açlık sonrasında kan glikoz düzeyinin $85\\text{ mg/dL}$ civarında sabit kalabildiği ölçülmüştür. Bu süreçte kan glikozunun korunmasına doğrudan katkı sağlayan mekanizma aşağıdakilerden hangisidir?',
      options: [
        'İskelet kaslarındaki glikojenin glukagon etkisiyle parçalanıp kana glikoz olarak verilmesi',
        'Glukagonun karaciğerdeki glikojen yıkımını uyararak kana glikoz salınımını sağlaması',
        'Pankreas beta hücrelerinin bol miktarda insülin salgılayarak karaciğerden glikoz çıkışını artırması',
        'Böbreklerin idrardaki üreyi glikoza çevirip kana vermesi',
        'Kalsitoninin bağırsaklardan glikoz emilimini artırması',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Açlıkta pankreasın alfa hücreleri glukagon salgılar ve karaciğerdeki glikojen depoları glikoza dönüştürülerek kana verilir.',
        'İskelet kasları depoladığı glikojeni kana glikoz olarak veremez; yalnızca kendi metabolizmasında kullanır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t2-k2-m1',
      concept: 'İnsülin',
      definition: 'Yemek sonrası yükselen kan glikozunu hücrelere aldırıp karaciğerde glikojen olarak depolatan hormon.',
    },
    {
      id: 'biyo-t2-k2-m2',
      concept: 'Glukagon',
      definition: 'Açlıkta karaciğerdeki glikojeni glikoza çevirip kana vererek kan şekerini yükselten hormon.',
    },
    {
      id: 'biyo-t2-k2-m3',
      concept: 'Parathormon (PTH)',
      definition: 'Kemikten kana Ca2+ geçişini ve böbrek/bağırsaktan emilimi artırarak kan kalsiyumunu yükselten hormon.',
    },
    {
      id: 'biyo-t2-k2-m4',
      concept: 'ADH (Vazopressin)',
      definition: 'Hipotalamusta üretilip arka hipofizden salgılanan ve böbreklerden su geri emilimini artıran hormon.',
    },
    {
      id: 'biyo-t2-k2-m5',
      concept: 'Aldosteron',
      definition: 'Böbreklerden Na+ geri emilimini ve K+ atılımını artırarak elektrolit ve kan basıncı dengesini koruyan hormon.',
    },
    {
      id: 'biyo-t2-k2-m6',
      concept: 'Tiroksin',
      definition: 'Yapısında iyot bulunan, tüm vücut hücrelerinde oksijenli solunumu ve metabolizma hızını artıran hormon.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t2-k2-tf1',
      statement: 'ADH ve oksitosin hormonları arka hipofiz bezinin kendi hücrelerinde sentezlenir.',
      isTrue: false,
      correction: 'Yanlıştır; bu iki hormon hipotalamustaki sinir hücrelerinde sentezlenir, arka hipofizde yalnızca depolanıp kana verilir.',
      subtopicTag: 'Hipotalamus-Hipofiz Ekseni',
    },
    {
      id: 'biyo-t2-k2-tf2',
      statement: 'İskelet kaslarındaki glikojen depoları açlık sırasında kana serbest glikoz olarak verilebilir.',
      isTrue: false,
      correction: 'Yanlıştır; iskelet kasları glikojeni yalnızca kendi kasılma enerjisi için kullanır, kana glikoz veren organ karaciğerdir.',
      subtopicTag: 'Kan Şekeri Düzenlemesi',
    },
    {
      id: 'biyo-t2-k2-tf3',
      statement: 'Kalsitonin ve parathormon kan kalsiyum düzeyini düzenlemede birbirine zıt (antagonist) çalışır.',
      isTrue: true,
      correction: 'Doğrudur; kalsitonin kan Ca2+ düzeyini düşürürken parathormon kan Ca2+ düzeyini yükseltir.',
      subtopicTag: 'Kalsiyum Dengesi',
    },
    {
      id: 'biyo-t2-k2-tf4',
      statement: 'İyot eksikliğinde kandaki tiroksin azaldığı için hipofizden TSH salgılanması da tamamen durur.',
      isTrue: false,
      correction: 'Yanlıştır; tiroksin düşük olduğu için negatif geri bildirim azalır ve hipofiz aksine çok yüksek miktarda TSH salgılar (guatr).',
      subtopicTag: 'Tiroid Geri Bildirimi',
    },
    {
      id: 'biyo-t2-k2-tf5',
      statement: 'Şekersiz diyabet (ADH eksikliği) hastalarının idrarında yüksek miktarda glikoz bulunur.',
      isTrue: false,
      correction: 'Yanlıştır; şekersiz diyabette sorun insülin değil ADH eksikliğidir; idrar çok suludur ama içinde glikoz yoktur.',
      subtopicTag: 'Su ve Elektrolit Hormonları',
    },
    {
      id: 'biyo-t2-k2-tf6',
      statement: 'Aldosteron böbreklerden Na+ geri emilimini artırırken K+ iyonlarının idrarla atılımını teşvik eder.',
      isTrue: true,
      correction: 'Doğrudur; bu sayede kanın sodyum-potasyum dengesi ve kan hacmi korunur.',
      subtopicTag: 'Böbrek Üstü Bezi Hormonları',
    },
  ],
};
