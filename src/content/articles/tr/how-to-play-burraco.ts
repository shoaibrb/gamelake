import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-burraco",
  slug: "burraco-nasil-oynanir",
  game: "burraco",
  title: "Burraco Nasıl Oynanır? İki Kişilik Basit Rehber",
  seoTitle: "Burraco Nasıl Oynanır? İki Kişilik Rehber | GameLake",
  description:
    "Burraco nasıl oynanır: dağıt, çek, seri ve takım aç, 7 kartlık burraco yap, pozzettonu al ve eli bitir. Adım adım, resimlerle anlatım.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Burraco remi tarzı bir kart oyunudur: sıran gelince bir kart çeker (ya da atılanlar yığınını alır), seri açar ve bir kart atarsın.** Seri, aynı sayıdan ya da aynı renkten ardışık **3 veya daha fazla karttır**. **7 kartlık seri burracodur** ve büyük bonus getirir. Elini boşalt, 11 kartlık ikinci elini (pozzetto) al ve masada bir burraco varken bitirerek eli kapat. 2005 puana ilk ulaşan kazanır.",
  sections: [
    {
      heading: "Neye ihtiyacın var",
      blocks: [
        {
          type: "p",
          text: "Burraco **iki deste ve dört jokerle, yani 108 kartla** oynanır. İki kişilik Burraco'da herkese **13 kart** dağıtılır. Her oyuncu için bir tane olmak üzere **11'er kartlık** iki ek yığın (*pozzetti*, tekili *pozzetto*) kenara konur. Bir kart açılarak atılanlar yığını başlatılır, kalanı deste olur.",
        },
        {
          type: "p",
          text: "Amaç seri açarak puan toplamak ve sonra eli bitirmektir. **2005 puana** (ya da hızlı oyunda 1005'e) kadar oynarsın. İkisini de Hops'a karşı [Burraco](/tr/oyunlar/burraco/) oyununda deneyebilirsin.",
        },
      ],
    },
    {
      heading: "Üç adımda bir tur",
      blocks: [
        {
          type: "ol",
          items: [
            "**Çek.** Desteden üstteki kartı al ya da üstteki kart şu an bir seride kullanılabiliyorsa **atılanlar yığınının tamamını** al.",
            "**Seri aç (isteğe bağlı).** Elindeki kartlarla yeni seriler aç ya da masada senin tarafında duran serilere kart ekle.",
            "**At.** Bir kartı yüzü açık olarak atılanlar yığınına koy. Turun biter.",
          ],
        },
        {
          type: "tip",
          text: "Atılanlar yığınını alırsan üstteki kartı aynı tur içinde bir seride kullanmak zorundasın. Yığındaki diğer tüm kartlar eline girer.",
        },
      ],
    },
    {
      heading: "Seri nedir",
      blocks: [
        {
          type: "p",
          text: "Seri **üç veya daha fazla karttır**. İki türü vardır:",
        },
        {
          type: "ul",
          items: [
            "**Takım:** aynı sayıdan, farklı renklerden kartlar (örneğin üç papaz).",
            "**Ardışık seri:** aynı renkten ardışık kartlar (örneğin 4♥ 5♥ 6♥). As alçak (A-2-3) ya da yüksek (Q-K-A) olabilir.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "cards",
                columns: [
                  {
                    up: ["K♠", "K♥", "K♦"],
                  },
                ],
              },
              alt: "Üç papaz: bir takım.",
              caption: "Papazlardan oluşan bir takım.",
            },
            {
              diagram: {
                kind: "cards",
                columns: [
                  {
                    up: ["4♥", "5♥", "6♥", "7♥"],
                  },
                ],
              },
              alt: "Kupa dörtten yediye: ardışık bir seri.",
              caption: "Kupa renginde ardışık seri.",
            },
          ],
        },
      ],
    },
    {
      heading: "Joker kartlar: jokerler ve 2'ler",
      blocks: [
        {
          type: "p",
          text: "**Jokerler ve 2'ler joker kartlardır** (*pinella*). Joker kart istediğin kartın yerine geçebilir, ama bir seride **yalnızca bir joker kart** olabilir. Kendi renginden bir ardışık seride kendi yerinde duran 2 (A♥ ile 3♥ arasındaki 2♥) normal karttır, joker değildir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["4♠", "5♠", "2♦", "7♠"],
              },
            ],
          },
          alt: "Maça dört, beş, altının yerine geçen bir karo 2, sonra yedi.",
          caption: "Karo 2 (2♦), maça altılının (6♠) yerine geçiyor. Bu seri \"kirli\": içinde joker kart var.",
        },
      ],
    },
    {
      heading: "Burraco: 7 kartlık seri",
      blocks: [
        {
          type: "p",
          text: "Bir seri **7 karta** ulaşınca **burraco** olur. Bonus alırsın: **joker kart yoksa (temiz) +200**, **varsa (kirli) +100**. Ardışık seriye 14 karta kadar ekleme yapabilirsin.",
        },
        {
          type: "p",
          text: "Mümkünse burracolarını temiz tut. Temiz burraco kirlinin iki katı değerindedir.",
        },
      ],
    },
    {
      heading: "Pozzetto ve eli bitirmek",
      blocks: [
        {
          type: "p",
          text: "Elin ilk kez boşaldığında (son kartını açarak ya da atarak) **pozzettonu** (11 kart) alır ve oynamaya devam edersin. El onu hiç almadan biterse **100 puan kaybedersin**.",
        },
        {
          type: "p",
          text: "Eli gerçekten **bitirmek** için masada **alınmış bir pozzetto ve en az bir burraco** olmalı. Sonra son kartını aç ya da at: **+100** kazanırsın ve el puanlanır. Rakibin elinde kalan kartlar aleyhine sayılır.",
        },
        {
          type: "tip",
          text: "Ne yapacağını bilmiyor musun? Oyunda **Öğret**'e bas: Hops çekip çekmeyeceğini ya da yığını alıp almayacağını, hangi kartları açacağını ve neyi atacağını gösterir.",
        },
      ],
    },
  ],
  faq: [
    [
      "İki kişilik Burraco'da kaç kart alınır?",
      "Herkes 13 kart alır, ayrıca her oyuncu için 11 kartlık ayrı bir pozzetto vardır.",
    ],
    [
      "Atılanlar yığınını istediğim zaman alabilir miyim?",
      "Yalnızca üstteki kart hemen bir seride kullanılabiliyorsa: ya serilerinden birine eklenerek ya da elindeki kartlarla birleşerek.",
    ],
    [
      "Bir seride kaç joker kart olabilir?",
      "Bir tane. Jokerler ve 2'ler joker karttır ama bir seride ikisi birden olamaz.",
    ],
    [
      "Eli bitirmek için ne gerekir?",
      "Pozzettonu almış olmalı ve masada en az bir burraco (7 veya daha fazla kartlık seri) bulunmalı.",
    ],
    [
      "Temiz ile kirli arasındaki fark nedir?",
      "Temiz burracoda joker kart yoktur ve +200 verir; kirli burracoda joker kart vardır ve +100 verir.",
    ],
  ],
  related: ["burraco-rules", "burraco-scoring", "burraco-strategy"],
};

export default article;
