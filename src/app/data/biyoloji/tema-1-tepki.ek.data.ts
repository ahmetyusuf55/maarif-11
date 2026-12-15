import { ContentBlock, QuizQuestion } from '../../core/models/curriculum.models';

// ============================================================================
// BİYOLOJİ TEMA 1: TEPKİ — GENİŞLETME PAKETİ (APPEND-ONLY)
// ============================================================================

export const BIYO_T1_K1_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t1-k1-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Koleoptil (Yulaf Filizi) Işık ve Mika Deneyi Yorumu',
    paragraphs: [
      'Soru: Bir laboratuvarda dört özdeş yulaf koleoptiline sağ taraftan tek yönlü ışık veriliyor. A grubuna işlem yapılmıyor, B grubunun ucu kesiliyor, C grubunun ucuna ışık geçirmeyen siyah başlık takılıyor, D grubunda ise koleoptil ucunun hemen altına yalnızca karanlık (sol) taraftan mika levha (hormon geçirmez) yerleştiriliyor. Hangi gruplarda ışığa yönelme (pozitif fototropizma) gerçekleşir?',
      'Çözüm Adım 1 (Oksin sentez ve algılama yeri): Oksin hormonu koleoptilin uç meristeminde üretilir ve ışığın yönü yine uç bölgede algılanır. A grubunda oksin karanlık (sol) tarafta birikir, sol taraf daha hızlı uzar ve filiz sağa (ışığa) yönelir.',
      'Çözüm Adım 2 (B ve C gruplarının analizi): B grubunda uç kesildiği için oksin üretilemez ve yönelme olmaz. C grubunda ışık uca ulaşamadığı için oksin her iki yana eşit dağılır; filiz dik yukarı uzar, yönelme olmaz.',
      'Çözüm Adım 3 (D grubunda mika engeli): Oksin karanlık (sol) taraftan aşağı taşınmak ister ancak mika levha oksinin sol taraftan geçişini engeller. Bu nedenle D grubunda da ışığa yönelme gerçekleşmez; yalnızca A grubunda pozitif fototropizma gözlenir.',
    ],
  },
  {
    id: 'biyo-t1-k1-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Tropizma ve Nasti Hareketlerinin Deneysel Ayrımı',
    paragraphs: [
      'Soru: (I) Saksısı yan yatırılan bir fasulye fidesinin kökünün aşağı, gövdesinin yukarı bükülmesi; (II) Akşamsefası çiçeğinin ışık şiddeti azaldığında taç yapraklarını açması; (III) Küstüm otuna hangi yönden dokunulursa dokunulsun yaprakçıkların aynı biçimde kapanması. Bu üç olayı uyaranın yönüne bağlılık ve hücresel mekanizma açısından sınıflandırınız.',
      'Çözüm Adım 1 (Uyaran yönü ölçütü): (I) yer çekimi doğrultusuna bağlı yönelmedir; kökte pozitif geotropizma, gövdede negatif geotropizma görülür ve asimetrik oksin dağılımına bağlı büyüme farkıyla gerçekleşir.',
      'Çözüm Adım 2 (Turgor temelli nasti hareketleri): (II) fotonasti ve (III) sismonasti (tigmonasti) hareketlerinde tepkinin yönü uyaranın geldiği yönden bağımsızdır. Büyüme değil, yaprak tabanındaki hücrelerde hızlı su çıkışı ve turgor basıncı değişimi etkilidir.',
      'Çözüm Adım 3 (Özet kural): Tropizma yavaş, yönlü ve büyüme (oksin) temellidir; nasti hızlı, uyaran yönünden bağımsız ve turgor değişimi temellidir.',
    ],
  },
  {
    id: 'biyo-t1-k1-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Bitkilerde sinir sistemi olmadığı için çevresel uyaranlara karşı herhangi bir içsel haberleşme ve tepki mekanizması yoktur.',
        'Yanlış',
        'Bitkiler fitohormonlar (oksin, absisik asit, etilen vb.), elektriksel sinyaller ve turgor değişimleriyle uyaranlara tepki verir.',
      ],
      [
        '2',
        'Pozitif fototropizmada oksin hormonu gövdenin ışık almayan (karanlık) tarafında daha fazla birikerek o tarafın daha çok uzamasını sağlar.',
        'Doğru',
        'Karanlık yüzdeki hızlı hücre uzaması gövdeyi ışık kaynağına doğru büker.',
      ],
      [
        '3',
        'Küstüm otunun yapraklarının dokununca kapanması bir tigmotropizma örneğidir.',
        'Yanlış',
        'Uyaranın yönüne bağlı olmayan, turgor değişimine dayalı hızlı kapanma sismonasti (tigmonasti) hareketidir.',
      ],
      [
        '4',
        'Etilen gaz halinde taşınabilen bir bitkisel hormon olup meyve olgunlaşmasını ve yaprak dökümünü hızlandırır.',
        'Doğru',
        'Olgun bir elmanın yanındaki ham muzları hızla olgunlaştırması etilen gazı salımına bağlıdır.',
      ],
      [
        '5',
        'Absisik asit (ABA) kuraklık stresinde stomaların kapanmasını uyararak bitkinin su kaybını azaltır.',
        'Doğru',
        'ABA aynı zamanda tohum dormansisini koruyarak uygun olmayan koşullarda erken çimlenmeyi engeller.',
      ],
    ],
    caption: 'Bitkisel hormonlar, tropizma ve nasti kavram yanılgıları hızlı taraması.',
  },
];

