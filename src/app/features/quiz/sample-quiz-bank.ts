import type { QuizQuestion, SubjectId } from '../../core/models/curriculum.models';

export const SAMPLE_QUIZ_BANK: Record<SubjectId, QuizQuestion[]> = {
  matematik: [
    {
      id: 'sample-mat-1',
      question:
        'Aşağıdaki birim çember diyagramında $P(\\theta)$ noktası 2. bölgede ve $\\theta = 150^\\circ$ olarak işaretlenmiştir. Buna göre $\\cos(150^\\circ) + \\sin(150^\\circ)$ toplamı kaçtır?',
      svgVisual: `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
        <line x1="20" y1="90" x2="200" y2="90" stroke="#94a3b8" stroke-width="1.2"/>
        <line x1="110" y1="15" x2="110" y2="165" stroke="#94a3b8" stroke-width="1.2"/>
        <circle cx="110" cy="90" r="56" fill="none" stroke="#1e293b" stroke-width="1.5"/>
        <line x1="110" y1="90" x2="61.5" y2="62" stroke="#2563eb" stroke-width="2"/>
        <line x1="61.5" y1="62" x2="61.5" y2="90" stroke="#059669" stroke-width="1.5" stroke-dasharray="3 2"/>
        <circle cx="61.5" cy="62" r="4" fill="#2563eb"/>
        <text x="38" y="54" font-size="11" font-weight="600" fill="#1e293b">P(150°)</text>
        <text x="172" y="84" font-size="10" fill="#475569">x</text>
        <text x="116" y="26" font-size="10" fill="#475569">y</text>
      </svg>`,
      options: [
        '$\\frac{1 - \\sqrt{3}}{2}$',
        '$\\frac{1 + \\sqrt{3}}{2}$',
        '$\\frac{\\sqrt{3} - 1}{2}$',
        '$-\\frac{1}{2}$',
        '$\\frac{\\sqrt{2}}{2}$',
      ],
      correctIndex: 0,
      solutionSteps: [
        '150° açısı 2. bölgededir: $\\cos(150^\\circ) = -\\cos(30^\\circ) = -\\frac{\\sqrt{3}}{2}$.',
        '2. bölgede sinüs pozitiftir: $\\sin(150^\\circ) = \\sin(30^\\circ) = \\frac{1}{2}$.',
        'İki değer toplandığında $\\frac{1 - \\sqrt{3}}{2}$ elde edilir.',
      ],
      solutionLatex: '\\cos(150^\\circ) + \\sin(150^\\circ) = -\\frac{\\sqrt{3}}{2} + \\frac{1}{2} = \\frac{1 - \\sqrt{3}}{2}',
      difficulty: 'temel',
      subtopicTag: 'Birim Çember ve Trigonometrik Oranlar',
    },
    {
      id: 'sample-mat-2',
      question: '$f(x) = 3\\sin(2x - \\frac{\\pi}{3}) + 1$ fonksiyonunun esas periyodu kaçtır?',
      options: ['$\\frac{\\pi}{2}$', '$\\pi$', '$2\\pi$', '$3\\pi$', '$4\\pi$'],
      correctIndex: 1,
      solutionSteps: [
        '$\\sin(ax + b)$ biçimindeki fonksiyonların esas periyodu $T = \\frac{2\\pi}{|a|}$ formülüyle bulunur.',
        'Burada $a = 2$ olduğundan $T = \\frac{2\\pi}{|2|} = \\pi$ olur.',
      ],
      solutionLatex: 'T = \\frac{2\\pi}{|2|} = \\pi',
      difficulty: 'temel',
      subtopicTag: 'Trigonometrik Dönüşüm ve Periyot',
    },
    {
      id: 'sample-mat-3',
      question:
        'Bir korelasyon analizinde iki nicel değişken arasındaki doğrusal ilişki katsayısı $r = -0.89$ olarak hesaplanmıştır. Bu veri seti için aşağıdaki yorumlardan hangisi doğrudur?',
      options: [
        'Değişkenler arasında zayıf pozitif ilişki vardır.',
        'Değişkenler arasında güçlü negatif doğrusal ilişki vardır.',
        'Bir değişken kesinlikle diğerinin nedenidir.',
        'Serpme diyagramındaki noktalar yatay eksene paraleldir.',
        'Korelasyon katsayısı 1’den büyük olduğu için hatalıdır.',
      ],
      correctIndex: 1,
      solutionSteps: [
        '$r$ değeri $-1$ ile $+1$ arasında yer alır ve mutlak değeri 1’e yaklaştıkça doğrusal ilişki güçlenir.',
        '$r = -0.89$ işareti negatif olduğu için ters yönlü ve güçlü bir doğrusal eğilim gösterir; ancak korelasyon tek başına nedensellik kanıtlamaz.',
      ],
      difficulty: 'orta',
      subtopicTag: 'Serpme Diyagramı ve Korelasyon',
    },
    {
      id: 'sample-mat-4',
      question: '$\\log_2(x - 3) = 4$ denklemini sağlayan $x$ değeri kaçtır?',
      options: ['$11$', '$13$', '$16$', '$19$', '$21$'],
      correctIndex: 3,
      solutionSteps: [
        'Logaritma tanımına göre $\\log_2(x - 3) = 4 \\iff x - 3 = 2^4$.',
        '$x - 3 = 16 \\implies x = 19$ bulunur ve $x - 3 > 0$ tanım şartını sağlar.',
      ],
      solutionLatex: 'x - 3 = 2^4 = 16 \\implies x = 19',
      difficulty: 'temel',
      subtopicTag: 'Logaritmik Denklemler',
    },
  ],
  fizik: [
    {
      id: 'sample-fiz-1',
      question:
        'Şekildeki sürtünmesiz $30^\\circ$ eğik düzlem üzerindeki $m = 4\\text{ kg}$ kütleli cismin aşağı yönlü ivmesi kaç $\\text{m/s}^2$ olur? ($g = 10\\text{ m/s}^2$, $\\sin 30^\\circ = 0.5$)',
      svgVisual: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
        <polygon points="30,130 210,130 210,40" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
        <rect x="115" y="55" width="32" height="22" transform="rotate(-26.5 131 66)" fill="#6366f1" fill-opacity="0.25" stroke="#4f46e5" stroke-width="1.5"/>
        <text x="58" y="122" font-size="11" font-weight="600" fill="#1e293b">30°</text>
        <text x="122" y="46" font-size="11" font-weight="600" fill="#4338ca">m = 4 kg</text>
      </svg>`,
      options: ['$2$', '$4$', '$5$', '$8$', '$10$'],
      correctIndex: 2,
      solutionSteps: [
        'Sürtünmesiz eğik düzlemde hareket doğrultusundaki net kuvvet $F_{\\text{net}} = m \\cdot g \\cdot \\sin 30^\\circ$ dir.',
        '$a = \\frac{F_{\\text{net}}}{m} = g \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5\\text{ m/s}^2$ bulunur.',
      ],
      solutionLatex: 'a = g \\sin 30^\\circ = 10 \\cdot 0.5 = 5\\text{ m/s}^2',
      difficulty: 'temel',
      subtopicTag: 'Serbest Cisim Diyagramı ve Dinamik',
    },
    {
      id: 'sample-fiz-2',
      question:
        'Hava direncinin ihmal edildiği ortamda yerden $h = 45\\text{ m}$ yükseklikten serbest bırakılan bir cisim kaç saniyede yere çarpar? ($g = 10\\text{ m/s}^2$)',
      options: ['$2$', '$3$', '$4$', '$4.5$', '$9$'],
      correctIndex: 1,
      solutionSteps: [
        'Serbest düşmede alınan yol $h = \\frac{1}{2} g t^2$ bağıntısıyla verilir.',
        '$45 = \\frac{1}{2} \\cdot 10 \\cdot t^2 \\implies t^2 = 9 \\implies t = 3\\text{ s}$ bulunur.',
      ],
      solutionLatex: 't = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{90}{10}} = 3\\text{ s}',
      difficulty: 'temel',
      subtopicTag: 'Serbest Düşme',
    },
    {
      id: 'sample-fiz-3',
      question:
        'Bir transformatörün primer sarım sayısı $N_p = 200$, sekonder sarım sayısı $N_s = 1000$ dir. Primere $V_p = 40\\text{ V}$ alternatif gerilim uygulanırsa sekonder çıkış gerilimi $V_s$ kaç Volt olur?',
      options: ['$8\\text{ V}$', '$40\\text{ V}$', '$120\\text{ V}$', '$200\\text{ V}$', '$400\\text{ V}$'],
      correctIndex: 3,
      solutionSteps: [
        'İdeal transformatörde gerilimler oranı sarım sayıları oranına eşittir: $\\frac{V_p}{V_s} = \\frac{N_p}{N_s}$.',
        '$\\frac{40}{V_s} = \\frac{200}{1000} \\implies V_s = 200\\text{ V}$ elde edilir.',
      ],
      solutionLatex: 'V_s = V_p \\cdot \\frac{N_s}{N_p} = 40 \\cdot 5 = 200\\text{ V}',
      difficulty: 'orta',
      subtopicTag: 'Transformatörler ve Alternatif Akım',
    },
    {
      id: 'sample-fiz-4',
      question:
        'Kırıcılık indisi $n_1 = 1.5$ olan camdan $n_2 = 1.0$ olan havaya geçen ışın için sınır açısının sinüsü $\\sin\\theta_s$ kaçtır?',
      options: ['$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{3}{4}$', '$\\frac{3}{2}$'],
      correctIndex: 2,
      solutionSteps: [
        'Snell yasasında kırılma açısı $90^\\circ$ alındığında $n_1 \\sin\\theta_s = n_2 \\sin 90^\\circ$ olur.',
        '$1.5 \\cdot \\sin\\theta_s = 1.0 \\cdot 1 \\implies \\sin\\theta_s = \\frac{1}{1.5} = \\frac{2}{3}$.',
      ],
      solutionLatex: '\\sin\\theta_s = \\frac{n_2}{n_1} = \\frac{1}{1.5} = \\frac{2}{3}',
      difficulty: 'orta',
      subtopicTag: 'Işığın Kırılması ve Tam Yansıma',
    },
  ],
  kimya: [
    {
      id: 'sample-kim-1',
      question:
        '$25^\\circ\\text{C}$ deki $0.01\\text{ M}$ sulu $\\text{HCl}$ (kuvvetli asit) çözeltisinin $\\text{pH}$ değeri kaçtır?',
      options: ['$1$', '$2$', '$4$', '$12$', '$13$'],
      correctIndex: 1,
      solutionSteps: [
        'Kuvvetli asit $\\text{HCl}$ suda %100 iyonlaşır: $[\\text{H}^+] = 0.01 = 10^{-2}\\text{ M}$.',
        '$\\text{pH} = -\\log[\\text{H}^+] = -\\log(10^{-2}) = 2$ bulunur.',
      ],
      solutionLatex: '\\text{pH} = -\\log(10^{-2}) = 2',
      difficulty: 'temel',
      subtopicTag: 'Asit-Baz Dengesi ve pH',
    },
    {
      id: 'sample-kim-2',
      question:
        'Şekildeki potansiyel enerji - tepkime koordinatı grafiğinde katalizör eklendiğinde hangi değer değişir?',
      svgVisual: `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
        <line x1="25" y1="20" x2="25" y2="130" stroke="#64748b" stroke-width="1.3"/>
        <line x1="25" y1="130" x2="225" y2="130" stroke="#64748b" stroke-width="1.3"/>
        <path d="M 35 80 Q 115 15 195 108" fill="none" stroke="#d97706" stroke-width="2"/>
        <path d="M 35 80 Q 115 48 195 108" fill="none" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="108" y="24" font-size="10" fill="#b45309">Ea1</text>
        <text x="108" y="54" font-size="10" fill="#047857">Ea2</text>
        <text x="155" y="143" font-size="10" fill="#475569">Tepkime Koordinatı</text>
      </svg>`,
      options: [
        'Tepkime entalpisi ($\\Delta H$)',
        'Girenlerin potansiyel enerjisi',
        'Ürünlerin potansiyel enerjisi',
        'İleri aktivasyon enerjisi ($E_a$)',
        'Denge sabiti ($K_c$)',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Katalizör alternatif bir tepkime mekanizması sunarak hem ileri hem geri aktivasyon enerjisini ($E_a$) aynı miktarda düşürür.',
        'Giren ve ürün enerjileri ile $\\Delta H$ ve $K_c$ değerleri katalizörden etkilenmez.',
      ],
      difficulty: 'temel',
      subtopicTag: 'Tepkime Hızı ve Katalizör',
    },
    {
      id: 'sample-kim-3',
      question:
        '$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$) denge tepkimesinde sabit hacimde sıcaklık artırılırsa ne gerçekleşir?',
      options: [
        'Denge ürünler yönüne kayar, $K_c$ artar.',
        'Denge girenler yönüne kayar, $K_c$ azalır.',
        'Denge yönü değişmez, yalnızca hız artar.',
        '$\\text{NH}_3$ derişimi artar, $K_c$ sabit kalır.',
        'Tepkime tamamen durur.',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Ekzotermik tepkimede ($\\Delta H < 0$) ısı ürünler tarafındadır.',
        'Le Chatelier ilkesine göre sıcaklık artırıldığında denge ısıyı azaltacak şekilde girenler yönüne kayar ve $K_c$ küçülür.',
      ],
      difficulty: 'orta',
      subtopicTag: 'Kimyasal Denge ve Le Chatelier',
    },
    {
      id: 'sample-kim-4',
      question:
        'Oda koşullarında $\\text{AgCl}$ katısının çözünürlük çarpımı $K_{\\text{çç}} = 1.6 \\times 10^{-10}$ dur. $\\text{AgCl}$ katısının $0.1\\text{ M}$ $\\text{NaCl}$ çözeltisindeki molar çözünürlüğü kaç $\\text{M}$ olur?',
      options: [
        '$1.6 \\times 10^{-9}$',
        '$1.6 \\times 10^{-10}$',
        '$4.0 \\times 10^{-5}$',
        '$1.6 \\times 10^{-11}$',
        '$0.1$',
      ],
      correctIndex: 0,
      solutionSteps: [
        'Ortak iyon $[\\text{Cl}^-] \\approx 0.1\\text{ M}$ alınır (ihmal kuralı).',
        '$K_{\\text{çç}} = [\\text{Ag}^+][\\text{Cl}^-] = s \\cdot 0.1 = 1.6 \\times 10^{-10} \\implies s = 1.6 \\times 10^{-9}\\text{ M}$.',
      ],
      solutionLatex: 's = \\frac{1.6 \\times 10^{-10}}{10^{-1}} = 1.6 \\times 10^{-9}\\text{ M}',
      difficulty: 'ileri',
      subtopicTag: 'Çözünürlük Dengesi ve Ortak İyon',
    },
  ],
  biyoloji: [
    {
      id: 'sample-biyo-1',
      question:
        'Bir iskelet kasının kasılması sırasında sarkomer yapısında gerçekleşen değişimlerle ilgili aşağıdakilerden hangisi yanlıştır?',
      svgVisual: `<svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg">
        <line x1="35" y1="20" x2="35" y2="100" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="205" y1="20" x2="205" y2="100" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="35" y1="40" x2="95" y2="40" stroke="#059669" stroke-width="2.5"/>
        <line x1="145" y1="40" x2="205" y2="40" stroke="#059669" stroke-width="2.5"/>
        <line x1="70" y1="60" x2="170" y2="60" stroke="#475569" stroke-width="4.5"/>
        <line x1="35" y1="80" x2="95" y2="80" stroke="#059669" stroke-width="2.5"/>
        <line x1="145" y1="80" x2="205" y2="80" stroke="#059669" stroke-width="2.5"/>
        <text x="28" y="114" font-size="10" font-weight="600" fill="#0f172a">Z</text>
        <text x="200" y="114" font-size="10" font-weight="600" fill="#0f172a">Z</text>
        <text x="108" y="30" font-size="10" fill="#047857">H bandı</text>
      </svg>`,
      options: [
        'Z çizgileri birbirine yaklaşır.',
        'I bandının boyu kısalır.',
        'H bandı daralır veya kaybolur.',
        'A bandının boyu kısalır.',
        'Aktin ve miyozin ipliklerinin boyu değişmez.',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Huxley kayan iplikler modeline göre aktin iplikleri miyozin ipliklerinin arasına kayar.',
        'A bandı miyozin ipliğinin boyuna eşit olduğu için kasılma ve gevşemede boyu değişmez.',
      ],
      difficulty: 'temel',
      subtopicTag: 'Destek ve Hareket (Sarkomer)',
    },
    {
      id: 'sample-biyo-2',
      question:
        'Kanda yükselen glikoz düzeyinin normale düşürülmesinde pankreas beta hücrelerinden salgılanan ve karaciğerde glikojen sentezini uyaran hormon hangisidir?',
      options: ['Glukagon', 'İnsülin', 'Adrenalin', 'Tiroksin', 'Kortizol'],
      correctIndex: 1,
      solutionSteps: [
        'Kan şekeri yükseldiğinde negatif geri bildirimle pankreasın beta hücreleri insülin salgılar.',
        'İnsülin, glikozun hücrelere geçişini ve karaciğerde glikojen olarak depolanmasını sağlar.',
      ],
      difficulty: 'temel',
      subtopicTag: 'Endokrin Sistem ve Homeostazi',
    },
    {
      id: 'sample-biyo-3',
      question:
        'Bir nefronda süzülme sonrası proksimal tüpte normal koşullarda %100 oranında geri emilen madde aşağıdakilerden hangisidir?',
      options: ['Üre', 'Kreatinin', 'Glikoz', 'Sodyum iyonu', 'Su'],
      correctIndex: 2,
      solutionSteps: [
        'Sağlıklı bir bireyde Bowman kapsülüne geçen glikoz ve amino asitlerin tamamı proksimal tüpten aktif taşıma ile geri emilir.',
        'İdrarda glikoza rastlanmaması normal böbrek eşiği göstergesidir.',
      ],
      difficulty: 'orta',
      subtopicTag: 'Boşaltım Sistemi ve Nefron',
    },
    {
      id: 'sample-biyo-4',
      question:
        'Yoğun egzersiz sırasında kanda $\\text{CO}_2$ miktarının artması sonucu kan $\\text{pH}$ değerinin düşmesi, solunum merkezini uyararak soluk alıp vermeyi hızlandırır. Bu durum hangi kavramla doğrudan açıklanır?',
      options: [
        'Pozitif fototropizma',
        'Aktif bağışıklık hafızası',
        'Negatif geri bildirimli homeostazi',
        'Otomatik refleks kaybı',
        'Nöronlarda miyelin yıkımı',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Artan $\\text{CO}_2$, su ile birleşip $\\text{H}^+$ iyonu oluşturarak kan $\\text{pH}$ değerini düşürür.',
        'Omurilik soğanı ve pons uyarılarak solunum hızlanır; fazla $\\text{CO}_2$ atılıp pH yeniden dengelenir (negatif geri bildirim).',
      ],
      solutionLatex: '\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}^+ + \\text{HCO}_3^-',
      difficulty: 'orta',
      subtopicTag: 'Solunum ve pH Homeostazisi',
    },
  ],
};
