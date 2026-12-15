import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  KIM_T1_EK_MATCHING_PAIRS,
  KIM_T1_EK_PAROLLA_ITEMS,
  KIM_T1_EK_UNIT_EXAM_QUESTIONS,
  KIM_T1_K1_EK_BLOCKS,
  KIM_T1_K1_EK_QUESTIONS,
  KIM_T1_K2_EK_BLOCKS,
  KIM_T1_K2_EK_QUESTIONS,
  KIM_T1_K3_EK_BLOCKS,
  KIM_T1_K3_EK_QUESTIONS,
  KIM_T1_K4_EK_BLOCKS,
  KIM_T1_K4_EK_QUESTIONS,
} from './tema-1-etkilesim.ek.data';

export const KIM_T1_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'kim-t1-m1',
    concept: 'Ekzotermik Tepkime',
    definition: 'Gerçekleşirken dışarıya ısı veren, ürünlerin toplam entalpisinin girenlerden küçük olduğu tepkime (ΔH < 0).',
  },
  {
    id: 'kim-t1-m2',
    concept: 'Standart Oluşum Entalpisi (ΔH°f)',
    definition: '1 mol bileşiğin standart şartlarda (25 °C, 1 atm) kendi kararlı elementlerinden oluşmasındaki ısı değişimi.',
  },
  {
    id: 'kim-t1-m3',
    concept: 'Bağ Enerjisi',
    definition: 'Gaz hâlindeki 1 mol kovalent bağı standart koşullarda kırmak için verilmesi gereken enerji.',
  },
  {
    id: 'kim-t1-m4',
    concept: 'Aktifleşme Enerjisi (Ea)',
    definition: 'Giren taneciklerin etkin çarpışma yaparak ürüne dönüşebilmesi için aşması gereken en küçük enerji engeli.',
  },
  {
    id: 'kim-t1-m5',
    concept: 'Aktifleşmiş Kompleks',
    definition: 'Tepkime sırasında maksimum potansiyel enerjiye sahip, kararsız ve kısa ömürlü ara geçiş yapısı.',
  },
  {
    id: 'kim-t1-m6',
    concept: 'Katalizör',
    definition: 'Tepkimede harcanmadan alternatif bir yol açıp aktifleşme enerjisini düşürerek tepkimeyi hızlandıran madde.',
  },
  ...KIM_T1_EK_MATCHING_PAIRS,
];

export const KIM_T1_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'kim-t1-tf1',
    statement: 'Standart koşullarda elementlerin en kararlı hâllerinin molar oluşum entalpisi sıfır kabul edilir.',
    isTrue: true,
    correction: 'Örneğin O₂(g), H₂(g), Fe(k) ve C(grafit) için ΔH°f = 0 kJ/mol değerindedir.',
  },
  {
    id: 'kim-t1-tf2',
    statement: 'Bir tepkimede katalizör kullanılması, tepkimenin entalpi değişimini (ΔH) küçültür.',
    isTrue: false,
    correction: 'Katalizör ileri ve geri aktifleşme enerjilerini aynı miktarda düşürür; ΔH = Ea(ileri) - Ea(geri) değişmez.',
  },
  {
    id: 'kim-t1-tf3',
    statement: 'Kimyasal bağ kırılması her zaman endotermik, yeni bağ oluşumu her zaman ekzotermiktir.',
    isTrue: true,
    correction: 'Atomları birbirinden ayırmak için enerji gerekir; bağ kurulduğunda sistem kararlılaşıp dışarıya enerji verir.',
  },
  {
    id: 'kim-t1-tf4',
    statement: 'Sıcaklık artırıldığında hem endotermik hem de ekzotermik tepkimelerin hızı artar.',
    isTrue: true,
    correction: 'Sıcaklık artışı taneciklerin ortalama kinetik enerjisini ve eşik enerjisini aşan tanecik sayısını artırır.',
  },
  {
    id: 'kim-t1-tf5',
    statement: 'Tepkime hızı denkleminde katı ve saf sıvı maddelerin derişimleri yer alır.',
    isTrue: false,
    correction: 'Sabit sıcaklıkta saf katı ve sıvıların derişimleri sabit olduğundan hız bağıntısında yalnızca gazlar ve sulu çözeltiler yazılır.',
  },
  {
    id: 'kim-t1-tf6',
    statement: 'Azot gazının (N₂) yanması hariç tüm yanma tepkimeleri ekzotermiktir.',
    isTrue: true,
    correction: 'N₂ molekülündeki güçlü üçlü bağ nedeniyle azotun yanması endotermiktir; diğer yanmalar ısı verir.',
  },
];

