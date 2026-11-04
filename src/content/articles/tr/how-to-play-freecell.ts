import type { CardsDiagram, TranslatedArticle } from "../types";

/** Classic deal #1, column by column from the back card to the front one (checked with the game engine). */
const DEAL_1 = [
  ["J♦", "K♦", "2♠", "4♣", "3♠", "6♦", "6♠"],
  ["2♦", "K♣", "K♠", "5♣", "10♦", "8♠", "9♣"],
  ["9♥", "9♠", "9♦", "10♠", "4♠", "8♦", "2♥"],
  ["J♣", "5♠", "Q♦", "Q♥", "10♥", "Q♠", "6♥"],
  ["5♦", "A♦", "J♠", "4♥", "8♥", "6♣"],
  ["7♥", "Q♣", "A♠", "A♣", "2♣", "3♦"],
  ["7♣", "K♥", "A♥", "4♦", "J♥", "8♣"],
  ["5♥", "3♥", "3♣", "7♠", "7♦", "10♣"],
];

const table: Pick<CardsDiagram, "top" | "topLabels"> = {
  top: [
    {},
    {},
    {},
    {},
    { text: "♠" },
    { text: "♥" },
    { text: "♦" },
    { text: "♣" },
  ],
  topLabels: [
    { from: 0, to: 3, text: "Boş hücreler" },
    { from: 4, to: 7, text: "Temel desteler" },
  ],
};