export const BIYO_T1_K2_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t1-k2-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Eşik Değer, Ya Hep Ya Hiç Yasası ve Uyarı Şiddeti Kodlaması',
    paragraphs: [
      'Soru: Eşik değeri 15 mV olan tek bir miyelinli aksona sırasıyla 10 mV, 20 mV ve 40 mV şiddetinde üç ayrı uyarı veriliyor. Akson üzerinde oluşan impuls hızı, impuls genliği ve birim zamanda oluşan impuls frekansı nasıl değişir?',
      'Çözüm Adım 1 (Eşik altı uyarı): 10 mV < 15 mV olduğundan depolarizasyon eşiğine ulaşılamaz ve aksiyon potansiyeli (impuls) hiç oluşmaz.',
      'Çözüm Adım 2 (Ya Hep Ya Hiç yasası): 20 mV ve 40 mV uyarıların her ikisi de eşik değerin üzerinde olduğundan tek bir nöron üzerinde oluşturdukları aksiyon potansiyelinin genliği (+40 mV zirvesi) ve iletim hızı birbirine eşittir.',
      'Çözüm Adım 3 (Şiddet algısı): Beynin 40 mV\'lik uyarıyı 20 mV\'den daha şiddetli algılamasını sağlayan temel fark, tek bir impulsun büyüklüğü değil, birim zamanda oluşturulan impuls sayısı (frekansı) ve sinir demetinde uyarılan nöron sayısının artmasıdır.',
    ],
  },
  {
    id: 'biyo-t1-k2-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Göz Kusurları ve Mercek Düzeltme Mantığı',
    paragraphs: [
      'Soru: Tahtadaki yazıları bulanık gören ancak kitabını yakından net okuyabilen bir öğrencinin göz küresinde ışınların odaklanma noktası nerededir ve hangi mercek türüyle düzeltme yapılmalıdır?',
      'Çözüm Adım 1 (Kusurun belirlenmesi): Uzaktaki cisimleri bulanık, yakındaki cisimleri net görme miyopluktur. Genellikle göz küresinin önden arkaya doğru normalden uzun olması veya göz merceğinin normalden fazla kırıcı olmasından kaynaklanır.',
      'Çözüm Adım 2 (Odaklanma yeri): Uzaktan gelen paralel ışınlar retinanın (sarı beneğin) önüne odaklanır; retina üzerine bulanık bir görüntü düşer.',
      'Çözüm Adım 3 (Düzeltici mercek): Işınları hafifçe dağıtarak odak noktasını geriye, tam sarı benek üzerine taşımak için kalın kenarlı (ıraksak) mercek kullanılır.',
    ],
  },
  {
    id: 'biyo-t1-k2-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Uyarı şiddeti iki katına çıktığında tek bir nöronda impulsun iletim hızı da iki katına çıkar.',
        'Yanlış',
        'İmpuls hızı miyelin kılıf ve akson çapına bağlıdır; uyarı şiddeti impuls hızını değil frekansını artırır.',
      ],
      [
        '2',
        'Aksiyon potansiyelinin depolarizasyon evresinde voltaj kapılı Na⁺ kanalları açılır ve Na⁺ iyonları hücre içine girer.',
        'Doğru',
        'Na⁺ girişi zar potansiyelini -70 mV dinlenme düzeyinden yaklaşık +40 mV düzeyine yükseltir.',
      ],
      [
        '3',
        'Kimyasal sinapslarda impuls iletimi, akson boyunca gerçekleşen elektriksel iletimden daha hızlıdır.',
        'Yanlış',
        'Nörotransmitter ekzositozu ve difüzyonu zaman aldığı için sinaptik iletim akson içi iletimden daha yavaştır.',
      ],
      [
        '4',
        'Koni reseptörleri renkli ve parlak ışıkta görmeyi, çomak (çubuk) reseptörleri ise az ışıkta siyah-beyaz algıyı sağlar.',
        'Doğru',
        'Sarı benek merkezinde koniler, çevresinde çomak reseptörleri daha yoğundur.',
      ],
      [
        '5',
        'İç kulaktaki yarım daire kanalları işitmeden değil, dönme hareketine bağlı dinamik dengeden sorumludur.',
        'Doğru',
        'İşitme reseptörleri salyangoz (kohlea) içindeki Korti organında bulunur.',
      ],
    ],
    caption: 'Nöron fizyolojisi, sinaps ve duyu organları temel kavram taraması.',
  },
];

