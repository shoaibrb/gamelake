import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-set-up-backgammon",
  slug: "tavla-dizilisi",
  game: "backgammon",
  title: "Tavla Dizilişi: Pullar Nasıl Dizilir?",
  seoTitle: "Tavla Dizilişi: Tavla Pulları Nasıl Dizilir? | GameLake",
  description:
    "Dört adımda tavla dizilişi: 24. haneye 2, 13. haneye 5, 8. haneye 3 ve 6. haneye 5 pul. Resimli anlatım ve kolay bir ezber yolu.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Tavla dizilişinde her oyuncu **15 pulunu** kendi tarafından sayarak şöyle dizer: **24. haneye 2, 13. haneye 5, 8. haneye 3 ve 6. haneye 5 pul**. Rakibin pulları seninkilerin aynasıdır. Saat yönünün tersine oynuyorsan **evin** (1'den 6'ya kadar olan haneler) sağ tarafında olur ve iki oyuncunun pulları ters yönlere ilerler.",
  sections: [
    {
      heading: "Başlangıç dizilişi bir bakışta",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, ring: [24, 13, 8, 6] },
          alt: "Başlamaya hazır bir tavla tahtası. Senin yeşil pulların yeşil boyalı dört hanede: 24. hanede 2, 13. hanede 5, 8. hanede 3 ve 6. hanede 5. Hops'un kahverengi pulları 1, 12, 17 ve 19. hanelerde bunların aynası.",
          caption: "Yeşil (sen): 24'te 2, 13'te 5, 8'de 3, 6'da 5. Kahverengi bunun aynası.",
        },
        {
          type: "table",
          head: ["Hane (senin tarafından)", "Pulların", "Adı"],
          rows: [
            ["24", "2", "Arka pullar, rakibin evinin en dibinde"],
            ["13", "5", "Orta kapı, rakibin dış bölümünde"],
            ["8", "3", "Senin dış bölümünde, barın hemen yanında"],
            ["6", "5", "Senin evinde"],
          ],
          caption: "2 + 5 + 3 + 5 = 15 pul.",
        },
      ],
    },
    {
      heading: "Adım adım diziliş",
      blocks: [
        {
          type: "ol",
          items: [
            "**Karşılıklı otur**, tahta aranızda olsun. Hangi yöne oynayacağına karar ver: yaygın dizilişte evin sağ tarafındadır.",
            "**Haneleri aklında numaralandır**: sana en yakın sağ köşedeki hane 1, tahtanın etrafından dolaşarak en uzak sağ köşedeki hane 24.",
            "**6. haneye 5 pul koy**: köşenden itibaren altıncı hane, barın yanında.",
            "**8. haneye 3 pul koy**: barın hemen öbür tarafı.",
            "**13. haneye 5 pul koy**: tahtanın sol tarafındaki uzak uç.",
            "**24. haneye 2 pul koy**: sağdaki uzak köşe.",
            "Rakibin de kendi tarafından aynısını yapar. Senin her yığınının rakibin bir yığınının **tam karşısında** durduğunu kontrol et.",
          ],
        },
      ],
    },
    {
      heading: "Ezberlemenin yolu: 2-5-3-5",
      blocks: [
        {
          type: "p",
          text: "Yığınları uzak köşeden evine doğru oku: **24, 13, 8 ve 6. hanelerde 2, 5, 3, 5**. Başka bir yol: tahtanın sana yakın yarısında pullarının **8'i** (barın iki yanında 5 ve 3), uzak yarısında **7'si** (5 ve 2) durur. Çoğu oyuncu bir iki dizişten sonra ezberler.",
        },
        {
          type: "tip",
          text: "Hızlı kontrol: doğru dizilmiş bir tahtada senin her yığının rakibinin bir yığınının tam karşısındadır ve her oyuncunun iki 5'lik yığını tahtanın farklı yarılarındadır.",
        },
      ],
    },
    {
      heading: "Pullar hangi yöne gider?",
      blocks: [
        {
          type: "p",
          text: "Pullarını 24. haneden 1. haneye, tahtanın etrafında at nalı çizerek yürütür, sonra toplarsın. Rakibin ters yöne gider. İki oyuncu birbirinin aynası olduğu sürece evin sağda da solda da olabilir; GameLake'te evin her zaman sağ alttadır.",
        },
      ],
    },
    {
      heading: "Sık yapılan diziliş hataları",
      blocks: [
        {
          type: "ul",
          items: [
            "**3 ile 5'i karıştırmak**: evine yakın olanlar 6. hanede 5, 8. hanede 3'tür.",
            "**İki oyuncunun 5'li yığınlarını aynı haneye koymak**: yığınlar karşılıklı durur, asla aynı haneyi paylaşmaz.",
            "**Yanlış yön**: 2 arka pulun *senin* evindeyse tahta öbür yön için dizilmiştir.",
          ],
        },
        {
          type: "p",
          text: "[GameLake'te Tavla](/tr/oyunlar/tavla/) oynarken tahta kendiliğinden dizilir, hemen oynamaya başlayabilirsin. Kurallar için [tavla nasıl oynanır](/tr/rehberler/tavla-nasil-oynanir/) rehberini oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Tavlada hangi haneye kaç pul dizilir?",
      "Kendi tarafından sayarak 24. haneye 2, 13. haneye 5, 8. haneye 3 ve 6. haneye 5: toplam 15 pul.",
    ],
    [
      "Tavlada ev hangi tarafta olur?",
      "Genellikle sağda, sana yakın tarafta. İki oyuncu birbirinin aynası olduğu sürece solda da olabilir; önemli olan pulların eve doğru ilerlemesidir.",
    ],
    [
      "İki oyuncu da aynı şekilde mi dizer?",
      "Evet, her biri kendi tarafından; böylece iki diziliş birbirinin aynası olur ve her yığın rakibin bir yığınının karşısına gelir.",
    ],
    [
      "Tavla dizilişi nasıl ezberlenir?",
      "Uzak köşeden evine doğru 24, 13, 8 ve 6. hanelerde 2-5-3-5.",
    ],
  ],
  related: ["how-to-play-backgammon", "backgammon-strategy", "how-to-set-up-a-chess-board", "how-to-set-up-solitaire"],
};

export default article;
