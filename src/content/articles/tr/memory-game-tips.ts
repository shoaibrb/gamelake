import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "memory-game-tips",
  slug: "hafiza-oyunu-ipuclari",
  game: "memory",
  title: "Hafıza Oyunu İpuçları: Eşleştirmede Nasıl Kazanılır",
  seoTitle: "Hafıza Oyunu İpuçları | GameLake",
  description: "Çocuklar ve yetişkinler için hafıza oyunu ipuçları: kartların yerini nasıl hatırlarsın, önce hangi kartı çevirmeli ve eşleştirmede kazandıran taktikler.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Hafıza oyununda kazanmak için her turda **önce yeni bir kart çevir**, böylece her zaman bir şey öğrenirsin; ancak sonra daha önce gördüğün bir karta git. **Tahtayı sırayla tara** (sıra sıra), **her resmi yeriyle birlikte kendine söyle** (\"palmiye, sol üst\") ve **rakibinin her turunu izle**: onun çevirdiği kartlar sana bedava bilgidir.",
  sections: [
    {
      heading: "1. Önce yeni kart, sonra bildiğin",
      blocks: [
        { type: "p", text: "Bu basit sıra her şeyden çok oyun kazandırır. **Henüz görmediğin bir kartı çevir.** Eşi daha önce gördüğün bir kartsa onu aç: çift tamam. Değilse bir resmin daha yerini öğrenmiş olursun." },
        {
          type: "diagram",
          diagram: { kind: "memory", cells: [["?", "?", "?", "?"], ["3", "?", "?", "?"], ["?", "?", "3", "?"]], ring: ["2,2"], warn: [] },
          alt: "12 kartlık bir hafıza oyunu tahtası. Orta sıranın solundaki incir kartı daha önce görülmüş; alt sırada yeni çevrilen kart da bir incir ve altın sarısıyla işaretli.",
          caption: "Yeni kart bir incir ve öteki inciri önceki bir turdan hatırlıyorsun: git çifti al.",
        },
        { type: "p", text: "Neden tersi değil? Önce bildiğin bir kartı çevirip sonra tahmin edersen, tahmin tutmadığında neredeyse hiçbir şey öğrenmezsin." },
      ],
    },
    {
      heading: "2. Sırayla ilerle",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bir köşeden başla** ve yeni kartları sıra sıra çevir. Düzenli yerler, dağınık olanlardan çok daha kolay hatırlanır.",
            "**Büyük tahtaları** kafanda bölgelere ayır: üst yarı ve alt yarı ya da dört köşe.",
            "Turlar arasında **gözün tahtada olsun**, skorda değil.",
          ],
        },
      ],
    },
    {
      heading: "3. Gördüğüne isim ver",
      blocks: [{ type: "p", text: "İçinden bile olsa söylemek ikinci bir hafıza türünü devreye sokar. Her karta **bir resim ve bir yer** ver: \"çaydanlık, köşe\", \"palmiye, ikinci sıra\". En iyi komik bağlantılar akılda kalır: \"fener palmiyeye asılmış\"." }],
    },
    {
      heading: "4. Rakibinin turlarından yararlan",
      blocks: [
        { type: "p", text: "Başkasının çevirdiği her kart, senin bir turuna mal olmayan bilgidir. Rakibinin turlarına tam dikkat ver, özellikle ıskaladığında: sana bedavaya iki yer göstermiştir." },
        { type: "tip", text: "İyi biriyle oynuyorsan oyunun sonlarında eşini bulamayacağın yeni bir kart çevirme: ona hazır bir çift bırakabilirsin." },
      ],
    },
    {
      heading: "Çocuklar ve yetişkinler için ipuçları",
      blocks: [
        {
          type: "table",
          head: ["Çocuklar için", "Yetişkinler için"],
          rows: [
            ["6 çiftle başla, geliştikçe ekle", "18 çift ya da daha fazlasıyla oyna"],
            ["Resimleri birlikte yüksek sesle söyleyin", "Yer ve hikâye bağlantıları kullan"],
            ["Yalnızca çiftleri değil, hatırlamayı da kutla", "Turlarını say ve rekorunu geç"],
            ["Kısa oyunlar, birkaç kez", "Günün tahtasını dene, arkadaşlarınla karşılaştır"],
          ],
        },
        { type: "p", text: "Hafıza oyunları yetişkinler için de zihni canlı tutmanın eğlenceli bir yoludur. Günde birkaç dakika yeter; tek başına oynayarak gelişimini tur tur izleyebilirsin." },
        { type: "tip", text: "[GameLake Hafıza Oyunu](/tr/oyunlar/hafiza-oyunu/)'nda Öğret, daha önce gördüğün bir çifti gösterir ya da sıradaki kartı söyler; Zor seviyedeki Hops ise hiçbir kartı unutmaz. Yeni misin? [Hafıza oyunu nasıl oynanır](/tr/rehberler/hafiza-oyunu-nasil-oynanir/) ile başla." },
      ],
    },
  ],
  faq: [
    ["Hafıza oyununun hilesi nedir?", "Önce görmediğin bir kartı çevirmek. Eşini hatırlıyorsan çifti al; hatırlamıyorsan yeni bir yer öğrenmiş olursun. Sonra tahtayı sırayla tara ve her resmi yeriyle adlandır."],
    ["Hafıza oyunlarında nasıl gelişilir?", "Her seferinde birkaç çift daha ekleyerek düzenli oyna, sıra sıra ilerle, resimleri ve yerlerini kendine söyle ve gelişimini görmek için turlarını say."],
    ["Hafıza oyununda iyi bir skor kaç?", "Tek başına 12 çiftle 20 turdan az çok iyi, 16'dan az mükemmeldir. 18 çiftle 30 turdan az güçlü bir sonuçtur."],
    ["Hafıza oyunları yetişkinlere iyi gelir mi?", "Evet. Dikkat ve kısa süreli belleği çalıştırmanın hızlı ve rahatlatıcı bir yoludur; tek başına oynarken geçmen gereken bir skorun olur."],
    ["Hafıza oyununda önce hangi kart çevrilmeli?", "Görmediğin bir kart. Önce bildiğin bir kartı çevirip ikinciyi tahmin etmek genelde daha az şey öğretir."],
  ],
  related: ["how-to-play-memory-card-game", "hard-hangman-words", "word-ladder-tips"],
};

export default article;