export const BIYO_T1_K3_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t1-k3-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: El Çekme Refleks Yayında Sinir Yolu Hasar Analizi',
    paragraphs: [
      'Soru: Sağ eline sıcak bir cisim değen iki hastadan K hastasında sağ kolun duyu nöronu (arka kök), L hastasında ise sağ kolun motor nöronu (ön kök) hasar görmüştür. Her iki hastanın sıcaklığı hissetme ve elini çekme tepkileri nasıl olur?',
      'Çözüm Adım 1 (K hastası — duyu nöronu hasarı): Derideki termoreseptörlerden çıkan impuls omuriliğe ulaşamaz. Bu nedenle ne refleks yayı tamamlanır (elini çekemez) ne de uyarı beyne iletilebilir (sıcaklığı hissetmez).',
      'Çözüm Adım 2 (L hastası — motor nöron hasarı): Uyarı duyu nöronuyla omuriliğe ve oradan ara nöron bağlantılarıyla beyin kabuğuna ulaşır; dolayısıyla hasta sıcaklığı ve acıyı hisseder.',
      'Çözüm Adım 3 (Efektör tepki farkı): L hastasında ön kökten çıkan motor nöron hasarlı olduğu için kaslara emir gidemez ve elini çekemez. Bu karşılaştırma duyu-ara-motor nöron görev ayrımını netleştirir.',
    ],
  },
  {
    id: 'biyo-t1-k3-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Omurgalılarda ve Omurgasızlarda Sinir Sistemi Karşılaştırması',
    paragraphs: [
      'Soru: Hidra (sölenter), planarya (yassı solucan) ve insan sinir sistemlerini merkezileşme ve impuls iletim yönü bakımından karşılaştırınız.',
      'Çözüm Adım 1 (Hidra — ağsı sinir sistemi): Beyin veya belirgin bir merkez yoktur; nöronlar tüm vücuda ağ gibi yayılır ve bir noktaya dokunulduğunda tüm vücut büzülerek tepki verir.',
      'Çözüm Adım 2 (Planarya — ip merdiven sinir sistemi): Baş bölgesinde sinir düğümleri (gangliyon) toplanmaya başlamıştır (sefalizasyon başlangıcı); iki uzunlamasına sinir kordonu enine bağlantılarla merdiven görünümü oluşturur.',
      'Çözüm Adım 3 (İnsan — ileri derecede merkezileşmiş boru sinir sistemi): Sırt tarafında korunan beyin ve omurilikten oluşan merkezi sinir sistemi, özelleşmiş loblarla karmaşık algı, öğrenme, bellek ve istemli hareketi yönetir.',
    ],
  },
  {
    id: 'biyo-t1-k3-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Sıcak bir nesneye dokunulduğunda elin hızla çekilmesi refleksi doğrudan beyin kabuğu tarafından başlatılır.',
        'Yanlış',
        'El çekme refleksi omurilik tarafından hızla yönetilir; acı hissi uyarının beyne ulaşmasıyla bir an sonra algılanır.',
      ],
      [
        '2',
        'Beyincik, istemli kas hareketlerinin eş güdümünü ve vücut dengesini iç kulak ve gözden gelen verilerle birlikte düzenler.',
        'Doğru',
        'Beyincik hasarında denge bozukluğu ve sarsak yürüyüş ortaya çıkar.',
      ],
      [
        '3',
        'Omurilik soğanı solunum, dolaşım, yutma ve öksürme gibi hayati refleks merkezlerini barındırır.',
        'Doğru',
        'Bu nedenle hayati merkezleri yöneten omurilik soğanına "hayat düğümü" denir.',
      ],
      [
        '4',
        'Diz kapağı refleksi (patella refleksi) yalnızca duyu ve motor nörondan oluşan iki nöronlu (ara nöronsuz) basit bir refleks yayıdır.',
        'Doğru',
        'Duyu nöronu omurilikte doğrudan motor nöronla sinaps yaparak çok hızlı yanıt oluşturur.',
      ],
      [
        '5',
        'Beynin tüm duyu impulsları (koku duyusu dahil) önce talamusta sınıflandırıldıktan sonra beyin kabuğuna gider.',
        'Yanlış',
        'Koku duyusu talamusa uğramadan doğrudan koku soğancığı üzerinden beyin kabuğuna iletilir.',
      ],
    ],
    caption: 'Merkezi sinir sistemi bölümleri ve refleks yayı kontrol listesi.',
  },
];

