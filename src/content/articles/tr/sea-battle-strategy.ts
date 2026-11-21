import type { TranslatedArticle } from "../types";

const EMPTY = Array.from({ length: 10 }, () => "..........");

/** Every square where row + column is even: the checkerboard every boat must touch. */
const CHECKER = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 2 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Every third diagonal: enough once the smallest boat left is 3 long. */
const EVERY_THIRD = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 3 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Rows with some squares replaced: [row, col, char]. */
function mark(marks: [number, number, string][]) {
  const rows = EMPTY.map((r) => r.split(""));
  for (const [r, c, ch] of marks) rows[r][c] = ch;
  return rows.map((r) => r.join(""));
}

const article: TranslatedArticle = {
  source: "sea-battle-strategy",
  slug: "amiral-batti-taktikleri",
  game: "battleship",
  title: "Amiral Battı Taktikleri: Nereye Ateş Edilir, Gemiler Nereye Saklanır?",
  seoTitle: "Amiral Battı Taktikleri: Atış ve Diziliş | GameLake",
  description:
    "Amiral Battı'da daha çok kazan: dama tahtası deseniyle avlan, ortaya nişan al, gemileri hızla bitir, değmeme kuralını kullan. Ayrıca filo nereye saklanır.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Amiral Battı'da kazanmak için **dama tahtası deseniyle avlan**: her gemi en az iki kare uzunluğundadır, yani bir atlayarak her kareye ateş etmek hepsini bulmaya yeter. En çok gemi konumunun kesiştiği **ortaya** yakın başla. Bir isabetten sonra çevresindeki dört kareye ateş et, sonra **çizgiyi izle**. GameLake'te gemiler asla değmez, bu yüzden batan bir geminin çevresindeki kareleri atla.",
  sections: [
    {
      heading: "Stratejiyi belirleyen kurallar",
      blocks: [
        {
          type: "p",
          text: "Amiral Battı, pek çok kişinin Battleship kutu oyunundan da bildiği klasik deniz tahmin oyunudur. GameLake'te sen ve Hops, A'dan J'ye sıralar ve 1'den 10'a sütunlardan oluşan 10×10'luk bir deniz haritasına beşer tekne saklarsınız:",
        },
        {
          type: "table",
          head: ["Tekne", "Uzunluk"],
          rows: [
            ["Vapur", "5"],
            ["Römorkör", "4"],
            ["Yelkenli", "3"],
            ["Sandal", "3"],
            ["Kano", "2"],
          ],
          caption: "100 karenin 17'si tekne karesi.",
        },
        {
          type: "p",
          text: "Strateji için iki kural en önemlisidir. **Tekneler asla değmez**, köşeden köşeye bile; yani her birinin çevresinde her zaman açık su halkası vardır. Ve **isabet ya da batırma bir atış daha kazandırır**, yani bir tekneyi çabucak bitirmek sıranı sürdürür.",
        },
      ],
    },
    {
      heading: "Avlanmak: dama tahtası deseniyle ateş et",
      blocks: [
        {
          type: "p",
          text: "Deniz haritasını bir satranç tahtası gibi düşün. Yatay ya da dikey duran, iki ya da daha uzun bir tekne her zaman en az bir koyu kareyi **ve** bir açık kareyi kaplar. Yani yalnızca koyu karelere ateş edersen her tekneyi en az bir kez vurmayı garantilersin; **100 yerine** en fazla **50 atışla**.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: CHECKER },
          alt: "Dama tahtası deseninde her ikinci karesi turkuaz boyalı, toplam 50 karelik 10'a 10'luk bir tablo.",
          caption:
            "50 turkuaz kare: haritadaki her tekne bunlardan en az birine değmek zorunda.",
        },
        {
          type: "p",
          text: "Kano battıktan sonra kalan en küçük tekne üç kare uzunluğundadır ve daha da seyrek ateş edebilirsin: her **üçüncü** çapraz yeter; bu yalnızca 34 karedir.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: EVERY_THIRD },
          alt: "Her üçüncü çaprazda turkuaz kare çizgileri olan, toplam 34 karelik 10'a 10'luk bir tablo.",
          caption:
            "Yalnızca 3 ya da daha uzun tekneler kaldığında hepsini bulmaya bu 34 kare yeter.",
        },
      ],
    },
    {
      heading: "Önce ortaya nişan al",
      blocks: [
        {
          type: "p",
          text: "Her karenin tekne saklama ihtimali eşit değildir. Her teknenin bir kareyi kaç şekilde kaplayabileceğini say, orta rahatça kazanır: beş tekne bir köşe karesini yalnızca 10 şekilde, bir orta kareyi ise 34 şekilde kaplayabilir. Kenarlar, yalnızca yakınlarındaki teknelerin sığmak için daha az yolu olduğu için daha az olasıdır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            heat: true,
            numbers: true,
          },
          alt: "Boş 10'a 10'luk deniz haritasının ısı haritası. Her kare beş teknenin onu kaç şekilde kaplayabileceğini gösteriyor: köşelerde 10, ortadaki dört karede 34'e kadar çıkıyor.",
          caption:
            "Boş bir haritada: beş teknenin her kareyi kaç şekilde kaplayabileceği. Koyu turuncu daha olası demek.",
        },
        {
          type: "p",
          text: "O yüzden dama tahtanı ortadan başlat ve dışa doğru ilerle. Iskalar biriktikçe kafandan yeniden say: ıskalarla çevrilmiş bir kare artık vapuru tutamaz, bu yüzden açık su parçaları en iyi hedefler olur. Hops'un **Zor**'da oynadığı tam olarak bu saymadır.",
        },
      ],
    },
    {
      heading: "Hedeflemek: isabetten sonra",
      blocks: [
        {
          type: "p",
          text: "Bir isabet orada bir tekne olduğunu söyler, ama hangi yöne uzandığını söylemez. **Dört komşusuna** (yukarı, aşağı, sol, sağ) ateş et, çaprazlara asla: tekneler bükülmez. İkinci bir isabet yönü gösterdiğinde, ıska alana kadar o çizgi boyunca devam et, sonra geri dönüp diğer ucu dene.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [3, 4, "*"],
                  [5, 4, "*"],
                  [4, 3, "*"],
                  [4, 5, "*"],
                ]),
              },
              alt: "E5'te bir isabet ve yanındaki dört karede, D5, F5, E4 ve E6'da açık yeşil hedef halkaları.",
              caption: "E5'te tek isabet: çevresindeki dört kareyi dene.",
            },
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [4, 5, "x"],
                  [3, 4, "o"],
                  [4, 3, "*"],
                  [4, 6, "*"],
                ]),
              },
              alt: "E5 ve E6'da isabet, D5'te ıska. Açık yeşil hedef halkaları çizginin iki ucunu, E4 ve E7'yi gösteriyor.",
              caption:
                "E6'da ikinci isabet: tekne yatay duruyor, o yüzden uçlara, E4 ve E7'ye ateş et.",
            },
          ],
        },
        {
          type: "tip",
          text: "İsabet bir atış daha verdiği için iyi oynanmış bir hedefleme aşaması bütün bir tekneyi tek turda batırabilir.",
        },
      ],
    },
    {
      heading: "Değmeme kuralını kullan",
      blocks: [
        {
          type: "p",
          text: "Bir tekne battığında ona değen her kare, köşeler dahil, boş su olmak zorundadır. O kareleri çiz ve tek bir atış bile harcama. Açık sudaki batmış bir vapurun çevresinde bu, asla ateş etmen gerekmeyen 16 kareye kadar eder.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: mark([
              [2, 3, "x"],
              [2, 4, "x"],
              [2, 5, "x"],
              [1, 2, "-"],
              [1, 3, "-"],
              [1, 4, "-"],
              [1, 5, "-"],
              [1, 6, "-"],
              [2, 2, "-"],
              [2, 6, "-"],
              [3, 2, "-"],
              [3, 3, "-"],
              [3, 4, "-"],
              [3, 5, "-"],
              [3, 6, "-"],
            ]),
            boats: [{ r: 2, c: 3, len: 3 }],
          },
          alt: "C4'ten C6'ya her karesinde isabet olan batmış üç karelik bir tekne. Çevresindeki B3'ten D7'ye on iki kare boş su olarak çizilmiş.",
          caption:
            "C4–C6'da batmış bir yelkenli: çevresindeki 12 çizili kare tekne tutamaz.",
        },
        {
          type: "p",
          text: "Aynı kural avlanırken de işe yarar. Batmış bir teknenin halkası ile kenar arasına sıkışmış bir kare hâlâ yüzen herhangi bir tekne için çok küçük olabilir; onu da atlayabilirsin.",
        },
      ],
    },
    {
      heading: "Gemilerini nereye saklamalı",
      blocks: [
        {
          type: "p",
          text: "GameLake'te tekneleri sürüklemezsin: dizilişi beğenene kadar **Gemileri karıştır**'a basarsın ve her diziliş değmeme kuralına uyar. Yani soru, hangi karıştırmayı tutacağındır.",
        },
        {
          type: "ul",
          items: [
            "**Zor'daki Hops'a karşı kenarları tercih et.** Zor, teknelerin sığma ihtimalinin en yüksek olduğu yere, yani ortaya nişan alır. Oyunun kendi koduyla yaptığımız 3.000 test oyununda, karelerinin en az yarısı kenarda olan filolar, beşte birinden azı orada olan filolardan Zor'a karşı yaklaşık dört atış daha uzun dayandı.",
            "**Kolay ve Orta'da pek fark etmez.** Kolay rastgele ateş eder, Orta dama tahtası deseniyle avlanır; bu yüzden hiçbir diziliş diğerinden çok daha güvenli değildir. Test oyunlarımızda fark yaklaşık bir atıştı.",
            "**İnsanlara karşı desenlerden kaçın.** Beş teknenin hepsini sıraya dizmek ya da her oyunda aynı dizilişi kullanmak fark edilir. Kenarları ve açık suyu, yatayı ve dikeyi karıştır.",
            "**Kanoyu iyi sakla.** İki karelik olduğu için bulunması en zor teknedir: Zor'a karşı test oyunlarımızın yarısından fazlasında en son ayakta kalan tekneydi ve hâlâ yüzen bir tekne, henüz kaybedilmemiş bir oyun demektir.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            boats: [
              { r: 9, c: 2, len: 5 },
              { r: 1, c: 9, len: 4, vertical: true },
              { r: 0, c: 1, len: 3 },
              { r: 4, c: 0, len: 3, vertical: true },
              { r: 5, c: 5, len: 2, vertical: true },
            ],
          },
          alt: "Çoğunlukla kenarlar boyunca dizilmiş bir filo: J3'ten J7'ye vapur, B10'dan E10'a dikey römorkör, A2'den A4'e üçlü bir tekne, E1'den G1'e dikey bir başkası ve F6 ile G6'da açık suda kano.",
          caption:
            "Zor'a uygun bir diziliş: kenarlarda dört tekne, hiçbiri değmiyor ve desen fazla belli olmasın diye kano açık suda.",
        },
      ],
    },
    {
      heading: "Hops nasıl oynar",
      blocks: [
        {
          type: "table",
          head: ["Seviye", "Hops nasıl avlanır", "İsabetten sonra"],
          rows: [
            ["Kolay", "Rastgele kareler", "Tekneyi bitirir"],
            [
              "Orta",
              "Dama tahtası desenindeki rastgele kareler, batmış teknelerin çevresindeki suyu atlayarak",
              "Tekneyi bitirir",
            ],
            [
              "Zor",
              "En çok tekne konumunun sığdığı kare; her atıştan sonra yeniden sayılır",
              "Tekneyi bitirir",
            ],
          ],
        },
        {
          type: "p",
          text: "Zor'u yenmek için en az onun kadar iyi avlanman gerekir; bu da dama tahtasını, önce ortayı ve değmeme kuralını birlikte kullanmak demektir. Mantık ve olasılık oyunlarını seviyorsan [Mayın Tarlası nasıl kazanılır](/tr/rehberler/mayin-tarlasi-nasil-kazanilir/) aynı türden düşünmeyi kullanır; [dama taktikleri](/tr/rehberler/dama-taktikleri/) ve [4 Taş nasıl kazanılır](/tr/rehberler/4-tas-nasil-kazanilir/) da Hops'a karşı iyi sonraki meydan okumalardır.",
        },
      ],
    },
  ],
  faq: [
    [
      "Amiral Battı'da en iyi strateji nedir?",
      "Ortadan başlayarak dama tahtası deseniyle avlan, bir isabetten sonra dört komşuya ateş edip çizgiyi izle ve batmış bir tekneye değen her kareyi atla.",
    ],
    [
      "Gemileri koymak için en iyi yer neresi?",
      "Her zaman güvenli olan bir kare yok, ama Zor'daki Hops gibi olasılığa dayalı bir rakibe karşı kenarlardaki tekneler biraz daha uzun dayanır, çünkü önce orta aranır. İnsanlara karşı tahmin edilebilir desenlerden kaçın.",
    ],
    [
      "En iyi ilk atış nedir?",
      "Ortadaki dört kareden biri (E5, E6, F5 ya da F6). Bunlar diğer her kareden daha çok tekne konumu tarafından kaplanabilir.",
    ],
    [
      "Amiral Battı'da gemiler birbirine değebilir mi?",
      "GameLake'te hayır: tekneler köşelerden bile asla değmez. Bazı masa oyunu kuralları değmeye izin verir; arkadaşlarla oynamadan önce anlaşın.",
    ],
    [
      "İsabetten sonra bir sıra daha kazanılır mı?",
      "GameLake'te evet: isabet ya da batırma yeniden ateş etmeni sağlar. Iskadan sonra sıra diğer oyuncuya geçer.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-checkers",
  ],
};

export default article;