export const KIM_T1_K1_CONTENT: TopicContentData = {
  id: 'kim-t1-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t1-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Doğal Gaz, Kömür ve Hidrojenin Enerji Verimi Nasıl Karşılaştırılır?',
      content:
        'Doğal gaz (CH₄), kömür (C) ve hidrojen gazından (H₂) hangisi 1 gram başına en fazla ısı enerjisi verir ve yanma ürünleri çevreye nasıl etki eder? Besin etiketlerindeki kalori değerleri kalorimetre kabında nasıl ölçülür?',
    },
    {
      id: 'kim-t1-k1-b2',
      type: 'text',
      title: '1. Endotermik ve Ekzotermik Olaylar',
      paragraphs: [
        'Sabit basınç altında gerçekleşen bir fiziksel veya kimyasal olayda sistemin ısı kapsamındaki değişime tepkime entalpisi ($\\Delta H$) denir. Çevreden ısı alarak gerçekleşen olaylara endotermik ($\\Delta H > 0$; erime, buharlaşma, elektroliz, fotosentez), çevreye ısı vererek gerçekleşen olaylara ekzotermik ($\\Delta H < 0$; donma, yoğuşma, nötralleşme, azot hariç yanma) denir.',
        'Yakıtların ve besinlerin verimliliği genellikle 1 gram maddenin yanmasıyla açığa çıkan enerji (kJ/g) ile ölçülür. Hidrojen gazı (H$_2$) gram başına çok yüksek enerji ($\\approx 142\\text{ kJ/g}$) verir ve yandığında yalnızca su buharı oluşturduğu için sıfır karbon emisyonlu temiz bir yakıttır.',
      ],
    },
    {
      id: 'kim-t1-k1-b3',
      type: 'formula',
      title: 'Tepkime Entalpisi ve Kalorimetre Isı Bağıntısı',
      latex: '\\Delta H = \\sum H_{\\text{ürünler}} - \\sum H_{\\text{girenler}}, \\qquad Q = m \\cdot c \\cdot \\Delta T',
      displayMode: true,
      description:
        'ΔH < 0 ise tepkime ekzotermik (ürünler daha düşük enerjili ve daha kararlı), ΔH > 0 ise endotermiktir. 1 kcal = 4,184 kJ’dir.',
      variables: [
        { symbol: '\\Delta H', meaning: 'Sabit basınçtaki tepkime entalpisi (kJ veya kJ/mol)' },
        { symbol: 'Q', meaning: 'Kalorimetredeki suyun aldığı ya da verdiği ısı (J)' },
        { symbol: 'c', meaning: 'Suyun öz ısısı (4,18 J/g·°C)' },
      ],
    },
    {
      id: 'kim-t1-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Ekzotermik Tepkimede ΔH’nin Eksi İşareti "Negatif Enerji" Demek Değildir!',
      content:
        'ΔH = -890 kJ ifadesindeki eksi işareti enerjinin yönünü gösterir; yani sistem dışarıya 890 kJ ısı vermiştir. "Açığa çıkan ısı kaç kJ’dir?" sorusunun yanıtı her zaman pozitif (+890 kJ) olarak ifade edilir.',
    },
    {
      id: 'kim-t1-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Metan Gazının Yanmasıyla Açığa Çıkan Isı',
      paragraphs: [
        'Soru: $\\text{CH}_4(g) + 2\\text{O}_2(g) \\rightarrow \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(s)$ tepkimesinin molar yanma entalpisi $\\Delta H = -890\\text{ kJ/mol}$’dür. $8\\text{ gram}$ $\\text{CH}_4$ tamamen yakıldığında kaç $\\text{kJ}$ ısı açığa çıkar? ($\\text{CH}_4 = 16\\text{ g/mol}$)',
        'Adım 1: Mol sayısı $n = \\frac{m}{M_A} = \\frac{8}{16} = 0{,}5\\text{ mol}$ $\\text{CH}_4$ bulunur.',
        'Adım 2: $1\\text{ mol}$ yakıldığında $890\\text{ kJ}$ ısı açığa çıktığına göre $0{,}5\\text{ mol}$ yakıldığında $0{,}5 \\cdot 890 = 445\\text{ kJ}$ ısı açığa çıkar.',
      ],
    },
    {
      id: 'kim-t1-k1-b6',
      type: 'simulation',
      simulationId: 'sim-kim-kalorimetre',
      title: 'Sanal Kalorimetre ve Yakıt Enerjisi Laboratuvarı',
      intro: 'Metan, etanol ve hidrojen yakıtlarını yakarak su sıcaklığı artışını ve kJ/g verimini kıyaslayın.',
    },
    ...KIM_T1_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t1-k1-q1',
      topicId: 'kim-t1-k1',
      subtopicTag: 'Endotermik ve Ekzotermik Olaylar',
      difficulty: 'temel',
      question: 'Aşağıdaki olaylardan hangisi endotermik ($\\Delta H > 0$) bir değişimdir?',
      options: [
        'Doğal gazın yanması',
        'Su buharının yoğuşması',
        'Suyun elektrolizi ile hidrojen ve oksijen gazına ayrışması',
        'Kuvvetli asit ile bazın nötralleşmesi',
        'Suyun donarak buza dönüşmesi',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Yanma, yoğuşma, nötralleşme ve donma çevreye ısı veren ekzotermik olaylardır.',
        'Suyun elektrolizi sürekli elektrik enerjisi gerektiren endotermik bir kimyasal ayrışmadır. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t1-k1-q2',
      topicId: 'kim-t1-k1',
      subtopicTag: 'Tepkime Entalpisi ve Mol İlişkisi',
      difficulty: 'orta',
      question:
        '$\\text{C}_3\\text{H}_8(g) + 5\\text{O}_2(g) \\rightarrow 3\\text{CO}_2(g) + 4\\text{H}_2\\text{O}(s) + 2200\\text{ kJ}$ tepkimesine göre $11\\text{ g}$ propan ($\\text{C}_3\\text{H}_8$) yakıldığında kaç $\\text{kJ}$ ısı açığa çıkar? ($\\text{C}_3\\text{H}_8 = 44\\text{ g/mol}$)',
      options: ['$275$', '$440$', '$550$', '$1100$', '$2200$'],
      correctIndex: 2,
      solutionSteps: [
        '$n = \\frac{11}{44} = 0{,}25\\text{ mol}$ propan yakılır.',
        '$Q = 0{,}25 \\cdot 2200 = 550\\text{ kJ}$ ısı açığa çıkar. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t1-k1-q3',
      topicId: 'kim-t1-k1',
      subtopicTag: 'Kalorimetre Hesabı',
      difficulty: 'ileri',
      question:
        'Bir kalorimetre kabındaki $200\\text{ g}$ suyun sıcaklığını $20^\\circ\\text{C}$’den $35^\\circ\\text{C}$’ye çıkaran ekzotermik tepkime kaç $\\text{kJ}$ ısı vermiştir? ($c_{\\text{su}} = 4{,}2\\text{ J/g}\\cdot^\\circ\\text{C}$)',
      options: ['$6{,}3$', '$12{,}6$', '$18{,}9$', '$25{,}2$', '$42{,}0$'],
      correctIndex: 1,
      solutionSteps: [
        '$\\Delta T = 35 - 20 = 15^\\circ\\text{C}$’dir.',
        '$Q = m \\cdot c \\cdot \\Delta T = 200 \\cdot 4{,}2 \\cdot 15 = 12600\\text{ J} = 12{,}6\\text{ kJ}$. Doğru cevap B şıkkıdır.',
      ],
    },
    ...KIM_T1_K1_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T1_MATCHING_PAIRS,
  trueFalseCards: KIM_T1_TRUE_FALSE_CARDS,
};

