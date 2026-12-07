import type { TopicContentData } from '../../curriculum-index';

const REFLEKS_YAYI_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 275" width="100%" role="img" aria-label="Omurilik enine kesiti ve 3 nöronlu refleks yayı şeması: reseptör, duyu nöronu (arka kök), ara nöron, motor nöron (ön kök), efektör kas">
  <rect x="0" y="0" width="640" height="275" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Omurilik Enine Kesiti ve Sıcak Cisimden El Çekme Refleks Yayı</text>

  <!-- Sol: Sıcak Cisim / Deri Reseptörü -->
  <rect x="22" y="64" width="128" height="62" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="86" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">1. Reseptör (Deri)</text>
  <text x="86" y="106" text-anchor="middle" font-size="10" fill="#b45309">Sıcak uyarısını alır</text>

  <!-- Sol Alt: Efektör Kas -->
  <rect x="22" y="176" width="128" height="62" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="86" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">5. Efektör (Kol Kası)</text>
  <text x="86" y="218" text-anchor="middle" font-size="10" fill="#15803d">Kasılarak eli çeker</text>

  <!-- Sağ: Omurilik Enine Kesiti -->
  <ellipse cx="435" cy="150" rx="122" ry="84" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
  <text x="435" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Dışta Ak Madde</text>

  <!-- Boz Madde (Kelebek Şekli) -->
  <path d="M 380 108 Q 406 116 416 138 L 454 138 Q 464 116 490 108 Q 502 128 478 150 Q 502 172 490 192 Q 464 184 454 162 L 416 162 Q 406 184 380 192 Q 368 172 392 150 Q 368 128 380 108 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
  <text x="435" y="214" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">İçte Boz Madde</text>

  <!-- 2. Duyu Nöronu (Arka / Dorsal Kök) -->
  <path d="M 150 92 L 320 92 Q 355 92 384 118" fill="none" stroke="#2563eb" stroke-width="3"/>
  <circle cx="268" cy="92" r="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="268" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">2. Duyu Nöronu</text>
  <text x="268" y="114" text-anchor="middle" font-size="9.5" fill="#1e40af">(Arka / Dorsal Kökten Girer)</text>

  <!-- 3. Ara Nöron -->
  <path d="M 388 122 Q 410 148 394 176" fill="none" stroke="#7c3aed" stroke-width="3"/>
  <circle cx="404" cy="148" r="6" fill="#7c3aed"/>
  <text x="454" y="153" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">3. Ara Nöron</text>

  <!-- 4. Motor Nöron (Ön / Ventral Kök) -->
  <path d="M 390 182 Q 355 206 320 206 L 150 206" fill="none" stroke="#dc2626" stroke-width="3"/>
  <circle cx="388" cy="182" r="5" fill="#dc2626"/>
  <text x="268" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">4. Motor Nöron</text>
  <text x="268" y="224" text-anchor="middle" font-size="9.5" fill="#991b1b">(Ön / Ventral Kökten Çıkar)</text>

  <!-- Beyne giden uyarı notu -->
  <rect x="445" y="242" width="180" height="22" rx="6" fill="#ede9fe" stroke="#c4b5fd"/>
  <text x="535" y="257" text-anchor="middle" font-size="9.5" font-weight="600" fill="#5b21b6">Acı hissi tepkiden sonra beyne gider</text>
</svg>`;

const REFLEKS_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 215" width="100%" role="img" aria-label="1, 2 ve 3 numaralı nöronlarla gösterilmiş omurilik refleks yayı şeması">
  <rect x="0" y="0" width="580" height="215" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <rect x="24" y="42" width="104" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="76" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Deri (Reseptör)</text>

  <rect x="24" y="136" width="104" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="76" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Kas (Efektör)</text>

  <ellipse cx="420" cy="110" rx="108" ry="74" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
  <path d="M 374 74 Q 396 82 404 98 L 436 98 Q 444 82 466 74 Q 478 92 456 110 Q 478 128 466 146 Q 444 138 436 122 L 404 122 Q 396 138 374 146 Q 362 128 384 110 Q 362 92 374 74 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>

  <path d="M 128 64 L 300 64 Q 345 64 378 86" fill="none" stroke="#2563eb" stroke-width="3"/>
  <circle cx="242" cy="64" r="11" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <text x="242" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">1</text>

  <path d="M 382 90 Q 402 110 384 132" fill="none" stroke="#7c3aed" stroke-width="3"/>
  <circle cx="408" cy="110" r="11" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
  <text x="408" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">2</text>

  <path d="M 380 136 Q 345 158 300 158 L 128 158" fill="none" stroke="#dc2626" stroke-width="3"/>
  <circle cx="242" cy="158" r="11" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
  <text x="242" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">3</text>

  <text x="420" y="198" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">Omurilik Enine Kesiti</text>
</svg>`;

