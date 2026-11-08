import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-rules",
  slug: "burraco-kurallari",
  game: "burraco",
  title: "Burraco Kuralları: Seriler, Joker Kartlar, Yığın ve Eli Bitirme",
  seoTitle: "Burraco Kuralları: Seriler ve Eli Bitirme | GameLake",
  description:
    "İki kişilik Burraco'nun tüm kuralları: dağıtım, seri ve takımlar, joker ve 2'ler, atılanlar yığınını alma, pozzetto ve elin nasıl bittiği.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Burraco 108 kartla (iki deste ve dört joker) oynanır.** Herkes 13 kart ve 11 kartlık bir pozzetto alır. Sıran gelince çeker ya da atılanlar yığınını alır, istersen seri açar ve mutlaka bir kart atarsın. Seriler aynı sayıdan takımlar ya da aynı renkten ardışık serilerdir: **en az 3 kart, en fazla bir joker kart** (joker ve 2'ler). Eli ancak pozzettonu aldıktan sonra ve masada bir burraco (7+ kart) varken bitirebilirsin.",
  sections: [
    {
      heading: "Dağıtım",
      blocks: [
        {
          type: "p",
          text: "İki desteyi dört jokerle birlikte karıştır. **Her oyuncuya 13 kart** dağıt, sonra **11'er kartlık** iki ayrı yığın (pozzetti) koy. Atılanlar yığınını başlatmak için bir kartı açık çevir. Kalanı deste olur. Dağıtmayan oyuncu başlar.",
        },
      ],
    },
    {
      heading: "Bir tur",
      blocks: [
        {
          type: "ol",
          items: [
            "Desteden bir kart **çek** ya da atılanlar yığınının tamamını al.",
            "İstediğin kadar **seri aç**, ya da hiç açma.",
            "Tam olarak bir kart **at** (son kartın olup eli bitiriyorsan hariç).",
          ],
        },
        {
          type: "p",
          text: "Deste biter ve üstteki atılan kart kullanılamazsa el biter ve puanlanır.",
        },
      ],
    },
    {
      heading: "Geçerli seriler",
      blocks: [
        {
          type: "table",
          head: ["Seri", "Kural", "Örnek"],
          rows: [
            ["Takım", "Aynı sayıdan 3 veya daha fazla kart, renkler farklı", "7♠ 7♥ 7♦"],
            [
              "Ardışık seri",
              "Aynı renkten sıralı 3 veya daha fazla kart; As alçak (A-2-3) ya da yüksek (Q-K-A), ikisi birden olmaz",
              "8♣ 9♣ 10♣ J♣",
            ],
            [
              "Joker kart",
              "Joker ya da 2 her kartın yerine geçebilir; seride yalnızca bir tane",
              "9♥ 10♥ 2♠ Q♥",
            ],
          ],
          caption: "Kendi renginden bir ardışık seride kendi yerinde duran 2 normal karttır.",
        },
        {
          type: "p",
          text: "Turun içinde istediğin zaman kendi serilerine kart ekleyebilirsin. Rakibin serilerine ekleme yapamazsın. Ardışık seri 14 karta kadar uzayabilir.",
        },
      ],
    },
    {
      heading: "Atılanlar yığınını almak",
      blocks: [
        {
          type: "p",
          text: "Yığının tamamını **yalnızca üstteki kart hemen kullanılabiliyorsa** alabilirsin: elindeki bir seriye eklenerek ya da elinden iki kartla birlikte yeni bir seri olarak. O seriyi aynı tur içinde yapmak zorundasın. Üstteki kart joker kartsa yine de geçerli bir seriye girmesi gerekir.",
        },
        {
          type: "tip",
          text: "Büyük yığın çok kart demektir, ama yığını almak rakibine atılanlarda temiz bir başlangıç bırakır. Kapmadan önce kaç kart kazandığına bak.",
        },
      ],
    },
    {
      heading: "Burracolar",
      blocks: [
        {
          type: "p",
          text: "**7 veya daha fazla kartlık seri burracodur.** Hiç joker kart yoksa **temiz burraco**, bir tane varsa **kirli burraco** olur. Bonuslar için [Burraco puan hesabı](/tr/rehberler/burraco-puan-hesabi/) rehberine bak.",
        },
      ],
    },
    {
      heading: "Pozzetto",
      blocks: [
        {
          type: "p",
          text: "Her tarafın bir pozzettosu vardır. Elin ilk kez boşaldığında (açarak ya da son kartını atarak) onu alır ve oynamaya devam edersin. El biter ve pozzettonu hiç almadıysan **100 puan** kaybedersin.",
        },
      ],
    },
    {
      heading: "Eli bitirmek",
      blocks: [
        {
          type: "p",
          text: "Eli bitirmek için **pozzettonu almış** olmalı ve masada **en az bir burraco** bulunmalı. Bitirmek için son kartını aç ya da at. Burracon olana kadar elini boşaltamazsın: oyun, elinde atacak kart kalmayacak şekilde açmana ya da atmana izin vermez.",
        },
        {
          type: "p",
          text: "El bitince herkes serilerini puanlar, bonusları ekler ve elinde kalan kartları çıkarır. Hedefe (2005, hızlı oyunda 1005) ilk ulaşan kazanır. Hops'a karşı [Burraco](/tr/oyunlar/burraco/) oyununda dene.",
        },
      ],
    },
  ],
  faq: [
    [
      "Burraco destesinde kaç kart var?",
      "108: iki standart 52'lik deste artı dört joker.",
    ],
    [
      "Bir seride iki joker kart olabilir mi?",
      "Hayır. Her seride joker kart olarak kullanılan en fazla bir joker ya da 2 bulunabilir.",
    ],
    [
      "Rakibimin serilerine kart ekleyebilir miyim?",
      "Hayır. Bu sürümde yalnızca kendi serilerine ekleme yaparsın.",
    ],
    [
      "As aynı ardışık seride hem alçak hem yüksek olabilir mi?",
      "Hayır. Ardışık seride As alçak (A-2-3) ya da yüksek (Q-K-A) olabilir, ama papazın üzerinden dönemez.",
    ],
    [
      "El ne zaman biter?",
      "Bir oyuncu burraco yapıp pozzettosunu aldıktan sonra bitirdiğinde ya da deste bittiğinde ve üstteki atılan kart kullanılamadığında.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-scoring", "burraco-strategy"],
};

export default article;
