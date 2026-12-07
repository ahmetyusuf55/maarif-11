import type { TopicContentData } from '../../curriculum-index';

const NEGATIF_GERI_BILDIRIM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 275" width="100%" role="img" aria-label="İnsanda vücut sıcaklığının 36,5 derece etrafında hipotalamus aracılığıyla negatif geri bildirimle düzenlenmesi şeması">
  <rect x="0" y="0" width="640" height="275" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Negatif Geri Bildirim Döngüsü: Vücut Sıcaklığı Termostat Modeli</text>

  <!-- Merkez Ayar Noktası -->
  <rect x="230" y="114" width="180" height="52" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <text x="320" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">Normal İç Denge</text>
  <text x="320" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">Ayar Noktası: 36,5 °C</text>

  <!-- Üst Dal: Sıcaklık Artışı -->
  <rect x="28" y="44" width="166" height="54" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="111" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Sıcaklık Artar (&gt;37 °C)</text>
  <text x="111" y="83" text-anchor="middle" font-size="9.5" fill="#b91c1c">Termoreseptörler uyarılır</text>

  <rect x="238" y="44" width="164" height="54" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
  <text x="320" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Hipotalamus Merkezi</text>
  <text x="320" y="83" text-anchor="middle" font-size="9.5" fill="#c2410c">Soğutma tepkisini başlatır</text>

  <rect x="446" y="44" width="168" height="54" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
  <text x="530" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Terleme + Damar Genişler</text>
  <text x="530" y="82" text-anchor="middle" font-size="9.5" fill="#b91c1c">Isı kaybı artar → 36,5 °C</text>

  <line x1="194" y1="71" x2="236" y2="71" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="402" y1="71" x2="444" y2="71" stroke="#dc2626" stroke-width="2.2"/>
  <path d="M 530 98 Q 530 140 412 140" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 3"/>

  <!-- Alt Dal: Sıcaklık Düşüşü -->
  <rect x="28" y="190" width="166" height="54" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="111" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Sıcaklık Düşer (&lt;36 °C)</text>
  <text x="111" y="229" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Soğuk reseptörleri uyarılır</text>

  <rect x="238" y="190" width="164" height="54" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="320" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">Hipotalamus Merkezi</text>
  <text x="320" y="229" text-anchor="middle" font-size="9.5" fill="#4338ca">Isıtma tepkisini başlatır</text>

  <rect x="446" y="190" width="168" height="54" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="530" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Titreme + Damar Daralır</text>
  <text x="530" y="228" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Isı üretimi artar → 36,5 °C</text>

  <line x1="194" y1="217" x2="236" y2="217" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="402" y1="217" x2="444" y2="217" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 530 190 Q 530 148 412 148" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 3"/>

  <text x="320" y="264" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">Sapma daima ters yönde düzeltilerek vücut sıcaklığı kararlı sınırda tutulur</text>
</svg>`;

const FEEDBACK_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 200" width="100%" role="img" aria-label="X ve Y biyolojik süreçlerinde zamana bağlı değişken değişim grafiği: X denge etrafında salınır, Y hedefe kadar artar">
  <rect x="0" y="0" width="580" height="200" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">İki Farklı Geri Bildirim Mekanizmasının Zamana Bağlı Seyri</text>

  <!-- Sol Grafik: X (Negatif) -->
  <rect x="20" y="34" width="260" height="152" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="150" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">X Süreci</text>
  <line x1="44" y1="62" x2="44" y2="162" stroke="#334155" stroke-width="1.8"/>
  <line x1="44" y1="162" x2="262" y2="162" stroke="#334155" stroke-width="1.8"/>
  <line x1="44" y1="112" x2="260" y2="112" stroke="#94a3b8" stroke-dasharray="5 4"/>
  <text x="256" y="106" text-anchor="end" font-size="9" font-weight="700" fill="#64748b">Ayar Noktası</text>
  <path d="M 48 112 Q 72 78 96 112 T 144 112 T 192 112 T 240 112" fill="none" stroke="#059669" stroke-width="2.8"/>
  <text x="150" y="178" text-anchor="middle" font-size="9.5" fill="#475569">Zaman</text>

  <!-- Sağ Grafik: Y (Pozitif) -->
  <rect x="300" y="34" width="260" height="152" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="430" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">Y Süreci</text>
  <line x1="324" y1="62" x2="324" y2="162" stroke="#334155" stroke-width="1.8"/>
  <line x1="324" y1="162" x2="542" y2="162" stroke="#334155" stroke-width="1.8"/>
  <path d="M 328 152 Q 380 148 425 126 Q 465 98 492 68 L 502 154" fill="none" stroke="#d97706" stroke-width="2.8"/>
  <text x="488" y="64" text-anchor="end" font-size="9" font-weight="700" fill="#b45309">Olay Tamamlanır</text>
  <text x="430" y="178" text-anchor="middle" font-size="9.5" fill="#475569">Zaman</text>
</svg>`;

