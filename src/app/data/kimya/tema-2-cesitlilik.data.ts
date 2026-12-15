import type {
  MatchingPair,
  ParollaItem,
  QuizQuestion,
  TrueFalseCard,
} from '../../core/models/curriculum.models';
import type { TopicContentData } from '../curriculum-index';

import {
  KIM_T2_EK_MATCHING_PAIRS,
  KIM_T2_EK_PAROLLA_ITEMS,
  KIM_T2_EK_UNIT_EXAM_QUESTIONS,
  KIM_T2_K1_EK_BLOCKS,
  KIM_T2_K1_EK_QUESTIONS,
  KIM_T2_K2_EK_BLOCKS,
  KIM_T2_K2_EK_QUESTIONS,
  KIM_T2_K3_EK_BLOCKS,
  KIM_T2_K3_EK_QUESTIONS,
  KIM_T2_K4_EK_BLOCKS,
  KIM_T2_K4_EK_QUESTIONS,
  KIM_T2_K5_EK_BLOCKS,
  KIM_T2_K5_EK_QUESTIONS,
} from './tema-2-cesitlilik.ek.data';

export const KIM_T2_MATCHING_PAIRS: MatchingPair[] = [
  {
    id: 'kim-t2-m1',
    concept: 'Dinamik Denge',
    definition: 'Tersinir bir tepkimede ileri ve geri tepkime hızlarının eşitlendiği, makroskopik değişimin durduğu an.',
  },
  {
    id: 'kim-t2-m2',
    concept: 'Le Chatelier İlkesi',
    definition: 'Dengedeki sisteme dışarıdan bir etki yapıldığında sistemin bu etkiyi azaltacak yöne kayması kuralı.',
  },
  {
    id: 'kim-t2-m3',
    concept: 'Brønsted-Lowry Asidi',
    definition: 'Kimyasal tepkimede başka bir taneciğe proton (H⁺ iyonu) verebilen madde.',
  },
  {
    id: 'kim-t2-m4',
    concept: 'Eşdeğerlik Noktası',
    definition: 'Titrasyonda asitten gelen H⁺ mol sayısının bazdan gelen OH⁻ mol sayısına tam eşit olduğu an.',
  },
  {
    id: 'kim-t2-m5',
    concept: 'Çözünürlük Çarpımı (Kçç)',
    definition: 'Suda az çözünen bir iyonik katının doymuş çözeltisindeki iyon derişimleri çarpımının denge sabiti.',
  },
  {
    id: 'kim-t2-m6',
    concept: 'Ortak İyon Etkisi',
    definition: 'Az çözünen bir tuzun çözeltisine ortak iyon içeren başka bir madde eklendiğinde çözünürlüğün azalması.',
  },
  ...KIM_T2_EK_MATCHING_PAIRS,
];

export const KIM_T2_TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: 'kim-t2-tf1',
    statement: 'Kimyasal denge anında girenlerin ve ürünlerin derişimleri her zaman birbirine eşit olmak zorundadır.',
    isTrue: false,
    correction: 'Denge anında derişimler birbirine eşit olmak zorunda değildir; yalnızca zamanla sabit kalırlar.',
  },
  {
    id: 'kim-t2-tf2',
    statement: 'Denge sabiti Kc’nin sayısal değerini yalnızca sıcaklık değişimi değiştirebilir.',
    isTrue: true,
    correction: 'Derişim, basınç-hacim veya katalizör eklenmesi Kc değerini değiştirmez.',
  },
  {
    id: 'kim-t2-tf3',
    statement: 'Katalizör dengedeki bir sistemin ürün verimini artırır.',
    isTrue: false,
    correction: 'Katalizör ileri ve geri hızı aynı oranda artırdığından dengeye ulaşma süresini kısaltır ama denge yönünü değiştirmez.',
  },
  {
    id: 'kim-t2-tf4',
    statement: '25 °C’de tüm sulu çözeltilerde pH + pOH = 14 eşitliği geçerlidir.',
    isTrue: true,
    correction: '25 °C’de Ksu = [H⁺][OH⁻] = 10⁻¹⁴ olduğundan eksi logaritma alındığında pH + pOH = 14 bulunur.',
  },
  {
    id: 'kim-t2-tf5',
    statement: 'Brønsted-Lowry teorisine göre amonyak (NH₃) sudan H⁺ aldığı için baz, su ise asit gibi davranır.',
    isTrue: true,
    correction: 'Proton (H⁺) alan madde baz, proton veren madde asittir.',
  },
  {
    id: 'kim-t2-tf6',
    statement: 'Suda az çözünen bir tuza sabit sıcaklıkta ortak iyon eklenmesi Kçç değerini küçültür.',
    isTrue: false,
    correction: 'Ortak iyon tuzun molar çözünürlüğünü (s) azaltır ancak sabit sıcaklıkta Kçç değişmez.',
  },
];

