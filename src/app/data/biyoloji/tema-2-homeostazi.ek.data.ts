import { ContentBlock, QuizQuestion } from '../../core/models/curriculum.models';

// ============================================================================
// BİYOLOJİ TEMA 2: HOMEOSTAZİ — GENİŞLETME PAKETİ (APPEND-ONLY)
// ============================================================================

export const BIYO_T2_K1_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t2-k1-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Negatif ve Pozitif Geri Bildirim Döngülerinin Karşılaştırılması',
    paragraphs: [
      'Soru: (A) Ortam sıcaklığı 38 °C\'ye çıktığında insan vücudunda deri kılcallarının genişlemesi ve terleme ile sıcaklığın 36,5 °C civarına çekilmesi; (B) Doğum sırasında rahim ağzının gerilmesiyle hipofizden oksitosin salınmasının artması ve oksitosinin rahim kasılmalarını daha da güçlendirmesi. Bu iki mekanizmayı geri bildirim türü ve homeostatik amaç açısından karşılaştırınız.',
      'Çözüm Adım 1 (A — Negatif geri bildirim): Başlangıçtaki sapma (vücut sıcaklığının yükselmesi) ters yönde bir tepkiyle (ısı kaybı) azaltılarak ayar noktasına döndürülür. Kararlı iç dengeyi koruyan temel mekanizma negatif geri bildirimdir.',
      'Çözüm Adım 2 (B — Pozitif geri bildirim): Tepki, ilk uyaranı azaltmak yerine şiddetlendirerek artırır (kasılma → daha çok oksitosin → daha güçlü kasılma). Bu döngü ancak belirgin bir sonlanma olayıyla (bebeğin doğması) kesilir.',
      'Çözüm Adım 3 (Benzer örnekler): Kan şekeri, kan basıncı ve vücut ısısı düzenlemesi negatif geri bildirimdir; kanın pıhtılaşma şelalesi ve doğum kasılmaları pozitif geri bildirim örnekleridir.',
    ],
  },
  {
    id: 'biyo-t2-k1-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Farklı Canlılarda Su Dengesi (Ozmoregülasyon) Modelleri',
    paragraphs: [
      'Soru: Tatlı suda yaşayan paramesyumun kontraktil kofulu ile karasal bir bitkinin yaprak stomaları homeostaziyi hangi ortak ilkeyle ve hangi yapısal farklarla sağlar?',
      'Çözüm Adım 1 (Paramesyum — fazla suyun atılması): Tatlı su paramesyuma göre hipotoniktir; su sürekli ozmozla hücre içine girer. Kontraktil koful ATP harcayarak fazla suyu dışarı pompalar ve hücrenin patlamasını (hemoliz/lizis) önler.',
      'Çözüm Adım 2 (Karasal bitki — su kaybının sınırlandırılması): Karasal bitki aşırı terleme riskiyle karşı karşıyadır. Kuraklıkta bekçi hücreler turgor kaybederek stomaları kapatır ve su dengesini korur.',
      'Çözüm Adım 3 (Ortak homeostazi ilkesi): Her iki canlı da bulunduğu ortamın ozmotik baskısına karşı hücresel su hacmini ve çözünmüş madde derişimini yaşam için uygun aralıkta tutmaya çalışır.',
    ],
  },
  {
    id: 'biyo-t2-k1-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Homeostazi, vücut sıcaklığı ve kan şekeri gibi değerlerin saniyeler boyunca hiç değişmeden tek bir sabit noktada donması demektir.',
        'Yanlış',
        'Homeostazi statik bir donukluk değil, dar bir fizyolojik aralıkta sürekli düzeltilen dinamik bir dengedir.',
      ],
      [
        '2',
        'Negatif geri bildirim, ayar noktasından sapan değişkeni zıt yönde müdahaleyle normale döndürür.',
        'Doğru',
        'Vücut ısısı, kan şekeri ve kan pH düzenlemesi negatif geri bildirimle işler.',
      ],
      [
        '3',
        'Pozitif geri bildirim mekanizmaları insan vücudunda yalnızca hastalık durumlarında görülür.',
        'Yanlış',
        'Doğumda oksitosin artışı ve damar yaralanmasında kan pıhtılaşması sağlıklı pozitif geri bildirim süreçleridir.',
      ],
      [
        '4',
        'Tatlı su paramesyumu tuzlu (hipertonik) bir ortama konulduğunda kontraktil kofulun çalışma hızı artar.',
        'Yanlış',
        'Hipertonik ortamda hücreye su girişi azalır/durur; dolayısıyla kontraktil koful aktivitesi yavaşlar veya durur.',
      ],
      [
        '5',
        'Homeostatik bir kontrol döngüsü algılayıcı (reseptör), kontrol merkezi ve uygulayıcı (efektör) olmak üzere üç temel bileşenden oluşur.',
        'Doğru',
        'Örneğin termoregülasyonda termoreseptör → hipotalamus → ter bezleri/damarlar/iskelet kasları birlikte çalışır.',
      ],
    ],
    caption: 'Homeostazi, geri bildirim ve canlılarda su dengesi temel kavram taraması.',
  },
];

