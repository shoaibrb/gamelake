import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-keep-score-in-dominoes",
  slug: "dominoda-puan-nasil-hesaplanir",
  game: "dominoes",
  title: "Dominoda Puan Nasıl Hesaplanır?",
  seoTitle: "Dominoda Puan Nasıl Hesaplanır? Kolay Rehber | GameLake",
  description:
    "Dominoda puan hesaplama: eldeki noktaları say, kilitlenen elde kim puan alır, beşe yuvarlama, Beşler puanlaması ve olağan 100 ya da 61 hedefleri.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Klasik çekmeli ve bloklu oyunlarda yalnızca eli kazanan puan alır: **diğer oyuncuların elinde kalan noktaların (puanların)** toplamını alır. El kilitlenirse **en hafif ele** sahip oyuncu kazanır ve diğer elleri (ya da bazı kurallarda farkı) alır. Her oyuncu için toplamı tut; hedefe, genellikle iki oyuncuda **100**, üç ya da dört oyuncuda **61**'e, ilk ulaşan maçı kazanır.",
  sections: [
    {
      heading: "1. adım: noktaları say",
      blocks: [
        {
          type: "p",
          text: "Her taş, iki yarısındaki noktaların toplamı kadar puan eder. Boş yarı 0 sayılır; yani 6-0 6 puan eder, boş çiftin ise hiç değeri yoktur. Bir el bittiğinde, elinde hâlâ taş olan her oyuncu taşlarını açar ve toplar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 4],
              [5, 5],
              [2, 0],
            ],
            handLabel: "10 + 10 + 2 = 22 puan",
          },
          alt: "Bir elde kalan üç domino taşı: 6-4, 5-5 ve 2-0; toplam 22 puan.",
          caption:
            "6-4, 5-5 ve 2-0 ile yakalanan bir elde 22 puan var. Çiftlerde iki yarı da sayılır: 5-5, 10 puan eder.",
        },
        {
          type: "tip",
          text: "Onlar halinde say. Birlikte 10 eden taşları ayır, örneğin tek başına 6-4'ü ya da 4-1 ile 3-2'yi, sonra kalanları ekle. Büyük bir el bile böyle çabucak toplanır.",
        },
      ],
    },
    {
      heading: "2. adım: elin puanını yaz",
      blocks: [
        {
          type: "h3",
          text: "Biri elini bitirdiğinde",
        },
        {
          type: "p",
          text: "Son taşını koyan (\"domino!\" diyen) oyuncu eli kazanır ve **diğer bütün** ellerde kalan noktaları alır. İki oyuncuda bu tek bir eldir. Üç ya da dört oyuncuda kaybeden bütün elleri topla. Dört kişilik takım oyununda eşler tek bir puanı paylaşır.",
        },
        {
          type: "h3",
          text: "El kilitlendiğinde",
        },
        {
          type: "p",
          text: "Kimse oynayamadığında ve çekmeli oyunda pazar da yardım edemediğinde el kilitlenir. Herkes elini sayar ve **en düşük toplam kazanır**. Kazananın ne kadar puan alacağı kural setine bağlıdır:",
        },
        {
          type: "table",
          head: ["Kural", "En hafif el alır…", "Örnek: sen 8, Hops 19"],
          rows: [
            [
              "**Diğer bütün elleri**",
              "diğer bütün ellerin toplamını",
              "19 puan alırsın",
            ],
            [
              "**Farkı**",
              "diğer ellerden kendi noktaları çıkınca kalanı",
              "11 puan alırsın",
            ],
          ],
          caption:
            "İki kural da yaygındır. Başlamadan birini seçin. En düşük toplamlar eşitse olağan kural, kimsenin puan almamasıdır.",
        },
        {
          type: "p",
          text: "Bazı kural kitapları fark kuralını, biri elini bitirse bile her elde uygular. O zaman bir fark yaratmaz, çünkü elini bitiren oyuncunun elinde 0 nokta vardır.",
        },
      ],
    },
    {
      heading: "3. adım: toplamı tut",
      blocks: [
        {
          type: "p",
          text: "Bir kâğıdın üstüne her oyuncunun adını yaz ve her elin puanlarını doğru adın altına ekle. Bir elde yalnızca kazananın sütunu değişir. İşte \"diğer bütün eller\" kuralıyla, GameLake'in Kolay hedefi olan 50 puana kadar kısa bir maç:",
        },
        {
          type: "table",
          head: ["El", "Ne oldu", "Sen", "Hops"],
          rows: [
            ["1", "Sen bitirdin; Hops'ta 14 kaldı", "14", "0"],
            ["2", "Hops bitirdi; sende 9 kaldı", "14", "9"],
            ["3", "Kilitlendi: sen 12, Hops 21", "35", "9"],
            ["4", "Hops bitirdi; sende 23 kaldı", "35", "32"],
            ["5", "Sen bitirdin; Hops'ta 17 kaldı", "**52**", "32"],
          ],
          caption:
            "Her elden sonraki toplamlar. 5. elde 50'yi geçiyorsun ve maçı kazanıyorsun.",
        },
      ],
    },
    {
      heading: "Kaç puana kadar oynanır?",
      blocks: [
        {
          type: "ul",
          items: [
            "**100 puan**, iki oyuncu ve eşli oyunlar için olağan hedeftir.",
            "**61 puan**, üç ya da dört oyuncu için yaygındır. Bu, bir cribbage tahtasının bir turudur; puan tutmak için kullanışlı bir çivili tahta olur.",
            "**Daha kısa oyunlar**: 50 puan çocuklar ya da hızlı bir oyun için iyi gider; GameLake de Kolay'da bunu kullanır.",
          ],
        },
        {
          type: "p",
          text: "Bu ne kadar sürer? İki iyi oyuncuyla yaptığımız simülasyonlarda 100'e kadar bir maç çekmeli oyunda yaklaşık **10 el**, kilitlenen ellerin ve küçük puanların daha yaygın olduğu bloklu oyunda ise yaklaşık **17 el** sürdü.",
        },
      ],
    },
    {
      heading: "Beşe yuvarlama",
      blocks: [
        {
          type: "p",
          text: "Bazı gruplar yalnızca beşin katlarıyla puan yazar; bu hesabı basit tutar ve cribbage tahtasına uyar (her beş puana bir çivi deliği). Olağan yuvarlama en yakın beşe göredir:",
        },
        {
          type: "table",
          head: ["Sayılan nokta", "Yazılan puan"],
          rows: [
            ["0–2", "0"],
            ["3–7", "5"],
            ["8–12", "10"],
            ["13–17", "15"],
            ["…ve böyle devam", "en yakın 5'in katı"],
          ],
        },
        {
          type: "p",
          text: "Yani 22'lik bir el 20, 23'lük bir el 25 puan alır. Yuvarlama aşağıdaki \"beşler\" oyunlarında standarttır; düz bir çekmeli ya da bloklu oyunda ise bir ev kuralıdır, o yüzden önce anlaşın.",
        },
      ],
    },
    {
      heading: "Kısaca Beşler puanlaması",
      blocks: [
        {
          type: "p",
          text: "Beşler (Muggins da denir), oyun **sırasında** puan ekler. Taşın, açık uçların toplamını beşin katı yaptığında o toplamı hemen alırsın: 5, 10, 15 ve böyle devam. Çoğu kural setinde bir uçta enine duran çift, iki yarısıyla da sayılır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 2],
              [2, 6],
            ],
            ends: true,
          },
          alt: "Dizide iki domino taşı: 4-2, sonra 2-6. Açık uçlar 4 ve 6 olarak etiketli.",
          caption:
            "2-6, uçları 4 ve 6 bırakıyor. Toplamları 10, yani Beşler'de bu hamle 10 puan getirir.",
        },
        {
          type: "p",
          text: "Elin sonunda elini bitiren oyuncu, en yakın beşe yuvarlanmış diğer elleri de alır. Puanlar hızla geldiği için Beşler genellikle 200'e kadar oynanır (bazı gruplar 150 ya da 250 kullanır). GameLake Beşler oynamaz: dominosu, eldeki noktalarla puanlanan klasik çekmeli ve bloklu oyunlardır.",
        },
      ],
    },
    {
      heading: "GameLake puanı nasıl tutar",
      blocks: [
        {
          type: "p",
          text: "[GameLake'in dominosu](/tr/oyunlar/domino/) yukarıdaki kuralları kullanarak saymayı senin yerine yapar:",
        },
        {
          type: "ul",
          items: [
            "Elini önce bitirirsen Hops'un elindeki noktaları alırsın.",
            "Kilitlenen elde hafif olan el kazanır ve diğer elin noktalarının **hepsini** alır. Eşit eller puan almaz.",
            "Yuvarlama yok: her nokta sayılır.",
            "Maç Orta ve Zor'da **100**'e, Kolay'da **50**'ye kadar sürer. Puan tablosu iki toplamı da hedefle birlikte gösterir.",
          ],
        },
        {
          type: "p",
          text: "O puanların senin tarafına yazılmasını mı istiyorsun? [Domino taktikleri](/tr/rehberler/domino-taktikleri/) rehberimiz elini nasıl hafif tutacağını ve ağır taşları Hops'un elinde nasıl bırakacağını gösteriyor.",
        },
      ],
    },
    {
      heading: "Meksika Treni'nde puan tersine işler",
      blocks: [
        {
          type: "p",
          text: "Meksika Treni'nde **kendi** elinde kalan noktaları ceza puanı olarak yazarsın, elini bitiren oyuncu 0 alır ve bütün ellerin sonunda **en düşük** toplam kazanır. Bazı kural kâğıtları orada boş çifti 50 puan da sayar. Bütün kurallar için [Meksika Treni domino nasıl oynanır](/tr/rehberler/meksika-treni-domino-nasil-oynanir/) rehberine bak.",
        },
      ],
    },
  ],
  faq: [
    [
      "Dominoda puan nasıl sayılır?",
      "Bir elde kalan her taşın iki yarısındaki noktaları topla. Elini bitiren oyuncu ya da kilitlenen elde en hafif el, diğer oyuncuların toplamlarını alır.",
    ],
    [
      "Domino kilitlenince kim puan alır?",
      "Elinde en az nokta olan oyuncu eli kazanır. Kurallarına göre ya diğer bütün elleri ya da diğer ellerden kendi elinin çıkarılmış halini alır. En düşük eller eşitse genellikle kimse puan almaz.",
    ],
    [
      "Dominoda boşlar sayılır mı?",
      "Boş yarı 0 puan eder, yani klasik oyunlarda boş çiftin hiç değeri yoktur. Birkaç Meksika Treni kural kâğıdı onu ceza olarak 50 puan sayar.",
    ],
    [
      "Domino kaça kadar oynanır?",
      "Genellikle iki oyuncu ya da takım için 100, üç ya da dört oyuncu için 61 puana kadar. Beşler çoğu zaman 200'e kadar oynanır. GameLake'te 100, Kolay'da 50.",
    ],
    [
      "Domino puanları yuvarlanır mı?",
      "Yalnızca kuralların öyle diyorsa. Beşler, el toplamlarını en yakın beşe yuvarlar (3–7 için 5, 8–12 için 10). Klasik çekmeli ve bloklu oyunlarda genellikle her nokta sayılır.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "dominoes-strategy",
    "how-to-play-mexican-train-dominoes",
  ],
};

export default article;