export const KIM_T2_K1_CONTENT: TopicContentData = {
  id: 'kim-t2-k1',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t2-k1-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Kapalı Su Şişesinde Buharlaşma Gerçekten Durur mu?',
      content:
        'Ağzı sıkıca kapalı bir su şişesinde sıvı seviyesi zamanla değişmez. Peki mikroskobik düzeyde buharlaşma ve yoğuşma gerçekten durmuş mudur, yoksa iki zıt olay eşit hızda mı sürmektedir?',
    },
    {
      id: 'kim-t2-k1-b2',
      type: 'text',
      title: '1. Dinamik Denge, Denge Sabiti (Kc) ve Tepkime Oranı (Qc)',
      paragraphs: [
        'Sabit sıcaklıkta kapalı bir sistemde gerçekleşen tersinir tepkimede ileri tepkime hızı geri tepkime hızına eşitlendiğinde ($r_{\\text{ileri}} = r_{\\text{geri}}$) sistem dinamik dengeye ulaşır. Denge anında makroskopik olaylar durmuş görünse de alt mikro düzeyde tepkime çift yönlü olarak devam eder.',
        'Denge sabiti $K_c$ yazılırken saf katı ve sıvılar alınmaz; yalnızca gazlar ve sulu çözeltiler yer alır. Sistemin herhangi bir andaki derişimleriyle hesaplanan tepkime oranı $Q_c$ ise denge yönünü belirler: $Q_c = K_c$ ise sistem dengededir; $Q_c < K_c$ ise ürünler yönüne, $Q_c > K_c$ ise girenler yönüne ilerler.',
      ],
    },
    {
      id: 'kim-t2-k1-b3',
      type: 'formula',
      title: 'Denge Sabiti (Kc) ve Tepkime Oranı (Qc)',
      latex: 'K_c = \\frac{[C]^c [D]^d}{[A]^a [B]^b} = \\frac{k_i}{k_g}, \\qquad Q_c < K_c \\Rightarrow \\text{Ürünlere}, \\quad Q_c > K_c \\Rightarrow \\text{Girenlere}',
      displayMode: true,
      description:
        'aA(g) + bB(g) ⇌ cC(g) + dD(g) dengesinde Kc yalnızca sıcaklığa bağlıdır.',
      variables: [
        { symbol: 'K_c', meaning: 'Derişimler türünden denge sabiti' },
        { symbol: 'Q_c', meaning: 'Herhangi bir andaki tepkime oranı (yalancı denge sabiti)' },
      ],
    },
    {
      id: 'kim-t2-k1-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Dengede Giren ve Ürün Miktarları Eşit Olmak Zorunda Değildir!',
      content:
        'Denge koşulu [Giren] = [Ürün] değil, r(ileri) = r(geri) olmasıdır. Dengede derişimler birbirinden çok farklı olabilir; önemli olan derişimlerin zamanla sabit kalmasıdır.',
    },
    {
      id: 'kim-t2-k1-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Qc ve Kc Karşılaştırması',
      paragraphs: [
        'Soru: $\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$ tepkimesi için belirli sıcaklıkta $K_c = 50$’dir. $1\\text{ L}$ kapta $0{,}2\\text{ mol}$ $\\text{H}_2$, $0{,}2\\text{ mol}$ $\\text{I}_2$ ve $2\\text{ mol}$ $\\text{HI}$ bulunduğu anda sistem dengede midir?',
        'Adım 1: $Q_c = \\frac{[\\text{HI}]^2}{[\\text{H}_2][\\text{I}_2]} = \\frac{2^2}{0{,}2 \\cdot 0{,}2} = \\frac{4}{0{,}04} = 100$.',
        'Adım 2: $Q_c = 100 > K_c = 50$ olduğundan sistem dengede değildir; $Q_c$’yi küçültmek için tepkime girenler (sol) yönüne ilerler.',
      ],
    },
    {
      id: 'kim-t2-k1-b6',
      type: 'simulation',
      simulationId: 'sim-kim-dinamik-denge',
      title: 'Dinamik Denge ve Qc / Kc Yön Bulucu',
      intro: 'Başlangıç derişimlerini değiştirerek Qc değerinin Kc’ye nasıl yaklaştığını ve hızların eşitlenmesini izleyin.',
    },
    ...KIM_T2_K1_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t2-k1-q1',
      topicId: 'kim-t2-k1',
      subtopicTag: 'Denge Sabiti İfadesi',
      difficulty: 'temel',
      question:
        '$\\text{CaCO}_3(k) \\rightleftharpoons \\text{CaO}(k) + \\text{CO}_2(g)$ heterojen denge tepkimesinin $K_c$ bağıntısı hangisidir?',
      options: [
        '$K_c = \\frac{[\\text{CaO}][\\text{CO}_2]}{[\\text{CaCO}_3]}$',
        '$K_c = [\\text{CO}_2]$',
        '$K_c = \\frac{1}{[\\text{CO}_2]}$',
        '$K_c = [\\text{CaO}][\\text{CO}_2]$',
        '$K_c = [\\text{CaCO}_3]$',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Saf katılar derişimleri sabit olduğundan $K_c$ bağıntısında yer almaz.',
        'Yalnızca gaz fazındaki $\\text{CO}_2$ yazılır: $K_c = [\\text{CO}_2]$. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k1-q2',
      topicId: 'kim-t2-k1',
      subtopicTag: 'Denge Sabiti Hesabı',
      difficulty: 'orta',
      question:
        '$2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$ tepkimesi dengedeyken $[\\text{SO}_2]=0{,}2\\text{ M}$, $[\\text{O}_2]=0{,}5\\text{ M}$ ve $[\\text{SO}_3]=0{,}4\\text{ M}$’dir. $K_c$ değeri kaçtır?',
      options: ['$2$', '$4$', '$8$', '$16$', '$20$'],
      correctIndex: 2,
      solutionSteps: [
        '$K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2[\\text{O}_2]} = \\frac{0{,}4^2}{0{,}2^2 \\cdot 0{,}5} = \\frac{0{,}16}{0{,}04 \\cdot 0{,}5} = \\frac{0{,}16}{0{,}02} = 8$.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k1-q3',
      topicId: 'kim-t2-k1',
      subtopicTag: 'Qc ve Denge Yönü',
      difficulty: 'ileri',
      question:
        'Bir tepkimenin belirli sıcaklıktaki denge sabiti $K_c = 4$ ve bir $t$ anındaki tepkime oranı $Q_c = 1{,}5$ hesaplanmıştır. Sistem dengeye ulaşırken aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'Girenlerin derişimi artar, ürünlerin derişimi azalır',
        'İleri tepkime hızı geri tepkime hızından büyük olur ve tepkime ürünlere ilerler',
        '$K_c$ değeri $1{,}5$’e düşer',
        'Sistem zaten dengededir',
        'Yalnızca geri tepkime gerçekleşir',
      ],
      correctIndex: 1,
      solutionSteps: [
        '$Q_c < K_c$ olduğundan oranın büyüyerek $K_c$’ye eşitlenmesi için pay (ürünler) artmalı, payda (girenler) azalmalıdır.',
        'Bu süreçte $r_{\\text{ileri}} > r_{\\text{geri}}$ olur. Doğru cevap B şıkkıdır.',
      ],
    },
    ...KIM_T2_K1_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T2_MATCHING_PAIRS,
  trueFalseCards: KIM_T2_TRUE_FALSE_CARDS,
};

