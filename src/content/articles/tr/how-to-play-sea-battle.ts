import type { TranslatedArticle } from "../types";

const fleet = [
  { r: 1, c: 1, len: 5 },
  { r: 3, c: 8, len: 4, vertical: true },
  { r: 4, c: 1, len: 3 },
  { r: 6, c: 4, len: 3, vertical: true },
  { r: 9, c: 7, len: 2 },
];

const article: TranslatedArticle = {
  source: "how-to-play-sea-battle",
  slug: "amiral-batti-nasil-oynanir",
  game: "battleship",
  title: "Amiral Battı Nasıl Oynanır? Kurallar ve Diziliş",
  seoTitle: "Amiral Battı Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Yeni başlayanlar için Amiral Battı kuralları: 10×10'luk tablo, beş gemilik filo, gemileri yerleştirme, atış, isabet ve ıska, gemi batırma ve kazanma.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Amiral Battı'da iki oyuncunun her biri bir gemi filosunu **10×10'luk bir tabloya** saklar, sonra sırayla diğer oyuncunun tablosunda ateş edecekleri kareleri söylerler. Savunan **isabet** ya da **ıska** diye cevap verir ve bir geminin her karesi vurulduğunda gemi **batar**. Düşman filonun tamamını ilk batıran oyuncu kazanır.",
  sections: [
    {
      heading: "Neye ihtiyacın var",
      blocks: [
        {
          type: "p",
          text: "Amiral Battı, kuşaklardır kâğıt kalemle oynanan iki kişilik bir tahmin oyunudur. Her oyuncunun iki 10×10'luk tabloya ihtiyacı vardır: biri kendi gemileri için, biri de rakibe attığı atışları kaydetmek için. Sütunlar genellikle **A'dan J'ye** harflerle, sıralar **1'den 10'a** sayılarla adlandırılır; böylece her karenin B2 ya da I7 gibi bir adı olur.",
        },
        {
          type: "p",
          text: "Online oynamak kayıt tutmayı senin yerine yapar. GameLake'te **kaplumbağa Hops**'a karşı oynarsın: senin denizin gemilerinle gösterilir, Hops'un denizi gizlidir ve her isabet ile ıska otomatik olarak işaretlenir.",
        },
      ],
    },
    {
      heading: "Filo",
      blocks: [
        {
          type: "table",
          head: ["Gemi uzunluğu", "Kaç tane", "Kare"],
          rows: [
            ["5 kare", "1", "5"],
            ["4 kare", "1", "4"],
            ["3 kare", "2", "6"],
            ["2 kare", "1", "2"],
            ["**Toplam**", "**5 gemi**", "**17**"],
          ],
          caption: "GameLake'in filosu, iki taraf için de aynı.",
        },
        {
          type: "p",
          text: "Bu en yaygın filodur ve 100 karenin 17'sinde bir gemi saklandığı anlamına gelir. Bazı kâğıt sürümleri daha çok ve daha küçük gemiler kullanır; başlamadan önce filoda anlaşın.",
        },
      ],
    },
    {
      heading: "Gemilerini yerleştirmek",
      blocks: [
        {
          type: "ol",
          items: [
            "Her gemiyi yatay ya da dikey, **düz bir çizgide** yerleştir. Çapraz gemi olmaz.",
            "Bir geminin her karesi **tablonun içinde** olmalı ve gemiler üst üste binemez.",
            "GameLake'te gemiler köşelerden bile **asla değmez**: her geminin çevresinde en az bir kare su vardır. Kâğıtla oynayanların çoğu da aynı kuralı kullanır.",
            "Dizilişini gizli tut. Kâğıtta rakibinin tablonu göremeyeceği şekilde otur.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: Array(10).fill(".........."),
            boats: fleet,
          },
          alt: "Yatayda A'dan J'ye harfli, dikeyde 1'den 10'a numaralı 10'a 10'luk bir tablo. 5 karelik bir gemi B2'den F2'ye yatay uzanıyor. 4 karelik bir gemi I4'ten I7'ye dikey iniyor. 3 karelik bir gemi B5'ten D5'e yatay, bir diğeri E7'den E9'a dikey duruyor ve 2 karelik bir gemi H10'dan I10'a yatay uzanıyor. Hiçbir iki gemi birbirine değmiyor.",
          caption:
            "Kurallara uygun bir filo: beş düz gemi, hiçbiri çapraz bile birbirine değmiyor.",
        },
        {
          type: "p",
          text: "GameLake'te gemileri tek tek sürüklemezsin. Dizilişi beğenene kadar **Gemileri karıştır**'a bas, sonra **Savaşı başlat**. Her karıştırma yukarıdaki kurallara uyar.",
        },
      ],
    },
    {
      heading: "Sırayla oynamak: ateş nasıl edilir",
      blocks: [
        {
          type: "ol",
          items: [
            "Sıran gelince rakibinin tablosunda **bir kare söyle** (GameLake'te ona dokun).",
            "Rakibin, orası suysa **ıska**, bir geminin parçası oradaysa **isabet** der. Sonucu işaretle: GameLake isabeti turuncu bir işaretle, ıskayı beyaz bir halkayla gösterir.",
            "Bir geminin her karesi vurulduğunda savunan **battı** der. GameLake batan gemiyi tabloda gösterir.",
            "GameLake'te **isabet ya da batırma bir atış daha kazandırır**. Iskadan sonra senin denizine ateş etme sırası Hops'tadır.",
            "İlk sen ateş edersin. Oyun bir filo bitene kadar sürer.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: [
              "....o.....",
              ".......o..",
              "..o.......",
              "eeeee...t.",
              "exxxe...x.",
              "eeeee...x.",
              "......o.t.",
              ".o........",
              "......o...",
              ".........o",
            ],
            boats: [{ r: 4, c: 1, len: 3, sunk: true }],
          },
          alt: "Oyunun ortasında Hops'un denizi. B5'ten D5'e uzanan 3 karelik batmış bir gemi var ve çevresindeki kareler boş olarak çarpılı. I5 ve I6'da üst üste iki isabet var; üstlerindeki ve altlarındaki I4 ve I7 sıradaki atışlar olarak halkalı. Beyaz halkalar başka yerlerdeki ıskaları gösteriyor.",
          caption:
            "Oyun ortası: bir gemi battı (çevresindeki çarpılı kareler su olmak zorunda) ve bir sütunda iki isabet var. Sıradaki atışı I4'e ya da I7'ye yap.",
        },
      ],
    },
    {
      heading: "Kâğıtta kayıt tutmak",
      blocks: [
        {
          type: "p",
          text: "Kâğıt kalemle oynuyorsan iyi kayıt tutmak tartışmaları önler. Atışlarını ikinci tablona işaretle: isabet için çarpı, ıska için nokta. Rakibinin atışlarını da aynı şekilde kendi tablona işaretle; böylece ikiniz de hangi karelerin söylendiğini her zaman bilirsiniz. Filonun bir listesini tut ve battıkça her gemiyi işaretle.",
        },
        {
          type: "p",
          text: "Her atışı harfi ve sayısıyla yüksek sesle söyle (\"C7\") ve dürüstçe, hemen cevap ver. Oyun ancak iki oyuncu da cevaplara güvenirse işler; Hops'a karşı online oynamanın kullanışlı olmasının bir nedeni de bu: bilgisayar yalan söyleyemez.",
        },
      ],
    },
    {
      heading: "Nasıl kazanılır",
      blocks: [
        {
          type: "p",
          text: "Rakibin seninkileri batırmadan önce onun beş gemisini, 17 karenin hepsini batır. GameLake'te bitiş ekranı kaç atış yaptığını ve isabet oranını gösterir, böylece bir dahaki sefere daha az atışla kazanmaya çalışabilirsin.",
        },
      ],
    },
    {
      heading: "Karşılaşabileceğin kural farkları",
      blocks: [
        {
          type: "p",
          text: "Amiral Battı uzun zamandır kâğıt kalemle oynandığı için aileler ve ülkeler onu biraz farklı oynar. Olağan farklar şunlardır:",
        },
        {
          type: "table",
          head: ["Kural", "GameLake", "Yaygın alternatif"],
          rows: [
            [
              "İsabetten sonra",
              "Yeniden ateş et",
              "İsabet ya da ıska, her turda tek atış (kutulu kutu oyunundaki olağan kural)",
            ],
            [
              "Gemilerin değmesi",
              "Yasak, çapraz bile",
              "Gemiler üst üste binmediği sürece serbest",
            ],
            [
              "Hangi geminin battığını söylemek",
              "Batan gemi tabloda gösterilir",
              "Savunan \"battı\" der ve çoğu zaman gemiyi adlandırır",
            ],
            [
              "Tur başına atış",
              "Birer birer",
              "Salvo çeşidi: hâlâ yüzen her gemin için bir atış",
            ],
          ],
        },
        {
          type: "p",
          text: "Değmeme kuralı oyunu daha çok bir bulmacaya çevirir: bir gemi batar batmaz çevresindeki her karenin boş olduğunu bilirsin.",
        },
      ],
    },
    {
      heading: "Yeni başlayanlar için üç ipucu",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dama tahtası deseniyle ara.** En küçük gemi iki kare uzunluğundadır, yani her zaman her renkten bir kareyi kaplar. Yalnızca tek bir renge ateş etmek her gemiyi yarı atışla bulur.",
            "**İsabetten sonra çevresindeki dört kareyi dene.** Bir çizgide iki isabetin olunca gemi batana kadar o çizgide devam et.",
            "**Batan gemilerin çevresindeki suyu atla.** GameLake'te gemiler asla değmez, yani o kareler her zaman boştur.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            rows: [
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
            ],
            boats: fleet,
          },
          alt: "Aynı filo; dama tahtası deseninde bir atlayarak her karede noktalar var. Her gemi en az bir noktayı kaplıyor.",
          caption:
            "Karelerin yarısında noktalar var ve her gemi en az birinin üstünde duruyor.",
        },
        {
          type: "p",
          text: "Hops'un üç seviyesi de farklı oynar. **Kolay**'da rastgele ateş eder ama vurduğu gemileri bitirir; **Orta**'da dama tahtası deseniyle avlanır; **Zor**'da gemilerinin en büyük olasılıkla nereye sığdığını hesaplar. Hops'u yenmek için [Amiral Battı taktikleri](/tr/rehberler/amiral-batti-taktikleri/) rehberinde nereye ateş edeceğini ve gemilerini nereye saklayacağını anlattık.",
        },
      ],
    },
  ],
  faq: [
    [
      "Amiral Battı'da kaç gemi vardır?",
      "GameLake'te beş: bir 5 karelik, bir 4 karelik, iki 3 karelik ve bir 2 karelik; toplam 17 kare. Kâğıt sürümleri bazen farklı bir filo kullanır.",
    ],
    [
      "Amiral Battı'da gemiler birbirine değebilir mi?",
      "GameLake'te hayır: her geminin çevresinde, çaprazlar dahil, en az bir kare su vardır. Bazı kâğıt ve kutu oyunu sürümleri değmeye izin verir.",
    ],
    [
      "İsabetten sonra bir sıra daha kazanılır mı?",
      "GameLake'te evet: isabet ya da batırma yeniden ateş etmeni sağlar. Olağan kutu oyunu kuralları dahil bazı sürümlerde her oyuncu ne olursa olsun her turda bir kez ateş eder.",
    ],
    [
      "Amiral Battı ile Battleship aynı oyun mu?",
      "Evet, pek çok kişinin o kutu oyununun adıyla bildiği aynı klasik deniz tahmin oyunu; burada ahşap teknelerle bir deniz haritasında oynanıyor. Tablo, filo ve fikir aynı; birkaç küçük kural farklı.",
    ],
    [
      "Amiral Battı'da ilk kim başlar?",
      "GameLake'te her zaman ilk sen ateş edersin. Kâğıtta oyuncular genellikle yazı tura atar ya da sırayla başlar.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
