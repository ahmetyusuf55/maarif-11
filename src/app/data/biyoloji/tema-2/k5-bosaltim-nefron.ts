import type { TopicContentData } from '../../curriculum-index';

const NEFRON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="100%" role="img" aria-label="Nefronun yapısı ve idrar oluşumunun 3 aşaması: süzülme, geri emilim ve salgılama haritası">
  <rect x="0" y="0" width="640" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Nefron Kanalı Boyunca Süzülme, Geri Emilim ve Salgılama Haritası</text>

  <!-- 1. Malpighi Cisimciği -->
  <circle cx="96" cy="112" r="38" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
  <circle cx="96" cy="112" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="96" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Glomerulus</text>
  <text x="96" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">1. Süzülme (Pasif)</text>
  <text x="96" y="166" text-anchor="middle" font-size="9.5" fill="#78350f">Bowman Kapsülü</text>
  <text x="96" y="180" text-anchor="middle" font-size="9" fill="#64748b">~180 L/gün süzüntü</text>

  <!-- Nefron Kanal Yolu -->
  <path d="M 134 112 L 245 112 L 245 218 Q 285 248 325 218 L 325 112 L 485 112 L 485 236" fill="none" stroke="#0284c7" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 134 112 L 245 112 L 245 218 Q 285 248 325 218 L 325 112 L 485 112 L 485 236" fill="none" stroke="#e0f2fe" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- 2. Proksimal Tüp -->
  <rect x="148" y="48" width="128" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="212" y="65" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Proksimal Tüp</text>
  <text x="212" y="81" text-anchor="middle" font-size="9" fill="#047857">Glikoz &amp; AA %100 geri emilim</text>

  <!-- 3. Henle Kulpu -->
  <rect x="200" y="246" width="174" height="24" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="287" y="262" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Henle: İnen Su | Çıkan Tuz (NaCl)</text>

  <!-- 4. Distal Tüp -->
  <rect x="336" y="48" width="140" height="44" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="406" y="65" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Distal Tüp (Salgılama)</text>
  <text x="406" y="81" text-anchor="middle" font-size="9" fill="#6d28d9">H+, K+, ilaç atılır | Aldosteron</text>

  <!-- 5. Toplama Kanalı -->
  <rect x="504" y="114" width="120" height="82" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.4"/>
  <text x="564" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Toplama Kanalı</text>
  <text x="564" y="150" text-anchor="middle" font-size="9" fill="#b91c1c">ADH ile Su (%99)</text>
  <text x="564" y="165" text-anchor="middle" font-size="9" fill="#b91c1c">Üre ~%50 geri emilim</text>
  <text x="564" y="184" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">→ ~1,5 L/gün İdrar</text>
</svg>`;

const NEFRON_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 195" width="100%" role="img" aria-label="1, 2, 3 ve 4 ile numaralandırılmış nefron bölümleri: Bowman kapsülü, proksimal tüp, Henle kulpu, toplama kanalı">
  <rect x="0" y="0" width="580" height="195" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Numaralandırılmış Nefron Bölümleri (1 – 4)</text>

  <circle cx="88" cy="96" r="32" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <circle cx="88" cy="96" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <circle cx="88" cy="48" r="12" fill="#f59e0b"/>
  <text x="88" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1</text>

  <path d="M 120 96 L 235 96 L 235 156 Q 270 176 305 156 L 305 96 L 455 96 L 455 170" fill="none" stroke="#0284c7" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 120 96 L 235 96 L 235 156 Q 270 176 305 156 L 305 96 L 455 96 L 455 170" fill="none" stroke="#e0f2fe" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>

  <circle cx="178" cy="64" r="12" fill="#059669"/>
  <text x="178" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2</text>

  <circle cx="270" cy="144" r="12" fill="#2563eb"/>
  <text x="270" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3</text>

  <circle cx="492" cy="134" r="12" fill="#dc2626"/>
  <text x="492" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">4</text>

  <text x="88" y="146" text-anchor="middle" font-size="9.5" fill="#475569">Malpighi</text>
  <text x="178" y="122" text-anchor="middle" font-size="9.5" fill="#475569">Proksimal</text>
  <text x="270" y="186" text-anchor="middle" font-size="9.5" fill="#475569">Henle Kulpu</text>
  <text x="455" y="186" text-anchor="middle" font-size="9.5" fill="#475569">Toplama Kanalı</text>
</svg>`;