export const BIYO_T1_K4_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t1-k4-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Kayan İplikler Hipotezinde Sarkomer Bant Değişimleri',
    paragraphs: [
      'Soru: Çizgili bir iskelet kasında motor nörondan gelen uyarı ile sarkoplazmik retikulumdan Ca²⁺ iyonları salınıyor ve kas kasılıyor. Kasılma sırasında (1) Z çizgileri arasındaki mesafe, (2) I bandı ve H bandı, (3) A bandı, (4) aktin ve miyozin ipliklerinin kendi boyları, (5) kasın toplam hacmi nasıl değişir?',
      'Çözüm Adım 1 (Kısalan bölgeler): Aktin iplikleri miyozin iplikleri arasına doğru merkeze kayar. Bu nedenle iki Z çizgisi birbirine yaklaşır (sarkomer boyu kısalır), I bandı daralır ve H bandı daralarak kaybolabilir.',
      'Çözüm Adım 2 (Sabit kalan yapılar): A bandı miyozin ipliğinin boyuna eşit olduğundan değişmez. Aktin ve miyozin protein ipliklerinin kendi uzunlukları da kesinlikle kısalmaz, yalnızca birbiri üzerinde kayar.',
      'Çözüm Adım 3 (Hacim ve enerji): Kas kısalırken enine kalınlaştığından toplam kas hacmi değişmez. Hem kasılma (miyozin başlarının hareketi) hem de gevşeme (Ca²⁺ iyonlarının aktif taşımayla sarkoplazmik retikuluma geri pompalanması) sırasında ATP harcanır.',
    ],
  },
  {
    id: 'biyo-t1-k4-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Kas Enerji Kaynaklarının Kullanım Sırası ve Antagonist Çalışma',
    paragraphs: [
      'Soru: 100 metrelik yoğun bir sprint koşusuna başlayan bir sporcunun çizgili bacak kaslarında ATP üretim yollarının devreye giriş sırasını açıklayınız ve kol/bacak eklemlerinde kasların neden çiftler halinde (antagonist) bulunduğunu belirtiniz.',
      'Çözüm Adım 1 (Hızlı enerji sırası): Kas hücresinde ilk 1–2 saniyede hazır sitoplazmik ATP tüketilir. Ardından çok hızlı biçimde kreatin fosfat (CP + ADP → Kreatin + ATP) devreye girer.',
      'Çözüm Adım 2 (Glikoz ve oksijenli/laktik asit süreci): Çaba sürdükçe kas glikojeninden elde edilen glikoz oksijenli solunumla yıkılır; oksijen yetersiz kalırsa geçici olarak laktik asit fermantasyonu ek ATP desteği sağlar.',
      'Çözüm Adım 3 (Antagonist kas zorunluluğu): Kas lifleri yalnızca kasılarak çekme kuvveti üretebilir, kemiği itemez. Bu yüzden bir eklemin hem bükülmesi hem açılması için zıt çalışan (ör. pazu-biseps ve arka kol-triseps) antagonist kas çiftleri gereklidir.',
    ],
  },
  {
    id: 'biyo-t1-k4-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Kas kasılırken aktin ve miyozin protein ipliklerinin kendi uzunlukları kısalır.',
        'Yanlış',
        'İpliklerin kendi boyu sabit kalır; aktinler miyozinler arasına kayarak sarkomeri kısaltır.',
      ],
      [
        '2',
        'Kasın kasılması sırasında ATP harcanırken gevşemesi tamamen pasif olup ATP gerektirmez.',
        'Yanlış',
        'Gevşeme sırasında Ca²⁺ iyonlarının sarkoplazmik retikuluma geri pompalanması ve miyozin başının aktinden ayrılması için ATP şarttır.',
      ],
      [
        '3',
        'Kasılma sırasında A bandının genişliği ve kasın toplam hacmi sabit kalır.',
        'Doğru',
        'A bandı miyozin boyuna eşittir; kas boyca kısalırken enine şiştiği için hacim korunur.',
      ],
      [
        '4',
        'Uzun kemiklerin boyca uzaması epifiz plağından, enine kalınlaşması ve onarımı ise periosttan (kemik zarı) sağlanır.',
        'Doğru',
        'Epifiz kıkırdağı ergenlik sonunda kemikleştiğinde boyca uzama durur.',
      ],
      [
        '5',
        'Kalp kası yapısal olarak çizgili olmasına rağmen çalışma bakımından otonom sinir sistemiyle istemsiz ve ritmik kasılır.',
        'Doğru',
        'Dallanmış lif yapısı ve ara diskleri senkronize kasılmayı sağlar.',
      ],
    ],
    caption: 'İskelet, eklem ve kas kasılma mekanizması kavram kontrolü.',
  },
];

