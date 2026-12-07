import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../../core/models/curriculum.models';

const SINAV_KAN_SEKERI_GRAFIK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 205" width="100%" role="img" aria-label="Sağlıklı X ve diyabetli Y bireylerinde karbonhidratlı öğün sonrası kan glikoz düzeyi zaman grafiği">
  <rect x="0" y="0" width="580" height="205" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Karbonhidratlı Öğün Sonrası X ve Y Bireylerinde Kan Glikoz Düzeyi</text>

  <line x1="74" y1="38" x2="74" y2="168" stroke="#334155" stroke-width="2"/>
  <line x1="74" y1="168" x2="546" y2="168" stroke="#334155" stroke-width="2"/>
  <text x="24" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" transform="rotate(-90 24 102)">Kan Glikozu (mg/dL)</text>
  <text x="310" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Zaman (Saat)</text>

  <!-- Böbrek Eşik Değeri (180 mg/dL) -->
  <line x1="74" y1="86" x2="542" y2="86" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="6 4"/>
  <text x="66" y="90" text-anchor="end" font-size="9.5" font-weight="700" fill="#b45309">180</text>
  <text x="538" y="101" text-anchor="end" font-size="9.5" font-weight="700" fill="#b45309">Böbrek Geri Emilim Eşiği</text>

  <!-- Normal düzey (90 mg/dL) -->
  <line x1="74" y1="136" x2="542" y2="136" stroke="#94a3b8" stroke-dasharray="4 4"/>
  <text x="66" y="140" text-anchor="end" font-size="9.5" fill="#475569">90</text>

  <!-- X bireyi (Sağlıklı) -->
  <path d="M 78 136 Q 130 132 185 104 Q 245 128 320 136 L 534 136" fill="none" stroke="#059669" stroke-width="3"/>
  <text x="395" y="152" font-size="10.5" font-weight="700" fill="#047857">X Bireyi</text>

  <!-- Y bireyi (Diyabetli - eşiğin üstüne çıkar) -->
  <path d="M 78 118 Q 138 92 205 46 Q 285 50 385 62 Q 465 66 534 68" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/>
  <text x="365" y="50" font-size="10.5" font-weight="700" fill="#b91c1c">Y Bireyi</text>
</svg>`;

const SINAV_STARLING_ODEM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 200" width="100%" role="img" aria-label="Bozulmuş Starling grafiği: kan ozmotik basıncı 25 mmHg’den 14 mmHg’ye düşmüş, tüm kılcal boyunca KB > KOB">
  <rect x="0" y="0" width="580" height="200" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Bir Hastanın Doku Kılcalındaki Basınç Profili</text>

  <line x1="74" y1="36" x2="74" y2="162" stroke="#334155" stroke-width="2"/>
  <line x1="74" y1="162" x2="540" y2="162" stroke="#334155" stroke-width="2"/>
  <text x="24" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" transform="rotate(-90 24 99)">Basınç (mmHg)</text>

  <!-- KB (40 -> 18 mmHg) -->
  <line x1="82" y1="54" x2="528" y2="122" stroke="#dc2626" stroke-width="3"/>
  <text x="66" y="58" text-anchor="end" font-size="10" font-weight="700" fill="#b91c1c">40</text>
  <text x="530" y="114" text-anchor="end" font-size="10" font-weight="700" fill="#b91c1c">KB (18 mmHg)</text>

  <!-- Normal KOB referansı (25 mmHg - silik) -->
  <line x1="82" y1="98" x2="528" y2="98" stroke="#94a3b8" stroke-dasharray="4 4"/>
  <text x="66" y="102" text-anchor="end" font-size="9.5" fill="#64748b">25</text>
  <text x="528" y="92" text-anchor="end" font-size="9" fill="#64748b">Normal KOB (25)</text>

  <!-- Hastanın KOB (14 mmHg - düşük) -->
  <line x1="82" y1="138" x2="528" y2="138" stroke="#2563eb" stroke-width="2.8" stroke-dasharray="6 4"/>
  <text x="66" y="142" text-anchor="end" font-size="10" font-weight="700" fill="#1d4ed8">14</text>
  <text x="528" y="152" text-anchor="end" font-size="10" font-weight="700" fill="#1d4ed8">Hastanın KOB (14 mmHg)</text>

  <text x="128" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Atardamar Ucu</text>
  <text x="488" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Toplardamar Ucu</text>
</svg>`;

const SINAV_NEFRON_TABLO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 185" width="100%" role="img" aria-label="Nefronun I, II ve III bölgelerinde K, L ve M maddelerinin derişim karşılaştırma şeması">
  <rect x="0" y="0" width="580" height="185" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="290" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Sağlıklı Bireyde K, L ve M Maddelerinin Nefron Bölümlerindeki Miktarı</text>

  <!-- Tablo başlıkları -->
  <rect x="26" y="38" width="528" height="30" rx="6" fill="#e2e8f0"/>
  <text x="95" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Madde</text>
  <text x="225" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Glomerulus Kanı</text>
  <text x="360" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Bowman Kapsülü</text>
  <text x="490" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">İdrar</text>

  <!-- K satırı: Plazma proteini -->
  <rect x="26" y="72" width="528" height="32" rx="4" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="95" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">K Maddesi</text>
  <text x="225" y="92" text-anchor="middle" font-size="11" fill="#334155">Var (Yüksek)</text>
  <text x="360" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Yok (0)</text>
  <text x="490" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Yok (0)</text>

  <!-- L satırı: Glikoz -->
  <rect x="26" y="108" width="528" height="32" rx="4" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="95" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">L Maddesi</text>
  <text x="225" y="128" text-anchor="middle" font-size="11" fill="#334155">Var</text>
  <text x="360" y="128" text-anchor="middle" font-size="11" fill="#334155">Var</text>
  <text x="490" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">Yok (0)</text>

  <!-- M satırı: Üre / Kreatinin -->
  <rect x="26" y="144" width="528" height="32" rx="4" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="95" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">M Maddesi</text>
  <text x="225" y="164" text-anchor="middle" font-size="11" fill="#334155">Var</text>
  <text x="360" y="164" text-anchor="middle" font-size="11" fill="#334155">Var</text>
  <text x="490" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Var (Yoğun)</text>