export const BIYO_T2_K2_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t2-k2-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Hipotalamus-Hipofiz-Tiroid Ekseni Geri Bildirim Analizi',
    paragraphs: [
      'Soru: Beslenmesinde uzun süre iyot eksikliği yaşayan bir bireyin tiroid bezi yeterli tiroksin hormonu üretememektedir. Bu bireyin kanındaki TSH (tiroid uyarıcı hormon) düzeyi nasıl değişir ve neden guatr (tiroid bezi büyümesi) gelişir?',
      'Çözüm Adım 1 (Normal negatif geri bildirim): Normalde kandaki tiroksin yükseldiğinde hipotalamus (TRH) ve ön hipofizi (TSH) baskılayarak fazla hormon üretimini durdurur.',
      'Çözüm Adım 2 (İyot eksikliğinde döngünün kırılması): İyot olmadan tiroksin sentezlenemediği için kanda tiroksin düşük kalır ve hipofiz üzerindeki negatif geri bildirim baskısı ortadan kalkar.',
      'Çözüm Adım 3 (TSH yükselmesi ve guatr): Ön hipofiz sürekli yüksek miktarda TSH salgılar. Aşırı TSH uyarısına maruz kalan tiroid bezi hücreleri çoğalıp büyüyerek basit guatr tablosunu oluşturur.',
    ],
  },
  {
    id: 'biyo-t2-k2-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Kan Şekeri ve Kan Kalsiyumunda Antagonist Hormon Çiftleri',
    paragraphs: [
      'Soru: Uzun süre aç kalan bir bireyde kan glikozu düşmeye başladığında ve süt-peynir alımı azalıp kan kalsiyumu düştüğünde devreye giren hormonları hedef organlarıyla birlikte belirtiniz.',
      'Çözüm Adım 1 (Açlıkta kan şekeri dengesi): Pankreasın Langerhans adacıklarından salgılanan glukagon hormonu karaciğerdeki glikojen depolarının glikoza parçalanmasını (glikojenoliz) uyararak kan şekerini normal aralığa çıkarır.',
      'Çözüm Adım 2 (Kan kalsiyumu düştüğünde): Paratiroid bezinden salgılanan parathormon (PTH), kemiklerden kana Ca²⁺ geçişini, böbreklerden Ca²⁺ geri emilimini ve D vitamini aracılığıyla bağırsaklardan Ca²⁺ emilimini artırır.',
      'Çözüm Adım 3 (Zıt çiftlerin özeti): Kan şekerinde insülin-glukagon, kan kalsiyumunda ise kalsitonin-parathormon birbirine zıt (antagonist) çalışarak homeostaziyi korur.',
    ],
  },
  {
    id: 'biyo-t2-k2-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Hormonlar kan dolaşımıyla tüm vücuda taşındığı için vücuttaki her hücrede aynı tepkiyi başlatır.',
        'Yanlış',
        'Bir hormon yalnızca yüzeyinde veya içinde kendisine özgü reseptör bulunan hedef hücreleri etkiler.',
      ],
      [
        '2',
        'Sempatik sinir sistemi tehlike veya stres anında kalp atımını ve soluk alışını hızlandırırken sindirim etkinliğini yavaşlatır.',
        'Doğru',
        'Parasempatik sistem ise dinlenme ve sindirim (rest and digest) süreçlerini baskın hale getirir.',
      ],
      [
        '3',
        'İnsülin hormonu karaciğer ve kas hücrelerinin kandan glikoz alıp glikojen olarak depolamasını uyarır.',
        'Doğru',
        'Böylece tokluk sonrası yükselen kan şekeri normal aralığa (70–100 mg/dL) indirilir.',
      ],
      [
        '4',
        'ADH (antidiüretik hormon) böbreklerden suyun geri emilimini azaltarak bol ve seyreltik idrar oluşmasını sağlar.',
        'Yanlış',
        'ADH su geri emilimini artırır; eksikliğinde şekersiz diyabet (bol seyreltik idrar) gelişir.',
      ],
      [
        '5',
        'Sinirsel düzenleme hızlı ve kısa süreli iken, endokrin (hormonal) düzenleme görece yavaş başlar ancak etkisi daha uzun sürer.',
        'Doğru',
        'Hipotalamus bu iki sistemi birbirine bağlayan ana köprü merkezidir.',
      ],
    ],
    caption: 'Sinir-endokrin eş güdümü ve hormon geri bildirimi hızlı kontrol listesi.',
  },
];

export const BIYO_T2_K3_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t2-k3-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Starling Hipotezi ve Ödem Oluşumu Mekanizması',
    paragraphs: [
      'Soru: Bir kılcal damarın atardamar ucunda kan basıncı 40 mmHg, toplardamar ucunda 15 mmHg ve damar boyunca kan protein ozmotik basıncı (POB) sabit 25 mmHg\'dir. (A) İki uçta net sıvı hareketinin yönünü hesaplayınız. (B) Uzun süreli protein yetersizliğinde POB 15 mmHg\'ye düşerse dokuda neden ödem oluşur?',
      'Çözüm Adım 1 (Normal atardamar ucu — süzülme): Net basınç = 40 - 25 = +15 mmHg (damar dışına). Su, glikoz, amino asit ve O₂ kılcal damardan doku sıvısına geçer.',
      'Çözüm Adım 2 (Normal toplardamar ucu — geri emilim): Net basınç = 15 - 25 = -10 mmHg (damar içine). Atık maddeler, CO₂ ve suyun büyük bölümü tekrar kana döner; arta kalan az miktar sıvıyı lenf kılcalları toplar.',
      'Çözüm Adım 3 (Düşük protein ozmotik basıncı): POB 15 mmHg\'ye düştüğünde atardamar ucunda çıkış basıncı 25 mmHg\'ye yükselir, toplardamar ucunda ise geri emilim net basıncı 15 - 15 = 0 mmHg\'ye iner. Sıvı kana geri dönemediğinden doku aralığında birikir ve ödem gelişir.',
    ],
  },
  {
    id: 'biyo-t2-k3-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Damar Türlerinin Toplam Kesit Alanı ve Kan Akış Hızı İlişkisi',
    paragraphs: [
      'Soru: Aortta kan akış hızı oldukça yüksekken, kılcal damarlara gelindiğinde akış hızı neden en düşük düzeyine iner ve bu durumun homeostaziye katkısı nedir?',
      'Çözüm Adım 1 (Toplam kesit alanı etkisi): Tek bir kılcal damar çok ince olsa da vücuttaki milyarlarca kılcal damarın toplam kesit alanı aortun toplam kesit alanından yüzlerce kat büyüktür.',
      'Çözüm Adım 2 (Süreklilik ilkesi): Toplam kesit alanı arttıkça akış hızı ters orantılı olarak düşer (en yavaş akış kılcal damarlarda, ardından toplardamarlarda yeniden hızlanır).',
      'Çözüm Adım 3 (Fizyolojik avantaj): Kanın kılcal damarlardan yavaş akması, tek katlı endotel boyunca doku hücreleriyle O₂, CO₂, besin ve atık alışverişi için yeterli süre tanır.',
    ],
  },
  {
    id: 'biyo-t2-k3-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Tüm atardamarlar oksijence zengin (temiz) kan, tüm toplardamarlar oksijence fakir (kirli) kan taşır.',
        'Yanlış',
        'Akciğer atardamarı CO₂\'ce zengin, akciğer toplardamarı ise O₂\'ce zengin kan taşır.',
      ],
      [
        '2',
        'Kılcal damar boyunca kan basıncı atardamar ucundan toplardamar ucuna doğru azalırken kan protein ozmotik basıncı yaklaşık sabit kalır.',
        'Doğru',
        'Büyük plazma proteinleri (albümin vb.) damar dışına çıkamadığı için ozmotik basınç sabit kalır.',
      ],
      [
        '3',
        'Kan basıncının en yüksek olduğu damar atardamar, kan akış hızının en yavaş olduğu damar ise kılcal damardır.',
        'Doğru',
        'Kılcal damarların toplam kesit alanı en geniş olduğu için akış hızı minimumdur.',
      ],
      [
        '4',
        'Lenf damarlarının tıkanması doku sıvısının fazlasının dolaşıma geri dönmesini engellediği için ödem oluşturur.',
        'Doğru',
        'Lenf sistemi doku sıvısı dengesi, yağ emilimi ve bağışıklıkta görev alır.',
      ],
      [
        '5',
        'Kalbin sol karıncığı kanı yalnızca akciğerlere pompaladığı için duvarı sağ karıncıktan daha incedir.',
        'Yanlış',
        'Sol karıncık kanı aortla tüm vücuda yüksek basınçla pompaladığından kas duvarı sağ karıncıktan belirgin biçimde kalındır.',
      ],
    ],
    caption: 'Dolaşım sistemi, Starling hipotezi ve ödem kavram kontrol listesi.',
  },
];