export const BIYO_T1_K3_CONTENT: TopicContentData = {
  id: 'biyo-t1-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t1-k3-b1',
      type: 'text',
      title: '1. Hayvanlarda Sinir Sistemi Organizasyonunun Karşılaştırılması',
      paragraphs: [
        'Hayvanlar âleminde vücut planı karmaşıklaştıkça ve aktif hareket yeteneği arttıkça sinir sisteminin yapısal organizasyonu da belirgin biçimde özelleşir. Süngerler gibi en basit omurgasızlarda özelleşmiş sinir hücreleri bulunmaz.',
        'Sölenterlerde (hidra, denizanası) sinir hücreleri vücuda eşit dağılarak ağsı (diffüz) sinir sistemini oluşturur; bir merkez bulunmadığı için herhangi bir noktaya dokunulduğunda uyarı tüm vücuda yayılır ve canlı bir bütün olarak kasılır. Yassı solucanlarda (planarya) baş bölgesinde sinir düğümlerinin (gangliyon) toplanmasıyla merkezileşme başlar ve ip merdiven sinir sistemi görülür. Halkalı solucanlar ve eklem bacaklılarda ise karın tarafında uzanan gelişmiş gangliyonlu sinir şeridi bulunur. Tüm omurgalılarda (balık, amfibi, sürüngen, kuş, memeli) sırt (dorsal) tarafında korunan beyin ve omurilikten oluşan borusal (tübüler) merkezi sinir sistemi yer alır.',
      ],
    },
    {
      id: 'biyo-t1-k3-b2',
      type: 'table',
      title: 'Hayvan Gruplarında Sinir Sistemi Çeşitleri',
      headers: ['Canlı Grubu', 'Sinir Sistemi Tipi', 'Ayırt Edici Yapısal Özellik'],
      rows: [
        ['Süngerler', 'Sinir sistemi yok', 'Uyaranlara hücresel düzeyde sınırlı tepki verilir.'],
        ['Sölenterler (Hidra, Denizanası)', 'Ağsı (Diffüz) sinir sistemi', 'Merkezî beyin yoktur; uyarı tüm vücuda dalga hâlinde yayılır.'],
        ['Yassı Solucanlar (Planarya)', 'İp merdiven sinir sistemi', 'Başta basit gangliyon (merkezileşme) ve iki uzunlamasına sinir kordonu bulunur.'],
        ['Eklem Bacaklılar / Halkalı Solucanlar', 'Karın sinir şeridi ve gangliyonlar', 'Gelişmiş baş gangliyonu ve her segmentte kontrol düğümleri yer alır.'],
        ['Omurgalılar (İnsan dâhil)', 'Borusal (Merkezî + Çevresel) sinir sistemi', 'Sırtta kafatası ve omurgayla korunan gelişmiş beyin ve omurilik bulunur.'],
      ],
    },
    {
      id: 'biyo-t1-k3-b3',
      type: 'text',
      title: '2. İnsan Sinir Sistemi: Merkezî ve Çevresel Organizasyon',
      paragraphs: [
        'İnsan sinir sistemi iki ana bölümden oluşur: Beyin ve omurilikten oluşan Merkezî Sinir Sistemi (MSS) ile bunları vücudun tüm reseptör ve efektörlerine bağlayan Çevresel Sinir Sistemi (ÇSS). Beyin ve omurilik dıştan içe doğru sert zar, örümceksi zar ve ince zar olmak üzere üç katlı meninges zarlarıyla çevrilidir. Örümceksi zar ile ince zar arasında bulunan beyin-omurilik sıvısı (BOS), sinir dokusunu mekanik darbelere karşı korur, madde alışverişine yardımcı olur ve iyon dengesini düzenler.',
        'Çevresel sinir sistemi görevine göre ikiye ayrılır: Somatik sinir sistemi miyelinli nöronlarla istemli çalışan çizgili kasları yönetir. Otonom sinir sistemi ise istemsiz çalışan iç organları, düz kasları, kalp kasını ve salgı bezlerini denetler; sempatik (stres ve acil durumlarda "savaş ya da kaç" tepkisi) ve parasempatik (dinlenme ve sindirim süreçlerinde "dinlen ve sindir" tepkisi) sinirler birbirine zıt çalışarak iç dengeyi korur.',
      ],
    },
    {
      id: 'biyo-t1-k3-b4',
      type: 'table',
      title: 'Merkezî Sinir Sistemi Bölümleri ve Temel Görevleri',
      headers: ['MSS Bölümü', 'Alt Yapı', 'Başlıca Görevleri'],
      rows: [
        ['Ön Beyin', 'Uç Beyin (Beyin Kabuğu)', 'Bilinç, hafıza, öğrenme, konuşma, istemli hareketler ve beş duyunun değerlendirilmesi (frontal, parietal, temporal, oksipital loblar).'],
        ['Ön Beyin (Ara Beyin)', 'Talamus', 'Koku duyusu hariç tüm duyuların toplandığı, sınıflandırıldığı ve uç beyne dağıtıldığı kapı.'],
        ['Ön Beyin (Ara Beyin)', 'Hipotalamus', 'Homeostazi merkezi: vücut ısısı, su dengesi, açlık-tokluk, kan basıncı, uyku-uyanıklık ve hipofiz bezinin kontrolü.'],
        ['Orta Beyin', 'Orta Beyin', 'Görme ve işitme refleksleri (ışıkta göz bebeğinin küçülmesi, seste başın dönmesi) ile kas tonusu ve vücut duruşu.'],
        ['Arka Beyin', 'Beyincik', 'İstemli kas hareketlerinin eş güdümü ve vücut dengesi (göz ve iç kulaktan gelen verileri bütünleştirir).'],
        ['Arka Beyin', 'Pons (Varol Köprüsü)', 'Beyincik yarım küreleri arasında impuls iletimi; omurilik soğanıyla birlikte solunum ritminin düzenlenmesi.'],
        ['Arka Beyin', 'Omurilik Soğanı', 'Hayat düğümü: solunum, dolaşım, yutma, kusma, öksürme, hapşırma refleksleri; motor sinirlerin çapraz yaptığı bölge.'],
        ['Omurilik', 'Omurilik', 'Alışkanlık hareketleri, doğuştan/kazanılmış refleksler ve beyin ile vücut arasında çift yönlü iletim; duyu sinirleri burada çapraz yapar.'],
      ],
    },
    {
      id: 'biyo-t1-k3-b5',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Beyin ve Omurilikte Boz-Ak Madde Dizilimi Terstir!',
      content:
        'Beyin yarım küreleri ve beyincikte nöron gövdelerinden oluşan boz madde dışta (korteks), miyelinli aksonlardan oluşan ak madde ise içtedir. Buna karşılık omurilik ve omurilik soğanında dizilim tam tersidir: dışta ak madde, içte ise kelebek (H) şeklinde boz madde yer alır. Ayrıca elimiz sıcak cisme değdiğinde elimizi çekmemiz için uyarının beyne gitmesine gerek yoktur; refleks omurilikte tamamlanır, acı hissi ise tepkiden hemen sonra beyne giden yan dallar sayesinde fark edilir.',
    },
    {
      id: 'biyo-t1-k3-b6',
      type: 'visual',
      title: 'Omurilik Refleks Yayı ve Sinir Köklerinin İşleyişi',
      description:
        'Sıcak bir cisme dokunulduğunda derideki reseptörlerden çıkan impuls, duyu nöronu ile omuriliğin arka (dorsal) kökünden boz maddeye girer. Burada ara nöron aracılığıyla değerlendirilip ön (ventral) kökten çıkan motor nörona aktarılır ve efektör kas kasılarak el hızla çekilir. İstisnai olarak diz kapağı refleksi ara nöron içermeyen iki nöronlu (duyu -> motor) basit bir refleks yayıdır.',
      svgMarkup: REFLEKS_YAYI_SVG,
      caption: 'Şekil 1.3: Omurilikte üç nöronlu refleks yayının arka kök (duyu) ve ön kök (motor) güzergâhı.',
    },
    {
      id: 'biyo-t1-k3-b7',
      type: 'text',
      title: '3. Doğuştan Gelen ve Kazanılmış Refleksler',
      paragraphs: [
        'Refleksler, belirli bir uyarana karşı istemsiz ve son derece hızlı verilen koruyucu tepkilerdir. Emme refleksi, diz kapağı refleksi, yüksek ışıkta göz bebeğinin küçülmesi (orta beyin) veya sıcak cisimden el çekme (omurilik) doğuştan gelen kalıtsal reflekslerdir.',
        'Bisiklet sürme, yüzme, klavyede bakmadan yazı yazma veya limon görünce ağzın sulanması ise öğrenme sürecinde önce uç beyin (beyin kabuğu) tarafından yönetilen, alışkanlık kazandıktan sonra omuriliğe devredilen kazanılmış reflekslerdir. Bir aksaklık yaşandığında (örneğin bisikletle giderken önümüze bir engel çıktığında) kontrol derhâl yeniden uç beyne geçer.',
      ],
    },
    {
      id: 'biyo-t1-k3-b8',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Beyin Çapraz Kontrolü ve Nörolojik Muayene',
      content:
        'Vücudumuzun sağ tarafından gelen duyu sinyalleri omurilikte çapraz yaparak beynin sol yarım küresine gider; benzer şekilde sol beyin yarım küresinden çıkan motor emirler omurilik soğanında çapraz yaparak sağ taraftaki kasları yönetir. Nöroloji hekimleri refleks çekiciyle diz kapağına vurarak yalnızca kasları değil, duyu ve motor sinirler ile omurilik segmentlerinin sağlamlığını saniyeler içinde test eder.',
    },
    {
      id: 'biyo-t1-k3-b9',
      type: 'note',
      variant: 'tip',
      title: 'Maarif İpucu: Refleks Hasarı Sorularında 3 Nöron Testi',
      content:
        'Refleks yayı hasar sorularında şu kuralı uygulayın: (1) Duyu nöronu hasarlıysa kişi acıyı HİSSETMEZ ve elini ÇEKEMEZ (ama isterse beyin emriyle oynatabilir). (2) Ara nöron hasarlıysa omurilik değerlendirmesi bozulur, acı beyne de ulaşamaz ve refleks oluşmaz. (3) Yalnızca motor nöron hasarlıysa kişi acıyı HİSSEDER (duyu yolu sağlamdır) fakat efektör kasa emir gidemediği için elini ÇEKEMEZ!',
    },
    {
      id: 'biyo-t1-k3-b10',
      type: 'simulation',
      simulationId: 'sim-biyo-refleks-yayi',
      title: 'İnteraktif Beyin Haritası ve Refleks Yayı Animasyonu',
      intro:
        'Sıcak cisim uyarısını başlatarak sinyalin reseptör, arka kök, omurilik boz maddesi, ön kök ve kol kası üzerindeki milisaniyelik yolculuğunu gözlemleyin.',
    },
  ],
  questions: [
    {
      id: 'biyo-t1-k3-q1',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Hayvanlarda Sinir Sistemi',
      difficulty: 'temel',
      question:
        'Hidra ve denizanası gibi sölenterlerde görülen, merkezileşmenin olmadığı ve vücudun herhangi bir noktasına verilen uyarının tüm canlıya yayıldığı sinir sistemi tipi hangisidir?',
      options: [
        'Borusal sinir sistemi',
        'Ağsı (diffüz) sinir sistemi',
        'İp merdiven sinir sistemi',
        'Somatik sinir sistemi',
        'Otonom sinir sistemi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Sölenterlerde sinir hücreleri vücut yüzeyine ağ biçiminde dağılmıştır ve belirgin bir beyin/gangliyon merkezi yoktur.',
        'Bu yapı ağsı (diffüz) sinir sistemi olarak adlandırılır. İp merdiven yassı solucanlarda, borusal sinir sistemi ise omurgalılarda görülür.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k3-q2',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Beyin Bölümleri',
      difficulty: 'temel',
      question:
        'Vücut sıcaklığının sabit tutulması, susama-acıkmayı algılama, uyku-uyanıklık döngüsü ve hipofiz bezinin hormon salgılamasını düzenleme görevlerini üstlenen ara beyin bölümü hangisidir?',
      options: ['Beyincik', 'Pons', 'Hipotalamus', 'Orta beyin', 'Omurilik soğanı'],
      correctIndex: 2,
      solutionSteps: [
        'Ara beyinde bulunan hipotalamus, vücudun temel homeostazi (iç denge) merkezidir.',
        'Isı, su, iştah, kan basıncı ve hipofiz bezi üzerinden endokrin kontrol hipotalamus tarafından yürütülür.',
        'Doğru seçenek C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k3-q3',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Beyin Bölümleri',
      difficulty: 'temel',
      question:
        'Karanlık bir odadan aniden parlak ışığa çıkıldığında göz bebeklerinin küçülmesini ve kasların dinlenme hâlindeki hafif kasılı duruşunu (kas tonusu) kontrol eden merkez aşağıdakilerden hangisidir?',
      options: ['Orta beyin', 'Uç beyin', 'Talamus', 'Omurilik', 'Epitalamus'],
      correctIndex: 0,
      solutionSteps: [
        'Orta beyin, görme (ışıkta göz bebeği refleksi) ve işitme (sesin geldiği yöne başın dönmesi) reflekslerinin merkezidir.',
        'Ayrıca kas tonusu ve vücut duruşunun düzenlenmesinde de doğrudan görev alır. Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k3-q4',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Beyin Bölümleri',
      difficulty: 'orta',
      question:
        'Geçirdiği bir kazada beyincik bölgesi hasar gören bir bireyde aşağıdakilerden hangisinin öncelikle ortaya çıkması beklenir?',
      options: [
        'Solunum ve kalp atışının tamamen durması',
        'Koku duyusunun bütünüyle kaybolması',
        'Yürürken sendeleme, iki elin parmaklarını birbirine değdirmede zorlanma ve denge kaybı',
        'Sıcak cisme dokunulduğunda el çekme refleksinin kaybolması',
        'Vücut ısısının düzenlenememesi',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Beyincik, gözlerden, iç kulaktaki denge reseptörlerinden ve kaslardan gelen bilgileri bütünleştirerek istemli kas hareketlerinin eş güdümünü ve dengeyi sağlar.',
        'Solunum-dolaşım omurilik soğanının, vücut ısısı hipotalamusun, el çekme refleksi ise omuriliğin kontrolündedir.',
        'Bu nedenle beyincik hasarında denge ve koordinasyon kaybı görülür. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k3-q5',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Refleks Yayı',
      difficulty: 'orta',
      svgVisual: REFLEKS_SORU_SVG,
      question:
        'Şekildeki omurilik refleks yayında 1, 2 ve 3 ile numaralandırılmış nöronlarla ilgili olarak; yalnızca 3 numaralı nöronu lokal anesteziyle geçici olarak bloke edilen bir bireyin eline iğne batırıldığında gözlenecek durum hangisidir?',
      options: [
        'Acıyı hissetmez ve elini çekemez.',
        'Acıyı hisseder fakat elini refleks olarak çekemez.',
        'Acıyı hissetmez ama elini hızla çeker.',
        'Acıyı hisseder ve elini normalden daha hızlı çeker.',
        'İmpuls ön kökten girip arka kökten çıkarak ters yönde tepki verir.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Şemada 1 numaralı nöron arka kökten giren duyu nöronu, 2 numaralı nöron ara nöron, 3 numaralı nöron ise ön kökten çıkıp kasa giden motor nörondur.',
        '3 numaralı motor nöron bloke edildiğinde duyu nöronu ve beyne çıkan yollar sağlam olduğundan kişi iğne batmasının acısını hisseder.',
        'Ancak efektör kasa motor emir iletilemediği için elini çekemez. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k3-q6',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Refleks Yayı',
      difficulty: 'orta',
      question:
        'Sağ eline aniden iğne batan bir bireyin yalnızca sağ elini hızla çekmesi sırasında gerçekleşen basit refleks yayında impulsun izlediği doğru yol aşağıdakilerden hangisidir?',
      options: [
        'Reseptör -> Ön kök (duyu) -> Ara nöron -> Arka kök (motor) -> Efektör',
        'Reseptör -> Arka kök (duyu) -> Ara nöron -> Ön kök (motor) -> Efektör',
        'Reseptör -> Uç beyin -> Talamus -> Beyincik -> Efektör',
        'Efektör -> Arka kök (motor) -> Ara nöron -> Ön kök (duyu) -> Reseptör',
        'Reseptör -> Omurilik soğanı -> Pons -> Hipotalamus -> Efektör',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Omurilik refleks yayında duyu nöronları her zaman arka (dorsal) kökten boz maddeye girer.',
        'Ara nöron değerlendirmeyi yaptıktan sonra motor nöron ön (ventral) kökten çıkarak efektör kası uyarır.',
        'Doğru yol Reseptör -> Arka kök (duyu) -> Ara nöron -> Ön kök (motor) -> Efektör şeklindedir (B şıkkı).',
      ],
    },
    {
      id: 'biyo-t1-k3-q7',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Refleks Çeşitleri',
      difficulty: 'orta',
      question:
        'Aşağıdaki olaylardan hangisi, öğrenme sürecinde beyin kabuğu tarafından yönetilip ustalaşıldıktan sonra omuriliğe devredilen "kazanılmış refleks" örneğidir?',
      options: [
        'Yeni doğan bebeğin emme hareketi yapması',
        'Diz kapağına vurulduğunda bacağın öne fırlaması',
        'Yüzmeyi öğrenen bir sporcunun kulaçları düşünmeden ritmik biçimde atması',
        'Yüksek ışıkta göz bebeklerinin küçülmesi',
        'Soluk borusuna toz kaçtığında öksürme tepkisi verilmesi',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Emme, diz kapağı, göz bebeği refleksi ve öksürme doğuştan gelen kalıtsal reflekslerdir.',
        'Yüzme, bisiklet sürme, dans etme ve örgü örme gibi beceriler ise öğrenilerek edinilen ve alışkanlığa dönüşünce omurilik tarafından yürütülen kazanılmış reflekslerdir.',
        'Doğru seçenek C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k3-q8',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Çevresel Sinir Sistemi',
      difficulty: 'temel',
      question:
        'Karşısına aniden vahşi bir köpek çıkan bir kişinin kalp atışının hızlanması, göz bebeklerinin büyümesi, bronşlarının genişlemesi ve sindirim faaliyetinin yavaşlaması sinir sisteminin hangi bölümü tarafından tetiklenir?',
      options: [
        'Somatik sinir sistemi',
        'Otonom sinir sistemi – Sempatik bölüm',
        'Otonom sinir sistemi – Parasempatik bölüm',
        'Beyincik korteksi',
        'Talamus çekirdekleri',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Stres, korku veya tehlike anlarında vücudu "savaş ya da kaç" tepkisine hazırlayan bölüm otonom sinir sisteminin sempatik dalıdır.',
        'Sempatik aktivasyon kalp atışını, solunumu ve kan glikozunu artırırken sindirim sistemi aktivitesini geçici olarak yavaşlatır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k3-q9',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Beyin ve Omurilik Yapısı',
      difficulty: 'ileri',
      question:
        'Omurilik soğanı "hayat düğümü" olarak adlandırılır ve ağır hasarı ani ölüme yol açabilir. Aşağıdakilerden hangisi omurilik soğanına ait özelliklerden biri DEĞİLDİR?',
      options: [
        'Solunum, dolaşım ve boşaltım gibi hayati sistemlerin çalışmasını denetler.',
        'Yutma, çiğneme, kusma, öksürme ve hapşırma gibi iç refleksleri yönetir.',
        'Beyin yarım kürelerinden gelen motor sinirlerin vücuda inerken çapraz yaptığı bölgedir.',
        'Dışta boz madde, içte ak madde bulundurması yönüyle uç beyne benzer.',
        'Arka beyin yapıları içerisinde yer alır.',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Omurilik soğanı arka beyinde yer alır; hayati sistemleri, iç refleksleri yönetir ve motor sinirlerin çapraz yaptığı bölgedir (A, B, C, E doğru).',
        'Ancak doku dizilimi uç beyin gibi değil omurilik gibidir: dışta ak madde, içte boz madde bulunur.',
        'Bu nedenle D şıkkı yanlıştır.',
      ],
    },
    {
      id: 'biyo-t1-k3-q10',
      topicId: 'biyo-t1-k3',
      subtopicTag: 'Refleks Yayı',
      difficulty: 'ileri',
      question:
        'Doktorun refleks çekiciyle diz kapağının hemen altındaki tendona vurmasıyla oluşan diz kapağı refleksinin, sıcak bir tencereden el çekme refleksinden temel yapısal farkı aşağıdakilerden hangisidir?',
      options: [
        'Diz kapağı refleksinde reseptör görev almaz.',
        'Diz kapağı refleksi ara nöron içermeden yalnızca duyu ve motor nöron arasında tek sinapsla gerçekleşir.',
        'Diz kapağı refleksinin merkezi beyin kabuğudur.',
        'Diz kapağı refleksinde motor nöron omuriliğin arka kökünden çıkar.',
        'Sıcak cisimden el çekme refleksinde ATP harcanmazken diz kapağı refleksinde harcanır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Sıcak cisimden el çekme refleksi duyu -> ara -> motor nöron şeklinde 3 nöronlu (iki sinapslı) bir refleks yayıdır.',
        'Diz kapağı refleksi ise istisnai olarak ara nöron bulundurmaz; duyu nöronu omurilikte doğrudan motor nöronla sinaps yaparak bacak kasını uyarır.',
        'Bu nedenle doğru seçenek B şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t1-k3-m1',
      concept: 'Hipotalamus',
      definition: 'Vücut ısısı, su dengesi, açlık-susuzluk ve hipofiz salgısını yöneten homeostazi merkezi.',
    },
    {
      id: 'biyo-t1-k3-m2',
      concept: 'Beyincik',
      definition: 'İstemli kas hareketlerinin koordinasyonunu ve vücut dengesini sağlayan arka beyin yapısı.',
    },
    {
      id: 'biyo-t1-k3-m3',
      concept: 'Omurilik Soğanı',
      definition: 'Solunum, dolaşım, yutma ve öksürme gibi hayati refleksleri yöneten "hayat düğümü".',
    },
    {
      id: 'biyo-t1-k3-m4',
      concept: 'Talamus',
      definition: 'Koku hariç tüm duyu impulslarını sınıflandırıp uç beyne aktaran ara beyin merkezi.',
    },
    {
      id: 'biyo-t1-k3-m5',
      concept: 'Ağsı Sinir Sistemi',
      definition: 'Hidra gibi sölenterlerde görülen, merkezileşmenin olmadığı yaygın sinir ağı.',
    },
    {
      id: 'biyo-t1-k3-m6',
      concept: 'Arka (Dorsal) Kök',
      definition: 'Duyu nöronlarının reseptörlerden getirdiği impulsları omuriliğe ilettiği giriş kapısı.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t1-k3-tf1',
      statement: 'Omurilikte dışta ak madde, içte ise kelebek şeklinde boz madde bulunur.',
      isTrue: true,
      correction: 'Doğrudur; beyin yarım kürelerinin tersine omurilik ve omurilik soğanında dışta ak, içte boz madde yer alır.',
      subtopicTag: 'Omurilik Yapısı',
    },
    {
      id: 'biyo-t1-k3-tf2',
      statement: 'Sıcak bir sobaya dokunulduğunda önce acı beyinde hissedilir, ardından el çekme refleksi başlar.',
      isTrue: false,
      correction: 'Yanlıştır; el çekme refleksi omurilikte çok hızlı tamamlanır, acı hissi ise tepkiden hemen sonra beyin kabuğuna ulaşan sinyalle algılanır.',
      subtopicTag: 'Refleks Yayı',
    },
    {
      id: 'biyo-t1-k3-tf3',
      statement: 'Diz kapağı refleksi ara nöron içermeyen iki nöronlu basit bir refleks yayıdır.',
      isTrue: true,
      correction: 'Doğrudur; diz kapağı refleksinde duyu nöronu omurilikte doğrudan motor nöronla sinaps yapar.',
      subtopicTag: 'Refleks Yayı',
    },
    {
      id: 'biyo-t1-k3-tf4',
      statement: 'Sempatik sinirler dinlenme hâlinde sindirimi hızlandırıp kalp atışını yavaşlatır.',
      isTrue: false,
      correction: 'Yanlıştır; bu görev parasempatik sinirlere aittir. Sempatik sinirler kalp atışını hızlandırır ve sindirimi yavaşlatır.',
      subtopicTag: 'Çevresel Sinir Sistemi',
    },
    {
      id: 'biyo-t1-k3-tf5',
      statement: 'Işık şiddetine göre göz bebeğinin büyüyüp küçülmesi orta beyin tarafından denetlenir.',
      isTrue: true,
      correction: 'Doğrudur; görme ve işitme refleksleri ile kas tonusu orta beyin kontrolündedir.',
      subtopicTag: 'Beyin Bölümleri',
    },
    {
      id: 'biyo-t1-k3-tf6',
      statement: 'Beyin-omurilik sıvısı (BOS), sert zar ile örümceksi zar arasında yer alır.',
      isTrue: false,
      correction: 'Yanlıştır; BOS, örümceksi zar ile ince zar arasındaki boşlukta bulunur.',
      subtopicTag: 'MSS Zarları',
    },
  ],
};
