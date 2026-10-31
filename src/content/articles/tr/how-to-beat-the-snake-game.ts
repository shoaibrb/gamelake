import type { TranslatedArticle } from "../types";

/** A zigzag route across whole rows, from `from` (a row the head is on) for `rows` rows. */
function zigzag(startX: number, row: number, dir: 1 | -1, rows: number) {
  const out: string[] = [];
  let x = startX;
  let d = dir;
  for (let y = row; y < row + rows; y++) {
    while (x >= 0 && x <= 14) {
      out.push(`${x},${y}`);
      x += d;
    }
    x -= d;
    d = d === 1 ? -1 : 1;
    if (y + 1 < row + rows) out.push(`${x},${y + 1}`);
    x += d;
  }
  return out;
}

const article: TranslatedArticle = {
  source: "how-to-beat-the-snake-game",
  slug: "yilan-oyunu-taktikleri",
  game: "snake",
  title: "Yılan Oyunu Taktikleri: Yüksek Puan İçin İpuçları",
  seoTitle: "Yılan Oyunu Taktikleri: Yüksek Puan Yap | GameLake",
  description:
    "Yılan oyununda nasıl rekor kırılır: kenarlara yaslan, erken dön, gövdenden küçük bir cebe asla girme, kuyruğunu takip et ve kombo yap.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Yılan oyununu, çarpmadan önce daha çok uzayarak ve daha çok puan toplayarak yenersin; kusursuz bir oyun bütün tahtayı doldurur. **Kenarlarda** kal ve ortayı açık bırak, son karede değil **erken dön**, **gövdenden küçük bir cebe** asla girme ve uzunken **kuyruğunu takip et**. GameLake'te hızlı yemek ×5'e kadar bir kombo kurar.",
  sections: [
    {
      heading: "Yılan oyununu yenmek ne demek?",
      blocks: [
        {
          type: "p",
          text: "Yılan oyununun son bölümü yoktur. Her oyun yılan çarptığında biter, yani onu yenmek bir hedefi yenmek demektir: en iyi puanını, bir uzunluk hedefini ya da en büyüğünü, tahtanın her karesini doldurmayı.",
        },
        {
          type: "p",
          text: "GameLake'te yılan 15×15'lik bir tahtada 3 kare uzunluğunda başlar. **10** uzunluğa ulaşırsan oyun galibiyet sayılır (bir yıldız); **18** iki yıldız, **30** üç yıldız kazandırır. Kusursuz bir oyun 225 karenin hepsini doldururdu.",
        },
      ],
    },
    {
      heading: "GameLake'te puan nasıl hesaplanır",
      blocks: [
        {
          type: "table",
          head: ["Yiyecek", "Puan", "Büyüme"],
          rows: [
            ["Elma ya da böğürtlen", "10", "+1 kare"],
            [
              "Altın nilüfer",
              "50",
              "+3 kare (yaklaşık 7 saniye sonra kaybolur)",
            ],
          ],
        },
        {
          type: "p",
          text: "Puanlar sonra iki kez çarpılır. Hız onları **Kolay'da ×1, Orta'da ×2, Zor'da ×3** ile çarpar. Ve son lokmandan sonraki **3,5 saniye** içinde yeniden yersen kombon bir artar, en fazla **×5**'e kadar. ×5 komboyla Zor'da bir altın nilüfer 50 × 3 × 5 = **750 puan** eder; Kolay'daki 75 sade elma kadar.",
        },
        {
          type: "table",
          head: ["Hız", "Başta saniyedeki hamle", "Kenarlar"],
          rows: [
            ["Kolay", "yaklaşık 7", "Karşıdan çıkar"],
            ["Orta", "yaklaşık 9", "Karşıdan çıkar"],
            ["Zor", "yaklaşık 12", "Katı duvarlar"],
          ],
          caption:
            "Yılan büyüdüğü her 5 karede bir biraz daha hızlanır.",
        },
      ],
    },
    {
      heading: "1. ipucu: Kenarlara yaslan, ortayı açık tut",
      blocks: [
        {
          type: "p",
          text: "Çarpmaların çoğu, yılanın kendi gövdesi tahtayı küçük alanlara böldüğünde olur. Kenarlar boyunca gider ve her lokmadan sonra onlara dönersen gövden dışarıda uzanır ve orta tek büyük bir açık alan olarak kalır. Yiyecek her zaman boş bir karede çıkar; içeri dalıp onu al ve yeniden dışarı yönel.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "0,9",
              "0,10",
              "0,11",
              "0,12",
              "0,13",
              "0,14",
              "1,14",
              "2,14",
              "3,14",
              "4,14",
              "5,14",
              "6,14",
              "7,14",
              "8,14",
              "9,14",
              "10,14",
            ],
            food: [
              { at: "6,4", kind: "apple" },
              { at: "11,8", kind: "berry" },
            ],
            path: [
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "1,4",
              "2,4",
              "3,4",
              "4,4",
              "5,4",
              "6,4",
            ],
          },
          alt: "Duvarlı 15'e 15'lik bir tahta. Yılan alt kenar boyunca ve sol kenardan yukarı uzanıyor, başı yukarıyı gösteriyor. Noktalı bir çizgi sol kenardan yukarı çıkıp tepenin ortasına yakın bir elmaya doğru dönüyor. Tahtanın ortası boş.",
          caption:
            "Gövde kenarları kaplıyor, böylece orta açık kalıyor. Elmaya doğru dönüşü birkaç kare önceden planla.",
        },
      ],
    },
    {
      heading: "2. ipucu: Yiyecekte değil, erken dön",
      blocks: [
        {
          type: "p",
          text: "Hızlıyken bir duvardan ya da gövdenden önceki son kare, nereye gideceğine karar vermek için en kötü yerdir. Rotanı hâlâ birkaç kare uzaktayken seç: hangi sıraya ya da sütuna döneceksin ve lokmadan sonra hangi yöne gideceksin.",
        },
        {
          type: "p",
          text: "Hızlı bir U dönüşü için iki dönüşe art arda bas (örneğin yukarı, sonra sola). GameLake sıradaki en fazla üç dönüşü hatırlar, böylece hızlı bir çift dokunuş çarpma yerine temiz bir U dönüşü olur. Doğrudan kendi boynuna geri dönüş görmezden gelinir.",
        },
      ],
    },
    {
      heading: "3. ipucu: Gövdenden küçük bir cebe asla girme",
      blocks: [
        {
          type: "p",
          text: "Uzun oyunları belirleyen kural budur. Kapalı bir alana dönmeden önce karelerini kabaca say. Alan yılanından küçükse, kuyruğun bir çıkış açmak için yoldan çekilmeden önce yerin tükenir. Yiyecek cepte olsa bile diğer yöne dön.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            walls: true,
            body: [
              "9,6",
              "8,6",
              "7,6",
              "6,6",
              "5,6",
              "5,7",
              "5,8",
              "5,9",
              "4,9",
              "3,9",
              "2,9",
              "1,9",
              "0,9",
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "0,3",
              "0,2",
              "1,2",
              "2,2",
              "3,2",
              "4,2",
            ],
            danger: ["9,7"],
            path: ["9,5", "9,4", "9,3"],
          },
          alt: "Duvarlı 10'a 10'luk bir tahta. 24 karelik bir yılan sol üstten sol kenardan aşağı, alt boyunca ve yukarı ve karşıya uzanıyor; başı sağ duvarda. Başın altında, sağ alt köşede 12 boş kareden oluşan kapalı bir cep var, girişi turuncu halkalı. Noktalı bir çizgi başın bunun yerine yukarı döndüğünü gösteriyor.",
          caption:
            "24 karelik bir yılan 12 karelik bir cepte yaşayamaz: kuyruğu zamanında bir çıkış açamaz. Yukarı dön.",
        },
      ],
    },
    {
      heading: "4. ipucu: Uzunken kuyruğunu takip et",
      blocks: [
        {
          type: "p",
          text: "Kuyruğun, yılanın her zaman uzaklaşan tek parçasıdır. GameLake'te kuyruğunun terk ettiği kareye bile girebilirsin, çünkü başın oraya vardığında boşalmıştır (az önce yemediysen; o zaman sen büyürken kuyruk bir adım yerinde kalır). Sıkıştığında kuyruğunu kovalamak, alan yeniden açılana kadar zaman kazandırır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: [
              "4,4",
              "4,5",
              "4,6",
              "5,6",
              "6,6",
              "6,5",
              "6,4",
              "6,3",
              "5,3",
              "4,3",
            ],
            path: ["4,3", "5,3", "6,3"],
            food: [{ at: "8,1", kind: "berry" }],
          },
          alt: "Küçük bir halka halinde kıvrılmış 10 karelik bir yılan; başı kendi kuyruk ucunun bulunduğu kareyi gösteriyor. Noktalı bir çizgi halka boyunca kuyruğu takip ediyor.",
          caption:
            "Kuyruğunun terk ettiği kareye girmek güvenlidir; dar bir halka bir açıklık beklerken dönüp durabilir.",
        },
      ],
    },
    {
      heading: "5. ipucu: Kolay ve Orta'da kenarları kullan",
      blocks: [
        {
          type: "p",
          text: "Kolay ve Orta'da duvar yoktur: bir taraftan çıkarsan karşı taraftan geri girersin. Bu, tahtayı bir halkaya çevirir ve sana kısa yollar verir. Sağ kenara yakın yiyeceğe duvardan sola geçerek gitmek daha kısa olabilir. Gövdenin de karşıya geçtiğini unutma; geçmeden önce karşı tarafa bak.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: ["1,4", "0,4", "9,4", "8,4", "7,4", "7,5", "7,6"],
            food: [{ at: "3,4", kind: "apple" }],
            path: ["2,4", "3,4"],
          },
          alt: "Duvarsız 10'a 10'luk bir tahta. Yılanın başı sol kenara yakın, gövdesinin geri kalanı sağ kenarda devam ediyor, çünkü az önce tahtanın kenarından geçti. Başın iki kare önünde bir elma var.",
          caption:
            "Karşıdan çıkma: yılan sağ kenardan çıktı ve soldan, tam elmanın yanından geri girdi.",
        },
      ],
    },
    {
      heading: "6. ipucu: Nilüferin peşine yalnızca yol açıksa düş",
      blocks: [
        {
          type: "p",
          text: "Yedikten sonra bazen bir altın nilüfer çıkar. Beş elma değerindedir, seni üç kare büyütür ve kombonu sürdürür, ama yaklaşık yedi saniye sonra kaybolur. Rota açıksa peşine düş. Ona ulaşmak için bir aralıktan sıkışarak geçmek, özellikle seni bir anda üç kare uzattığı için, uzun bir oyunu çöpe atmanın klasik yoludur.",
        },
      ],
    },
    {
      heading: "Neredeyse kusursuz bir oyun için zikzak rota",
      blocks: [
        {
          type: "p",
          text: "Çok uzun yılanlar sabit bir rotaya ihtiyaç duyar. En güvenlisi, tahtayı çim biçer gibi sıra sıra ileri geri süpürür; böylece gövde her zaman düzgün paralel çizgilerde durur ve düşülecek bir cep asla olmaz. Yavaştır, yani kombo kaybedersin, ama en uzun oyunlar böyle oynanır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "9,1",
              "10,1",
              "11,1",
              "12,1",
              "13,1",
              "14,1",
              "14,0",
              "13,0",
              "12,0",
              "11,0",
              "10,0",
              "9,0",
              "8,0",
              "7,0",
              "6,0",
            ],
            food: [{ at: "4,5", kind: "apple" }],
            path: zigzag(8, 1, -1, 5),
          },
          alt: "Duvarlı 15'e 15'lik bir tahta. Yılan en üst sıra boyunca sağa gidiyor, sonra aşağı dönüp ikinci sıra boyunca sola dönüyor. Noktalı bir çizgi ileri geri deseni sonraki sıralar boyunca sürdürüyor.",
          caption:
            "Çim biçmek: bütün sıralar ileri geri, böylece gövde asla içine sıkışabileceğin bir boşluk bırakmaz.",
        },
        {
          type: "p",
          text: "Zor'da bir püf noktası var: 15×15'lik tahtada tek sayıda kare vardır ve tablodaki kapalı bir halka her zaman çift sayıda kareden geçer. Yani hiçbir halka 225 karenin hepsini kaplayamaz ve kusursuz bir oyunun en sonu her zaman desenden bir adım sapmayı gerektirir.",
        },
      ],
    },
    {
      heading: "Kontroller ve diğer küçük avantajlar",
      blocks: [
        {
          type: "ul",
          items: [
            "Tahtada kaydırarak, ok tuşlarıyla ya da W, A, S, D ile veya ekrandaki yön tuşlarıyla **yönlendir**.",
            "Duraklat düğmesiyle ya da boşluk tuşuyla **duraklat**. Sekme değiştirirsen oyun kendiliğinden de durur.",
            "**Kolay'la başla.** Daha yavaş adımlar ve karşıdan çıkan kenarlar, Zor'un duvarlarından önce kenar ve kuyruk alışkanlıklarını öğrenmek için en iyi yerdir.",
            "En iyi puanın her hız için ayrı saklanır, yani benzerleri karşılaştır.",
          ],
        },
        {
          type: "p",
          text: "Oyunun nereden geldiğini merak mı ediyorsun? [Yılan oyununun tarihi](/tr/rehberler/yilan-oyunu-tarihi/) yazısını oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Yılan oyunu gerçekten bitirilebilir mi?",
      "Yalnızca bütün tahtayı doldurarak, bu da son derece zordur. Çoğu oyuncu bunun yerine kendi rekorunu ya da bir uzunluk hedefini geçmeye çalışır. GameLake'te 10 uzunluk galibiyet sayılır.",
    ],
    [
      "Yılan oyununda en iyi strateji nedir?",
      "Kenarlarda kal, ortayı açık bırak, dönüşleri erken planla, gövdenden küçük bir alana asla girme ve uzunken kuyruğunu takip et.",
    ],
    [
      "GameLake'te Yılan oyununda nasıl yüksek puan yapılır?",
      "×2 ya da ×3 çarpan için Orta ya da Zor oyna, ×5'e kadar kombo kurmak için yiyecekleri birbirinden 3,5 saniye içinde ye ve yol açıkken altın nilüferleri kap.",
    ],
    [
      "Yılan duvarlardan geçebilir mi?",
      "Kolay ve Orta'da evet: karşı taraftan çıkar. Zor'da kenarlar katı duvardır ve birine çarpmak oyunu bitirir.",
    ],
    [
      "Yılan kendi üstüne geri dönebilir mi?",
      "Hayır. Geldiğin yöne doğrudan geri dönüş görmezden gelinir, yani yanlış tuşa basarak boynuna çarpamazsın.",
    ],
  ],
  related: ["snake-game-history", "how-to-win-2048", "bubble-shooter-tips"],
};

export default article;