export const KIM_T2_K2_CONTENT: TopicContentData = {
  id: 'kim-t2-k2',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t2-k2-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Haber-Bosch Sürecinde Amonyak Verimi Nasıl Artırılır?',
      content:
        'Sanayide gübre üretimi için N₂ ve H₂ gazlarından amonyak (NH₃) sentezlenirken mühendisler yüksek basınç, kontrollü sıcaklık ve demir katalizörü neden birlikte kullanır?',
    },
    {
      id: 'kim-t2-k2-b2',
      type: 'text',
      title: '1. Le Chatelier İlkesi ve Dış Etkiler',
      paragraphs: [
        'Le Chatelier ilkesine göre dengedeki bir sisteme derişim, basınç-hacim veya sıcaklık gibi bir dış etki uygulandığında sistem bu etkiyi azaltacak yöne kayarak yeni bir denge kurar. Bir madde eklendiğinde sistem onu harcayacak yöne; hacim küçültülüp basınç artırıldığında ise gaz mol sayısının az olduğu yöne kayar.',
        'Sıcaklık değişimi denge sabiti $K_c$’yi değiştiren tek etkendir. Endotermik tepkimede sıcaklık artışı dengeyi ürünlere kaydırıp $K_c$’yi büyütür; ekzotermik tepkimede ($\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3 + \\text{ısı}$) sıcaklık artışı dengeyi girenlere kaydırıp $K_c$’yi küçültür.',
      ],
    },
    {
      id: 'kim-t2-k2-b3',
      type: 'formula',
      title: 'Haber-Bosch Dengesi ve Sıcaklık-Kc İlişkisi',
      latex: '\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) + 92\\text{ kJ}',
      displayMode: true,
      description:
        'Girenlerde 4 mol gaz, ürünlerde 2 mol gaz vardır: Hacim azaltılırsa (basınç artarsa) denge ürünlere (NH₃ yönüne) kayar; sıcaklık düşürülürse ürün verimi ve Kc artar.',
      variables: [
        { symbol: 'V \\downarrow \\,(P \\uparrow)', meaning: 'Denge gaz mol sayısının az olduğu tarafa kayar' },
        { symbol: 'T \\uparrow', meaning: 'Denge ısıyı harcayacak (endotermik) yöne kayar' },
      ],
    },
    {
      id: 'kim-t2-k2-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Etki Her Zaman Tepkiden Büyüktür!',
      content:
        'Dengedeki bir kaba N₂ gazı eklendiğinde denge ürünlere kayarak N₂’nin bir kısmını harcar; ancak yeni dengedeki N₂ derişimi ilk denge derişiminin altına inemez, başlangıca göre hâlâ daha yüksektir.',
    },
    {
      id: 'kim-t2-k2-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Endotermik Dengede Sıcaklık ve Hacim Etkisi',
      paragraphs: [
        'Soru: $\\text{PCl}_5(g) + \\text{ısı} \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$ dengesinde (a) sıcaklık artırılırsa, (b) sabit sıcaklıkta kap hacmi küçültülürse denge hangi yöne kayar ve $K_c$ nasıl değişir?',
        'Adım 1 (Sıcaklık artışı): Tepkime endotermik olduğundan artan ısıyı harcamak için denge ürünlere (sağa) kayar; ürünler arttığı için $K_c$ büyür.',
        'Adım 2 (Hacim küçültme): Basınç artar, denge gaz mol sayısının az olduğu girenlere ($1\\text{ mol} < 2\\text{ mol}$) kayar; sıcaklık sabit olduğundan $K_c$ değişmez.',
      ],
    },
    {
      id: 'kim-t2-k2-b6',
      type: 'simulation',
      simulationId: 'sim-kim-le-chatelier',
      title: 'Le Chatelier Dinamik Denge Reaktörü',
      intro: 'Madde ekleyip çıkararak, piston hacmini değiştirerek ve ısıtıp soğutarak derişim-zaman grafiğindeki kırılmaları gözlemleyin.',
    },
    ...KIM_T2_K2_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t2-k2-q1',
      topicId: 'kim-t2-k2',
      subtopicTag: 'Derişim ve Katalizör Etkisi',
      difficulty: 'temel',
      question:
        'Dengedeki bir kimyasal tepkimede aşağıdakilerden hangisi $K_c$ denge sabitinin sayısal değerini değiştirir?',
      options: [
        'Kaba giren maddeden eklemek',
        'Sabit sıcaklıkta kabın hacmini yarıya indirmek',
        'Sisteme uygun katalizör ilave etmek',
        'Sistemin sıcaklığını değiştirmek',
        'Kaba tepkimeye girmeyen helyum gazı eklemek',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Denge sabiti $K_c$ yalnızca sıcaklığa bağlıdır.',
        'Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k2-q2',
      topicId: 'kim-t2-k2',
      subtopicTag: 'Hacim ve Basınç Etkisi',
      difficulty: 'orta',
      question:
        '$\\text{H}_2(g) + \\text{Cl}_2(g) \\rightleftharpoons 2\\text{HCl}(g)$ dengesinde sabit sıcaklıkta kap hacmi yarıya indirildiğinde hangisi gerçekleşir?',
      options: [
        'Denge ürünlere kayar',
        'Denge girenlere kayar',
        'Denge yönü değişmez ancak tüm gazların molar derişimleri iki katına çıkar',
        '$K_c$ iki katına çıkar',
        'HCl mol sayısı artar',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Girenlerde $2\\text{ mol}$, ürünlerde $2\\text{ mol}$ gaz bulunduğundan ($\\Delta n = 0$) hacim değişimi dengeyi kaydırmaz.',
        'Hacim yarıya indiği için tüm derişimler iki katına çıkar, $K_c$ değişmez. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k2-q3',
      topicId: 'kim-t2-k2',
      subtopicTag: 'Sıcaklık Etkisi',
      difficulty: 'ileri',
      question:
        '$2\\text{NO}_2(g) \\rightleftharpoons \\text{N}_2\\text{O}_4(g) + \\text{ısı}$ dengesi sabit hacimde ısıtıldığında aşağıdakilerden hangisi yanlış olur?',
      options: [
        'Denge girenlere kayar',
        '$K_c$ değeri küçülür',
        '$\\text{NO}_2$ derişimi artar',
        'İleri tepkime hızı azalır, geri tepkime hızı artar',
        'Kap içindeki toplam gaz basıncı artar',
      ],
      correctIndex: 3,
      solutionSteps: [
        'Sıcaklık artırıldığında hem ileri hem de geri tepkime hızı artar; ancak geri tepkime hızı daha çok arttığı için denge girenlere kayar.',
        'Dolayısıyla "ileri hız azalır" ifadesi yanlıştır. Doğru cevap D şıkkıdır.',
      ],
    },
    ...KIM_T2_K2_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T2_MATCHING_PAIRS,
  trueFalseCards: KIM_T2_TRUE_FALSE_CARDS,
};

