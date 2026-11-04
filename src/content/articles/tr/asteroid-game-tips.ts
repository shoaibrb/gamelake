import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "asteroid-game-tips",
  slug: "uzay-oyunu-taktikleri",
  game: "spacerocks",
  title: "Uzay Oyunu Taktikleri: Yüksek Puan İçin İpuçları",
  seoTitle: "Uzay Oyunu Taktikleri: Yüksek Puan Yap | GameLake",
  description:
    "Asteroid tarzı uzay oyununda rekor: ortada kal, kısa kısa uç, kayanın gideceği yere nişan al, büyük kayaları tek tek kır, önce uçan daireleri vur.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Asteroid tarzı bir uzay oyununda yüksek puan için **ortaya yakın kal** ve kayaların sana gelmesini bekle, Uç'u basılı tutmak yerine **kısa kısa dokun**, kayanın şu an olduğu yere değil **gideceği yere nişan al** ve gökyüzü hızlı küçük parçalarla dolmasın diye **büyük kayaları teker teker kır**. **Önce uçan daireleri** vur: sana ateş ederler, küçük olan da 1.000 puan eder.",
  sections: [
    {
      heading: "1. Ortaya yakın kal ve hızlı uçma",
      blocks: [
        {
          type: "p",
          text: "Gökyüzündeki en güvenli yer, tepki vermek için en çok zamana sahip olduğun yerdir; bu da genellikle etrafı açık, ortaya yakın bir noktadır. Kayalar her yönden süzülür ve kenarlardan karşıya geçer, bu yüzden kenara yakın duran bir gemiye henüz görmediği bir şey çarpabilir.",
        },
        {
          type: "p",
          text: "Uç'u bıraktıktan sonra gemi hızını korur ve hızlı bir gemi, yavaş bir gemiye göre kaçmak için daha az zamana sahiptir. Kaybedilen gemilerin çoğu, bir kaya grubunun içine hızla uçmaktan gelir. Daha iyi bir yere geçmek için **kısa dokunuşlar** kullan, sonra oradan dön ve ateş et. Fazla hızlı kayıyorsan arkanı dön ve ters yöne bir kez dokun.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            wrap: true,
            ship: { at: [500, 500], heading: -30 },
            rocks: [
              { at: [760, 300], size: 2, v: [-110, 85], ring: "orange" },
              { at: [180, 230], size: 3, v: [60, -20] },
              { at: [260, 780], size: 1, v: [-80, 40] },
              { at: [820, 790], size: 3, v: [40, 30] },
            ],
            shots: [[560, 465]],
          },
          alt: "Hops'un gemisi gökyüzünün ortasında. Sağ üstteki ortanca bir kaya turuncu halkayla işaretli, oku gemiyi gösteriyor. Diğer kayalar uzaklaşıyor.",
          caption:
            "Ortadan gelen her şeyi görebilirsin. Önce halkalı kayayla ilgilen: sana doğru gelen tek kaya o.",
        },
      ],
    },
    {
      heading: "2. Kayanın gideceği yere nişan al",
      blocks: [
        {
          type: "p",
          text: "Atışların hızlıdır ama anında varmaz. Bir atış yarım saniyede gökyüzünün üçte birini kateder ve bu sürede kaya hareket etmeye devam eder. Yana doğru süzülen bir kayaya karşı, yolu boyunca biraz **önüne** nişan al; böylece atış ve kaya aynı noktaya aynı anda varır. Küçük kayalar en hızlısıdır, bu yüzden en çok öndelik isterler.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [300, 150, 600, 520],
            ship: { at: [500, 600], heading: -57 },
            rocks: [{ at: [750, 300], size: 2, v: [-90, 0], ring: "lime" }],
            lines: [
              [
                [500, 600],
                [696, 300],
              ],
            ],
            shots: [[565, 500]],
          },
          alt: "Gemi sağ yukarıya ateş ediyor. Ortanca bir kaya sola gidiyor; kesikli bir çizgi gemiden kayanın hemen solundaki, atışın onunla buluşacağı noktaya uzanıyor.",
          caption:
            "Kaya sola gidiyor, bu yüzden gemi kayaya değil kesikli çizginin ucuna nişan alıyor. Buluşacakları yer orası.",
        },
        {
          type: "p",
          text: "Yakın kayalar neredeyse hiç öndelik istemez, uzaktakiler daha çok ister. Emin değilsen kayanın yolunu tarayan kısa bir seri at: havada aynı anda dört atışa kadar olduğundan genellikle biri isabet eder. GameLake'te **Öğret** tam bu kesikli çizgiyi gemiden buluşma noktasına kadar senin için çizer; işin mantığını kavramanın hızlı bir yoludur.",
        },
      ],
    },
    {
      heading: "3. Büyük kayaları teker teker kır",
      blocks: [
        {
          type: "p",
          text: "Her büyük kaya önce iki ortanca, sonra dört küçük kayaya dönüşür ve her adımda parçalar daha hızlı, vurması daha zor hale gelir. Bütün büyük kayaları hemen vurursan kısa sürede gökyüzün her yöne giden hızlı küçük kayalarla dolar.",
        },
        {
          type: "p",
          text: "Bunun yerine bir büyük kaya seç, onu kır ve bir sonrakine dokunmadan önce parçalarının peşine düş. Böylece gökyüzü okunaklı kalır, kenarlarda süzülen yavaş büyük kayaları da gözden kaçırmazsın. Puanın için de iyidir: küçük parçaların her biri 100 puan eder, büyük kayanın beş katı.",
        },
        {
          type: "tip",
          text: "Yalnızca bir iki küçük kaya kaldığında acele etme. Dalganın sonunda uçan daireler daha erken gelir; dalgayı bitirmeden önce bütün gökyüzünü görebildiğinden emin ol.",
        },
      ],
    },
    {
      heading: "4. Önce uçan daireleri vur",
      blocks: [
        {
          type: "p",
          text: "Uçan daire, gökyüzünde sana ateş eden tek şeydir. Büyük olan rastgele yönlere ateş eder; kalabalık bir gökyüzünde bu tehlikelidir. Küçük olan sana nişan alır, çok az şaşırarak, ve **1.000 puan** eder: on küçük kaya kadar. Hangisi yandan süzülürse süzülsün, kayalara dönmeden önce dön ve onu hallet.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [100, 200, 800, 560],
            ship: { at: [420, 600], heading: -40 },
            saucer: { at: [760, 330], small: true },
            rocks: [{ at: [250, 330], size: 2, v: [70, 40] }],
            lines: [
              [
                [420, 600],
                [745, 330],
              ],
            ],
            arrows: [{ from: [800, 330], to: [880, 360], color: "orange" }],
          },
          alt: "Sağda uzaklaşan küçük pembe bir uçan daire. Gemi, ortanca bir kayayı şimdilik boş verip uçan daireye kesikli bir çizgiyle nişan alıyor.",
          caption:
            "Küçük uçan daire sana nişan alır ve 1.000 puan eder. Yeniden ateş etmeden onu vur, sonra kayalara dön.",
        },
        {
          type: "p",
          text: "Uçan dairelerin atışları ve çarpışmaları da kayaları kırar, ama bunlardan puan almazsın. Bir uçan daire kayaya çarparsa yok olur, onun puanını kazanma şansın da onunla gider.",
        },
      ],
    },
    {
      heading: "5. Kenarları kendi lehine kullan",
      blocks: [
        {
          type: "p",
          text: "Gökyüzü karşıya geçtiği için atışların da geçer. Sol kenarın hemen ötesindeki bir kaya, sağ kenardan dışarı ateş ederek vurulabilir; bu genellikle tamamen arkanı dönmekten daha kısa bir atıştır. Aynı numara başın dertteyken de seni kurtarır: bir kenardan dışarı kaymak seni kalabalıktan uzağa, karşı tarafa götürür.",
        },
        {
          type: "p",
          text: "Yalnız kayaların da karşıya geçtiğini unutma. Bir kenarın yanına yerleşmeden önce karşı kenara bak, oradan geçmek üzere olan bir şey var mı.",
        },
      ],
    },
    {
      heading: "6. Her gemiyi değerlendir",
      blocks: [
        {
          type: "ul",
          items: [
            "**Çarpmadan sonra** sıradaki gemi orta temizlenene kadar bekler, sonra birkaç saniye vurulamaz. Bu süreyi kaçmak için değil, en yakın kayaya dönmek için kullan.",
            "**Fazladan gemiler** her 10.000 puanda gelir (Kolay'da 5.000). Oraya en hızlı yol uçan daireler ve küçük kayalardır.",
            "**Atış sayını izle.** Havada yalnızca dört atış olabilir (Kolay'da beş). Uzak bir kayaya ateş yağdırırsan yakındaki için hiç atışın kalmayabilir.",
            "**Bir kayaya çarpmak** onu kırar ve puanını verir, ama bir gemiye mal olur. Asla değmez.",
          ],
        },
      ],
    },
    {
      heading: "Günlük ile alıştırma yap, bir arkadaşınla yarış",
      blocks: [
        {
          type: "p",
          text: "**Günlük**'te herkes her dalgada aynı kayalarla oynar; puanları arkadaşlarınla adilce karşılaştırmanın ve aynı açılışı birkaç kez denemenin güzel bir yoludur. **Yarış**'ta sen ve başka bir oyuncu üç dakika boyunca aynı Orta oyununu oynarsınız, en yüksek puan kazanır. Gemilerini koruyan dikkatli bir oyuncu, hızlı puan toplayıp erken çarpan birini genellikle yener.",
        },
        {
          type: "p",
          text: "Uzay Kayaları, 1979'un atari oyunu Asteroids'in kurallarını izler; bu yüzden bu ipuçları bu türdeki çoğu oyunda işe yarar. Oyunda yeni misin? [Uzay oyunu nasıl oynanır](/tr/rehberler/uzay-oyunu-nasil-oynanir/) yazısıyla başla, sonra Öğret açıkken Kolay'da [Uzay Kayaları oyna](/tr/oyunlar/uzay-oyunu/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Asteroid oyununda en iyi strateji nedir?",
      "Ortaya yakın kal, Uç'a kısa kısa dokunarak hareket et, kayaların gideceği yere nişan al, büyük kayaları teker teker kır ve uçan daireleri görür görmez vur.",
    ],
    [
      "Hareket mi etmeliyim, yerimde mi durmalıyım?",
      "Çoğunlukla yerinde dur ve dön. Hızlı hareket etmek çarpmanın en yaygın yoludur. Yalnızca bir kayanın yolundan çıkmak ya da açık alana geçmek için, kısa dokunuşlarla hareket et.",
    ],
    [
      "Neden hep arkadan vuruluyorum?",
      "Kayalar ve uçan daire atışları kenarlardan karşıya geçer. Bir taraftan çıkan şey öbür taraftan geri gelir; bu yüzden kenarlardan uzak dur ve yerleşmeden önce karşıya bir göz at.",
    ],
    [
      "En değerli hedefler hangileri?",
      "Küçük uçan daire (1.000 puan), sonra büyük uçan daire (200) ve küçük kayalar (100). Ortanca kayalar 50, büyük kayalar 20 puan eder.",
    ],
    [
      "Nasıl daha çok can kazanırım?",
      "Her fazladan gemi için 10.000 puan topla (Kolay'da 5.000). En fazla 9 gemin olabilir.",
    ],
  ],
  related: [
    "how-to-play-asteroid-game",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
