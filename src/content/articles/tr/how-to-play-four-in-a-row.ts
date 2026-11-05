import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-four-in-a-row",
  slug: "4-tas-nasil-oynanir",
  game: "connect4",
  title: "4 Taş Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "4 Taş Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Sade bir dille 4 Taş kuralları: 7×6'lık tablo, pul bırakma, kazanmanın dört yolu, ilk kimin başlayacağı, beraberlik ve sık sorulan sorular.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "4 Taş, **7 sütun ve 6 sıralık** dik bir tabloda oynanır. İki oyuncu sırayla dolu olmayan herhangi bir sütuna birer pul bırakır ve pul **en alttaki boş yere** düşer. Dört pulunu yatay, dikey ya da çapraz olarak **yan yana dizen** ilk oyuncu kazanır. 42 yerin hepsi dörtlü çizgi olmadan dolarsa oyun berabere biter.",
  sections: [
    {
      heading: "Neye ihtiyacın var",
      blocks: [
        {
          type: "p",
          text: "7 sütun ve 6 sıralık (42 yer) dik bir tablo ve iki renkten 21'er pul. Bu tam her yere yetecek kadardır, yani pulun hiç bitmez. Oyun pek çok adla satıldı; en bilineni Milton Bradley'nin 1974'te çıkardığı Connect 4'tür. Aşağıdaki kurallar hepsinin paylaştığı standart kurallardır.",
        },
        {
          type: "p",
          text: "Öğrenmek için tahtaya hiç ihtiyacın yok: [GameLake'in 4 Taş'ı](/tr/oyunlar/4-tas/) aynı 7×6'lık tabloyu kullanır; senin pulların yeşil, kaplumbağa Hops'un ya da arkadaşının pulları turuncudur.",
        },
      ],
    },
    {
      heading: "Adım adım kurallar",
      blocks: [
        {
          type: "ol",
          items: [
            "Her oyuncu bir renk seçer. İlk kimin başlayacağına karar verin (aşağıya bak).",
            "Sıran gelince hâlâ yeri olan herhangi bir sütunun tepesine **bir pul** bırak.",
            "Pul dümdüz aşağı, o sütundaki en alttaki boş yere düşer. Onu daha yukarıya ya da tablonun ortasına koyamazsın.",
            "Sırayla oynayın. Sıra atlayamaz, oynanmış bir pulu oynatamaz ya da iki pul birden oynayamazsın.",
            "**Dört pulunu düz bir çizgide** dizen ilk oyuncu hemen kazanır.",
            "Tablo dolar ve kimsenin dörtlüsü yoksa oyun **berabere** biter.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              "...O...",
              "..GGO..",
            ],
            arrows: [3],
            highlight: ["3,3"],
          },
          alt: "Altta beş pulu olan bir 4 Taş tablosu. Bir ok ortadaki sütunu gösteriyor ve bir halka o sütundaki turuncu pulun hemen üstündeki boş yeri işaretliyor.",
          caption:
            "Yeşil ortadaki sütuna bir pul bırakıyor. Pul boş yerlerden geçip turuncu pulun üstünde (halkalı) duruyor.",
        },
        {
          type: "p",
          text: "Oyunu oyun yapan bu yer çekimi kuralıdır. Her zaman yalnızca zaten orada olanın üstüne oynayabilirsin, yani bıraktığın her pul üstündeki yeri de, ya senin ya rakibin için, açar.",
        },
      ],
    },
    {
      heading: "Kazanmanın dört yolu",
      blocks: [
        {
          type: "p",
          text: "Dörtlü bir çizgi dört yönde uzanabilir: bir sırada **yatay**, bir sütunda **dikey** ya da iki **çaprazdan** biri boyunca. Hepsi aynı sayılır. Beş ya da daha fazlası da kazandırır, çünkü içinde dörtlü bir çizgi vardır.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  ".......",
                  ".......",
                  ".OOO...",
                  ".GGGG..",
                ],
                highlight: ["5,1", "5,2", "5,3", "5,4"],
              },
              alt: "En alt sırada yan yana dört halkalı yeşil pul; üstlerinde üç turuncu pul.",
              caption: "Bir sıra boyunca yatay.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..GO...",
                  "..GO...",
                  "..GO...",
                ],
                highlight: ["2,2", "3,2", "4,2", "5,2"],
              },
              alt: "Tek bir sütunda üst üste dört halkalı yeşil pul; yanındaki sütunda üç turuncu pul.",
              caption: "Bir sütunda dikey.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "....G..",
                  "...GO..",
                  "..GGO..",
                  ".GOOGO.",
                ],
                highlight: ["5,1", "4,2", "3,3", "2,4"],
              },
              alt: "Sol alttan sağ üste çapraz tırmanan, diğer pulların üstünde duran dört halkalı yeşil pul.",
              caption: "Sağa doğru yükselen çapraz.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..OG...",
                  "..OGG..",
                  ".OGOOG.",
                ],
                highlight: ["2,2", "3,3", "4,4", "5,5"],
              },
              alt: "Sol üstten sağ alta çapraz inen, diğer pulların üstünde duran dört halkalı yeşil pul.",
              caption: "Sağa doğru inen çapraz.",
            },
          ],
        },
        {
          type: "p",
          text: "Tablodaki her konumu sayınca **69 olası dörtlü çizgi** vardır: 24 yatay, 21 dikey ve 24 çapraz. Yeni başlayanların hem saldırıda hem savunmada en çok kaçırdığı çizgiler çaprazlardır; onlara her turda bak.",
        },
      ],
    },
    {
      heading: "İlk kim başlar?",
      blocks: [
        {
          type: "p",
          text: "Kurallar bunu belirlemez, o yüzden başlamadan anlaşın: yazı tura atın, küçük olan başlasın ya da son oyunu kaybeden başlasın. Sırayla başlamaya değer, çünkü ilk başlamak gerçek bir avantajdır. 1988'deki bilgisayar analizi, ilk oyuncunun ortadaki sütundan başlayarak kusursuz oyunla her zaman kazanabileceğini gösterdi.",
        },
        {
          type: "p",
          text: "Ama kimse kusursuz oynamaz, bu yüzden pratikte ikinci oyuncu da pek çok oyun kazanır. GameLake'te ilk hamle her oyundan sonra el değiştirir, böylece iki tarafı da çalışırsın.",
        },
      ],
    },
    {
      heading: "Oyun nasıl biter",
      blocks: [
        {
          type: "ul",
          items: [
            "**Galibiyet.** Biri dörtlüyü tamamladığı anda, hamle diğer oyuncuyu da kapatıyor olsa bile oyun durur. Mümkün olan en hızlı galibiyet, ilk oyuncunun 4. pulu, yani oyunun 7. puludur.",
            "**Beraberlik.** 42 yerin hepsi dolu ve hiçbir oyuncunun dörtlüsü yok. Genellikle bir yerde bir çizgiyi açık bırakan yeni başlayanlar arasında beraberlik nadirdir, ama iki oyuncu da kapatmada ustalaştıkça daha sık olur.",
          ],
        },
      ],
    },
    {
      heading: "Yeni başlayanların sorduğu kural soruları",
      blocks: [
        {
          type: "table",
          head: ["Soru", "Cevap"],
          rows: [
            [
              "Pulu istediğim yere koyabilir miyim?",
              "Hayır. Pul her zaman seçtiğin sütunun en alttaki boş yerine düşer.",
            ],
            [
              "Dolu bir sütuna oynayabilir miyim?",
              "Hayır. Bir sütunda 6 pul olunca oyunun geri kalanında kapanır.",
            ],
            ["Çaprazlar sayılır mı?", "Evet, iki yönde de."],
            [
              "Beşli kazandırır mı?",
              "Evet. Yan yana dört pulunu içeren her çizgi kazandırır.",
            ],
            [
              "Rakibimi kapatmak zorunda mıyım?",
              "Hiçbir kural öyle demez, ama oynanabilir dördüncü yeri olan bir üçlüsü varsa sen kapatmazsan sonraki turda kazanır.",
            ],
            ["Pas geçebilir miyim?", "Hayır. Her turda bir pul bırakmak zorundasın."],
          ],
        },
      ],
    },
    {
      heading: "GameLake'te oynamak",
      blocks: [
        {
          type: "p",
          text: "Yeşil pulunu bırakmak için bir sütuna dokun (ya da tıkla). **Kaplumbağa Hops**'a karşı Kolay, Orta ya da Zor oyna: Kolay birkaç hamle, Orta dört, Zor altı hamle ileriyi görür; bu da Zor'u gerçek bir sınav yapar. Aynı telefonda ya da bilgisayarda, sıralar arasında cihazı uzatarak bir arkadaşınla oynamak için **2 oyuncu**'yu seç. Ücretsizdir, tarayıcında çalışır ve indirme gerektirmez.",
        },
      ],
    },
    {
      heading: "İlk oyunların için üç ipucu",
      blocks: [
        {
          type: "ol",
          items: [
            "**Ortadaki sütundan başla.** Merkezdeki yerler kenardakilerden daha çok olası çizginin üstündedir, yani dörtlü yapman için daha çok yol verir.",
            "**Her hamleden önce tehditlere bak.** Rakibinin görmezden gelemeyeceğin dördüncü bir yeri olan herhangi bir üçlüsünü ara ve kapat.",
            "**Rakibinin ihtiyaç duyduğu yerin hemen altına pul bırakma.** Bu, onun üstüne oynayıp kazanmasına izin verir.",
          ],
        },
        {
          type: "p",
          text: "Daha fazlasına hazır olduğunda [4 Taş nasıl kazanılır](/tr/rehberler/4-tas-nasil-kazanilir/) rehberimiz çifte tehditleri ve güçlü oyuncuların kullandığı tek ve çift sıra fikrini anlatıyor.",
        },
      ],
    },
  ],
  faq: [
    [
      "4 Taş nasıl oynanır?",
      "Oyuncular sırayla 7×6'lık dik bir tablonun bir sütununa birer pul bırakır. Her pul en alttaki boş yere düşer. Dört pulunu yatay, dikey ya da çapraz bir çizgide dizen ilk oyuncu kazanır.",
    ],
    [
      "Her oyuncu kaç pul alır?",
      "21'er. Tablonun 42 yeri vardır, yani iki oyuncu birlikte onu tam doldurabilir.",
    ],
    [
      "4 Taş'ta çapraz çizgiler sayılır mı?",
      "Evet. İki yönden birinde çapraz dörtlü, bir sıra ya da sütun gibi kazandırır.",
    ],
    [
      "Tablo dolarsa ne olur?",
      "42 yerin hepsi dolu ve kimsenin dörtlüsü yoksa oyun berabere biter.",
    ],
    [
      "İlk kim başlamalı?",
      "Başlamadan anlaşın ve oyunlar arasında sırayla başlayın. İlk oyuncunun avantajı vardır: kusursuz oyunda ortadaki sütundan başlamak her zaman kazandırır.",
    ],
    [
      "4 Taş tek kişiyle oynanır mı?",
      "Evet. GameLake'te kaplumbağa Hops'a karşı Kolay, Orta ya da Zor oynayabilir ya da tek cihazda bir arkadaşınla oynamak için 2 oyuncu'yu seçebilirsin.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "tic-tac-toe-strategy",
    "how-to-play-reversi",
  ],
};

export default article;
