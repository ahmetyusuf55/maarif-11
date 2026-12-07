import type { TopicContentData } from '../../curriculum-index';

const KOLEOPTIL_OKSIN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 270" width="100%" role="img" aria-label="Koleoptil ucunda tek yönlü ışık altında oksin birikimi ve pozitif fototropizma şeması">
  <rect x="0" y="0" width="640" height="270" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Koleoptil Deneyi: Oksin Dağılımı ve Pozitif Fototropizma</text>

  <!-- Panel 1: Dik Işık -->
  <rect x="20" y="44" width="185" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="112" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">1. Üstten Eşit Işık</text>
  <circle cx="112" cy="84" r="10" fill="#f59e0b"/>
  <line x1="94" y1="98" x2="94" y2="112" stroke="#d97706" stroke-width="2"/>
  <line x1="112" y1="98" x2="112" y2="112" stroke="#d97706" stroke-width="2"/>
  <line x1="130" y1="98" x2="130" y2="112" stroke="#d97706" stroke-width="2"/>
  <rect x="96" y="122" width="32" height="92" rx="14" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
  <circle cx="105" cy="145" r="3" fill="#059669"/>
  <circle cx="119" cy="145" r="3" fill="#059669"/>
  <circle cx="105" cy="168" r="3" fill="#059669"/>
  <circle cx="119" cy="168" r="3" fill="#059669"/>
  <circle cx="105" cy="191" r="3" fill="#059669"/>
  <circle cx="119" cy="191" r="3" fill="#059669"/>
  <text x="112" y="232" text-anchor="middle" font-size="11" fill="#334155">Oksin eşit dağılır</text>
  <text x="112" y="245" text-anchor="middle" font-size="10.5" fill="#64748b">Dik ve simetrik uzama</text>

  <!-- Panel 2: Tek Yönlü Işık -->
  <rect x="225" y="44" width="190" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="320" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">2. Soldan Tek Yönlü Işık</text>
  <circle cx="248" cy="108" r="10" fill="#f59e0b"/>
  <line x1="262" y1="102" x2="282" y2="108" stroke="#d97706" stroke-width="2"/>
  <line x1="262" y1="112" x2="282" y2="118" stroke="#d97706" stroke-width="2"/>
  <path d="M 312 214 Q 312 165 288 126 Q 302 115 316 124 Q 344 162 344 214 Z" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>
  <!-- Karanlık sağ tarafta yoğun oksin -->
  <circle cx="328" cy="146" r="3.2" fill="#047857"/>
  <circle cx="334" cy="162" r="3.2" fill="#047857"/>
  <circle cx="336" cy="178" r="3.2" fill="#047857"/>
  <circle cx="337" cy="195" r="3.2" fill="#047857"/>
  <circle cx="322" cy="170" r="3.2" fill="#047857"/>
  <text x="372" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Karanlık</text>
  <text x="372" y="173" text-anchor="middle" font-size="10" fill="#065f46">taraf: Çok</text>
  <text x="372" y="186" text-anchor="middle" font-size="10" fill="#065f46">oksin + hız</text>
  <text x="320" y="232" text-anchor="middle" font-size="11" fill="#334155">Asimetrik hücre uzaması</text>
  <text x="320" y="245" text-anchor="middle" font-size="10.5" fill="#64748b">Işığa doğru yönelme (+)</text>

  <!-- Panel 3: Uç Kapalı / Mika Engel -->
  <rect x="435" y="44" width="185" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="527" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">3. Işık Geçirmez Başlık</text>
  <circle cx="458" cy="108" r="10" fill="#f59e0b"/>
  <line x1="472" y1="108" x2="495" y2="108" stroke="#d97706" stroke-width="2"/>
  <rect x="511" y="122" width="32" height="92" rx="14" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
  <path d="M 508 142 L 508 124 Q 527 110 546 124 L 546 142 Z" fill="#334155"/>
  <text x="527" y="135" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Başlık</text>
  <circle cx="520" cy="162" r="3" fill="#059669"/>
  <circle cx="534" cy="162" r="3" fill="#059669"/>
  <circle cx="520" cy="186" r="3" fill="#059669"/>
  <circle cx="534" cy="186" r="3" fill="#059669"/>
  <text x="527" y="232" text-anchor="middle" font-size="11" fill="#334155">Uç ışığı algılayamaz</text>
  <text x="527" y="245" text-anchor="middle" font-size="10.5" fill="#64748b">Yönelme olmaz, dik uzar</text>
