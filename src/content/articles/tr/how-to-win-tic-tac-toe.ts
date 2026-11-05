import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-tic-tac-toe",
  slug: "xox-nasil-kazanilir",
  game: "tictactoe",
  title: "XOX Nasıl Kazanılır? (Ya da Hiç Kaybetmemenin Yolu)",
  seoTitle: "XOX Nasıl Kazanılır? Taktikler ve Çatal | GameLake",
  description:
    "Köşe açılışı, çatal hamlesi ve seni kurtaran tek cevap. XOX nasıl kazanılır, nasıl hiç kaybetmezsin ve kusursuz bir bot neden yenilemez.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "XOX'u her seferinde kimse kazanamaz: iki oyuncu da hata yapmazsa her oyun berabere biter. Yapabileceğin şey **hiç kaybetmemek** ve rakibin her hata yaptığında kazanmaktır. İlk sen başla, bir köşe al ve bir **çatal** kurmaya çalış: aynı anda iki üçlü tehdidi yaratan bir hamle, rakibin yalnızca birini kapatabilir.",
  sections: [
    {
      heading: "XOX her seferinde kazanılabilir mi?",
      blocks: [
        {
          type: "p",
          text: "Hayır ve nedenini bilmek işine yarar. XOX çözülmüş bir oyundur: olası her pozisyon hesaplanmıştır ve iki taraf da kusursuz oynarsa oyun her zaman berabere biter. Yani asıl hedef aynı anda iki şeydir: asla kaybetmeyeceğin şekilde oynamak ve tek bir yanlış hamle yapan herkese karşı kazandıran tuzaklar kurmak.",
        },
        {
          type: "p",
          text: "İşin iyi yanı, çoğu insanın o yanlış hamleyi gerçekten yapması, özellikle ikinci hamlesinde. Rehberin geri kalanı hangi hamlelerin hata olduğunu ve onları nasıl cezalandıracağını tam olarak gösteriyor.",
        },
        {
          type: "p",
          text: "Aşağıdaki çizimlerde kareler hamle sırasına göre numaralandırılmıştır. X her zaman ilk başlar.",
        },
      ],
    },
    {
      heading: "En iyi ilk hamle: köşeyi al",
      blocks: [
        {
          type: "p",
          text: "Orta kare en popüler açılıştır ve tamamen güvenlidir, ama **köşe** rakibine yanılmak için daha çok yol bırakır. Köşe açılışına karşı ikinci oyuncunun beraberliği koruyan tek bir cevabı vardır: orta kare. Diğer bütün cevaplar doğru oyuna karşı kaybeder.",
        },
        {
          type: "p",
          text: "Köşene hemen yanındaki bir kenar karesiyle cevap verirse (çok yaygın bir cevap) şu olur:",
        },
        {
          type: "ol",
          items: [
            "X sol üst köşeyi alır (1). O üst ortadaki kenarı alır (2).",
            "X ortayı alır (3). Artık X sol üstten sağ alta tehdit ediyor, bu yüzden O sağ alt köşeyi kapatmak zorunda (4).",
            "X sol ortadaki kenarı alır (5). X şimdi orta satırı **ve** sol sütunu tehdit ediyor. O yalnızca birini kapatabilir ve X bir sonraki hamlede kazanır.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["X1", "O2", "", "X5", "X3", "", "", "", "O4"],
            highlight: [5, 6],
          },
          alt: "XOX tahtası. X1 sol üst köşede, O2 üst ortada, X3 ortada, O4 sağ altta, X5 sol ortada. Sağ orta ve sol alt kareler halkayla işaretli: X ikisinden birinde kazanır.",
          caption:
            "Köşe açılışı, kenar cevabı. X5'ten sonra X iki çizgiyi tehdit ediyor (halkalı). O yalnızca birini durdurabilir.",
        },
        {
          type: "p",
          text: "O köşeye **karşı köşeyle** cevap verirse X başka bir köşe alır (örneğin sağ üst). O üst satırı kapatmak zorundadır, X de sol taraftaki son boş köşeyi alarak aynı anda iki tehdit yaratır: sol sütun ve çapraz. O yine yalnızca birini kapatabilir.",
        },
      ],
    },
    {
      heading: "Çatal nedir ve nasıl kurulur",
      blocks: [
        {
          type: "p",
          text: "XOX'taki her zorunlu galibiyet bir çatalla biter: her biri yalnızca bir işarete daha ihtiyaç duyan iki ayrı çizgi yaratan tek bir hamle. Tek sırada iki kareyi kapatamazsın, bu yüzden çatal oracıkta kazandırır.",
        },
        {
          type: "p",
          text: "Çatal kurmak için köşelerle düşün. Bir köşe karesi üç çizginin (bir satır, bir sütun ve bir çapraz) üstündedir, orta kare dördünün, kenar karesi ise yalnızca ikisinin. Köşelerdeki iki işaretin artı orta kare sana her şeyden daha çok kesişen çizgi verir; çatalların çoğunun köşe ve orta kalıplarından çıkmasının nedeni budur.",
        },
        {
          type: "p",
          text: "Hilenin diğer yarısı zorlayıcı hamlelerdir. Yukarıdaki çizimde X3 bir tehdit yaratır, bu yüzden O'nun cevabı (O4) zorunludur. O kapatmak zorunda olduğu için gelmekte olan çatalı durduracak serbest bir hamle bulamaz. Tehdit, zorunlu kapatma, çatal: neredeyse her galibiyetin ritmi budur.",
        },
        {
          type: "tip",
          text: "Her hamleden önce şu kontrolü sırayla yap: 1) Şimdi kazanabilir miyim? 2) İkili bir çizgiyi kapatmam gerekiyor mu? 3) Çatal kurabilir miyim? 4) Cevap vermeye zorlayan bir tehdit yaratabilir miyim? Ancak ondan sonra başka bir şey düşün.",
        },
      ],
    },
    {
      heading: "Ortadan başlarsan",
      blocks: [
        {
          type: "p",
          text: "X ortadan açtığında O bir **köşeyle** cevap vermelidir. Kenar cevabı kaybeder. X bunu şöyle cezalandırır:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["X3", "O2", "", "", "X1", "", "X5", "", "O4"],
            highlight: [2, 3],
          },
          alt: "XOX tahtası. X1 ortada, O2 üst orta kenarda, X3 sol üst köşede, O4 sağ alt köşede, X5 sol alt köşede. Sağ üst ve sol orta kareler, X'in kazandıran iki karesi olarak halkayla işaretli.",
          caption:
            "Orta açılışı, kenar cevabı. X3 O4'ü zorlar, sonra X5 sol sütunda ve diğer çaprazda bir çatal kurar.",
        },
        {
          type: "p",
          text: "O köşeyle cevap verirse oyun berabere bitmelidir. X yine de O'nun dikkatsiz bir köşeyle devam edip etmeyeceğini görmek için karşı köşeyi deneyebilir, ama iyi bir savunmaya karşı zorunlu galibiyet yoktur.",
        },
      ],
    },
    {
      heading: "İkinci oynarken nasıl hiç kaybetmezsin",
      blocks: [
        {
          type: "p",
          text: "O olarak iyi oyuna karşı galibiyeti zorlayamazsın, ama şu üç kuralı hatırlarsan beraberliği garantileyebilirsin:",
        },
        {
          type: "ul",
          items: [
            "**X köşe alırsa sen ortayı al.** Tek güvenli cevap budur.",
            "**X ortayı alırsa sen köşe al.** Asla kenar değil.",
            "**X kenar alırsa** en basit güvenli cevap ortadır (X'in işaretinin yanındaki köşeler ya da karşısındaki kenar da beraberliği korur).",
          ],
        },
        {
          type: "p",
          text: "Sonra klasik tuzağa dikkat et. X bir köşe alır, sen ortayı alırsın ve X **karşı** köşeyi alır. Burada başka bir köşe kapmak doğal görünür, ama bu kaybettirir: X seni kapatır ve bir çatal kurar. Doğru hamle bir **kenardır**. Kendi tehdidini yaratır, X kapatmak zorunda kalır ve oyun beraberliğe doğru söner.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["X1", "", "", "", "O2", "", "", "", "X3"],
            highlight: [1, 3, 5, 7],
            warn: [2, 6],
          },
          alt: "XOX tahtası. X1 sol üstte, O2 ortada, X3 sağ altta. Dört kenar karesi güvenli olarak yeşil halkayla, iki boş köşe kaybettiren hamleler olarak turuncu halkayla işaretli.",
          caption:
            "Sıra O'da. Herhangi bir kenar (yeşil) beraberliği korur. İki köşeden biri (turuncu) çatala yenilir.",
        },
      ],
    },
    {
      heading: "Yenilmez XOX botu nasıl yenilir",
      blocks: [
        {
          type: "p",
          text: "\"Yenilmez\" bir XOX botu kusursuz oynayan bottur ve kusursuz bir oyuncu yenilemez. Ona karşı herkesin alabileceği en iyi sonuç beraberliktir. Kusursuz bir botu yenen bir numara olduğunu iddia eden bir video ya da paylaşım görürsen ya bot gerçekten kusursuz değildir ya da kayıt oyunun tamamını göstermiyordur.",
        },
        {
          type: "p",
          text: "Yine de iyi bir alıştırmadır. Kusursuz bir rakiple oynamak güvenli cevapları otomatikleşene kadar öğretir ve bunlar insanlara karşı kaybetmeni engelleyen cevapların ta kendisidir. GameLake'te kaplumbağa Hops **Zor** seviyede kusursuz oynar, yani orada berabere kalmak iyi bir sonuçtur. **Kolay** ve **Orta** gerçek hatalar yapar; yukarıdaki çatalları denemek için doğru yer orasıdır.",
        },
      ],
    },
    {
      heading: "Sık yapılan hatalar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Kendi çizginin peşine düşüp onunkini kaçırmak.** Kendi çizgine gitmeden önce rakibinin yan yana iki işareti olup olmadığına mutlaka bak.",
            "**O olarak ilk hamlede kenar almak.** Köşe ya da orta açılışına karşı kaybettirir.",
            "**Karşılıklı köşelere köşeyle cevap vermek.** Köşe, orta, karşı köşe pozisyonunda kenar oyna.",
            "**Rakibine yarayan bir tehdit yaratmak.** Tehdit, kapatmayı zorunlu kılar. Rakibinin kapatırken kullandığı karenin ona, senin cevap vermek zorunda kalacağın ikili bir çizgi vermediğinden emin ol.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "XOX'u her zaman kazanmanın bir yolu var mı?",
      "Hayır. İki oyuncu da kusursuz oynarsa oyun her zaman berabere biter. Asla kaybetmemeyi garantileyebilirsin ve rakibin her hata yaptığında kazanırsın, bu da sık olur.",
    ],
    [
      "XOX'ta en iyi ilk hamle nedir?",
      "Köşe. Orta kadar güvenlidir ve ikinci oyuncuya yalnızca tek bir doğru cevap (orta) bırakır. Köşe açılışına verilen diğer bütün cevaplar kaybeder.",
    ],
    [
      "XOX'ta avantaj kimde?",
      "İlk oynayanda. İki taraf da beraberliği zorlayabilir, ama X'in tuzak kurmak için daha çok yolu vardır, bu yüzden gündelik oyunlarda X daha sık kazanır.",
    ],
    [
      "Yenilmez XOX nasıl yenilir?",
      "Yenilemez. Yenilmez bir bot kusursuz oynar, bu yüzden en iyi sonuç beraberliktir. Onunla güvenli cevapları çalış, sonra hata yapan oyuncuları çatallarla yen.",
    ],
    [
      "XOX'ta çatal nedir?",
      "Aynı anda ikişer işaretli iki farklı çizgi yaratan bir hamle. Rakibin yalnızca birini kapatabilir, sen de diğerini tamamlayıp kazanırsın.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "how-to-win-chess-in-4-moves",
    "how-to-win-minesweeper",
  ],
};

export default article;
