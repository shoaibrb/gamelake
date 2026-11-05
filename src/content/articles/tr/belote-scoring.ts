import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "belote-scoring",
  slug: "belot-puanlama",
  game: "belote",
  title: "Belot'ta Puan Nasıl Sayılır? Puanlama Rehberi",
  seoTitle: "Belot Puanlama: Puan Nasıl Sayılır? | GameLake",
  description:
    "Belot'ta puan sayma: kozda ve diğer renklerde kart değerleri, son el, belote-rebelote, dedans, litige, kapot ve deklarasyonlar, örneklerle.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Belot'ta puan saymak için her takım aldığı ellerdeki kartları toplar: kozda **vale 20, 9 14, as 11, 10 10, papaz 4, kız 3**; diğer renklerde **as 11, 10 10, papaz 4, kız 3, vale 2** puandır. Son eli alan takım **10** ekler. Böylece her dağıtımda **162** puan olur. **Belote-rebelote** 20 ekler. Alan takım savunmadan az yaparsa **dedans** olur ve 162 puanın hepsini savunma yazar.",
  sections: [
    {
      heading: "Kart değerleri",
      blocks: [
        {
          type: "table",
          head: ["Kart", "Koz", "Diğer renkler"],
          rows: [
            ["Vale", "20", "2"],
            ["9", "14", "0"],
            ["As", "11", "11"],
            ["10", "10", "10"],
            ["Papaz", "4", "4"],
            ["Kız", "3", "3"],
            ["8 ve 7", "0", "0"],
          ],
          caption: "Kozun toplamı 62, diğer her rengin toplamı 30 puan. Son elin 10 puanıyla: 62 + 3 × 30 + 10 = 162.",
        },
        {
          type: "tip",
          text: "Kolay bir hatırlama yolu: as, 10, papaz ve kız her renkte aynı değerdedir (11, 10, 4, 3). Sadece vale ile 9 değişir: kozda 20 ve 14, diğer renklerde 2 ve 0.",
        },
      ],
    },
    {
      heading: "Bir dağıtımı adım adım saymak",
      blocks: [
        {
          type: "ol",
          items: [
            "Her takım aldığı ellerdeki **kartları toplar**.",
            "**Son eli** alan takım **10 ekler** (dix de der).",
            "Kozun papazı ve kızı hangi takımdaysa ona **belote-rebelote için 20** ekle.",
            "Deklarasyonla oynuyorsanız **deklarasyonları** ekle.",
            "Alan takımı kontrol et: **savunmadan fazla** puan yaptı mı?",
          ],
        },
        {
          type: "p",
          text: "Pratik bir kısayol: sadece bir takımın kartlarını say, diğer takımınkini bulmak için 162'den çıkar. Birçok oyuncu her dağıtımın sonunda puanları en yakın 10'a yuvarlar, ama GameLake puanları tam olarak tutar.",
        },
      ],
    },
    {
      heading: "Tamam, dedans ve litige",
      blocks: [
        {
          type: "table",
          head: ["Alan takım", "Savunma", "Sonuç"],
          rows: [
            ["92", "70", "Tamam: alan takım 92, savunma 70"],
            ["72", "90", "Dedans: alan takım 0, savunma 162"],
            ["81", "81", "Litige: savunma 81, alan takımın 81'i bir sonraki dağıtımı kazanana"],
            ["92 + belote 20", "70", "Tamam: alan takım 112, savunma 70"],
          ],
          caption: "Alan takım, belote ve deklarasyonlar dahil, savunmadan fazla puan yapmalıdır.",
        },
        {
          type: "p",
          text: "**Dedans** olmak, kozu almanın büyük riskidir: savunma dağıtımın bütün puanlarını ve üstüne bütün deklarasyonları alır. Sadece belote-rebelote, onu elinde tutan takımda kalır.",
        },
      ],
    },
    {
      heading: "Kapot: sekiz elin hepsi",
      blocks: [
        {
          type: "p",
          text: "**8 elin hepsini** alan takım **kapot** (Fransızca capot) yapar ve 162 yerine **252** yazar. Diğer takım hiç puan alamaz. Nadir görülür, ama kozda çok güçlü bir elin varsa denemeye değer.",
        },
      ],
    },
    {
      heading: "Belote-rebelote",
      blocks: [
        {
          type: "p",
          text: "Kozun **papazı ve kızı** elinde olan oyuncu takımına **20 puan** kazandırır; ilk kartla «belote», ikincisiyle «rebelote» der. Bu puan, takım dedans olsa bile her zaman onu elinde tutan takımda kalır.",
        },
      ],
    },
    {
      heading: "Deklarasyonlar",
      blocks: [
        {
          type: "table",
          head: ["Deklarasyon", "Puan"],
          rows: [
            ["Üçlü seri (tierce): aynı renkten sıralı 3 kart", "20"],
            ["Dörtlü seri (cinquante): sıralı 4 kart", "50"],
            ["Beşli seri (cent): sıralı 5 kart", "100"],
            ["Dört vale", "200"],
            ["Dört 9", "150"],
            ["Dört as, 10, papaz ya da kız", "100"],
          ],
          caption: "Seriler A K Q J 10 9 8 7 sırasını izler. Sadece en iyi deklarasyona sahip takım kendi deklarasyonlarını yazar.",
        },
        {
          type: "p",
          text: "Deklarasyonlar isteğe bağlıdır. GameLake'te oyundan önce açabilirsin.",
        },
      ],
    },
    {
      heading: "Oyunu kazanmak",
      blocks: [
        {
          type: "p",
          text: "Toplam puanı tut. Bir dağıtımın sonunda **1000 puana** ilk ulaşan takım kazanır; iki takım da aynı dağıtımda bu puanı geçerse puanı yüksek olan kazanır. GameLake'te 500 ya da 1500 puana da oynayabilirsin ve bütün dağıtımları oyun senin için toplar. Kuralların tamamı için [Belot nasıl oynanır](/tr/rehberler/belot-nasil-oynanir/) rehberine bak ya da Hops'la ortak olup [Belote oyna](/tr/oyunlar/belote/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Belot'ta kozun valesi kaç puan?",
      "20 puan, en değerli kart. Onu 14 puanla kozun 9'u izler.",
    ],
    [
      "Belot oyununda kaç puan var?",
      "Her dağıtımda 162: kartlarda 152, son el için 10. Kapot 252 eder.",
    ],
    [
      "İki takım da 81 yaparsa ne olur?",
      "Bu bir litige'dir (beraberlik): savunma kendi 81'ini yazar, alan takımın 81'i bir sonraki dağıtımı kazanan takıma gider.",
    ],
    [
      "Dedans olunca belote-rebelote sayılır mı?",
      "Evet. Dağıtımın geri kalanı savunmaya gitse bile belote-rebelote her zaman onu elinde tutan takımda kalır.",
    ],
    [
      "Belot'u kazanmak için kaç puan gerekir?",
      "Genellikle 1000. Kısa oyunlar 500, uzun oyunlar 1500 puana oynanır.",
    ],
  ],
  related: ["how-to-play-belote", "spades-scoring", "how-to-play-hearts"],
};

export default article;
