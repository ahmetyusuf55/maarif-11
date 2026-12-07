import type { TopicContentData } from '../../curriculum-index';

const AKSIYON_POTANSIYELI_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 270" width="100%" role="img" aria-label="Nöronda aksiyon potansiyeli grafiği: polarizasyon -70 mV, eşik değer -55 mV, depolarizasyon +40 mV, repolarizasyon ve hiperpolarizasyon">
  <rect x="0" y="0" width="640" height="270" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Nöron Zarında Aksiyon Potansiyeli Evreleri (mV - ms)</text>

  <!-- Grafik Eksenleri -->
  <line x1="88" y1="46" x2="88" y2="225" stroke="#334155" stroke-width="2"/>
  <line x1="88" y1="225" x2="596" y2="225" stroke="#334155" stroke-width="2"/>
  <text x="32" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 32 138)">Zar Potansiyeli (mV)</text>
  <text x="342" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Zaman (milisaniye)</text>

  <!-- Yatay Referans Çizgileri -->
  <line x1="88" y1="68" x2="585" y2="68" stroke="#e2e8f0" stroke-dasharray="4 4"/>
  <text x="80" y="72" text-anchor="end" font-size="10.5" font-weight="600" fill="#dc2626">+40</text>

  <line x1="88" y1="115" x2="585" y2="115" stroke="#e2e8f0" stroke-dasharray="4 4"/>
  <text x="80" y="119" text-anchor="end" font-size="10.5" fill="#64748b">0</text>

  <line x1="88" y1="168" x2="585" y2="168" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text x="80" y="172" text-anchor="end" font-size="10.5" font-weight="700" fill="#b45309">-55</text>
  <text x="582" y="162" text-anchor="end" font-size="10" font-weight="700" fill="#b45309">Eşik Değer (-55 mV)</text>

  <line x1="88" y1="186" x2="585" y2="186" stroke="#94a3b8" stroke-dasharray="4 4"/>
  <text x="80" y="190" text-anchor="end" font-size="10.5" font-weight="600" fill="#0f172a">-70</text>

  <!-- Aksiyon Potansiyeli Eğrisi -->
  <path d="M 92 186 L 185 186 Q 210 186 226 168 L 266 68 Q 275 56 285 68 L 340 198 Q 368 214 404 195 Q 430 186 465 186 L 575 186" fill="none" stroke="#059669" stroke-width="3.2" stroke-linecap="round"/>

  <!-- Evre İşaretleri -->
  <circle cx="140" cy="186" r="4.5" fill="#475569"/>
  <text x="140" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">1. Polarizasyon</text>

  <circle cx="248" cy="112" r="4.5" fill="#dc2626"/>
  <text x="195" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">2. Depolarizasyon</text>
  <text x="195" y="115" text-anchor="middle" font-size="9.5" fill="#b91c1c">(Na+ kanalları açılır)</text>

  <circle cx="314" cy="130" r="4.5" fill="#2563eb"/>
  <text x="382" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">3. Repolarizasyon</text>
  <text x="382" y="115" text-anchor="middle" font-size="9.5" fill="#1e40af">(K+ dışarı çıkar)</text>

  <circle cx="372" cy="205" r="4.5" fill="#7c3aed"/>
  <text x="392" y="219" text-anchor="start" font-size="10" font-weight="700" fill="#6d28d9">4. Hiperpolarizasyon</text>

  <circle cx="515" cy="186" r="4.5" fill="#059669"/>
  <text x="515" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">Na+/K+ Pompası</text>
