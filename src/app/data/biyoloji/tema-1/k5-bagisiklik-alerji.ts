import type { TopicContentData } from '../../curriculum-index';

const ANTIKOR_EGIRISI_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 275" width="100%" role="img" aria-label="Birincil ve ikincil bağışıklık yanıtında kan antikor derişimi zaman grafiği">
  <rect x="0" y="0" width="640" height="275" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Birincil ve İkincil Bağışıklık Yanıtında Antikor Derişimi</text>

  <!-- Eksenler -->
  <line x1="78" y1="46" x2="78" y2="224" stroke="#334155" stroke-width="2"/>
  <line x1="78" y1="224" x2="602" y2="224" stroke="#334155" stroke-width="2"/>
  <text x="26" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 26 136)">Kandaki Antikor Derişimi</text>
  <text x="340" y="254" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Zaman (Günler / Haftalar)</text>

  <!-- 1. ve 2. Temas Çizgileri -->
  <line x1="125" y1="54" x2="125" y2="224" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="125" y="239" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Antijen X (1. Temas)</text>

  <line x1="355" y1="54" x2="355" y2="224" stroke="#059669" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="355" y="239" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">Antijen X (2. Temas)</text>

  <!-- X Antijenine karşı antikor eğrisi -->
  <path d="M 80 220 L 165 220 Q 195 218 220 165 Q 238 142 260 166 Q 290 198 355 204 Q 372 202 392 84 Q 406 54 432 76 Q 485 112 588 134" fill="none" stroke="#0f766e" stroke-width="3.2" stroke-linecap="round"/>

  <!-- Y Antijeni (İlk kez 2. temasla gelen yeni antijen) -->
  <path d="M 355 220 L 395 220 Q 422 216 446 174 Q 465 154 486 176 Q 515 204 585 212" fill="none" stroke="#6366f1" stroke-width="2.4" stroke-dasharray="6 4"/>

  <!-- Açıklama Kutuları -->
  <rect x="174" y="100" width="142" height="36" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="245" y="115" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Birincil Yanıt (Antijen X)</text>
  <text x="245" y="128" text-anchor="middle" font-size="9.5" fill="#b45309">Geç başlar, düşük tepe</text>

  <rect x="442" y="54" width="152" height="40" rx="8" fill="#d1fae5" stroke="#059669"/>
  <text x="518" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">İkincil Yanıt (Hafıza)</text>
  <text x="518" y="84" text-anchor="middle" font-size="9.5" fill="#047857">Çok hızlı, yüksek ve kalıcı</text>

  <text x="530" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4338ca">Antijen Y (1. Temas)</text>
</svg>`;

const ANTIKOR_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 215" width="100%" role="img" aria-label="t1 ve t2 anlarında K ve L antijenlerine karşı oluşan antikor derişimi grafiği">
  <rect x="0" y="0" width="580" height="215" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="66" y1="26" x2="66" y2="178" stroke="#334155" stroke-width="2"/>
  <line x1="66" y1="178" x2="548" y2="178" stroke="#334155" stroke-width="2"/>
  <text x="24" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" transform="rotate(-90 24 102)">Antikor Miktarı</text>
  <text x="310" y="203" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Zaman</text>

  <line x1="115" y1="36" x2="115" y2="178" stroke="#94a3b8" stroke-dasharray="4 4"/>
  <text x="115" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">t1 (K)</text>

  <line x1="315" y1="36" x2="315" y2="178" stroke="#94a3b8" stroke-dasharray="4 4"/>
  <text x="315" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">t2 (K + L)</text>

  <!-- K antikoru -->
  <path d="M 68 175 L 152 175 Q 178 172 204 128 Q 222 108 246 132 Q 274 158 315 162 Q 332 158 352 56 Q 368 34 396 54 Q 445 86 534 104" fill="none" stroke="#059669" stroke-width="3"/>
  <text x="448" y="66" font-size="11" font-weight="700" fill="#047857">Anti-K Antikoru</text>

  <!-- L antikoru -->
  <path d="M 315 175 L 358 175 Q 382 172 406 132 Q 424 114 448 136 Q 478 162 534 166" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6 4"/>
  <text x="486" y="150" font-size="11" font-weight="700" fill="#b91c1c">Anti-L Antikoru</text>
</svg>`;