export const BIYO_T2_K5_CONTENT: TopicContentData = {
  id: 'biyo-t2-k5',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t2-k5-b1',
      type: 'text',
      title: '1. Azotlu Atıklar ve Böbreklerin Homeostazideki İşlevleri',
      paragraphs: [
        'Hücrelerde proteinlerin ve nükleik asitlerin yıkımı sonucu zehirli amonyak ($NH_3$) açığa çıkar. Suda yaşayan canlılar bol suya eriştikleri için amonyağı doğrudan atabilirken, karasal yaşama uyum sağlamış memeliler (insan dâhil) su tasarrufu yapabilmek için karaciğerde ornitin döngüsüyle amonyağı çok daha az zehirli üreye çevirip böbreklerden atar; kuşlar, sürüngenler ve böcekler ise en az su gerektiren ürik asit kristalleri şeklinde uzaklaştırır.',
        'Böbrekler yalnızca metabolik atıkları (üre, ürik asit, kreatinin) uzaklaştıran bir filtre değildir; aynı zamanda su ve elektrolit dengesini (ozmoregülasyon), kan pH dengesini ($H^+$ atımı ve $HCO_3^-$ geri emilimi), kan basıncını ve kırmızı kemik iliğinde alyuvar yapımını uyaran eritropoietin hormonu üretimini yürüten temel homeostazi organıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-b2',
      type: 'text',
      title: '2. Nefronun Yapısı ve İdrar Oluşumunun Üç Aşaması',
      paragraphs: [
        'Her böbrekte yaklaşık 1 milyon adet mikroskobik süzme birimi olan nefron bulunur. Bir nefron; glomerulus kılcalı ile onu saran Bowman kapsülünden (ikisi birlikte Malpighi cisimciği), proksimal tüp, Henle kulpu, distal tüp ve idrar toplama kanalından oluşur.',
        'Glomerulus kılcalı diğer vücut kılcallarından farklı olarak iki atardamar (getirici ve götürücü atardamar) arasında yer alır; bu nedenle kan basıncı tüm boyunca oldukça yüksek (~$70\\text{ mmHg}$) ve sabittir. Bu yüksek basınç nedeniyle glomerulustan Bowman kapsülüne yalnızca tek yönlü süzülme gerçekleşir, geri emilim olmaz.',
        'İdrar oluşumu üç aşamada tamamlanır: (1) Süzülme (Filtrasyon): Yüksek kan basıncıyla ATP harcanmadan (pasif) su, glikoz, amino asit, tuzlar, vitaminler ve ürenin Bowman kapsülüne geçmesidir; kan hücreleri ve büyük plazma proteinleri geçemez (~180 L/gün süzüntü). (2) Geri Emilim (Reabsorpsiyon): Yararlı maddelerin difüzyon, ozmoz ve aktif taşıma (ATP harcanarak) ile kana geri alınmasıdır; sağlıklı insanda glikoz ve amino asitlerin %100’ü proksimal tüpte, suyun ~%99’u (ADH etkili), $Na^+$’un ~%99,5’i (Aldosteron etkili) ve ürenin ~%50’si geri emilir; kreatinin geri emilmez (~1,5 L/gün idrar). (3) Salgılama (Sekresyon): Süzülmeyle geçemeyen bazı ilaçlar (ör. penisilin), boyalar, $H^+$, $K^+$ ve $NH_3$ gibi maddelerin ATP harcanarak aktif taşımayla kılcallardan doğrudan proksimal ve distal tüplere aktarılmasıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-b3',
      type: 'visual',
      title: 'Nefronda Süzülme, Geri Emilim ve Salgılama Haritası',
      description:
        'Böbrekler günde yaklaşık 180 litre sıvıyı glomerulustan pasif olarak süzer. Proksimal tüpte glikoz ve amino asitlerin tamamı, Henle kulpunun inen kolunda su, çıkan kolunda tuz (NaCl), distal tüp ve toplama kanalında ise ADH ve Aldosteron kontrolünde su ile sodyum geri emilir; distal tüpte salgılama ile H+ ve ilaçlar aktif olarak idrara verilir.',
      svgMarkup: NEFRON_SVG,
      caption: 'Şekil 2.5: 180 litrelik süzüntüden ~1,5 litrelik idrara uzanan seçici geri emilim ve salgılama süreçleri.',
    },
    {
      id: 'biyo-t2-k5-b4',
      type: 'table',
      title: 'İdrar Oluşumunun Üç Aşamasının Karşılaştırılması',
      headers: ['Aşama', 'Gerçekleştiği Yer', 'ATP Tüketimi', 'Taşınan Başlıca Maddeler'],
      rows: [
        ['Süzülme (Filtrasyon)', 'Glomerulus -> Bowman kapsülü', 'Harcanmaz (pasif, yüksek kan basıncı)', 'Su, glikoz, amino asit, iyonlar, vitaminler, üre, kreatinin (protein ve kan hücresi geçmez)'],
        ['Geri Emilim (Reabsorpsiyon)', 'Proksimal tüp, Henle kulpu, Distal tüp, Toplama kanalı', 'Harcanır (aktif taşıma + ozmoz/difüzyon)', 'Glikoz (%100), amino asit (%100), su (~%99), Na⁺ (~%99,5), HCO₃⁻, üre (~%50)'],
        ['Salgılama (Sekresyon)', 'Nefron kılcalları -> Proksimal ve Distal tüp', 'Harcanır (aktif taşıma)', 'H⁺ iyonları, K⁺, NH₃, antibiyotikler (penisilin), gıda boyaları ve zehirli artıklar'],
      ],
    },
    {
      id: 'biyo-t2-k5-b5',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Üre Böbrekte Üretilmez ve Tamamı İdrarla Atılmaz!',
      content:
        'İki büyük yanılgıyı mutlaka ayırın: (1) Üre böbreklerde sentezlenmez! Amonyağı üreye dönüştüren organ karaciğerdir; böbrekler yalnızca kanla gelen üreyi süzüp uzaklaştırır. (2) Süzülen ürenin %100’ü atılmaz; böbrek öz bölgesinde ozmotik yoğunluğu korumak için ürenin yaklaşık %50’si pasif difüzyonla geri emilir. Buna karşılık sağlıklı bir insanda glikoz ve amino asitlerin %100’ü geri emilir; idrarda glikoz veya kan proteini/alyuvar bulunması bir patolojiye (diyabet veya glomerulus hasarı) işaret eder.',
    },
    {
      id: 'biyo-t2-k5-b6',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Kafein/Alkol Sonrası Sık İdrara Çıkma ve Soğuk Hava Etkisi',
      content:
        'Kahve, çay (kafein) veya alkol tüketildiğinde arka hipofizden ADH (vazopressin) salgısı geçici olarak baskılanır; toplama kanallarından su geri emilimi azaldığı için daha sık ve açık renkli (seyreltik) idrara çıkılır. Kışın soğuk havada daha sık idrara çıkmamızın nedeni ise deri damarlarının daralmasıyla (vazokonstriksiyon) iç organlardaki kan basıncının hafifçe yükselmesi ve glomerulustan süzülme hızının artmasıdır.',
    },
    {
      id: 'biyo-t2-k5-b7',
      type: 'simulation',
      simulationId: 'sim-biyo-nefron-denge',
      title: 'İnteraktif Nefron Su ve Elektrolit Dengesi Haritası',
      intro:
        'Su tüketimini ve tuz alımını değiştirerek glikoz, su, Na+ ve ürenin nefron boyunca geri emilim yüzdelerini ve ADH/Aldosteron etkisini gözlemleyin.',
    },
  ],
  questions: [
    {
      id: 'biyo-t2-k5-q1',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'Glomerulus ve Süzülme',
      difficulty: 'temel',
      question:
        'Sağlıklı bir insanın glomerulus kılcallarından Bowman kapsülüne geçen süzüntüde aşağıdakilerden hangisinin bulunması BEKLENMEZ?',
      options: ['Glikoz', 'Üre', 'Sodyum ($Na^+$) iyonları', 'Alyuvar ve büyük plazma proteinleri (albümin)', 'Su ve amino asitler'],
      correctIndex: 3,
      solutionSteps: [
        'Süzülme sırasında küçük moleküller (su, glikoz, amino asit, iyonlar, vitaminler, üre, kreatinin) Bowman kapsülüne geçer.',
        'Kan hücreleri (alyuvar, akyuvar) ve büyük plazma proteinleri (albümin, fibrinojen) normalde süzülme bariyerinden geçemez.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-q2',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'İdrar Oluşumu Aşamaları',
      difficulty: 'temel',
      question:
        'Nefronda idrar oluşum aşamaları olan süzülme, geri emilim ve salgılama süreçlerinden hangileri sırasında ATP enerjisi harcanır?',
      options: [
        'Yalnız süzülme',
        'Yalnız geri emilim',
        'Süzülme ve geri emilim',
        'Geri emilim ve salgılama',
        'Süzülme, geri emilim ve salgılama',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Süzülme (filtrasyon) glomerulusun yüksek kan basıncıyla gerçekleşen tamamen pasif bir süreçtir; ATP harcanmaz.',
        'Geri emilimde (ör. glikoz, amino asit, Na+ aktif taşınması) ve salgılamada (H+, K+, ilaçların aktif boşaltımı) ATP harcanır.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-q3',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'Glomerulus Özellikleri',
      difficulty: 'temel',
      question:
        'Glomerulus kılcal damarlarını vücudun diğer doku kılcallarından ayıran temel yapısal ve işlevsel özellik aşağıdakilerden hangisidir?',
      options: [
        'Bir atardamar ile bir toplardamar arasında yer alması',
        'İki atardamar arasında yer alması, yüksek sabit kan basıncına sahip olması ve yalnızca süzülme yapması',
        'İçinde geri emilimin süzülmeden çok daha hızlı gerçekleşmesi',
        'Kan basıncının sıfıra yakın olması',
        'Alyuvarları doğrudan Bowman kapsülüne geçirmesi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Vücut kılcalları atardamar ile toplardamar arasındadır ve hem süzülme hem geri emilim yapar.',
        'Glomerulus ise getirici ve götürücü iki atardamar arasındadır; kan basıncı tüm boyunca yüksek (~70 mmHg) ve sabit kaldığından yalnızca süzülme gerçekleşir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-q4',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'Nefron Bölümleri',
      difficulty: 'orta',
      svgVisual: NEFRON_SORU_SVG,
      question:
        'Şekilde 1, 2, 3 ve 4 ile numaralandırılmış nefron bölümleriyle ilgili aşağıdaki eşleştirmelerden hangisi doğrudur?',
      options: [
        '1: Glikozun %100 geri emildiği proksimal tüp',
        '2: Sağlıklı insanda glikoz ve amino asitlerin tamamının geri emildiği proksimal tüp',
        '3: Yalnızca süzülmenin gerçekleştiği Malpighi cisimciği',
        '4: Suya tamamen geçirimsiz olan çıkan Henle kolu',
        '2: ADH etkisinin yalnızca burada görüldüğü toplama kanalı',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Şemada 1: Malpighi cisimciği (glomerulus + Bowman kapsülü — süzülme), 2: Proksimal tüp (glikoz ve amino asitlerin %100 geri emilimi), 3: Henle kulpu, 4: İdrar toplama kanalıdır.',
        'Bu nedenle doğru eşleştirme B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-q5',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'Henle Kulpu',
      difficulty: 'orta',
      question:
        'Henle kulpunun inen kolu ve çıkan kolunun geçirgenlik özellikleriyle ilgili doğru ifade hangisidir?',
      options: [
        'İnen kol suya geçirgen, tuza geçirimsizdir; çıkan kol ise suya geçirimsiz, tuza ($NaCl$) geçirgendir.',
        'Her iki kol da yalnızca glikoz ve protein geri emilimi yapar.',
        'İnen kol suya geçirimsiz, çıkan kol ise yalnızca suya geçirgendir.',
        'Her iki kol da hiçbir maddenin geçişine izin vermez.',
        'Çıkan kolda yalnızca alyuvar geri emilimi yapılır.',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Henle kulpunun inen kolu suya yüksek derecede geçirgendir ancak tuzlara geçirimsizdir (su ozmozla geri emilir, süzüntü yoğunlaşır).',
        'Çıkan kol ise suya geçirimsizdir, buna karşılık Na+ ve Cl- iyonlarının geri emilimini sağlar (böbrek öz bölgesini hipertonik tutar).',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-q6',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'Geri Emilim Yüzdeleri',
      difficulty: 'orta',
      question:
        'Sağlıklı bir bireyde Bowman kapsülüne süzülen glikoz, su, üre ve kreatinin maddelerinin geri emilim yüzdeleri büyükten küçüğe nasıl sıralanır?',
      options: [
        'Kreatinin > Üre > Su > Glikoz',
        'Glikoz (%100) > Su (~%99) > Üre (~%50) > Kreatinin (%0)',
        'Üre (%100) > Glikoz (%99) > Su (%50) > Kreatinin (%10)',
        'Su (%100) > Kreatinin (%99) > Glikoz (%50) > Üre (%0)',
        'Glikoz (%100) = Üre (%100) > Su (%50) > Kreatinin (%0)',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Sağlıklı bireyde glikozun %100’ü, suyun yaklaşık %99’u, ürenin yaklaşık %50’si geri emilir; kas yıkım artığı olan kreatinin ise hiç geri emilmez (%0) ve tamamı idrarla atılır.',
        'Sıralama: Glikoz > Su > Üre > Kreatinin (B şıkkı).',
      ],
    },
    {
      id: 'biyo-t2-k5-q7',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'Böbrek Atardamarı ve Toplardamarı',
      difficulty: 'orta',
      question:
        'Sağlıklı bir bireyin böbrek atardamarı ile böbrek toplardamarı karşılaştırıldığında, böbrek toplardamarındaki kanda aşağıdakilerden hangisinin miktarının daha az olması beklenir?',
      options: [
        'Karbondioksit ($CO_2$)',
        'Üre ve oksijen ($O_2$)',
        'Alyuvar sayısı',
        'Plazma albümin proteini',
        'Kan hücrelerinin toplam hacmi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Böbrek hücreleri yoğun aktif taşıma (ATP) yaptığı için O2 tüketip CO2 üretir; ayrıca böbrek süzüntüsündeki ürenin yaklaşık yarısı idrarla atılır.',
        'Bu nedenle böbrekten çıkan böbrek toplardamarında hem üre hem de O2 derişimi böbrek atardamarına göre daha azdır (CO2 ise daha fazladır; alyuvar ve plazma proteini değişmez).',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-q8',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'Kan pH ve Böbrek',
      difficulty: 'orta',
      question:
        'Kanda asitlik arttığında (kan pH’ı normal $7{,}4$ değerinin altına düştüğünde) böbrek nefronları homeostaziyi korumak için hangi doğrudan tepkiyi verir?',
      options: [
        'Distal tüpe daha fazla $H^+$ iyonu salgılayıp idrarı asitleştirir ve $HCO_3^-$ (bikarbonat) geri emilimini artırır.',
        'Kana daha fazla $H^+$ iyonu geri emer ve tüm bikarbonatı idrarla atar.',
        'Glomerulustan süzülmeyi tamamen durdurur.',
        'İdrara bol miktarda glikoz ve amino asit salgılar.',
        'Amonyağı glikoza dönüştürerek kana verir.',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Böbrekler kan pH’ını uzun vadede düzenleyen temel organdır.',
        'Kan asitleştiğinde (fazla H+) nefronlar aktif salgılamayla H+ iyonlarını idrara atar ve bazik tampon olan bikarbonatı (HCO3-) kana geri emerek pH’ı 7,4’e yükseltir.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-q9',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'Klinik İdrar Analizi',
      difficulty: 'ileri',
      question:
        'Bir hastanın idrar tahlilinde yoğun miktarda albümin proteini ve alyuvar bulunduğu saptanmıştır. Bu bulgu nefronun hangi yapısında bir hasar (iltihap/yırtılma) olduğunu öncelikle düşündürür?',
      options: [
        'Glomerulus kılcalları ve Bowman kapsülü süzme bariyerinde',
        'İdrar kesesinin (mesane) düz kaslarında',
        'Henle kulpunun yalnızca çıkan kolunda',
        'Hipotalamustaki ozmoreseptörlerde',
        'Karaciğerin ornitin döngüsü enzimlerinde',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Normalde büyük plazma proteinleri (albümin) ve alyuvarlar glomerulus süzme bariyerinden Bowman kapsülüne hiç geçemez.',
        'İdrarda protein ve alyuvar görülmesi (proteinüri/hematüri) öncelikle glomerulus kılcal geçirgenliğinin bozulduğunu (ör. glomerülonefrit) gösterir.',
        'Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k5-q10',
      topicId: 'biyo-t2-k5',
      subtopicTag: 'Azotlu Atıklar ve Su Tasarrufu',
      difficulty: 'ileri',
      question:
        'Çöl ortamında yaşayan bir kanguru faresi ile tatlı suda yaşayan bir alabalığın boşaltım adaptasyonları kıyaslandığında, kanguru faresinde aşağıdakilerden hangisinin belirgin biçimde daha gelişmiş olması beklenir?',
      options: [
        'Amonyağı doğrudan bol suyla atmasını sağlayan solungaç yüzey alanı',
        'Suyu maksimum düzeyde geri emebilmek için çok uzun Henle kulpları ve yüksek ADH duyarlılığı',
        'Glomerulus çapının aşırı büyüyerek günde litrelerce sulu idrar üretmesi',
        'Hücrelerinde kontraktil kofulların bulunması',
        'Üreyi tekrar amonyağa çeviren böbrek enzimleri',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Karasal ve özellikle çöl memelilerinde (kanguru faresi) su kaybını en aza indirmek için nefronların Henle kulpları çok uzundur.',
        'Uzun Henle kulpu böbrek öz bölgesinde çok yüksek ozmotik yoğunluk oluşturur ve ADH etkisiyle suyun neredeyse tamamı geri emilerek çok az ve aşırı yoğun idrar çıkarılır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t2-k5-m1',
      concept: 'Nefron',
      definition: 'Böbreğin süzülme, geri emilim ve salgılama süreçlerini yürüten mikroskobik işlev birimi.',
    },
    {
      id: 'biyo-t2-k5-m2',
      concept: 'Glomerulus',
      definition: 'İki atardamar arasında yer alan, yüksek sabit basınçla yalnızca pasif süzülme yapan kılcal yumak.',
    },
    {
      id: 'biyo-t2-k5-m3',
      concept: 'Proksimal Tüp',
      definition: 'Sağlıklı bireylerde süzülen glikoz ve amino asitlerin %100’ünün geri emildiği nefron bölümü.',
    },
    {
      id: 'biyo-t2-k5-m4',
      concept: 'Salgılama (Sekresyon)',
      definition: 'İlaçlar, H+ ve K+ gibi maddelerin ATP harcanarak kılcallardan doğrudan nefron kanalına verilmesi.',
    },
    {
      id: 'biyo-t2-k5-m5',
      concept: 'Eritropoietin',
      definition: 'Oksijen azlığında ağırlıklı olarak böbreklerden salgılanıp kırmızı kemik iliğinde alyuvar yapımını uyaran hormon.',
    },
    {
      id: 'biyo-t2-k5-m6',
      concept: 'Kreatinin',
      definition: 'Süzülüp Bowman kapsülüne geçen ancak nefron kanallarından hiç geri emilmeden tamamı atılan kas metaboliti.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t2-k5-tf1',
      statement: 'Amonyağın üreye dönüştürülmesi böbrek nefronlarının içinde gerçekleşir.',
      isTrue: false,
      correction: 'Yanlıştır; amonyak karaciğerde ornitin döngüsüyle üreye çevrilir, böbrekler yalnızca kanla gelen üreyi süzer.',
      subtopicTag: 'Azotlu Atıklar',
    },
    {
      id: 'biyo-t2-k5-tf2',
      statement: 'Glomerulustan Bowman kapsülüne süzülme olayı ATP harcanmadan yüksek kan basıncıyla gerçekleşir.',
      isTrue: true,
      correction: 'Doğrudur; süzülme pasif bir süreçtir, ATP geri emilim ve salgılamada harcanır.',
      subtopicTag: 'İdrar Oluşumu Aşamaları',
    },
    {
      id: 'biyo-t2-k5-tf3',
      statement: 'Sağlıklı bir insanın Bowman kapsülüne süzülen ürenin tamamı (%100’ü) geri emilmeden idrarla atılır.',
      isTrue: false,
      correction: 'Yanlıştır; ürenin yaklaşık %50’si pasif difüzyonla geri emilir. %0 geri emilen madde kreatinindir.',
      subtopicTag: 'Geri Emilim Yüzdeleri',
    },
    {
      id: 'biyo-t2-k5-tf4',
      statement: 'Henle kulpunun inen kolu suya geçirgenken, çıkan kolu suya geçirimsiz olup tuz geri emilimi yapar.',
      isTrue: true,
      correction: 'Doğrudur; bu zıt geçirgenlik böbrek öz bölgesinde yüksek ozmotik yoğunluk oluşturarak su tasarrufu sağlar.',
      subtopicTag: 'Henle Kulpu',
    },
    {
      id: 'biyo-t2-k5-tf5',
      statement: 'Sağlıklı bir insanda proksimal tüpte glikoz ve amino asitlerin tamamı (%100) geri emilir.',
      isTrue: true,
      correction: 'Doğrudur; bu nedenle sağlıklı insan idrarında glikoz bulunmaz.',
      subtopicTag: 'Nefron Bölümleri',
    },
    {
      id: 'biyo-t2-k5-tf6',
      statement: 'Böbrek toplardamarındaki üre derişimi, böbrek atardamarındaki üre derişiminden daha yüksektir.',
      isTrue: false,
      correction: 'Yanlıştır; ürenin yaklaşık yarısı idrarla atıldığı için böbrek toplardamarında üre derişimi daha düşüktür.',
      subtopicTag: 'Böbrek Atardamarı ve Toplardamarı',
    },
  ],
};