export const KIM_T1_K2_CONTENT: TopicContentData = {
  id: 'kim-t1-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t1-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Tepkimeyi Yakmadan Isı Değişimini Önceden Hesaplayabilir miyiz?',
      content:
        'Bir tepkimeyi laboratuvarda gerçekleştirmeden yalnızca moleküllerdeki bağ kuvvetlerine veya standart oluşum entalpisi tablolarına bakarak tepkimenin ısı verip vermeyeceğini nasıl öngörürüz?',
    },
    {
      id: 'kim-t1-k2-b2',
      type: 'text',
      title: '1. Standart Oluşum Entalpileri ve Bağ Enerjileri',
      paragraphs: [
        'Bir tepkimenin standart entalpi değişimi ($\\Delta H^\\circ$), ürünlerin standart oluşum entalpileri toplamından girenlerin standart oluşum entalpileri toplamının çıkarılmasıyla hesaplanır. Standart koşullarda ($25^\\circ\\text{C}$, $1\\text{ atm}$) elementlerin en kararlı hâllerinin oluşum entalpisi sıfırdır.',
        'Kimyasal tepkimeler alt mikro düzeyde girenlerdeki bağların kırılması (ısı alan) ve ürünlerdeki yeni bağların oluşması (ısı veren) sürecidir. Bu nedenle bağ enerjileri kullanılarak $\\Delta H$ hesaplanırken ürün - giren değil, kırılan bağlar toplamı eksi oluşan bağlar toplamı alınır.',
      ],
    },
    {
      id: 'kim-t1-k2-b3',
      type: 'formula',
      title: 'Oluşum Entalpisi ve Bağ Enerjisiyle ΔH Hesaplama',
      latex: '\\Delta H^\\circ = \\sum n \\cdot \\Delta H^\\circ_f(\\text{ürün}) - \\sum n \\cdot \\Delta H^\\circ_f(\\text{giren}), \\qquad \\Delta H = \\sum E_{\\text{kırılan}} - \\sum E_{\\text{oluşan}}',
      displayMode: true,
      description:
        'Oluşum entalpisinde Ürün - Giren, bağ enerjisinde ise Kırılan (Giren) - Oluşan (Ürün) sırası kullanılır.',
      variables: [
        { symbol: '\\Delta H^\\circ_f', meaning: 'Standart molar oluşum entalpisi (kJ/mol)' },
        { symbol: 'E_{\\text{kırılan}}', meaning: 'Girenlerde koparılan bağların toplam enerjisi (kJ)' },
      ],
    },
    {
      id: 'kim-t1-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Bağ Enerjisi ile Oluşum Entalpisi Formülünün Sırasını Karıştırmayın!',
      content:
        'Standart oluşum entalpilerinde ΔH = Ürünler - Girenler alınırken, bağ enerjilerinde ΔH = Kırılan (Girenler) - Oluşan (Ürünler) alınır. Ayrıca bir tepkime ters çevrilirse ΔH işaret değiştirir; bir katsayıyla çarpılırsa ΔH da aynı sayıyla çarpılır.',
    },
    {
      id: 'kim-t1-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Bağ Enerjilerinden HCl Oluşum Entalpisi',
      paragraphs: [
        'Soru: $\\text{H}_2(g) + \\text{Cl}_2(g) \\rightarrow 2\\text{HCl}(g)$ tepkimesinin $\\Delta H$ değerini bulunuz. (Bağ enerjileri: $\\text{H-H} = 436\\text{ kJ}$, $\\text{Cl-Cl} = 242\\text{ kJ}$, $\\text{H-Cl} = 431\\text{ kJ}$)',
        'Adım 1: Kırılan bağlar: $1(\\text{H-H}) + 1(\\text{Cl-Cl}) = 436 + 242 = 678\\text{ kJ}$.',
        'Adım 2: Oluşan bağlar: $2(\\text{H-Cl}) = 2 \\cdot 431 = 862\\text{ kJ}$.',
        'Adım 3: $\\Delta H = 678 - 862 = -184\\text{ kJ}$ (ekzotermik).',
      ],
    },
    {
      id: 'kim-t1-k2-b6',
      type: 'simulation',
      simulationId: 'sim-kim-bag-entalpi',
      title: 'Bağ Kırılma-Oluşma ve Entalpi Hesaplama Stüdyosu',
      intro: 'Bağları kırıp yeniden oluşturarak potansiyel enerji basamaklarının ΔH değerini nasıl oluşturduğunu görün.',
    },
    ...KIM_T1_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t1-k2-q1',
      topicId: 'kim-t1-k2',
      subtopicTag: 'Standart Oluşum Entalpisi',
      difficulty: 'temel',
      question: 'Standart koşullarda ($25^\\circ\\text{C}$, $1\\text{ atm}$) aşağıdaki maddelerden hangisinin standart oluşum entalpisi sıfırdır?',
      options: ['$\\text{H}_2\\text{O}(s)$', '$\\text{O}_3(g)$', '$\\text{O}_2(g)$', '$\\text{CO}_2(g)$', '$\\text{C}(\\text{elmas})$'],
      correctIndex: 2,
      solutionSteps: [
        'Elementlerin standart koşullardaki en kararlı allotropunun oluşum entalpisi sıfırdır.',
        'Oksijenin en kararlı hâli $\\text{O}_2(g)$, karbonun en kararlı hâli grafittir. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t1-k2-q2',
      topicId: 'kim-t1-k2',
      subtopicTag: 'Oluşum Entalpisi ile ΔH Hesabı',
      difficulty: 'orta',
      question:
        '$\\text{CaCO}_3(k) \\rightarrow \\text{CaO}(k) + \\text{CO}_2(g)$ tepkimesinde $\\Delta H^\\circ_f$ değerleri $\\text{CaCO}_3 = -1207$, $\\text{CaO} = -635$, $\\text{CO}_2 = -394\\text{ kJ/mol}$ olduğuna göre tepkimenin $\\Delta H^\\circ$ değeri kaç $\\text{kJ}$’dir?',
      options: ['$-178$', '$+178$', '$-2236$', '$+572$', '$+966$'],
      correctIndex: 1,
      solutionSteps: [
        '$\\Delta H^\\circ = [(-635) + (-394)] - (-1207) = -1029 + 1207 = +178\\text{ kJ}$.',
        'Tepkime endotermiktir. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'kim-t1-k2-q3',
      topicId: 'kim-t1-k2',
      subtopicTag: 'Bağ Enerjisi Hesabı',
      difficulty: 'ileri',
      question:
        '$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightarrow 2\\text{NH}_3(g)$ tepkimesi için bağ enerjileri $\\text{N}\\equiv\\text{N} = 945$, $\\text{H-H} = 436$, $\\text{N-H} = 391\\text{ kJ/mol}$’dür. Tepkimenin entalpisi kaç $\\text{kJ}$’dir?',
      options: ['$-93$', '$+93$', '$-46{,}5$', '$-186$', '$+186$'],
      correctIndex: 0,
      solutionSteps: [
        'Kırılan: $945 + 3(436) = 945 + 1308 = 2253\\text{ kJ}$.',
        'Oluşan ($2\\text{NH}_3$ içinde $6$ adet $\\text{N-H}$ bağı): $6 \\cdot 391 = 2346\\text{ kJ}$.',
        '$\\Delta H = 2253 - 2346 = -93\\text{ kJ}$. Doğru cevap A şıkkıdır.',
      ],
    },
    ...KIM_T1_K2_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T1_MATCHING_PAIRS,
  trueFalseCards: KIM_T1_TRUE_FALSE_CARDS,
};