export const BIYO_T2_K4_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t2-k4-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Egzersizde CO₂ Artışı, Kan pH Dengesi ve Bohr Etkisi',
    paragraphs: [
      'Soru: Hızlı tempoda koşan bir sporcunun kas dokularında yoğun hücresel solunum sonucu CO₂ üretimi artmaktadır. Bu artış (1) kan pH\'ını, (2) omurilik soğanındaki solunum merkezini ve (3) hemoglobinin oksijeni bırakma eğilimini (Bohr etkisi) nasıl etkiler?',
      'Çözüm Adım 1 (Bikarbonat tampon tepkimesi): Dokudan kana geçen CO₂, alyuvarlarda karbonik anhidraz enzimiyle suyla birleşir: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Serbest H⁺ artışı kan pH\'ını hafifçe düşürür (asitliğe kaydırır).',
      'Çözüm Adım 2 (Solunum hızının düzenlenmesi): Kandaki düşük pH ve yüksek CO₂, omurilik soğanı ve damar kemoreseptörlerini uyarır. Diyafram ve kaburga kaslarına giden sinyaller sıklaşarak soluk alıp verme hızlanır ve fazla CO₂ akciğerlerden atılır.',
      'Çözüm Adım 3 (Bohr etkisi): Aktif kas kılcallarında pH\'ın düşmesi hemoglobinin oksijene ilgisini azaltır. Böylece oksihemoglobin (HbO₂) oksijeni tam da en çok ihtiyaç duyulan çalışan kas dokularına daha kolay bırakır.',
    ],
  },
  {
    id: 'biyo-t2-k4-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Yüksek Rakıma Uyum (Aklimatizasyon) Süreci',
    paragraphs: [
      'Soru: Deniz seviyesinde yaşayan bir dağcı 3500 metre rakımlı bir kampa çıktığında ilk günlerde soluk alışının hızlandığı, 2–3 hafta sonunda ise kanındaki alyuvar (eritrosit) sayısının belirgin biçimde arttığı görülüyor. Bu iki aşamalı homeostatik uyumu açıklayınız.',
      'Çözüm Adım 1 (Kısa vadeli tepki): Yüksek rakımda atmosfer basıncı ve oksijenin kısmi basıncı düşüktür. Kısa vadede solunum hızı ve kalp atım sayısı artarak alveol havalanması ve doku oksijenlenmesi desteklenir.',
      'Çözüm Adım 2 (Uzun vadeli hormonal tepki): Dokulara ulaşan oksijenin azalması (hipoksi), böbreklerden eritropoietin (EPO) hormonu salgılanmasını uyarır.',
      'Çözüm Adım 3 (Taşıma kapasitesinin artması): Eritropoietin kırmızı kemik iliğini uyararak yeni alyuvar üretimini hızlandırır; böylece birim hacim kanın O₂ taşıma kapasitesi yükselerek yeni rakıma uyum sağlanır.',
    ],
  },
  {
    id: 'biyo-t2-k4-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Sağlıklı bir insanda solunum hızını belirleyen en güçlü birincil uyaran kandaki oksijenin hafifçe azalmasıdır.',
        'Yanlış',
        'Solunum merkezini en duyarlı biçimde uyaran faktör kandaki CO₂ artışı ve buna bağlı pH (H⁺) düşüşüdür.',
      ],
      [
        '2',
        'Kanda taşınan CO₂ gazının en büyük bölümü (%70\'e yakını) kan plazmasında bikarbonat iyonu (HCO₃⁻) biçiminde taşınır.',
        'Doğru',
        'Oksijenin ise yaklaşık %98\'i alyuvarlardaki hemoglobine bağlanarak oksihemoglobin (HbO₂) halinde taşınır.',
      ],
      [
        '3',
        'Soluk alma sırasında diyafram kası kubbeleşerek gevşer ve göğüs boşluğu hacmi küçülür.',
        'Yanlış',
        'Soluk almada diyafram kasılarak düzleşir, göğüs hacmi artar, iç basınç düşer ve hava akciğerlere dolar.',
      ],
      [
        '4',
        'Alveol yüzeyindeki sürfaktan maddesi yüzey gerilimini azaltarak alveollerin soluk verirken sönüp yapışmasını engeller.',
        'Doğru',
        'Ayrıca nemli alveol yüzeyi gaz difüzyonunu kolaylaştırır.',
      ],
      [
        '5',
        'Bohr etkisine göre aktif dokularda kan pH\'ı düştüğünde hemoglobin oksijeni dokulara daha kolay bırakır.',
        'Doğru',
        'Bu sayede metabolizması hızlı çalışan dokular öncelikli olarak oksijenlenir.',
      ],
    ],
    caption: 'Solunum mekaniği, gaz taşınımı ve kan pH dengesi kavram taraması.',
  },
];

