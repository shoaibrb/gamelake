import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-strategy",
  slug: "burraco-nasil-kazanilir",
  game: "burraco",
  title: "Burraco Nasıl Kazanılır? Strateji İpuçları",
  seoTitle: "Burraco Nasıl Kazanılır? 7 Strateji İpucu | GameLake",
  description:
    "Burraco'da kazanma yolları: atılanlar yığını ne zaman alınır, temiz burraco nasıl yapılır, pozzetto ne zaman alınır, ne atılır ve eli ilk nasıl bitirirsin.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Burraco'da kazanmak için erken bir temiz burraco yap, bir seriyi uzatıyorsa atılanlar yığınını al ve el bitmeden pozzettonu al.** Temiz burraco 200 eder, kirlinin iki katı. Jokerleri ve 2'leri başka türlü dolduramayacağın boşluklara sakla, Hops'a yaramayan kartları at ve eli bitirmeden önce yüksek kartları aç.",
  sections: [
    {
      heading: "1. Temiz burraco hedefle",
      blocks: [
        {
          type: "p",
          text: "Temiz burraco (joker kart yok) **+200**, kirli burraco +100 puan verir. Tek renkten bir ardışık seri başlat ve doğal kartlarla uzat. Joker kartı yalnızca bekleyemeyeceğin bir boşluğu doldurmak için kullan; zaten 6 kartlık bir ardışık seriye joker kart koymadan önce iki kez düşün.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["5♠", "6♠", "7♠", "8♠", "9♠", "10♠", "J♠"],
              },
            ],
          },
          alt: "Maça beşten vale kadar yedi kartlık ardışık seri.",
          caption: "Yedi doğal maça: temiz bir burraco.",
        },
      ],
    },
    {
      heading: "2. Yığını değdiğinde al",
      blocks: [
        {
          type: "p",
          text: "Büyük bir atılanlar yığını ekstra kart ve ekstra puan demektir. Üstteki kart elindeki bir **seriyi uzatıyorsa** ya da elinden iki kartla yeni bir seri tamamlıyorsa yığını al. Sana yalnızca tek bir işe yaramaz kart verecek küçük yığınlarda dikkatli ol.",
        },
        {
          type: "tip",
          text: "Hops genellikle üstteki kart serilerinden birine uyuyorsa yığını alır. Onun serilerine uyan kartları atma.",
        },
      ],
    },
    {
      heading: "3. Hops'a yarayacak kartı atma",
      blocks: [
        {
          type: "p",
          text: "Atmadan önce onun tarafındaki serilere bak. Birini uzatan kart ona hediyedir. Masadaki hiçbir şeye uymayan ve elinde eşi olmayan bir kart at. Zorunda kalmadıkça asla joker kart atma: bir seriyi elinden verirsin.",
        },
      ],
    },
    {
      heading: "4. Pozzettonu erken al",
      blocks: [
        {
          type: "p",
          text: "Elini bir kez boşaltmak sana 11 yeni kart verir. Bunu elin bitmek üzereyken değil, **önce** yap: el biter ve pozzettonu hiç almadıysan **100 puan kaybedersin**. Ayrıca burraco için daha fazla malzeme sağlar.",
        },
      ],
    },
    {
      heading: "5. Eli nasıl bitireceğini planla",
      blocks: [
        {
          type: "p",
          text: "Masada bir burraco ve alınmış pozzetto gerekir. Elindeki kartları say: burraco masadaysa biri hariç hepsini açabilir, son kartı atarak **+100** ile bitirebilirsin. Burracon yoksa elinde en az iki kart tut.",
        },
      ],
    },
    {
      heading: "6. Yüksek kartlardan kurtul",
      blocks: [
        {
          type: "p",
          text: "Elinde kalan her kart değeri kadar aleyhine sayılır: joker 30, 2 yirmi, As on beş puan götürür. Rakip bitirmeye yakın görünüyorsa önce As'ları, jokerleri ve resimli kartları aç, küçük seriler olsa bile.",
        },
      ],
    },
    {
      heading: "7. Öğret'i kullan",
      blocks: [
        {
          type: "p",
          text: "[Burraco](/tr/oyunlar/burraco/) oyununda Hops'a karşı Zor seviyede alıştırma yap ve **Öğret**'e basarak çekip çekmeyeceğini ya da yığını alıp almayacağını, hangi kartları açacağını ve neyi atacağını tek satırlık nedeniyle gör. Kurallara yeni misin? [Burraco nasıl oynanır](/tr/rehberler/burraco-nasil-oynanir/) ve [Burraco puan hesabı](/tr/rehberler/burraco-puan-hesabi/) rehberleriyle başla.",
        },
      ],
    },
  ],
  faq: [
    [
      "Burraco'da nasıl kazanırım?",
      "Temiz bir burraco yap, pozzettonu erken al, bir seriyi uzatan atılanlar yığınını al ve rakibinden önce eli bitir.",
    ],
    [
      "Atılanlar yığınını ne zaman almalıyım?",
      "Üstteki kart mevcut bir seriye uyuyorsa ya da yeni bir seri tamamlıyorsa, özellikle yığın büyükse.",
    ],
    [
      "Jokerleri ve 2'leri erken kullanmalı mıyım?",
      "Genellikle hayır. Doğal kartlarla dolduramayacağın boşluklara sakla ki burracon temiz kalsın.",
    ],
    [
      "Hangi kartları atmalıyım?",
      "Elindeki hiçbir şeye ve rakibin serilerine uymayan kartları. Joker kart atmaktan kaçın.",
    ],
    [
      "Eli hızlı bitirmeye değer mi?",
      "Evet, burracon varsa: bitirmek +100 getirir ve rakibini elinde aleyhine sayılan kartlarla bırakır.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-rules", "burraco-scoring"],
};

export default article;
