import type { TranslatedArticle } from "../types";
import { START_POSITION } from "../en/how-to-set-up-a-chess-board";

const article: TranslatedArticle = {
  source: "how-to-set-up-a-chess-board",
  slug: "satranc-taslari-nasil-dizilir",
  game: "chess",
  title: "Satranç Taşları Nasıl Dizilir? (Çizimlerle)",
  seoTitle: "Satranç Taşları Nasıl Dizilir? Adım Adım | GameLake",
  description:
    "Tahtayı sağ köşede beyaz kare olacak şekilde çevir, kaleler köşelere, vezir kendi rengine. Ayrıca satrançta ilk kim başlar ve tahtada kaç kare var.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Tahtayı her oyuncunun **sağ alt köşesinde beyaz bir kare** olacak şekilde koy. İkinci sırayı piyonlarla doldur. Arka sırada kaleleri köşelere, sonra atları, sonra filleri yerleştir; **vezir kendi rengindeki kareye** (beyaz vezir beyaz kareye, siyah vezir siyah kareye), şah da kalan son kareye gider. İlk her zaman beyaz başlar.",
  sections: [
    {
      heading: "1. adım: Tahtayı doğru yöne çevir",
      blocks: [
        {
          type: "p",
          text: "Satranç tahtasında, açık ve koyu renkleri sırayla dizilmiş 8 yatay sıra ve 8 sütun vardır. Taşları koymadan önce tahtayı her oyuncunun **sağındaki köşede açık renkli bir kare** olacak şekilde çevir. Akılda tutmanın kolay yolu: \"beyaz kare sağda\".",
        },
        {
          type: "p",
          text: "Bu, en sık yapılan diziliş hatasıdır ve önemlidir: tahta ters dönmüşse şahlar ve vezirler yanlış karelere gelir ve öğrendiğin her açılış yanlış görünür.",
        },
      ],
    },
    {
      heading: "2. adım: Piyonları diz",
      blocks: [
        {
          type: "p",
          text: "Her oyuncunun sekiz piyonu vardır. Onları sana en yakın sıranın bir önündeki sıraya koy: Beyaz için **ikinci sıra**, Siyah için (Beyaz'ın tarafından sayarak) yedinci sıra. Piyonlar büyük taşların önünde bir duvar oluşturur.",
        },
      ],
    },
    {
      heading: "3. adım: Arka sırayı diz",
      blocks: [
        {
          type: "p",
          text: "Arka sıra iki oyuncu için de aynıdır; her köşeden içeri doğru:",
        },
        {
          type: "ol",
          items: [
            "**Kaleler** iki köşeye gider.",
            "**Atlar** kalelerin yanına gider.",
            "**Filler** atların yanına gider. Biri açık renkli, biri koyu renkli karede olur.",
            "**Vezir** ortadaki iki kareden kendi rengine uyan kareye gider. Beyaz vezir açık renkli bir karede, siyah vezir koyu renkli bir karede başlar. \"Vezir kendi renginde\" diye hatırla.",
            "**Şah** vezirin yanında kalan son boş kareye geçer.",
          ],
        },
        {
          type: "p",
          text: "Doğru dizildiğinde iki şah aynı dikey hatta karşı karşıya durur, iki vezir de öyle.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: START_POSITION },
          alt: "Satrancın başlangıç dizilişi. Beyaz 1. ve 2. yatayda: kaleler a1 ve h1'de, atlar b1 ve g1'de, filler c1 ve f1'de, vezir d1'de, şah e1'de, piyonlar 2. yatayda. Siyah aynısını 8. ve 7. yatayda yapıyor; vezir d8'de, şah e8'de.",
          caption:
            "Başlangıç dizilişi. Beyaz vezir d1'de (açık renkli kare), siyah vezir d8'de (koyu renkli kare). Şahlar e hattında karşı karşıya.",
        },
      ],
    },
    {
      heading: "Her taş nerede başlar (kopya kâğıdı)",
      blocks: [
        {
          type: "p",
          text: "Satranççılar kareleri sütun için bir harfle (Beyaz'ın solundan a'dan h'ye) ve sıra için bir sayıyla (Beyaz'ın tarafından 1'den 8'e) adlandırır. Bu sistemle diziliş şöyledir:",
        },
        {
          type: "table",
          head: ["Taş", "Her tarafta", "Beyaz başlangıcı", "Siyah başlangıcı"],
          rows: [
            ["Şah", "1", "e1", "e8"],
            ["Vezir", "1", "d1", "d8"],
            ["Kaleler", "2", "a1, h1", "a8, h8"],
            ["Filler", "2", "c1, f1", "c8, f8"],
            ["Atlar", "2", "b1, g1", "b8, g8"],
            ["Piyonlar", "8", "a2'den h2'ye", "a7'den h7'ye"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ra1", "Nb1", "Bc1", "Qd1", "Ke1", "Bf1", "Ng1", "Rh1"],
            ranks: [1],
            highlight: ["d1", "h1"],
          },
          alt: "Beyaz'ın a1'den h1'e arka sırası: kale, at, fil, vezir, şah, fil, at, kale. Vezirin karesi d1 ve h1 köşesi işaretli; ikisi de açık renkli kare.",
          caption:
            "Beyaz'ın arka sırası. Yapılacak iki kontrol: h1 (sağ köşe) açık renkli ve vezir açık renkli bir karede duruyor.",
        },
      ],
    },
    {
      heading: "Satrançta ilk kim başlar?",
      blocks: [
        {
          type: "p",
          text: "**İlk her zaman beyaz oynar.** Ondan sonra oyuncular sırayla birer hamle yapar. Dostça bir oyunda kimin beyazla oynayacağına yazı tura atarak ya da iki eline birer piyon saklayıp seçtirerek karar verebilir, bir sonraki oyunda renkleri değişebilirsiniz. Turnuvalarda buna düzenleyiciler karar verir ve herkesin beyazla adil sayıda oyun oynamasına çalışır.",
        },
        {
          type: "p",
          text: "İlk oynamak küçük bir avantajdır; oyuncuların bir dizi oyunda renk değiştirmesinin nedeni budur.",
        },
      ],
    },
    {
      heading: "Kaç kare ve kaç taş var?",
      blocks: [
        {
          type: "ul",
          items: [
            "**64 kare:** 8'li 8 sıra; 32 açık, 32 koyu.",
            "**32 taş:** her oyuncuya 16; 1 şah, 1 vezir, 2 kale, 2 fil, 2 at ve 8 piyon.",
            "**204 kare**, sorunun bulmaca sürümünün cevabıdır. Tahtada bulabileceğin her boyuttaki kareyi sayarsan (1×1 boyutunda 64, 2×2 boyutunda 49 ve böyle tek 8×8'e kadar) 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204 eder.",
          ],
        },
      ],
    },
    {
      heading: "Hızlı diziliş kontrol listesi",
      blocks: [
        {
          type: "ul",
          items: [
            "Sağ köşende açık renkli kare.",
            "Piyonlar ikinci sırada.",
            "Her köşeden içeri doğru kale, at, fil.",
            "Vezir kendi renginde, şah yanında.",
            "Şah şaha, vezir vezire bakıyor.",
            "Sıra beyazda.",
          ],
        },
        {
          type: "p",
          text: "Taşlar yerine oturunca sıradaki adım [satranç taşlarının nasıl hareket ettiğini](/tr/rehberler/satranc-taslari-nasil-hareket-eder/) öğrenmek. Sadece oynamak istiyorsan GameLake tahtayı senin için dizer; kaplumbağa Hops'a karşı Kolay, Orta ya da Zor seviyede oyun başlatabilir ya da aynı ekranda bir arkadaşınla oynayabilirsin.",
        },
      ],
    },
  ],
  faq: [
    [
      "Satranç tahtası hangi yöne konur?",
      "Her oyuncunun sağ alt köşesinde açık renkli bir kare olacak şekilde çevir. Kural: \"beyaz kare sağda\".",
    ],
    [
      "Vezir şahın solunda mı sağında mı durur?",
      "Rengine bağlı. Vezir her zaman kendi rengindeki karede başlar: beyaz vezir açık renkli d1 karesinde, Beyaz'ın gözünden şahın solunda; siyah vezir koyu renkli d8 karesinde, Siyah'ın gözünden şahın sağında.",
    ],
    [
      "Satrançta ilk kim başlar, siyah mı beyaz mı?",
      "İlk her zaman beyaz oynar. Oyuncular genellikle her oyundan sonra renk değiştirir.",
    ],
    [
      "Satranç tahtasında kaç kare var?",
      "64 kare; 32 açık, 32 koyu. Her boyuttaki kareleri (2×2, 3×3 ve devamı) sayarsan 204 kare vardır.",
    ],
    [
      "Satrançta kaç taş vardır?",
      "Toplam 32, oyuncu başına 16: 8 piyon, 2 kale, 2 at, 2 fil, 1 vezir ve 1 şah.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