export const BIYO_T1_K5_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t1-k5-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Birincil ve İkincil Bağışıklık Yanıtı Eğrisinin Yorumlanması',
    paragraphs: [
      'Soru: X antijeni ile 0. günde ilk kez, 35. günde ise ikinci kez karşılaşan bir bireyin kanındaki anti-X antikor düzeyini karşılaştırınız. 35. günde ortama ayrıca daha önce hiç karşılaşılmamış Y antijeni verilirse anti-Y antikor eğrisi nasıl oluşur?',
      'Çözüm Adım 1 (Birincil yanıt — 0. gün): B lenfositlerin antijeni tanıması ve plazma hücrelerine dönüşmesi birkaç gün sürer (gecikme evresi). Antikor derişimi görece düşük bir tepe yapar ve zamanla azalır; ancak uzun ömürlü hafıza (bellek) hücreleri oluşur.',
      'Çözüm Adım 2 (İkincil yanıt — 35. gün X antijeni): Hafıza B hücreleri X antijenini anında tanır. Gecikme süresi çok kısalır, üretilen anti-X antikor miktarı katlanarak yükselir ve kanda çok daha uzun süre yüksek kalır.',
      'Çözüm Adım 3 (Özgüllük — Y antijeni): Kazanılmış bağışıklık antijene özgüdür. X\'e karşı oluşan hafıza hücreleri Y\'yi tanımaz; bu nedenle Y antijenine karşı yavaş ve düşük düzeyli birincil yanıt gelişir.',
    ],
  },
  {
    id: 'biyo-t1-k5-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Aşı ile Serum Arasındaki Klinik Seçim ve Alerji Mekanizması',
    paragraphs: [
      'Soru: (A) Paslı çivi batan ve son 10 yıldır tetanos aşısı olmamış bir kişiye acil serviste neden önce hazır antikor içeren tetanos serumu uygulanır? (B) Fıstık alerjisi olan bir bireyde ciddi alerjik tepki (anafilaksi) sırasında hangi hücreden hangi madde salınır?',
      'Çözüm Adım 1 (Aşı vs Serum farkı): Aşı zayıflatılmış/etkisizleştirilmiş antijen içerir, aktif bağışıklık ve hafıza oluşturur ama koruyucu antikor üretimi günler alır. Acil enfeksiyon riskinde zaman olmadığı için hazır antikor içeren serumla anında pasif bağışıklık sağlanır.',
      'Çözüm Adım 2 (Alerji mekanizması): İlk temasta alerjene karşı üretilen IgE antikorları mast hücreleri ve bazofillerin yüzeyine bağlanır. İkinci temasta alerjen bu IgE\'lere bağlandığında mast hücrelerinden yoğun biçimde histamin salınır.',
      'Çözüm Adım 3 (Fizyolojik etki): Histamin kılcal damar geçirgenliğini artırır, damarları genişletir (tansiyon düşüşü/ödem) ve bronş düz kaslarını kasar; bu nedenle anafilaksi acil tıbbi müdahale gerektirir.',
    ],
  },
  {
    id: 'biyo-t1-k5-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Aşı hasta kişiyi anında iyileştirmek için hazır antikor verir, serum ise sağlıklı kişide ömür boyu hafıza oluşturur.',
        'Yanlış',
        'Tam tersidir: Aşı koruyucu aktif bağışıklık ve hafıza sağlar; serum tedavi edici/acil kısa süreli pasif bağışıklık sağlar.',
      ],
      [
        '2',
        'Deri, mide asidi, gözyaşındaki lizozim enzimi ve fagositoz yapan makrofajlar özgül olmayan doğal bağışıklık unsurlarıdır.',
        'Doğru',
        'Doğal bağışıklık patojen türüne göre seçicilik göstermeden hızlı ilk savunmayı sağlar.',
      ],
      [
        '3',
        'Sıvısal (humoral) bağışıklıkta B lenfositler plazma hücrelerine dönüşerek antijene özgü antikor üretir.',
        'Doğru',
        'Hücresel bağışıklıkta ise sitotoksik T lenfositler enfekte veya kanserli hücreleri doğrudan yok eder.',
      ],
      [
        '4',
        'Alerjik tepkimelerde mast hücrelerinden aşırı salınan histamin, damar geçirgenliğini artırarak kızarıklık, kaşıntı ve ödeme yol açar.',
        'Doğru',
        'Antihistaminik ilaçlar histamin reseptörlerini bloke ederek alerji belirtilerini hafifletir.',
      ],
      [
        '5',
        'Anne sütünden bebeğe geçen antikorlar yapay aktif bağışıklık örneğidir.',
        'Yanlış',
        'Hazır antikor aktarımı olduğu için doğal pasif bağışıklık kapsamındadır.',
      ],
    ],
    caption: 'Doğal/kazanılmış bağışıklık, aşı-serum ve alerji kavram taraması.',
  },
];

export const BIYO_T1_K1_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t1-k1-q-ek1',
    topicId: 'biyo-t1-k1',
    subtopicTag: 'Oksin ve Koleoptil Deneyleri',
    difficulty: 'orta',
    question:
      'Yulaf koleoptiliyle yapılan bir deneyde filizin ucu kesilip agar bloğu üzerine konuluyor; ardından oksin emmiş agar bloğu, ucu kesilmiş başka bir koleoptilin yalnızca sol yarısına yerleştirilip karanlık ortamda bekletiliyor. Bu koleoptilde hangi yönelme gözlenir?',
    options: [
      'Hiç uzama ve bükülme olmaz.',
      'Sol yarısındaki hücreler daha hızlı uzadığı için koleoptil sağa doğru bükülür.',
      'Sağ yarısındaki hücreler daha hızlı uzadığı için koleoptil sola doğru bükülür.',
      'Koleoptil tamamen dik olarak yukarı uzar.',
      'Yalnızca turgor basıncı azaldığı için yapraklar dökülür.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Agar bloğundaki oksin difüzyonla koleoptilin yalnızca sol tarafına geçer.',
      'Sol tarafta hücre uzaması hızlandığı için koleoptil karanlıkta bile sağ tarafa doğru eğilir.',
    ],
  },
  {
    id: 'biyo-t1-k1-q-ek2',
    topicId: 'biyo-t1-k1',
    subtopicTag: 'Bitkisel Hormon Etkileşimi',
    difficulty: 'ileri',
    question:
      'Kurak bir yaz döneminde toprağındaki su miktarı hızla azalan bir bitkide aşağıdaki fizyolojik ve hormonal tepkilerden hangisinin gerçekleşmesi su kaybını önlemeye yönelik en uygun adaptasyondur?',
    options: [
      'Giberellin artışıyla stomaların tamamen açık tutulması',
      'Absisik asit (ABA) sentezinin artarak bekçi hücrelerinden K⁺ ve su çıkışını tetikleyip stomaları kapatması',
      'Sitokinin artışıyla yeni yaprak yüzey alanının hızla iki katına çıkarılması',
      'Köklerde pozitif fototropizmanın başlaması',
      'Yalnızca etilen artışıyla kök uzamasının tamamen durdurulması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Kuraklık stresinde kök ve yapraklarda artan absisik asit (ABA), stoma bekçi hücrelerinde iyon ve su kaybını uyararak turgoru düşürür.',
      'Böylece stomalar kapanır ve terleme (transpirasyon) ile su kaybı en aza indirilir.',
    ],
  },
];