export const BIYO_T2_K1_CONTENT: TopicContentData = {
  id: 'biyo-t2-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t2-k1-b1',
      type: 'text',
      title: '1. Homeostazi Nedir ve Neden Yaşamsaldır?',
      paragraphs: [
        'Homeostazi, dış çevre koşulları sürekli değiştiği hâlde bir canlının iç ortamını (vücut sıcaklığı, su ve elektrolit derişimi, kan pH değeri, kan glikoz düzeyi ve kan basıncı gibi parametreleri) yaşam için uygun dar sınırlar içinde kararlı tutma yeteneğidir.',
        'Hücrelerdeki tüm biyokimyasal tepkimeleri katalizleyen enzimler yalnızca belirli bir sıcaklık ve pH aralığında en yüksek verimle çalışır. İç dengenin bozulması (örneğin kan pH’ının normal $7{,}35\\text{–}7{,}45$ aralığından sapması veya vücut ısısının $41\\,^\\circ\\text{C}$’nin üzerine çıkması) protein yapılı enzimlerin denatürasyonuna ve metabolik çöküşe yol açar.',
        'Homeostazi durağan (statik) bir sabitlik değil, sürekli enerji (ATP) harcanarak korunan dinamik bir dengedir. Dış ortamdan gelen her değişim reseptörlerle algılanır, kontrol merkezinde değerlendirilir ve efektör organlar aracılığıyla dengeleyici yanıt üretilir.',
      ],
    },
    {
      id: 'biyo-t2-k1-b2',
      type: 'table',
      title: 'Farklı Canlı Gruplarında Temel Homeostatik Yapılar ve Görevleri',
      headers: ['Canlı Grubu', 'Homeostatik Yapı / Süreç', 'Dengelediği İç Ortam Değişkeni'],
      rows: [
        [
          'Tatlı su tek hücrelileri (Amip, Paramesyum, Öglena)',
          'Kontraktil (vurgan) koful',
          'Ozmozla hücreye sürekli giren fazla suyu ATP harcayarak dışarı pompalar; su dengesini korur ve hücrenin patlamasını (hemoliz) önler.',
        ],
        [
          'Kara bitkileri',
          'Stomalar (gözenekler) ve kütikula tabakası',
          'Stoma açılıp kapanmasıyla gaz değişimini (CO₂/O₂) ve terleme yoluyla su-ısı dengesini düzenler; kuraklıkta ABA etkisiyle kapanır.',
        ],
        [
          'Sıcakkanlı (Endoterm) hayvanlar (Kuşlar, Memeliler)',
          'Ter bezleri, deri kılcalları, titreme, kürk/tüy',
          'Dış ortam sıcaklığı değişse de metabolik ısı üretimi ve kaybını ayarlayarak vücut sıcaklığını sabit tutar.',
        ],
        [
          'Soğukkanlı (Ektoterm) hayvanlar (Balık, Amfibi, Sürüngen)',
          'Davranışsal uyum (güneşlenme, gölgeye çekilme)',
          'Vücut sıcaklıkları dış ortama paralel değiştiği için sıcaklık dengesini çoğunlukla davranışsal olarak destekler.',
        ],
        [
          'İnsan (Omurgalı sistemler bütünü)',
          'Sinir, endokrin, dolaşım, solunum ve boşaltım sistemleri',
          'Isı, su, iyon (Na⁺, K⁺, Ca²⁺), kan glikozu, kan basıncı ve pH dengesini eş güdümlü olarak sürdürür.',
        ],
      ],
    },
    {
      id: 'biyo-t2-k1-b3',
      type: 'text',
      title: '2. Negatif ve Pozitif Geri Bildirim (Feedback) Mekanizmaları',
      paragraphs: [
        'Homeostazinin sürdürülmesinde temel kontrol prensibi geri bildirim (feedback) döngüleridir. Bir sürecin çıktısının, o süreci başlatan kontrol merkezine geri bilgi göndererek tepkinin yönünü veya şiddetini düzenlemesine geri bildirim denir.',
        'Negatif Geri Bildirim, ayar noktasından herhangi bir yönde sapma meydana geldiğinde sistemin bu sapmayı ters yönde baskılayarak eski dengeye döndürmesidir. Evlerdeki akıllı oda termostatları negatif geri bildirimle çalışır: Oda fazla ısınınca kombi kapanır, oda soğuyunca kombi yeniden çalışır. İnsan vücudunda vücut ısısının $36{,}5\\,^\\circ\\text{C}$’de tutulması, kan şekerinin insülin–glukagon ile dengelenmesi, kan $Ca^{2+}$ ayarı ve TSH–tiroksin etkileşimi negatif geri bildirim örnekleridir.',
        'Pozitif Geri Bildirim ise bir değişimi tersine çevirmek yerine hedef fizyolojik olay tamamlanana kadar aynı yönde güçlendiren mekanizmadır. Doğum sırasında bebeğin başının rahim ağzına baskı yapmasıyla hipofizden salgılanan oksitosin rahim kasılmalarını artırır; artan kasılmalar daha fazla oksitosin salgılanmasına yol açar ve bu döngü doğum gerçekleşince sonlanır. Kan pıhtılaşma kaskadı, emzirme sırasında süt salgısının artması ve nöronda eşik değer aşıldığında $Na^+$ kanallarının birbirini tetikleyerek hızla açılması da pozitif geri bildirim örnekleridir.',
      ],
    },
    {
      id: 'biyo-t2-k1-b4',
      type: 'visual',
      title: 'İnsanda Vücut Sıcaklığının Negatif Geri Bildirimle Düzenlenmesi',
      description:
        'Vücut sıcaklığı 36,5 °C ayar noktasının üzerine çıktığında hipotalamus deri kılcallarını genişletir (vazodilatasyon) ve ter bezlerini uyararak buharlaşmayla ısı kaybını artırır. Vücut sıcaklığı düştüğünde ise deri kılcalları daraltılır (vazokonstriksiyon), iskelet kaslarında istemsiz titreme başlatılır ve metabolik ısı üretimi artırılarak sıcaklık yeniden 36,5 °C’ye çekilir.',
      svgMarkup: NEGATIF_GERI_BILDIRIM_SVG,
      caption: 'Şekil 2.1: Hipotalamusun bir biyolojik termostat gibi çalışarak negatif geri bildirimle vücut ısısını koruması.',
    },
    {
      id: 'biyo-t2-k1-b5',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Pozitif Geri Bildirim "İyi", Negatif Geri Bildirim "Kötü" Demek Değildir!',
      content:
        'Biyolojideki "negatif" ve "pozitif" sözcükleri değer yargısı (iyi/kötü) taşımaz; yalnızca tepkinin ilk sapmaya göre yönünü ifade eder! Negatif geri bildirim sapmayı tersine çevirerek kararlı iç dengeyi (homeostaziyi) koruyan ana mekanizmadır. Pozitif geri bildirim ise dengeyi korumaktan çok doğum veya kan pıhtılaşması gibi bir olayı hızla sonuca ulaştırmak için kısa süreli devreye girer; kontrolden çıkarsa (örneğin aşırı yüksek ateşin metabolizmayı daha da hızlandırması) tehlikeli olabilir.',
    },
    {
      id: 'biyo-t2-k1-b6',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Sıcak Havada Yüzümüz Neden Kızarır, Üşüyünce Neden Titreriz?',
      content:
        'Sıcak bir yaz gününde koştuğumuzda yüzümüzün kızarmasının nedeni, hipotalamusun deri yüzeyine yakın kılcal damarları genişleterek (vazodilatasyon) sıcak kanı dış havayla ısı alışverişi yapabilecek yüzeye yaklaştırmasıdır; eş zamanlı terleme de buharlaşma ısısıyla vücudu soğutur. Kışın çok üşüdüğümüzde ise tam tersi gerçekleşir: Isıyı korumak için uç bölgelerdeki deri damarları daralır (eller solgunlaşır) ve iskelet kasları hızlı, istemsiz kasılmalarla (titreme) ATP enerjisini ısıya çevirir.',
    },
    {
      id: 'biyo-t2-k1-b7',
      type: 'simulation',
      simulationId: 'sim-biyo-termostat-feedback',
      title: 'Negatif ve Pozitif Geri Bildirim (Feedback) Döngüsü',
      intro:
        'Ortam sıcaklığını 0 °C ile 45 °C arasında değiştirerek damar çapı, terleme/titreme tepkilerini ve oksitosin pozitif geri bildirim döngüsünü karşılaştırın.',
    },
  ],
  questions: [
    {
      id: 'biyo-t2-k1-q1',
      topicId: 'biyo-t2-k1',
      subtopicTag: 'Homeostazi Kavramı',
      difficulty: 'temel',
      question:
        'Homeostazi (iç denge) kavramıyla ilgili aşağıdaki ifadelerden hangisi YANLIŞTIR?',
      options: [
        'Dış çevre koşulları değişse de iç ortamın belirli fizyolojik sınırlar içinde tutulmasını sağlar.',
        'Enzimlerin optimum sıcaklık ve pH değerlerinde kararlı biçimde çalışması için zorunludur.',
        'Enerji harcanmadan kendiliğinden korunan tamamen durağan (statik) bir durumdur.',
        'Tek hücreli canlılardan insana kadar tüm canlılarda farklı yapısal düzeylerde gözlenir.',
        'Reseptör, kontrol merkezi ve efektör organların eş güdümlü çalışmasına dayanır.',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Homeostazi durağan değil, iç ortamı sabit sınırlar içinde tutmak için sürekli metabolik enerji (ATP) harcanan dinamik bir dengedir.',
        'Diğer seçenekler homeostazinin doğru özelliklerini tanımlar. Yanlış olan C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k1-q2',
      topicId: 'biyo-t2-k1',
      subtopicTag: 'Canlılarda Homeostatik Yapılar',
      difficulty: 'temel',
      question:
        'Tatlı sularda yaşayan Paramesyum (terliksi hayvan) tuzlu su (hipertonik) ortamına alınırsa kontraktil kofulunun çalışma hızı nasıl değişir?',
      options: [
        'ATP harcaması iki katına çıkarak çok daha hızlı kasılır.',
        'Hücreye ozmozla su girişi duracağı için çalışma hızı yavaşlar ve durur.',
        'Kontraktil koful su yerine ortama glikoz pompalamaya başlar.',
        'Hücre içine tuz çekmek için çalışma sıklığını artırır.',
        'Hücre zarını parçalayarak yeni kofullar oluşturur.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kontraktil kofulun görevi, hipotonik (tatlı su) ortamdan ozmozla hücreye sürekli giren fazla suyu ATP harcayarak dışarı atmaktır.',
        'Paramesyum hipertonik (tuzlu) ortama konulduğunda hücre su almaz, aksine su kaybeder; dolayısıyla kontraktil kofulun çalışması yavaşlar ve durur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k1-q3',
      topicId: 'biyo-t2-k1',
      subtopicTag: 'Geri Bildirim Mekanizmaları',
      difficulty: 'temel',
      question:
        'Aşağıdaki fizyolojik olaylardan hangisi pozitif geri bildirim mekanizmasına örnektir?',
      options: [
        'Yemek sonrası yükselen kan şekerinin insülin salgısıyla normale düşürülmesi',
        'Sıcak ortamda terleme ve damar genişlemesiyle vücut ısısının düşürülmesi',
        'Doğum sırasında rahim kasılmalarının oksitosin salgısını artırarak kasılmaları giderek güçlendirmesi',
        'Kandaki tiroksin artınca hipofizden TSH salgılanmasının baskılanması',
        'Kanda kalsiyum düşünce parathormonun kalsiyumu normal düzeye çıkarması',
      ],
      correctIndex: 2,
      solutionSteps: [
        'A, B, D ve E seçenekleri sapmayı tersine çevirerek ayar noktasına döndüren negatif geri bildirim örnekleridir.',
        'C seçeneğindeki doğumda oksitosin artışı, kasılmaları doğum tamamlanana kadar aynı yönde güçlendiren klasik bir pozitif geri bildirim örneğidir.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k1-q4',
      topicId: 'biyo-t2-k1',
      subtopicTag: 'Isı Dengesi',
      difficulty: 'orta',
      question:
        'Soğuk bir kış gününde ince kıyafetle dışarıda kalan sağlıklı bir bireyin vücut sıcaklığını $36{,}5\\,^\\circ\\text{C}$ civarında tutmak için geliştirdiği tepkiler arasında aşağıdakilerden hangisi YER ALMAZ?',
      options: [
        'Deri yüzeyine yakın kılcal damarların daralması (vazokonstriksiyon)',
        'İskelet kaslarında istemsiz titreme ile metabolik ısı üretiminin artması',
        'Tiroid bezinden tiroksin ve böbrek üstünden adrenalin salgısının artması',
        'Ter bezlerinin maksimum hızda çalışması ve deri damarlarının genişlemesi',
        'Kıl kökü kaslarının kasılarak tüylerin dikleşmesi',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Soğuk ortamda vücut ısı kaybını azaltmak için deri kılcallarını daraltır ve ısı üretmek için titreme ile metabolik hormon salgısını artırır.',
        'Ter bezlerinin yoğun çalışması ve deri damarlarının genişlemesi (vazodilatasyon) vücudu soğutma (sıcak ortam) tepkileridir.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k1-q5',
      topicId: 'biyo-t2-k1',
      subtopicTag: 'Geri Bildirim Analizi',
      difficulty: 'orta',
      svgVisual: FEEDBACK_SORU_SVG,
      question:
        'Şekilde X ve Y biyolojik süreçlerinin zamana bağlı değişim grafikleri verilmiştir. Bu grafikler incelendiğinde X ve Y süreçleriyle ilgili doğru eşleştirme hangisidir?',
      options: [
        'X: Pozitif geri bildirim (Kan pıhtılaşması) | Y: Negatif geri bildirim (Kan şekeri dengesi)',
        'X: Negatif geri bildirim (Vücut ısısı dengesi) | Y: Pozitif geri bildirim (Doğumda oksitosin artışı)',
        'X: Ektoterm tepkisi | Y: Kontraktil koful faaliyeti',
        'X: Homeostazi bozukluğu | Y: İnsülin-glukagon dengesi',
        'X: Pozitif geri bildirim (Doğum) | Y: Pozitif geri bildirim (Emzirme)',
      ],
      correctIndex: 1,
      solutionSteps: [
        'X grafiğinde değişken belirli bir ayar noktası etrafında küçük salınımlarla sürekli dengeye çekilmektedir; bu negatif geri bildirimdir (ör. vücut ısısı, kan şekeri).',
        'Y grafiğinde ise değişken hedef olay gerçekleşene kadar giderek şiddetlenip olay bitince hızla sonlanmaktadır; bu pozitif geri bildirimdir (ör. doğumda oksitosin artışı).',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k1-q6',
      topicId: 'biyo-t2-k1',
      subtopicTag: 'Bitkilerde Homeostazi',
      difficulty: 'orta',
      question:
        'Kurak ve sıcak bir yaz öğlesinde bir kara bitkisinin su dengesini (homeostazisini) korumak amacıyla gerçekleştirdiği temel tepki aşağıdakilerden hangisidir?',
      options: [
        'Kontraktil kofullarıyla köklerden fazla suyu dışarı pompalamak',
        'Absisik asit (ABA) etkisiyle stoma kilit hücrelerinin turgorunu düşürerek stomaları kapatmak',
        'Kütikula tabakasını tamamen eriterek terleme hızını artırmak',
        'Yaprak damarlarını genişleterek atmosferden doğrudan sıvı su emmek',
        'Etilen salgılayarak tüm kök sistemini birkaç saat içinde yenilemek',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kara bitkilerinde terlemeyle su kaybının başlıca yolu stomadır.',
        'Kuraklık stresinde yapraklarda artan Absisik Asit (ABA), stoma kilit hücrelerinden iyon ve su çıkmasına yol açarak stomaları kapatır ve su kaybını en aza indirir.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k1-q7',
      topicId: 'biyo-t2-k1',
      subtopicTag: 'Endoterm ve Ektoterm Canlılar',
      difficulty: 'ileri',
      question:
        'Aynı kütledeki bir fare (endoterm) ve bir kertenkele (ektoterm) ortam sıcaklığı $25\\,^\\circ\\text{C}$’den $10\\,^\\circ\\text{C}$’ye düşürülen iki ayrı kapalı odaya konuluyor. Bu süreçte her iki canlının oksijen tüketim hızlarında (metabolizma hızında) beklenen değişim nasıldır?',
      options: [
        'Her ikisinin de oksijen tüketimi aynı oranda azalır.',
        'Farenin oksijen tüketimi vücut ısısını sabit tutmak için artarken, kertenkelenin oksijen tüketimi vücut ısısı düştüğü için azalır.',
        'Kertenkelenin oksijen tüketimi hızla artarken fareninki sıfırlanır.',
        'Her ikisinin de oksijen tüketimi ortam sıcaklığından tamamen bağımsız sabit kalır.',
        'Farenin vücut sıcaklığı $10\\,^\\circ\\text{C}$’ye düşer, kertenkeleninki $37\\,^\\circ\\text{C}$’de sabit kalır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Fare sıcakkanlı (endoterm) bir memelidir; ortam soğuduğunda vücut sıcaklığını sabit tutabilmek için hücresel solunumunu ve dolayısıyla O2 tüketimini artırır.',
        'Kertenkele soğukkanlı (ektoterm) bir sürüngendir; ortam soğudukça vücut sıcaklığı ve enzim çalışma hızı düşeceğinden metabolizma hızı ve O2 tüketimi azalır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t2-k1-q8',
      topicId: 'biyo-t2-k1',
      subtopicTag: 'Geri Bildirim Mekanizmaları',
      difficulty: 'ileri',
      question:
        'Bir yaralanma sonrası damar duvarı zedelenen bölgede trombositler (kan pulcukları) kümelenerek ortama kimyasal sinyaller salgılar; bu sinyaller daha fazla trombositin aynı bölgeye gelip yapışmasını ve fibrin pıhtısı oluşana dek sürecin hızlanmasını sağlar. Bu mekanizma için aşağıdaki yargılardan hangisi doğrudur?',
      options: [
        'Negatif geri bildirimdir çünkü kanama durduğunda trombosit sayısı azalır.',
        'Pozitif geri bildirimdir; başlangıçtaki pıhtılaşma uyarısı, yara kapanma hedefine ulaşılana dek aynı yönde güçlendirilir.',
        'Yalnızca soğukkanlı hayvanlarda görülen pasif bir difüzyon olayıdır.',
        'Homeostaziyle ilgisizdir ve hiçbir enzim görev almaz.',
        'Hipotalamusun doğrudan sıcaklık reseptörleriyle yönettiği bir reflekstir.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kan pıhtılaşma kaskadında her adım bir sonraki adımı ve trombosit toplanmasını hızlandırarak aynı yönde büyütür; bu pozitif geri bildirimdir.',
        'Pıhtı oluşup damar açıklığı kapandığında döngü sonlanır ve böylece aşırı kan kaybı önlenerek dolaylı olarak kan hacmi homeostazisi korunmuş olur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t2-k1-m1',
      concept: 'Homeostazi',
      definition: 'Değişen dış koşullara karşın iç ortamın (ısı, pH, su, glikoz) dar ve kararlı sınırlar içinde tutulması.',
    },
    {
      id: 'biyo-t2-k1-m2',
      concept: 'Negatif Geri Bildirim',
      definition: 'Ayar noktasından oluşan sapmayı ters yönde düzelterek iç dengeyi koruyan temel kontrol döngüsü.',
    },
    {
      id: 'biyo-t2-k1-m3',
      concept: 'Pozitif Geri Bildirim',
      definition: 'Doğum veya kan pıhtılaşması gibi bir süreci hedef tamamlanana dek aynı yönde güçlendiren döngü.',
    },
    {
      id: 'biyo-t2-k1-m4',
      concept: 'Kontraktil Koful',
      definition: 'Tatlı su tek hücrelilerinde ozmozla giren fazla suyu ATP harcayarak dışarı atan organel.',
    },
    {
      id: 'biyo-t2-k1-m5',
      concept: 'Vazodilatasyon',
      definition: 'Vücut ısısı yükseldiğinde ısı kaybını artırmak için deri kılcal damarlarının genişlemesi.',
    },
    {
      id: 'biyo-t2-k1-m6',
      concept: 'Stoma',
      definition: 'Bitkilerde gaz alışverişini ve terleme yoluyla su-ısı dengesini ayarlayan açılıp kapanabilir gözenek.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t2-k1-tf1',
      statement: 'Homeostazi, enerji harcanmadan korunan tamamen sabit ve durağan bir denge hâlidir.',
      isTrue: false,
      correction: 'Yanlıştır; homeostazi sürekli ATP harcanarak ve ayar noktası etrafında küçük salınımlarla korunan dinamik bir dengedir.',
      subtopicTag: 'Homeostazi Kavramı',
    },
    {
      id: 'biyo-t2-k1-tf2',
      statement: 'Doğumda rahim kasılmalarının oksitosin salgısını artırması pozitif geri bildirim örneğidir.',
      isTrue: true,
      correction: 'Doğrudur; kasılmalar oksitosini, oksitosin de kasılmaları doğum tamamlanana dek aynı yönde güçlendirir.',
      subtopicTag: 'Geri Bildirim Mekanizmaları',
    },
    {
      id: 'biyo-t2-k1-tf3',
      statement: 'Tatlı suda yaşayan Paramesyum, hipertonik (tuzlu) ortama alındığında kontraktil kofulu daha hızlı çalışır.',
      isTrue: false,
      correction: 'Yanlıştır; tuzlu ortamda hücreye su girişi durduğu için kontraktil kofulun çalışma hızı yavaşlar ve durur.',
      subtopicTag: 'Canlılarda Homeostatik Yapılar',
    },
    {
      id: 'biyo-t2-k1-tf4',
      statement: 'Soğuk ortamda deri kılcallarının daralması (vazokonstriksiyon) vücuttan ısı kaybını azaltır.',
      isTrue: true,
      correction: 'Doğrudur; kan yüzeyden uzaklaştırılarak iç organlarda ısı muhafaza edilir.',
      subtopicTag: 'Isı Dengesi',
    },
    {
      id: 'biyo-t2-k1-tf5',
      statement: 'Negatif geri bildirim canlıya zarar veren, pozitif geri bildirim ise daima faydalı olan mekanizmadır.',
      isTrue: false,
      correction: 'Yanlıştır; "negatif" sapmayı tersine çevirip dengeyi koruyan ana mekanizma anlamına gelir, zararlı demek değildir.',
      subtopicTag: 'Geri Bildirim Mekanizmaları',
    },
    {
      id: 'biyo-t2-k1-tf6',
      statement: 'Ortam soğuduğunda endoterm (sıcakkanlı) bir memelinin metabolizma hızı artarken ektoterm bir sürüngeninki düşer.',
      isTrue: true,
      correction: 'Doğrudur; memeli vücut ısısını korumak için daha fazla yakıt yakar, sürüngenin ise vücut ısısıyla birlikte enzim hızı düşer.',
      subtopicTag: 'Endoterm ve Ektoterm Canlılar',
    },
  ],
};