export const BIYO_T2_K5_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t2-k5-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Nefron Bölümleri Boyunca Madde Değişimi Tablosu Analizi',
    paragraphs: [
      'Soru: Sağlıklı bir bireyin nefronunda (1) glomerulus süzüntüsü (Bowman kapsülü), (2) proksimal tüp sonu ve (3) toplama kanalı (idrar) örnekleri inceleniyor. Glikoz, büyük plazma proteinleri, su ve ürenin bu üç noktadaki durumunu açıklayınız.',
      'Çözüm Adım 1 (Plazma proteinleri ve kan hücreleri): Sağlıklı bir insanda büyük plazma proteinleri ve alyuvarlar glomerulustan Bowman kapsülüne süzülmez; dolayısıyla üç bölgede de süzüntü/idrar içinde bulunmaz.',
      'Çözüm Adım 2 (Glikoz ve amino asitler): Bowman kapsülüne kan plazmasıyla aynı derişimde süzülür; ancak sağlıklı kişide proksimal tüpte %100\'ü aktif taşıma ve kolaylaştırılmış difüzyonla geri emilir. İdrarda glikoz sıfırdır.',
      'Çözüm Adım 3 (Su ve üre): Suyun yaklaşık %99\'u nefron boyunca (özellikle proksimal tüp, inen Henle kolu ve ADH etkisindeki distal/toplama kanalı) geri emilir. Ürenin ise yaklaşık %50\'si geri emilirken suyun çok daha fazlası geri emildiği için idrardaki üre derişimi süzüntüye göre çok yüksektir.',
    ],
  },
  {
    id: 'biyo-t2-k5-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Tuzlu Yemek ve Susuzlukta ADH - Aldosteron İlişkisi',
    paragraphs: [
      'Soru: Sıcak bir günde çok tuzlu yiyecekler tüketen ve uzun süre su içemeyen bir bireyde kan ozmotik basıncı, hipofizden ADH salınımı, böbreküstü bezinden aldosteron salınımı ve oluşan idrarın özellikleri nasıl değişir?',
      'Çözüm Adım 1 (Ozmotik basınç ve ADH): Su kaybı ve yüksek tuz alımı kanın ozmotik basıncını yükseltir. Hipotalamustaki ozmoreseptörler uyarılır, arka hipofizden yoğun ADH salgılanır; toplama kanalları suya geçirgenleşir ve su geri emilir.',
      'Çözüm Adım 2 (Aldosteron düzeyi): Kanda zaten fazla Na⁺ bulunduğu için böbreküstü bezi kabuğundan salgılanan ve Na⁺ geri emilimini artıran aldosteron hormonu baskılanır (azalır); böylece fazla tuzun idrarla atılması kolaylaşır.',
      'Çözüm Adım 3 (İdrar sonucu): Bireyde az hacimli, koyu renkli ve derişik (hipertonik) idrar oluşur; aynı zamanda hipotalamus susama merkezini uyararak su içme davranışını tetikler.',
    ],
  },
  {
    id: 'biyo-t2-k5-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Glomerulustan Bowman kapsülüne gerçekleşen süzülme işlemi ATP harcanarak yapılan aktif bir taşımadır.',
        'Yanlış',
        'Süzülme, glomerulustaki yüksek kan basıncıyla gerçekleşen pasif (ATP harcanmayan) bir olaydır.',
      ],
      [
        '2',
        'Sağlıklı bir bireyde Bowman kapsülüne geçen glikoz ve amino asitlerin tamamı proksimal tüpten geri emilir.',
        'Doğru',
        'İdrarda glikoz görülmesi genellikle kan şekerinin eşik değeri aştığı kontrolsüz diyabet belirtisidir.',
      ],
      [
        '3',
        'Henle kulpunun inen kolu suya geçirgen iken çıkan kolu suya geçirgen değildir ve tuz (NaCl) geri emilimi yapar.',
        'Doğru',
        'Bu ters akım düzeni böbrek öz bölgesinde yüksek ozmotik yoğunluk oluşturarak idrarın yoğunlaştırılmasını sağlar.',
      ],
      [
        '4',
        'İlaç kalıntıları, boyar maddeler, fazla H⁺ ve NH₃ gibi bazı maddeler kılcallardan nefron kanallarına salgılama (sekresyon) yoluyla aktif olarak verilir.',
        'Doğru',
        'Salgılama özellikle kan pH dengesinin korunmasında ve toksik metabolitlerin atılmasında kritiktir.',
      ],
      [
        '5',
        'Böbrek toplardamarındaki üre derişimi, böbrek atardamarındaki üre derişiminden her zaman daha yüksektir.',
        'Yanlış',
        'Ürenin yaklaşık yarısı idrarla atıldığı için böbrekten çıkan toplardamarda üre derişimi atardamardan daha düşüktür.',
      ],
    ],
    caption: 'Nefron fizyolojisi, süzülme-geri emilim-salgılama ve ozmoregülasyon taraması.',
  },
];

