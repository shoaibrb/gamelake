import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-minesweeper",
  slug: "mayin-tarlasi-nasil-kazanilir",
  game: "minesweeper",
  title: "Mayın Tarlası Nasıl Kazanılır? Desenler, Bayrak ve Akor",
  seoTitle: "Mayın Tarlası Nasıl Kazanılır? Taktikler | GameLake",
  description:
    "Sayıları oku, 1-1, 1-2, 1-2-1 ve 1-2-2-1 desenlerini öğren, hızlanmak için bayrak ve akor kullan ve bir tahminin ne zaman gerçekten zorunlu olduğunu bil.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Mayın Tarlası büyük ölçüde mantıktır. Her sayı o kareye kaç mayının değdiğini söyler, bu yüzden komşu sayıları karşılaştırarak mayın **olmak zorunda** olan ya da güvenli **olmak zorunda** olan kareleri bul. Yaygın desenleri (1-1, 1-2, 1-2-1, 1-2-2-1) öğren, emin olduğun mayınlara bayrak koy ve güvenli kareleri hızla açmak için **akor** yap (tamamlanmış bir sayıya tıkla).",
  sections: [
    {
      heading: "Sayıları okumak",
      blocks: [
        {
          type: "p",
          text: "Bir sayı, çaprazlar dahil **çevresindeki sekiz karedeki** mayınları sayar. Mayın Tarlası'ndaki her çıkarım, bir sayıyla ilgili iki basit sorudan gelir:",
        },
        {
          type: "ul",
          items: [
            "**Değeri kadar kapalı komşusu mu var?** O zaman hepsi mayındır. Yanında yalnızca bir kapalı kare olan 1, mayınını bulmuştur.",
            "**Zaten değeri kadar bayrağı mı var?** O zaman diğer bütün kapalı komşuları güvenlidir.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["M1.", "11.", "..."],
            focus: ["0,1"],
          },
          alt: "Tahtanın 3'e 3'lük bir köşesi. Sol üst kare kapalı, diğer bütün kareler açık. Yanındaki 1'in tek kapalı komşusu o, yani o kare mayın.",
          caption:
            "Halkalı 1 yalnızca tek bir kapalı kareye değiyor, yani o kare mayın.",
        },
        {
          type: "p",
          text: "Desenler, bu iki sorunun yan yana iki ya da üç sayıya uygulanmış kısa yollarıdır. Çizimlerde turuncu dikenli işaretler mayın olduğu kanıtlanmış kareleri, yeşil tikler ise güvenli olduğu kanıtlanmış kareleri gösterir.",
        },
      ],
    },
    {
      heading: "1-1 deseni: duvardan başla",
      blocks: [
        {
          type: "p",
          text: "Bir sayı dizisi kapalı karelerden oluşan bir çizgi boyunca uzanıyorsa ve ilk sayı **tahtanın kenarına** dayanıyorsa ilk iki sayıya bak. İkisi de 1 ise, ilk 1'in mayını iki karesinden birindedir ve bu iki kare ikinci 1'e de değer. Bu, ikinci 1'i tüketir, yani **sıradaki üçüncü kare güvenlidir**.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["####", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Tahtanın sol ve sağ kenarları arasında, dört 1'in üstünde dört kapalı kare ve altta açık su.",
              caption: "İki duvar arasında bir sıra 1.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["MSSM", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Aynı sıra çözülmüş: sol duvardan bakınca üçüncü kapalı kare, sağ duvardan bakınca ikinci kapalı kare güvenli; yani mayınlar iki uçtaki karelerde.",
              caption:
                "Her iki duvardan 1-1: ortadaki ikisi güvenli, yani uçlar mayın.",
            },
          ],
        },
      ],
    },
    {
      heading: "1-2 deseni: 2'nin uzaktaki karesi mayındır",
      blocks: [
        {
          type: "p",
          text: "Kapalı karelerden oluşan bir çizgi boyunca bir 1 ile bir 2 yan yana duruyorsa, 2 (uzak taraftaki) 1'in değmediği bir kareye değer. 1, paylaştıkları karelerde en fazla bir mayına izin verir, bu yüzden 2'nin öbür mayını o **uzaktaki karede** olmak zorundadır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["###M#", "11211", "....."],
            focus: ["1,1", "1,2"],
          },
          alt: "1, 1, 2, 1, 1 sayılarının üstünde kapalı kareler. Halkalı ikili, ikinci 1 ile 2. 2'nin sağ üstündeki, 1'in değmediği kapalı kare mayın olarak işaretli.",
          caption:
            "Halkalı 1-2'yi oku: 1, 2 ile iki kareyi paylaşıyor, yani 2'nin üçüncü karesi mayın.",
        },
      ],
    },
    {
      heading: "1-2-1 deseni: mayınlar 1'lerin yanında",
      blocks: [
        {
          type: "p",
          text: "En ünlü desen budur. Düz bir kapalı kare çizgisi boyunca 1-2-1 her zaman şu demektir: **mayınlar 1'lerin yanında, 2'nin yanı güvenli.** Bunu iki taraftan 1-2 kuralıyla kontrol edebilirsin: her 1-2 ikilisi, 2'nin uzak tarafına bir mayın koymayı zorunlu kılar.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["#####", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "1, 1, 2, 1, 1 sayılarının üstünde beş kapalı kare. Ortadaki 1-2-1 halkalı.",
              caption: "Kapalı karelerden bir duvar boyunca 1-2-1.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["SMSMS", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Çözülmüş: 1-2-1'deki her 1'in üstündeki kareler mayın, 2'nin üstündeki kare güvenli, dıştaki kareler de güvenli.",
              caption:
                "Çözüldü: mayınlar 1'lerin üstünde, 2'nin üstündeki kare güvenli.",
            },
          ],
        },
      ],
    },
    {
      heading: "1-2-2-1 deseni: mayınlar 2'lerin yanında",
      blocks: [
        {
          type: "p",
          text: "Bir kare uzat, cevap tersine döner: düz bir çizgi boyunca **1-2-2-1, iki mayını 2'lerin yanına koyar** ve 1'lerin yanındaki kareler güvenlidir. Bu da yine her uçtan birer olmak üzere iki 1-2 okumasıdır.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["########", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "1, 1, 1, 2, 2, 1, 1, 1 sayılarının üstünde sekiz kapalı kareden oluşan bir sıra; ortadaki 1-2-2-1 halkalı.",
              caption: "Daha uzun bir sıranın ortasında 1-2-2-1.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["##SMMS##", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Çözülmüş: 2'lerin üstündeki iki kare mayın, iki yanlarındaki 1'lerin üstündeki kareler güvenli.",
              caption: "Çözüldü: mayınlar 2'lerin üstünde, 1'lerin üstü güvenli.",
            },
          ],
        },
      ],
    },
    {
      heading: "Bayrak koymak ve akor",
      blocks: [
        {
          type: "p",
          text: "**Bayrak koymak**, mayın olduğundan emin olduğun bir kareyi işaretler. Bilgisayarda bu genellikle sağ tıktır; GameLake'te bir kareye basılı da tutabilir ya da mod düğmesini Bayrak'a alabilirsin. Bayraklar zorunlu değildir (her mayına bayrak koyarak değil, her güvenli kareyi açarak kazanırsın), ama bir sonraki adımı mümkün kılarlar.",
        },
        {
          type: "p",
          text: "**Akor** (İngilizcede chording), bir sayının kalan bütün komşularını tek seferde açar. Bir sayının çevresinde değeri kadar bayrak varsa ona tıkla (GameLake'te dokun), çevresindeki diğer bütün kapalı kareler açılır. Hızlı oyuncular tahtayı böyle temizler, ama bu bayraklarına tamamen güvenmek demektir: tek bir yanlış bayrak ve akor bir mayını açar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["FSF", "S2S", "SSS"],
            focus: ["1,1"],
          },
          alt: "Sekiz kapalı kareyle çevrili bir 2; ikisine bayrak konmuş. 2'nin zaten iki bayrağı olduğu için diğer altı kare güvenli ve tikle işaretli.",
          caption:
            "2'nin iki bayrağı tamam, yani ona dokunmak diğer altı kareyi bir anda açar.",
        },
      ],
    },
    {
      heading: "Mayın Tarlası şans mı? Tahmin gerçekten ne zaman gerekir",
      blocks: [
        {
          type: "p",
          text: "Klasik Mayın Tarlası'nda çoğunlukla hayır, ama bazen evet. Tahta rastgele oluşturulur ve ara sıra sayılar bir mayının nerede olduğunu söyleyemez. Klasik örnek, bütün sayıları ortak olan ve aralarında bir mayın bulunan iki kapalı karedir: gerçek bir 50/50. Hiçbir mantık onları ayıramaz.",
        },
        {
          type: "p",
          text: "Bir tahmini kabullenmeden önce gerçekten tahmin olduğundan emin ol:",
        },
        {
          type: "ol",
          items: [
            "Yalnızca baktığın sayıyı değil, sınırdaki her sayıyı kontrol et. Başka bir yerdeki çıkarım çoğu zaman dolanıp buraya ulaşır.",
            "**Mayın sayacını** kullan. Sona doğru kalan mayın sayısı, sayıların tek başına çözemediği bir bölgeyi netleştirebilir.",
            "Tahmin etmek zorundaysan geç değil erken tahmin et ve güvenli çıkarsa en çok bilgiyi açacak kareyi seç.",
          ],
        },
        {
          type: "p",
          text: "GameLake'te asla tahmin etmen gerekmez. Her tahta ilk dokunuşundan itibaren mantıkla çözülebilecek şekilde oluşturulur, yani takıldıysan bulunacak bir çıkarım mutlaka vardır. **Öğret**'e dokun, kaplumbağa Hops okunacak sayıları ve onların karar verdiği kareleri yakar ve nedenini sade bir dille açıklar. Ayrıca oyun başına bir kez seni kurtaran bir can simidin de var.",
        },
      ],
    },
    {
      heading: "Her tahta için bir rutin",
      blocks: [
        {
          type: "ol",
          items: [
            "Tahtanın ortasından aç; GameLake'te ilk dokunuş her zaman güvenlidir ve genellikle bir alan açar.",
            "Açık suyun kenarlarında dolaş, tek kapalı komşusu olan 1'leri ara.",
            "Emin olduklarına bayrak koy, sonra tamamlanmış sayılarla akor yap.",
            "Düz sınırlarda 1-1, 1-2, 1-2-1 ve 1-2-2-1 ara. [Mayın Tarlası desenleri](/tr/rehberler/mayin-tarlasi-desenleri/) sayfamız, bayrakların arkasına gizlenmiş desenler dahil daha fazlasını gösteriyor.",
            "Hâlâ takıldın mı? Komşu iki sayıyı karşılaştır ve hangi karelere yalnızca birinin değdiğini sor. Her desenin altında yatan budur.",
          ],
        },
        {
          type: "p",
          text: "Bütün kuralları ve oyunun nereden geldiğinin hikâyesini mi istiyorsun? [Mayın Tarlası kuralları ve tarihi](/tr/rehberler/mayin-tarlasi-kurallari-ve-tarihi/) rehberini oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mayın Tarlası şansa mı dayanır?",
      "Çoğunlukla mantığa. Klasik rastgele tahtalar bazen 50/50 bir tahmini zorunlu kılar, ama oyunun büyük kısmı çıkarımdır. GameLake tahtaları hiçbir zaman tahmin gerektirmez.",
    ],
    [
      "Mayın Tarlası'nda bayrak nasıl konur?",
      "Bilgisayarda kareye sağ tıkla. GameLake'te bir kareye basılı da tutabilir ya da mod düğmesini Bayrak'a alıp dokunabilirsin.",
    ],
    [
      "Mayın Tarlası'nda 1-2-1 ne demek?",
      "Düz bir kapalı kare çizgisi boyunca mayınlar iki 1'in yanındadır ve 2'nin yanındaki kare güvenlidir.",
    ],
    [
      "Mayın Tarlası'nda akor nedir?",
      "Çevresinde doğru sayıda bayrak olan bir sayıya tıklamak; bu, diğer bütün komşularını bir anda açar.",
    ],
    [
      "Kazanmak için her mayına bayrak koymak gerekir mi?",
      "Hayır. Mayın olmayan her kareyi açarak kazanırsın. Bayraklar yalnızca takip etmene yardım eder ve akor yapmanı sağlar.",
    ],
  ],
  related: [
    "minesweeper-patterns",
    "minesweeper-rules-and-history",
    "sudoku-when-stuck",
  ],
};

export default article;
