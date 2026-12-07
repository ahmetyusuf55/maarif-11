import type { TopicContentData } from '../../curriculum-index';

const SARKOMER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="100%" role="img" aria-label="Huxley kayan iplikler hipotezi: gevşemiş ve kasılmış sarkomer karşılaştırması">
  <rect x="0" y="0" width="640" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Huxley Kayan İplikler Hipotezi: Gevşemiş ve Kasılmış Sarkomer</text>

  <!-- Üst Panel: Gevşemiş Sarkomer -->
  <rect x="24" y="40" width="592" height="104" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="40" y="58" font-size="11.5" font-weight="700" fill="#0369a1">Gevşemiş Durum (Geniş I ve H Bantları)</text>

  <!-- Z çizgileri (Gevşemiş) -->
  <line x1="86" y1="68" x2="86" y2="126" stroke="#0f172a" stroke-width="4"/>
  <line x1="554" y1="68" x2="554" y2="126" stroke="#0f172a" stroke-width="4"/>
  <text x="86" y="139" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Z</text>
  <text x="554" y="139" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Z</text>

  <!-- Aktin (İnce) İplikler - Gevşemiş -->
  <line x1="86" y1="78" x2="275" y2="78" stroke="#0284c7" stroke-width="3"/>
  <line x1="86" y1="97" x2="275" y2="97" stroke="#0284c7" stroke-width="3"/>
  <line x1="86" y1="116" x2="275" y2="116" stroke="#0284c7" stroke-width="3"/>

  <line x1="365" y1="78" x2="554" y2="78" stroke="#0284c7" stroke-width="3"/>
  <line x1="365" y1="97" x2="554" y2="97" stroke="#0284c7" stroke-width="3"/>
  <line x1="365" y1="116" x2="554" y2="116" stroke="#0284c7" stroke-width="3"/>

  <!-- Miyozin (Kalın) İplikler - Gevşemiş (Sabit A bandı: 200..440) -->
  <rect x="200" y="83" width="240" height="8" rx="4" fill="#dc2626"/>
  <rect x="200" y="102" width="240" height="8" rx="4" fill="#dc2626"/>

  <!-- Bant Etiketleri (Gevşemiş) -->
  <text x="142" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">I Bandı</text>
  <text x="320" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">H Bandı</text>
  <text x="320" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">A Bandı (Miyozin Boyu — Sabit)</text>

  <!-- Alt Panel: Kasılmış Sarkomer -->
  <rect x="24" y="156" width="592" height="108" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="40" y="174" font-size="11.5" font-weight="700" fill="#047857">Kasılmış Durum (Z Çizgileri Yaklaşır, I ve H Daralır, A Değişmez)</text>

  <!-- Z çizgileri (Kasılmış: içe yaklaşmış) -->
  <line x1="158" y1="184" x2="158" y2="242" stroke="#0f172a" stroke-width="4"/>
  <line x1="482" y1="184" x2="482" y2="242" stroke="#0f172a" stroke-width="4"/>
  <text x="158" y="255" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Z</text>
  <text x="482" y="255" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Z</text>

  <!-- Aktin İplikler - Aynı uzunluk (189 px), içeri kaymış -->
  <line x1="158" y1="194" x2="315" y2="194" stroke="#0284c7" stroke-width="3"/>
  <line x1="158" y1="213" x2="315" y2="213" stroke="#0284c7" stroke-width="3"/>
  <line x1="158" y1="232" x2="315" y2="232" stroke="#0284c7" stroke-width="3"/>

  <line x1="325" y1="194" x2="482" y2="194" stroke="#0284c7" stroke-width="3"/>
  <line x1="325" y1="213" x2="482" y2="213" stroke="#0284c7" stroke-width="3"/>
  <line x1="325" y1="232" x2="482" y2="232" stroke="#0284c7" stroke-width="3"/>

  <!-- Miyozin İplikler - Aynı 240 px (200..440) -->
  <rect x="200" y="199" width="240" height="8" rx="4" fill="#dc2626"/>
  <rect x="200" y="218" width="240" height="8" rx="4" fill="#dc2626"/>

  <!-- İçe kayma okları -->
  <text x="122" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">→ İçe</text>
  <text x="518" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">İçe ←</text>
  <text x="320" y="255" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">A Bandı Sabit | H Bandı Kaybolmaya Yakın | I Bandı Daraldı</text>
