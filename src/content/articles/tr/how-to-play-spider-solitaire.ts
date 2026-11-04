import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-spider-solitaire",
  slug: "spider-solitaire-nasil-oynanir",
  game: "spider",
  title: "Spider Solitaire Nasıl Oynanır?",
  seoTitle: "Spider Solitaire Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Spider Solitaire kuralları ve dizilişi: iki deste, on sütun, 1, 2 ya da 4 tür. Nasıl dağıtılır, dizilir, seriler taşınır ve masa temizlenir; çizimlerle.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Spider Solitaire **iki desteyle** (104 kart) oynanır. **54 kartı on sütuna** dağıt: ilk dördüne altışar, diğer altısına beşer kart; yalnızca en üstteki kart açık olsun. Kalan **50** kart desteyi oluşturur. Herhangi bir türle azalan sırayla dizebilirsin, ama yalnızca **aynı türden seriler** birlikte taşınır. **Tek türde Papaz'dan As'a** tam bir seri masadan kalkar ve sekiz serinin hepsini temizlemek oyunu kazandırır.",
  sections: [
    {
      heading: "Neye ihtiyacın var",
      blocks: [
        {
          type: "p",
          text: "Spider, birlikte karıştırılmış iki standart 52'lik desteyle, jokersiz oynanır. Oyunun, oyundaki tür sayısına göre adlandırılan üç sürümü vardır:",
        },
        {
          type: "ul",
          items: [
            "**1 tür:** 104 kartın hepsi maçadır (sekiz takım As'tan Papaz'a). En kolay sürüm.",
            "**2 tür:** maça ve kupa, her birinden dört takım.",
            "**4 tür:** iki tam deste, her türden iki takım. Klasik ve çok daha zor olanı.",
          ],
        },
        {
          type: "p",
          text: "Gerçek kartlarla neredeyse her zaman 4 türle oynarsın, çünkü diğer sürümler sekiz takım maça gerektirir. Ekranda hepsini seçebilirsin: GameLake'te **Kolay** 1 tür, **Orta** 2 tür, **Zor** 4 türdür.",
        },
      ],
    },
    {
      heading: "Spider Solitaire nasıl dizilir",
      blocks: [
        {
          type: "ol",
          items: [
            "İki desteyi birlikte iyice karıştır.",
            "Soldan sağa, hepsi kapalı olarak **on sütun** dağıt; **54 kart** dağıtana kadar sırayı tekrar tekrar dolaş. İlk dört sütunda **6'şar**, diğer altısında **5'er** kart olur.",
            "Her sütunun **en üstteki kartını** aç.",
            "Kalan **50 kartı** deste olarak kapalı koy. Bunlar her sütuna birer kart olmak üzere **onar kartlık beş dağıtımda** verilecek.",
            "Tamamlanan seriler için yer bırak. Yukarı doğru dizilecek temel desteler yoktur: tamamlanan Papaz'dan As'a seriler masadan kalkar.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 50 }],
            topLabels: [
              { from: 0, to: 3, text: "Deste: 50 kart = 10'ar kartlık 5 dağıtım" },
            ],
            columns: [
              { down: 5, up: ["Q♠"] },
              { down: 5, up: ["8♠"] },
              { down: 5, up: ["6♠"] },
              { down: 5, up: ["Q♠"] },
              { down: 4, up: ["J♠"] },
              { down: 4, up: ["7♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["10♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["5♠"] },
            ],
            numbers: true,
          },
          alt: "Bir Spider Solitaire dağıtımı: sol üstte 50 kartlık deste, altında on sütun. 1'den 4'e sütunlarda beş kapalı ve bir açık kart, 5'ten 10'a sütunlarda dört kapalı ve bir açık kart var. Açık kartlar maça Q, 8, 6, Q, J, 7, 4, 10, 4 ve 5.",
          caption:
            "GameLake'ten gerçek bir 1 türlü dağıtım: ilk dört sütunda 6'şar, kalanlarda 5'er, toplam 54 kart.",
        },
        {
          type: "tip",
          text: "Hızlı kontrol: masada 4 × 6 + 6 × 5 = 54, destede 104 − 54 = 50. Destende 50 kart yoksa bir sütun eksiktir.",
        },
      ],
    },
    {
      heading: "Kurallar",
      blocks: [
        {
          type: "h3",
          text: "Azalan sırayla dizmek",
        },
        {
          type: "p",
          text: "Açık bir kartı, türü ya da rengi ne olursa olsun **bir büyük** herhangi bir kartın üstüne koyabilirsin: maça 8'inin üstüne kupa 7'si olur. As'ın üstüne hiçbir şey gelmez ve Papaz yalnızca boş bir sütuna gidebilir.",
        },
        {
          type: "h3",
          text: "Serileri taşımak: yalnızca aynı tür",
        },
        {
          type: "p",
          text: "Spider'ı farklı yapan kural budur. Bir grup kartı alıp tek seferde taşıyabilirsin, ama **yalnızca tek türden bir seriyse**; 8♠ 7♠ 6♠ gibi. 9♥ 8♠ gibi karışık bir seri bir sütunda durabilir, ama grup olarak taşınamaz: önce 8♠'yi taşıman gerekir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 2, up: ["10♠", "9♥", "8♠", "7♠"] },
              { down: 3, up: ["9♠"] },
            ],
            ring: ["c0.2-"],
            warn: ["c0.1"],
            arrows: [["c0.2", "c1+"]],
            note: "8♠ 7♠ birlikte gider; 9♥ seriyi bozar",
          },
          alt: "1. sütunda 10♠, 9♥, 8♠ ve 7♠'nin altında iki kapalı kart var. 8♠ ve 7♠ açık yeşil halkalı ve bir ok onları 2. sütundaki 9♠'nin üstüne taşıyor. 9♥ turuncu halkalı.",
          caption:
            "8♠ 7♠ tek türden, bu yüzden 9♠'nin üstüne ikili olarak taşınır. 9♥ farklı türden, onlarla gelemez.",
        },
        {
          type: "h3",
          text: "Kart açmak ve boş sütunlar",
        },
        {
          type: "p",
          text: "Bir sütundaki son açık kartı taşıdığında altındaki kapalı kart açılır. Bir sütun tamamen boşaldığında, klasik Solitaire'deki gibi yalnızca Papaz değil, **herhangi** bir kart ya da aynı türden seri oraya gidebilir. Boş sütunlar oyundaki en işe yarar şeydir.",
        },
        {
          type: "h3",
          text: "Desteden dağıtmak",
        },
        {
          type: "p",
          text: "İşe yarar hamlen bittiğinde desteden on kart dağıt; **her sütuna bir kart, açık olarak**. Herhangi bir sütun boşken dağıtamazsın, önce boşlukları doldur. (GameLake'teki tek istisna, masada ondan az kart kaldığı en sondur.) Beş dağıtımdan sonra deste biter.",
        },
        {
          type: "h3",
          text: "Bir seriyi tamamlamak",
        },
        {
          type: "p",
          text: "Bir sütun **tek türün on üç kartının hepsiyle, Papaz'dan As'a** bittiği anda o seri masadan kalkar. GameLake'te kendiliğinden uçup gider. Bunu sekiz kez yap (8 × 13 = 104 kart) ve kazandın.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                down: 1,
                up: ["K♥", "Q♥", "J♥", "10♥", "9♥", "8♥", "7♥", "6♥"],
              },
              { down: 2, up: ["5♥", "4♥", "3♥", "2♥", "A♥"] },
            ],
            ring: ["c0.0-"],
            arrows: [["c1.0", "c0+"]],
            note: "Tek türde K'dan A'ya: seri masadan kalkar",
          },
          alt: "1. sütunda tek bir kapalı kartın üstünde Papaz'dan 6'ya bir kupa serisi var. 2. sütunda kupa 5, 4, 3, 2 ve As var; bir ok onları kupa 6'sının üstüne taşıyor.",
          caption:
            "5♥'den A♥'ye kadarını 6♥'nin üstüne taşımak kupa Papaz'dan As'a seriyi tamamlar; on üç kartın hepsi gider ve kapalı kart açılır.",
        },
      ],
    },
    {
      heading: "1, 2 ya da 4 tür: hangisini oynamalısın?",
      blocks: [
        {
          type: "table",
          head: ["Tür", "GameLake'te", "Nasıl bir şey"],
          rows: [
            [
              "1 tür",
              "Kolay",
              "Her seri aynı türden, yani her seri taşınabilir. Hamleleri öğrenmek için en iyi yer.",
            ],
            [
              "2 tür",
              "Orta ve Günlük",
              "Uzun serileri taşımak için maçalarla kupaları ayrı tutman gerekir. Çoğu oyuncunun en tatmin edici bulduğu basamak.",
            ],
            [
              "4 tür",
              "Zor",
              "Uzun aynı tür serileri nadirdir, bu yüzden boş sütunlar ve Geri al çok önemlidir. Dikkatli oynasan bile pek çok dağıtım kaybedilir.",
            ],
          ],
        },
        {
          type: "p",
          text: "Spider en azından 20. yüzyılın ortasından beri gerçek kartlarla oynanır ve Microsoft onu aynı 1, 2 ve 4 türlü seviyelerle Windows'a ekledikten sonra (ilk olarak Plus! 98 paketinde) çok popüler oldu. Yeniysen 1 türle başla: kurallar aynı, sadece çözülecek düğüm daha az.",
        },
      ],
    },
    {
      heading: "Oyun nasıl biter",
      blocks: [
        {
          type: "ul",
          items: [
            "Sekiz serinin hepsi masadan kalktığında **kazanırsın**.",
            "Deste boşaldığında ve hiçbir hamle işe yaramadığında **takılmışsındır**. Gerçek kartlarla bu sondur; GameLake'te 40 hamleye kadar Geri al yapıp başka bir yol deneyebilirsin.",
          ],
        },
        {
          type: "p",
          text: "GameLake'te bir kartı en iyi yere (önce aynı türden bir karta) göndermek için ona dokun ya da sürükle. **Öğret**'te Hops iyi bir hamleyi işaretler ve nedenini söyler; örneğin gizli bir kartı açtığını ya da bir sütunu boşalttığını. Yeşil çuha masa için Klasik görünümü de açabilirsin. Kuralları öğrendikten sonra daha çok oyun kazanmak için [Spider Solitaire taktikleri](/tr/rehberler/spider-solitaire-taktikleri/) rehberini oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Spider Solitaire nasıl dizilir?",
      "İki desteyi birlikte karıştır ve 54 kartı on sütuna dağıt: ilk dördüne 6'şar, diğer altısına 5'er kart. Her sütunun üstteki kartını aç ve diğer 50 kartı onar onar dağıtılacak deste olarak tut.",
    ],
    [
      "Spider Solitaire'de her seri taşınabilir mi?",
      "Hayır. Herhangi bir kartı bir büyük kartın üstüne koyabilirsin, ama yalnızca aynı türden seriler birlikte taşınabilir. Karışık türlü seriler kart kart sökülmelidir.",
    ],
    [
      "Spider'da boş sütuna ne konabilir?",
      "Herhangi bir kart ya da aynı türden seri. Klasik Solitaire'in aksine Papaz olması gerekmez.",
    ],
    [
      "Spider Solitaire'de neden yeni kart dağıtamıyorum?",
      "Dağıtmadan önce her sütunda en az bir kart olmalı. Önce boş sütuna bir kart ya da seri taşı, sonra dağıt.",
    ],
    [
      "Spider Solitaire normal Solitaire'den zor mu?",
      "1 türle çoğu zaman daha kolaydır. 2 ya da 4 türle daha zordur, çünkü yalnızca aynı türden seriler birlikte taşınır ve beş dağıtımın ne getireceğini göremezsin.",
    ],
  ],
  related: [
    "spider-solitaire-strategy",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
