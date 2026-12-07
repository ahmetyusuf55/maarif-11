import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../../core/models/curriculum.models';

const SINAV_KOLEOPTIL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 205" width="100%" role="img" aria-label="Karanlık ortamda sağ ve sol yarısına oksin emdirilmiş agar blok ve mika uygulanan koleoptiller">
  <rect x="0" y="0" width="580" height="205" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Tamamen Karanlık Ortamda Hazırlanan Koleoptil Düzenekleri</text>

  <!-- I -->
  <rect x="28" y="42" width="156" height="146" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="106" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">I. Düzenek</text>
  <rect x="86" y="74" width="22" height="16" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/>
  <text x="97" y="85" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">Oksin</text>
  <rect x="90" y="90" width="32" height="72" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
  <text x="106" y="178" text-anchor="middle" font-size="10" fill="#334155">Sol yarıda oksinli agar</text>

  <!-- II -->
  <rect x="212" y="42" width="156" height="146" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="290" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">II. Düzenek</text>
  <rect x="274" y="74" width="32" height="16" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/>
  <text x="290" y="85" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">Oksin</text>
  <rect x="274" y="90" width="32" height="72" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
  <rect x="290" y="114" width="22" height="5" fill="#ef4444"/>
  <text x="290" y="178" text-anchor="middle" font-size="10" fill="#334155">Tam agar + sağda mika</text>

  <!-- III -->
  <rect x="396" y="42" width="156" height="146" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="474" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">III. Düzenek</text>
  <rect x="458" y="74" width="32" height="16" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>
  <text x="474" y="85" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">Boş</text>
  <rect x="458" y="90" width="32" height="72" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
  <text x="474" y="178" text-anchor="middle" font-size="10" fill="#334155">Oksinsiz boş agar blok</text>
</svg>`;

const SINAV_IMPULS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 200" width="100%" role="img" aria-label="K, L ve M sinir tellerinin uyaran şiddetine göre aksiyon potansiyeli tepki grafiği">
  <rect x="0" y="0" width="580" height="200" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Tek Bir Sinir Telinde Artan Uyaran Şiddetine Karşı İmpuls Tepkisi</text>

  <line x1="66" y1="38" x2="66" y2="162" stroke="#334155" stroke-width="2"/>
  <line x1="66" y1="162" x2="545" y2="162" stroke="#334155" stroke-width="2"/>
  <text x="24" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" transform="rotate(-90 24 100)">Aksiyon Potansiyeli</text>
  <text x="305" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Artan Uyaran Şiddeti (U1 &lt; U2 &lt; U3 &lt; U4)</text>

  <!-- U1: tepki yok -->
  <line x1="70" y1="158" x2="155" y2="158" stroke="#64748b" stroke-width="2.5"/>
  <text x="115" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">U1</text>

  <!-- U2: 1 tepe -->
  <path d="M 155 158 L 200 158 L 208 66 L 216 158 L 265 158" fill="none" stroke="#059669" stroke-width="2.6"/>
  <text x="210" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">U2 (Eşik)</text>

  <!-- U3: 2 aynı yükseklikte tepe -->
  <path d="M 265 158 L 305 158 L 313 66 L 321 158 L 340 158 L 348 66 L 356 158 L 390 158" fill="none" stroke="#059669" stroke-width="2.6"/>
  <text x="330" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">U3</text>

  <!-- U4: 4 aynı yükseklikte tepe -->
  <path d="M 390 158 L 415 158 L 423 66 L 431 158 L 444 158 L 452 66 L 460 158 L 473 158 L 481 66 L 489 158 L 502 158 L 510 66 L 518 158 L 538 158" fill="none" stroke="#059669" stroke-width="2.6"/>
  <text x="466" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">U4</text>

  <line x1="66" y1="66" x2="540" y2="66" stroke="#f59e0b" stroke-dasharray="4 4"/>
  <text x="536" y="59" text-anchor="end" font-size="9.5" font-weight="700" fill="#b45309">Sabit Genlik (+40 mV)</text>
</svg>`;

const SINAV_ASI_SERUM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 205" width="100%" role="img" aria-label="X ve Y uygulamalarından sonra kandaki antikor düzeyinin zamana bağlı değişimi">
  <rect x="0" y="0" width="580" height="205" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">X ve Y Uygulamaları Sonrası Kandaki Antikor Derişimi</text>

  <line x1="68" y1="38" x2="68" y2="168" stroke="#334155" stroke-width="2"/>
  <line x1="68" y1="168" x2="546" y2="168" stroke="#334155" stroke-width="2"/>
  <text x="24" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" transform="rotate(-90 24 102)">Antikor Derişimi</text>
  <text x="308" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Zaman (Hafta)</text>

  <!-- X eğrisi: 0. günde anında yüksek, hızla sıfıra düşer (Serum) -->
  <path d="M 72 52 Q 115 74 175 128 Q 225 162 285 166" fill="none" stroke="#dc2626" stroke-width="3"/>
  <text x="132" y="64" font-size="11" font-weight="700" fill="#b91c1c">X Uygulaması</text>

  <!-- Y eğrisi: gecikmeli başlar, yükselir ve uzun süre yüksek kalır (Aşı) -->
  <path d="M 72 166 L 125 166 Q 165 162 215 92 Q 252 62 308 78 Q 410 92 536 96" fill="none" stroke="#059669" stroke-width="3"/>
  <text x="415" y="78" font-size="11" font-weight="700" fill="#047857">Y Uygulaması</text>