</svg>`;

const AKSIYON_SORU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 220" width="100%" role="img" aria-label="I, II, III ve IV ile numaralandırılmış aksiyon potansiyeli evreleri grafiği">
  <rect x="0" y="0" width="580" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="70" y1="28" x2="70" y2="188" stroke="#334155" stroke-width="2"/>
  <line x1="70" y1="188" x2="545" y2="188" stroke="#334155" stroke-width="2"/>
  <text x="26" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 26 110)">mV</text>
  <text x="310" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Zaman</text>

  <line x1="70" y1="48" x2="540" y2="48" stroke="#e2e8f0" stroke-dasharray="4 4"/>
  <text x="62" y="52" text-anchor="end" font-size="10.5" fill="#334155">+40</text>
  <line x1="70" y1="132" x2="540" y2="132" stroke="#f59e0b" stroke-dasharray="5 4"/>
  <text x="62" y="136" text-anchor="end" font-size="10.5" fill="#b45309">-55</text>
  <line x1="70" y1="152" x2="540" y2="152" stroke="#94a3b8" stroke-dasharray="4 4"/>
  <text x="62" y="156" text-anchor="end" font-size="10.5" fill="#334155">-70</text>

  <path d="M 74 152 L 165 152 Q 190 152 204 132 L 242 48 Q 252 38 262 48 L 315 166 Q 345 182 385 160 Q 415 152 450 152 L 535 152" fill="none" stroke="#0f766e" stroke-width="3"/>

  <rect x="108" y="122" width="28" height="20" rx="5" fill="#e2e8f0"/>
  <text x="122" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">I</text>

  <rect x="192" y="76" width="28" height="20" rx="5" fill="#fee2e2"/>
  <text x="206" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">II</text>

  <rect x="296" y="76" width="32" height="20" rx="5" fill="#dbeafe"/>
  <text x="312" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">III</text>

  <rect x="336" y="168" width="32" height="20" rx="5" fill="#ede9fe"/>
  <text x="352" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">IV</text>
</svg>`;