export const BIYO_T2_K6_EK_BLOCKS: ContentBlock[] = [
  {
    id: 'biyo-t2-k6-ex-ek1',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 1: Maraton Koşusunda 5 Sistemin Eş Güdümlü Orkestrası',
    paragraphs: [
      'Soru: 28 °C sıcaklıkta 1 saat koşan bir sporcuda Sinir, Endokrin, Dolaşım, Solunum ve Boşaltım sistemlerinin iç dengeyi (sıcaklık, O₂/CO₂, kan şekeri, su) korumak için nasıl iş birliği yaptığını adım adım özetleyiniz.',
      'Çözüm Adım 1 (Sinir ve Endokrin): Hipotalamus vücut ısısındaki artışı ve su kaybını algılar; sempatik sinirler aktive olur. Adrenalin ve glukagon artarak karaciğerden kana glikoz salar; arka hipofizden ADH salgılanır.',
      'Çözüm Adım 2 (Dolaşım ve Solunum): Kalp atım hızı ve atım hacmi yükselir; kan akışı sindirim organlarından çalışan iskelet kaslarına ve ısı atımı için deri kılcallarına yönlendirilir. Artan CO₂ omurilik soğanını uyararak solunum hızını ve derinliğini artırır.',
      'Çözüm Adım 3 (Boşaltım ve Su Korunumu): Terlemeyle su kaybedildiği için artan ADH böbrek toplama kanallarından su geri emilimini maksimuma çıkarır; idrar üretimi azaltılarak kan hacmi ve tansiyon korunur.',
    ],
  },
  {
    id: 'biyo-t2-k6-ex-ek2',
    type: 'text',
    title: 'Adım Adım Çözümlü Örnek 2: Homeostazi Bozukluklarında Sistemler Arası Zincirleme Etki',
    paragraphs: [
      'Soru: İleri evre kronik böbrek yetmezliği gelişen bir hastada yalnızca idrar çıkışı değil, kan basıncı, kan pH\'ı ve alyuvar sayısı da olumsuz etkilenir. Bu üç sistemler arası bağlantıyı biyolojik gerekçeleriyle açıklayınız.',
      'Çözüm Adım 1 (Kan basıncı / Hipertansiyon): Böbrekler fazla su ve Na⁺ iyonlarını atamadığında kan hacmi artar; ayrıca böbrek kaynaklı damar daraltıcı düzenlemeler bozulduğundan tansiyon yükselir.',
      'Çözüm Adım 2 (Kan pH\'ı / Metabolik asidoz): Nefronlar fazla H⁺ iyonunu salgılayıp HCO₃⁻ geri emilimini yeterince yapamadığından kan asitliğe kayar; solunum sistemi bunu telafi etmek için hızlanır.',
      'Çözüm Adım 3 (Anemi / Kansızlık): Sağlıklı böbrekler kemik iliğini uyaran eritropoietin (EPO) hormonunu üretir. Böbrek hasarında EPO azaldığı için alyuvar üretimi düşer ve kansızlık ortaya çıkar. Hemodiyaliz bu hastalarda yapay süzme desteği sağlar.',
    ],
  },
  {
    id: 'biyo-t2-k6-dy-ek1',
    type: 'table',
    title: 'Hızlı Doğru / Yanlış Kontrolü (5 Madde)',
    headers: ['No', 'İfade (Kavram Yanılgısı Testi)', 'Durum', 'Kısa Gerekçe'],
    rows: [
      [
        '1',
        'Tip-1 diyabette pankreas beta hücreleri yeterli insülin üretemezken, Tip-2 diyabette temel sorun genellikle hedef hücrelerde insülin direnci gelişmesidir.',
        'Doğru',
        'Her iki durumda da kontrolsüz yüksek kan şekeri böbrek, damar ve sinir dokularına zarar verebilir.',
      ],
      [
        '2',
        'KOAH gibi solunum hastalıklarında CO₂ yeterince atılamadığı için kan pH\'ı yükselerek aşırı bazik hale gelir.',
        'Yanlış',
        'CO₂ birikimi H₂CO₃ ve H⁺ artışına yol açarak kan pH\'ını düşürür (solunumsal asidoz).',
      ],
      [
        '3',
        'Hemodiyaliz cihazı, böbrek yetmezliği olan hastanın kanındaki üre ve fazla elektrolitleri yarı geçirgen zar üzerinden difüzyonla temizler.',
        'Doğru',
        'Diyaliz sıvısında glikoz gibi gerekli maddeler normal kan düzeyinde tutularak hastanın faydalı maddeleri kaybetmesi önlenir.',
      ],
      [
        '4',
        'Uzun süreli kontrolsüz hipertansiyon hem kalbin iş yükünü artırır hem de böbrek glomerulus kılcallarına zarar verebilir.',
        'Doğru',
        'Dolaşım ve boşaltım sistemleri kan basıncı üzerinden karşılıklı bağımlıdır.',
      ],
      [
        '5',
        'İnsan vücudunda bir sistemde ortaya çıkan homeostazi bozukluğu yalnızca o organla sınırlı kalır, diğer sistemleri etkilemez.',
        'Yanlış',
        'Tüm organ sistemleri kan dolaşımı, hormonlar ve sinir ağıyla birbirine bağlı bir orkestra gibi çalışır.',
      ],
    ],
    caption: 'Sistemler arası eş güdüm ve homeostazi bozuklukları hızlı kontrol listesi.',
  },
];

export const BIYO_T2_K1_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t2-k1-q-ek1',
    topicId: 'biyo-t2-k1',
    subtopicTag: 'Homeostazi Bileşenleri',
    difficulty: 'temel',
    question:
      'İnsan vücudunun soğuk bir odaya girdiğinde titreme ve deri kılcallarının daralması yoluyla vücut sıcaklığını 36,5 °C civarında tutmasında "kontrol merkezi" görevini hangi yapı üstlenir?',
    options: ['Beyincik', 'Hipotalamus', 'Pankreas', 'Böbrek üstü bezi', 'Alveol epiteli'],
    correctIndex: 1,
    solutionSteps: [
      'Derideki ve iç organlardaki termoreseptörlerden gelen sıcaklık verileri hipotalamustaki termostat merkezinde değerlendirilir.',
      'Hipotalamus soğukta titreme ve damar büzülmesini, sıcakta terleme ve damar genişlemesini başlatır.',
    ],
  },
  {
    id: 'biyo-t2-k1-q-ek2',
    topicId: 'biyo-t2-k1',
    subtopicTag: 'Pozitif vs Negatif Geri Bildirim',
    difficulty: 'orta',
    question:
      'Aşağıdaki fizyolojik olaylardan hangisi bir negatif geri bildirim örneği DEĞİLDİR?',
    options: [
      'Yemek sonrası yükselen kan şekerinin insülin salınımıyla normale indirilmesi',
      'Kandaki tiroksin artınca ön hipofizden TSH salgısının baskılanması',
      'Damar yırtıldığında biriken trombositlerin kimyasal sinyallerle bölgeye daha fazla trombosit çekerek pıhtılaşmayı hızlandırması',
      'Egzersizde artan CO₂\'nin solunum hızını artırarak kan pH\'ını normale çekmesi',
      'Sıcak havada terleme ile yükselen vücut ısısının düşürülmesi',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Trombositlerin birbirini çağırarak pıhtılaşma tepkisini giderek büyütmesi, yara kapanana kadar süren bir pozitif geri bildirim döngüsüdür.',
      'Diğer dört seçenek sapmayı ters yönde düzelten negatif geri bildirim örnekleridir.',
    ],
  },
  {
    id: 'biyo-t2-k1-q-ek3',
    topicId: 'biyo-t2-k1',
    subtopicTag: 'Kontraktil Koful Ozmoregülasyonu',
    difficulty: 'orta',
    question:
      'Tatlı suda yaşayan bir paramesyum, sırasıyla (I) saf su, (II) kendi sitoplazmasıyla izotonik çözelti ve (III) %5\'lik tuzlu su ortamlarına konulduğunda kontraktil kofulunun birim zamandaki kasılma sıklığının büyükten küçüğe sıralanışı nasıl olur?',
    options: ['I > II > III', 'III > II > I', 'II > I > III', 'I = II = III', 'III > I > II'],
    correctIndex: 0,
    solutionSteps: [
      'Ortam ne kadar hipotonik (seyreltik) ise hücre içine ozmozla giren su miktarı o kadar artar ve kontraktil koful o kadar sık çalışır.',
      'Saf suda (I) en yüksek, izotonikte (II) çok düşük, hipertonik tuzlu suda (III) ise hücre su kaybettiği için en düşük/sıfır olur.',
    ],
  },
  {
    id: 'biyo-t2-k1-q-ek4',
    topicId: 'biyo-t2-k1',
    subtopicTag: 'Termoregülasyon Grafik Yorumu',
    difficulty: 'ileri',
    question:
      'Çevre sıcaklığı 5 °C\'den 35 °C\'ye çıkarılırken bir memeli (sıcakkanlı/endoterm) ile bir kertenkelenin (soğukkanlı/ektoterm) iç vücut sıcaklığı ve metabolizma hızı izleniyor. Ortam sıcaklığı 5 °C\'ye düştüğünde memelide metabolizma hızının artmasına karşılık kertenkelede düşmesinin temel nedeni nedir?',
    options: [
      'Memelilerin soğukta iç sıcaklığını korumak için hücresel solunum ve titreme yoluyla ısı üretmesi, kertenkelenin ise vücut ısısının çevreyle birlikte düşerek enzim hızının yavaşlaması',
      'Kertenkelenin yalnızca pozitif geri bildirimle çalışması',
      'Memelilerde enzimlerin 5 °C\'de en hızlı çalışması',
      'Kertenkelenin soğukta aşırı terleme yapması',
      'Memelilerde hipotalamus bulunmaması',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Endoterm (sıcakkanlı) memeliler soğuk ortamda 36–37 °C iç sıcaklığı sabit tutabilmek için yakıt tüketimini ve metabolizma hızını artırır.',
      'Ektoterm kertenkelede ise vücut sıcaklığı ortamla paralel düştüğü için biyokimyasal tepkime hızı ve metabolizma yavaşlar.',
    ],
  },
];