</svg>`;

const SARKOMER_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 195" width="100%" role="img" aria-label="a, b, c ve d harfleriyle gösterilmiş sarkomer bant şeması">
  <rect x="0" y="0" width="580" height="195" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Çizgili Kas Sarkomerinde İşaretlenen Bölgeler (a, b, c, d)</text>

  <!-- Z Çizgileri -->
  <line x1="70" y1="62" x2="70" y2="136" stroke="#0f172a" stroke-width="4"/>
  <line x1="510" y1="62" x2="510" y2="136" stroke="#0f172a" stroke-width="4"/>
  <text x="70" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Z</text>
  <text x="510" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Z</text>

  <!-- Aktin -->
  <line x1="70" y1="74" x2="250" y2="74" stroke="#0284c7" stroke-width="3"/>
  <line x1="70" y1="99" x2="250" y2="99" stroke="#0284c7" stroke-width="3"/>
  <line x1="70" y1="124" x2="250" y2="124" stroke="#0284c7" stroke-width="3"/>

  <line x1="330" y1="74" x2="510" y2="74" stroke="#0284c7" stroke-width="3"/>
  <line x1="330" y1="99" x2="510" y2="99" stroke="#0284c7" stroke-width="3"/>
  <line x1="330" y1="124" x2="510" y2="124" stroke="#0284c7" stroke-width="3"/>

  <!-- Miyozin -->
  <rect x="175" y="82" width="230" height="8" rx="4" fill="#dc2626"/>
  <rect x="175" y="107" width="230" height="8" rx="4" fill="#dc2626"/>

  <!-- Ölçü çizgileri: a (I yarısı), b (H bandı), c (A bandı), d (Sarkomer) -->
  <line x1="72" y1="50" x2="173" y2="50" stroke="#0284c7" stroke-width="2"/>
  <text x="122" y="45" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">a (I yarısı)</text>

  <line x1="252" y1="50" x2="328" y2="50" stroke="#d97706" stroke-width="2"/>
  <text x="290" y="45" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">b (H bandı)</text>

  <line x1="175" y1="158" x2="405" y2="158" stroke="#dc2626" stroke-width="2"/>
  <text x="290" y="173" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">c (A bandı)</text>

  <line x1="70" y1="184" x2="510" y2="184" stroke="#334155" stroke-width="1.8" stroke-dasharray="4 3"/>
  <text x="462" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">d (Sarkomer)</text>
</svg>`;

