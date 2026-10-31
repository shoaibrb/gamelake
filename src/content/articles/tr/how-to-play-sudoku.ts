import type { TranslatedArticle } from "../types";
import { PUZZLE } from "../en/how-to-play-sudoku";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};
const empty = (r: number, c: number) => PUZZLE[r * 9 + c] === ".";

const article: TranslatedArticle = {
  source: "how-to-play-sudoku",
  slug: "sudoku-nasil-oynanir",
  game: "sudoku",
  title: "Sudoku Nasıl Oynanır? Yeni Başlayanlar İçin Rehber",
  seoTitle: "Sudoku Nasıl Oynanır? Adım Adım Anlatım | GameLake",
  description:
    "Tek cümlede Sudoku kuralları, sonra kolay bulmacaları çözen iki teknik: tarama ve tekler. Çözümlü örnekler ve daha iyi olman için ipuçları.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Sudoku, dokuz tane 3×3 kutuya bölünmüş 9×9'luk bir tablodur. Boş kareleri, **her satırda, her sütunda ve her 3×3 kutuda 1'den 9'a kadar sayılar tam birer kez bulunacak** şekilde doldurursun. İşin içinde matematik yoktur ve tahmin etmen gerekmez: en dolu satır, sütun ve kutulardan başlayarak her sayı, tabloda zaten olanlardan çıkarılabilir.",
  sections: [
    {
      heading: "Sudoku kuralları",
      blocks: [
        {
          type: "p",
          text: "Bütün kural bu kadar. Her rehberde göreceğin birkaç kelime:",
        },
        {
          type: "table",
          head: ["Kelime", "Anlamı"],
          rows: [
            ["Kare", "Tablonun bir hücresi. 81 tane vardır."],
            ["Satır / sütun", "9 karelik yatay / dikey bir çizgi."],
            ["Kutu", "Kalın çizgilerle ayrılmış dokuz 3×3'lük bloktan biri."],
            [
              "Verilenler",
              "Başta basılı olan sayılar. Onları değiştiremezsin.",
            ],
            [
              "Adaylar (notlar)",
              "Bir karenin hâlâ alabileceği sayılar için küçük kurşun kalem işaretleri.",
            ],
          ],
        },
        {
          type: "p",
          text: "Düzgün bir Sudoku'nun **tam olarak tek bir çözümü** vardır; hiç tahmin etmen gerekmemesinin nedeni budur. Sayılar yalnızca birer semboldür: dokuz harfle ya da renkle oynasan da hiçbir şey değişmezdi.",
        },
        {
          type: "diagram",
          diagram: { kind: "sudoku", grid: PUZZLE },
          alt: "30 verilen sayısı olan 9×9'luk bir Sudoku bulmacası. Kalın çizgiler onu dokuz 3×3'lük kutuya bölüyor.",
          caption:
            "Bu rehberde kullanılan örnek bulmaca. Sonunda her satır, sütun ve kutuda 1'den 9'a kadar her sayı birer kez olmalı.",
        },
      ],
    },
    {
      heading: "1. teknik: bir kutuyu tek bir sayı için tara",
      blocks: [
        {
          type: "p",
          text: "Kolay bulmacaların çoğunu çözen teknik budur; genellikle **tarama** ya da **çapraz tarama** denir. Bir sayı ve o sayının henüz olmadığı bir kutu seç. Sonra kutudan geçen satırlara ve sütunlara bak: o sayı nerede zaten varsa, o bütün çizgiyi eler. Kutuda tek bir boş kare kalırsa sayı oraya gider.",
        },
        {
          type: "p",
          text: "Orta üst kutuyu ve 7 sayısını ele alalım. 2. satırda (en solda) bir 7 var, yani 7 kutunun o satırına gidemez. Aşağıda orta sütunda bir 7 daha, kutunun sol sütununun en altında da bir başkası var. Bu, biri dışında bütün boş kareleri eler.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells((r, c) => r < 3 && c >= 3 && c < 6 && empty(r, c)),
            lines: [
              ["1,0", "1,5"],
              ["5,4", "2,4"],
              ["8,3", "2,3"],
            ],
            highlight: ["2,5"],
            answer: { "2,5": "7" },
          },
          alt: "Orta üst kutu gölgeli. 2. satırdaki, 5. sütundaki ve 4. sütundaki 7'lerden gelen çizgiler, o kutunun sağ alttaki dışında bütün boş karelerini eliyor; oraya yeşil bir 7 konuyor.",
          caption:
            "Orta üst kutuda 7'yi taramak: mevcut üç 7 (kesikli çizgiler) tek bir kare bırakıyor, yani 7 oraya gidiyor.",
        },
        {
          type: "tip",
          text: "Sayıları sırayla, 1'den 9'a kadar, her kutuyu tarayarak geç. Sonra yeniden yap: yerleştirdiğin her sayı bir başkasının yolunu açabilir.",
        },
      ],
    },
    {
      heading: "2. teknik: bir karede kalan son sayı",
      blocks: [
        {
          type: "p",
          text: "Bazen bir sayıdan değil, bir kareden başlamak daha kolaydır. Karenin satırındaki, sütunundaki ve kutusundaki her şeye bak. Orada zaten sekiz farklı sayı varsa, uyan tek sayı dokuzuncusudur. Buna **açık tek** denir.",
        },
        {
          type: "p",
          text: "Bulmacanın orta karesi güzel bir örnek. Satırında 1, 2, 3, 4, 8 ve 9 var. Sütunu 6 ve 7'yi ekliyor. Yalnızca 5 eksik, yani ortadaki kare 5.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "Orta karenin satırı, sütunu ve kutusu gölgeli. Bunlarda 5 dışında bütün sayılar var, bu yüzden ortaya yeşil bir 5 geliyor.",
          caption:
            "Orta kare satırında, sütununda ve kutusunda 1, 2, 3, 4, 6, 7, 8 ve 9'u görüyor. Oraya yalnızca 5 gelebilir.",
        },
      ],
    },
    {
      heading: "3. teknik: bir satırda eksik olanlar",
      blocks: [
        {
          type: "p",
          text: "Bir satırda, sütunda ya da kutuda yalnızca birkaç boşluk varsa eksik olanları listele ve her boşluğu kontrol et. Örnekteki en üst satırda eksik sayılar 1, 7, 8 ve 9. Her boş karenin ne olabileceğini not al; **1'in yalnızca birine uyduğunu** göreceksin, yani o karenin başka seçenekleri olsa bile 1 oraya gider. Buna **gizli tek** denir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: { "0,2": "89", "0,6": "179", "0,7": "78", "0,8": "789" },
            highlight: ["0,6"],
          },
          alt: "Bulmacanın en üst satırı, adaylar not alınmış: üçüncü karede 8 ya da 9, yedincide 1, 7 ya da 9, sekizincide 7 ya da 8, sonuncuda 7, 8 ya da 9. 1'i yalnızca yedinci kare alabiliyor.",
          caption:
            "En üst satırın 1, 7, 8 ve 9'a ihtiyacı var. 1'i yalnızca işaretli kare alabilir.",
        },
      ],
    },
    {
      heading: "Yeni başlayanlar için adım adım yöntem",
      blocks: [
        {
          type: "ol",
          items: [
            "**En kalabalık yerden başla.** En çok verilen sayısı olan satırı, sütunu ya da kutuyu bul. Daha az boşluk, daha az seçenek demektir.",
            "**1'den 9'a kadar sayıları** dokuz kutunun hepsinde tara (1. teknik). Emin olduğun her sayıyı yerleştir.",
            "**Neredeyse dolu çizgilere bak.** İki ya da üç boşluğu olan her satır, sütun ya da kutu için eksikleri listele (3. teknik).",
            "Kalabalık bölgelerde **tek tek karelere bak** (2. teknik).",
            "**Tekrarla.** Yerleştirdiğin her sayı yeni bilgi verir, bu yüzden bir tur daha at.",
            "**Hiçbir şey kalmadığında** adayları not al ve ikililer ara. [Sudokuda takıldığında ne yapmalı](/tr/rehberler/sudoku-cozme-teknikleri/) rehberi oradan devam ediyor.",
          ],
        },
      ],
    },
    {
      heading: "Sudokuda nasıl daha iyi olunur",
      blocks: [
        {
          type: "ul",
          items: [
            "**Asla tahmin etme.** Bir sayıyı kanıtlayamıyorsan kareyi boş bırak. Yanlış çıkan bir tahmin, sen fark etmeden tablonun geri kalanını bozabilir.",
            "**Zor bulmacalarda not kullan,** ama ancak kolay sayılar yerleştikten sonra. Her kareye çok erken not almak yavaştır ve bariz hamleleri gizler.",
            "**Notlarını düzenli tut.** Her sayı yerleştirdiğinde onu satırındaki, sütunundaki ve kutusundaki notlardan sil.",
            "**Her gün biraz oyna.** Günlük bulmaca iyi bir alışkanlıktır: GameLake'in Günlük Sudoku'su herkes için aynıdır ve çözdüğün her gün büyüyen bir serisi vardır.",
            "**Kolay hızlı gelmeye başlayınca bir seviye atla.** GameLake'te Kolay teklerle çözülür, Orta ikilileri, Zor ise kutu-satır tekniklerini gerektirir; böylece her seviye bir sonraki fikri öğretir.",
            "**İpuçlarını bitirmek için değil, öğrenmek için kullan.** GameLake'in ipuçları bir sayıyı doldurmak yerine bir sonraki mantıksal adımı açıklar.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Sudokunun temel kuralları nelerdir?",
      "9×9'luk tabloyu her satırda, her sütunda ve her 3×3'lük kutuda 1'den 9'a kadar sayılar tam birer kez olacak şekilde doldur.",
    ],
    [
      "Sudoku için matematikte iyi olmak gerekir mi?",
      "Hayır. Sudoku sayıları yalnızca sembol olarak kullanır. Toplama yoktur; tamamen mantıktır.",
    ],
    [
      "Yeni başlayan biri Sudokuya nereden başlamalı?",
      "En kalabalık satırdan, sütundan ya da kutudan. 1'den 9'a her sayıyı kutular boyunca tara ve yalnızca tek bir kareye gidebilenleri yerleştir.",
    ],
    [
      "Bir Sudokunun tek çözümü olması için kaç sayı gerekir?",
      "En az 17 verilen sayı. 2012'de tamamlanan bir bilgisayar araması, 16 ya da daha az verilen sayısı olan hiçbir standart Sudokunun tek çözümü olmadığını kanıtladı. Karşılaşacağın bulmacaların çoğunda bundan epey fazlası vardır.",
    ],
    [
      "Sudokuda tahmin etmek doğru mu?",
      "Etmemeye çalış. İyi yapılmış bir Sudoku her zaman mantıkla çözülebilir ve yanlış bir tahmin tabloyu bozabilir. GameLake'te yanlış bir sayı ayrıca üç canından birine mal olur.",
    ],
  ],
  related: [
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
    "how-to-solve-nonograms",
  ],
};

export default article;