export const KIM_T2_K3_CONTENT: TopicContentData = {
  id: 'kim-t2-k3',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t2-k3-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Amonyak (NH₃) Yapısında OH⁻ Yokken Neden Baziktir?',
      content:
        'Klasik Arrhenius tanımı bazları "suda OH⁻ iyonu veren maddeler" olarak açıklar. Peki yapısında hiç OH grubu taşımayan NH₃ gazı suya girdiğinde çözeltinin pH’sini nasıl 7’nin üzerine çıkarır?',
    },
    {
      id: 'kim-t2-k3-b2',
      type: 'text',
      title: '1. Asit-Baz Teorileri, Suyun Otoiyonizasyonu ve pH',
      paragraphs: [
        'Brønsted-Lowry teorisine göre proton ($\\text{H}^+$) veren madde asit, proton alan madde bazdır. $\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$ tepkimesinde $\\text{NH}_3$ sudan proton aldığı için baz, $\\text{NH}_4^+$ onun konjuge (eşlenik) asididir.',
        'Saf su kendi kendine çok az iyonlaşır ($K_{\\text{su}} = [\\text{H}^+][\\text{OH}^-] = 10^{-14}$, $25^\\circ\\text{C}$). Kuvvetli asit ve bazlar suda $\\%100$ iyonlaşırken zayıf asit ve bazlar kısmen iyonlaşarak $K_a$ veya $K_b$ iyonlaşma dengesi kurar.',
      ],
    },
    {
      id: 'kim-t2-k3-b3',
      type: 'formula',
      title: 'pH, pOH ve Zayıf Asit İyonlaşma Sabiti (Ka)',
      latex: '\\text{pH} = -\\log[\\text{H}^+], \\qquad \\text{pH} + \\text{pOH} = 14 \\;(25^\\circ\\text{C}), \\qquad K_a = \\frac{[\\text{H}^+][A^-]}{[HA]}',
      displayMode: true,
      description:
        '25 °C’de pH < 7 asidik, pH = 7 nötr, pH > 7 baziktir. Zayıf asitlerde [H⁺] ≈ √(Ka · Ca) yaklaşımı (ihmal geçerliyse) kullanılır.',
      variables: [
        { symbol: 'K_{\\text{su}}', meaning: 'Suyun otoiyonizasyon sabiti (25 °C’de 10⁻¹⁴)' },
        { symbol: 'K_a, K_b', meaning: 'Zayıf asit ve zayıf baz iyonlaşma denge sabitleri' },
      ],
    },
    {
      id: 'kim-t2-k3-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Zayıf Asit ile Seyreltik Asit Aynı Şey Değildir!',
      content:
        'Asidin kuvvetliliği derişimine değil, suda iyonlaşma yüzdesine bağlıdır. 0,001 M HCl seyreltik ama kuvvetli (%100 iyonlaşan) bir asittir; 2 M CH₃COOH ise derişik ama zayıf (kısmen iyonlaşan) bir asittir.',
    },
    {
      id: 'kim-t2-k3-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Zayıf Asit Çözeltisinin pH Değeri',
      paragraphs: [
        'Soru: $25^\\circ\\text{C}$’de $0{,}1\\text{ M}$ zayıf $\\text{HA}$ asidinin iyonlaşma sabiti $K_a = 10^{-5}$’tir. Bu çözeltinin $\\text{pH}$ değerini ve iyonlaşma yüzdesini bulunuz.',
        'Adım 1: $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$ dengesinde iyonlaşan kısma $x$ dersek $K_a = \\frac{x^2}{0{,}1 - x} \\approx \\frac{x^2}{0{,}1} = 10^{-5} \\implies x^2 = 10^{-6} \\implies x = [\\text{H}^+] = 10^{-3}\\text{ M}$.',
        'Adım 2: $\\text{pH} = -\\log(10^{-3}) = 3$. İyonlaşma yüzdesi $\\frac{10^{-3}}{0{,}1} \\cdot 100 = \\%1$ bulunur.',
      ],
    },
    {
      id: 'kim-t2-k3-b6',
      type: 'simulation',
      simulationId: 'sim-kim-asit-baz-ph',
      title: 'Kuvvetli vs Zayıf Asit-Baz İyonlaşma ve pH Laboratuvarı',
      intro: 'HCl ile CH₃COOH çözeltilerinin aynı derişimde molekül düzeyindeki iyonlaşmasını ve pH değerlerini karşılaştırın.',
    },
    ...KIM_T2_K3_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t2-k3-q1',
      topicId: 'kim-t2-k3',
      subtopicTag: 'Brønsted-Lowry Konjuge Çiftler',
      difficulty: 'temel',
      question:
        '$\\text{HF}(suda) + \\text{H}_2\\text{O}(s) \\rightleftharpoons \\text{F}^-(suda) + \\text{H}_3\\text{O}^+(suda)$ tepkimesinde $\\text{HF}$’nin konjuge (eşlenik) bazı hangisidir?',
      options: ['$\\text{H}_2\\text{O}$', '$\\text{H}_3\\text{O}^+$', '$\\text{F}^-$', '$\\text{OH}^-$', '$\\text{HF}$'],
      correctIndex: 2,
      solutionSteps: [
        '$\\text{HF}$ bir proton ($\\text{H}^+$) vererek $\\text{F}^-$ iyonuna dönüşür.',
        'Dolayısıyla $\\text{F}^-$ iyonu $\\text{HF}$’nin konjuge bazıdır. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k3-q2',
      topicId: 'kim-t2-k3',
      subtopicTag: 'Kuvvetli Baz pH Hesabı',
      difficulty: 'orta',
      question:
        '$25^\\circ\\text{C}$’de $0{,}01\\text{ M}$ $\\text{NaOH}$ sulu çözeltisinin $\\text{pH}$ değeri kaçtır?',
      options: ['$2$', '$5$', '$7$', '$12$', '$13$'],
      correctIndex: 3,
      solutionSteps: [
        '$\\text{NaOH}$ kuvvetli baz olduğundan $[\\text{OH}^-] = 10^{-2}\\text{ M} \\implies \\text{pOH} = 2$.',
        '$\\text{pH} = 14 - 2 = 12$. Doğru cevap D şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k3-q3',
      topicId: 'kim-t2-k3',
      subtopicTag: 'Zayıf Asit Seyreltme',
      difficulty: 'ileri',
      question:
        'Sabit sıcaklıkta zayıf bir asit çözeltisine ($\\text{CH}_3\\text{COOH}$) saf su eklenerek hacmi artırıldığında aşağıdakilerden hangisi artar?',
      options: [
        'Asidin iyonlaşma sabiti ($K_a$)',
        'Çözeltideki $[\\text{H}^+]$ derişimi',
        'Asidin iyonlaşma yüzdesi',
        'Çözeltinin $\\text{pOH}$ değeri',
        'Çözeltideki $[\\text{CH}_3\\text{COOH}]$ derişimi',
      ],
      correctIndex: 2,
      solutionSteps: [
        'Su eklendiğinde Le Chatelier ilkesine göre iyonlaşma dengesi iyon sayısının çok olduğu ürünlere kayar; bu nedenle iyonlaşma yüzdesi artar.',
        'Ancak hacim artışı daha baskın olduğundan $[\\text{H}^+]$ azalır, $\\text{pH}$ artar, $K_a$ sabit kalır. Doğru cevap C şıkkıdır.',
      ],
    },
    ...KIM_T2_K3_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T2_MATCHING_PAIRS,
  trueFalseCards: KIM_T2_TRUE_FALSE_CARDS,
};