export const BIYO_T1_K4_CONTENT: TopicContentData = {
  id: 'biyo-t1-k4',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t1-k4-b1',
      type: 'text',
      title: '1. İskelet Sistemi: Kemik, Kıkırdak ve Eklemlerin Eş Güdümü',
      paragraphs: [
        'Destek ve hareket sistemi; vücuda biçim veren, iç organları koruyan, mineral depolayan (kalsiyum, fosfor), kan hücrelerini üreten ve kaslara tutunma yüzeyi sunan iskelet ile hareketi gerçekleştiren kas dokusundan oluşur.',
        'Kemik doku, osteosit adı verilen kemik hücreleri ile organik (kollajen lifler — esneklik verir) ve inorganik (kalsiyum fosfat ve kalsiyum karbonat — sertlik verir) maddelerden oluşan osein ara maddesinden meydana gelir. Kemikleri dıştan saran periost (kemik zarı), kemiğin enine kalınlaşmasını, beslenmesini ve kırıkların onarımını sağlar. Uzun kemiklerin baş ile gövdesi arasındaki epifiz plağı (büyüme kıkırdağı) ise kemiğin ergenlik sonuna kadar boyca uzamasını yürütür. Sıkı (sert) kemik dokuda kan damarları ve sinirlerin geçtiği boyuna Havers ve enine Volkmann kanalları bulunur; süngerimsi kemik dokudaki gözenekler ise kan hücrelerini üreten kırmızı kemik iliği ile doludur.',
        'Kıkırdak doku (kondrosit hücreleri ve kondrin ara maddesi) kan damarı içermez; bu nedenle çevresindeki bağ dokudan difüzyonla beslenir ve yaralandığında geç iyileşir. Hiyalin kıkırdak (eklem başları, soluk borusu, embriyo iskeleti), elastik kıkırdak (kulak kepçesi, gırtlak kapağı) ve fibröz kıkırdak (omurlar arası diskler) olmak üzere üç çeşittir. Kemikleri birleştiren eklemler ise hareket derecesine göre oynamaz (kafatası, alt çene hariç yüz), yarı oynar (omurlar arası) ve oynar (omuz, dirsek, diz — eklem kapsülü ve sürtünmeyi azaltan sinoviyal sıvı içerir) olarak sınıflandırılır.',
      ],
    },
    {
      id: 'biyo-t1-k4-b2',
      type: 'text',
      title: '2. Kas Çeşitleri ve Antagonist Çalışma İlkesi',
      paragraphs: [
        'İnsan vücudunda çizgili (iskelet), düz ve kalp kası olmak üzere üç kas dokusu vardır. İskelet kasları somatik sinirlerin kontrolünde istemli, hızlı ve güçlü kasılır ancak çabuk yorulur; çok çekirdekli uzun liflerden oluşur ve oksijen yetersizliğinde laktik asit fermantasyonu yapabilir. Düz kaslar otonom sinirlerce yönetilir, bantlaşma göstermez, yavaş fakat uzun süre yorulmadan kasılır (mide, bağırsak, damar çeperi). Kalp kası ise çizgili kas gibi bantlaşma göstermesine karşın otonom çalışır, dallanmış yapıdadır ve ritmik biçimde ömür boyu kasılır.',
        'Kas lifleri yalnızca aktif olarak kısalma (çekme) kuvveti üretebilir; itme kuvveti oluşturamaz. Bu nedenle oynar eklemlerin zıt yönlerde hareket edebilmesi için kaslar genellikle birbirine zıt (antagonist) çiftler hâlinde çalışır. Örneğin ön kolu bükerken bükücü kas (biceps / pazı) kasılırken açıcı kas (triceps) gevşer; kol açılırken ise roller tam tersine döner.',
      ],
    },
    {
      id: 'biyo-t1-k4-b3',
      type: 'text',
      title: '3. Huxley Kayan İplikler Hipotezi ve Kas Kasılmasının Kimyası',
      paragraphs: [
        'Çizgili kas liflerinin içindeki miyofibrillerde iki Z çizgisi arasında kalan en küçük kasılma birimine sarkomer denir. Sarkomer içinde ince aktin ve kalın miyozin protein iplikçikleri düzenli biçimde yerleşerek açık (I bandı — yalnızca aktin) ve koyu (A bandı — miyozin boyu + uçlarda aktin) bantlaşmayı oluşturur. A bandının ortasındaki yalnızca miyozin içeren açık bölgeye H bandı denir.',
        'Motor nöronun akson ucundan kas lifi ile yaptığı sinapsa (motor uç plak) asetilkolin salgılanmasıyla kasılma başlar. Kas zarı (sarkolemma) depolarize olur ve uyarı sarkoplazmik retikuluma (SR) ulaşır. SR’de depolanmış $Ca^{2+}$ iyonları sarkoplazmaya salınarak aktin üzerindeki bağlanma bölgelerini açar. Miyozin başları ATP hidroliziyle aktin iplikçiklerine bağlanır ve onları sarkomerin merkezine doğru kaydırır.',
        'Gevşeme aşamasında ise $Ca^{2+}$ iyonları aktif taşıma ile yeniden sarkoplazmik retikuluma pompalanır ve miyozin başlarının aktinden ayrılması için yine ATP harcanır. Çizgili kasların yoğun egzersizde kullandığı enerji kaynakları sırasıyla: hazır ATP -> kreatin fosfat -> glikozun oksijenli solunumu -> oksijen yetersizliğinde laktik asit fermantasyonu şeklindedir.',
      ],
    },
    {
      id: 'biyo-t1-k4-b4',
      type: 'visual',
      title: 'Huxley Kayan İplikler Modeline Göre Sarkomerin Kasılması',
      description:
        'Kasılma sırasında aktin iplikçikleri miyozin iplikçikleri üzerinde merkeze doğru kayar. İki Z çizgisi birbirine yaklaşır, sarkomer kısalır, I bandı daralır ve H bandı daralarak kaybolabilir. Buna karşılık A bandının boyu ile aktin ve miyozin iplikçiklerinin kendi uzunlukları kesinlikle değişmez.',
      svgMarkup: SARKOMER_SVG,
      caption: 'Şekil 1.4: Kasılma ve gevşeme sırasında sarkomerdeki Z çizgileri ile A, I ve H bantlarının değişimi.',
    },
    {
      id: 'biyo-t1-k4-b5',
      type: 'table',
      title: 'Çizgili Kasın Kasılması ve Gevşemesi Sırasında Sarkomerdeki Değişimler',
      headers: ['Yapı / Özellik', 'Kasılma Sırasında', 'Gevşeme Sırasında'],
      rows: [
        ['Sarkomerin boyu (Z çizgileri arası)', 'Kısalır (Z çizgileri yaklaşır)', 'Uzar (Z çizgileri uzaklaşır)'],
        ['I bandı (yalnızca aktin bölgesi)', 'Daralır', 'Genişler'],
        ['H bandı (yalnızca miyozin bölgesi)', 'Daralır ve tam kasılmada görünmez olur', 'Genişler ve yeniden belirginleşir'],
        ['A bandının boyu', 'DEĞİŞMEZ (miyozin boyuna eşittir)', 'DEĞİŞMEZ'],
        ['Aktin ve miyozin iplikçiklerinin boyu', 'DEĞİŞMEZ (iplikler kısalmaz, kayar)', 'DEĞİŞMEZ'],
        ['Kasın toplam hacmi ve kütlesi', 'DEĞİŞMEZ (boyu kısalır, eni şişer)', 'DEĞİŞMEZ'],
        ['ATP harcanması', 'Harcanır (miyozin başı hareketi)', 'Harcanır (Ca2+ geri pompalanması ve ayrılma)'],
      ],
    },
    {
      id: 'biyo-t1-k4-b6',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Aktin-Miyozin Kısalmaz ve Gevşemede de ATP Harcanır!',
      content:
        'Kas kasılırken iki büyük yanılgıya dikkat edilmelidir: (1) Aktin ve miyozin protein iplikçiklerinin boyu kasılma sırasında kısalmaz; yalnızca iki tarak dişinin iç içe geçmesi gibi birbiri üzerinde kayarlar. Bu yüzden A bandının boyu daima sabittir. (2) "Kas yalnızca kasılırken ATP harcar, gevşeme pasiftir" düşüncesi yanlıştır! Gevşeme için kalsiyum iyonlarının aktif taşımayla sarkoplazmik retikuluma geri dönmesi ve miyozin-aktin çapraz köprülerinin kopması gerekir; her ikisi de ATP tüketir. Ölümden sonra ATP üretimi durduğu için kasların gevşeyemeyip sertleşmesi (rigor mortis / ölüm katılığı) bunun en çarpıcı kanıtıdır.',
    },
    {
      id: 'biyo-t1-k4-b7',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Sporcu Kas Krampları ve Fizyolojik Tetanos',
      content:
        'Uzun süreli ve ağır egzersiz sırasında çizgili kaslara ulaşan oksijen yetersiz kaldığında kas hücreleri ATP ihtiyacını karşılamak için laktik asit fermantasyonuna yönelir. Kana geçen laktik asit beyindeki yorgunluk merkezini uyarır; dinlenme sırasında karaciğerde tekrar pirüvat ve glikoza dönüştürülür. Ayrıca bir kasa gevşemeye fırsat vermeden çok yüksek frekansta art arda uyarı gelirse kas sürekli kasılı kalır; bu duruma fizyolojik tetanos (kramp) denir.',
    },
    {
      id: 'biyo-t1-k4-b8',
      type: 'simulation',
      simulationId: 'sim-biyo-sarkomer-eklem',
      title: 'Sarkomer Kasılma ve Antagonist Kas Modeli',
      intro:
        'Kalsiyum ve ATP düzeylerini değiştirerek sarkomerdeki Z çizgileri, I, H ve A bantlarının canlı uzunluk değişimini ölçün; kol bükme sırasında biceps-triceps etkileşimini gözlemleyin.',
    },
  ],
  questions: [
    {
      id: 'biyo-t1-k4-q1',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'Kemik ve Kıkırdak',
      difficulty: 'temel',
      question:
        'Uzun bir kemiğin ergenlik dönemi boyunca boyca uzamasını ve bir kırık durumunda enine kalınlaşarak onarılmasını sağlayan yapılar aşağıdakilerden hangisinde doğru eşleştirilmiştir?',
      options: [
        'Epifiz plağı – Periost (kemik zarı)',
        'Periost – Sarı kemik iliği',
        'Havers kanalı – Kırmızı kemik iliği',
        'Eklem sıvısı – Volkmann kanalı',
        'Süngerimsi kemik – Elastik kıkırdak',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Uzun kemiklerin baş ve gövde birleşimindeki kıkırdak yapı olan epifiz plağı, kemiğin boyca uzamasını sağlar.',
        'Kemiği dıştan saran bağ doku zarı olan periost ise kemiğin enine büyümesini, beslenmesini ve kırıkların onarımını üstlenir.',
        'Doğru eşleştirme A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k4-q2',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'Kıkırdak ve Eklemler',
      difficulty: 'temel',
      question:
        'Bir sporcunun diz kıkırdağında oluşan zedelenmenin, aynı bölgedeki kemik kırığına kıyasla çok daha yavaş iyileşmesinin temel biyolojik nedeni hangisidir?',
      options: [
        'Kıkırdak dokunun tamamen cansız hücrelerden oluşması',
        'Kıkırdak dokuda kan damarı bulunmaması ve beslenmenin difüzyonla sağlanması',
        'Kıkırdak hücrelerinin protein sentezi yapamaması',
        'Sinoviyal sıvının kıkırdak hücre bölünmesini tamamen durdurması',
        'Kıkırdakta organik madde bulunmaması',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kıkırdak doku canlı kondrosit hücrelerinden oluşur ancak içinde kan damarı ve sinir barındırmaz.',
        'Besin ve oksijen çevredeki bağ dokudan difüzyonla yavaş biçimde alındığı için hücre yenilenmesi ve onarım süreci kemik dokuya göre oldukça yavaştır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k4-q3',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'Kas Çeşitleri',
      difficulty: 'temel',
      question:
        'Aşağıdaki özelliklerden hangisi insan vücudundaki kalp kası ile çizgili (iskelet) kas için ORTAKTIR?',
      options: [
        'Somatik sinir sistemiyle istemli çalışması',
        'Aktin ve miyozin düzenine bağlı enine bantlaşma göstermesi',
        'Hücrelerinin çok sayıda çekirdeği kenarda bulundurması',
        'Laktik asit fermantasyonuyla uzun süre oksijensiz çalışabilmesi',
        'Yalnızca omurilik refleksleriyle uyarılabilmesi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Hem çizgili kas hem de kalp kasında aktin ve miyozin iplikçikleri düzenli sarkomerler oluşturduğundan mikroskop altında enine bantlaşma görülür.',
        'Ancak kalp kası istemsiz (otonom) çalışır, 1–2 merkezi çekirdeklidir ve laktik asit fermantasyonu yapmaz.',
        'Dolayısıyla ortak özellik B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k4-q4',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'Sarkomer ve Kayan İplikler',
      difficulty: 'orta',
      svgVisual: SARKOMER_SORU_SVG,
      question:
        'Şekilde bir çizgili kas sarkomerinde a, b, c ve d ile gösterilen bölgeler verilmiştir. Bu kas lifi gevşemiş durumdan tam kasılmış duruma geçerken hangi bölgelerin uzunluğu AZALIR, hangisi DEĞİŞMEZ?',
      options: [
        'Azalan: a, b, d | Değişmeyen: c',
        'Azalan: c, d | Değişmeyen: a, b',
        'Azalan: a, c | Değişmeyen: b, d',
        'Azalan: b, c, d | Değişmeyen: a',
        'Azalan: a, b, c, d | Değişmeyen: Yok',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Şemada a: I bandının yarısı, b: H bandı, c: A bandı (miyozin boyu), d: tüm sarkomer (iki Z çizgisi arası) olarak gösterilmiştir.',
        'Huxley kayan iplikler modeline göre kasılma sırasında aktinler merkeze kaydığından Z çizgileri yaklaşır (d azalır), I bandı daralır (a azalır) ve H bandı daralır/kaybolur (b azalır).',
        'A bandı (c) miyozin iplikçiğinin kendi boyuna eşit olduğu için kesinlikle değişmez. Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k4-q5',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'Sarkomer ve Kayan İplikler',
      difficulty: 'orta',
      question:
        'Bir iskelet kasının kasılması sürecinde gerçekleşen aşağıdaki olaylardan hangisi diğerlerinden DAHA ÖNCE meydana gelir?',
      options: [
        'Miyozin başlarının ATP hidroliziyle aktin iplikçiklerini merkeze çekmesi',
        'Sarkoplazmik retikulumdan sitoplazmaya $Ca^{2+}$ iyonlarının salınması',
        'Motor nöronun akson ucundan motor uç plağa asetilkolin salgılanması',
        'H bandının daralarak görünmez hâle gelmesi',
        'Kreatin fosfatın fosfatını ADP’ye aktararak ATP üretmesi',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Çizgili kasın kasılmasını başlatan ilk olay, motor nöron ucundan kas zarına (motor uç plak) asetilkolin nörotransmitterinin salgılanmasıdır.',
        'Ardından kas zarı depolarize olur, sarkoplazmik retikulumdan Ca2+ salınır, aktin-miyozin etkileşimi başlar ve H bandı daralır.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k4-q6',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'Kas Metabolizması',
      difficulty: 'orta',
      question:
        'Yoğun bir 400 metre koşusu sırasında bir atletin bacak çizgili kaslarında aşağıdaki maddelerden hangisinin miktarında AZALMA gözlenir?',
      options: ['Laktik asit', 'Karbondioksit ($CO_2$)', 'Kreatin', 'Kreatin fosfat ve glikojen', 'İnorganik fosfat ($P_i$)'],
      correctIndex: 3,
      solutionSteps: [
        'Yoğun kasılmada enerji sağlamak için kreatin fosfat parçalanarak kreatin + ATP oluşturur (kreatin fosfat azalır, serbest kreatin artar).',
        'Ayrıca depolanan glikojen glikozlara parçalanıp oksijenli solunum ve laktik asit fermantasyonunda harcanır (glikojen azalır; CO2, laktik asit ve inorganik fosfat artar).',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k4-q7',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'Antagonist Kaslar',
      difficulty: 'temel',
      question:
        'Ağır bir çantayı yerden kaldırıp dirseğini büken bir öğrencinin kolundaki pazı (bükücü / biceps) ve arka kol (açıcı / triceps) kaslarının durumu aşağıdakilerden hangisidir?',
      options: [
        'Her iki kas da aynı anda maksimum kasılma gösterir.',
        'Pazı (bükücü) kası kasılırken arka kol (açıcı) kası gevşer.',
        'Arka kol kası kasılırken pazı kası gevşer.',
        'Her iki kas da gevşer, hareketi yalnızca kemik dokusu üretir.',
        'Pazı kası kasılırken hacmi yarıya düşer, arka kol kasının hacmi iki katına çıkar.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Dirsek eklemini hareket ettiren pazı (biceps) ve arka kol (triceps) kasları antagonist (zıt çalışan) kas çiftidir.',
        'Kol bükülürken pazı kası kasılıp kısalır ve ön kolu yukarı çeker; aynı anda arka kol kası gevşeyerek harekete izin verir.',
        'Ayrıca kas kasılırken veya gevşerken toplam hacmi değişmez. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k4-q8',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'Sarkomer ve Kayan İplikler',
      difficulty: 'orta',
      question:
        'Bir çizgili kasın kasılması ve gevşemesiyle ilgili aşağıdaki ifadelerden hangisi YANLIŞTIR?',
      options: [
        'Hem kasılma hem de gevşeme süreçlerinde ATP enerjisi harcanır.',
        'Kasılma sırasında kasın boyu kısalır, eni genişler, toplam hacmi ise değişmez.',
        'Kasılma sırasında aktin ve miyozin protein iplikçiklerinin kendi boyları kısalır.',
        'Gevşeme sırasında $Ca^{2+}$ iyonları aktif taşıma ile sarkoplazmik retikuluma geri pompalanır.',
        'Z çizgileri kasılma sırasında birbirine yaklaşır, gevşemede uzaklaşır.',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Huxley kayan iplikler hipotezinin temel ilkesi, aktin ve miyozin iplikçiklerinin kendi uzunluklarının DEĞİŞMEMESİDİR; iplikler yalnızca birbiri üzerinde kayar.',
        'Diğer tüm ifadeler (A, B, D, E) bilimsel olarak doğrudur.',
        'Bu nedenle yanlış olan seçenek C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k4-q9',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'Kas Fizyolojisi',
      difficulty: 'ileri',
      question:
        'Bir canlının ölümünden birkaç saat sonra kaslarının kaskatı kesilerek eklemlerinin bükülemez hâle gelmesi ("rigor mortis" / ölüm katılığı) aşağıdakilerden hangisinin doğrudan sonucudur?',
      options: [
        'Ölümden sonra sinir uçlarının sürekli asetilkolin salgılaması',
        'Hücrede ATP üretiminin durması nedeniyle miyozin başlarının aktinden ayrılamaması ve $Ca^{2+}$ iyonlarının geri pompalanamaması',
        'Kemiklerdeki kalsiyum tuzlarının aniden kas dokusuna çökmesi',
        'Laktik asidin aktin ve miyozin ipliklerini kovalent bağla eritmesi',
        'Oynar eklemlerdeki sinoviyal sıvının tamamen buharlaşması',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Kasılmış durumdaki miyozin başının aktin iplikçiğinden ayrılabilmesi için miyozin başına yeni bir ATP molekülünün bağlanması şarttır.',
        'Ölümle birlikte hücresel solunum ve ATP sentezi durduğunda çapraz köprüler kopamaz ve sarkoplazmadaki Ca2+ aktif taşımayla sarkoplazmik retikuluma dönemez.',
        'Sonuç olarak kaslar gevşeyemez ve ölüm katılığı oluşur. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k4-q10',
      topicId: 'biyo-t1-k4',
      subtopicTag: 'İskelet ve Kas Eş Güdümü',
      difficulty: 'ileri',
      question:
        'Bir çizgili kas teline art arda eşik değerin üzerinde elektriksel uyarılar verildiğinde, kasın tam gevşemesine izin verilmeden yeni uyarıların gelmesi sonucu oluşan sürekli kasılma durumu (fizyolojik tetanos) sırasında aşağıdakilerden hangisi kesinlikle gerçekleşir?',
      options: [
        'Kas lifinde Z çizgileri arasındaki mesafe sürekli maksimum genişlikte kalır.',
        'Sarkoplazmik retikulumda $Ca^{2+}$ iyonları tamamen depolanmış hâlde bekler.',
        'Kas hücresinde ATP, kreatin fosfat ve glikojen tüketimi yüksek hızda devam eder.',
        'A bandının boyu giderek küçülerek sıfıra iner.',
        'Kas lifi oksijen tüketimini durdurarak yalnızca fotosentetik fosforilasyon yapar.',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Fizyolojik tetanos durumunda kas sürekli kasılı kalır; yani Z çizgileri birbirine yakın, sarkoplazmadaki Ca2+ düzeyi yüksek ve çapraz köprü döngüsü aktiftir.',
        'Bu yüksek gerilimi sürdürmek için hücrede ATP, kreatin fosfat ve glikojen yoğun biçimde tüketilir.',
        'A bandı asla küçülmez ve hayvan hücresinde fotosentez yoktur. Doğru cevap C şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t1-k4-m1',
      concept: 'Sarkomer',
      definition: 'Çizgili kas miyofibrilinde iki Z çizgisi arasında yer alan en küçük kasılma birimi.',
    },
    {
      id: 'biyo-t1-k4-m2',
      concept: 'Periost',
      definition: 'Kemiği dıştan saran, enine büyüme, beslenme ve kırık onarımını sağlayan bağ doku zarı.',
    },
    {
      id: 'biyo-t1-k4-m3',
      concept: 'Epifiz Plağı',
      definition: 'Uzun kemiklerin baş ve gövdesi arasında yer alarak kemiğin boyca uzamasını sağlayan kıkırdak bölge.',
    },
    {
      id: 'biyo-t1-k4-m4',
      concept: 'Sarkoplazmik Retikulum',
      definition: 'Kas kasılması için gerekli olan Ca2+ iyonlarını depolayan özelleşmiş endoplazmik retikulum.',
    },
    {
      id: 'biyo-t1-k4-m5',
      concept: 'Antagonist Kaslar',
      definition: 'Biri kasılırken diğeri gevşeyerek ekleme zıt yönlü hareket kazandıran kas çifti (ör. biceps-triceps).',
    },
    {
      id: 'biyo-t1-k4-m6',
      concept: 'A Bandı',
      definition: 'Miyozin iplikçiklerinin boyuna eşit olan ve kasılma sırasında uzunluğu değişmeyen koyu bant.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t1-k4-tf1',
      statement: 'Çizgili kas kasılırken A bandının boyu ile aktin ve miyozin iplikçiklerinin uzunluğu değişmez.',
      isTrue: true,
      correction: 'Doğrudur; iplikçikler kısalmaz, yalnızca birbiri üzerinde kayar; bu nedenle A bandı sabit kalır.',
      subtopicTag: 'Sarkomer ve Kayan İplikler',
    },
    {
      id: 'biyo-t1-k4-tf2',
      statement: 'Kas kasılmasında ATP harcanır, ancak kas gevşemesi tamamen pasif olduğundan ATP gerektirmez.',
      isTrue: false,
      correction: 'Yanlıştır; gevşeme sırasında Ca2+ iyonlarının sarkoplazmik retikuluma geri pompalanması ve miyozinin aktinden ayrılması için de ATP harcanır.',
      subtopicTag: 'Kas Fizyolojisi',
    },
    {
      id: 'biyo-t1-k4-tf3',
      statement: 'Kıkırdak doku kan damarı içermediği için difüzyonla beslenir ve yaralandığında geç iyileşir.',
      isTrue: true,
      correction: 'Doğrudur; kondrositler çevredeki bağ dokudan difüzyonla beslendiğinden onarım yavaştır.',
      subtopicTag: 'Kemik ve Kıkırdak',
    },
    {
      id: 'biyo-t1-k4-tf4',
      statement: 'Çizgili kas kasılırken boyu kısaldığı için toplam kas hacmi de belirgin biçimde azalır.',
      isTrue: false,
      correction: 'Yanlıştır; kasılma sırasında kasın boyu kısalırken eni genişler, toplam hacim ve kütle sabit kalır.',
      subtopicTag: 'Sarkomer ve Kayan İplikler',
    },
    {
      id: 'biyo-t1-k4-tf5',
      statement: 'Kalp kası mikroskopta enine bantlaşma göstermesine rağmen otonom sinir sistemiyle istemsiz çalışır.',
      isTrue: true,
      correction: 'Doğrudur; kalp kası yapısal olarak bantlaşma gösterir ama kontrol bakımından istemsizdir.',
      subtopicTag: 'Kas Çeşitleri',
    },
    {
      id: 'biyo-t1-k4-tf6',
      statement: 'Sarı kemik iliği tüm kemik çeşitlerinin (kısa, yassı, düzensiz ve uzun) merkezinde bulunur.',
      isTrue: false,
      correction: 'Yanlıştır; sarı kemik iliği yalnızca uzun kemiklerin gövde kanalında yer alır; kırmızı kemik iliği ise tüm kemiklerdeki süngerimsi dokuda bulunur.',
      subtopicTag: 'Kemik ve Kıkırdak',
    },
  ],
};