export const BIYO_T1_K2_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t1-k2-q-ek1',
    topicId: 'biyo-t1-k2',
    subtopicTag: 'Atlamalı İletim ve Miyelin',
    difficulty: 'orta',
    question:
      'Miyelinli bir motor nöronda aksiyon potansiyelinin miyelinsiz bir nörona göre çok daha hızlı ve daha az ATP harcanarak iletilmesinin temel nedeni aşağıdakilerden hangisidir?',
    options: [
      'Miyelinli aksonda Na⁺ ve K⁺ iyonlarının hiç kullanılmaması',
      'Depolarizasyonun yalnızca miyelin kesintisi olan Ranvier boğumlarında gerçekleşerek atlamalı iletim sağlaması',
      'Miyelin kılıfın nörotransmitter salgılaması',
      'Miyelinli nöronlarda sinaps bulunmaması',
      'Miyelin kılıfın impulsun genliğini 10 kat büyütmesi',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Yalıtkan miyelin kılıf nedeniyle iyon değişimi yalnızca Ranvier boğumlarında oluşur (atlamalı iletim).',
      'Bu durum hem iletim hızını 100 m/s düzeyine çıkarır hem de Na⁺/K⁺ pompasının yalnızca boğumlarda çalışmasıyla enerji tasarrufu sağlar.',
    ],
  },
  {
    id: 'biyo-t1-k2-q-ek2',
    topicId: 'biyo-t1-k2',
    subtopicTag: 'Duyu Kodlaması ve Sinaptik Seçicilik',
    difficulty: 'ileri',
    question:
      'Gözden gelen optik sinir ile kulaktan gelen işitme sinirinde taşınan aksiyon potansiyelleri aynı elektrokimyasal yapıya (-70 mV / +40 mV) sahip olduğu halde birini ışık, diğerini ses olarak algılamamızın temel biyolojik açıklaması nedir?',
    options: [
      'Optik sinirde K⁺ yerine yalnızca Ca²⁺ iyonlarının taşınması',
      'İmpulsların beyin kabuğunda farklı özelleşmiş duyu merkezlerine (oksipital lob vs temporal lob) ulaşarak yorumlanması',
      'Ses impulslarının ışık impulslarından daha yüksek voltaj üretmesi',
      'Kulaktan gelen impulsların talamusa hiç uğramadan omurilikte yorumlanması',
      'Retinada kimyasal sinaps bulunmaması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Tüm nöronlardaki aksiyon potansiyeli elektriksel olarak benzerdir.',
      'Duyunun niteliğini belirleyen unsur, ilgili reseptörden gelen sinir yolunun beyin kabuğunda hangi özelleşmiş merkeze (görme: oksipital, işitme: temporal) bağlandığıdır.',
    ],
  },
];

export const BIYO_T1_K3_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t1-k3-q-ek1',
    topicId: 'biyo-t1-k3',
    subtopicTag: 'Refleks Yayı Kesintisi',
    difficulty: 'orta',
    question:
      'Bir deneyde kurbağanın yalnızca sol arka bacağına giden motor nöronu (omurilik ön kökü) kesiliyor; sağ bacak ve tüm duyu nöronları sağlam bırakılıyor. Sol ayak parmağına hafif asit damlatıldığında aşağıdakilerden hangisi beklenir?',
    options: [
      'Sol bacak hızla çekilir, sağ bacak hareketsiz kalır.',
      'Uyarı omuriliğe iletilir ancak sol bacak çekilemez; çapraz bağlantılarla sağ bacakta tepki görülebilir.',
      'Hiçbir sinirde impuls oluşmaz.',
      'Sol bacakta kalıcı kasılma (tetani) başlar.',
      'Uyarı yalnızca kalp atışını durdurur.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Sol bacağın duyu nöronu sağlam olduğundan uyarı omuriliğe ulaşır.',
      'Ancak sol bacağın motor nöronu kesildiği için sol bacak kaslarına emir gidemez; ara nöronlar sağlam olan karşı tarafa impuls aktarabilir.',
    ],
  },
  {
    id: 'biyo-t1-k3-q-ek2',
    topicId: 'biyo-t1-k3',
    subtopicTag: 'Beyin Bölümleri Vaka Analizi',
    difficulty: 'ileri',
    question:
      'Geçirdiği kaza sonrası gözleri tamamen sağlam olduğu halde gördüğü nesneleri adlandırmakta zorlanan bir hasta ile yürürken dengesini kuramayıp parmağını burnuna değdirmede güçlük çeken bir diğer hastada sırasıyla hangi beyin bölgelerinde hasar olması en olasıdır?',
    options: [
      'Omurilik soğanı — Hipotalamus',
      'Oksipital (arka) lob / görsel yorumlama alanı — Beyincik',
      'Pons — Talamus',
      'Temporal lob — Omurilik',
      'Beyincik — Omurilik soğanı',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Göz sağlam olduğu halde görsel yorumlama bozukluğu oksipital lobdaki görme merkezi hasarına işaret eder.',
      'Hareket koordinasyonu ve ince denge kaybı (ataksi) ise beyincik hasarının tipik göstergesidir.',
    ],
  },
];