export const KIM_T1_K3_CONTENT: TopicContentData = {
  id: 'kim-t1-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t1-k3-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Demirin Paslanması Yıllar Sürerken Kibrit Neden Anında Yanar?',
      content:
        'Hem demirin paslanması hem de kibritin yanması ekzotermik tepkimelerdir. Öyleyse neden biri yıllar içinde yavaşça ilerlerken diğeri saniyeler içinde gerçekleşir?',
    },
    {
      id: 'kim-t1-k3-b2',
      type: 'text',
      title: '1. Çarpışma Teorisi ve Aktivasyon Enerjisi',
      paragraphs: [
        'Çarpışma teorisine göre bir kimyasal tepkimenin gerçekleşebilmesi için giren taneciklerin çarpışması tek başına yeterli değildir; ürün oluşturan etkin çarpışma için iki koşul gerekir: Tanecikler uygun geometrik doğrultuda çarpışmalı ve en az aktifleşme (eşik) enerjisi ($E_a$) kadar kinetik enerjiye sahip olmalıdır.',
        'Aktifleşme enerjisi büyük olan tepkimeler yavaştır, küçük olan tepkimeler hızlıdır. İleri aktifleşme enerjisi ($E_{ai}$) ile geri aktifleşme enerjisi ($E_{ag}$) arasındaki fark tepkime entalpisini verir: $\\Delta H = E_{ai} - E_{ag}$.',
      ],
    },
    {
      id: 'kim-t1-k3-b3',
      type: 'formula',
      title: 'Ortalama Tepkime Hızı ve Stokiyometrik Hız İlişkisi',
      latex: 'r = -\\frac{1}{a}\\frac{\\Delta [A]}{\\Delta t} = +\\frac{1}{c}\\frac{\\Delta [C]}{\\Delta t}, \\qquad \\Delta H = E_{ai} - E_{ag}',
      displayMode: true,
      description:
        'Girenlerin harcanma hızı negatif değişimi pozitife çevirmek için eksi ile çarpılır; maddelerin hızları denkleşmiş tepkimedeki katsayılarıyla doğru orantılıdır.',
      variables: [
        { symbol: '\\Delta [A]', meaning: 'A maddesinin molar derişimindeki değişim (mol/L)' },
        { symbol: 'E_{ai}, E_{ag}', meaning: 'İleri ve geri aktifleşme enerjileri (her zaman pozitif)' },
      ],
    },
    {
      id: 'kim-t1-k3-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Tepkimenin Hızlı Olması ΔH’nin Büyüklüğüne Bağlı Değildir!',
      content:
        'Çok yüksek ısı veren bir tepkime (örneğin elmasın grafite dönüşümü veya oda sıcaklığında metan + oksijen karışımı), aktifleşme enerjisi Ea çok yüksekse son derece yavaş gerçekleşir. Hızı belirleyen şey ΔH değil, aşılması gereken Ea engelidir.',
    },
    {
      id: 'kim-t1-k3-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Stokiyometrik Harcanma ve Oluşma Hızı',
      paragraphs: [
        'Soru: $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightarrow 2\\text{NH}_3(g)$ tepkimesinde $20\\text{ saniye}$ içinde $\\text{H}_2$ derişimi $0{,}8\\text{ M}$’den $0{,}2\\text{ M}$’ye düşüyor. $\\text{H}_2$’nin ortalama harcanma hızını ve $\\text{NH}_3$’ün ortalama oluşma hızını bulunuz.',
        'Adım 1: $r_{\\text{H}_2} = -\\frac{0{,}2 - 0{,}8}{20} = \\frac{0{,}6}{20} = 0{,}03\\text{ M/s}$.',
        'Adım 2: Katsayı oranı $\\frac{r_{\\text{H}_2}}{3} = \\frac{r_{\\text{NH}_3}}{2} \\implies r_{\\text{NH}_3} = \\frac{2}{3} \\cdot 0{,}03 = 0{,}02\\text{ M/s}$ bulunur.',
      ],
    },
    {
      id: 'kim-t1-k3-b6',
      type: 'simulation',
      simulationId: 'sim-kim-carpisma-hiz',
      title: 'Alt Mikro Çarpışma Odası ve Ortalama Hız Grafiği',
      intro: 'Tanecik kinetik enerjisini değiştirerek hangi çarpışmaların etkin olup ürüne dönüştüğünü inceleyin.',
    },
    ...KIM_T1_K3_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t1-k3-q1',
      topicId: 'kim-t1-k3',
      subtopicTag: 'Çarpışma Teorisi',
      difficulty: 'temel',
      question: 'Çarpışma teorisine göre giren taneciklerin ürüne dönüşebilmesi (etkin çarpışma) için aşağıdakilerden hangisi zorunludur?',
      options: [
        'Tepkimenin mutlaka ekzotermik olması',
        'Uygun geometrik doğrultu ve en az aktifleşme enerjisi kadar kinetik enerji',
        'Tepkimenin mutlaka gaz fazında gerçekleşmesi',
        'Ortamda kesinlikle katalizör bulunması',
        'Ürünlerin potansiyel enerjisinin girenlerden yüksek olması',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Etkin çarpışma için hem yeterli enerji ($E \\ge E_a$) hem de uygun geometrik yönelim şarttır.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'kim-t1-k3-q2',
      topicId: 'kim-t1-k3',
      subtopicTag: 'Potansiyel Enerji Diyagramı',
      difficulty: 'orta',
      question:
        'Bir tepkimenin ileri aktifleşme enerjisi $E_{ai} = 75\\text{ kJ}$ ve geri aktifleşme enerjisi $E_{ag} = 115\\text{ kJ}$’dir. Bu tepkimenin entalpisi ($\\Delta H$) kaç $\\text{kJ}$’dir?',
      options: ['$-190$', '$-40$', '$+40$', '$+75$', '$+190$'],
      correctIndex: 1,
      solutionSteps: [
        '$\\Delta H = E_{ai} - E_{ag} = 75 - 115 = -40\\text{ kJ}$.',
        'Tepkime ekzotermiktir. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'kim-t1-k3-q3',
      topicId: 'kim-t1-k3',
      subtopicTag: 'Ortalama Tepkime Hızı',
      difficulty: 'ileri',
      question:
        '$2\\text{N}_2\\text{O}_5(g) \\rightarrow 4\\text{NO}_2(g) + \\text{O}_2(g)$ tepkimesinde $\\text{O}_2$’nin ortalama oluşma hızı $0{,}015\\text{ M/s}$ ise $\\text{N}_2\\text{O}_5$’in harcanma ve $\\text{NO}_2$’nin oluşma hızları sırasıyla kaç $\\text{M/s}$’dir?',
      options: [
        '$0{,}015$ ve $0{,}030$',
        '$0{,}030$ ve $0{,}060$',
        '$0{,}060$ ve $0{,}030$',
        '$0{,}0075$ ve $0{,}060$',
        '$0{,}030$ ve $0{,}015$',
      ],
      correctIndex: 1,
      solutionSteps: [
        '$\\frac{r_{\\text{N}_2\\text{O}_5}}{2} = \\frac{r_{\\text{NO}_2}}{4} = \\frac{r_{\\text{O}_2}}{1} = 0{,}015\\text{ M/s}$.',
        '$r_{\\text{N}_2\\text{O}_5} = 0{,}030\\text{ M/s}$ ve $r_{\\text{NO}_2} = 0{,}060\\text{ M/s}$. Doğru cevap B şıkkıdır.',
      ],
    },
    ...KIM_T1_K3_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T1_MATCHING_PAIRS,
  trueFalseCards: KIM_T1_TRUE_FALSE_CARDS,
};

