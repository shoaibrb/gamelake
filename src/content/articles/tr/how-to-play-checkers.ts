import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-checkers",
  slug: "dama-nasil-oynanir",
  game: "checkers",
  title: "Dama Nasıl Oynanır? Kurallar, Diziliş ve Dama Çıkma",
  seoTitle: "Dama Nasıl Oynanır? Kurallar ve Diziliş | GameLake",
  description:
    "5 dakikada dama öğren: 12'şer taşla tahta nasıl dizilir, taşlar nasıl gider ve alır, dama nasıl çıkar ve oyun nasıl kazanılır. Çizimlerle.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Dama, 8×8 bir tahtada iki oyuncuyla, **her oyuncuya 12 taş** düşecek şekilde, her oyuncunun kendine en yakın üç sırasının koyu karelerine dizilerek oynanır. Taşlar **çapraz olarak bir kare ileri** gider ve rakip taşın **üzerinden atlayıp** arkasındaki boş kareye inerek onu alırsın. Alabiliyorsan almak zorundasın. Karşı tarafa ulaşan taşın geri de gidebilen bir **dama** olur. Rakibinin hiç taşı kalmadığında ya da hamle yapamadığında kazanırsın.",
  sections: [
    {
      heading: "Neye ihtiyacın var",
      blocks: [
        {
          type: "p",
          text: "Bu rehber, dünyada en çok oynanan çapraz hareketli damayı (Amerikan ya da İngiliz daması) anlatır; taşları düz giden Türk daması farklı bir oyundur. Satrançla aynı tahta kullanılır: 8 sıra ve 8 sütundan oluşan, koyu ve açık renkleri sırayla dizilmiş 64 kare. Yalnızca **32 koyu kare** kullanılır. Her oyuncunun kendi renginde 12 yassı, yuvarlak taşı vardır, yani toplam **24 taş** bulunur. ABD'deki setler çoğu zaman kırmızı ve siyahtır; GameLake'te sen turkuaz taşlarla, kaplumbağa Hops ise fildişi taşlarla oynar ve taşlar koyu mor karelerde durur.",
        },
        {
          type: "p",
          text: "Normal bir taşa sadece **taş** denir. Karşı tarafa ulaşan taş **dama** olur.",
        },
      ],
    },
    {
      heading: "Dama tahtası nasıl dizilir",
      blocks: [
        {
          type: "ol",
          items: [
            "**Tahtayı doğru yöne çevir.** Her oyuncunun **sol alt köşesinde koyu bir kare** (sağ altta da açık bir kare) olmalı.",
            "**12 taşını** sana en yakın üç sıranın koyu karelerine koy: her sıraya 4 taş.",
            "**Rakibin de** kendi tarafında aynısını yapar.",
            "**Ortadaki iki sırayı boş bırak.** İlk hamleler orada yapılır.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w.w.w.w",
              "w.w.w.w.",
              ".w.w.w.w",
              "........",
              "........",
              "g.g.g.g.",
              ".g.g.g.g",
              "g.g.g.g.",
            ],
            sides: true,
          },
          alt: "Oyunun başında bir dama tahtası. On iki fildişi taş üstteki üç sıranın koyu karelerini, on iki turkuaz taş alttaki üç sıranın koyu karelerini dolduruyor. Ortadaki iki sıra boş ve sol alt köşedeki kare koyu.",
          caption:
            "Başlangıç dizilişi: koyu karelerde 12'şer taş, ortada iki boş sıra ve her oyuncunun sol alt köşesinde koyu bir kare.",
        },
        {
          type: "tip",
          text: "Hızlı kontrol: sağındaki köşe karesi koyuysa tahta ters çevrilmiştir. Bazı oyuncuların kullandığı kısa bir kural: \"sağ köşe açık renk\".",
        },
        {
          type: "h3",
          text: "İlk kim başlar?",
        },
        {
          type: "p",
          text: "Resmi Amerikan kurallarına göre **koyu renkli taşlarla oynayan oyuncu önce başlar**. Gündelik oyunlarda pek çok aile bir renk seçer ya da yazı tura atar, sonra sırayla oynar. GameLake'te her zaman turkuaz başlar ve bir arkadaşına karşı istediğin kadar rövanş yapabilirsin.",
        },
      ],
    },
    {
      heading: "Taşlar nasıl hareket eder",
      blocks: [
        {
          type: "p",
          text: "Oyuncular sırayla birer taş oynar. Bir taş **çapraz olarak bir kare ileri**, boş bir koyu kareye gider. Düz ileri, yana ya da (dama olana kadar) geri gidemez ve başka bir taşın üstüne inemez.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "...w....",
                  "........",
                  "........",
                  "..g.....",
                  "........",
                  "........",
                ],
                highlight: ["5,2"],
                dots: ["4,1", "4,3"],
              },
              alt: "Turkuaz bir taş ve önündeki iki çapraz koyu karede iki açık yeşil nokta.",
              caption:
                "Bir taşın en fazla iki hamlesi vardır: sola ya da sağa, çapraz olarak bir kare ileri.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...w....",
                  "..g.....",
                  "........",
                  "........",
                ],
                paths: [["5,2", "3,4"]],
                captures: ["4,3"],
              },
              alt: "Turkuaz bir taş, hemen önündeki fildişi taşın üzerinden çapraz atlayıp arkasındaki boş kareye iniyor. Fildişi taş turuncu halkayla işaretli.",
              caption:
                "Taş almak: rakip taşın üzerinden hemen arkasındaki boş kareye atla. Üzerinden atlanan taş tahtadan çıkarılır.",
            },
          ],
        },
      ],
    },
    {
      heading: "Taş nasıl alınır (atlama)",
      blocks: [
        {
          type: "p",
          text: "Bir rakip taş seninkinin çapraz yanındaysa ve **hemen arkasındaki** kare boşsa, onun üzerinden atlayıp tahtadan çıkarabilirsin. Damayı dama yapan üç kural vardır:",
        },
        {
          type: "ul",
          items: [
            "**Almak zorunludur.** Alabiliyorsan almak zorundasın, tuzak olsa bile. Birden fazla alma seçeneğin varsa hangisini yapacağını sen seçersin.",
            "**Alabildiğin sürece atlamaya devam et.** Az önce atlayan taş yeni karesinden tekrar atlayabiliyorsa devam etmek zorundadır. Buna çifte atlama denir (ya da üçlü, daha fazlası).",
            "**Taşlar yalnızca ileri doğru alır.** Yalnızca damalar geriye doğru atlayabilir.",
          ],
        },
        {
          type: "p",
          text: "Yeni başlayanları en çok şaşırtan bu kurallar olduğu için her birini [dama kuralları: alma, dama çıkma ve geri gitme](/tr/rehberler/dama-kurallari/) rehberinde çizimlerle anlattık.",
        },
      ],
    },
    {
      heading: "Dama çıkma",
      blocks: [
        {
          type: "p",
          text: "Taşlarından biri tahtanın karşı ucundaki sıraya ulaştığında **dama olur**: gerçek bir sette rakibin, senin alınmış taşlarından birini onun üstüne koyar; GameLake'te ise taşa küçük altın bir taç takılır. Dama çıkmak, taş bir atlama serisinin ortasında gelmiş olsa bile o hamleyi bitirir.",
        },
        {
          type: "p",
          text: "Dama **çapraz olarak ileri ya da geri** gider ve alır, ama yine birer kare (Amerikan damasında dama, satrançtaki fil gibi tahta boyunca kaymaz). Bu serbestlik bir damayı normal bir taştan çok daha değerli kılar.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "..g.....",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["1,2", "0,1"]],
              },
              alt: "Karşı uca bir sıra uzaklıktaki turkuaz bir taş çapraz giderek en üst sıraya çıkıyor.",
              caption: "Karşı sıraya ulaş, taşın dama olsun.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...G....",
                  "........",
                  "........",
                  "........",
                ],
                dots: ["3,2", "3,4", "5,2", "5,4"],
              },
              alt: "Tahtanın ortasında turkuaz bir dama ve çevresindeki dört çapraz karede açık yeşil noktalar.",
              caption:
                "Dama dört çapraz yönün herhangi birine bir kare gider.",
            },
          ],
        },
      ],
    },
    {
      heading: "Nasıl kazanılır (ve oyun nasıl berabere biter)",
      blocks: [
        {
          type: "p",
          text: "Rakibin kendi sırasında **hiç hamle yapamadığında** kazanırsın. Bu ya bütün taşlarını aldığın için ya da kalan bütün taşları kapandığı için olur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "......w.",
              ".....g.g",
              "....g...",
              "........",
              "........",
              ".g......",
              "........",
            ],
            highlight: ["1,6"],
          },
          alt: "Fildişinin sağ üstte tek bir taşı kalmış. Önündeki iki karede turkuaz taşlar var ve atlayacağı kare de dolu, bu yüzden hareket edemiyor.",
          caption:
            "Sıra fildişinde, ama son taşı kapanmış: önündeki iki kare dolu ve atlayamıyor da. Turkuaz kazanır.",
        },
        {
          type: "p",
          text: "Oyun **berabere** de bitebilir: iki oyuncu anlaşırsa ya da iki taraf da ilerleme kaydedemezse. Turnuva kuralları, taş alınmadan bir oyunun ne kadar sürebileceğine sınır koyar. GameLake'te taş alınmadan ve hiçbir taş ilerlemeden 40'ar hamle oynanırsa ya da aynı konum üç kez tekrarlanırsa oyun berabere biter.",
        },
      ],
    },
    {
      heading: "Yeni başlayanlar ve çocuklar için dama: altı satırda kurallar",
      blocks: [
        {
          type: "ol",
          items: [
            "Her oyuncuya 12 taş, ilk üç sıranın koyu karelerinde.",
            "Çapraz olarak bir kare ileri, boş bir kareye git.",
            "Rakip taşın üzerinden atlayarak onu al, atlayabiliyorsan atlamaya devam et.",
            "Alabiliyorsan almak zorundasın.",
            "Karşı tarafa ulaş ve geri de gidebilen bir dama çıkar.",
            "Kazanmak için rakibin bütün taşlarını al ya da onu hamlesiz bırak.",
          ],
        },
        {
          type: "p",
          text: "Öğrenmenin en hızlı yolu birkaç oyun oynamaktır. GameLake'te Hops'un **Kolay** seviyesi bilerek hata yapar, bir taşı aldığında oyun bütün geçerli hamleleri gösterir, almak zorunda olan taşlarda kesikli turuncu bir halka belirir ve **Öğret** iyi bir hamleyi işaretleyip nedenini sade bir dille açıklar. Kazanmaya başlamaya hazır olduğunda [dama nasıl kazanılır](/tr/rehberler/dama-taktikleri/) rehberini oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Damada kaç taş vardır?",
      "Toplam 24: her oyuncuya 12. Taşlar, her oyuncunun kendine en yakın üç sırasının koyu karelerinde başlar.",
    ],
    [
      "Dama tahtası nasıl dizilir?",
      "Tahtayı her oyuncunun sol alt köşesinde koyu bir kare olacak şekilde çevir. 12 taşını ilk üç sıranın koyu karelerine koy ve ortadaki iki sırayı boş bırak.",
    ],
    [
      "Damada hangi renk önce başlar?",
      "Resmi kurallara göre koyu renkli taşlar (genellikle siyah) önce oynar. Gündelik oyunlarda çoğu zaman anlaşılır ya da yazı tura atılır. GameLake'te turkuaz başlar.",
    ],
    [
      "Dama taşları geri gidebilir mi?",
      "Yalnızca damalar. Normal bir taş yalnızca çapraz ileri gider ve alır. Dama olduktan sonra iki yöne de gidebilir.",
    ],
    [
      "Taş karşı tarafa ulaşınca ne olur?",
      "Dama olur ve hamlesi orada biter. Dama çapraz olarak ileri ve geri gidebilir ve alabilir.",
    ],
    [
      "Bu dama Türk daması ile aynı mı?",
      "Hayır. Bu, Amerika'da checkers, İngiltere'de draughts denen 8×8 çapraz damadır (İngiliz daması da denir). Türk damasında taşlar düz ileri ve yana gider ve dama uzun gider.",
    ],
  ],
  related: [
    "checkers-rules-jumps-kings",
    "how-to-win-checkers",
    "how-to-play-ludo",
    "how-to-play-dominoes",
  ],
};

export default article;