export const KIM_T2_K4_CONTENT: TopicContentData = {
  id: 'kim-t2-k4',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t2-k4-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Ev Temizliğinde Asit ve Baz Ürünleri Karıştırmak Neden Tehlikelidir?',
      content:
        'Bir sirkenin asit derişimini laboratuvarda büret ve indikatörle nasıl tam ölçeriz? Günlük hayatta tuz ruhu (HCl) ile çamaşır suyunu (NaClO) karıştırmak neden zehirli gaz çıkışına yol açar?',
    },
    {
      id: 'kim-t2-k4-b2',
      type: 'text',
      title: '1. Nötralleşme Tepkimeleri ve Titrasyon',
      paragraphs: [
        'Asit ile bazın tepkimeye girerek tuz ve su oluşturmasına nötralleşme tepkimesi denir (net iyon denklemi: $\\text{H}^+(suda) + \\text{OH}^-(suda) \\rightarrow \\text{H}_2\\text{O}(s)$). Derişimi bilinen bir standart çözeltinin büretten damla damla eklenerek derişimi bilinmeyen asit veya bazın derişimini bulma yöntemine titrasyon denir.',
        'Kuvvetli asit - kuvvetli baz titrasyonunda $n_{\\text{H}^+} = n_{\\text{OH}^-}$ olduğunda eşdeğerlik noktasına ulaşılır ve $25^\\circ\\text{C}$’de $\\text{pH} = 7$ olur. İndikatörün renk değiştirdiği an ise dönüm noktası olarak adlandırılır.',
      ],
    },
    {
      id: 'kim-t2-k4-b3',
      type: 'formula',
      title: 'Tam Nötralleşme (Eşdeğerlik Noktası) Bağıntısı',
      latex: 'M_a \\cdot V_a \\cdot z_a = M_b \\cdot V_b \\cdot z_b',
      displayMode: true,
      description:
        'za asidin suya verdiği H⁺ sayısı (tesir değerliği), zb bazın suya verdiği OH⁻ sayısıdır. Eşitlik bozulursa artan iyonun derişiminden son pH hesaplanır.',
      variables: [
        { symbol: 'M_a, V_a', meaning: 'Asit çözeltisinin molaritesi (M) ve hacmi (L veya mL)' },
        { symbol: 'z_a, z_b', meaning: 'Asit ve bazın tesir değerlikleri (ör. H₂SO₄ için za = 2)' },
      ],
    },
    {
      id: 'kim-t2-k4-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Her Asit-Baz Karışımında Son pH 7 Olmaz!',
      content:
        'Tam nötralleşme için asit ve bazın mol sayılarının değil, H⁺ ve OH⁻ mol sayılarının eşit olması gerekir (örneğin 1 mol H₂SO₄’ü nötralleştirmek için 2 mol NaOH gerekir). Ayrıca temizlikte asit (tuz ruhu) ile bazik çamaşır suyu asla karıştırılmamalıdır; zehirli klor (Cl₂) gazı açığa çıkar.',
    },
    {
      id: 'kim-t2-k4-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: Büret Titrasyonunda Bilinmeyen Derişim',
      paragraphs: [
        'Soru: $50\\text{ mL}$ $\\text{H}_2\\text{SO}_4$ çözeltisini tamamen nötralleştirmek için büretten $0{,}2\\text{ M}$ $\\text{NaOH}$ çözeltisinden $100\\text{ mL}$ harcanıyor. Asit çözeltisinin başlangıç derişimi kaç $\\text{M}$’dir?',
        'Adım 1: $\\text{H}_2\\text{SO}_4$ için $z_a = 2$, $\\text{NaOH}$ için $z_b = 1$.',
        'Adım 2: $M_a \\cdot 50 \\cdot 2 = 0{,}2 \\cdot 100 \\cdot 1 \\implies 100 M_a = 20 \\implies M_a = 0{,}2\\text{ M}$ bulunur.',
      ],
    },
    {
      id: 'kim-t2-k4-b6',
      type: 'simulation',
      simulationId: 'sim-kim-titrasyon',
      title: 'Sanal Büret ve Asit-Baz Titrasyon Laboratuvarı',
      intro: 'Büret musluğunu açıp indikatör rengindeki ani değişim ile pH-Hacim eğrisinin dikleştiği eşdeğerlik noktasını yakalayın.',
    },
    ...KIM_T2_K4_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t2-k4-q1',
      topicId: 'kim-t2-k4',
      subtopicTag: 'Tam Nötralleşme',
      difficulty: 'temel',
      question:
        '$200\\text{ mL}$ $0{,}1\\text{ M}$ $\\text{HCl}$ çözeltisini tamamen nötralleştirmek için $0{,}2\\text{ M}$ $\\text{KOH}$ çözeltisinden kaç $\\text{mL}$ gerekir?',
      options: ['$50$', '$100$', '$150$', '$200$', '$400$'],
      correctIndex: 1,
      solutionSteps: [
        '$0{,}1 \\cdot 200 \\cdot 1 = 0{,}2 \\cdot V_b \\cdot 1 \\implies 20 = 0{,}2 V_b \\implies V_b = 100\\text{ mL}$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k4-q2',
      topicId: 'kim-t2-k4',
      subtopicTag: 'Kısmi Nötralleşme ve Son pH',
      difficulty: 'orta',
      question:
        '$25^\\circ\\text{C}$’de $500\\text{ mL}$ $0{,}12\\text{ M}$ $\\text{HCl}$ ile $500\\text{ mL}$ $0{,}10\\text{ M}$ $\\text{NaOH}$ karıştırılırsa oluşan çözeltinin $\\text{pH}$ değeri kaç olur?',
      options: ['$1$', '$2$', '$7$', '$12$', '$13$'],
      correctIndex: 1,
      solutionSteps: [
        '$n_{\\text{H}^+} = 0{,}5 \\cdot 0{,}12 = 0{,}06\\text{ mol}$, $n_{\\text{OH}^-} = 0{,}5 \\cdot 0{,}10 = 0{,}05\\text{ mol}$.',
        'Artan $\\text{H}^+ = 0{,}06 - 0{,}05 = 0{,}01\\text{ mol}$; toplam hacim $1\\text{ L}$ olduğundan $[\\text{H}^+] = 10^{-2}\\text{ M} \\implies \\text{pH} = 2$. Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k4-q3',
      topicId: 'kim-t2-k4',
      subtopicTag: 'Güvenli Ürün Kullanımı',
      difficulty: 'ileri',
      question:
        'Ev temizliğinde tuz ruhu ($\\text{HCl}$) ile çamaşır suyu ($\\text{NaClO}$) karıştırıldığında ortaya çıkan başlıca kimyasal tehlike nedir?',
      options: [
        'Tepkimenin çok soğuyarak donmaya yol açması',
        'Solunum yollarını ağır biçimde tahriş eden zehirli klor ($\\text{Cl}_2$) gazının açığa çıkması',
        'Çözeltinin tamamen saf suya dönüşmesi',
        'Yalnızca zararsız yemek tuzu oluşması',
        'Tepkimenin hiç gerçekleşmemesi',
      ],
      correctIndex: 1,
      solutionSteps: [
        'Asidik $\\text{HCl}$ ile bazik $\\text{NaClO}$ tepkimeye girerek toksik $\\text{Cl}_2(g)$ oluşturur.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    ...KIM_T2_K4_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T2_MATCHING_PAIRS,
  trueFalseCards: KIM_T2_TRUE_FALSE_CARDS,
};

export const KIM_T2_K5_CONTENT: TopicContentData = {
  id: 'kim-t2-k5',
  isContentReady: true,
  blocks: [
    {
      id: 'kim-t2-k5-b1',
      type: 'note',
      variant: 'info',
      title: 'Köprü Kurma: Pamukkale Travertenleri ve Mağara Sarkıtları Nasıl Oluşur?',
      content:
        'Suda çok az çözünen kalsiyum karbonat (CaCO₃) nasıl olur da binlerce yıl boyunca Pamukkale travertenlerini veya böbrek taşlarını oluşturacak şekilde kristallenip çökelir?',
    },
    {
      id: 'kim-t2-k5-b2',
      type: 'text',
      title: '1. Çözünürlük Çarpımı (Kçç), Çökelme Şartı ve Ortak İyon Etkisi',
      paragraphs: [
        'Suda az çözünen bir iyonik katı doymuş çözeltisinde dibindeki katıyla dinamik çözünme-çökelme dengesi kurar ($\\text{AgCl}(k) \\rightleftharpoons \\text{Ag}^+(suda) + \\text{Cl}^-(suda)$). Bu dengenin sabitini ifade eden $K_{\\text{çç}}$ yalnızca sıcaklığa bağlıdır.',
        'İki çözelti karıştırıldığında hesaplanan iyon çarpımı $Q_{\\text{çç}} > K_{\\text{çç}}$ ise çökelme başlar. Ayrıca az çözünen bir tuzun çözeltisine ortak iyon içeren (örneğin $\\text{AgCl}$ dengesine $\\text{NaCl}$) bir tuz eklendiğinde Le Chatelier ilkesine göre denge katı yönüne kayar ve tuzun molar çözünürlüğü belirgin biçimde azalır.',
      ],
    },
    {
      id: 'kim-t2-k5-b3',
      type: 'formula',
      title: 'Çözünürlük Çarpımı (Kçç) ve Molar Çözünürlük (s)',
      latex: 'A_x B_y(k) \\rightleftharpoons x A^{y+} + y B^{x-}, \\qquad K_{\\text{çç}} = [A^{y+}]^x [B^{x-}]^y = (xs)^x (ys)^y',
      displayMode: true,
      description:
        'AB tipi tuzda Kçç = s², AB₂ veya A₂B tipi tuzda Kçç = 4s³ olur. Qçç > Kçç ise çökelme gerçekleşir.',
      variables: [
        { symbol: 's', meaning: 'Tuzun saf sudaki molar çözünürlüğü (mol/L)' },
        { symbol: 'K_{\\text{çç}}', meaning: 'Çözünürlük çarpımı sabiti (sadece sıcaklığa bağlı)' },
      ],
    },
    {
      id: 'kim-t2-k5-b4',
      type: 'note',
      variant: 'warning',
      title: 'Kavram Yanılgısı Uyarısı: Ortak İyon Çözünürlüğü Azaltır Ama Kçç’yi Değiştirmez!',
      content:
        'Sabit sıcaklıkta AgCl çözeltisine NaCl eklenmesi AgCl’nin saf sudaki çözünürlüğünü (s) binlerce kat düşürebilir; ancak sıcaklık sabit olduğu için Kçç değeri kesinlikle değişmez.',
    },
    {
      id: 'kim-t2-k5-b5',
      type: 'text',
      title: 'Çözümlü Temel Örnek: PbI₂ Tuzunun Saf Sudaki ve Ortak İyonlu Çözünürlüğü',
      paragraphs: [
        'Soru: Belirli sıcaklıkta $\\text{PbI}_2$ katısı için $K_{\\text{çç}} = 4 \\cdot 10^{-9}$’dur. (a) Saf sudaki molar çözünürlüğünü ($s$), (b) $0{,}1\\text{ M}$ $\\text{KI}$ çözeltisindeki çözünürlüğünü ($s_2$) bulunuz.',
        'Adım 1 (Saf su): $K_{\\text{çç}} = 4s^3 = 4 \\cdot 10^{-9} \\implies s^3 = 10^{-9} \\implies s = 10^{-3}\\text{ M}$.',
        'Adım 2 (Ortak iyon $\\text{I}^- = 0{,}1\\text{ M}$): $K_{\\text{çç}} = s_2 \\cdot (0{,}1 + 2s_2)^2 \\approx s_2 \\cdot (10^{-1})^2 = 4 \\cdot 10^{-9} \\implies s_2 = 4 \\cdot 10^{-7}\\text{ M}$ (çözünürlük ciddi biçimde azaldı).',
      ],
    },
    {
      id: 'kim-t2-k5-b6',
      type: 'simulation',
      simulationId: 'sim-kim-kcc-ortak-iyon',
      title: 'Çözünme-Çökelme ve Ortak İyon Simülatörü',
      intro: 'AgCl, CaCO₃ ve PbI₂ çözeltilerine ortak iyon ekleyerek dipteki çökelti miktarının artışını izleyin.',
    },
    ...KIM_T2_K5_EK_BLOCKS,
  ],
  questions: [
    {
      id: 'kim-t2-k5-q1',
      topicId: 'kim-t2-k5',
      subtopicTag: 'Kçç ve Molar Çözünürlük',
      difficulty: 'temel',
      question:
        'Belirli sıcaklıkta $\\text{AgCl}$ katısının $K_{\\text{çç}} = 1{,}6 \\cdot 10^{-10}$ olduğuna göre saf sudaki molar çözünürlüğü kaç $\\text{mol/L}$’dir?',
      options: [
        '$4 \\cdot 10^{-6}$',
        '$1{,}26 \\cdot 10^{-5}$',
        '$1{,}6 \\cdot 10^{-5}$',
        '$4 \\cdot 10^{-5}$',
        '$8 \\cdot 10^{-11}$',
      ],
      correctIndex: 1,
      solutionSteps: [
        '$K_{\\text{çç}} = s^2 = 1{,}6 \\cdot 10^{-10} = 1{,}6 \\cdot 10^{-10} \\implies s = \\sqrt{1{,}6} \\cdot 10^{-5} \\approx 1{,}26 \\cdot 10^{-5}\\text{ mol/L}$.',
        'Doğru cevap B şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k5-q2',
      topicId: 'kim-t2-k5',
      subtopicTag: 'Ortak İyon Etkisi',
      difficulty: 'orta',
      question:
        '$K_{\\text{çç}} = 10^{-10}$ olan $\\text{AgCl}$ katısının $0{,}01\\text{ M}$ $\\text{NaCl}$ çözeltisindeki molar çözünürlüğü kaç $\\text{mol/L}$’dir?',
      options: ['$10^{-5}$', '$10^{-6}$', '$10^{-8}$', '$10^{-10}$', '$10^{-12}$'],
      correctIndex: 2,
      solutionSteps: [
        'Ortak iyon $[\\text{Cl}^-] \\approx 10^{-2}\\text{ M}$ alınır.',
        '$s \\cdot 10^{-2} = 10^{-10} \\implies s = 10^{-8}\\text{ mol/L}$. Doğru cevap C şıkkıdır.',
      ],
    },
    {
      id: 'kim-t2-k5-q3',
      topicId: 'kim-t2-k5',
      subtopicTag: 'Çökelme Şartı',
      difficulty: 'ileri',
      question:
        'İki sulu çözelti karıştırıldığında az çözünen bir tuz için hesaplanan iyon çarpımı $Q_{\\text{çç}}$ ile $K_{\\text{çç}}$ arasında $Q_{\\text{çç}} > K_{\\text{çç}}$ ilişkisi varsa ne gözlenir?',
      options: [
        'Çözelti doymamıştır, çökelme olmaz',
        'Çözelti tam doygunluk sınırındadır',
        'İyon çarpımı $K_{\\text{çç}}$’ye eşitleninceye kadar katı çökelmesi gerçekleşir',
        'Tuzun $K_{\\text{çç}}$ değeri büyür',
        'Çözelti buharlaşır',
      ],
      correctIndex: 2,
      solutionSteps: [
        '$Q_{\\text{çç}} > K_{\\text{çç}}$ durumunda çözeltideki iyon derişimi denge sınırının üzerindedir; denge kurulana kadar çökelme olur.',
        'Doğru cevap C şıkkıdır.',
      ],
    },
    ...KIM_T2_K5_EK_QUESTIONS,
  ],
  matchingPairs: KIM_T2_MATCHING_PAIRS,
  trueFalseCards: KIM_T2_TRUE_FALSE_CARDS,
};

export const KIM_T2_UNIT_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'kim-t2-exam-q1',
    topicId: 'kim-t2-k1',
    subtopicTag: 'Kimyasal Denge Özellikleri',
    difficulty: 'temel',
    question: 'Dinamik kimyasal dengeye ulaşmış kapalı bir sistem için aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'Giren ve ürünlerin mol sayıları birbirine eşittir',
      'İleri ve geri tepkime hızları birbirine eşittir',
      'Tepkime moleküler düzeyde tamamen durmuştur',
      'Girenlerin tamamı ürüne dönüşmüştür',
      'Sistem açık kapta gerçekleşir',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Dinamik dengede $r_{\\text{ileri}} = r_{\\text{geri}} > 0$’dır ve makroskopik derişimler sabittir.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'kim-t2-exam-q2',
    topicId: 'kim-t2-k2',
    subtopicTag: 'Le Chatelier İlkesi',
    difficulty: 'orta',
    question:
      '$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) + \\text{ısı}$ dengesinde $\\text{NH}_3$ verimini artırmak için aşağıdakilerden hangisi yapılmalıdır?',
    options: [
      'Sıcaklığı artırmak',
      'Kabın hacmini büyütmek',
      'Sabit sıcaklıkta kabın hacmini küçültmek (basıncı artırmak)',
      'Ortama $\\text{NH}_3$ gazı eklemek',
      'Katalizör eklemek',
    ],
    correctIndex: 2,
    solutionSteps: [
      'Hacim küçültüldüğünde basınç artar; denge gaz mol sayısının az olduğu ürünlere ($4 \\to 2$) kayarak $\\text{NH}_3$ miktarını artırır.',
      'Doğru cevap C şıkkıdır.',
    ],
  },
  {
    id: 'kim-t2-exam-q3',
    topicId: 'kim-t2-k3',
    subtopicTag: 'Asit-Baz Teorileri ve pH',
    difficulty: 'temel',
    question:
      '$25^\\circ\\text{C}$’de $[\\text{H}^+] = 10^{-4}\\text{ M}$ olan sulu çözelti için $[\\text{OH}^-]$ derişimi ve çözeltinin türü hangisidir?',
    options: [
      '$10^{-10}\\text{ M}$, asidik',
      '$10^{-10}\\text{ M}$, bazik',
      '$10^{-4}\\text{ M}$, nötr',
      '$10^{-14}\\text{ M}$, asidik',
      '$10^{-7}\\text{ M}$, bazik',
    ],
    correctIndex: 0,
    solutionSteps: [
      '$[\\text{H}^+][\\text{OH}^-] = 10^{-14} \\implies [\\text{OH}^-] = 10^{-10}\\text{ M}$.',
      '$\\text{pH} = 4 < 7$ olduğundan çözelti asidiktir. Doğru cevap A şıkkıdır.',
    ],
  },
  {
    id: 'kim-t2-exam-q4',
    topicId: 'kim-t2-k3',
    subtopicTag: 'Zayıf Asit İyonlaşması',
    difficulty: 'orta',
    question:
      '$25^\\circ\\text{C}$’de $0{,}01\\text{ M}$ $\\text{HX}$ zayıf asidinin $\\text{pH}$ değeri $4$ olduğuna göre asidin iyonlaşma sabiti $K_a$ kaçtır?',
      options: ['$10^{-4}$', '$10^{-5}$', '$10^{-6}$', '$10^{-7}$', '$10^{-8}$'],
      correctIndex: 2,
      solutionSteps: [
        '$\\text{pH} = 4 \\implies [\\text{H}^+] = [\\text{X}^-] = 10^{-4}\\text{ M}$.',
        '$K_a \\approx \\frac{(10^{-4})^2}{10^{-2}} = \\frac{10^{-8}}{10^{-2}} = 10^{-6}$. Doğru cevap C şıkkıdır.',
      ],
    },
  {
    id: 'kim-t2-exam-q5',
    topicId: 'kim-t2-k4',
    subtopicTag: 'Titrasyon Hesabı',
    difficulty: 'orta',
    question:
      '$100\\text{ mL}$ $0{,}3\\text{ M}$ $\\text{HCl}$ çözeltisini eşdeğerlik noktasına ulaştırmak için $0{,}15\\text{ M}$ $\\text{Ba(OH)}_2$ çözeltisinden kaç $\\text{mL}$ eklenmelidir?',
    options: ['$50$', '$100$', '$150$', '$200$', '$300$'],
    correctIndex: 1,
    solutionSteps: [
      '$\\text{Ba(OH)}_2$ için $z_b = 2$’dir.',
      '$0{,}3 \\cdot 100 \\cdot 1 = 0{,}15 \\cdot V_b \\cdot 2 \\implies 30 = 0{,}3 V_b \\implies V_b = 100\\text{ mL}$. Doğru cevap B şıkkıdır.',
    ],
  },
  {
    id: 'kim-t2-exam-q6',
    topicId: 'kim-t2-k5',
    subtopicTag: 'Çözünürlük Dengesi (Kçç)',
    difficulty: 'ileri',
    question:
      'Çözünmesi endotermik olan az çözünen bir $\\text{XY}_2(k)$ tuzunun dibinde katısı bulunan doymuş çözeltisinin sıcaklığı artırılırsa hangisi gerçekleşir?',
    options: [
      'Dipteki katı kütlesi artar, $K_{\\text{çç}}$ küçülür',
      'Dipteki katının bir kısmı çözünür ve $K_{\\text{çç}}$ büyür',
      'Molar çözünürlük artar ama $K_{\\text{çç}}$ değişmez',
      'Çözelti derişimi azalır',
      'Ortak iyon etkisi oluşur',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Endotermik çözünmede sıcaklık artışı dengeyi iyonlar yönüne kaydırır; daha fazla katı çözünür ve $K_{\\text{çç}}$ büyür.',
      'Doğru cevap B şıkkıdır.',
    ],
  },
  ...KIM_T2_EK_UNIT_EXAM_QUESTIONS,
];

export const KIM_T2_PAROLLA_ITEMS: ParollaItem[] = [
  {
    id: 'kim-t2-par-1',
    letter: 'A',
    prompt: 'Suda H⁺ iyonu oluşturan veya Brønsted-Lowry tanımına göre proton (H⁺) veren madde.',
    acceptedAnswers: ['asit'],
    explanation: 'Asitler 25 °C’de pH < 7 değerine sahip sulu çözeltiler oluşturur.',
  },
  {
    id: 'kim-t2-par-2',
    letter: 'B',
    prompt: 'Titrasyonda derişimi bilinen standart çözeltiyi damla damla eklemek için kullanılan dereceli cam laboratuvar aracı.',
    acceptedAnswers: ['Büret', 'buret'],
    explanation: 'Büret musluğu yardımıyla eşdeğerlik noktası hassas biçimde belirlenir.',
  },
  {
    id: 'kim-t2-par-3',
    letter: 'Ç',
    prompt: 'İyon çarpımı Qçç değerinin Kçç değerini aşması durumunda çözeltiden katı fazın ayrılması olayı.',
    acceptedAnswers: ['Çökelme', 'cokelme', 'cokelti'],
    explanation: 'Qçç > Kçç koşulu sağlandığında çökelme gerçekleşir.',
  },
  {
    id: 'kim-t2-par-4',
    letter: 'D',
    prompt: 'Tersinir tepkimede ileri ve geri hızların eşitlenip derişimlerin sabitlendiği durum.',
    acceptedAnswers: ['denge', 'dinamik denge', 'kimyasal denge'],
    explanation: 'Kimyasal denge statik değil dinamik bir süreçtir.',
  },
  {
    id: 'kim-t2-par-5',
    letter: 'E',
    prompt: 'Titrasyonda asitten gelen H⁺ mol sayısının bazdan gelen OH⁻ mol sayısına tam eşit olduğu an (... noktası).',
    acceptedAnswers: ['Eşdeğerlik', 'esdegerlik', 'esdegerlik noktasi'],
    explanation: 'Kuvvetli asit-kuvvetli baz titrasyonunda eşdeğerlik noktasında pH = 7 olur.',
  },
  {
    id: 'kim-t2-par-6',
    letter: 'İ',
    prompt: 'Ortamın pH değerine göre renk değiştirerek titrasyonda dönüm noktasını gösteren zayıf organik boya.',
    acceptedAnswers: ['İndikatör', 'indikator', 'belirtec'],
    explanation: 'Fenolftalein ve bromtimol mavisi yaygın titrasyon indikatörleridir.',
  },
  {
    id: 'kim-t2-par-7',
    letter: 'K',
    prompt: 'Aralarında tek bir H⁺ (proton) farkı bulunan asit-baz çiftine verilen ad (... asit-baz çifti).',
    acceptedAnswers: ['konjuge', 'eslenik'],
    explanation: 'Örneğin NH₃ ve NH₄⁺ bir konjuge baz-asit çiftidir.',
  },
  {
    id: 'kim-t2-par-8',
    letter: 'N',
    prompt: 'Asit ve bazın tepkimeye girerek tuz ve su oluşturması tepkimesi.',
    acceptedAnswers: ['Nötralleşme', 'notrallesme', 'notrlesme'],
    explanation: 'Nötralleşmenin net iyon denklemi H⁺ + OH⁻ → H₂O şeklindedir.',
  },
  {
    id: 'kim-t2-par-9',
    letter: 'O',
    prompt: 'Az çözünen tuz çözeltisine aynı iyondan eklenerek çözünürlüğün azaltılması etkisi (... iyon etkisi).',
    acceptedAnswers: ['ortak', 'ortak iyon'],
    explanation: 'Ortak iyon çözünürlüğü düşürür ancak Kçç sabitini değiştirmez.',
  },
  {
    id: 'kim-t2-par-10',
    letter: 'T',
    prompt: 'Derişimi bilinen asit veya baz yardımıyla bilinmeyen çözeltinin derişimini belirleme analizi.',
    acceptedAnswers: ['titrasyon'],
    explanation: 'Titrasyon hacimsel analizde en sık kullanılan nicel yöntemdir.',
  },
  ...KIM_T2_EK_PAROLLA_ITEMS,
];