const article: TranslatedArticle = {
  source: "how-to-play-freecell",
  slug: "freecell-nasil-oynanir",
  game: "freecell",
  title: "FreeCell Nasıl Oynanır?",
  seoTitle: "FreeCell Nasıl Oynanır? Kurallar ve Diziliş | GameLake",
  description:
    "Yeni başlayanlar için FreeCell kuralları: 52 kartı açık olarak 8 sütuna dağıt, 4 boş hücreyi kullan, renk değiştirerek azalan diz ve türleri evine gönder.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "FreeCell, 52 kartın hepsinin **açık olarak sekiz sütuna** dağıtıldığı bir solitaire kart oyunudur. Her kartı, her tür için bir tane olmak üzere As'tan Papaz'a **dört temel desteye** taşıyarak kazanırsın. Sütunlarda **renkleri değişerek azalan** sırayla dizersin ve düzenleme yaparken tek tek kartları **dört boş hücreye** park edebilirsin. Hiçbir şey gizli olmadığı için neredeyse her dağıtım kazanılabilir.",
  sections: [
    {
      heading: "FreeCell nasıl dizilir",
      blocks: [
        {
          type: "ol",
          items: [
            "Jokersiz standart bir 52'lik deste al ve karıştır.",
            "Bütün kartları soldan sağa, her seferinde her sütuna bir kart olmak üzere **açık** olarak **sekiz sütuna** dağıt. İlk dört sütuna **7'şer**, son dördüne **6'şar** kart düşer.",
            "Her birini okuyabilmek için kartları aşağı doğru üst üste bindir.",
            "Sütunların üstünde **dört boş hücre** (solda) ve **dört temel deste** (sağda) için yer bırak. İkisi de boş başlar.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...table,
            columns: DEAL_1.map((up) => ({ up })),
            numbers: true,
          },
          alt: "1 numaralı FreeCell dağıtımı. Açık kartlardan oluşan sekiz sütunun üstünde dört boş hücre ve dört boş temel deste var: yedişer kartlık dört sütun ve altışar kartlık dört sütun.",
          caption:
            "Klasik 1 numaralı el: her kart açık, 1'den 4'e sütunlarda 7, 5'ten 8'e sütunlarda 6 kart.",
        },
        {
          type: "p",
          text: "Bilgisayar sürümleri dağıtımlarını numaralandırır. Çoğu oyuncunun bildiği numaralandırma 1995'ten beri Windows'la gelen FreeCell'den gelir ve GameLake de aynı numaraları kullanır; yani buradaki 1 numaralı el, orada oynamış olabileceğin 1 numaralı elin aynısıdır.",
        },
      ],
    },
    {
      heading: "Kurallar",
      blocks: [
        {
          type: "table",
          head: ["Nerede", "Ne yapabilirsin"],
          rows: [
            [
              "Sütunlar",
              "Bir sütunun öndeki kartını **bir büyük** ve **zıt renkteki** bir kartın üstüne taşı: kırmızı 8'in üstüne siyah 7.",
            ],
            [
              "Boş hücreler",
              "Boş bir hücreye **herhangi bir tek kart** koy. Her hücre bir kart tutar ve kart bir yere uyduğu her an onu yeniden oynayabilirsin.",
            ],
            [
              "Boş sütunlar",
              "Boş bir sütuna yalnızca Papaz değil, **herhangi bir kart** gidebilir.",
            ],
            [
              "Temel desteler",
              "Her birine kendi As'ıyla başla, sonra aynı türü Papaz'a kadar yukarı diz. Dördünü de doldurursan kazanırsın.",
            ],
          ],
          caption:
            "Yalnızca her sütunun öndeki (en alttaki) kartı ve boş hücrelerdeki kartlar hareket edebilir.",
        },
        {
          type: "h3",
          text: "Birkaç kartı aynı anda taşımak",
        },
        {
          type: "p",
          text: "Kurallara göre her seferinde bir kart taşırsın. Ama bir sütun sıralı bir seriyle bitiyorsa (9♠ 8♥ 7♣ gibi), onu kart kart taşıyabilecek kadar boş alanın olduğu sürece tek seferde taşıyabilirsin. GameLake dahil çoğu bilgisayar sürümü bunu senin yerine yapar. Sınır **(boş hücre + 1) × her boş sütun için 2**'dir:",
        },
        {
          type: "table",
          head: [
            "Boş hücre",
            "Boş sütun yok",
            "1 boş sütun",
            "2 boş sütun",
          ],
          rows: [
            ["0", "1 kart", "2 kart", "4 kart"],
            ["1", "2 kart", "4 kart", "8 kart"],
            ["2", "3 kart", "6 kart", "12 kart"],
            ["3", "4 kart", "8 kart", "16 kart"],
            ["4", "5 kart", "10 kart", "20 kart"],
          ],
          caption:
            "Başka bir kartın üstüne taşıyabileceğin en uzun seri. Bir seriyi boş sütuna taşırken o sütun boş sayılmaz, bu yüzden sınır yarıya iner.",
        },
      ],
    },
    {
      heading: "1 numaralı elde ilk hamlelerin",
      blocks: [
        {
          type: "p",
          text: "6. sütuna bak: 3♦ ve 2♣ ile bitiyor ve hemen altlarında **iki As** duruyor. İki hamle ikisini de çıkarır:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...table,
            columns: DEAL_1.map((up) => ({ up })),
            ring: ["c5.2", "c5.3"],
            arrows: [
              ["c5", "t3"],
              ["c5.4", "t2"],
            ],
            numbers: true,
          },
          alt: "Yine 1 numaralı el. Oklar 6. sütundaki karo 3'ünü ve sinek 2'sini iki boş hücreye taşıyor. Altlarındaki maça As'ı ve sinek As'ı açık yeşil halkalı.",
          caption:
            "3♦ ve 2♣ boş hücrelere gider; A♣'yi ve onun altındaki A♠'yi açığa çıkarır.",
        },
        {
          type: "ol",
          items: [
            "**3♦**'yi bir boş hücreye koy. Henüz başka hiçbir şey onu tutamaz: siyah bir 4'e ihtiyacı var ve ikisi de gömülü.",
            "**2♣**'yi ikinci bir boş hücreye koy. Artık **A♣** serbest ve evine gider.",
            "**2♣** boş hücresinden onu evine kadar izler, altındaki **A♠** de evine gider.",
          ],
        },
        {
          type: "p",
          text: "İki hamle, üç kart evinde ve kullanımda yalnızca bir boş hücre kaldı (3♦). GameLake'te son üçü kendiliğinden olur, çünkü masada artık işe yaramayacak kartlar otomatik olarak evine gider. GameLake'in çözücüsü de bu eli tam olarak aynı iki hamleyle açar.",
        },
      ],
    },
    {
      heading: "FreeCell nereden geldi",
      blocks: [
        {
          type: "p",
          text: "FreeCell, sütunların renk değiştirerek değil türe göre dizildiği **Baker's Game** adlı daha eski bir sabır oyunundan doğdu. Paul Alfille bu kuralı değiştirdi ve ilk bilgisayar sürümünü 1978'de Illinois Üniversitesi'ndeki PLATO sisteminde yazdı. Microsoft onu Windows'a koyunca dünyaca ünlü oldu.",
        },
      ],
    },
    {
      heading: "GameLake'te FreeCell oynamak",
      blocks: [
        {
          type: "ul",
          items: [
            "**Seviyeler:** Kolay, Orta ve Zor, bir çözücünün zorluğa göre derecelendirdiği klasik eller arasından seçer. Günlük, o gün herkes için aynı olan bir Orta eldir.",
            "**Dokunarak taşı:** bir karta dokun, en iyi yere gider: mümkünse evine, sonra bir sütuna, sonra boş bir sütuna, sonra bir boş hücreye. Kartları sürükleyebilirsin de.",
            "**Otomatik eve gönderme:** As'lar ve 2'ler kendiliğinden yukarı uçar; zıt renkteki bir küçük iki kartın ikisi de evdeyse herhangi bir kart da öyle, çünkü hiçbir şey onu artık dayanak olarak kullanamaz.",
            "**Geri al ve Öğret:** 60 hamleye kadar geri al ya da Hops'un iyi bir hamleyi işaretleyip nedenini, örneğin hangi küçük kartı çıkardığını, anlatmasına izin ver.",
            "**Klasik görünüm:** geleneksel tarzı seviyorsan yeşil çuha masaya geç.",
          ],
        },
        {
          type: "p",
          text: "Kurallar oturduktan sonra [FreeCell taktikleri](/tr/rehberler/freecell-taktikleri/) bütün bir oyunu nasıl planlayacağını gösteriyor. Genel olarak kart solitaire'inde yeni misin? [Solitaire nasıl oynanır](/tr/rehberler/solitaire-nasil-oynanir/) klasik oyunu anlatıyor.",
        },
      ],
    },
  ],
  faq: [
    [
      "FreeCell nasıl dizilir?",
      "Bir desteyi karıştır ve her kartı açık olarak sekiz sütuna dağıt: ilk dördüne 7'şer, son dördüne 6'şar kart. Üstte dört boş hücre ve dört temel deste için yer bırak.",
    ],
    [
      "Boş hücreler ne işe yarar?",
      "Her boş hücre istediğin kadar süre herhangi bir tek kartı tutabilir. Kartları yoldan çekmen için alan açarlar, ama hızla dolarlar; o yüzden idareli kullan.",
    ],
    [
      "FreeCell'de boş sütuna herhangi bir kart konabilir mi?",
      "Evet. Klasik Solitaire'in aksine boş bir sütuna herhangi bir kart ya da sıralı seri gidebilir.",
    ],
    [
      "FreeCell'de aynı anda kaç kart taşınabilir?",
      "Elindeki alanla tek tek taşıyabileceğin kadar: (boş hücre + 1), her boş sütun için iki katı. 4 boş hücre ve hiç boş sütun yokken bu 5 karttır.",
    ],
    [
      "FreeCell ile Solitaire arasındaki fark nedir?",
      "FreeCell'de bütün kartlar baştan açıktır, deste yoktur ve dört boş hücren olur. Klasik Solitaire (Klondike) kartların çoğunu kapalı saklar ve çekilecek bir deste ekler, bu yüzden şans payı daha fazladır.",
    ],
  ],
  related: [
    "freecell-strategy",
    "how-to-play-solitaire",
    "how-to-play-spider-solitaire",
  ],
};

export default article;