export const BIYO_T1_K4_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t1-k4-q-ek1',
    topicId: 'biyo-t1-k4',
    subtopicTag: 'Sarkomer Kasılma Ölçümü',
    difficulty: 'orta',
    question:
      'Gevşemiş haldeki bir iskelet kası sarkomerinde A bandı 1,5 µm, iki Z çizgisi arası (sarkomer boyu) 2,5 µm olarak ölçülüyor. Kas kasılarak sarkomer boyu 2,0 µm\'ye indiğinde A bandının yeni uzunluğu kaç µm olur?',
    options: ['1,0 µm', '1,2 µm', '1,5 µm', '2,0 µm', '2,5 µm'],
    correctIndex: 2,
    solutionSteps: [
      'A bandı kalın miyozin filamentlerinin tam uzunluğuna karşılık gelir.',
      'Kayan iplikler hipotezine göre kasılma sırasında miyozin boyu değişmediğinden A bandı yine 1,5 µm olarak kalır.',
    ],
  },
  {
    id: 'biyo-t1-k4-q-ek2',
    topicId: 'biyo-t1-k4',
    subtopicTag: 'Ölüm Katılığı (Rigor Mortis)',
    difficulty: 'ileri',
    question:
      'Ölümden birkaç saat sonra kasların sertleşerek kaskatı kalması (rigor mortis), kas hücrelerinde ATP üretiminin tamamen durmasıyla ilişkilidir. Bu biyolojik olgu, kayan iplikler mekanizması hakkında aşağıdakilerden hangisini doğrudan kanıtlar?',
    options: [
      'Miyozin başlarının aktinden ayrılıp kasın gevşeyebilmesi için de ATP molekülünün gerekli olduğunu',
      'Kas kasılmasında kalsiyum iyonlarının hiçbir rolü olmadığını',
      'Ölümden sonra kemiklerin eriyip kaslara karıştığını',
      'Aktin proteinlerinin yalnızca oksijen varlığında sentezlendiğini',
      'Laktik asidin kası tamamen gevşettiğini',
    ],
    correctIndex: 0,
    solutionSteps: [
      'ATP tükendiğinde miyozin başlarına yeni ATP bağlanamaz ve aktin-miyozin çapraz köprüleri çözülemez.',
      'Ayrıca Ca²⁺ iyonları sarkoplazmik retikuluma geri pompalanamadığından kas gevşeyemez ve sert kalır.',
    ],
  },
];

export const BIYO_T1_K5_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t1-k5-q-ek1',
    topicId: 'biyo-t1-k5',
    subtopicTag: 'Doğal vs Kazanılmış Savunma',
    difficulty: 'orta',
    question:
      'Bir insanın elini kesen paslı bir cisimden dokuya bakteri girdiğinde ilk saatlerde yaralı bölgede kızarıklık, şişlik, sıcaklık artışı ve makrofaj göçü gözleniyor. Bu yangısal (iltihaplanma) tepki hangi bağışıklık basamağına aittir?',
    options: [
      'Doğal (özgül olmayan) bağışıklığın ikinci savunma hattı',
      'Yalnızca B lenfositlerin yürüttüğü ikincil hafıza yanıtı',
      'Yapay pasif bağışıklık',
      'Sadece aşı sonrası oluşan humoral yanıt',
      'Doğal bağışıklığın birinci hattı olan dış fiziksel bariyer',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Deri (1. hat) aşıldığında devreye giren iltihaplanma, fagositoz, doğal katil hücreler ve ateş yükselmesi doğal bağışıklığın 2. savunma hattını oluşturur.',
      'Bu yanıt patojen türüne özgü değildir ve kazanılmış bağışıklıktan çok daha hızlı başlar.',
    ],
  },
  {
    id: 'biyo-t1-k5-q-ek2',
    topicId: 'biyo-t1-k5',
    subtopicTag: 'İmmün Bellek ve Aşı Tasarımı',
    difficulty: 'ileri',
    question:
      'Kızamık aşısı yapılmış bir çocuk 6 yıl sonra kızamık virüsüyle karşılaştığında belirti göstermeden virüsü hızla etkisiz hale getiriyor. Aynı çocuğa kuduz şüpheli köpek ısırması sonrası acil olarak kuduz immünglobülini (serum) ve aşı programı birlikte uygulanıyor. İki uygulamanın mantığını en doğru özetleyen ifade hangisidir?',
    options: [
      'Kızamık aşısı pasif, kuduz serumu aktif bağışıklık sağlamıştır.',
      'Kızamık aşısı hafıza hücreleriyle uzun süreli aktif koruma sağlamış; kuduz serumu ise aşının antikor oluşturacağı ilk kritik günlerde acil pasif koruma desteği vermiştir.',
      'Her iki uygulama da yalnızca doğal bağışıklığın 1. hattını güçlendirmiştir.',
      'Serum uygulaması çocukta ömür boyu kuduz hafıza hücresi üretmiştir.',
      'Kızamık aşısı histamin salınımını tamamen durdurmuştur.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Aşı aktif bağışıklık ve immün bellek oluşturarak yıllar sonra bile hızlı ikincil yanıt verir.',
      'Kuduz gibi acil risklerde serum ilk günler için hazır antikor (pasif bağışıklık) sağlarken eşzamanlı uygulanan aşı vücudun kendi aktif bağışıklığını geliştirmesini başlatır.',
    ],
  },
];

