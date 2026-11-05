import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-asteroid-game",
  slug: "uzay-oyunu-nasil-oynanir",
  game: "spacerocks",
  title: "Uzay Oyunu Nasıl Oynanır? Kurallar ve Kontroller",
  seoTitle: "Uzay Oyunu Nasıl Oynanır? Kurallar ve Kontroller | GameLake",
  description:
    "Asteroid tarzı uzay oyununun kuralları: dön, uç, ateş et; üç boyda bölünen kayalar, kenarlardan geçme, uçan daireler, dalgalar, puanlar ve fazladan gemi.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Asteroid tarzı bir uzay oyununda **dönebilen, ileri uçabilen ve ateş edebilen** küçük bir gemiyi yönetir, ekranda süzülen kayaları vurursun. Her isabet kayayı ikiye böler: **büyük → ortanca → küçük**; küçük kayalar ise tamamen dağılır. Dalgayı bitirmek için bütün kayaları temizle, sana ateş eden uçan dairelere dikkat et ve her şeyin **kenarlardan karşıya geçtiğini** unutma. Son gemin vurulunca oyun biter.",
  sections: [
    {
      heading: "Oyunun amacı",
      blocks: [
        {
          type: "p",
          text: "Kayaları kırarak ve uçan daireleri vurarak puan toplarsın, bir yandan da olabildiğince uzun süre hayatta kalmaya çalışırsın. Son bölüm yoktur: her dalga biraz daha hızlı, daha çok kaya getirir, ta ki bir kaya ya da uçan daire seni sonunda yakalayana kadar. Geçilecek şey puanındır: kendi rekorun, bir arkadaşının puanı ya da günün Günlük oyunu.",
        },
        {
          type: "p",
          text: "GameLake'te bu oyunun adı [Uzay Kayaları](/tr/oyunlar/uzay-oyunu/). Kaplumbağa Hops yıldızlı bir gece göğünde nilüfer yaprağından bir uzay gemisi uçurur; kayalar lavanta, gri ve kum renginde sevimli taş parçalarıdır, uçan dairelerin de küçük gülen yüzleri vardır. Kurallar ise klasik atari salonu kurallarıdır.",
        },
      ],
    },
    {
      heading: "Kontroller: dön, uç ve ateş et",
      blocks: [
        {
          type: "p",
          text: "Gemin yalnızca üç şey yapabilir; diğer bütün beceriler bunları birleştirmekten gelir:",
        },
        {
          type: "table",
          head: ["Hareket", "Klavye", "Telefon: Kumanda", "Telefon: Nişan"],
          rows: [
            [
              "Dön",
              "← → ya da A D",
              "↺ ve ↻ düğmeleri",
              "Gökyüzüne dokun: gemi parmağına doğru döner",
            ],
            ["İleri uç", "↑ ya da W", "▲ düğmesi", "Uç düğmesini basılı tut"],
            [
              "Ateş et",
              "Boşluk (sürekli ateş için basılı tut)",
              "Ateş düğmesi",
              "Gökyüzüne dokunduğun sürece kendiliğinden ateş eder",
            ],
            ["Durdur", "P ya da Esc", "Gökyüzünün altındaki ❚❚", "Gökyüzünün altındaki ❚❚"],
          ],
        },
        {
          type: "p",
          text: "Telefonda gökyüzünün altından Nişan ya da Kumanda'yı seç. Kolay Nişan ile, diğer modlar Kumanda ile başlar; oyun seçimini hatırlar.",
        },
        {
          type: "p",
          text: "Gemi tam bir turu yaklaşık bir buçuk saniyede döner, yani bir kayaya doğru dönmek onun etrafından uçmaktan daha hızlıdır. Ateş'i basılı tutmak saniyede altı yedi atış yapar, ama ekranda aynı anda yalnızca **dört atışın** olabilir (Kolay'da beş). Her atış sönmeden önce gökyüzünün yarısından biraz fazlasını kateder.",
        },
      ],
    },
    {
      heading: "Momentum: gemi kaymaya devam eder",
      blocks: [
        {
          type: "p",
          text: "Fren yoktur. Uç'u bıraktığında gemi aynı yöne kaymaya devam eder ve uzaydaki cisimler gibi yalnızca yavaş yavaş yavaşlar. Durmak için arkanı dön ve kısa bir Uç vuruşu yap. Yön değiştirmek için önce dön, sonra uç; yeni itiş eski hareketin üstüne eklenir.",
        },
        {
          type: "tip",
          text: "Uç'a kısa kısa dokunmak, basılı tutmaktan çok daha kolay kontrol edilir. Fazla hızlanan bir gemi, can kaybetmenin en yaygın yoludur.",
        },
      ],
    },
    {
      heading: "Kenarlardan geçme: duvar yok",
      blocks: [
        {
          type: "p",
          text: "Gökyüzünün kenarı yoktur. Sağ taraftan çıkarsan aynı yükseklikte soldan geri gelirsin; üstten çıkarsan alttan dönersin. Kayalar, uçan daireler ve atışların da aynı şekilde karşıya geçer. Yani bir kaya kenardan geçip sana arkadan çarpabilir, bir taraftan çıkan atışın da öbür taraftaki bir şeyi vurabilir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            wrap: true,
            ship: { at: [880, 480], heading: 0 },
            arrows: [
              { from: [930, 480], to: [995, 480] },
              { from: [5, 480], to: [110, 480] },
            ],
            shots: [[60, 300]],
            rocks: [
              { at: [130, 300], size: 2, ring: "lime" },
              { at: [520, 160], size: 3 },
              { at: [470, 800], size: 1, v: [-90, 50] },
            ],
            lines: [
              [
                [900, 300],
                [998, 300],
              ],
              [
                [2, 300],
                [50, 300],
              ],
            ],
          },
          alt: "Kesikli çerçeveli gece göğü. Hops'un gemisi sağ kenara yakın, sağı gösteriyor; bir ok sağ kenardan çıkıyor, bir başkası aynı yükseklikte soldan giriyor. Sağ taraftan çıkan bir atış, sol kenara yakın ortanca bir kayaya çarpmak üzere.",
          caption:
            "Bir kenardan çıkan karşı kenardan geri gelir. Atışlar da geçer, yani soldaki kaya sağdan vurulabilir.",
        },
      ],
    },
    {
      heading: "Kayalar bölünür: büyük, ortanca, küçük",
      blocks: [
        {
          type: "p",
          text: "Vurduğun her kaya kırılır. **Büyük** bir kaya iki **ortanca** kayaya, ortanca bir kaya iki **küçük** kayaya bölünür, küçük kaya ise ufalanıp gider. Parçalar yeni yönlere savrulur ve küçük parçalar daha hızlı hareket eder; dört yavaş kayayla başlayan bir gökyüzü kısa sürede bir düzine hızlı kayayla dolabilir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [0, 0, 1000, 420],
            rocks: [
              { at: [150, 190], size: 3, label: "20" },
              { at: [470, 110], size: 2, v: [70, -30] },
              { at: [470, 270], size: 2, label: "50", v: [60, 40] },
              { at: [790, 70], size: 1 },
              { at: [880, 150], size: 1 },
              { at: [790, 250], size: 1 },
              { at: [880, 330], size: 1, label: "100" },
            ],
            arrows: [
              { from: [250, 190], to: [380, 190], color: "cream" },
              { from: [560, 190], to: [700, 190], color: "cream" },
            ],
          },
          alt: "20 puanlık büyük lavanta rengi bir kaya, 50 puanlık iki ortanca gri kayaya giden bir ok ve 100 puanlık dört küçük kum rengi kayaya giden bir ok.",
          caption:
            "Bir büyük kaya önce iki ortanca, sonra dört küçük kayaya dönüşür: toplam 20 + 2 × 50 + 4 × 100 = 520 puan.",
        },
        {
          type: "table",
          head: ["Hedef", "Puan", "Ne olur"],
          rows: [
            ["Büyük kaya", "20", "2 ortanca kayaya bölünür"],
            ["Ortanca kaya", "50", "2 küçük kayaya bölünür"],
            ["Küçük kaya", "100", "Tamamen dağılır"],
            ["Büyük uçan daire", "200", "Yok olur"],
            ["Küçük uçan daire", "1.000", "Yok olur"],
          ],
        },
        {
          type: "p",
          text: "Puanlar her modda aynıdır. Bir kayaya çarpmak da onu kırar ve puanını verir, ama sana bir gemiye mal olur.",
        },
      ],
    },
    {
      heading: "Uçan daireler",
      blocks: [
        {
          type: "p",
          text: "Arada bir soldan ya da sağdan bir uçan daire süzülerek gelir, aşağı yukarı sallanır ve onu vurmazsan öbür taraftan çıkıp gider. **Büyük uçan daire** rastgele yönlere ateş eder. **Küçük uçan daire** beş kat değerlidir, çünkü gemine nişan alır, hem de çok az şaşırarak. Küçük daire Orta'da 3. dalgadan, Zor'da 2. dalgadan itibaren görünür; Kolay'da hiç gelmez.",
        },
        {
          type: "p",
          text: "Uçan dairelerin atışları çarptıkları kayaları kırar, bir kayaya çarpan uçan daire de onunla birlikte yok olur, ama bunların hiçbiri sana puan kazandırmaz. Ayrıca az sayıda kaya kaldığında uçan daireler daha erken gelir; yani bir dalgayı sonsuza kadar uzatamazsın.",
        },
      ],
    },
    {
      heading: "Dalgalar, canlar ve fazladan gemiler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dalgalar**: Orta'da 1. dalga kenarlardan gelen 4 büyük kayayla başlar (Kolay'da 3, Zor'da 5). Her yeni dalga iki kaya daha ekler, en fazla 9'a kadar (Kolay'da 7, Zor'da 10), ve kayalar her dalgada biraz daha hızlanır.",
            "**Dalgayı bitirmek**: bütün kayaları kır. Kısa bir aradan sonra sıradaki dalga gelir. Gemin yerini ve hızını korur.",
            "**Gemiler**: 3 gemiyle başlarsın (Kolay'da 5). Vurulduğunda, yakında kaya kalmayınca sıradaki gemi ortada belirir ve birkaç saniye boyunca vurulamaz.",
            "**Fazladan gemiler**: her 10.000 puanda bir (Kolay'da her 5.000 puanda), aynı anda en fazla 9 gemi.",
            "**Oyun sonu**: son gemin vurulduğunda. 1, 3 ya da 5 dalga temizlemek bir, iki ya da üç yıldız kazandırır.",
          ],
        },
      ],
    },
    {
      heading: "Modlar: Kolay, Orta, Zor, Günlük ve Yarış",
      blocks: [
        {
          type: "table",
          head: ["Mod", "Farkı ne"],
          rows: [
            [
              "Kolay",
              "5 gemi, daha yavaş kayalar, yalnızca sakin büyük uçan daireler, daha küçük bir çarpışma alanı ve her yeni gemiden sonra daha uzun bir güvenli süre",
            ],
            [
              "Orta",
              "Klasik atari salonu hissi: 3 gemi, başta 4 büyük kaya, 3. dalgadan itibaren küçük uçan daireler",
            ],
            [
              "Zor",
              "Daha hızlı kayalar, başta 5 büyük kaya, 2. dalgadan itibaren keskin nişancı küçük uçan daireler",
            ],
            [
              "Günlük",
              "Orta kuralları; bugün herkes her dalgada aynı kayalarla oynar",
            ],
            [
              "Yarış",
              "Çevrim içi biriyle oyna: ikiniz için de aynı Orta oyunu, 3 dakika sonunda en yüksek puan kazanır",
            ],
          ],
        },
        {
          type: "p",
          text: "Yarışta masa sunucusu puanını doğrulamak için yaptığın her hamleyi yeniden oynatır, yani gördüğün puanlar gerçektir. Son gemini erken kaybedersen puanın yine geçerli kalır, diğer oyuncu ise süre bitene kadar oynamaya devam eder.",
        },
      ],
    },
    {
      heading: "Klasik görünüm ve Öğret",
      blocks: [
        {
          type: "p",
          text: "Uzay Kayaları, 1979'un klasik atari oyunu Asteroids'in GameLake'e özgü bir yorumudur. Gece gölü yerine siyah ekranda parlayan beyaz çizgiler ve köşede vektör tarzı bir puan görmek için oyunun altındaki **Klasik görünüm**'ü aç; eski vektör monitörlerine çok benzer. Kurallar değişmez.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            classic: true,
            window: [150, 150, 700, 500],
            ship: { at: [500, 420], heading: -60, thrust: true },
            rocks: [
              { at: [300, 260], size: 3 },
              { at: [700, 300], size: 2 },
              { at: [640, 560], size: 1 },
            ],
            shots: [
              [545, 340],
              [575, 290],
            ],
            saucer: { at: [380, 560] },
          },
          alt: "Klasik görünüm: siyah zemin üzerinde beyaz çizgili kayalar, küçük bir alevi olan üçgen bir gemi, iki kare atış ve çizgiyle çizilmiş bir uçan daire.",
          caption: "Klasik görünüm: aynı oyun, parlayan vektör çizgileriyle.",
        },
        {
          type: "p",
          text: "**Öğret**'i açarsan oyun biraz yavaşlar ve Hops sana koçluk yapar: sana ulaşmak üzere olan kayayı halkayla gösterir, atışının onunla buluşacağı noktaya noktalı bir çizgi çizer ve fazla hızlı uçtuğunda seni uyarır. Yardımlı oyunlar alıştırmadır, rekor sayılmaz. Kuralların ötesindeki taktikler için [yüksek puan ipuçlarımızı](/tr/rehberler/uzay-oyunu-taktikleri/) oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Asteroid oyunu nasıl oynanır?",
      "Gemini döndür, ileri uç ve kayalara ateş et. Her isabet kayayı böler (büyük iki ortancaya, ortanca iki küçüğe, küçükler dağılır). Dalgayı bitirmek için bütün kayaları temizle, uçan dairelerden ve atışlarından kaç, son gemin vurulana kadar devam et.",
    ],
    [
      "Bilgisayarda kontroller neler?",
      "Sol ve sağ oklar (ya da A ve D) döndürür, yukarı ok (ya da W) ileri uçurur, Boşluk ateş eder, P durdurur.",
    ],
    [
      "Telefonda oynanır mı?",
      "Evet. Ateş etmek istediğin yere gökyüzünde dokunmak için Nişan'ı seç (gemi kendisi döner ve ateş eder, hareket için Uç düğmesi var) ya da solda dönme ve uçma, sağda Ateş düğmeleri için Kumanda'yı seç.",
    ],
    [
      "Kayalar kaç puan?",
      "Büyük kayalar 20, ortancalar 50, küçükler 100 puan. Büyük uçan daire 200, küçük uçan daire 1.000 puan. Bir büyük kayayı sonuna kadar parçalamak toplam 520 puan eder.",
    ],
    [
      "Fazladan can nasıl kazanılır?",
      "Her 10.000 puanda (Kolay'da her 5.000 puanda) fazladan bir gemi alırsın; aynı anda en fazla 9 gemin olabilir.",
    ],
    [
      "Hiperuzay düğmesi var mı?",
      "Hayır. Uzay Kayaları dön, uç ve ateş et ile sınırlıdır. Yeni bir gemi birkaç saniye vurulamaz; Kolay ise bunun yerine daha küçük bir çarpışma alanı ve daha çok gemi verir.",
    ],
  ],
  related: [
    "asteroid-game-tips",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