export const BIYO_T2_K2_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t2-k2-q-ek1',
    topicId: 'biyo-t2-k2',
    subtopicTag: 'Kalsiyum Dengesi Hormonları',
    difficulty: 'orta',
    question:
      'Kan kalsiyum (Ca²⁺) düzeyi normal sınırın üzerine çıktığında tiroid bezinden salgılanarak fazla kalsiyumun kemiklere geçişini ve böbreklerden atılımını artıran hormon aşağıdakilerden hangisidir?',
    options: ['Parathormon', 'Kalsitonin', 'Glukagon', 'Aldosteron', 'Oksitosin'],
    correctIndex: 1,
    solutionSteps: [
      'Kalsitonin yüksek kan Ca²⁺ düzeyini düşürerek kemiklerde depolanmasını teşvik eder.',
      'Parathormon ise bunun zıddı olarak düşük kan Ca²⁺ düzeyini yükseltir.',
    ],
  },
  {
    id: 'biyo-t2-k2-q-ek2',
    topicId: 'biyo-t2-k2',
    subtopicTag: 'Endokrin Geri Bildirim Vaka Analizi',
    difficulty: 'ileri',
    question:
      'Bir hastanın kan tahlilinde TSH değeri normalin çok ALTINDA, serbest tiroksin (T4) değeri ise normalin çok ÜSTÜNDE ölçülüyor ve hastada çarpıntı, kilo kaybı, sıcağa tahammülsüzlük görülüyor. Bu tablonun en olası endokrin açıklaması nedir?',
    options: [
      'Ön hipofizin aşırı TSH üretmesi sonucu tiroidin uyarılması',
      'Tiroid bezinin kendi kendine aşırı tiroksin üretmesi (hipertiroidi) ve yüksek tiroksinin negatif geri bildirimle hipofizden TSH salgısını baskılaması',
      'İyot eksikliğine bağlı tiroksin yetersizliği',
      'Pankreasın aşırı insülin salgılaması',
      'Arka hipofizde ADH eksikliği',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Tiroid bezi otonom olarak fazla tiroksin ürettiğinde metabolizma hızlanır (çarpıntı, kilo kaybı).',
      'Kandaki yüksek tiroksin hipofize negatif geri bildirim uygulayarak TSH düzeyini çok düşük değerlere bastırır.',
    ],
  },
];

export const BIYO_T2_K3_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t2-k3-q-ek1',
    topicId: 'biyo-t2-k3',
    subtopicTag: 'Ödem Nedenleri',
    difficulty: 'orta',
    question:
      'Aşağıdaki durumlardan hangisi kılcal damarlardan doku sıvısına net sıvı çıkışını artırarak dokularda ödem oluşmasına neden OLMAZ?',
    options: [
      'Kılcal damar kan basıncının normalin üzerine çıkması (hipertansiyon)',
      'Kan plazma proteinlerinin (albümin) karaciğer yetmezliği sonucu azalması',
      'Alerji veya iltihaplanmada histamin etkisiyle kılcal geçirgenliğin artması',
      'Lenf kılcallarının tıkanması',
      'Kan plazma protein ozmotik basıncının normalden biraz daha yüksek olması',
    ],
    correctIndex: 4,
    solutionSteps: [
      'Kan protein ozmotik basıncının yüksek olması suyu damar içine doğru çeker, dolayısıyla ödemi artırıcı değil azaltıcı yönde etki eder.',
      'Diğer dört durum doku sıvısı birikimine (ödeme) yol açan temel mekanizmalardır.',
    ],
  },
  {
    id: 'biyo-t2-k3-q-ek2',
    topicId: 'biyo-t2-k3',
    subtopicTag: 'Damar Basınç-Hız-Alan Grafiği',
    difficulty: 'ileri',
    question:
      'Büyük kan dolaşımında kan sırasıyla Aort (atardamar) → Kılcal damarlar → Ana toplardamar boyunca akarken üç fiziksel büyüklük ölçülüyor:\nX: Atardamardan toplardamara doğru sürekli azalır.\nY: Kılcal damarlarda en düşük, atardamarda en yüksek, toplardamarda orta düzeydedir.\nZ: Kılcal damarlarda en yüksek değerine ulaşır.\nX, Y ve Z sırasıyla hangi büyüklüklerdir?',
    options: [
      'X: Kan akış hızı, Y: Kan basıncı, Z: Toplam kesit alanı',
      'X: Kan basıncı, Y: Kan akış hızı, Z: Toplam kesit alanı',
      'X: Toplam kesit alanı, Y: Kan basıncı, Z: Kan akış hızı',
      'X: Kan protein ozmotik basıncı, Y: Toplam kesit alanı, Z: Kan basıncı',
      'X: Kan basıncı, Y: Toplam kesit alanı, Z: Kan akış hızı',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Kan basıncı (X) sürtünme ve dallanma nedeniyle atardamar → kılcal → toplardamar boyunca sürekli düşer.',
      'Toplam kesit alanı (Z) kılcal damarlarda zirve yapar; buna ters orantılı olan kan akış hızı (Y) kılcal damarlarda en düşüktür.',
    ],
  },
];