</svg>`;

const KOLEOPTIL_DENEY_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 220" width="100%" role="img" aria-label="Üç farklı koleoptil deney düzeneği: X agar blok, Y karanlık tarafta mika, Z ışıklı tarafta mika">
  <rect x="0" y="0" width="600" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="300" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Soldan Tek Yönlü Işık Uygulanan Koleoptil Düzenekleri</text>

  <!-- Işık kaynağı solda -->
  <circle cx="34" cy="108" r="12" fill="#f59e0b"/>
  <text x="34" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Işık</text>
  <line x1="52" y1="96" x2="82" y2="96" stroke="#d97706" stroke-width="2"/>
  <line x1="52" y1="112" x2="82" y2="112" stroke="#d97706" stroke-width="2"/>
  <line x1="52" y1="128" x2="82" y2="128" stroke="#d97706" stroke-width="2"/>

  <!-- Düzenek X -->
  <rect x="102" y="42" width="144" height="162" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="174" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">X Düzeneği</text>
  <rect x="158" y="84" width="32" height="26" rx="10" fill="#a7f3d0" stroke="#059669" stroke-width="1.8"/>
  <rect x="154" y="110" width="40" height="10" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/>
  <rect x="158" y="120" width="32" height="58" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
  <text x="174" y="194" text-anchor="middle" font-size="10.5" fill="#0369a1">Uç ile gövde arası: Agar</text>

  <!-- Düzenek Y -->
  <rect x="266" y="42" width="144" height="162" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="338" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Y Düzeneği</text>
  <rect x="322" y="84" width="32" height="94" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
  <rect x="338" y="118" width="24" height="5" fill="#ef4444"/>
  <text x="338" y="194" text-anchor="middle" font-size="10.5" fill="#b91c1c">Karanlık (sağ) yarıda Mika</text>

  <!-- Düzenek Z -->
  <rect x="430" y="42" width="148" height="162" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="504" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Z Düzeneği</text>
  <rect x="488" y="84" width="32" height="94" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
  <rect x="480" y="118" width="24" height="5" fill="#ef4444"/>
  <text x="504" y="194" text-anchor="middle" font-size="10.5" fill="#047857">Işıklı (sol) yarıda Mika</text>
</svg>`;