export const BIYO_T1_K5_CONTENT: TopicContentData = {
  id: 'biyo-t1-k5',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t1-k5-b1',
      type: 'text',
      title: '1. Doğal (Özgül Olmayan) Bağışıklık: 1. ve 2. Savunma Hatları',
      paragraphs: [
        'Vücudumuz, hastalık yapıcı mikroorganizmalara (patojenler: bakteri, virüs, mantar, parazit) ve yabancı moleküllere karşı üç aşamalı bir savunma sistemiyle korunur. İlk iki aşama doğuştan var olan, patojen türü ayırt etmeden hızlı tepki veren doğal (özgül olmayan) bağışıklığı oluşturur.',
        'Savunmanın 1. hattı fiziksel ve kimyasal engellerden oluşur: Sağlam deri (keratin tabakası ve ter/yağ bezlerinin asidik salgısı), solunum yollarını kaplayan mukus ve silli epitel, gözyaşı ve tükürükteki bakteri duvarını parçalayan lizozim enzimi ile mide öz suyundaki hidroklorik asit (HCl) mikropların vücuda girişini önler.',
        'Patojenler 1. hattı aşarak dokulara ulaştığında savunmanın 2. hattı devreye girer: Fagositoz yapan akyuvarlar (nötrofiller, makrofajlar) mikropları yutup parçalar; doğal katil (NK) hücreleri virüsle enfekte veya kanserleşmiş vücut hücrelerini perforin salgılayarak yok eder. Virüs bulaşmış hücreler komşu sağlıklı hücreleri uyarmak ve antiviral protein sentezletmek için interferon salgılar. Ayrıca hasarlı bölgedeki mast hücrelerinden salgılanan histamin, kılcal damar geçirgenliğini ve kan akışını artırarak iltihaplanma (yangısal tepki — kızarıklık, şişlik, sıcaklık, ağrı) oluşturur; orta düzeyde yüksek ateş ise fagositlerin hızını artırıp bakteri üremesini yavaşlatır.',
      ],
    },
    {
      id: 'biyo-t1-k5-b2',
      type: 'text',
      title: '2. Kazanılmış (Özgül) Bağışıklık: 3. Savunma Hattı ve İmmün Hafıza',
      paragraphs: [
        'Doğal savunma hatlarını aşan patojenlere karşı, vücudun yabancı olarak tanıdığı moleküle (antijen) özel olarak geliştirilen 3. savunma hattı devreye girer. Bu hattın temel aktörleri B ve T lenfositleridir.',
        'Humoral (sıvısal) bağışıklık, kemik iliğinde olgunlaşan B lenfositleri tarafından yürütülür. Antijeni tanıyan B lenfositler hızla çoğalarak plazma hücrelerine ve hafıza (bellek) B hücrelerine dönüşür. Plazma hücreleri antijene anahtar-kilit uyumuyla bağlanan özgül antikor (immünoglobulin) proteinlerini üretip kan plazmasına ve lenfe salgılar. Antikorlar patojenleri nötralize eder, çökelterek fagositoza hazır hâle getirir.',
        'Hücresel bağışıklık ise timus bezinde olgunlaşan T lenfositleri tarafından yürütülür. Sitotoksik T lenfositleri virüsle enfekte olmuş hücreleri, kanser hücrelerini, mantarları ve uyumsuz doku nakli hücrelerini doğrudan temas ederek yok eder; yardımcı T hücreleri ise hem B hem de diğer T hücrelerini aktive eder. Oluşan hafıza hücreleri sayesinde aynı antijenle ikinci kez karşılaşıldığında çok daha hızlı, güçlü ve uzun süreli ikincil bağışıklık yanıtı gelişir.',
      ],
    },
    {
      id: 'biyo-t1-k5-b3',
      type: 'visual',
      title: 'Birincil ve İkincil Bağışıklık Yanıtı (Antikor Hafıza Eğrisi)',
      description:
        'Vücut Antijen X ile ilk kez karşılaştığında (birincil yanıt) antikor üretimi birkaç gün gecikmeyle başlar ve sınırlı bir tepe değere ulaşır. Aynı Antijen X ile ikinci kez karşılaşıldığında ise hafıza B hücreleri derhâl plazma hücrelerine dönüşerek çok daha kısa sürede, çok yüksek derişimde ve uzun süre kalıcı antikor üretir (ikincil yanıt). Aynı anda ilk kez girilen yeni bir Antijen Y için ise yalnızca birincil yanıt oluşur; bu durum kazanılmış bağışıklığın antijene özgüllüğünü kanıtlar.',
      svgMarkup: ANTIKOR_EGIRISI_SVG,
      caption: 'Şekil 1.5: Aynı antijene ikinci temasta immünolojik hafızanın oluşturduğu hızlı ve güçlü antikor sıçraması.',
    },
    {
      id: 'biyo-t1-k5-b4',
      type: 'table',
      title: 'Aktif Bağışıklık (Aşı) ve Pasif Bağışıklık (Serum) Karşılaştırması',
      headers: ['Özellik', 'Aşı (Yapay Aktif Bağışıklık)', 'Serum (Yapay Pasif Bağışıklık)'],
      rows: [
        ['İçeriği', 'Zayıflatılmış/ölü patojen, toksin veya mRNA/antijen parçası', 'Başka bir canlıda üretilip saflaştırılmış hazır antikorlar'],
        ['Uygulama amacı', 'Koruyucudur (hastalanmadan önce sağlıklı bireye yapılır)', 'Tedavi edicidir (hastalık veya zehirlenme anında hasta bireye verilir)'],
        ['Hafıza hücresi oluşumu', 'Oluşturur (vücut kendi antikor ve bellek hücrelerini üretir)', 'Oluşturmaz (dışarıdan hazır antikor alındığı için bellek gelişmez)'],
        ['Etki başlangıcı ve süresi', 'Etki birkaç gün/haftada gelişir; koruması uzun sürelidir (yıllar/ömür boyu)', 'Anında koruma/tedavi sağlar; etkisi kısa sürelidir (haftalar)'],
        ['Doğal karşılığı', 'Hastalığı geçirerek bağışıklık kazanma', 'Anneden plasenta veya anne sütü (kolostrum) ile geçen antikorlar'],
      ],
    },
    {
      id: 'biyo-t1-k5-b5',
      type: 'text',
      title: '3. Alerji, Histamin Tepkisi ve Anafilaksi',
      paragraphs: [
        'Alerji, bağışıklık sisteminin polen, ev tozu akarı, yer fıstığı, yumurta, arı zehri veya bazı ilaçlar gibi aslında patojen olmayan zararsız maddelere (alerjen) karşı aşırı duyarlılık göstermesidir.',
        'Alerjik bünyeli bir birey alerjenle ilk kez karşılaştığında B lenfositleri IgE sınıfı antikorlar üretir ve bu antikorlar deri, solunum ve sindirim yollarındaki mast hücrelerinin yüzeyine tutunur (duyarlılaşma evresi). Aynı alerjenle sonraki temaslarda alerjen doğrudan mast hücresi üzerindeki IgE antikorlarına bağlanır ve mast hücrelerinden ani, yüksek miktarda histamin salgılanır.',
        'Aşırı histamin kılcal damarları genişletip geçirgenliğini artırır, burun akıntısı, göz sulanması, kurdeşen (ürtiker) ve bronş düz kaslarının kasılmasına (nefes darlığı) yol açar. Alerjenin tüm dolaşıma yayılarak tansiyonun hızla düşmesine ve solunum yollarının kapanmasına yol açtığı yaşamı tehdit eden acil tabloya anafilaktik şok (anafilaksi) denir; tedavisinde damarları daraltıp bronşları hızla açan adrenalin (epinefrin) uygulanır.',
      ],
    },
    {
      id: 'biyo-t1-k5-b6',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Antibiyotik Virüslere Etki Etmez, Aşı Tedavi İçin Yapılmaz!',
      content:
        'Grip veya nezle gibi viral enfeksiyonlarda antibiyotik kullanmak tamamen etkisizdir; çünkü antibiyotikler bakterilerin hücre duvarı sentezi veya ribozomları gibi yapılarını hedef alır, virüslerde ise bu yapılar bulunmaz. İkinci kritik yanılgı aşı ile serumu karıştırmaktır: Kuduz veya tetanos şüphesinde acil koruma için hazır antikor içeren serum verilirken, aşı vücudun kendi hafıza hücrelerini üretmesini sağlayan koruyucu bir uygulamadır.',
    },
    {
      id: 'biyo-t1-k5-b7',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Anne Sütü (Kolostrum) ve Otoimmün Hastalıklar',
      content:
        'Yeni doğan bebeklerin kazanılmış bağışıklık sistemi henüz olgunlaşmamıştır. Doğumdan sonraki ilk günlerde salgılanan kolostrum (ağız sütü), annenin yıllar içinde ürettiği hazır antikorları (özellikle IgA) bebeğe aktararak doğal pasif bağışıklık sağlar. Bağışıklık sisteminin kendi sağlıklı hücrelerini yabancı antijen sanıp saldırmasıyla ortaya çıkan Tip-1 diyabet, romatoid artrit ve MS (multipl skleroz) ise otoimmün hastalıklara örnektir.',
    },
    {
      id: 'biyo-t1-k5-b8',
      type: 'simulation',
      simulationId: 'sim-biyo-bagisiklik-alerji',
      title: 'Antikor Hafıza Eğrisi ve Alerji Tepki Simülatörü',
      intro:
        'Birinci ve ikinci antijen temasında antikor hızını gözlemleyin, aşı ile serumun zamana bağlı koruma grafiğini kıyaslayın ve mast hücresinden histamin salınımını inceleyin.',
    },
  ],
  questions: [
    {
      id: 'biyo-t1-k5-q1',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'Savunma Hatları',
      difficulty: 'temel',
      question:
        'Aşağıdaki savunma mekanizmalarından hangisi vücudun 1. savunma hattında (fiziksel ve kimyasal dış engeller) yer alır?',
      options: [
        'B lenfositlerin antikor salgılaması',
        'Gözyaşı ve tükürükteki lizozim enziminin bakteri hücre duvarını parçalaması',
        'Sitotoksik T hücrelerinin virüsle enfekte hücreyi yok etmesi',
        'Makrofajların kan dokuda fagositoz yapması',
        'Doğal katil hücrelerinin perforin salgılaması',
      ],
      correctIndex: 1,
      solutionSteps: [
        '1. savunma hattı mikropların vücut içine girişini engelleyen deri, mukus, mide asidi (HCl) ve gözyaşı/tükürükteki lizozim gibi dış bariyerlerdir.',
        'Makrofaj ve doğal katil hücreler 2. hatta; B ve T lenfositler ise 3. hatta (kazanılmış bağışıklık) görev yapar.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k5-q2',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'Doğal Bağışıklık',
      difficulty: 'temel',
      question:
        'Virüs ile enfekte olmuş bir vücut hücresinin, çevresindeki henüz enfekte olmamış sağlıklı komşu hücreleri uyararak antiviral savunma proteinleri sentezlemelerini sağlayan protein yapılı madde hangisidir?',
      options: ['Histamin', 'İnterferon', 'Lizozim', 'Kreatin', 'Asetilkolin'],
      correctIndex: 1,
      solutionSteps: [
        'Virüs bulaşmış hücreler tarafından salgılanan interferonlar komşu sağlıklı hücrelerin zar reseptörlerine bağlanarak virüs çoğalmasını engelleyen enzimlerin üretimini uyarır.',
        'İnterferon, 2. savunma hattına ait doğal (özgül olmayan) bağışıklık unsurudur. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k5-q3',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'Kazanılmış Bağışıklık',
      difficulty: 'temel',
      question:
        'Kazanılmış bağışıklıkta görev alan B ve T lenfositlerle ilgili aşağıdaki karşılaştırmalardan hangisi doğrudur?',
      options: [
        'B lenfositler hücresel, T lenfositler humoral bağışıklık sağlar.',
        'B lenfositler kemik iliğinde olgunlaşıp plazma hücreleri aracılığıyla antikor üretir; T lenfositler timus bezinde olgunlaşır.',
        'Yalnızca T lenfositler hafıza (bellek) hücresi oluşturabilir.',
        'B lenfositler yalnızca bakterilere, T lenfositler yalnızca polenlere karşı etkilidir.',
        'Her iki lenfosit türü de savunmanın 1. hattında görev yapar.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'B lenfositler kemik iliğinde olgunlaşır ve antikor üreterek humoral (sıvısal) bağışıklığı sağlar.',
        'T lenfositler timus bezinde olgunlaşır ve enfekte hücrelere doğrudan saldırarak hücresel bağışıklığı yürütür; her iki grupta da hafıza hücreleri oluşur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k5-q4',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'Aşı ve Serum',
      difficulty: 'orta',
      question:
        'Aşı ve serum uygulamaları karşılaştırıldığında aşağıdakilerden hangisi YALNIZCA aşı için geçerlidir?',
      options: [
        'Kanda antikor düzeyinin yükselmesine neden olması',
        'Kazanılmış bağışıklık mekanizmasıyla ilişkili olması',
        'Hafıza (bellek) hücrelerinin oluşmasını sağlayarak uzun süreli aktif koruma kazandırması',
        'Enfeksiyona yakalanmış hasta bireye acil tedavi amacıyla hazır antikor vermesi',
        'Bireye enjeksiyon yoluyla uygulanabilmesi',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Aşı, zayıflatılmış antijen içererek vücudun kendi B/T lenfositlerini uyarır ve hafıza hücreleri oluşturur (yapay aktif bağışıklık).',
        'Serum ise hazır antikor verir, tedavi edicidir ve hafıza hücresi oluşturmaz (yapay pasif bağışıklık).',
        'Dolayısıyla yalnızca aşıya özgü olan ifade C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k5-q5',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'Bağışıklık Hafızası',
      difficulty: 'orta',
      svgVisual: ANTIKOR_SORU_SVG,
      question:
        'Grafikte bir bireye $t_1$ anında K antijeni, $t_2$ anında ise K ve L antijenleri birlikte verilmiş; kanda oluşan Anti-K ve Anti-L antikor derişimleri izlenmiştir. Bu grafiğe göre aşağıdakilerden hangisi YANLIŞTIR?',
      options: [
        '$t_1$ anında K antijenine karşı birincil bağışıklık yanıtı oluşmuştur.',
        '$t_2$ anında K antijenine verilen çok hızlı ve yüksek yanıt hafıza hücrelerinin varlığını kanıtlar.',
        '$t_2$ anında L antijenine karşı oluşan tepki, birincil bağışıklık yanıtıdır.',
        'K antijenine karşı oluşturulan hafıza hücreleri L antijenini de tanıyarak ona karşı ikincil yanıt vermiştir.',
        'Grafik, kazanılmış bağışıklığın antijene özgü (spesifik) olduğunu göstermektedir.',
      ],
      correctIndex: 3,
      solutionSteps: [
        't2 anında K antijenine karşı derhâl çok yüksek bir ikincil yanıt oluşurken, vücudun ilk kez gördüğü L antijenine karşı gecikmeli ve düşük bir birincil yanıt gelişmiştir.',
        'Bu durum, K için oluşturulan hafıza hücrelerinin L antijenini tanımadığını yani kazanılmış bağışıklığın antijene özgü olduğunu kanıtlar.',
        'Dolayısıyla D seçeneği grafikle doğrudan çelişmektedir.',
      ],
    },
    {
      id: 'biyo-t1-k5-q6',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'İltihaplanma (Yangısal Tepki)',
      difficulty: 'orta',
      question:
        'Eline diken batan bir öğrencinin yaralanan parmağında kısa süre sonra kızarıklık, şişlik, sıcaklık artışı ve ağrı belirtileri (iltihaplanma) ortaya çıkmıştır. Bu süreçte kılcal damarların geçirgenliğini artırarak fagositoz yapan akyuvarların dokuya geçişini kolaylaştıran temel kimyasal madde hangisidir?',
      options: ['Oksin', 'Histamin', 'Kreatin fosfat', 'Miyozin', 'Giberellin'],
      correctIndex: 1,
      solutionSteps: [
        'Doku hasarı ve mikrobiyal giriş sırasında mast hücreleri ve bazofiller ortama histamin salgılar.',
        'Histamin kılcal damarları genişletip geçirgenliği artırır; bölgeye daha fazla kan, pıhtılaşma faktörü ve fagositik akyuvar gelmesiyle kızarıklık, şişlik ve ısı artışı oluşur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k5-q7',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'Alerji ve Anafilaksi',
      difficulty: 'orta',
      question:
        'Polen alerjisi olan bir bireyde bahar aylarında hapşırma, burun tıkanıklığı ve göz sulanması gibi belirtilerin ortaya çıkma mekanizması aşağıdakilerden hangisinde doğru özetlenmiştir?',
      options: [
        'Polenlerin doğrudan nöron miyelin kılıfını parçalamasıyla',
        'Mast hücrelerinin yüzeyindeki IgE antikorlarına bağlanan polenlerin aşırı histamin salınımını tetiklemesiyle',
        'Alerjenin kemik iliğinde tüm alyuvar üretimini durdurmasıyla',
        'T lenfositlerin polenleri fotosentez için kloroplastlara taşımasıyla',
        'Alerjenin yalnızca 1. savunma hattındaki mide asidini nötralize etmesiyle',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Alerjik reaksiyonda duyarlılaşmış bireyin mast hücreleri üzerinde alerjene özgü IgE antikorları bulunur.',
        'Alerjen (polen) bu IgE moleküllerine bağlandığında mast hücreleri yoğun miktarda histamin salgılar ve mukus artışı, damar genişlemesi, kaşıntı/hapşırma belirtileri görülür.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k5-q8',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'Bağışıklık Çeşitleri',
      difficulty: 'temel',
      question:
        'Yeni doğan bir bebeğin ilk günlerde anne sütü (kolostrum) yoluyla hazır antikorlar alarak enfeksiyonlara karşı korunması aşağıdaki bağışıklık türlerinden hangisine örnektir?',
      options: [
        'Doğal aktif bağışıklık',
        'Yapay aktif bağışıklık',
        'Doğal pasif bağışıklık',
        'Yapay pasif bağışıklık',
        'Hücresel otoimmün tepki',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Bebek antikorları kendisi üretmeyip anneden hazır aldığı için pasif bağışıklıktır.',
        'Tıbbi bir serum enjeksiyonuyla değil doğal biyolojik süreçle (plasenta ve anne sütü) gerçekleştiği için "doğal pasif bağışıklık" olarak sınıflandırılır.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k5-q9',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'Alerji ve Anafilaksi',
      difficulty: 'ileri',
      question:
        'Arı sokmasına karşı şiddetli alerjisi bulunan bir bireyde birkaç dakika içinde tüm vücutta yaygın damar genişlemesine bağlı ani tansiyon düşüklüğü ve bronş daralması (anafilaktik şok) gelişmektedir. Bu acil tabloda hayat kurtarıcı ilk müdahale olarak adrenalin (epinefrin) oto-enjektörü uygulanmasının fizyolojik amacı nedir?',
      options: [
        'Mast hücrelerinden daha fazla histamin salgılanmasını teşvik etmek',
        'Kan damarlarını daraltarak tansiyonu yükseltmek ve bronş düz kaslarını gevşeterek solunum yolunu açmak',
        'B lenfositlerin saniyeler içinde yeni hafıza hücreleri üretmesini sağlamak',
        'Kandaki tüm alyuvarların oksijen bağlamasını geçici olarak durdurmak',
        'Mide asidi salgısını artırarak arı zehrini sindirmek',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Anafilakside sistemik aşırı histamin salınımı damarları aşırı genişletip tansiyonu tehlikeli biçimde düşürür ve bronşları daraltıp nefes almayı engeller.',
        'Adrenalin (epinefrin) sempatik etkiyle periferik damarları büzerek kan basıncını hızla toparlar, kalp debisini destekler ve bronş düz kaslarını gevşeterek hava yolunu açar.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k5-q10',
      topicId: 'biyo-t1-k5',
      subtopicTag: 'Bağışıklık ve Sağlık',
      difficulty: 'ileri',
      question:
        'Suçiçeği aşısı yapılmış bir çocuk, yıllar sonra suçiçeği virüsü taşıyan bir arkadaşıyla aynı sınıfta bulunmasına rağmen hastalığı belirtisiz atlatmıştır. Aynı çocuk mevsimsel nezleye neden olan farklı bir rinovirüsle karşılaştığında ise hastalanmıştır. Bu gözlem birlikte değerlendirildiğinde aşağıdaki sonuçlardan hangisine ulaşılır?',
      options: [
        'Aşı yalnızca 1. savunma hattını güçlendirdiği için rinovirüse etki etmemiştir.',
        'Aşıyla oluşan hafıza hücreleri antijene özgüdür; suçiçeğine karşı ikincil yanıt verirken farklı antijen yapısındaki rinovirüsü tanıyamaz.',
        'Çocuğun doğal bağışıklık sistemi tamamen işlevsizdir.',
        'Suçiçeği aşısı pasif bağışıklık sağladığı için etkisi yalnızca bir hafta sürmüştür.',
        'Rinovirüsler antibiyotiklerle kolayca yok edilebilirken suçiçeği virüsü edilemez.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Aşı, suçiçeği virüsünün antijenlerine özgü hafıza B ve T hücreleri oluşturmuştur (aktif bağışıklık).',
        'Yıllar sonra suçiçeği virüsüyle karşılaşıldığında bu bellek hücreleri çok hızlı ikincil yanıt vererek hastalığı engellemiştir.',
        'Ancak farklı yüzey antijenlerine sahip rinovirüse karşı özgül bellek hücresi bulunmadığından çocuk nezleye yakalanmıştır. Doğru cevap B şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t1-k5-m1',
      concept: 'İnterferon',
      definition: 'Virüs bulaşmış hücrelerin komşu sağlıklı hücreleri uyarmak için salgıladığı antiviral protein.',
    },
    {
      id: 'biyo-t1-k5-m2',
      concept: 'B Lenfosit',
      definition: 'Kemik iliğinde olgunlaşıp plazma hücreleri aracılığıyla antikor üreten humoral bağışıklık hücresi.',
    },
    {
      id: 'biyo-t1-k5-m3',
      concept: 'T Lenfosit',
      definition: 'Timus bezinde olgunlaşıp enfekte veya kanserli hücreleri doğrudan yok eden hücresel bağışıklık hücresi.',
    },
    {
      id: 'biyo-t1-k5-m4',
      concept: 'Aşı',
      definition: 'Sağlıklı bireye uygulanarak hafıza hücresi oluşturan ve uzun süreli aktif koruma sağlayan antijen preparatı.',
    },
    {
      id: 'biyo-t1-k5-m5',
      concept: 'Serum',
      definition: 'Hasta bireye acil tedavi amacıyla hazır antikor kazandırarak kısa süreli pasif bağışıklık sağlayan sıvı.',
    },
    {
      id: 'biyo-t1-k5-m6',
      concept: 'Histamin',
      definition: 'Mast hücrelerinden salgılanarak iltihaplanmada ve alerjide damar geçirgenliğini artıran kimyasal aracı.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t1-k5-tf1',
      statement: 'Serum uygulaması vücutta hafıza hücresi oluşturarak ömür boyu aktif bağışıklık sağlar.',
      isTrue: false,
      correction: 'Yanlıştır; serum hazır antikor içerdiği için kısa süreli pasif bağışıklık sağlar ve hafıza hücresi oluşturmaz.',
      subtopicTag: 'Aşı ve Serum',
    },
    {
      id: 'biyo-t1-k5-tf2',
      statement: 'İkincil bağışıklık yanıtı, hafıza hücreleri sayesinde birincil yanıttan daha hızlı başlar ve çok daha yüksek antikor düzeyi oluşturur.',
      isTrue: true,
      correction: 'Doğrudur; bellek B ve T hücreleri aynı antijeni derhâl tanıyarak güçlü ve hızlı bir savunma başlatır.',
      subtopicTag: 'Bağışıklık Hafızası',
    },
    {
      id: 'biyo-t1-k5-tf3',
      statement: 'Gözyaşı ve tükürükte bulunan lizozim enzimi savunmanın 1. hattında görev yapan özgül olmayan bir kimyasal engeldir.',
      isTrue: true,
      correction: 'Doğrudur; lizozim bakteri hücre duvarlarını parçalayarak patojenlerin girişini engeller.',
      subtopicTag: 'Savunma Hatları',
    },
    {
      id: 'biyo-t1-k5-tf4',
      statement: 'Antibiyotikler hem bakteriyel hem de viral enfeksiyonları aynı etkinlikte tedavi eder.',
      isTrue: false,
      correction: 'Yanlıştır; antibiyotikler yalnızca bakterilere karşı etkilidir, virüslere karşı hiçbir tedavi edici etkisi yoktur.',
      subtopicTag: 'Bağışıklık ve Sağlık',
    },
    {
      id: 'biyo-t1-k5-tf5',
      statement: 'Anafilaktik şok, alerjene karşı tüm vücutta ani ve aşırı histamin salınımıyla oluşan acil bir tıbbi durumdur.',
      isTrue: true,
      correction: 'Doğrudur; yaygın damar genişlemesi ve bronş daralmasına yol açar, acil adrenalin uygulaması gerektirir.',
      subtopicTag: 'Alerji ve Anafilaksi',
    },
    {
      id: 'biyo-t1-k5-tf6',
      statement: 'B lenfositleri timus bezinde, T lenfositleri ise kemik iliğinde olgunlaşır.',
      isTrue: false,
      correction: 'Yanlıştır; tam tersidir: B lenfositleri kemik iliğinde (Bone marrow), T lenfositleri ise timus bezinde (Thymus) olgunlaşır.',
      subtopicTag: 'Kazanılmış Bağışıklık',
    },
  ],
};