</svg>`;

export const BIYO_T1_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t1-exam-q1',
    topicId: 'biyo-t1-k1',
    subtopicTag: 'Bitkisel Hormonlar ve Koleoptil',
    difficulty: 'orta',
    svgVisual: SINAV_KOLEOPTIL_SVG,
    question:
      'Uçları kesilmiş üç özdeş yulaf koleoptili ile tamamen KARANLIK ortamda şekildeki düzenekler kurulmuştur. Bir süre sonra I, II ve III numaralı düzeneklerde gözlenecek büyüme durumları hangisinde doğru verilmiştir?',
    options: [
      'I: Sağa yönelir | II: Sağa yönelir | III: Büyüme olmaz',
      'I: Sola yönelir | II: Sola yönelir | III: Dik uzar',
      'I: Sağa yönelir | II: Sola yönelir | III: Büyüme olmaz',
      'I: Dik uzar | II: Sağa yönelir | III: Sola yönelir',
      'I: Büyüme olmaz | II: Dik uzar | III: Büyüme olmaz',
    ],
    correctIndex: 0,
    solutionSteps: [
      'I. düzenekte oksin emdirilmiş agar blok sol yarıda olduğu için sol taraf daha hızlı uzar ve gövde SAĞA doğru bükülür.',
      'II. düzenekte sağ yarıya mika yerleştirildiği için oksin yalnızca sol yarıdan aşağı geçebilir; yine sol taraf uzar ve gövde SAĞA doğru bükülür.',
      'III. düzenekte hem uç kesilmiş hem de agar blok oksin içermediği için uzama/yönelme gerçekleşmez. Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q2',
    topicId: 'biyo-t1-k1',
    subtopicTag: 'Bitkilerde Hareket ve Hormonlar',
    difficulty: 'orta',
    question:
      'Bir tarım mühendisi, uzun mesafeye ihraç edilecek domateslerin nakliye sırasında aşırı yumuşayıp bozulmasını geciktirmek için soğuk hava depolarında hangi bitkisel hormonun ortamdan sürekli uzaklaştırılmasını (emilmesini) sağlamalıdır?',
    options: ['Sitokinin', 'Giberellin', 'Etilen', 'Oksin', 'Absisik asit'],
    correctIndex: 2,
    solutionSteps: [
      'Etilen, gaz hâlinde salgılanan ve meyve olgunlaşmasını, yumuşamasını ve bozulmasını hızlandıran bitkisel hormondur.',
      'Kapalı depolarda biriken etilen gazı filtrelerle uzaklaştırıldığında meyvelerin raf ömrü belirgin biçimde uzar. Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q3',
    topicId: 'biyo-t1-k1',
    subtopicTag: 'Tropizma ve Nasti',
    difficulty: 'temel',
    question:
      'Aşağıdaki tabloda bitkilerde görülen iki hareket tipi kıyaslanmaktadır:\n• K hareketi: Uyaranın yönüne bağlıdır, oksin dağılımı etkilidir, kalıcıdır.\n• L hareketi: Uyaranın yönünden bağımsızdır, turgor değişimi etkilidir, geri dönüşlüdür.\nBuna göre K ve L hareketlerine verilebilecek doğru örnek çifti hangisidir?',
    options: [
      'K: Küstüm otunun kapanması | L: Kökün suya yönelmesi',
      'K: Gövdenin ışığa yönelmesi | L: Lale çiçeğinin sıcak ortamda açılması',
      'K: Akşamsefasının karanlıkta açılması | L: Sarmaşığın desteğe sarılması',
      'K: Lale çiçeğinin soğukta kapanması | L: Kökün yer çekimine yönelmesi',
      'K: Öglena’nın ışığa yüzmesi | L: Paramesyum’un tuzdan kaçması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'K hareketi tropizma (yönelme), L hareketi ise nasti (irkilme) özelliklerini tanımlamaktadır.',
      'Gövdenin ışığa yönelmesi pozitif fototropizma (K), lale çiçeğinin sıcaklıkta açılması ise termonastidir (L).',
      'Doğru seçenek B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q4',
    topicId: 'biyo-t1-k2',
    subtopicTag: 'Aksiyon Potansiyeli ve Eşik Değer',
    difficulty: 'orta',
    svgVisual: SINAV_IMPULS_SVG,
    question:
      'Tek bir sinir teline giderek artan $U_1, U_2, U_3$ ve $U_4$ şiddetlerinde uyaranlar uygulandığında kaydedilen aksiyon potansiyeli grafiği verilmiştir. Yalnızca bu grafiğe dayanarak aşağıdaki çıkarımlardan hangisi YAPILAMAZ?',
    options: [
      '$U_1$ uyaranı nöronun eşik değerinin altında kaldığı için aksiyon potansiyeli oluşmamıştır.',
      'Eşik değer aşıldıktan sonra uyaran şiddeti artsa da tek bir impulsun genliği değişmemektedir.',
      'Uyaran şiddeti $U_2$’den $U_4$’e çıktıkça birim zamanda oluşan impuls frekansı artmaktadır.',
      'Uyaran şiddetinin artması impulsun akson boyunca ilerleme hızını doğrusal olarak artırmıştır.',
      'Tek bir sinir teli "ya hep ya hiç" yasasına uygun tepki vermektedir.',
    ],
    correctIndex: 3,
    solutionSteps: [
      'Grafikte U1’de yanıt oluşmaması eşik altı olduğunu, U2-U4 aralığında tepelerin aynı yükseklikte (+40 mV) kalması genliğin sabit olduğunu ve tepe sayısının artması impuls frekansının yükseldiğini gösterir.',
      'Ancak uyaran şiddetinin artması impulsun iletim hızını kesinlikle artırmaz; üstelik grafikte hız ölçümü değil frekans artışı görülmektedir.',
      'Bu nedenle D seçeneği yapılamayacak yanlış çıkarımdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q5',
    topicId: 'biyo-t1-k2',
    subtopicTag: 'Sinaptik İletim',
    difficulty: 'ileri',
    question:
      'İki farklı refleks yolundan X yolu 1 sinaps, Y yolu ise 4 sinaps içermektedir. Her iki yoldaki nöronların toplam akson uzunluğu, akson çapı ve miyelin yapısı tamamen özdeş olduğuna göre, uyaranın efektöre ulaşma süresiyle ilgili doğru yargı hangisidir?',
    options: [
      'Y yolunda sinaps sayısı fazla olduğu için toplam iletim süresi X yolundan daha uzundur.',
      'Sinapslardaki kimyasal iletim elektriksel iletimden hızlı olduğu için Y yolu daha kısa sürede tamamlanır.',
      'Toplam akson uzunluğu eşit olduğundan X ve Y yolları tamamen aynı sürede tamamlanır.',
      'X yolunda nörotransmitter salgılanmadığı için ATP harcanmaz.',
      'Y yolunda aksiyon potansiyeli dendritten aksona doğru ters yönde ilerler.',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Sinapslarda iletim kimyasal (Ca2+ girişi -> ekzositoz -> difüzyon -> reseptör bağlanması) olduğu için akson içi elektriksel iletimden daha yavaştır.',
      'Akson özellikleri eşitken sinaps sayısı arttıkça sinaptik gecikme de artacağından Y yolunda tepki süresi X yolundan daha uzun olur.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q6',
    topicId: 'biyo-t1-k2',
    subtopicTag: 'Duyu Organları',
    difficulty: 'orta',
    question:
      'Bir dağcı hızla yüksek bir zirveye çıkarken kulaklarında dolgunluk ve geçici işitme azalması hisseder; yutkunduğunda ise "tık" sesiyle rahatlar. Bu rahatlamanın nedeni aşağıdakilerden hangisidir?',
    options: [
      'İç kulaktaki yarım daire kanallarının sıvısının dışarı boşalması',
      'Orta kulağı yutağa bağlayan Östaki borusunun açılarak kulak zarının iki yanındaki hava basıncını eşitlemesi',
      'Korti organındaki mekanoreseptörlerin kemoreseptöre dönüşmesi',
      'Çekiç ve örs kemiklerinin yer değiştirerek oval pencereyi kapatması',
      'Kulak kepçesinin ses dalgalarını soğurmayı durdurması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Rakım arttıkça dış atmosfer basıncı düşer; orta kulakta kalan yüksek basınç kulak zarını dışa doğru gerer.',
      'Yutkunma veya esneme sırasında Östaki borusu açılarak orta kulak ile yutak (dış ortam) basıncını dengeler.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q7',
    topicId: 'biyo-t1-k2',
    subtopicTag: 'Göz ve Görme',
    difficulty: 'orta',
    question:
      'Karanlık bir odada göz bebeklerinin genişleyip parlak güneşe çıkıldığında aniden küçülmesi sırasında gerçekleşen olaylarla ilgili;\nI. Göz bebeğinin çapını damar tabakaya ait iris düz kasları ayarlar.\nII. Bu refleks orta beyin tarafından denetlenir.\nIII. Göze giren ışık miktarı düzenlenerek retinanın aşırı ışıktan korunması sağlanır.\nyargılarından hangileri doğrudur?',
    options: ['Yalnız I', 'I ve II', 'I ve III', 'II ve III', 'I, II ve III'],
    correctIndex: 4,
    solutionSteps: [
      'İris, gözün damar tabakasında yer alır ve dairesel/ışınsal düz kaslarıyla göz bebeği çapını ayarlar (I doğru).',
      'Işıkta göz bebeğinin küçülmesi bir görme refleksidir ve merkezi orta beyindir (II doğru).',
      'Bu mekanizma retinadaki fotoreseptörlere optimum miktarda ışık düşmesini sağlar (III doğru). Doğru cevap E şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q8',
    topicId: 'biyo-t1-k3',
    subtopicTag: 'Beyin Bölümleri ve Bütünleştirme',
    difficulty: 'orta',
    question:
      'Bir basketbolcunun serbest atış kullanırken topun ağırlığını hissetmesi, çembere mesafeyi hesaplaması, vücut dengesini koruması ve kaslarını eş güdümlü çalıştırması sırasında aşağıdaki MSS yapılarından hangisinin görevi YANLIŞ eşleştirilmiştir?',
    options: [
      'Uç beyin: Atış kararını verme, mesafe algısı ve istemli kol hareketini başlatma',
      'Beyincik: Kol, bacak ve gövde kaslarının eş güdümü ile vücut dengesini sağlama',
      'Talamus: Göz ve deriden gelen duyu verilerini sınıflandırıp uç beyne iletme',
      'Omurilik soğanı: Atış anında kalp atışı ve solunum ritminin temel kontrolünü sürdürme',
      'Hipotalamus: Yalnızca diz kapağı refleksini doğrudan yönetme',
    ],
    correctIndex: 4,
    solutionSteps: [
      'Uç beyin bilinçli karar ve istemli hareketi, beyincik denge ve koordinasyonu, talamus duyu sınıflandırmasını, omurilik soğanı ise temel solunum-dolaşım kontrolünü yürütür.',
      'Hipotalamus homeostazi (ısı, su, hormon, iştah) merkezidir; diz kapağı refleksini yöneten merkez ise omuriliktir.',
      'Dolayısıyla yanlış eşleştirme E şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q9',
    topicId: 'biyo-t1-k3',
    subtopicTag: 'Refleks Yayı Analizi',
    difficulty: 'ileri',
    question:
      'Bir deneyde beyni etkisizleştirilmiş (omuriliği sağlam) bir kurbağanın sol arka ayağı asit çözeltisine batırıldığında kurbağanın ayağını hızla çektiği; ancak asidin derişimi çok artırıldığında sağ arka ayağını da çekerek tepki verdiği gözlenmiştir. Bu gözlem omurilikle ilgili hangi sonucu destekler?',
    options: [
      'Refleks tepkileri mutlaka uç beyin bilinciyle başlar.',
      'Omurilik, beyinden bağımsız olarak refleks merkezidir ve güçlü uyarılarda ara nöronlarla karşı tarafa çapraz bağlantı kurabilir.',
      'Omurilikte motor nöronlar yalnızca arka kökten çıkar.',
      'Kurbağalarda sinir sistemi hidradaki gibi merkezsiz ağsı yapıdadır.',
      'Asit uyarısı doğrudan kemik dokuyu eriterek kasları pasif olarak kısaltmıştır.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Beyin devre dışı bırakıldığı hâlde ayağın çekilmesi, reflekslerin doğrudan omurilik tarafından yönetildiğini kanıtlar.',
      'Uyaran şiddeti çok arttığında diğer ayağın da tepki vermesi, omurilik boz maddesindeki ara nöronların sinyali karşı taraftaki motor nöronlara da iletebildiğini gösterir.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q10',
    topicId: 'biyo-t1-k3',
    subtopicTag: 'Hayvanlarda Sinir Sistemi',
    difficulty: 'temel',
    question:
      'Sünger -> Hidra -> Planarya -> İnsan sıralaması dikkate alındığında, hayvanlar âleminde sinir sisteminin yapısal karmaşıklığıyla ilgili hangi eğilim gözlenir?',
    options: [
      'Ağsı yapıdan baş bölgesinde merkezileşmeye (sefalizasyon) ve sırtta korunan borusal merkezi sinir sistemine doğru özelleşme',
      'Merkezi sinir sisteminden giderek dağınık ve refleksiz yapıya doğru sadeleşme',
      'Sırtta bulunan sinir şeridinin yalnızca süngerlerde görülmesi',
      'İp merdiven sinir sisteminin yalnızca omurgalılara özgü olması',
      'Tüm omurgasızlarda miyelinli beyin kabuğu bulunması',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Süngerlerde sinir sistemi yoktur; Hidra’da merkezsiz ağsı sinir ağı, Planarya’da başta gangliyonlaşan ip merdiven sinir sistemi, insanda (omurgalı) ise sırtta gelişmiş beyin ve omurilikten oluşan borusal MSS bulunur.',
      'Bu sıralama baş bölgesinde merkezileşme ve yüksek özelleşme eğilimini gösterir. Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q11',
    topicId: 'biyo-t1-k4',
    subtopicTag: 'Sarkomer ve Kayan İplikler',
    difficulty: 'orta',
    question:
      'Gevşemiş durumdaki bir çizgili kas sarkomerinin toplam uzunluğu $2{,}8\\text{ }\\mu\\text{m}$, A bandının uzunluğu $1{,}6\\text{ }\\mu\\text{m}$ ve H bandının uzunluğu $0{,}6\\text{ }\\mu\\text{m}$ olarak ölçülmüştür. Bu sarkomer kasılarak toplam uzunluğu $2{,}2\\text{ }\\mu\\text{m}$ değerine indiğinde A bandı ve H bandının yeni uzunlukları aşağıdakilerden hangisi olur?',
    options: [
      'A bandı: $1{,}0\\text{ }\\mu\\text{m}$ | H bandı: $0{,}6\\text{ }\\mu\\text{m}$',
      'A bandı: $1{,}6\\text{ }\\mu\\text{m}$ | H bandı: $0{,}0\\text{ }\\mu\\text{m}$ (kaybolur)',
      'A bandı: $1{,}3\\text{ }\\mu\\text{m}$ | H bandı: $0{,}3\\text{ }\\mu\\text{m}$',
      'A bandı: $2{,}2\\text{ }\\mu\\text{m}$ | H bandı: $0{,}0\\text{ }\\mu\\text{m}$',
      'A bandı: $1{,}6\\text{ }\\mu\\text{m}$ | H bandı: $1{,}2\\text{ }\\mu\\text{m}$',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Kasılma sırasında sarkomer boyu $2{,}8 - 2{,}2 = 0{,}6\\text{ }\\mu\\text{m}$ kısalmıştır.',
      'Huxley kayan iplikler modeline göre A bandı miyozin boyuna eşit olduğundan kesinlikle değişmez ve $1{,}6\\text{ }\\mu\\text{m}$ olarak kalır.',
      'İki yandan içeri kayan aktin iplikçikleri toplamda $0{,}6\\text{ }\\mu\\text{m}$ yaklaştığından H bandı da $0{,}6 - 0{,}6 = 0{,}0\\text{ }\\mu\\text{m}$ değerine iner (kapanır). Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q12',
    topicId: 'biyo-t1-k4',
    subtopicTag: 'Kas Metabolizması ve Enerji',
    difficulty: 'orta',
    question:
      'Kısa mesafe sprint (100 metre) koşan bir sporcunun bacak kaslarında kasılma için gerekli ATP’nin ilk saniyelerde çok hızlı biçimde yeniden üretilmesini sağlayan yüksek enerjili yedek fosfat bileşiği hangisidir?',
    options: ['Kreatin fosfat', 'Üre', 'Laktik asit', 'Kollajen', 'Histamin'],
    correctIndex: 0,
    solutionSteps: [
      'Kas hücrelerindeki hazır ATP yalnızca 1–2 saniyelik kasılma için yeterlidir.',
      'Hemen ardından sitoplazmadaki kreatin fosfat, fosfat grubunu ADP’ye aktararak (Kreatin fosfat + ADP -> Kreatin + ATP) saniyeler içinde hızlı ATP yenilenmesini sağlar.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q13',
    topicId: 'biyo-t1-k4',
    subtopicTag: 'Kemik, Kıkırdak ve Eklem',
    difficulty: 'temel',
    question:
      'İnsan iskeletindeki yapılar ve görevleriyle ilgili aşağıdaki ifadelerden hangisi YANLIŞTIR?',
    options: [
      'Kırmızı kemik iliği tüm kemik çeşitlerindeki süngerimsi kemik dokuda kan hücresi üretir.',
      'Oynar eklemlerdeki sinoviyal sıvı, eklem yüzeyleri arasındaki sürtünmeyi ve aşınmayı azaltır.',
      'Omurlar arasında yer alan fibröz kıkırdak diskler darbe emici ve yarı oynar eklem işlevi görür.',
      'Kemik dokunun ara maddesi (osein) yalnızca inorganik kalsiyum tuzlarından oluşur, organik madde içermez.',
      'Yaş ilerledikçe kemiklerdeki inorganik madde oranı arttığından kemiklerin kırılganlığı artar.',
    ],
    correctIndex: 3,
    solutionSteps: [
      'Kemik ara maddesi olan osein hem organik (kollajen lifler — esneklik) hem de inorganik (Ca ve P tuzları — sertlik) bileşenlerden oluşur.',
      'Yalnızca inorganik maddeden oluşsaydı kemikler cam gibi kolayca kırılırdı. Bu nedenle D şıkkı yanlıştır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q14',
    topicId: 'biyo-t1-k5',
    subtopicTag: 'Aşı ve Serum Karşılaştırması',
    difficulty: 'orta',
    svgVisual: SINAV_ASI_SERUM_SVG,
    question:
      'Aynı hastalığa karşı farklı iki bireye uygulanan X ve Y tıbbi müdahalelerinden sonra kanda ölçülen antikor derişimlerinin zamana bağlı değişimi grafikte verilmiştir. Buna göre X ve Y uygulamaları için aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'X uygulaması aşıdır ve bireyde uzun süreli hafıza hücresi oluşturmuştur.',
      'X uygulaması serumdur (yapay pasif bağışıklık); Y uygulaması ise aşıdır (yapay aktif bağışıklık).',
      'Y uygulaması hasta bireye acil tedavi amacıyla hazır antikor verilmesidir.',
      'X uygulamasının koruyucu etkisi Y uygulamasından daha uzun yıllar devam eder.',
      'Her iki uygulamada da bireyin B lenfositleri sıfırıncı günde doğrudan antikor üretmiştir.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'X eğrisinde antikor düzeyi sıfırıncı anda hemen tepe değerdedir ve haftalar içinde sıfıra inmektedir; bu profil dışarıdan hazır antikor verilen SERUM (yapay pasif bağışıklık) profilidir.',
      'Y eğrisinde ise antikor üretimi gecikmeli başlamış, bireyin kendi B lenfositlerince yükseltilmiş ve uzun süre kalıcı olmuştur; bu profil AŞI (yapay aktif bağışıklık) profilidir.',
      'Doğru seçenek B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q15',
    topicId: 'biyo-t1-k5',
    subtopicTag: 'Bağışıklık Sistemi ve Alerji',
    difficulty: 'ileri',
    question:
      'Bağışıklık sisteminin işleyişiyle ilgili aşağıdaki durumlardan hangisi savunmanın 3. hattı (kazanılmış/özgül bağışıklık) kapsamında DEĞİLDİR?',
    options: [
      'Plazma hücrelerinin belirli bir virüs antijenine özgü antikor salgılaması',
      'Sitotoksik T lenfositlerinin doku nakliyle gelen yabancı hücreleri doğrudan yok etmesi',
      'Hafıza B hücrelerinin aynı patojenle ikinci karşılaşmada hızlı ikincil yanıt başlatması',
      'Doğal katil (NK) hücrelerinin ve makrofajların patojen türü ayırt etmeden hızlı fagositoz ve yıkım yapması',
      'Kızamık aşısı sonrası bireyde kızamık virüsüne özgü bellek hücrelerinin oluşması',
    ],
    correctIndex: 3,
    solutionSteps: [
      'A, B, C ve E seçenekleri B ve T lenfositlerince yürütülen antijene özgü kazanılmış bağışıklık (3. savunma hattı) örnekleridir.',
      'D seçeneğindeki doğal katil (NK) hücreleri ve makrofajlar patojen ayrımı yapmadan çalışan 2. savunma hattına (doğal / özgül olmayan bağışıklık) aittir.',
      'Doğru cevap D şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t1-exam-q16',
    topicId: 'biyo-t1-k5',
    subtopicTag: 'Sistemler Arası Tepki Bütünlüğü',
    difficulty: 'ileri',
    question:
      'Bahçede çıplak ayakla yürürken ayağına paslı çivi batan bir bireyde; (I) ayağını milisaniyeler içinde geri çekmesi, (II) yara yerinde dakikalar içinde kızarıklık ve şişlik oluşması, (III) acil serviste tetanos serumu uygulanması süreçleri gerçekleşiyor. Bu üç tepkiyi yöneten biyolojik mekanizmalar sırasıyla aşağıdakilerden hangisidir?',
    options: [
      'I: Omurilik refleks yayı | II: Histamin aracılı iltihaplanma (2. savunma hattı) | III: Yapay pasif bağışıklık',
      'I: Beyincik dengesi | II: Humoral antikor yanıtı | III: Doğal aktif bağışıklık',
      'I: Sismonasti | II: İnterferon salgısı | III: Yapay aktif bağışıklık',
      'I: Orta beyin refleksi | II: Fiziksel 1. savunma hattı | III: Doğal pasif bağışıklık',
      'I: Uç beyin kararı | II: Anafilaktik şok | III: Hücresel T lenfosit aktarımı',
    ],
    correctIndex: 0,
    solutionSteps: [
      'I: Çivi batınca ayağın anında çekilmesi omurilik tarafından yürütülen koruyucu bir refleks yayıdır.',
      'II: Yara bölgesinde kızarıklık ve şişlik oluşması, mast hücrelerinden salınan histaminin tetiklediği iltihaplanma (2. savunma hattı) tepkisidir.',
      'III: Acil tetanos serumu dışarıdan hazır antikor sağladığı için yapay pasif bağışıklık uygulamasıdır. Doğru cevap A şıkkıdır.',
    ],
  },
];

export const BIYO_T1_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'biyo-t1-par-a',
    letter: 'A',
    prompt: 'B lenfositlerinden farklılaşan plazma hücrelerinin belirli bir antijene özgü olarak ürettiği savunma proteini.',
    acceptedAnswers: ['antikor', 'immünoglobulin', 'immunoglobulin'],
    explanation: 'Antikorlar (immünoglobulinler) antijenlere anahtar-kilit uyumuyla bağlanarak onları etkisizleştirir ve fagositoza hazırlar.',
  },
  {
    id: 'biyo-t1-par-b',
    letter: 'B',
    prompt: 'Arka beyinde yer alan; göz ve iç kulaktan gelen verileri bütünleştirerek vücut dengesini ve istemli kas koordinasyonunu sağlayan yapı.',
    acceptedAnswers: ['beyincik', 'serebellum'],
    explanation: 'Beyincik hasar gördüğünde dengesiz yürüyüş ve ince kas koordinasyonunda bozulma ortaya çıkar.',
  },
  {
    id: 'biyo-t1-par-c2',
    letter: 'Ç',
    prompt: 'Retinada loş ışıkta siyah-beyaz görmeyi ve cisimlerin şeklini algılamayı sağlayan fotoreseptör çeşidi.',
    acceptedAnswers: ['çomak', 'çomak reseptörü', 'çomak hücresi', 'çubuk', 'çubuk hücresi'],
    explanation: 'Çomak hücreleri rodopsin pigmenti taşır ve az ışıkta görmemizi sağlar; parlak ışıkta renkli görmeyi ise koni hücreleri yürütür.',
  },
  {
    id: 'biyo-t1-par-d',
    letter: 'D',
    prompt: 'Nöronda eşik değer aşılınca voltaj kapılı Na+ kanallarının açılmasıyla zar potansiyelinin -70 mV’den +40 mV’ye yükselmesi olayı.',
    acceptedAnswers: ['depolarizasyon'],
    explanation: 'Depolarizasyon, hücre içine hızlı Na+ akışıyla aksiyon potansiyelinin yükseliş fazını oluşturur.',
  },
  {
    id: 'biyo-t1-par-e',
    letter: 'E',
    prompt: 'Gaz hâlinde bulunan, meyve olgunlaşmasını ve yaprak dökümünü hızlandıran tek bitkisel hormon.',
    acceptedAnswers: ['etilen', 'etilen hormonu'],
    explanation: 'Etilen hava yoluyla komşu meyvelere de ulaşarak onların hızla olgunlaşmasını tetikler.',
  },
  {
    id: 'biyo-t1-par-f',
    letter: 'F',
    prompt: 'Bitki gövdesinin oksin hormonunun karanlık tarafta birikmesi sonucu ışık kaynağına doğru yönelmesi hareketi.',
    acceptedAnswers: ['fototropizma', 'pozitif fototropizma'],
    explanation: 'Fototropizma uyaranın yönüne bağlı asimetrik büyüme ile gerçekleşen kalıcı bir yönelme hareketidir.',
  },
  {
    id: 'biyo-t1-par-g',
    letter: 'G',
    prompt: 'Gövde uzamasını sağlayan ve tohumda amilaz sentezini tetikleyerek dormansiyi kırıp çimlenmeyi başlatan bitkisel hormon.',
    acceptedAnswers: ['giberellin', 'giberellin hormonu'],
    explanation: 'Giberellin cüce bitkilerde gövde uzamasını ve çekirdeksiz üzümlerin irileşmesini de uyarır.',
  },
  {
    id: 'biyo-t1-par-h',
    letter: 'H',
    prompt: 'Mast hücrelerinden salgılanarak iltihaplanmada ve alerjik tepkilerde kılcal damar geçirgenliğini artıran kimyasal aracı.',
    acceptedAnswers: ['histamin'],
    explanation: 'Aşırı histamin salınımı alerjide kızarıklık, şişlik, mukus artışı ve bronş daralmasına yol açar.',
  },
  {
    id: 'biyo-t1-par-i2',
    letter: 'İ',
    prompt: 'Virüs ile enfekte olmuş hücrelerin komşu sağlıklı hücreleri antiviral savunmaya geçirmek için salgıladığı koruyucu protein.',
    acceptedAnswers: ['interferon'],
    explanation: 'İnterferon savunmanın 2. hattında yer alan özgül olmayan bir doğal bağışıklık molekülüdür.',
  },
  {
    id: 'biyo-t1-par-k',
    letter: 'K',
    prompt: 'İç kulaktaki salyangozun içinde yer alan ve ses titreşimlerini elektriksel impulsa dönüştüren işitme organı.',
    acceptedAnswers: ['korti', 'korti organı'],
    explanation: 'Korti organındaki tüylü mekanoreseptör hücreler ses dalgalarını işitme sinirine aktarır.',
  },
  {
    id: 'biyo-t1-par-l',
    letter: 'L',
    prompt: 'Gözyaşı, tükürük ve mukusta bulunarak bakteri hücre duvarlarını parçalayan 1. savunma hattı enzimi.',
    acceptedAnswers: ['lizozim', 'lizozim enzimi'],
    explanation: 'Lizozim kimyasal bir dış bariyer olarak patojen bakterilerin vücuda girişini engeller.',
  },
  {
    id: 'biyo-t1-par-m',
    letter: 'M',
    prompt: 'Birçok nöronun aksonunu sararak Ranvier boğumları arasında atlamalı iletimle impuls hızını yaklaşık 10 kat artıran yalıtkan kılıf.',
    acceptedAnswers: ['miyelin', 'miyelin kılıf'],
    explanation: 'Miyelin kılıf ÇSS’de Schwann hücreleri, MSS’de ise oligodendrositler tarafından oluşturulur.',
  },
  {
    id: 'biyo-t1-par-n',
    letter: 'N',
    prompt: 'Bitkilerde uyaranın yönünden bağımsız olarak turgor basıncı değişimiyle hızlı ve geri dönüşlü gerçekleşen irkilme hareketi.',
    acceptedAnswers: ['nasti', 'irkilme', 'nasti hareketi'],
    explanation: 'Küstüm otunun dokununca kapanması (sismonasti) ve lale çiçeğinin sıcaklıkta açılması (termonasti) nasti örnekleridir.',
  },
  {
    id: 'biyo-t1-par-o',
    letter: 'O',
    prompt: 'Sürgün ucunda sentezlenip hücre uzamasını, yönelme hareketlerini ve apikal dominansiyi yöneten temel bitkisel hormon.',
    acceptedAnswers: ['oksin', 'oksin hormonu', 'iaa'],
    explanation: 'Oksin gövdede yüksek derişimde uzamayı hızlandırırken, kökte yüksek derişimde uzamayı baskılar.',
  },
  {
    id: 'biyo-t1-par-o2',
    letter: 'Ö',
    prompt: 'Orta kulağı yutağa bağlayarak kulak zarının iki tarafındaki hava basıncını dengeleyen kanal.',
    acceptedAnswers: ['östaki', 'östaki borusu'],
    explanation: 'Uçak yolculuğu veya rakım değişiminde yutkunmak Östaki borusunu açarak kulak basıncını dengeler.',
  },
  {
    id: 'biyo-t1-par-p',
    letter: 'P',
    prompt: 'Kemikleri dıştan saran; kemiğin enine kalınlaşmasını, beslenmesini ve kırıkların onarımını sağlayan zar.',
    acceptedAnswers: ['periost', 'kemik zarı'],
    explanation: 'Periost kemiğin enine büyümesinden sorumludur; uzun kemiklerde boyca uzamayı ise epifiz plağı sağlar.',
  },
  {
    id: 'biyo-t1-par-r',
    letter: 'R',
    prompt: 'Belirli bir uyarana karşı omurilik veya beyin sapı aracılığıyla istemsiz ve çok hızlı verilen koruyucu tepki.',
    acceptedAnswers: ['refleks', 'refleks yayı'],
    explanation: 'Refleksler vücudu tehlikelerden anında korur; el çekme refleksi acı beyinde hissedilmeden önce tamamlanır.',
  },
  {
    id: 'biyo-t1-par-s',
    letter: 'S',
    prompt: 'Çizgili kas miyofibrilinde ardışık iki Z çizgisi arasında kalan en küçük kasılma birimi.',
    acceptedAnswers: ['sarkomer'],
    explanation: 'Kasılma sırasında aktinler merkeze kayarak sarkomer boyunu kısaltırken A bandının boyu sabit kalır.',
  },
  {
    id: 'biyo-t1-par-t',
    letter: 'T',
    prompt: 'Ara beyinde bulunan ve koku duyusu hariç tüm duyuların toplanıp sınıflandırılarak uç beyne iletildiği merkez.',
    acceptedAnswers: ['talamus'],
    explanation: 'Koku duyusu talamusa uğramadan doğrudan uç beyindeki koku merkezine gider.',
  },
  {
    id: 'biyo-t1-par-u',
    letter: 'U',
    prompt: 'Canlının iç veya dış çevresinde meydana gelerek reseptörler tarafından algılanan ve tepki oluşturan fiziksel ya da kimyasal değişim.',
    acceptedAnswers: ['uyaran', 'uyarı'],
    explanation: 'Işık, ses, basınç, sıcaklık ve kimyasal moleküller canlılarda tepkiyi başlatan başlıca uyaranlardır.',
  },
  {
    id: 'biyo-t1-par-u2',
    letter: 'Ü',
    prompt: 'Orta kulakta çekiç ve örs kemiklerinden aldığı ses titreşimlerini iç kulaktaki oval pencereye aktaran vücudun en küçük kemiği.',
    acceptedAnswers: ['üzengi', 'üzengi kemiği'],
    explanation: 'Çekiç, örs ve üzengi kemikleri ses dalgalarının mekanik titreşimini kuvvetlendirerek iç kulağa iletir.',
  },
  {
    id: 'biyo-t1-par-z',
    letter: 'Z',
    prompt: 'Çizgili kas sarkomerinin iki ucunu sınırlandıran ve ince aktin iplikçiklerinin tutunduğu, kasılma sırasında birbirine yaklaşan çizgi.',
    acceptedAnswers: ['z çizgisi', 'z bandı', 'z'],
    explanation: 'Kasılma sırasında Z çizgileri birbirine yaklaşır, gevşeme sırasında yeniden uzaklaşır.',
  },
];

export const BIYO_T1_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'biyo-t1-match-1',
    concept: 'Oksin (IAA)',
    definition: 'Karanlık tarafta birikerek fototropizmayı ve sürgün ucunda apikal dominansiyi yöneten fitohormon.',
  },
  {
    id: 'biyo-t1-match-2',
    concept: 'Absisik Asit (ABA)',
    definition: 'Tohum dormansisini koruyan ve kuraklıkta stomaların kapanmasını sağlayan stres hormonu.',
  },
  {
    id: 'biyo-t1-match-3',
    concept: 'Etilen',
    definition: 'Gaz hâlindeki tek bitkisel hormon; meyve olgunlaşması ve yaprak dökümünü hızlandırır.',
  },
  {
    id: 'biyo-t1-match-4',
    concept: 'Sismonasti',
    definition: 'Küstüm otu yapraklarının dokunma yönünden bağımsız olarak turgor değişimiyle kapanması.',
  },
  {
    id: 'biyo-t1-match-5',
    concept: 'Depolarizasyon',
    definition: 'Voltaj kapılı Na+ kanallarının açılmasıyla nöron zar potansiyelinin +40 mV’ye çıkması.',
  },
  {
    id: 'biyo-t1-match-6',
    concept: 'Sinaps',
    definition: 'Akson ucundan ekzositozla salınan nörotransmitterlerle tek yönlü kimyasal iletimin yapıldığı boşluk.',
  },
  {
    id: 'biyo-t1-match-7',
    concept: 'Korti Organı',
    definition: 'İç kulaktaki salyangoz içinde bulunan ve ses titreşimlerini impulsa dönüştüren mekanoreseptör yapı.',
  },
  {
    id: 'biyo-t1-match-8',
    concept: 'Hipotalamus',
    definition: 'Vücut ısısı, su dengesi, açlık-susuzluk ve hipofiz hormonlarını denetleyen homeostazi merkezi.',
  },
  {
    id: 'biyo-t1-match-9',
    concept: 'Omurilik Soğanı',
    definition: 'Solunum, dolaşım, yutma ve öksürme reflekslerini yöneten ve motor sinirlerin çapraz yaptığı hayat düğümü.',
  },
  {
    id: 'biyo-t1-match-10',
    concept: 'Beyincik',
    definition: 'Göz ve iç kulaktan gelen verilerle vücut dengesini ve istemli kas eş güdümünü sağlayan arka beyin yapısı.',
  },
  {
    id: 'biyo-t1-match-11',
    concept: 'Sarkomer',
    definition: 'Ardışık iki Z çizgisi arasında yer alan, kasılma sırasında boyu kısalan en küçük kas kasılma birimi.',
  },
  {
    id: 'biyo-t1-match-12',
    concept: 'Periost',
    definition: 'Kemiği dıştan saran, enine kalınlaşma ve kırık onarımını gerçekleştiren canlı kemik zarı.',
  },
  {
    id: 'biyo-t1-match-13',
    concept: 'İnterferon',
    definition: 'Virüs bulaşmış hücrelerin komşu sağlıklı hücreleri uyarmak için salgıladığı antiviral protein.',
  },
  {
    id: 'biyo-t1-match-14',
    concept: 'Aşı',
    definition: 'Sağlıklı bireyde bellek hücreleri oluşturarak uzun süreli yapay aktif bağışıklık sağlayan koruyucu uygulama.',
  },
  {
    id: 'biyo-t1-match-15',
    concept: 'Serum',
    definition: 'Hasta bireye acil tedavi amacıyla hazır antikor kazandırarak kısa süreli pasif bağışıklık sağlayan sıvı.',
  },
  {
    id: 'biyo-t1-match-16',
    concept: 'Histamin',
    definition: 'Mast hücrelerinden salgılanarak iltihaplanma ve alerjik tepkilerde damar geçirgenliğini artıran kimyasal.',
  },
];

export const BIYO_T1_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'biyo-t1-unit-tf1',
    statement: 'Yatay yatırılan bir fidede oksin hem gövdenin hem kökün alt tarafında daha fazla birikir.',
    isTrue: true,
    correction: 'Doğrudur; ancak yüksek oksin gövdede uzamayı hızlandırırken kökte uzamayı baskıladığı için zıt yönlere bükülme oluşur.',
    subtopicTag: 'Bitkisel Hormonlar',
  },
  {
    id: 'biyo-t1-unit-tf2',
    statement: 'Nasti hareketleri uyaranın yönüne bağlı olarak oksin kaynaklı büyümeyle gerçekleşir.',
    isTrue: false,
    correction: 'Yanlıştır; nasti hareketleri uyaranın yönünden bağımsızdır ve turgor basıncı değişimiyle hızlı gerçekleşir.',
    subtopicTag: 'Tropizma ve Nasti',
  },
  {
    id: 'biyo-t1-unit-tf3',
    statement: 'Tek bir sinir telinde uyaran şiddeti eşik değerin üzerine çıktıkça impuls iletim hızı artar.',
    isTrue: false,
    correction: 'Yanlıştır; uyaran şiddeti impuls hızını veya genliğini değiştirmez, yalnızca birim zamandaki impuls sayısını (frekansını) artırır.',
    subtopicTag: 'Nöron ve İmpuls',
  },
  {
    id: 'biyo-t1-unit-tf4',
    statement: 'Koku duyusu hariç tüm duyular uç beyne iletilmeden önce talamusta sınıflandırılır.',
    isTrue: true,
    correction: 'Doğrudur; koku reseptörleri sinyali talamusa uğramadan doğrudan uç beyne gönderir.',
    subtopicTag: 'Duyu Organları',
  },
  {
    id: 'biyo-t1-unit-tf5',
    statement: 'Omurilik refleks yayında duyu nöronları omuriliğe ön (ventral) kökten girer, motor nöronlar arka kökten çıkar.',
    isTrue: false,
    correction: 'Yanlıştır; duyu nöronları her zaman arka (dorsal) kökten girer, motor nöronlar ise ön (ventral) kökten çıkar.',
    subtopicTag: 'Refleks Yayı',
  },
  {
    id: 'biyo-t1-unit-tf6',
    statement: 'Diz kapağı refleksi ara nöron içermeyen iki nöronlu basit bir refleks yayıdır.',
    isTrue: true,
    correction: 'Doğrudur; duyu nöronu omurilikte doğrudan motor nöronla sinaps yapar.',
    subtopicTag: 'Refleks Yayı',
  },
  {
    id: 'biyo-t1-unit-tf7',
    statement: 'Çizgili kas kasılırken A bandının boyu kısalır, aktin ve miyozin iplikçiklerinin boyu sabit kalır.',
    isTrue: false,
    correction: 'Yanlıştır; A bandı miyozin boyuna eşit olduğu için kasılma ve gevşeme boyunca kesinlikle değişmez.',
    subtopicTag: 'Sarkomer ve Kayan İplikler',
  },
  {
    id: 'biyo-t1-unit-tf8',
    statement: 'Kas gevşemesi sırasında da Ca2+ iyonlarının sarkoplazmik retikuluma geri pompalanması için ATP harcanır.',
    isTrue: true,
    correction: 'Doğrudur; hem kasılma hem gevşeme ATP tüketen aktif süreçlerdir.',
    subtopicTag: 'Kas Fizyolojisi',
  },
  {
    id: 'biyo-t1-unit-tf9',
    statement: 'Kıkırdak doku kan damarı içermediğinden çevresindeki bağ dokudan difüzyonla beslenir.',
    isTrue: true,
    correction: 'Doğrudur; bu yüzden kıkırdak zedelenmeleri kemik dokuya göre daha yavaş iyileşir.',
    subtopicTag: 'Kemik ve Kıkırdak',
  },
  {
    id: 'biyo-t1-unit-tf10',
    statement: 'Serum uygulaması vücutta hafıza hücresi oluşturduğu için uzun yıllar koruma sağlar.',
    isTrue: false,
    correction: 'Yanlıştır; serum hazır antikor verir, kısa sürelidir ve hafıza hücresi oluşturmaz. Hafıza hücresi oluşturan uygulamalar aşıdır.',
    subtopicTag: 'Aşı ve Serum',
  },
  {
    id: 'biyo-t1-unit-tf11',
    statement: 'B lenfositleri kemik iliğinde olgunlaşarak humoral (sıvısal) bağışıklığı, T lenfositleri ise timusta olgunlaşarak hücresel bağışıklığı yürütür.',
    isTrue: true,
    correction: 'Doğrudur; B hücreleri plazma hücreleriyle antikor üretirken T hücreleri enfekte hücrelere doğrudan saldırır.',
    subtopicTag: 'Kazanılmış Bağışıklık',
  },
  {
    id: 'biyo-t1-unit-tf12',
    statement: 'Antibiyotikler hem bakteriyel hem de viral solunum yolu enfeksiyonlarında etkili tedavi sağlar.',
    isTrue: false,
    correction: 'Yanlıştır; antibiyotikler yalnızca bakterilere karşı etkilidir, virüsler üzerinde etki göstermez.',
    subtopicTag: 'Bağışıklık ve Sağlık',
  },
];