export const BIYO_T2_K4_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t2-k4-q-ek1',
    topicId: 'biyo-t2-k4',
    subtopicTag: 'CO₂ Taşınım Tepkimeleri',
    difficulty: 'orta',
    question:
      'Doku kılcallarında alyuvar içine giren CO₂ gazının karbonik asit üzerinden HCO₃⁻ iyonuna dönüştürülmesi ve akciğer kılcallarında bu tepkimenin tersine dönerek CO₂\'nin serbest bırakılması hangi enzim tarafından hızlandırılır?',
    options: ['Amilaz', 'Karbonik anhidraz', 'Lipaz', 'Pepsin', 'Katalaz'],
    correctIndex: 1,
    solutionSteps: [
      'Alyuvarlarda bulunan karbonik anhidraz enzimi CO₂ + H₂O ⇌ H₂CO₃ tepkimesini her iki yönde (dokuda ileri, akciğerde geri) milyonlarca kat hızlandırır.',
      'Böylece CO₂ kanda etkin biçimde taşınır ve akciğerden hızla uzaklaştırılır.',
    ],
  },
  {
    id: 'biyo-t2-k4-q-ek2',
    topicId: 'biyo-t2-k4',
    subtopicTag: 'Hiperventilasyon ve Kan pH',
    difficulty: 'ileri',
    question:
      'Panik atak sırasında çok hızlı ve derin nefes alıp veren (hiperventilasyon) bir bireyde akciğerlerden aşırı miktarda CO₂ atılır. Bu durumun kan pH\'ı üzerindeki doğrudan etkisi nedir?',
    options: [
      'CO₂ azaldığı için H₂CO₃ ve H⁺ derişimi düşer; kan pH\'ı normalin üzerine çıkar (solunumsal alkaloz).',
      'Kan pH\'ı 7,0\'ın altına inerek şiddetli asidoz oluşturur.',
      'Hemoglobin tüm oksijeni bırakır ve dokulara hiç oksijen taşınmaz.',
      'Kandaki üre derişimi anında iki katına çıkar.',
      'Kan pH\'ı kesinlikle etkilenmez.',
    ],
    correctIndex: 0,
    solutionSteps: [
      'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ dengesinden aşırı CO₂ çekildiğinde denge sola kayar ve H⁺ iyonu derişimi azalır.',
      'H⁺ azalması pH\'ın yükselmesine (alkaloza) yol açar; sakin ve yavaş solunum pH\'ı tekrar 7,40 civarına getirir.',
    ],
  },
];

export const BIYO_T2_K5_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t2-k5-q-ek1',
    topicId: 'biyo-t2-k5',
    subtopicTag: 'Nefron Bölümleri ve Görevleri',
    difficulty: 'orta',
    question:
      'Sağlıklı bir insanın böbrek nefronunda aşağıda verilen yapı — gerçekleşen olay eşleştirmelerinden hangisi yanlıştır?',
    options: [
      'Glomerulus → Bowman kapsülü: Yüksek kan basıncıyla süzülme',
      'Proksimal tüp: Glikoz ve amino asitlerin tamamının geri emilimi',
      'Henle kulpu inen kolu: Suyun ozmozla geri emilimi',
      'Distal tüp ve toplama kanalı: ADH ve aldosteron kontrolünde son su/tuz ayarlaması',
      'Bowman kapsülü: Büyük plazma proteinlerinin aktif taşımayla idrara salgılanması',
    ],
    correctIndex: 4,
    solutionSteps: [
      'Büyük plazma proteinleri sağlıklı bireyde Bowman kapsülüne geçmez ve idrara salgılanmaz.',
      'Diğer dört eşleştirme nefronun fizyolojik çalışma düzenini doğru yansıtır.',
    ],
  },
  {
    id: 'biyo-t2-k5-q-ek2',
    topicId: 'biyo-t2-k5',
    subtopicTag: 'Şekersiz Diyabet vs Şekerli Diyabet',
    difficulty: 'ileri',
    question:
      'Günde 8–10 litre çok seyreltik idrar çıkaran ve sürekli susayan iki hastadan A hastasının idrarında yoğun glikoz saptanırken, B hastasının idrarında glikoz sıfır ve kan şekeri normal bulunuyor. B hastasındaki durumun en olası nedeni nedir?',
    options: [
      'B hastasında pankreasın aşırı glukagon üretmesi',
      'B hastasında ADH (antidiüretik hormon) salgısı eksikliği veya böbreklerin ADH\'a yanıtsızlığı (şekersiz diyabet / diabetes insipidus)',
      'B hastasında glomerulus süzülmesinin tamamen durması',
      'B hastasında aşırı aldosteron salgılanması',
      'B hastasında alyuvar sayısının normalden fazla olması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'A hastasında idrarda glikoz bulunması (glikozüri) insülin eksikliği/direnci kaynaklı şekerli diyabeti (diabetes mellitus) gösterir.',
      'B hastasında glikoz normal olduğu halde suyun geri emilememesi ADH eksikliğine bağlı şekersiz diyabetin (diabetes insipidus) karakteristik bulgusudur.',
    ],
  },
];