</svg>`;

export const BIYO_T2_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'biyo-t2-exam-q1',
    topicId: 'biyo-t2-k1',
    subtopicTag: 'Geri Bildirim Mekanizmaları',
    difficulty: 'temel',
    question:
      'İnsan vücudunda gerçekleşen;\nI. Kan şekeri yükselince insülin salgılanıp şekerin normal aralığa çekilmesi\nII. Doğum sırasında rahim kasılmalarının oksitosin salgısını artırarak kasılmaları şiddetlendirmesi\nIII. Vücut sıcaklığı düşünce titreme ve vazokonstriksiyonla ısının $36{,}5\\,^\\circ\\text{C}$’ye yükseltilmesi\nIV. Damar yaralanmasında trombositlerin birbirini uyararak pıhtılaşmayı hızlandırması\nsüreçlerinden hangileri negatif, hangileri pozitif geri bildirimdir?',
    options: [
      'Negatif: I ve III | Pozitif: II ve IV',
      'Negatif: II ve IV | Pozitif: I ve III',
      'Negatif: I, II ve III | Pozitif: Yalnız IV',
      'Negatif: Yalnız I | Pozitif: II, III ve IV',
      'Negatif: I ve IV | Pozitif: II ve III',
    ],
    correctIndex: 0,
    solutionSteps: [
      'I (kan şekeri dengesi) ve III (vücut sıcaklığı dengesi) ayar noktasından sapmayı ters yönde düzelttiği için negatif geri bildirimdir.',
      'II (doğumda oksitosin) ve IV (kan pıhtılaşma kaskadı) hedef olay tamamlanana kadar etkiyi aynı yönde büyüttüğü için pozitif geri bildirimdir.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q2',
    topicId: 'biyo-t2-k1',
    subtopicTag: 'Canlılarda Ozmoregülasyon',
    difficulty: 'orta',
    question:
      'Tatlı suda yaşayan bir Amip saf suya (çok hipotonik), ardından deniz suyuna (hipertonik) alınıyor. Bu iki ortam değişiminde Amip’in kontraktil kofulunun dakikadaki kasılma sayısı ve ATP tüketimi nasıl değişir?',
    options: [
      'Saf suda hızlanır (ATP artar); deniz suyunda yavaşlayıp durur.',
      'Saf suda durur; deniz suyunda maksimum hıza ulaşır.',
      'Her iki ortamda da kasılma hızı sabit kalır ve ATP harcanmaz.',
      'Saf suda hücre tuz kaybeder; deniz suyunda su alıp patlar.',
      'Kontraktil koful yalnızca deniz suyunda oksijen üretir.',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Saf su aşırı hipotoniktir; hücreye ozmozla çok hızlı su girer, bu nedenle kontraktil koful daha sık kasılır ve daha çok ATP harcar.',
      'Deniz suyu (hipertonik) ortamda ise hücreye su girişi durduğu için kontraktil koful faaliyeti yavaşlar ve durur.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q3',
    topicId: 'biyo-t2-k2',
    subtopicTag: 'Kan Şekeri ve Diyabet Analizi',
    difficulty: 'orta',
    svgVisual: SINAV_KAN_SEKERI_GRAFIK_SVG,
    question:
      'Grafikte aynı miktarda karbonhidratlı öğün tüketen X ve Y bireylerinin kan glikoz düzeylerinin zamana bağlı değişimi verilmiştir. Bu grafiğe dayanarak aşağıdaki yorumlardan hangisi YANLIŞTIR?',
    options: [
      'X bireyinde öğün sonrası insülin salgısı etkin biçimde çalışarak kan şekerini normal sınıra çekmiştir.',
      'Y bireyinde kan glikozu böbrek geri emilim eşiğini ($180\\text{ mg/dL}$) aştığı için idrarında glikoz görülmesi beklenir.',
      'Y bireyi Tip-1 veya Tip-2 diyabet (şeker hastalığı) tablosu sergilemektedir.',
      'X bireyinin idrarında, Y bireyine kıyasla çok daha fazla glikoz bulunması beklenir.',
      'Y bireyinde süzüntüde kalan fazla glikoz nedeniyle sık idrara çıkma ve susama belirtileri gelişebilir.',
    ],
    correctIndex: 3,
    solutionSteps: [
      'X bireyi sağlıklıdır; kan glikozu böbrek eşik değerini (180 mg/dL) hiç aşmadığı için proksimal tüpte glikozun %100’ü geri emilir ve idrarında glikoz BULUNMAZ.',
      'Y bireyinde ise kan glikozu eşiğin çok üzerine çıkmıştır; idrarda glikoz (glikozüri) ve sık idrar/susama görülür.',
      'Dolayısıyla X’in idrarında daha fazla glikoz olacağını söyleyen D şıkkı yanlıştır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q4',
    topicId: 'biyo-t2-k2',
    subtopicTag: 'Endokrin Düzenleme',
    difficulty: 'orta',
    question:
      'Bir hastanın kan tahlilinde $Ca^{2+}$ düzeyi tehlikeli biçimde düşük (hipokalsemi) bulunmuş ve el-ayak kaslarında ağrılı kasılmalar (tetani) gözlenmiştir. Bu tablonun ortaya çıkmasında aşağıdaki endokrin bezlerden hangisinin yetersiz çalışması öncelikle etkilidir?',
    options: ['Paratiroid bezleri (Parathormon eksikliği)', 'Pankreas alfa hücreleri', 'Arka hipofiz (Oksitosin eksikliği)', 'Epifiz bezi', 'Böbrek üstü bezi öz bölgesi'],
    correctIndex: 0,
    solutionSteps: [
      'Kan kalsiyumunu normal düzeyde tutan ve düşmesini engelleyen temel hormon paratiroid bezinden salgılanan parathormondur (PTH).',
      'PTH yetersizliğinde kan Ca2+ seviyesi düşer, sinir-kas uyarılabilirliği bozulur ve tetani kasılmaları ortaya çıkar.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q5',
    topicId: 'biyo-t2-k2',
    subtopicTag: 'Hipotalamus ve Su Dengesi',
    difficulty: 'orta',
    question:
      'Kafa travması sonrası arka hipofizden ADH (vazopressin) salgısı belirgin biçimde azalan bir bireyde, tedavi edilmediği sürece aşağıdakilerden hangisi gerçekleşir?',
    options: [
      'Böbrek toplama kanallarında su geri emilimi azalır, çok bol ve seyreltik idrar çıkarılır, kan ozmotik basıncı yükselir.',
      'Böbreklerden su geri emilimi %100’e çıkar ve idrar üretimi tamamen durur.',
      'İdrarda yoğun glikoz ve albümin proteini birikir.',
      'Kan hacmi aşırı artarak yüksek tansiyon gelişir.',
      'Karaciğerdeki tüm glikojen birkaç dakika içinde kana karışır.',
    ],
    correctIndex: 0,
    solutionSteps: [
      'ADH eksikliğinde (şekersiz diyabet) toplama kanalları suya yeterince geçirgen olamaz ve su idrarla kaybedilir.',
      'İdrar bol ve seyreltik hâle gelir, vücut su kaybettiği için kanın ozmotik basıncı yükselir ve hasta aşırı susar.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q6',
    topicId: 'biyo-t2-k3',
    subtopicTag: 'Starling Hipotezi ve Ödem',
    difficulty: 'ileri',
    svgVisual: SINAV_STARLING_ODEM_SVG,
    question:
      'Grafikte bir hastanın doku kılcalındaki kan basıncı (KB) ve normalin çok altına düşmüş kan ozmotik basıncı (KOB = $14\\text{ mmHg}$) gösterilmiştir. Bu grafiğe göre aşağıdakilerden hangisi söylenebilir?',
    options: [
      'Kılcal damarın hiçbir noktasında süzülme gerçekleşmez.',
      'Kılcal damar boyunca daima $KB > KOB$ olduğundan toplardamar ucunda geri emilim yapılamaz ve dokuda şiddetli ödem oluşur.',
      'Hastanın kanında normalden çok daha fazla albümin proteini birikmiştir.',
      'Toplardamar ucunda su dokudan kılcala doğru yüksek basınçla geri emilmektedir.',
      'Doku hücrelerine oksijen ve glikoz geçişi tamamen durmuştur.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Grafikte KB 40 mmHg’den 18 mmHg’ye düşse de hastanın KOB’si 14 mmHg olduğu için kılcalın tamamı boyunca KB > KOB durumundadır.',
      'Bu durumda kılcalın toplardamar ucunda dahi geri emilim (KOB > KB) gerçekleşemez; sürekli süzülme devam eder ve dokularda ağır ödem birikir.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q7',
    topicId: 'biyo-t2-k3',
    subtopicTag: 'Dolaşım ve Damar Fizyolojisi',
    difficulty: 'temel',
    question:
      'İnsan dolaşım sisteminde kan akış hızının atardamardan kılcala geçerken dramatik biçimde yavaşlamasının, ardından toplardamarda tekrar bir miktar artmasının temel fiziksel nedeni nedir?',
    options: [
      'Toplardamarların duvarının atardamarlardan daha kalın kaslı olması',
      'Kılcal damarların toplam kesit alanının atardamar ve toplardamarların toplam kesit alanından çok daha büyük olması',
      'Kılcal damarlarda tek yönlü kapakçıkların kanı durdurması',
      'Kalbin yalnızca toplardamarlara doğrudan kan pompalaması',
      'Kılcal damarlarda alyuvarların hemoglobinlerini bırakması',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Sıvı akış mekaniğine göre akış hızı toplam kesit alanıyla ters orantılıdır.',
      'Milyarlarca kılcalın toplam kesit alanı en geniş olduğu için kan burada en yavaş akar; kılcallar birleşip toplardamarları oluşturunca kesit alanı tekrar daraldığından akış hızı bir miktar artar.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q8',
    topicId: 'biyo-t2-k4',
    subtopicTag: 'Solunum ve Kan pH Tamponu',
    difficulty: 'orta',
    question:
      'Doku kılcallarından geçmekte olan kanın bileşimindeki değişimler incelendiğinde aşağıdakilerden hangisi gerçekleşmez?',
    options: [
      'Alyuvar içinde $CO_2 + H_2O \\to H_2CO_3 \\to H^+ + HCO_3^-$ tepkimesi ilerler.',
      'Oluşan $HCO_3^-$ (bikarbonat) iyonlarının çoğu kan plazmasına geçer.',
      'Hemoglobin, $O_2$’yi dokulara bırakır (Bohr etkisiyle kolaylaşır).',
      'Oluşan serbest $H^+$ iyonları hemoglobine bağlanarak kan pH’ının aşırı düşmesini önler.',
      'Alyuvar içinde $H^+ + HCO_3^- \\to H_2CO_3 \\to CO_2 + H_2O$ yönünde tepkime gerçekleşir ve $O_2$ hemoglobine bağlanır.',
    ],
    correctIndex: 4,
    solutionSteps: [
      'A, B, C ve D seçenekleri doku kılcallarında gerçekleşen doğru süreçlerdir.',
      'E seçeneğindeki bikarbonattan CO2 açığa çıkması ve Hb + O2 -> HbO2 tepkimesi ise doku kılcalında değil, ALVEOL kılcalında gerçekleşir.',
      'Doğru cevap E şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q9',
    topicId: 'biyo-t2-k4',
    subtopicTag: 'Soluk Alıp Verme ve Kontrol',
    difficulty: 'orta',
    question:
      'Su altında nefesini tutarak yüzmeye çalışan bir yüzücünün kısa bir süre sonra istemsiz olarak yüzeye çıkıp derin nefes alma zorunluluğu hissetmesinin birincil fizyolojik mekanizması hangisidir?',
    options: [
      'Kanda biriken $CO_2$’nin kan pH’ını düşürerek omurilik soğanındaki solunum merkezini güçlü biçimde uyarması',
      'Kandaki glikozun tamamen biterek diyaframı kilitlemesi',
      'Akciğerlerdeki sürfaktanın 30 saniye içinde tamamen tükenmesi',
      'Kalp atışının tamamen durarak beynin beyincik bölümünü kapatması',
      'Kandaki azot gazının bikarbonata dönüşmesi',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Nefes tutulduğunda hücresel solunum devam ettiği için kanda hızla CO2 birikir ve H+ artışı kan pH’ını düşürür.',
      'Omurilik soğanı ve kemoreseptörler bu asitleşmeyi algılayıp bilinçli nefes tutma komutunu aşarak zorunlu soluk alma refleksini başlatır.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q10',
    topicId: 'biyo-t2-k4',
    subtopicTag: 'Bohr Etkisi ve Egzersiz',
    difficulty: 'ileri',
    question:
      'Dinlenme hâlindeyken dakikada $250\\text{ mL}$ oksijen tüketen bir birey, ağır egzersiz sırasında çalışan iskelet kaslarına çok daha fazla oksijen bırakabilmektedir. Aktif kas kılcallarında hemoglobinin oksijeni daha kolay bırakmasını sağlayan üç çevresel faktör aşağıdakilerden hangisidir?',
    options: [
      'Düşük $CO_2$, yüksek pH, düşük sıcaklık',
      'Yüksek $CO_2$, düşük pH (asitleşme), yüksek sıcaklık',
      'Yüksek $O_2$, yüksek pH, düşük sıcaklık',
      'Yüksek albümin, yüksek pH, sıfır $CO_2$',
      'Düşük $CO_2$, düşük sıcaklık, yüksek ADH',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Aktif çalışan kas dokusu yoğun hücresel solunum yaptığı için bol CO2 ve ısı üretir; artan CO2 ve laktik asit doku kılcalında kan pH’ını düşürür.',
      'Yüksek CO2, düşük pH ve yüksek sıcaklık hemoglobinin O2’ye ilgisini azaltır (Bohr etkisi) ve oksijenin tam ihtiyaç duyulan kaslara bırakılmasını hızlandırır.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q11',
    topicId: 'biyo-t2-k5',
    subtopicTag: 'Nefron Madde Analizi',
    difficulty: 'orta',
    svgVisual: SINAV_NEFRON_TABLO_SVG,
    question:
      'Sağlıklı bir insanın glomerulus kanı, Bowman kapsülü süzüntüsü ve idrarında K, L ve M maddelerinin bulunma durumları tabloda verilmiştir. Buna göre K, L ve M maddeleri aşağıdakilerden hangisinde doğru eşleştirilmiştir?',
    options: [
      'K: Glikoz | L: Üre | M: Plazma proteini',
      'K: Plazma proteini (Albümin) | L: Glikoz | M: Üre',
      'K: Üre | L: Plazma proteini | M: Glikoz',
      'K: Su | L: Kreatinin | M: Alyuvar',
      'K: Amino asit | L: Albümin | M: Glikoz',
    ],
    correctIndex: 1,
    solutionSteps: [
      'K maddesi glomerulus kanında var ama Bowman kapsülüne hiç geçmemiş -> Büyük molekül: Plazma proteini (Albümin) veya alyuvar.',
      'L maddesi Bowman kapsülüne geçmiş ama idrarda 0 -> Sağlıklı insanda %100 geri emilen madde: Glikoz (veya amino asit).',
      'M maddesi süzülüp Bowman’a geçmiş ve idrarda yoğun olarak bulunuyor -> Atık madde: Üre (veya kreatinin). Doğru eşleştirme B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-k5-exam-q12',
    topicId: 'biyo-t2-k5',
    subtopicTag: 'Nefron ve Hormonal Kontrol',
    difficulty: 'orta',
    question:
      'Aşırı miktarda saf su içen sağlıklı bir bireyin 1 saat içindeki böbrek ve endokrin yanıtı aşağıdakilerden hangisidir?',
    options: [
      'Kan ozmotik basıncı düşer -> ADH salgısı azalır -> Toplama kanalından su geri emilimi azalır -> Bol ve seyreltik idrar çıkarılır.',
      'Kan ozmotik basıncı artar -> ADH salgısı artar -> Çok az ve koyu idrar çıkarılır.',
      'Glomerulustan süzülme tamamen durur ve glikoz idrara geçer.',
      'Aldosteron salgısı maksimuma çıkarak tüm suyun atılmasını engeller.',
      'Karaciğer fazla suyu üreye dönüştürür.',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Bol su içildiğinde kanın su oranı artar, yani kanın ozmotik basıncı düşer.',
      'Hipotalamus ADH salgısını azaltır; böbrek toplama kanalları suya daha az geçirgen hâle gelir ve fazla su bol, açık renkli (seyreltik) idrarla uzaklaştırılır.',
      'Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q13',
    topicId: 'biyo-t2-k5',
    subtopicTag: 'Böbrek ve Karaciğer İş Birliği',
    difficulty: 'ileri',
    question:
      'İnsan vücudunda amino asitlerin hücresel solunumda yıkımı sonucu oluşan amonyağın ($NH_3$) zararsızlaştırılıp dışarı atılması sürecinde karaciğer ve böbreğin iş bölümü hangisinde doğru verilmiştir?',
    options: [
      'Böbrek amonyağı üreye çevirir; karaciğer üreyi idrarla atar.',
      'Karaciğer ornitin döngüsüyle amonyağı daha az zehirli üreye dönüştürüp kana verir; böbrekler kanla gelen üreyi süzerek idrarla uzaklaştırır.',
      'Her iki organ da amonyağı doğrudan gaz hâlinde akciğerlere pompalar.',
      'Karaciğer üreyi tekrar amonyağa parçalar; böbrek amonyağı glikojene dönüştürür.',
      'İnsanda azotlu atıklar üre değil tamamen katı ürik asit kristalleri hâlinde atılır.',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Zehirli amonyağın CO2 ile birleştirilip üreye dönüştürülmesi (ornitin döngüsü) karaciğerde gerçekleşir.',
      'Kana verilen üre böbrek atardamarıyla böbreklere gelir ve nefronlarda süzülerek idrarla vücuttan atılır.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q14',
    topicId: 'biyo-t2-k6',
    subtopicTag: 'Hemodiyaliz İlkeleri',
    difficulty: 'orta',
    question:
      'Hemodiyaliz tedavisi gören bir kronik böbrek yetmezliği hastasının kanı yarı geçirgen diyaliz zarından geçirilirken aşağıdakilerden hangisi gerçekleşmez?',
    options: [
      'Kanda yüksek olan üre ve kreatinin, derişim farkıyla diyalizat sıvısına difüze olur.',
      'Kanda aşırı birikmiş potasyum ($K^+$) fazlası diyalizata geçerek normale indirilir.',
      'Plazma proteinleri ve alyuvarlar gözeneklerden geçemediği için hastanın kanında kalır.',
      'Diyalizat sıvısında normal düzeyde glikoz bulunduğu için hastanın kan şekeri diyalize kaçıp sıfırlanmaz.',
      'Yarı geçirgen zar, ATP harcayarak aktif taşımayla hastanın kanına yeni hormonlar sentezler.',
    ],
    correctIndex: 4,
    solutionSteps: [
      'Hemodiyaliz zarı cansız bir sentetik yarı geçirgen zardır; pasif difüzyon ve ozmoz kurallarıyla çalışır, ATP harcayarak aktif taşıma veya hormon (eritropoietin) sentezi yapamaz.',
      'Bu nedenle diyaliz hastalarına eksik eritropoietin ayrıca tıbbi olarak verilir. Doğru cevap E şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q15',
    topicId: 'biyo-t2-k6',
    subtopicTag: 'Homeostazi Bozuklukları',
    difficulty: 'orta',
    question:
      'Aşağıdaki hastalık ve bozulduğu temel homeostatik mekanizma eşleştirmelerinden hangisi YANLIŞTIR?',
    options: [
      'Tip-1 Diyabet – Pankreas beta hücre hasarına bağlı kan glikozu dengesizliği',
      'Şekersiz Diyabet – Arka hipofiz ADH eksikliğine bağlı su geri emilim yetersizliği',
      'KOAH – Alveol harabiyetine bağlı gaz değişimi ve kan pH dengesizliği',
      'Basit Guatr – İyot eksikliğine bağlı tiroksin düşüklüğü ve aşırı TSH uyarısı',
      'Hipertansiyon – İnsülin fazlalığına bağlı kemiklerde aşırı kalsiyum birikimi',
    ],
    correctIndex: 4,
    solutionSteps: [
      'Hipertansiyon atardamar içi kan basıncının kronik yüksekliğidir; insülin fazlalığı ve kemik kalsiyum birikimiyle ilgili değildir.',
      'Diğer dört eşleştirme (A, B, C, D) tamamen doğrudur. Doğru cevap E şıkkıdır.',
    ],
  },
  {
    id: 'biyo-t2-exam-q16',
    topicId: 'biyo-t2-k6',
    subtopicTag: '5 Sistemin Eş Güdümü',
    difficulty: 'ileri',
    question:
      'Kışın soğuk bir dağ yürüyüşünde uzun süre aç kalan sağlıklı bir dağcının vücudunda iç dengeyi korumak amacıyla devreye giren çoklu sistem yanıtları arasında aşağıdakilerden hangisi birlikte ve uyumlu biçimde gerçekleşir?',
    options: [
      'Glukagon artar (karaciğer kana glikoz verir) + Deri kılcalları daralır (ısı korunur) + Tiroksin ve kas titremesi artar (ısı üretilir)',
      'İnsülin artar + Deri kılcalları genişler + Ter bezleri maksimum çalışır',
      'ADH sıfırlanır + Solunum durur + Kalp atışı dakikada 35’e iner',
      'Kalsitonin artar + Glikojen sentezi hızlanır + Vazodilatasyon başlar',
      'Parasempatik sistem baskınlaşır + Kan şekeri hızla sıfıra çekilir',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Açlıkta kan şekerini korumak için pankreas glukagon salgılar ve karaciğer kana glikoz verir.',
      'Soğukta ısı kaybını azaltmak için hipotalamus deri kılcallarını daraltır (vazokonstriksiyon), ısı üretmek için de titreme ve tiroksin salgısını artırır.',
      'Bu üç yanıtın tamamı birbiriyle tam uyumlu homeostatik savunmadır. Doğru cevap A şıkkıdır.',
    ],
  },
];

export const BIYO_T2_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'biyo-t2-par-a',
    letter: 'A',
    prompt: 'Böbrek üstü bezinin kabuğundan salgılanıp böbreklerden Na+ geri emilimini ve K+ atılımını artıran hormon.',
    acceptedAnswers: ['aldosteron', 'aldosteron hormonu'],
    explanation: 'Aldosteron sodyum-potasyum dengesini ve su tutulumu üzerinden kan hacmi ile tansiyonu düzenler.',
  },
  {
    id: 'biyo-t2-par-b',
    letter: 'B',
    prompt: 'Kandaki CO2’nin yaklaşık %70’inin plazmada taşındığı ve kan pH’ını dengeleyen temel tampon iyonu (HCO3-).',
    acceptedAnswers: ['bikarbonat', 'bikarbonat iyonu', 'hco3'],
    explanation: 'Alyuvarda karbonik anhidraz ile oluşan bikarbonat iyonları plazmaya çıkarak kanın asit-baz tamponunu oluşturur.',
  },
  {
    id: 'biyo-t2-par-d',
    letter: 'D',
    prompt: 'Soluk alma sırasında kasılıp düzleşerek göğüs boşluğu hacmini artıran çizgili kas yapılı bölme.',
    acceptedAnswers: ['diyafram', 'diyafram kası'],
    explanation: 'Diyafram soluk vermede gevşeyip kubbeleşerek akciğer iç basıncının artmasını sağlar.',
  },
  {
    id: 'biyo-t2-par-e',
    letter: 'E',
    prompt: 'Kanalsız iç salgı bezlerinin hormonlarını doğrudan kana vererek homeostaziyi düzenlediği sistem.',
    acceptedAnswers: ['endokrin', 'endokrin sistem', 'endokrin bez'],
    explanation: 'Endokrin sistem, sinir sistemiyle eş güdümlü çalışarak metabolizma, büyüme ve iç dengeyi uzun vadeli düzenler.',
  },
  {
    id: 'biyo-t2-par-f',
    letter: 'F',
    prompt: 'Nefronda yüksek glomerulus kan basıncıyla ATP harcanmadan küçük moleküllerin Bowman kapsülüne geçmesi (süzülme).',
    acceptedAnswers: ['filtrasyon', 'süzülme'],
    explanation: 'Filtrasyon tamamen pasiftir; kan hücreleri ve büyük plazma proteinleri bu bariyerden geçemez.',
  },
  {
    id: 'biyo-t2-par-g',
    letter: 'G',
    prompt: 'İki atardamar arasında yer alan, yüksek sabit kan basıncıyla yalnızca süzülme gerçekleştiren böbrek kılcal yumağı.',
    acceptedAnswers: ['glomerulus', 'glomerulus kılcalı'],
    explanation: 'Glomerulus ile onu saran Bowman kapsülü birlikte Malpighi cisimciğini oluşturur.',
  },
  {
    id: 'biyo-t2-par-h',
    letter: 'H',
    prompt: 'Değişen dış çevre koşullarına karşın canlının iç ortamını dar ve kararlı sınırlar içinde tutması (iç denge).',
    acceptedAnswers: ['homeostazi', 'iç denge'],
    explanation: 'Homeostazi sürekli ATP harcanan ve ağırlıklı olarak negatif geri bildirimle korunan dinamik bir dengedir.',
  },
  {
    id: 'biyo-t2-par-i1',
    letter: 'I',
    prompt: 'Hipotalamusun terleme, titreme ve damar çapı değişimleriyle vücut sıcaklığını 36,5 °C’de tutma süreci (iki kelime).',
    acceptedAnswers: ['ısı dengesi', 'termoregülasyon'],
    explanation: 'Sıcakkanlı canlılarda ısı dengesi enzimlerin optimum sıcaklıkta kararlı çalışması için yaşamsaldır.',
  },
  {
    id: 'biyo-t2-par-i2',
    letter: 'İ',
    prompt: 'Pankreasın beta hücrelerinden salgılanarak yükselen kan şekerini hücrelere aldırıp normal düzeye düşüren hormon.',
    acceptedAnswers: ['insülin', 'insulin'],
    explanation: 'İnsülin eksikliği (Tip-1) veya hücre direnci (Tip-2) şeker hastalığına (diyabet) yol açar.',
  },
  {
    id: 'biyo-t2-par-k',
    letter: 'K',
    prompt: 'Tiroid bezinden salgılanıp kandaki fazla Ca2+ iyonlarının kemiklere geçmesini sağlayarak kan kalsiyumunu düşüren hormon.',
    acceptedAnswers: ['kalsitonin', 'kalsitonin hormonu'],
    explanation: 'Kalsitonin, kan kalsiyumunu yükselten parathormon (PTH) ile antagonist (zıt) çalışır.',
  },
  {
    id: 'biyo-t2-par-l',
    letter: 'L',
    prompt: 'Kılcal damarlara geri emilemeyen fazla doku sıvısını toplayıp ödemi önleyen ve alyuvar içermeyen dolaşım sistemi.',
    acceptedAnswers: ['lenf', 'lenf sistemi', 'ak kan'],
    explanation: 'Lenf sistemi ayrıca ince bağırsaktan emilen yağların taşınmasında ve bağışıklık savunmasında görev alır.',
  },
  {
    id: 'biyo-t2-par-m',
    letter: 'M',
    prompt: 'Böbrek nefronunda glomerulus kılcal yumağı ile onu saran Bowman kapsülünün birlikte oluşturduğu cisimcik.',
    acceptedAnswers: ['malpighi', 'malpighi cisimciği'],
    explanation: 'İdrar oluşumunun ilk aşaması olan süzülme (filtrasyon) Malpighi cisimciğinde gerçekleşir.',
  },
  {
    id: 'biyo-t2-par-n',
    letter: 'N',
    prompt: 'Böbrekte süzülme, geri emilim ve salgılama yoluyla idrar oluşturan mikroskobik temel yapı ve görev birimi.',
    acceptedAnswers: ['nefron'],
    explanation: 'Her insan böbreğinde yaklaşık bir milyon nefron bulunur ve günde ~180 L sıvıyı süzüp ~1,5 L idrar üretir.',
  },
  {
    id: 'biyo-t2-par-o',
    letter: 'O',
    prompt: 'Doğum sırasında rahim kasılmalarını pozitif geri bildirimle güçlendiren ve süt salgısını uyaran arka hipofiz hormonu.',
    acceptedAnswers: ['oksitosin', 'oksitosin hormonu'],
    explanation: 'Oksitosin hipotalamusta üretilir, arka hipofizde depolanır ve doğum anında pozitif geri bildirim döngüsü kurar.',
  },
  {
    id: 'biyo-t2-par-o2',
    letter: 'Ö',
    prompt: 'Starling basıncı veya lenf drenajının bozulmasıyla doku sıvısında aşırı su birikmesi sonucu oluşan şişlik.',
    acceptedAnswers: ['ödem'],
    explanation: 'Lenf tıkanması, hipertansiyon, albümin azalması veya histamin artışı ödem oluşumuna yol açar.',
  },
  {
    id: 'biyo-t2-par-p',
    letter: 'P',
    prompt: 'Paratiroid bezlerinden salgılanarak kemikten kana Ca2+ geçişini ve böbrek/bağırsaktan emilimi artıran hormon.',
    acceptedAnswers: ['parathormon', 'pth'],
    explanation: 'Parathormon eksikliğinde kan kalsiyumu düşer ve kaslarda ağrılı kasılmalar (tetani) gelişebilir.',
  },
  {
    id: 'biyo-t2-par-r',
    letter: 'R',
    prompt: 'Bowman kapsülüne geçen glikoz, su ve iyonların nefron kanallarından tekrar kılcal damarlara alınması (geri emilim).',
    acceptedAnswers: ['reabsorpsiyon', 'geri emilim'],
    explanation: 'Sağlıklı insanda glikoz ve amino asitlerin %100’ü, suyun ise yaklaşık %99’u reabsorpsiyonla kana döner.',
  },
  {
    id: 'biyo-t2-par-s',
    letter: 'S',
    prompt: 'Akciğer alveollerinin iç yüzeyinde yüzey gerilimini azaltarak soluk vermede keseciklerin çökmesini önleyen lipoprotein salgı.',
    acceptedAnswers: ['sürfaktan'],
    explanation: 'Sürfaktan aynı zamanda alveollerden aşırı su buharlaşmasını azaltarak solunum homeostazisini destekler.',
  },
  {
    id: 'biyo-t2-par-s2',
    letter: 'Ş',
    prompt: 'ADH (vazopressin) yetersizliği nedeniyle idrarda glikoz olmadan çok bol ve seyreltik idrar çıkarılan hastalık (iki kelime).',
    acceptedAnswers: ['şekersiz diyabet', 'diabetes insipidus'],
    explanation: 'Şekersiz diyabette pankreas ve insülin normaldir; temel sorun böbreklerden su geri emilememesidir.',
  },
  {
    id: 'biyo-t2-par-t',
    letter: 'T',
    prompt: 'Yapısında iyot bulunduran, tüm vücut hücrelerinde oksijenli solunumu ve bazal metabolizma hızını artıran tiroid hormonu.',
    acceptedAnswers: ['tiroksin', 'tiroksin hormonu'],
    explanation: 'Kandaki tiroksin düzeyi hipofizden TSH salgısını negatif geri bildirimle düzenler.',
  },
  {
    id: 'biyo-t2-par-u2',
    letter: 'Ü',
    prompt: 'Karaciğerde ornitin döngüsüyle zehirli amonyaktan sentezlenip böbrekler aracılığıyla atılan temel azotlu atık.',
    acceptedAnswers: ['üre'],
    explanation: 'Süzülen ürenin yaklaşık %50’si böbrek öz bölgesinin ozmotik dengesini korumak için geri emilir.',
  },
  {
    id: 'biyo-t2-par-v',
    letter: 'V',
    prompt: 'Böbrek toplama kanallarından su geri emilimini artırarak kan ozmotik basıncını düzenleyen ADH hormonunun diğer adı.',
    acceptedAnswers: ['vazopressin', 'adh', 'antidiüretik hormon'],
    explanation: 'Vazopressin (ADH) susuzluk veya aşırı tuz alımı durumunda salgılanarak idrarı yoğunlaştırır ve su tasarrufu sağlar.',
  },
];

export const BIYO_T2_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'biyo-t2-match-1',
    concept: 'Negatif Geri Bildirim',
    definition: 'Ayar noktasından oluşan sapmayı tersine çevirerek vücut ısısı ve kan şekeri gibi dengeleri koruyan kontrol döngüsü.',
  },
  {
    id: 'biyo-t2-match-2',
    concept: 'Pozitif Geri Bildirim',
    definition: 'Doğumda oksitosin artışı veya kan pıhtılaşmasında olduğu gibi değişimi hedefe kadar aynı yönde güçlendiren döngü.',
  },
  {
    id: 'biyo-t2-match-3',
    concept: 'Kontraktil Koful',
    definition: 'Tatlı su tek hücrelilerinde ozmozla giren fazla suyu ATP harcayarak dışarı pompalayan organel.',
  },
  {
    id: 'biyo-t2-match-4',
    concept: 'İnsülin – Glukagon',
    definition: 'Pankreastan salgılanıp karaciğer üzerinden kan glikozunu birbirine zıt (antagonist) düzenleyen hormon çifti.',
  },
  {
    id: 'biyo-t2-match-5',
    concept: 'Kalsitonin – Parathormon',
    definition: 'Kan kalsiyum düzeyini kemik, böbrek ve bağırsak üzerinden zıt yönlü dengeleyen hormon çifti.',
  },
  {
    id: 'biyo-t2-match-6',
    concept: 'ADH (Vazopressin)',
    definition: 'Hipotalamusta üretilip arka hipofizden salgılanan ve böbreklerden su geri emilimini artıran hormon.',
  },
  {
    id: 'biyo-t2-match-7',
    concept: 'Aldosteron',
    definition: 'Böbrek üstü kabuğundan salgılanarak böbreklerde Na+ geri emilimini ve K+ atılımını düzenleyen hormon.',
  },
  {
    id: 'biyo-t2-match-8',
    concept: 'Starling Hipotezi',
    definition: 'Kılcal damar ile doku sıvısı arasındaki süzülme ve geri emilimi KB–KOB basınç farkıyla açıklayan model.',
  },
  {
    id: 'biyo-t2-match-9',
    concept: 'Ödem',
    definition: 'Lenf tıkanması, yüksek tansiyon veya KOB düşüşü sonucu doku sıvısında aşırı su birikmesi.',
  },
  {
    id: 'biyo-t2-match-10',
    concept: 'Bohr Etkisi',
    definition: 'Aktif dokularda CO2 artışı ve pH düşüşüyle hemoglobinin oksijene ilgisinin azalıp O2’yi bırakması.',
  },
  {
    id: 'biyo-t2-match-11',
    concept: 'Bikarbonat (HCO3-)',
    definition: 'Kandaki CO2’nin ~%70’ini plazmada taşıyan ve kan pH’ını 7,4 civarında tutan temel tampon iyonu.',
  },
  {
    id: 'biyo-t2-match-12',
    concept: 'Sürfaktan',
    definition: 'Alveol iç yüzey gerilimini düşürerek keseciklerin çökmesini önleyen lipoprotein madde.',
  },
  {
    id: 'biyo-t2-match-13',
    concept: 'Glomerulus',
    definition: 'İki atardamar arasında yüksek sabit kan basıncıyla yalnızca pasif süzülme yapan böbrek kılcalı.',
  },
  {
    id: 'biyo-t2-match-14',
    concept: 'Salgılama (Sekresyon)',
    definition: 'H+, K+ ve bazı ilaçların ATP harcanarak kılcallardan doğrudan proksimal ve distal tüpe aktif aktarımı.',
  },
  {
    id: 'biyo-t2-match-15',
    concept: 'Hemodiyaliz',
    definition: 'Böbrek yetmezliğinde izotonik diyalizat ve yarı geçirgen zarla kandan üre ve fazla iyonların difüzyonla temizlenmesi.',
  },
  {
    id: 'biyo-t2-match-16',
    concept: 'Eritropoietin',
    definition: 'Düşük oksijen durumunda böbreklerden salgılanarak kemik iliğinde alyuvar üretimini hızlandıran hormon.',
  },
];

export const BIYO_T2_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'biyo-t2-unit-tf1',
    statement: 'Negatif geri bildirim iç dengeyi bozan zararlı bir süreçtir; homeostaziyi yalnızca pozitif geri bildirim korur.',
    isTrue: false,
    correction: 'Yanlıştır; homeostaziyi koruyan ana mekanizma sapmayı tersine çeviren negatif geri bildirimdir.',
    subtopicTag: 'Geri Bildirim Mekanizmaları',
  },
  {
    id: 'biyo-t2-unit-tf2',
    statement: 'İskelet kaslarında depolanan glikojen, uzun açlıkta glukagon etkisiyle kana serbest glikoz olarak verilir.',
    isTrue: false,
    correction: 'Yanlıştır; iskelet kasları glikojeni yalnızca kendi enerjisi için kullanır, kana glikoz veren organ karaciğerdir.',
    subtopicTag: 'Endokrin Düzenleme',
  },
  {
    id: 'biyo-t2-unit-tf3',
    statement: 'ADH ve oksitosin hipotalamusta üretilir, arka hipofizde depolanarak gerektiğinde kana salgılanır.',
    isTrue: true,
    correction: 'Doğrudur; arka hipofiz kendi hormonunu üretmez, hipotalamusun bu iki hormonunu depolar ve salgılar.',
    subtopicTag: 'Hipotalamus-Hipofiz Ekseni',
  },
  {
    id: 'biyo-t2-unit-tf4',
    statement: 'Kan basıncı kılcal damarlarda toplardamarlara göre daha düşüktür.',
    isTrue: false,
    correction: 'Yanlıştır; kan basıncı Atardamar > Kılcal damar > Toplardamar sırasıyla sürekli düşer. Kılcalda en düşük olan kan akış hızıdır.',
    subtopicTag: 'Dolaşım ve Damarlar',
  },
  {
    id: 'biyo-t2-unit-tf5',
    statement: 'Kandaki plazma proteinlerinin azalması kan ozmotik basıncını düşürerek ödem oluşumuna neden olur.',
    isTrue: true,
    correction: 'Doğrudur; KOB düştüğünde toplardamar ucunda geri emilim yetersiz kalır ve dokuda sıvı birikir.',
    subtopicTag: 'Starling Hipotezi ve Ödem',
  },
  {
    id: 'biyo-t2-unit-tf6',
    statement: 'Egzersizde solunumun hızlanmasını tetikleyen birincil sinyal kandaki CO2 artışı ve kan pH’ının düşmesidir.',
    isTrue: true,
    correction: 'Doğrudur; omurilik soğanı ve kemoreseptörler pH düşüşüne (H+ artışına) doğrudan yanıt verir.',
    subtopicTag: 'Solunum Kontrolü',
  },
  {
    id: 'biyo-t2-unit-tf7',
    statement: 'Bohr etkisine göre aktif dokularda kan pH’ı düştüğünde hemoglobin oksijeni dokulara daha kolay bırakır.',
    isTrue: true,
    correction: 'Doğrudur; artan CO2 ve düşen pH hemoglobinin O2’ye ilgisini azaltır.',
    subtopicTag: 'Bohr Etkisi',
  },
  {
    id: 'biyo-t2-unit-tf8',
    statement: 'Amonyak böbrek nefronlarında üreye dönüştürülür ve süzülen ürenin %100’ü idrarla atılır.',
    isTrue: false,
    correction: 'Yanlıştır; üre karaciğerde sentezlenir ve böbrekte süzülen ürenin yaklaşık %50’si geri emilir.',
    subtopicTag: 'Nefron ve Azotlu Atıklar',
  },
  {
    id: 'biyo-t2-unit-tf9',
    statement: 'Glomerulustan Bowman kapsülüne süzülme ATP harcanmadan yüksek kan basıncıyla gerçekleşir.',
    isTrue: true,
    correction: 'Doğrudur; ATP harcanan aşamalar aktif geri emilim ve salgılamadır.',
    subtopicTag: 'İdrar Oluşumu',
  },
  {
    id: 'biyo-t2-unit-tf10',
    statement: 'Şekersiz diyabet hastalarının idrarında yüksek miktarda glikoz bulunur.',
    isTrue: false,
    correction: 'Yanlıştır; şekersiz diyabet ADH eksikliğidir, kan şekeri normaldir ve idrarda glikoz yoktur.',
    subtopicTag: 'Homeostazi Bozuklukları',
  },
  {
    id: 'biyo-t2-unit-tf11',
    statement: 'Hemodiyaliz sıvısı saf su değildir; kanla izotonik hazırlanır ve normal düzeyde glikoz içerir.',
    isTrue: true,
    correction: 'Doğrudur; böylece kandaki glikoz kaybedilmez ve yalnızca üre ile fazla iyonlar difüzyonla temizlenir.',
    subtopicTag: 'Hemodiyaliz',
  },
  {
    id: 'biyo-t2-unit-tf12',
    statement: 'Kronik böbrek yetmezliği olan bireylerde eritropoietin hormonunun azalmasına bağlı anemi (kansızlık) görülebilir.',
    isTrue: true,
    correction: 'Doğrudur; böbrekler alyuvar üretimini uyaran eritropoietinin ana kaynağıdır.',
    subtopicTag: 'Sistemlerin Eş Güdümü',
  },
];