export const BIYO_T1_EK_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t1-exam-q-ek1',
    topicId: 'biyo-t1-k1',
    subtopicTag: 'Bitkisel Tepki Karşılaştırması',
    difficulty: 'orta',
    question:
      'Aşağıdaki bitkisel hareket örneklerinden hangileri uyaranın yönüne bağlı olan tropizma, hangileri uyaranın yönünden bağımsız olan nasti hareketidir?\nI. Asma sülüğünün değdiği çubuğa sarılması\nII. Böcekçil sinekkapan bitkisinin yapraklarını hızla kapatması\nIII. Bitki köklerinin topraktaki suya doğru yönelmesi',
    options: [
      'Tropizma: I, II — Nasti: III',
      'Tropizma: I, III — Nasti: II',
      'Tropizma: II, III — Nasti: I',
      'Tropizma: Yalnız III — Nasti: I, II',
      'Tropizma: Yalnız I — Nasti: II, III',
    ],
    correctIndex: 1,
    solutionSteps: [
      'I (haptotropizma/tigmotropizma) ve III (hidrotropizma) uyaran yönüne bağlı büyüme hareketleridir.',
      'II (sismonasti) ise dokunma yönünden bağımsız hızlı turgor hareketidir.',
    ],
  },
  {
    id: 'biyo-t1-exam-q-ek2',
    topicId: 'biyo-t1-k2',
    subtopicTag: 'Aksiyon Potansiyeli Evreleri',
    difficulty: 'orta',
    question:
      'Bir nöron aksonunda kaydedilen aksiyon potansiyeli grafiğinde zar potansiyelinin +40 mV zirvesinden hızla -70 mV ve ardından kısa süreliğine -80 mV (hiperpolarizasyon) düzeyine inmesinin temel nedeni nedir?',
    options: [
      'Voltaj kapılı Na⁺ kanallarının açık kalıp Na⁺ girişinin sürmesi',
      'Na⁺ kanallarının kapanması ve voltaj kapılı K⁺ kanallarının açılarak K⁺ iyonlarının hücre dışına çıkması',
      'Nörotransmitterlerin akson içine geri alınması',
      'Miyelin kılıfın geçici olarak erimesi',
      'Ca²⁺ iyonlarının hücre çekirdeğine dolması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Repolarizasyon evresinde Na⁺ kanalları kapanır, K⁺ kanalları açılır ve K⁺ çıkışı zar içini yeniden negatif yapar.',
      'K⁺ kanallarının biraz geç kapanması zar potansiyelini geçici olarak -70 mV altına (hiperpolarizasyon) indirir.',
    ],
  },
  {
    id: 'biyo-t1-exam-q-ek3',
    topicId: 'biyo-t1-k4',
    subtopicTag: 'Sinir-Kas-İskelet Bütünlüğü',
    difficulty: 'ileri',
    question:
      'Sıcak bir tencereye yanlışlıkla dokunan bireyin elini çekmesi sürecinde gerçekleşen olayların doğru kronolojik sırası aşağıdakilerden hangisidir?\n1. Motor nöronun kas lifine asetilkolin salgılaması\n2. Derideki termoreseptörlerin uyarılması\n3. Omurilikteki ara nöronun değerlendirme yapması\n4. Sarkoplazmik retikulumdan Ca²⁺ salınıp aktin-miyozin kaymasının başlaması',
    options: [
      '2 → 1 → 3 → 4',
      '2 → 3 → 1 → 4',
      '3 → 2 → 1 → 4',
      '2 → 4 → 3 → 1',
      '1 → 2 → 3 → 4',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Önce derideki reseptör uyarılır (2), duyu nöronu impulsu omurilikteki ara nörona iletir (3).',
      'Ardından motor nöron sinaptik boşluğa asetilkolin salgılar (1) ve kas lifinde Ca²⁺ salınımıyla kasılma başlar (4).',
    ],
  },
  {
    id: 'biyo-t1-exam-q-ek4',
    topicId: 'biyo-t1-k5',
    subtopicTag: 'Antikor Grafiği Deney Analizi',
    difficulty: 'ileri',
    question:
      'Bir fare grubuna 1. günde A aşısı, 30. günde ise hem A antijeni hem de B antijeni veriliyor. 35. günde fare kanında anti-A antikor düzeyi 1000 birim ölçülürken, anti-B antikor düzeyi yalnızca 15 birim ölçülüyor. Bu deney verisi aşağıdakilerden hangisini kesin olarak destekler?',
    options: [
      'B antijeni farelerde hiçbir bağışıklık yanıtı oluşturamaz.',
      'Kazanılmış bağışıklık hafızası antijene özgüdür; A için oluşan bellek hücreleri ikincil yanıtta yüksek antikor üretirken B için henüz birincil yanıt yeni başlamaktadır.',
      'A aşısı doğal bağışıklığın deri bariyerini kalınlaştırmıştır.',
      'Farelerin tüm B lenfositleri 30. günde yok olmuştur.',
      'Anti-A antikorları yalnızca histamin tarafından sentezlenir.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'A antijenine 30. günde verilen yanıt çok hızlı ve yüksek (1000 birim) ikincil bağışıklık yanıtıdır.',
      'B antijeniyle ilk kez karşılaşıldığı için 5. günde (35. gün) henüz düşük düzeyli birincil yanıt gözlenir; bu da immün belleğin antijene özgüllüğünü kanıtlar.',
    ],
  },
];