export const BIYO_T1_K1_CONTENT: TopicContentData = {
  id: 'biyo-t1-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t1-k1-b1',
      type: 'text',
      title: '1. Farklı Canlılarda Uyaranlara Tepki ve Hayatta Kalma Değeri',
      paragraphs: [
        'Bütün canlılar, iç veya dış ortamdan gelen fiziksel ve kimyasal değişimleri (uyaran) algılayarak bunlara uygun biyolojik yanıtlar (tepki) üretir. Bu yetenek, besine ulaşma, tehlikeden kaçma, üreme ve iç dengeyi koruma açısından yaşamsal öneme sahiptir.',
        'Tek hücreli canlılarda özelleşmiş bir sinir sistemi bulunmamasına rağmen hücre zarı reseptörleri ve hareket organelleri sayesinde yönlü yer değiştirme hareketleri (taksi / göçüm) gözlenir. Örneğin kloroplast taşıyan Öglena, göz lekesi (stigma) ile ışığın yönünü algılar ve kamçısıyla fotosentez için uygun ışığa doğru hareket eder (pozitif fototaksi). Paramesyum ise silleriyle zararlı kimyasallardan uzaklaşır (negatif kemotaksi) ya da bakterilerin yoğun olduğu ortama yönelir.',
        'Bitkiler toprağa bağlı yaşadıkları için yer değiştirme hareketi yapamaz; ancak çevresel uyaranlara kimyasal haberciler olan bitkisel hormonlar (fitohormonlar) ve hücre içi su basıncı (turgor) değişimleri aracılığıyla son derece duyarlı tepkiler verir.',
      ],
    },
    {
      id: 'biyo-t1-k1-b2',
      type: 'text',
      title: '2. Bitkisel Hormonlar (Fitohormonlar)',
      paragraphs: [
        'Bitkisel hormonlar, bitkide belirli dokularda (çoğunlukla meristem hücreleri, genç yapraklar, kök uçları veya gelişen meyveler) çok düşük derişimlerde sentezlenip iletim demetleri ya da hücreler arası difüzyon yoluyla hedef dokulara taşınan organik düzenleyicilerdir.',
        'Hayvansal hormonların aksine bitkisel hormonlar genellikle tek bir organa özgü değildir; aynı hormon farklı dokularda veya farklı derişimlerde zıt etkiler oluşturabilir. Büyüme, çiçeklenme, meyve olgunlaşması ve yaprak dökümü çoğu zaman iki veya daha fazla hormonun birbiriyle etkileşimi (sinerjik veya antagonist etki) sonucunda düzenlenir.',
      ],
    },
    {
      id: 'biyo-t1-k1-b3',
      type: 'table',
      title: 'Temel Bitkisel Hormonların Üretim Yeri ve Başlıca Görevleri',
      headers: ['Hormon', 'Başlıca Üretim Bölgesi', 'Temel Fizyolojik Etkileri', 'Önemli Özellik / Örnek'],
      rows: [
        [
          'Oksin (IAA)',
          'Sürgün ucu meristemi, genç yapraklar, gelişen tohumlar',
          'Hücre duvarını gevşeterek hücre uzamasını sağlar; fototropizma ve geotropizmayı yönetir; yan kök oluşumunu ve meyve gelişimini destekler.',
          'Tepe tomurcuğunun yan dallanmayı baskılamasına (apikal dominansi) neden olur.',
        ],
        [
          'Giberellin',
          'Genç yapraklar, kök uçları, embriyo ve tohumlar',
          'Gövde boğum aralarının uzamasını sağlar; tohumda amilaz enzimini etkinleştirerek çimlenmeyi başlatır; çiçeklenme ve meyve irileşmesini teşvik eder.',
          'Cüce bitkilere uygulandığında normal boya ulaşmalarını ve çekirdeksiz üzümlerin irileşmesini sağlar.',
        ],
        [
          'Sitokinin',
          'Kök uçları (ksilem ile yukarı taşınır)',
          'Hücre bölünmesini (sitokinez) hızlandırır; klorofil yıkımını önleyerek yaprak yaşlanmasını (senesens) geciktirir; yan tomurcuk gelişimini uyarır.',
          'Oksinin tepe baskınlığına zıt çalışarak bitkinin gür ve dallı büyümesini destekler.',
        ],
        [
          'Etilen',
          'Olgunlaşan meyveler, yaşlanan yapraklar, yaralı dokular',
          'Meyve olgunlaşmasını (nişastanın şekere dönüşümü, yumuşama, koku) hızlandırır; yaprak ve meyve dökümünü (absisyon) tetikler.',
          'Gaz hâlindeki tek bitkisel hormondur; hava yoluyla komşu meyveleri de etkiler.',
        ],
        [
          'Absisik Asit (ABA)',
          'Olgun yapraklar, kloroplastlar, gövde ve tohum kabuğu',
          'Büyümeyi ve metabolizmayı yavaşlatır; tohum ve tomurcuklarda uyku hâlini (dormansi) korur; kuraklıkta stomaların kapanmasını tetikler.',
          'Bitkinin kuraklık ve soğuk stresine karşı hayatta kalmasını sağlayan temel stres hormonudur.',
        ],
      ],
      caption: 'Not: Oksin, giberellin ve sitokinin ağırlıklı olarak büyümeyi teşvik ederken; absisik asit ve etilen genellikle duraklama, olgunlaşma veya stres yanıtlarında öne çıkar.',
    },
    {
      id: 'biyo-t1-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Oksin Her Organda Aynı Etkiyi Yapmaz!',
      content:
        'Öğrencilerin en sık düştüğü yanılgılardan biri "Oksin arttıkça her bitkisel organ daha hızlı uzar" düşüncesidir. Oysa gövdede hücre uzamasını en iyi uyaran yüksek oksin derişimi, kökte hücre uzamasını baskılar! Bu nedenle yatay yatırılmış bir fidenin alt tarafında yer çekimiyle biriken oksin, gövdenin alt tarafını daha hızlı uzatarak gövdeyi yukarı büker (negatif geotropizma); aynı alt taraftaki yüksek oksin kökün alt hücrelerini yavaşlattığı için üst taraf daha hızlı uzar ve kök aşağı yönelir (pozitif geotropizma).',
    },
    {
      id: 'biyo-t1-k1-b5',
      type: 'visual',
      title: 'Koleoptilde Oksin Dağılımı ve Fototropizma Mekanizması',
      description:
        'Üstten eşit ışık alan koleoptilde oksin iki yana eşit dağılır ve bitki dik uzar. Soldan tek yönlü ışık geldiğinde oksin ışık almayan (karanlık) sağ tarafa göç eder; sağdaki hücreler sola göre daha fazla uzadığı için gövde ışığa doğru bükülür (pozitif fototropizma). Koleoptil ucu ışık geçirmeyen başlıkla kapatıldığında ışık algılanamadığından oksin dağılımı bozulmaz ve yönelme gerçekleşmez.',
      svgMarkup: KOLEOPTIL_OKSIN_SVG,
      caption: 'Şekil 1.1: Işık yönüne göre oksin birikiminin asimetrik hücre uzamasına ve fototropizmaya etkisi.',
    },
    {
      id: 'biyo-t1-k1-b6',
      type: 'text',
      title: '3. Bitkilerde Hareket: Tropizma (Yönelme) ve Nasti (Irkilme)',
      paragraphs: [
        'Bitkilerdeki durum değiştirme hareketleri, uyaranın yönüne bağlı olup olmamasına ve gerçekleşme mekanizmasına göre iki temel grupta incelenir: Tropizma (yönelme) ve Nasti (irkilme).',
        'Tropizma hareketleri uyaranın yönüne bağlıdır. Bitki organı uyarana doğru yöneliyorsa pozitif (+), uyarandan uzaklaşıyorsa negatif (-) tropizma adını alır. Oksin hormonunun eşit olmayan dağılımı sonucu asimetrik büyümeyle gerçekleştiği için yavaştır ve kalıcıdır. Fototropizma (ışığa yönelme), geotropizma (yer çekimine yönelme), hidrotropizma (kökün suya yönelmesi), kemotropizma (kökün gübreye pozitif, kirece/tuza negatif yönelmesi), tigmotropizma (sarmaşığın desteğe sarılması) ve travmatropizma (yaralanma bölgesinden uzaklaşma) başlıca tropizma örnekleridir.',
        'Nasti hareketleri ise uyaranın yönünden tamamen bağımsızdır; uyaran hangi taraftan gelirse gelsin bitki her zaman aynı kalıpta tepki verir. Mekanizması büyüme değil, belirli destek hücrelerinde ani iyon ve su çıkışına bağlı turgor basıncı değişimidir. Bu nedenle tropizmaya kıyasla çok hızlıdır ve geri dönüşlüdür. Sismonasti (küstüm otunun dokunulunca yapraklarını kapatması), fotonasti (akşamsefası çiçeklerinin ışıkta kapanıp karanlıkta açılması) ve termonasti (lale çiçeğinin sıcak ortamda açılıp soğukta kapanması) en bilinen nasti türleridir.',
      ],
    },
    {
      id: 'biyo-t1-k1-b7',
      type: 'table',
      title: 'Tropizma (Yönelme) ve Nasti (Irkilme) Hareketlerinin Karşılaştırılması',
      headers: ['Karşılaştırma Ölçütü', 'Tropizma (Yönelme)', 'Nasti (Irkilme)'],
      rows: [
        ['Uyaranın yönüne bağlılık', 'Uyaranın yönüne bağlıdır (pozitif / negatif)', 'Uyaranın yönünden bağımsızdır'],
        ['Temel fizyolojik mekanizma', 'Oksin kaynaklı asimetrik hücre büyümesi', 'Hücre içi turgor basıncı değişimi'],
        ['Gerçekleşme hızı', 'Yavaştır (saatler veya günler sürer)', 'Hızlıdır (saniyeler veya dakikalar sürer)'],
        ['Geri dönüşlülük', 'Büyümeye dayandığı için kalıcıdır', 'Turgor eski hâline dönünce geri dönüşlüdür'],
        ['Örnekler', 'Gövdenin ışığa, kökün suya/yer çekimine yönelmesi', 'Küstüm otunun kapanması, lale çiçeğinin sıcaklıkta açılması'],
      ],
    },
    {
      id: 'biyo-t1-k1-b8',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Manavda Muzların Hızla Olgunlaşması ve Çiçekçilik',
      content:
        'Henüz yeşilken toplanan muz veya avokadoların yanına olgun bir elma koyup kese kâğıdına sardığınızda çok daha hızlı olgunlaştığını fark edersiniz. Bunun nedeni olgun elmanın ortama gaz hâlinde etilen hormonu salmasıdır. Çiçekçiler ise kesme çiçeklerin vazolarda uzun süre taze kalması için su içine yaprak yaşlanmasını geciktiren sitokinin türevleri eklerken, park bahçe bakımında çalıların daha gür dallanması için tepe sürgünlerini budayarak oksinin apikal dominansi etkisini ortadan kaldırırlar.',
    },
    {
      id: 'biyo-t1-k1-b9',
      type: 'note',
      variant: 'tip',
      title: 'Maarif İpucu: Koleoptil Deneylerini Çözme Stratejisi',
      content:
        'Koleoptil sorularında iki kuralı sırayla kontrol edin: (1) Uç kesilmiş mi veya ışık geçirmeyen başlıkla örtülmüş mü? Uç yoksa oksin üretilmez; ışık geçirmez başlık varsa yön algılanmaz. (2) Araya yerleştirilen madde oksini geçirir mi? Agar/jelatin oksini geçirirken, mika veya metal levha oksinin aşağı taşınmasını engeller. Oksin hangi taraftan aşağı inebiliyorsa o taraf daha çok uzar ve bitki diğer yöne bükülür.',
    },
    {
      id: 'biyo-t1-k1-b10',
      type: 'simulation',
      simulationId: 'sim-biyo-bitki-tropizma',
      title: 'Oksin ve Fototropizma (Koleoptil) Deney Laboratuvarı',
      intro:
        'Işık yönünü, uç kesme / başlık / mika engellerini değiştirerek oksin dağılımının koleoptil yönelmesine etkisini gözlemleyin ve küstüm otundaki turgor tepkisiyle karşılaştırın.',
    },
  ],
  questions: [
    {
      id: 'biyo-t1-k1-q1',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Tek Hücrelilerde Tepki',
      difficulty: 'temel',
      question:
        'Tek hücreli bir protista olan Öglena, ışık şiddetinin fotosentez için en uygun olduğu bölgeye doğru kamçısını kullanarak aktif biçimde yer değiştirmektedir. Bu tepki türü aşağıdakilerden hangisiyle adlandırılır?',
      options: [
        'Pozitif fototropizma',
        'Pozitif fototaksi',
        'Fotonasti',
        'Negatif kemotaksi',
        'Sismonasti',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Öglena, aktif yer değiştirme (göçüm) hareketi yapabilen tek hücreli bir canlıdır.',
        'Uyaranın yönüne bağlı aktif yer değiştirme hareketleri "taksi" olarak adlandırılır; tropizma ve nasti ise toprağa bağlı bitkilerde görülen durum değiştirme hareketleridir.',
        'Uyaran ışık (foto) olduğu ve hareket ışığa doğru gerçekleştiği için tepki "pozitif fototaksi" olarak tanımlanır.',
      ],
    },
    {
      id: 'biyo-t1-k1-q2',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Bitkisel Hormonlar',
      difficulty: 'temel',
      question:
        'Aşağıdaki bitkisel hormonlardan hangisi gaz hâlinde bulunarak meyve olgunlaşmasını ve yaprak dökümünü hızlandırır?',
      options: ['Oksin', 'Sitokinin', 'Giberellin', 'Etilen', 'Absisik asit'],
      correctIndex: 3,
      solutionSteps: [
        'Beş temel bitkisel hormon içinde oda sıcaklığında gaz fazında bulunan tek hormon etilendir.',
        'Etilen olgunlaşan meyvelerden ve yaşlanan dokulardan salınarak nişastanın şekere dönüşümünü, meyvenin yumuşamasını ve yaprak dökümünü (absisyon) hızlandırır.',
        'Dolayısıyla doğru seçenek D şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k1-q3',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Bitkisel Hormonlar',
      difficulty: 'temel',
      question:
        'Uzun süreli kuraklık yaşayan bir bitkinin su kaybını en aza indirmek amacıyla stomalarını hızla kapatmasında ve tohumlarının elverişsiz mevsimde çimlenmeyip uyku hâlinde (dormansi) kalmasında başlıca rol oynayan hormon hangisidir?',
      options: ['Absisik asit (ABA)', 'Giberellin', 'Sitokinin', 'Oksin', 'Etilen'],
      correctIndex: 0,
      solutionSteps: [
        'Kuraklık stresi altında yapraklarda sentezlenen Absisik Asit (ABA), stoma kilit hücrelerinden iyon ve su çıkışını uyararak stomaların kapanmasını sağlar.',
        'Ayrıca ABA, tohumlarda dormansiyi (uyku hâlini) koruyarak bitkinin yalnızca uygun nem ve sıcaklık koşullarında çimlenmesine imkân verir.',
        'Giberellin ise ABA’nın tersine dormansiyi kırarak çimlenmeyi başlatır. Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k1-q4',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Tropizma ve Nasti',
      difficulty: 'temel',
      question:
        'Aşağıdaki bitkisel hareket örneklerinden hangisi uyaranın yönünden bağımsız olarak turgor basıncı değişimiyle gerçekleşir?',
      options: [
        'Ayçiçeği gövdesinin pencereden gelen ışığa doğru bükülmesi',
        'Bitki köklerinin topraktaki su kaynağına doğru uzaması',
        'Küstüm otu (Mimosa pudica) yapraklarına dokunulduğunda yaprakçıkların anında kapanması',
        'Fasulye sarılıcı gövdesinin yakınındaki çubuğa dolanması',
        'Kök uçlarının topraktaki aşırı kireçli bölgeden uzaklaşarak büyümesi',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Uyaranın yönünden bağımsız ve turgor basıncı değişimine dayalı hızlı hareketler "nasti (irkilme)" hareketleridir.',
        'A (fototropizma), B (hidrotropizma), D (tigmotropizma) ve E (negatif kemotropizma) seçenekleri uyaranın yönüne bağlı tropizma hareketleridir.',
        'C seçeneğindeki küstüm otunun dokunma/sarsıntı ile kapanması sismonasti örneğidir ve turgor değişimiyle gerçekleşir.',
      ],
    },
    {
      id: 'biyo-t1-k1-q5',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Bitkisel Hormonlar',
      difficulty: 'orta',
      question:
        'Bir bahçıvan, süs bitkilerinin tek bir ince gövde hâlinde aşırı uzamak yerine yan dallar vererek gürleşmesini istemektedir. Bunun için bitkinin tepe tomurcuğunu budadığında yan tomurcukların hızla büyüdüğünü gözlemler. Bu durumun fizyolojik nedeni aşağıdakilerden hangisidir?',
      options: [
        'Tepe tomurcuğunun kesilmesiyle etilen gazı üretiminin tamamen durması',
        'Tepe tomurcuğundan aşağı taşınan ve yan tomurcukları baskılayan oksin etkisinin ortadan kalkarak sitokininin baskın hâle gelmesi',
        'Budama sonrası köklerden salgılanan absisik asidin gövde uzamasını hızlandırması',
        'Tepe budamasının yapraklardaki turgor basıncını kalıcı olarak sıfırlaması',
        'Giberellin hormonunun yalnızca tepe tomurcuğu kesildiğinde sentezlenebilmesi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Tepe tomurcuğunda yoğun üretilen oksin aşağı doğru taşınarak yan tomurcukların büyümesini baskılar; bu olaya apikal dominansi (tepe baskınlığı) denir.',
        'Tepe tomurcuğu kesildiğinde oksinin baskılayıcı etkisi kalkar ve köklerden yukarı taşınan sitokinin hormonu yan tomurcuklarda hücre bölünmesini tetikler.',
        'Sonuç olarak bitki yan dallar oluşturarak gürleşir. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k1-q6',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Tropizma ve Nasti',
      difficulty: 'orta',
      question:
        'Saksı içinde yatay konuma getirilen genç bir fasulye fidesi birkaç gün sonra incelendiğinde gövdenin yukarı, kökün ise aşağı doğru kıvrıldığı görülmüştür. Bu deneyle ilgili aşağıdaki yargılardan hangisi yanlıştır?',
      options: [
        'Gövde negatif geotropizma, kök ise pozitif geotropizma göstermiştir.',
        'Yer çekimi etkisiyle hem gövdenin hem de kökün alt bölgesinde oksin derişimi üst bölgeye göre daha fazladır.',
        'Gövdenin alt bölgesinde biriken yüksek oksin, o bölgedeki hücrelerin daha hızlı uzamasını sağlamıştır.',
        'Kökün alt bölgesindeki yüksek oksin derişimi hücre uzamasını baskıladığı için üst bölge daha hızlı uzamıştır.',
        'Kök ve gövdenin zıt yönlere kıvrılmasının nedeni, oksinin gövdede aşağıda, kökte ise üst tarafta birikmesidir.',
      ],
      correctIndex: 4,
      solutionSteps: [
        'Yatay konumda yer çekimi nedeniyle oksin hem gövdede hem kökte alt tarafta daha fazla birikir.',
        'Ancak kök ve gövdenin oksin derişimine duyarlılıkları farklıdır: Alt taraftaki yüksek oksin gövdede uzamayı hızlandırır (gövde yukarı bükülür), kökte ise uzamayı inhibe eder (üst taraf daha hızlı uzayıp kökü aşağı büker).',
        'E seçeneği oksinin kökte üst tarafta biriktiğini ileri sürdüğü için bilimsel olarak yanlıştır.',
      ],
    },
    {
      id: 'biyo-t1-k1-q7',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Koleoptil Deneyleri',
      difficulty: 'orta',
      svgVisual: KOLEOPTIL_DENEY_SORU_SVG,
      question:
        'Şekildeki özdeş üç yulaf koleoptiline soldan tek yönlü ışık verilmektedir. X düzeneğinde uç kesilip araya oksin geçiren agar blok konulmuş; Y düzeneğinde karanlık (sağ) yarıya, Z düzeneğinde ise ışıklı (sol) yarıya oksin geçirmeyen mika levha yerleştirilmiştir. Bir süre sonra düzeneklerde gözlenecek büyüme yönleri aşağıdakilerden hangisinde doğru verilmiştir?',
      options: [
        'X: Sola yönelir | Y: Yönelme olmaz | Z: Sola yönelir',
        'X: Dik uzar | Y: Sola yönelir | Z: Sağa yönelir',
        'X: Sola yönelir | Y: Sağa yönelir | Z: Dik uzar',
        'X: Büyüme durur | Y: Sola yönelir | Z: Sola yönelir',
        'X: Sola yönelir | Y: Sola yönelir | Z: Yönelme olmaz',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Soldan ışık geldiğinde her üç düzenekte de koleoptil ucunda üretilen oksin karanlık olan sağ tarafa yönelir.',
        'X düzeneğinde agar blok oksini geçirdiği için sağ taraftan aşağı inen yoğun oksin sağ hücreleri daha hızlı uzatır ve koleoptil ışığa (sola) yönelir.',
        'Y düzeneğinde karanlık (sağ) tarafa mika yerleştirildiği için sağdan aşağı oksin inemez; asimetrik uzama gerçekleşemez ve yönelme olmaz.',
        'Z düzeneğinde mika yalnızca ışıklı (sol) taraftadır; karanlık (sağ) taraftan aşağı oksin geçişi serbesttir. Bu nedenle sağ taraf hızlı uzar ve koleoptil yine ışığa (sola) yönelir. Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k1-q8',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Tropizma ve Nasti',
      difficulty: 'orta',
      question:
        'Lale çiçeklerinin 15–20 °C sıcaklıkta taç yapraklarını açıp 5–10 °C ortamda kapatması ile ilgili olarak;\nI. Termonasti hareketidir.\nII. Sıcaklık artışının geldiği yöne doğru bükülme gerçekleşir.\nIII. Hücrelerdeki turgor basıncı değişimine dayanır ve geri dönüşlüdür.\nyargılarından hangileri doğrudur?',
      options: ['Yalnız I', 'Yalnız II', 'I ve III', 'II ve III', 'I, II ve III'],
      correctIndex: 2,
      solutionSteps: [
        'Sıcaklık değişimine bağlı gerçekleşen irkilme hareketi termonastidir (I doğru).',
        'Tüm nasti hareketleri gibi termonasti de uyaranın yönünden bağımsızdır; ısının nereden geldiği çiçeğin açılma biçimini değiştirmez (II yanlış).',
        'Mekanizması taç yaprakların iç ve dış yüzey hücrelerindeki turgor değişimine dayanır ve sıcaklık eski hâline dönünce tersine çevrilebilir (III doğru). Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k1-q9',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Bitkisel Hormonlar',
      difficulty: 'ileri',
      question:
        'Bir laboratuvar çalışmasında arpa tohumlarının embriyoları çıkarılarak geriye kalan endospermler iki gruba ayrılmıştır. 1. gruba yalnızca saf su, 2. gruba ise giberellin çözeltisi eklenmiştir. Bir süre sonra yalnızca 2. grupta nişastanın maltoza parçalandığı ve amilaz aktivitesinin arttığı saptanmıştır. Bu deneyden aşağıdaki sonuçlardan hangisine ulaşılabilir?',
      options: [
        'Nişasta sindirimi için embriyonun fiziksel varlığı mutlak zorunludur.',
        'Giberellin hormonu, endospermin aleuron tabakasını uyararak amilaz üretimini ve çimlenme metabolizmasını tetikler.',
        'Absisik asit olmadan giberellin tek başına nişasta yıkımını başlatamaz.',
        'Saf su varlığında arpa endospermi kendi kendine oksin sentezleyerek nişastayı parçalar.',
        'Etilen gazı, nişastayı maltoza dönüştüren amilaz enziminin doğrudan substratıdır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Normal çimlenmede su alan embriyo giberellin salgılar; bu giberellin endospermi saran aleuron hücrelerini uyararak amilaz sentezletir.',
        'Deneyde embriyo çıkarılmasına rağmen dışarıdan giberellin verildiğinde amilaz aktivitesi ve nişasta yıkımı gerçekleşmiştir; saf su verilen grupta ise gerçekleşmemiştir.',
        'Bu durum, embriyonun endospermi uyarma işlevini giberellin hormonu aracılığıyla yaptığını kanıtlar. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k1-q10',
      topicId: 'biyo-t1-k1',
      subtopicTag: 'Koleoptil Deneyleri',
      difficulty: 'ileri',
      question:
        'Ucu kesilmiş bir yulaf koleoptilinin tepesine, daha önce karanlık ortamda bekletilmiş başka bir koleoptil ucunun üzerinde bekletilerek oksin emdirilmiş agar blok, kesik gövdenin yalnızca SAĞ yarısına temas edecek biçimde yerleştiriliyor. Düzenek tamamen KARANLIK bir odaya alındığında koleoptilde nasıl bir değişim beklenir?',
      options: [
        'Işık olmadığı için büyüme ve yönelme gerçekleşmez.',
        'Oksin tüm gövdeye eşit yayıldığından koleoptil dik olarak uzar.',
        'Sağ tarafa geçen oksin sağdaki hücreleri daha hızlı uzatacağından koleoptil SOLA doğru bükülür.',
        'Sağ taraftaki oksin hücre bölünmesini durduracağından koleoptil SAĞA doğru bükülür.',
        'Karanlık ortamda etilen üretimi arttığı için koleoptil kısalır.',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Agar blok zaten oksin içermektedir ve gövdenin yalnızca sağ yarısına yerleştirilmiştir.',
        'Karanlık ortamda bile sağ taraftaki hücrelere yoğun biçimde difüze olan oksin, sağ yarının sol yarıya kıyasla belirgin biçimde daha fazla uzamasına yol açar.',
        'Sağ kenarı daha uzun olan bir silindir geometrik olarak sola doğru bükülür. Bu klasik Frits Went deneyi, fototropizmanın ışık olmadan da asimetrik oksin dağılımıyla taklit edilebildiğini gösterir. Doğru cevap C şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t1-k1-m1',
      concept: 'Oksin (IAA)',
      definition: 'Hücre uzamasını uyaran, fototropizma ve apikal dominansiyi yöneten bitkisel hormon.',
    },
    {
      id: 'biyo-t1-k1-m2',
      concept: 'Etilen',
      definition: 'Gaz hâlindeki tek fitohormon; meyve olgunlaşması ve yaprak dökümünü hızlandırır.',
    },
    {
      id: 'biyo-t1-k1-m3',
      concept: 'Absisik Asit (ABA)',
      definition: 'Tohum dormansisini koruyan ve kuraklıkta stomaların kapanmasını tetikleyen stres hormonu.',
    },
    {
      id: 'biyo-t1-k1-m4',
      concept: 'Sitokinin',
      definition: 'Kök uçlarında üretilip hücre bölünmesini uyaran ve yaprak yaşlanmasını geciktiren hormon.',
    },
    {
      id: 'biyo-t1-k1-m5',
      concept: 'Tropizma',
      definition: 'Uyaranın yönüne bağlı olarak oksin kaynaklı asimetrik büyümeyle gerçekleşen yönelme hareketi.',
    },
    {
      id: 'biyo-t1-k1-m6',
      concept: 'Nasti (Irkilme)',
      definition: 'Uyaranın yönünden bağımsız olarak turgor basıncı değişimiyle hızlı gerçekleşen bitki hareketi.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t1-k1-tf1',
      statement: 'Bitkilerde sinir sistemi bulunmadığı için çevresel uyaranlara yalnızca kimyasal hormonlar ve turgor değişimleriyle tepki verilir.',
      isTrue: true,
      correction: 'Doğrudur; bitkilerde tepkiler fitohormonlar (büyüme/yönelme) ve hücre içi turgor basıncı değişimleriyle (nasti) düzenlenir.',
      subtopicTag: 'Bitkilerde Tepki',
    },
    {
      id: 'biyo-t1-k1-tf2',
      statement: 'Küstüm otu yapraklarına soldan dokunulursa yapraklar sola, sağdan dokunulursa sağa doğru kapanır.',
      isTrue: false,
      correction: 'Yanlıştır; sismonasti bir nasti hareketidir ve uyaranın yönünden bağımsız olarak yapraklar her zaman aynı yönde kapanır.',
      subtopicTag: 'Tropizma ve Nasti',
    },
    {
      id: 'biyo-t1-k1-tf3',
      statement: 'Gövdede hücre uzamasını hızlandıran yüksek oksin derişimi, kök dokusunda hücre uzamasını baskılar.',
      isTrue: true,
      correction: 'Doğrudur; kök hücreleri oksine çok daha duyarlıdır ve yüksek oksin derişimi kökte uzamayı inhibe ederek pozitif geotropizmayı sağlar.',
      subtopicTag: 'Bitkisel Hormonlar',
    },
    {
      id: 'biyo-t1-k1-tf4',
      statement: 'Giberellin hormonu tohumlarda dormansiyi (uyku hâlini) uzatarak çimlenmeyi engeller.',
      isTrue: false,
      correction: 'Yanlıştır; dormansiyi sürdüren hormon absisik asittir (ABA). Giberellin dormansiyi kırarak çimlenmeyi başlatır.',
      subtopicTag: 'Bitkisel Hormonlar',
    },
    {
      id: 'biyo-t1-k1-tf5',
      statement: 'Öglena’nın göz lekesiyle ışığı algılayıp kamçısıyla ışığa doğru yüzmesi pozitif fototropizma örneğidir.',
      isTrue: false,
      correction: 'Yanlıştır; aktif yer değiştirme hareketi olduğu için pozitif fototaksi (göçüm) olarak adlandırılır.',
      subtopicTag: 'Tek Hücrelilerde Tepki',
    },
    {
      id: 'biyo-t1-k1-tf6',
      statement: 'Koleoptil ucunun ışık geçirmeyen bir başlıkla kapatılması, tek yönlü ışık altında fototropizmayı engeller.',
      isTrue: true,
      correction: 'Doğrudur; ışık yönünü algılayan bölge koleoptil ucudur. Uç karanlıkta kalınca oksin eşit dağılır ve gövde dik uzar.',
      subtopicTag: 'Koleoptil Deneyleri',
    },
  ],
};