export const KIM_T1_K4_CONTENT: TopicContentData = {
  id: 'kim-t1-k4',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t1-k4-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Pudra Şekeri Neden Küp Şekerden Hızlı Tepkimeye Girer?',
      content:
        'Aynı kütledeki bir katıyı toz hâline getirmek tepkime hızını neden kat kat artırır? Bir deney tablosundaki başlangıç derişimleri ve hız verilerine bakarak hız denklemini nasıl çıkarırız?',
    },
    {
      id: 'kim-t1-k4-b2',
      type: 'text',
      title: '1. Tepkime Hızına Etki Eden Faktörler ve Hız Sabiti (k)',
      paragraphs: [
        'Tepkime hızını etkileyen 5 temel faktör vardır: tepken cinsi (zıt yüklü iyonlar arası tepkimeler en hızlıdır), derişim, sıcaklık, katılarda temas yüzeyi ve katalizör. Hız sabiti $k$ derişime bağlı değildir; yalnızca tepken cinsine, sıcaklığa, katalizöre ve temas yüzeyine (TSK) bağlıdır.',
        'Tek basamaklı bir tepkimede hız denklemi girenlerdeki gaz ve sulu çözelti maddelerinin derişimlerinin üsleriyle yazılır. Deneysel verilerde bir maddenin derişimi sabit tutulup diğerininki değiştirilerek her maddenin hız üzerindeki üssü (derecesi) belirlenir.',
      ],
    },
    {
      id: 'kim-t1-k4-b3',
      type: 'formula',
      title: 'Hız Denklemi ve Tepkime Derecesi',
      latex: 'r = k \\cdot [A]^x \\cdot [B]^y, \\qquad \\text{Tepkime Derecesi} = x + y',
      displayMode: true,
      description:
        'Katalizör eşik enerjisini (Ea) düşürerek k hız sabitini büyütür. Sıcaklık artışı Ea’yı değiştirmez ancak eşik enerjisini aşan tanecik sayısını ve k’yı artırır.',
      variables: [
        { symbol: 'k', meaning: 'Tepkimeye özgü hız sabiti (derişimden bağımsız)' },
        { symbol: 'x, y', meaning: 'A ve B maddelerine göre tepkime dereceleri' },
      ],
    },
    {
      id: 'kim-t1-k4-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Sıcaklık Artışı Aktifleşme Enerjisini Düşürmez!',
      content:
        'Aktifleşme enerjisini (Ea) değiştirebilen tek etken katalizördür. Sıcaklık artırıldığında Ea engeli sabit kalır; sadece taneciklerin kinetik enerjisi arttığı için engeli aşabilen tanecik sayısı ve etkin çarpışma sıklığı artar.',
    },
    {
      id: 'kim-t1-k4-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Deney Tablosundan Hız Denklemi Bulma',
      paragraphs: [
        'Soru: $A(g) + B(g) \\rightarrow C(g)$ tepkimesinde: (1) $[A]=0{,}1\\text{ M}, [B]=0{,}1\\text{ M} \\implies r = 2 \\cdot 10^{-3}$; (2) $[A]=0{,}2\\text{ M}, [B]=0{,}1\\text{ M} \\implies r = 4 \\cdot 10^{-3}$; (3) $[A]=0{,}1\\text{ M}, [B]=0{,}2\\text{ M} \\implies r = 8 \\cdot 10^{-3}\\text{ M/s}$. Hız denklemini ve derecesini bulunuz.',
        'Adım 1: 1. ve 2. deneyde $[B]$ sabitken $[A]$ 2 katına çıkınca hız 2 katına çıkmıştır ($2^x = 2 \\implies x = 1$).',
        'Adım 2: 1. ve 3. deneyde $[A]$ sabitken $[B]$ 2 katına çıkınca hız 4 katına çıkmıştır ($2^y = 4 \\implies y = 2$).',
        'Adım 3: Hız denklemi $r = k[A][B]^2$, tepkimenin toplam derecesi $1 + 2 = 3$ bulunur.',
      ],
    },
    {
      id: 'kim-t1-k4-b6',
      type: 'simulation',
      simulationId: 'sim-kim-hiz-faktor-deney',
      title: 'Katalizör, Sıcaklık ve Veri Tablosu Hız Laboratuvarı',
      intro: 'Sıcaklık, temas yüzeyi ve katalizör parametrelerini değiştirerek eşik enerjisini aşan tanecik dağılımını gözlemleyin.',
    },
    ...KIM_T1_K4_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t1-k4-q1',
      topicId: 'kim-t1-k4',
      subtopicTag: 'Katalizör Etkisi',
      difficulty: 'temel',
      question: 'Bir kimyasal tepkimeye uygun bir pozitif katalizör eklendiğinde aşağıdakilerden hangisi değişmez?',
      options: [
        'İleri aktifleşme enerjisi ($E_{ai}$)',
        'Geri aktifleşme enerjisi ($E_{ag}$)',
        'Tepkime hız sabiti ($k$)',
        'Tepkime entalpisi ($\\Delta H$)',
        'Tepkimenin mekanizma yolu',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Katalizör hem $E_{ai}$ hem $E_{ag}$ değerini aynı miktarda düşürür ve $k$ sabitini büyütür.',
        'Farkları olan $\\Delta H = E_{ai} - E_{ag}$ değişmez. Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'kim-t1-k4-q2',
      topicId: 'kim-t1-k4',
      subtopicTag: 'Hacim Değişimi ve Hız',
      difficulty: 'orta',
      question:
        'Hız denklemi $r = k \\cdot [X]^2 \\cdot [Y]$ olan gaz fazındaki bir tepkimenin gerçekleştiği kabın hacmi sabit sıcaklıkta yarıya indirilirse tepkime hızı kaç katına çıkar?',
      options: ['$2$', '$4$', '$6$', '$8$', '$16$'],
      correctIndex: 3,
      solutionSteps: [
        'Hacim yarıya inince tüm gazların derişimleri $2$ katına çıkar.',
        '$r_2 = k(2[X])^2(2[Y]) = 4 \\cdot 2 \\cdot r_1 = 8 r_1$. Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'kim-t1-k4-q3',
      topicId: 'kim-t1-k4',
      subtopicTag: 'Hız Sabiti k',
      difficulty: 'ileri',
      question:
        '$\\text{Zn}(k) + 2\\text{HCl}(suda) \\rightarrow \\text{ZnCl}_2(suda) + \\text{H}_2(g)$ tepkimesinde aşağıdakilerden hangisi hız sabiti $k$’yi artırmaz?',
      options: [
        'Sıcaklığı artırmak',
        'Çinko parçasını toz hâline getirmek',
        'Uygun katalizör eklemek',
        'Aynı sıcaklıkta daha derişik $\\text{HCl}$ çözeltisi kullanmak',
        'Çinkoyu küçük talaşlara bölmek',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Derişim artışı tepkime hızını artırır fakat hız sabiti $k$ derişime bağlı değildir.',
        'Sıcaklık, temas yüzeyi ve katalizör $k$’yi artırır. Doğru cevap D şıkkıdır.',
      ],
    },
    ...KIM_T1_K4_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T1_MATCHING_PAIRS,
  trueFalseCards: KIM_T1_TRUE_FALSE_CARDS,
};