export const BIYO_T2_K6_EK_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t2-k6-q-ek1',
    topicId: 'biyo-t2-k6',
    subtopicTag: 'Hemodiyaliz İlkeleri',
    difficulty: 'orta',
    question:
      'Kronik böbrek yetmezliği olan bir hastanın hemodiyaliz işleminde kullanılan diyaliz sıvısının bileşimi aşağıdakilerden hangisi gibi hazırlanmalıdır?',
    options: [
      'Yalnızca saf su içermeli, hiçbir tuz veya glikoz bulundurmamalıdır.',
      'Üre ve kreatinin içermemeli; ancak glikoz ve temel elektrolitler normal kan plazması derişiminde bulunmalıdır.',
      'Kandakinden daha yüksek derişimde üre içermelidir.',
      'Yüksek derişimde kırmızı kan hücresi ve plazma proteini içermelidir.',
      'pH değeri 2,0 olacak şekilde kuvvetli asit içermelidir.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Üre diyaliz sıvısında sıfır olduğu için difüzyonla kandan diyaliz sıvısına geçerek temizlenir.',
      'Glikoz ve gerekli iyonlar normal plazma derişiminde tutulduğundan hastanın faydalı maddeleri kaybetmesi önlenir.',
    ],
  },
  {
    id: 'biyo-t2-k6-q-ek2',
    topicId: 'biyo-t2-k6',
    subtopicTag: 'Çoklu Sistem Hipotez Kurma',
    difficulty: 'ileri',
    question:
      'Kontrolsüz Tip-1 diyabet hastası bir gençte hücreler glikozu yeterince kullanamadığı için yoğun yağ yıkımı sonucu kanda asidik keton cisimleri birikiyor (diyabetik ketoasidoz). Bu hastanın soluk alıp verişinin belirgin biçimde derinleşip hızlanmasının (Kussmaul solunumu) homeostatik amacı nedir?',
    options: [
      'Kana daha fazla keton cismi almak',
      'Akciğerlerden hızla CO₂ uzaklaştırarak düşen kan pH\'ını yeniden 7,35–7,45 aralığına doğru yükseltmeye çalışmak',
      'İdrarla glikoz atımını hızlandırmak',
      'Tiroksin salgısını artırarak vücut sıcaklığını 40 °C\'ye çıkarmak',
      'Böbreklerdeki süzülmeyi tamamen durdurmak',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Keton cisimleri kanı asitleştirdiğinde (metabolik asidoz), solunum sistemi devreye girerek CO₂ atılımını artırır.',
      'CO₂ azaldıkça H₂CO₃ ve H⁺ derişimi düşer; bu da solunum sisteminin endokrin/metabolik bir bozukluğu telafi etme çabasını gösterir.',
    ],
  },
];

export const BIYO_T2_EK_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t2-exam-q-ek1',
    topicId: 'biyo-t2-k2',
    subtopicTag: 'Kan Şekeri Grafik Analizi',
    difficulty: 'orta',
    question:
      'Sağlıklı bir birey saat 08.00\'de karbonhidratça zengin bir kahvaltı yapıyor ve ardından saat 14.00\'e kadar hiçbir şey yemiyor. 08.30\'da yükselen ve 13.30\'da düşmeye başlayan kan şekerini normale getirmek için sırasıyla baskın hale geçen pankreas hormonları hangileridir?',
    options: [
      '08.30: Glukagon — 13.30: İnsülin',
      '08.30: İnsülin — 13.30: Glukagon',
      '08.30: Kalsitonin — 13.30: Parathormon',
      '08.30: ADH — 13.30: Aldosteron',
      '08.30: Adrenalin — 13.30: Kalsitonin',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Kahvaltı sonrası (08.30) yükselen kan glikozunu düşürmek için insülin salgılanır ve karaciğerde glikojen depolanır.',
      'Uzun açlıkta (13.30) düşen kan glikozunu yükseltmek için glukagon devreye girer ve glikojeni glikoza çevirir.',
    ],
  },
  {
    id: 'biyo-t2-exam-q-ek2',
    topicId: 'biyo-t2-k3',
    subtopicTag: 'Starling Sayısal Yorumlama',
    difficulty: 'orta',
    question:
      'Bir doku kılcalında kan basıncı atardamar ucunda 38 mmHg, toplardamar ucunda 16 mmHg, kan protein ozmotik basıncı ise 26 mmHg\'dir. Bu kılcal damar için aşağıdakilerden hangisi doğrudur?',
    options: [
      'Atardamar ucunda 12 mmHg net basınçla süzülme, toplardamar ucunda 10 mmHg net basınçla geri emilim gerçekleşir.',
      'Damar boyunca yalnızca geri emilim olur, hiç süzülme olmaz.',
      'Damar boyunca yalnızca süzülme olur, hiç geri emilim olmaz.',
      'Toplardamar ucunda kan basıncı protein ozmotik basıncından büyüktür.',
      'Plazma proteinleri atardamar ucundan doku sıvısına serbestçe çıkar.',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Atardamar ucunda 38 - 26 = 12 mmHg net dışa itme (süzülme) basıncı vardır.',
      'Toplardamar ucunda 26 - 16 = 10 mmHg net içe çekme (geri emilim) basıncı oluşur; aradaki küçük sıvı farkını lenf sistemi taşır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q-ek3',
    topicId: 'biyo-t2-k5',
    subtopicTag: 'Damar Üre-Oksijen-Glikoz Karşılaştırması',
    difficulty: 'ileri',
    question:
      'Sağlıklı bir bireyde böbrek atardamarı ile böbrek toplardamarı karşılaştırıldığında aşağıdakilerden hangisi böbrek toplardamarında daha DÜŞÜK düzeydedir?\nI. Üre derişimi\nII. Çözünmüş O₂ miktarı\nIII. Çözünmüş CO₂ miktarı',
    options: ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'],
    correctIndex: 2,
    solutionSteps: [
      'Böbrekler kanı süzüp ürenin yaklaşık yarısını idrarla attığı için toplardamarda üre daha düşüktür (I doğru).',
      'Böbrek hücreleri geri emilim ve salgılama için yoğun ATP ve O₂ harcadığından toplardamarda O₂ azalır (II doğru), CO₂ ise artar (III yanlış).',
    ],
  },
  {
    id: 'biyo-t2-exam-q-ek4',
    topicId: 'biyo-t2-k6',
    subtopicTag: 'Bütüncül Homeostazi Senaryosu',
    difficulty: 'ileri',
    question:
      'Çölde uzun süre susuz kalan bir yürüyüşçünün kan hacmi azalmış ve kan ozmotik basıncı yükselmiştir. Bu kişinin vücudunda gerçekleşecek eş güdümlü homeostatik yanıtlar dizisi aşağıdakilerden hangisinde doğru verilmiştir?',
    options: [
      'ADH azalır → Bol seyreltik idrar çıkar → Kalp atımı yavaşlar',
      'Hipotalamus susama ve ADH salınımını artırır → Nefronlarda su geri emilimi yükselir → Az ve derişik idrar oluşur → Sempatik etkiyle damarlar daralıp kan basıncı korunur',
      'İnsülin aşırı artar → Karaciğerde tüm glikojen yıkılır → Terleme en üst düzeye çıkar',
      'Solunum tamamen durur → Kan pH\'ı 8,5\'e yükselir',
      'Kalsitonin artar → Böbreklerden su atılımı hızlanır',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Yüksek kan ozmotik basıncı hipotalamusu uyararak susama hissini ve arka hipofizden ADH salınımını tetikler.',
      'Nefron toplama kanallarından yoğun su geri emilimiyle az ve derişik idrar üretilir; dolaşım sistemi damar daralmasıyla hayati organların kan basıncını korur.',
    ],
  },
];