export const BIYO_T1_K2_CONTENT: TopicContentData = {
  id: 'biyo-t1-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'biyo-t1-k2-b1',
      type: 'text',
      title: '1. Duyu Reseptörleri: Uyaranı Biyolojik Sinyale Dönüştüren Kapılar',
      paragraphs: [
        'İç ve dış çevreden gelen ışık, ses, basınç, sıcaklık veya kimyasal molekül gibi farklı enerji biçimlerini algılayıp sinir sisteminin anlayabileceği elektriksel uyarılara (impuls) dönüştüren özelleşmiş hücre ya da sinir uçlarına duyu reseptörü denir.',
        'Her reseptör yalnızca özelleştiği uyaran türüne karşı düşük eşik değerine sahiptir. Ancak gözümüze gelen ışık da, kulağımıza gelen ses dalgası da duyu nöronlarına aktarıldıktan sonra tamamen aynı doğada elektrokimyasal impulslar olarak taşınır. Beynimizin ışığı görüntü, ses dalgasını melodi olarak ayırt etmesinin sebebi impulsun yapısı değil, bu impulsların beyin kabuğunda ulaştığı farklı değerlendirme merkezleridir.',
      ],
    },
    {
      id: 'biyo-t1-k2-b2',
      type: 'table',
      title: 'İnsanda Temel Duyu Reseptörü Çeşitleri',
      headers: ['Reseptör Tipi', 'Algıladığı Uyaran', 'Vücutta Bulunduğu Başlıca Yerler'],
      rows: [
        ['Fotoreseptör', 'Görünür ışık dalgaları', 'Gözün ağ tabakası (retina — çomak ve koni hücreleri)'],
        ['Mekanoreseptör', 'Ses titreşimi, basınç, dokunma, denge', 'İç kulak (Korti organı, yarım daire kanalları), deri'],
        ['Kemoreseptör', 'Mukusta/sıvıda çözünen kimyasallar', 'Burun sarı bölgesi (koku), dil tat tomurcukları (tat)'],
        ['Termoreseptör', 'Sıcaklık ve soğukluk değişimleri', 'Deri (Krause ve Ruffini cisimcikleri), hipotalamus'],
        ['Ağrı Reseptörü (Nosiseptör)', 'Doku hasarı, aşırı basınç veya kimyasal tahriş', 'Beyin dokusu hariç neredeyse tüm organlarda serbest sinir uçları'],
      ],
    },
    {
      id: 'biyo-t1-k2-b3',
      type: 'text',
      title: '2. Nöronun Yapısı, İmpuls İletimi ve Aksiyon Potansiyeli',
      paragraphs: [
        'Sinir sisteminin temel yapı ve görev birimi olan nöron; uyarıları alan kısa ve çok dallı dendritler, metabolik olayların yürütüldüğü hücre gövdesi (soma) ve uyarıyı hedef hücreye ileten uzun aksondan oluşur. Bazı nöronların aksonları glia hücreleri (ÇSS’de Schwann hücreleri, MSS’de oligodendrositler) tarafından oluşturulan miyelin kılıf ile sarılıdır. Miyelin kılıfın kesintiye uğradığı Ranvier boğumları arasında gerçekleşen atlamalı iletim, impuls hızını miyelinsiz nöronlara göre yaklaşık 10 kat artırır.',
        'Dinlenme hâlindeki bir nöronda (polarizasyon) hücre içi hücre dışına göre negatif yüklüdür (yaklaşık $-70\\text{ mV}$). Hücre dışında $Na^+$ derişimi, hücre içinde ise $K^+$ ve negatif yüklü protein derişimi yüksektir; bu denge ATP harcayan $Na^+/K^+$ pompası ile korunur.',
        'Nörona eşik değerde ($-55\\text{ mV}$) veya üzerinde bir uyarı geldiğinde voltaj kapılı $Na^+$ kanalları açılır, $Na^+$ iyonları hücre içine hızla difüze olur ve zar potansiyeli $+40\\text{ mV}$ düzeyine yükselir (depolarizasyon). Ardından $Na^+$ kanalları kapanır, $K^+$ kanalları açılarak $K^+$ dışarı çıkar ve zar yeniden negatif değere döner (repolarizasyon). Kısa süreli aşırı negatifleşmenin (hiperpolarizasyon) ardından $Na^+/K^+$ pompası iyon dağılımını ilk dinlenme konumuna getirir.',
      ],
    },
    {
      id: 'biyo-t1-k2-b4',
      type: 'visual',
      title: 'Nöronda Aksiyon Potansiyeli ve İyon Kanallarının İşleyişi',
      description:
        'Dinlenme potansiyelindeki (-70 mV) bir nöronda eşik değer (-55 mV) aşıldığında voltaj kapılı Na+ kanallarının açılmasıyla depolarizasyon (+40 mV), K+ kanallarının açılmasıyla repolarizasyon ve kısa bir hiperpolarizasyon süreci yaşanır. Elektrokimyasal bir süreç olan impuls iletimi sırasında hücresel solunum hızlanır, ATP ve O2 tüketimi ile CO2 ve ısı üretimi artar.',
      svgMarkup: AKSIYON_POTANSIYELI_SVG,
      caption: 'Şekil 1.2: Aksiyon potansiyeli sırasında zar potansiyelindeki elektriksel değişimler.',
    },
    {
      id: 'biyo-t1-k2-b5',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Uyaran Şiddeti Artınca İmpuls Hızı Artmaz!',
      content:
        'Çok sıcak bir cisme dokunulduğunda ılık bir cisme göre daha şiddetli tepki vermemizin nedeni impulsun akson boyunca daha hızlı gitmesi DEĞİLDİR! Tek bir nöronda eşik değer aşıldıktan sonra uyaran şiddeti ne kadar artarsa artsın aksiyon potansiyelinin genliği ve iletim hızı sabit kalır (ya hep ya hiç yasası). Uyaran şiddeti arttıkça değişen şey; birim zamanda oluşan impuls sayısı (frekansı) ve uyarılan nöron sayısıdır. İmpuls hızını yalnızca miyelin kılıf varlığı, akson çapı ve Ranvier boğumu sayısı gibi yapısal özellikler belirler.',
    },
    {
      id: 'biyo-t1-k2-b6',
      type: 'text',
      title: '3. Sinapslarda Kimyasal İletim ve Seçici Direnç',
      paragraphs: [
        'Bir nöronun akson ucu (sinaptik yumru) ile diğer nöronun dendriti veya hedef efektör hücre arasındaki mikroskobik boşluğa sinaps denir. Aksiyon potansiyeli akson ucuna ulaştığında zarındaki $Ca^{2+}$ kanalları açılır ve hücre içine giren kalsiyum iyonları, içinde nörotransmitter maddeler (asetilkolin, dopamin, serotonin, noradrenalin, histamin vb.) bulunan sinaptik keseciklerin ekzositozla boşluğa salınmasını sağlar.',
        'Sinaptik boşlukta difüzyonla ilerleyen nörotransmitterler, komşu hücrenin zarındaki özgül reseptörlere bağlanır. Bu bağlanma komşu nöronda $Na^+$ girişini tetikleyip yeni impuls başlatıyorsa kolaylaştırıcı (uyarıcı) sinaps; $Cl^-$ girişi ya da $K^+$ çıkışıyla hücreyi hiperpolarize edip iletimi engelliyorsa durdurucu (engelleyici) sinaps söz konusudur. İletim tamamlandığında nörotransmitterler enzimlerle parçalanır veya geri emilir. Kimyasal mekanizma nedeniyle sinaptik iletim akson içi iletimden daha yavaştır ve daima aksondan dendrite doğru tek yönlüdür.',
      ],
    },
    {
      id: 'biyo-t1-k2-b7',
      type: 'text',
      title: '4. Duyu Organlarının Temel İşleyişi (Göz, Kulak, Burun, Dil, Deri)',
      paragraphs: [
        'Göz, dıştan içe sert tabaka (önde şeffaf kornea), damar tabaka (iris, göz bebeği, mercek, kirpiksi cisim) ve ağ tabakadan (retina) oluşur. Işık kornea ve mercekte kırılarak retina üzerindeki sarı beneğe (fovea) ters düşürülür. Sarı beneğin merkezinde renkli ve parlak ışıkta görmeyi sağlayan koni reseptörleri, çevresinde ise loş ışıkta siyah-beyaz görmeyi sağlayan çomak reseptörleri yoğunlaşmıştır. Optik sinirin çıktığı kör noktada fotoreseptör bulunmaz. Yakına bakarken kirpiksi kaslar kasılır, asıcı bağlar gevşer ve mercek bombeleşerek (kalınlaşarak) kırıcılığını artırır (göz uyumu).',
        'Kulak hem işitme hem denge organıdır. Ses dalgaları kulak zarını titreştirir; orta kulaktaki çekiç, örs ve üzengi kemikleri titreşimi kuvvetlendirerek oval pencereye aktarır. Orta kulaktaki Östaki borusu yutağa açılarak kulak zarının iki yanındaki hava basıncını dengeler. İç kulaktaki salyangozun (koklea) içindeki Korti organı ses titreşimlerini impulsa dönüştürürken; yarım daire kanalları dönme (dinamik denge), tulumcuk ve kesecikteki otolit taşları ise yer çekimine göre konum (statik denge) algısında görev alır.',
        'Burundaki koku reseptörleri özelleşmiş nöronlardır ve koku duyusu diğer tüm duyulardan farklı olarak talamusa uğramadan doğrudan uç beyne iletilir. Aynı kokuya uzun süre maruz kalındığında reseptörler yorulur ve koku adaptasyonu gelişir. Dildeki tat tomurcukları ve burundaki koku hücreleri yalnızca sıvıda/mukusta çözünmüş molekülleri algılayabilir. Deri ise üst deri (epidermis) ve alt derideki (dermis) mekano-, termo- ve ağrı reseptörleriyle dokunma, basınç ve sıcaklığı algılar.',
      ],
    },
    {
      id: 'biyo-t1-k2-b8',
      type: 'table',
      title: 'Başlıca Göz Kusurları, Nedenleri ve Düzeltme Mercekleri',
      headers: ['Göz Kusuru', 'Yapısal Neden', 'Görüntünün Düştüğü Yer', 'Düzeltme Yöntemi'],
      rows: [
        ['Miyop (Uzağı net görememe)', 'Göz küresinin önden arkaya uzaması veya merceğin normalden şişkin olması', 'Retinanın önü', 'Kalın kenarlı (ıraksak) mercek'],
        ['Hipermetrop (Yakını net görememe)', 'Göz küresinin önden arkaya kısalması veya merceğin normalden ince olması', 'Retinanın arkası', 'İnce kenarlı (yakınsak) mercek'],
        ['Astigmat (Bulanık görme)', 'Kornea veya göz merceği yüzeyinin kavisinde düzensizlik', 'Retinada tek noktaya odaklanamama', 'Silindirik mercek'],
        ['Presbitlik (Yaşa bağlı yakını görememe)', 'İlerleyen yaşla göz merceğinin esnekliğini yitirip uyum yapamaması', 'Retinanın arkası', 'İnce kenarlı (yakınsak) mercek'],
      ],
    },
    {
      id: 'biyo-t1-k2-b9',
      type: 'note',
      variant: 'info',
      title: 'Günlük Hayat Bağlantısı: Nezle Olduğumuzda Yemeklerin Tadı Neden Kaçar?',
      content:
        'Grip veya nezle sırasında burun mukozası aşırı mukus salgıladığı için yiyeceklerden yükselen uçucu koku molekülleri sarı bölgedeki kemoreseptörlere ulaşamaz. Beyin, lezzet algısının büyük bölümünü tat tomurcuklarından ve koku merkezinden gelen sinyalleri bütünleştirerek oluşturduğundan, koku alamadığımızda yemekler tatsız gibi algılanır. Benzer şekilde uçak iniş-kalkışlarında sakız çiğnemek ya da yutkunmak Östaki borusunu açarak orta kulak basıncını dış atmosfer basıncıyla dengeler.',
    },
    {
      id: 'biyo-t1-k2-b10',
      type: 'simulation',
      simulationId: 'sim-biyo-noron-duyu',
      title: 'Aksiyon Potansiyeli, Sinaps ve Göz Uyumu Stüdyosu',
      intro:
        'Uyarı şiddetini eşik değerin altında ve üzerinde değiştirerek aksiyon potansiyeli eğrisini test edin; miyelin kılıfın iletim hızına etkisini ve göz kusurlarında odaklanmayı inceleyin.',
    },
  ],
  questions: [
    {
      id: 'biyo-t1-k2-q1',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Duyu Reseptörleri',
      difficulty: 'temel',
      question:
        'Aşağıdaki duyu organı ve içerdiği temel reseptör çeşidi eşleştirmelerinden hangisi doğrudur?',
      options: [
        'Göz (Retina) – Mekanoreseptör',
        'İç kulak (Korti organı) – Kemoreseptör',
        'Burun (Sarı bölge) – Kemoreseptör',
        'Dil (Tat tomurcukları) – Fotoreseptör',
        'İç kulak (Yarım daire kanalları) – Termoreseptör',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Gözde fotoreseptörler, iç kulaktaki Korti organı ve yarım daire kanallarında mekanoreseptörler bulunur.',
        'Dil ve burun ise mukusta/tükürükte çözünen kimyasal molekülleri algılayan kemoreseptörler taşır.',
        'Bu nedenle doğru eşleştirme C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k2-q2',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Nöron ve İmpuls',
      difficulty: 'temel',
      question:
        'Bir nöronda impuls iletim hızını artıran temel yapısal faktörler aşağıdakilerden hangisinde birlikte verilmiştir?',
      options: [
        'Miyelin kılıf bulunması ve akson çapının geniş olması',
        'Uyaran şiddetinin artırılması ve sinaps sayısının artması',
        'Miyelin kılıfın olmaması ve akson çapının daralması',
        'Ranvier boğumu sayısının aşırı artması ve uyarı süresinin uzaması',
        'Dendrit sayısının azalması ve eşik değerin yükselmesi',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Miyelin kılıf Ranvier boğumları arasında atlamalı iletim sağlayarak impuls hızını yaklaşık 10 kat artırır.',
        'Akson çapının geniş olması ise iç elektriksel direnci düşürdüğü için iletimi hızlandırır.',
        'Uyaran şiddeti ve süresi tek bir nörondaki iletim hızını değiştirmez; sinaps sayısının artması ise kimyasal geçişten dolayı toplam iletimi yavaşlatır. Doğru cevap A şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k2-q3',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Aksiyon Potansiyeli',
      difficulty: 'orta',
      svgVisual: AKSIYON_SORU_SVG,
      question:
        'Bir nöron zarında aksiyon potansiyeli sırasında gerçekleşen elektriksel değişimler grafikte I, II, III ve IV ile gösterilmiştir. Buna göre hangi evrede voltaj kapılı $Na^+$ kanalları açılarak $Na^+$ iyonları hücre içine hızla geçer?',
      options: ['Yalnız I', 'Yalnız II', 'Yalnız III', 'II ve III', 'III ve IV'],
      correctIndex: 1,
      solutionSteps: [
        'I evresi dinlenme potansiyelidir (polarizasyon, -70 mV).',
        'II evresi eşik değer (-55 mV) aşıldıktan sonra zar potansiyelinin +40 mV değerine fırladığı depolarizasyon evresidir; bu yükselişi voltaj kapılı Na+ kanallarının açılıp Na+ iyonlarının hücre içine girmesi sağlar.',
        'III evresi K+ çıkışıyla gerçekleşen repolarizasyon, IV evresi ise hiperpolarizasyondur. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k2-q4',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Nöron ve İmpuls',
      difficulty: 'orta',
      question:
        'Bir nörona önce eşik değerde, ardından eşik değerin üç katı şiddetinde bir uyaran uygulanıyor. İkinci uygulamada aşağıdakilerden hangisinde artış görülmesi beklenir?',
      options: [
        'Tek bir aksiyon potansiyelinin genliği (+40 mV tepe değeri)',
        'İmpulsun akson boyunca ilerleme hızı',
        'Birim zamanda oluşturulan impuls sayısı (impuls frekansı)',
        'Nöronun eşik değeri',
        'Miyelin kılıf kalınlığı',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Tek bir sinir teli "ya hep ya hiç" yasasına uyar; eşik değer aşıldıktan sonra aksiyon potansiyelinin genliği ve iletim hızı sabit kalır.',
        'Uyaran şiddetinin artması, nöronun birim zamanda daha sık ateşlenmesine yani impuls frekansının artmasına yol açar.',
        'Doğru seçenek C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k2-q5',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Sinaptik İletim',
      difficulty: 'orta',
      question:
        'Bir sinapsta impulsun birinci nörondan ikinci nörona aktarılması sırasında gerçekleşen olaylar aşağıda karışık verilmiştir:\n1. Nörotransmitterlerin sinaptik boşlukta difüzyonla ilerlemesi\n2. Akson ucuna gelen impulsun $Ca^{2+}$ kanallarını açması\n3. Komşu nöronun dendrit zarındaki $Na^+$ kanallarının açılması\n4. Sinaptik keseciklerden ekzositozla nörotransmitter salgılanması\nBu olayların doğru gerçekleşme sırası hangisidir?',
      options: ['2 - 4 - 1 - 3', '4 - 2 - 1 - 3', '2 - 1 - 4 - 3', '1 - 2 - 4 - 3', '2 - 4 - 3 - 1'],
      correctIndex: 0,
      solutionSteps: [
        'İlk olarak aksiyon potansiyeli akson ucuna ulaşınca voltaj kapılı Ca2+ kanalları açılır ve hücre içine Ca2+ girer (2).',
        'Artan Ca2+ derişimi, sinaptik keseciklerin zarla kaynaşarak ekzositozla nörotransmitter salmasını tetikler (4).',
        'Salınan nörotransmitterler sinaptik boşluktan difüzyonla geçer (1) ve postsinaptik dendrit reseptörlerine bağlanarak Na+ kanallarını açar (3). Doğru sıra 2 - 4 - 1 - 3 (A şıkkı).',
      ],
    },
    {
      id: 'biyo-t1-k2-q6',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Göz ve Görme',
      difficulty: 'orta',
      question:
        'Uzağı bulanık gören, ancak yakındaki yazıları net okuyabilen bir öğrencinin göz muayenesinde görüntünün retinanın önünde oluştuğu saptanmıştır. Bu öğrencinin göz kusuru ve kullanması gereken mercek türü hangisidir?',
      options: [
        'Hipermetrop – İnce kenarlı mercek',
        'Miyop – Kalın kenarlı mercek',
        'Astigmat – Silindirik mercek',
        'Presbitlik – Kalın kenarlı mercek',
        'Miyop – İnce kenarlı mercek',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Göz küresinin normalden uzun veya merceğin fazla kırıcı olması sonucu görüntünün retinanın önüne düşmesi miyop kusurudur (uzağı net görememe).',
        'Işınları biraz dağıtarak odak noktasını geriye, tam retina üzerine çekmek için kalın kenarlı (ıraksak) mercek kullanılır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k2-q7',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Göz Uyumu',
      difficulty: 'orta',
      question:
        'Pencereden uzaktaki bir dağa bakarken aniden önündeki kitabın satırlarına odaklanan bir bireyin gözünde aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'Kirpiksi kaslar gevşer, göz merceği incelir.',
        'Asıcı bağlar gerilir, merceğin kırıcılığı azalır.',
        'Kirpiksi kaslar kasılır, asıcı bağlar gevşer ve mercek kalınlaşarak kırıcılığı artar.',
        'Göz bebeği aşırı büyür ve kornea düzleşir.',
        'Görüntü sarı benekten kör noktaya kaydırılır.',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Yakındaki bir cisme odaklanırken (yakın uyumu) kirpiksi (siliyer) kaslar kasılır.',
        'Kirpiksi kasların kasılması merceği tutan asıcı bağların gevşemesine yol açar; böylece esnek mercek bombeleşip kalınlaşır ve ışığı daha fazla kırar.',
        'Doğru seçenek C şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k2-q8',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Kulak ve Denge',
      difficulty: 'temel',
      question:
        'İnsanda iç kulakta yer alan yapılardan hangisi ses dalgalarının elektriksel impulsa dönüştürülmesinden doğrudan sorumludur?',
      options: [
        'Yarım daire kanalları',
        'Östaki borusu',
        'Tulumcuk ve kesecik',
        'Korti organı',
        'Çekiç, örs ve üzengi kemikleri',
      ],
      correctIndex: 3,
      solutionSteps: [
        'İç kulaktaki salyangoz (koklea) kanalının içinde bulunan Korti organı, tüylü mekanoreseptör hücreleriyle işitme uyarısını impulsa dönüştürür.',
        'Yarım daire kanalları ile tulumcuk-kesecik dengeden; çekiç-örs-üzengi ile Östaki borusu ise orta kulakta iletim ve basınç dengesinden sorumludur. Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k2-q9',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Duyu Organları',
      difficulty: 'ileri',
      question:
        'Aydınlık bir odadan karanlık bir odaya ilk girdiğimizde çevremizdeki cisimlerin önce rengini değil, bir süre sonra yalnızca siyah-beyaz siluetlerini seçebilmemiz aşağıdakilerden hangisiyle açıklanır?',
      options: [
        'Koni reseptörlerinin loş ışıkta daha düşük eşik değerine sahip olmasıyla',
        'Çomak reseptörlerinin loş ışıkta görev yapması ve karanlıkta rodopsin pigmentinin yeniden sentezlenmesiyle',
        'Kör noktadaki fotoreseptörlerin yalnızca karanlıkta aktifleşmesiyle',
        'Karanlıkta talamusun renk sinyallerini omurilik soğanına yönlendirmesiyle',
        'Merceğin karanlıkta tamamen saydamlığını yitirmesiyle',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Retinadaki koni hücreleri parlak ışıkta ve renkli görmede etkilidir; karanlıkta yeterince uyarılamazlar.',
        'Çomak (çubuk) hücreleri ise düşük ışık şiddetine duyarlıdır ve siyah-beyaz görmeyi sağlar. Aydınlıkta parçalanmış olan rodopsin pigmentinin karanlıkta yeniden sentezlenmesi birkaç dakika sürdüğü için karanlığa uyum zaman alır.',
        'Doğru seçenek B şıkkıdır.',
      ],
    },
    {
      id: 'biyo-t1-k2-q10',
      topicId: 'biyo-t1-k2',
      subtopicTag: 'Sinaptik İletim',
      difficulty: 'ileri',
      question:
        'Bazı nörotoksinler sinaptik boşlukta asetilkolin nörotransmitterini parçalayan asetilkolinesteraz enzimini inhibe (baskı) etmektedir. Bu toksine maruz kalan bir bireyin sinaps bölgesinde aşağıdakilerden hangisinin görülmesi beklenir?',
      options: [
        'Presinaptik akson ucunda kalsiyum kanalları tamamen kapanır.',
        'Asetilkolin reseptörlere uzun süre bağlı kalacağından hedef hücre (ör. kas) sürekli uyarılır ve kramplar oluşur.',
        'Sinapstaki kimyasal iletim aksondan dendrite değil ters yöne döner.',
        'Komşu nöron hiç uyarılamadığı için tamamen gevşek felç gelişir.',
        'Nöronun miyelin kılıfı anında eriyerek Ranvier boğumları kaybolur.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Normal sinaptik iletimde görevini tamamlayan asetilkolin, asetilkolinesteraz enzimiyle hızla parçalanır ve komşu hücre dinlenmeye geçer.',
        'Bu enzim inhibe edildiğinde asetilkolin sinaptik boşlukta birikir ve postsinaptik zarın sürekli depolarize olmasına yol açar.',
        'Sonuç olarak hedef kaslarda durmayan kasılmalar (spastik kramplar) ortaya çıkar. Doğru cevap B şıkkıdır.',
      ],
    },
  ],
  matchingPairs: [
    {
      id: 'biyo-t1-k2-m1',
      concept: 'Depolarizasyon',
      definition: 'Voltaj kapılı Na+ kanallarının açılmasıyla zar potansiyelinin -70 mV’den +40 mV’ye yükselmesi.',
    },
    {
      id: 'biyo-t1-k2-m2',
      concept: 'Miyelin Kılıf',
      definition: 'Ranvier boğumlarında atlamalı iletim sağlayarak impuls hızını artıran yalıtkan kılıf.',
    },
    {
      id: 'biyo-t1-k2-m3',
      concept: 'Nörotransmitter',
      definition: 'Sinaptik keseciklerden ekzositozla salgılanıp komşu hücreyi uyaran veya durduran kimyasal haberci.',
    },
    {
      id: 'biyo-t1-k2-m4',
      concept: 'Korti Organı',
      definition: 'İç kulaktaki salyangoz içinde bulunan ve ses titreşimlerini impulsa çeviren işitme yapısı.',
    },
    {
      id: 'biyo-t1-k2-m5',
      concept: 'Sarı Benek (Fovea)',
      definition: 'Retinada ışığın odaklandığı, renkli görmeyi sağlayan koni reseptörlerinin yoğunlaştığı bölge.',
    },
    {
      id: 'biyo-t1-k2-m6',
      concept: 'Yarım Daire Kanalları',
      definition: 'İç kulakta yer alan ve başın dönme hareketlerini (dinamik denge) algılayan mekanoreseptörlü yapı.',
    },
  ],
  trueFalseCards: [
    {
      id: 'biyo-t1-k2-tf1',
      statement: 'Gözden ve kulaktan çıkan duyu nöronları beyne farklı yapıda elektriksel impulslar taşır.',
      isTrue: false,
      correction: 'Yanlıştır; tüm nöronlardaki impulsların elektrokimyasal doğası aynıdır. Farklı algı, impulsların beyinde ulaştığı farklı merkezlerden kaynaklanır.',
      subtopicTag: 'Duyu Reseptörleri',
    },
    {
      id: 'biyo-t1-k2-tf2',
      statement: 'İmpuls iletimi sırasında nöronlarda ATP tüketimi, O2 kullanımı ve ısı üretimi artar.',
      isTrue: true,
      correction: 'Doğrudur; impuls iletimi elektrokimyasal bir olaydır ve özellikle Na+/K+ pompası yoğun ATP tüketir.',
      subtopicTag: 'Nöron ve İmpuls',
    },
    {
      id: 'biyo-t1-k2-tf3',
      statement: 'Koku duyusu talamusa uğramadan doğrudan uç beyindeki koku merkezine iletilir.',
      isTrue: true,
      correction: 'Doğrudur; koku hariç diğer tüm duyular önce talamusta sınıflandırılıp beyin kabuğuna gönderilir.',
      subtopicTag: 'Duyu Organları',
    },
    {
      id: 'biyo-t1-k2-tf4',
      statement: 'Sinapslardaki kimyasal iletim, akson boyunca gerçekleşen elektriksel iletimden daha hızlıdır.',
      isTrue: false,
      correction: 'Yanlıştır; nörotransmitter salgılanması ve difüzyonu zaman aldığı için sinaptik iletim akson içi iletimden daha yavaştır.',
      subtopicTag: 'Sinaptik İletim',
    },
    {
      id: 'biyo-t1-k2-tf5',
      statement: 'Miyop göz kusurunda görüntü retinanın arkasına düşer ve ince kenarlı mercekle düzeltilir.',
      isTrue: false,
      correction: 'Yanlıştır; miyopta görüntü retinanın önüne düşer ve kalın kenarlı (ıraksak) mercekle düzeltilir.',
      subtopicTag: 'Göz ve Görme',
    },
    {
      id: 'biyo-t1-k2-tf6',
      statement: 'Tek bir sinir telinde uyaran şiddeti eşik değerin üzerine çıktıkça aksiyon potansiyelinin genliği de orantılı olarak büyür.',
      isTrue: false,
      correction: 'Yanlıştır; ya hep ya hiç yasasına göre genlik sabit kalır, yalnızca birim zamandaki impuls sayısı (frekans) artar.',
      subtopicTag: 'Aksiyon Potansiyeli',
    },
  ],
};