export const KIM_T1_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'kim-t1-exam-q1',
    topicId: 'kim-t1-k1',
    subtopicTag: 'Entalpi İşareti ve Kararlılık',
    difficulty: 'temel',
    question:
      'Ekzotermik bir kimyasal tepkime ($\\Delta H < 0$) için aşağıdakilerden hangisi doğrudur?',
    options: [
      'Ürünlerin toplam entalpisi girenlerinkinden büyüktür',
      'Tepkime gerçekleştikçe ortamın sıcaklığı düşer',
      'Düşük sıcaklıkta ürünler girenlerden daha kararlıdır',
      'İleri aktifleşme enerjisi geri aktifleşme enerjisinden büyüktür',
      'Tepkime başladıktan sonra devam etmek için sürekli ısı alır',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Ekzotermik tepkimede $H_{\\text{ürün}} < H_{\\text{giren}}$ olduğundan düşük sıcaklıkta düşük enerjili ürünler daha kararlıdır.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'kim-t1-exam-q2',
    topicId: 'kim-t1-k1',
    subtopicTag: 'Yakıt Enerjisi ve Kalorimetre',
    difficulty: 'orta',
    question:
      'Standart şartlarda $1\\text{ mol}$ $\\text{H}_2(g)$’nin yanmasıyla $286\\text{ kJ}$, $1\\text{ mol}$ $\\text{CH}_4(g)$’nin yanmasıyla $890\\text{ kJ}$ ısı açığa çıkmaktadır. Yakıtların $1\\text{ gram}$ başına verdiği enerjiler kıyaslandığında hangisi doğrudur? ($\\text{H}_2 = 2$, $\\text{CH}_4 = 16\\text{ g/mol}$)',
    options: [
      'Metan gram başına hidrojenden yaklaşık 3 kat fazla enerji verir',
      'Hidrojen gram başına $143\\text{ kJ}$ ile metandan ($\\approx 55{,}6\\text{ kJ/g}$) daha yüksek enerji verir',
      'İki yakıtın gram başına verdiği enerjiler eşittir',
      'Hidrojen yandığında metandan daha fazla $\\text{CO}_2$ üretir',
      'Metanın yanması endotermiktir',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Hidrojen: $\\frac{286}{2} = 143\\text{ kJ/g}$; Metan: $\\frac{890}{16} \\approx 55{,}6\\text{ kJ/g}$.',
      'Hidrojen gram başına daha yüksek enerji verir ve $\\text{CO}_2$ salmaz. Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'kim-t1-exam-q3',
    topicId: 'kim-t1-k2',
    subtopicTag: 'Standart Oluşum Entalpisi',
    difficulty: 'orta',
    question:
      '$\\text{C}_2\\text{H}_4(g) + 3\\text{O}_2(g) \\rightarrow 2\\text{CO}_2(g) + 2\\text{H}_2\\text{O}(s)$ tepkimesi için $\\Delta H^\\circ_f$ değerleri: $\\text{C}_2\\text{H}_4 = +52$, $\\text{CO}_2 = -394$, $\\text{H}_2\\text{O}(s) = -286\\text{ kJ/mol}$’dür. Tepkime entalpisi kaç $\\text{kJ}$’dir?',
    options: ['$-1412$', '$-1308$', '$-732$', '$+1412$', '$-1256$'],
    correctIndex: 0,
    solutionSteps: [
      'Ürünler: $2(-394) + 2(-286) = -788 - 572 = -1360\\text{ kJ}$.',
      'Girenler: $+52 + 3(0) = +52\\text{ kJ}$. $\\Delta H^\\circ = -1360 - 52 = -1412\\text{ kJ}$. Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'kim-t1-exam-q4',
    topicId: 'kim-t1-k3',
    subtopicTag: 'Aktifleşme Enerjisi ve Hız',
    difficulty: 'temel',
    question:
      'Aynı sıcaklıkta gerçekleşen üç tepkimenin ileri aktifleşme enerjileri sırasıyla $E_{a1} = 120\\text{ kJ}$, $E_{a2} = 45\\text{ kJ}$, $E_{a3} = 85\\text{ kJ}$’dir. Tepkimelerin hızlarının büyükten küçüğe sıralanışı hangisidir?',
    options: [
      '$1 > 3 > 2$',
      '$2 > 3 > 1$',
      '$3 > 2 > 1$',
      '$1 > 2 > 3$',
      '$2 > 1 > 3$',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Aktifleşme enerjisi ne kadar küçükse tepkime o kadar hızlıdır.',
      '$45 < 85 < 120$ olduğundan hız sıralaması $2 > 3 > 1$ olur. Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'kim-t1-exam-q5',
    topicId: 'kim-t1-k4',
    subtopicTag: 'Mekanizmalı Tepkime ve Hız',
    difficulty: 'ileri',
    question:
      'İki basamaklı bir tepkimede 1. basamak (yavaş): $2\\text{NO}(g) + \\text{H}_2(g) \\rightarrow \\text{N}_2\\text{O}(g) + \\text{H}_2\\text{O}(g)$, 2. basamak (hızlı): $\\text{N}_2\\text{O}(g) + \\text{H}_2(g) \\rightarrow \\text{N}_2(g) + \\text{H}_2\\text{O}(g)$ şeklindedir. Hız denklemi ve ara ürün hangisidir?',
    options: [
      '$r = k[\\text{NO}]^2[\\text{H}_2]^2$, ara ürün $\\text{H}_2\\text{O}$',
      '$r = k[\\text{NO}]^2[\\text{H}_2]$, ara ürün $\\text{N}_2\\text{O}$',
      '$r = k[\\text{N}_2\\text{O}][\\text{H}_2]$, ara ürün $\\text{NO}$',
      '$r = k[\\text{NO}][\\text{H}_2]$, ara ürün $\\text{N}_2$',
      '$r = k[\\text{NO}]^2$, ara ürün $\\text{N}_2\\text{O}$',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Mekanizmalı tepkimede hız denklemi yavaş basamağın girenlerine göre yazılır: $r = k[\\text{NO}]^2[\\text{H}_2]$.',
      '1. basamakta oluşup 2. basamakta harcanan $\\text{N}_2\\text{O}$ ara üründür. Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'kim-t1-exam-q6',
    topicId: 'kim-t1-k4',
    subtopicTag: 'Sıcaklık ve Katalizör Farkı',
    difficulty: 'orta',
    question:
      'Sabit hacimli kapta gerçekleşen gaz tepkimesinin sıcaklığı artırıldığında aşağıdakilerden hangisi kesinlikle artmaz?',
    options: [
      'Taneciklerin ortalama kinetik enerjisi',
      'Eşik enerjisini aşan tanecik sayısı',
      'Hız sabiti ($k$)',
      'Aktifleşme enerjisi ($E_a$)',
      'Birim zamandaki etkin çarpışma sayısı',
    ],
    correctIndex: 3,
    solutionSteps: [
      'Sıcaklık artışı $E_a$ değerini değiştirmez; yalnızca $E_a$ engelini aşabilen tanecik sayısını ve $k$ sabitini artırır.',
      'Doğru cevap D şıkkıdır.',
    ],
  },
  ...KIM_T1_EK_UNIT_EXAM_QUESTIONS,
];

export const KIM_T1_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'kim-t1-par-1',
    letter: 'A',
    prompt: 'Giren taneciklerin ürüne dönüşebilmesi için aşması gereken minimum enerji engeli (... enerjisi).',
    acceptedAnswers: ['Aktifleşme', 'aktiflesme', 'aktiflesme enerjisi', 'aktivasyon'],
    explanation: 'Aktifleşme enerjisi (Ea) yalnızca katalizörle düşürülebilir.',
  },
  {
    id: 'kim-t1-par-2',
    letter: 'B',
    prompt: 'Gaz hâlindeki 1 mol kovalent bağı kırmak için gereken enerji (... enerjisi).',
    acceptedAnswers: ['Bağ', 'bag', 'bag enerjisi'],
    explanation: 'Bağ enerjisi ne kadar büyükse kovalent bağ o kadar sağlamdır.',
  },
  {
    id: 'kim-t1-par-3',
    letter: 'Ç',
    prompt: 'Tepkimelerin gerçekleşmesi için taneciklerin uygun doğrultuda ve yeterli enerjiyle etkileşmesini açıklayan teori (... teorisi).',
    acceptedAnswers: ['Çarpışma', 'carpisma', 'carpisma teorisi'],
    explanation: 'Çarpışma teorisi etkin çarpışma koşullarını tanımlar.',
  },
  {
    id: 'kim-t1-par-4',
    letter: 'D',
    prompt: 'Birim hacimdeki çözünmüş madde miktarı; gazlarda artışı çarpışma sıklığını ve tepkime hızını artırır.',
    acceptedAnswers: ['Derişim', 'derisim', 'molarite'],
    explanation: 'Derişim artışı tepkime hızını artırır ancak hız sabiti k’yi değiştirmez.',
  },
  {
    id: 'kim-t1-par-5',
    letter: 'E',
    prompt: 'Sabit basınç altında sistemin ısı kapsamındaki değişimi (ΔH) ifade eden termodinamik kavram.',
    acceptedAnswers: ['entalpi', 'tepkime entalpisi'],
    explanation: 'Entalpi değişimi ΔH = H(ürün) - H(giren) bağıntısıyla bulunur.',
  },
  {
    id: 'kim-t1-par-6',
    letter: 'H',
    prompt: 'Gram başına en yüksek yanma enerjisini veren ve yandığında yalnızca su buharı oluşturan temiz yakıt gazı.',
    acceptedAnswers: ['hidrojen', 'hidrojen gazi'],
    explanation: 'Hidrojen gazı yüksek enerji yoğunluğuna sahip sıfır karbonlu yakıttır.',
  },
  {
    id: 'kim-t1-par-7',
    letter: 'K',
    prompt: 'Tepkimede harcanmadan aktifleşme enerjisini düşürerek hem ileri hem geri tepkimeyi hızlandıran madde.',
    acceptedAnswers: ['Katalizör', 'katalizor'],
    explanation: 'Katalizör tepkime entalpisini (ΔH) değiştirmez, yalnızca mekanizmayı kolaylaştırır.',
  },
  {
    id: 'kim-t1-par-8',
    letter: 'O',
    prompt: '1 mol bileşiğin standart şartlarda kendi elementlerinden elde edilmesindeki entalpi değişimi (... entalpisi).',
    acceptedAnswers: ['Oluşum', 'olusum', 'olusum entalpisi', 'standart olusum'],
    explanation: 'Kararlı elementlerin standart oluşum entalpisi 0 kJ/mol kabul edilir.',
  },
  {
    id: 'kim-t1-par-9',
    letter: 'S',
    prompt: 'Artırıldığında hem endotermik hem ekzotermik tüm tepkimelerde hız sabiti k’yi büyüten fiziksel büyüklük.',
    acceptedAnswers: ['Sıcaklık', 'sicaklik'],
    explanation: 'Sıcaklık artışı taneciklerin ortalama kinetik enerjisini yükseltir.',
  },
  {
    id: 'kim-t1-par-10',
    letter: 'T',
    prompt: 'Katı bir tepkenin toz hâline getirilmesiyle artarak tepkimeyi hızlandıran geometrik özellik (... yüzeyi).',
    acceptedAnswers: ['temas', 'temas yuzeyi'],
    explanation: 'Temas yüzeyi arttıkça birim zamanda çarpışan tanecik sayısı ve k artar.',
  },
  ...KIM_T1_EK_PAROLLA_ITEMS,
];
