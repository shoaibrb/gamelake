import type { TranslatedArticle } from "../types";

const BOARD = [
  "KILIÇ", "PEYNİR", "KİVİ", "SAAT",
  "ZEYTİN", "PALYAÇO", "KUŞAK", "MANGO",
  "SUCUK", "KİRAZ", "YILDIZ", "FİLE",
  "LİMON", "SİMİT", "KAYISI", "JAPON",
];

const article: TranslatedArticle = {
  source: "how-to-play-word-groups",
  slug: "kelime-gruplari-nasil-oynanir",
  game: "groups",
  title: "Kelime Grupları Nasıl Oynanır? Bağlantı Oyunu Kuralları",
  seoTitle: "Kelime Grupları Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Kelime bağlantı oyunu nasıl oynanır: 16 kelime, dört gizli grup ve dört hata hakkı. Kurallar, renkler ve çözülmüş bir örnek.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Kelime gruplama oyununda **16 kelime, dörder kelimelik dört grubu saklar**. Ortak bir yanı olduğunu düşündüğün dört kelimeyi seç ve kontrol et: doğruysa renkli bir grup olarak birleşirler; yanlışsa **dört hata hakkından** birini kaybedersin. Kazanmak için hata hakların bitmeden dört grubu da bul. Bazı kelimeler birden fazla gruba uyar gibi görünür; işin püf noktası gerçekte hangisine ait olduklarını bulmaktır.",
  sections: [
    {
      heading: "Tahta",
      blocks: [
        {
          type: "p",
          text: "Her oyun, 4 × 4'lük bir ızgarada karışık sırayla on altı kelimeyle başlar. Aralarında tam olarak **dörder kelimelik dört grup** saklıdır. Bir grup basit bir kategori (meyveler), bir tanım (kahvaltıda yenir), bir boşluğu dolduran kelimeler (___ BALIĞI) ya da bir kelime oyunu (içinde hayvan saklı kelimeler) olabilir. Oyun New York Times'ın Connections'ı ile popüler oldu; GameLake'teki [Kelime Grupları](/tr/oyunlar/kelime-gruplari/) bizim kendi sürümümüz ve tahtaları altı dilde yazılıyor.",
        },
        {
          type: "diagram",
          diagram: { kind: "groups", words: BOARD, mistakes: 0 },
          alt: "4'e 4 kelime kartından oluşan bir tahta: KILIÇ, PEYNİR, KİVİ, SAAT, ZEYTİN, PALYAÇO, KUŞAK, MANGO, SUCUK, KİRAZ, YILDIZ, FİLE, LİMON, SİMİT, KAYISI, JAPON. Altında dört yeşil nilüfer: dört hata hakkı kaldı.",
          caption: "On altı kelime, dört grup. Alttaki nilüferler dört hata hakkın.",
        },
      ],
    },
    {
      heading: "Nasıl oynanır?",
      blocks: [
        {
          type: "ol",
          items: [
            "On altı kelimeye göz gezdir ve ortak bir yanı varmış gibi görünen dört kelime ara.",
            "**Dört kelimeye dokun**, sonra **Kontrol et**'e bas.",
            "Dördü de birbirine aitse, grubun adını taşıyan **renkli bir şerit** olur ve tahtadan çıkarlar.",
            "Değilse **dört hata hakkından** birini kaybedersin. Dört kelimenden üçü doğruysa oyun haber verir: **Bir tane kaldı!**",
            "Dört grubu da bulana (kazanırsın) ya da hata hakların bitene kadar (tur biter ve cevaplar gösterilir) devam et.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["PEYNİR", "KİVİ", "SAAT", "ZEYTİN", "KUŞAK", "MANGO", "SUCUK", "KİRAZ", "FİLE", "LİMON", "SİMİT", "KAYISI"],
            solved: [{ name: "___ BALIĞI", level: 3, words: ["KILIÇ", "PALYAÇO", "YILDIZ", "JAPON"] }],
            picked: ["KİVİ", "MANGO", "KİRAZ", "LİMON"],
            mistakes: 0,
          },
          alt: "Bir grup bulunduktan sonra tahta: KILIÇ, PALYAÇO, YILDIZ, JAPON içeren turuncu ___ BALIĞI şeridi. Altında on iki kelime kaldı; KİVİ, MANGO, KİRAZ ve LİMON yeşille seçili.",
          caption: "KILIÇ BALIĞI, PALYAÇO BALIĞI, YILDIZ BALIĞI, JAPON BALIĞI: bulundu. Şimdi dört meyve seçili, ama ZEYTİN ve KAYISI da meyve…",
        },
      ],
    },
    {
      heading: "Dört renk",
      blocks: [
        {
          type: "p",
          text: "Grupların dört zorluk seviyesi ve her birinin kendi rengi vardır. GameLake'te şöyle:",
        },
        {
          type: "table",
          head: ["Renk", "Seviye", "Örnek"],
          rows: [
            ["Limon yeşili", "Basit kategori", "Meyveler: KİVİ, MANGO, KİRAZ, LİMON"],
            ["Turkuaz", "Bir özelliği ya da yeri olan", "Kahvaltıda: PEYNİR, SUCUK, SİMİT, ZEYTİN"],
            ["Turuncu", "Boşluğu doldur", "___ BALIĞI: KILIÇ, PALYAÇO, YILDIZ, JAPON"],
            ["Mor", "Kelime oyunu", "İçinde hayvan saklı: SAAT, KUŞAK, FİLE, KAYISI"],
          ],
          caption: "Örnek tahtanın cevapları.",
        },
        {
          type: "p",
          text: "Kolay tahtalar ilk iki seviyeyi kullanır, orta tahtalarda her seviyeden bir grup vardır, zor tahtalar ise turuncu ve mor gruplara dayanır.",
        },
      ],
    },
    {
      heading: "Tuzaklar: iki yere uyan kelimeler",
      blocks: [
        {
          type: "p",
          text: "Oyunu zorlaştıran şey, bazı kelimelerin **birden fazla gruba uymasıdır**. Örnekte altı meyve var (KİVİ, MANGO, KİRAZ, LİMON, ZEYTİN ve KAYISI), ama meyve grubunu sadece dördü oluşturabilir. ZEYTİN kahvaltının olmazsa olmazıdır ve o grubun ona ihtiyacı var: o olmadan kahvaltıda sadece üç şey kalır. KAYISI'nın içinde bir AYI saklı ve saklı hayvanlar grubu da ona muhtaç. Yani meyveler diğer dördü.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["PEYNİR", "SAAT", "ZEYTİN", "KUŞAK", "SUCUK", "FİLE", "SİMİT", "KAYISI"],
            solved: [
              { name: "___ BALIĞI", level: 3, words: ["KILIÇ", "PALYAÇO", "YILDIZ", "JAPON"] },
              { name: "Meyveler", level: 1, words: ["KİVİ", "MANGO", "KİRAZ", "LİMON"] },
            ],
            warn: ["ZEYTİN", "KAYISI"],
            mistakes: 0,
          },
          alt: "Çözülmüş iki grup: turuncu ___ BALIĞI ve yeşil Meyveler. Sekiz kelime kaldı: PEYNİR, SAAT, ZEYTİN, KUŞAK, SUCUK, FİLE, SİMİT, KAYISI; ZEYTİN ve KAYISI turuncuyla işaretli.",
          caption: "Tuzaklar ZEYTİN ve KAYISI'ydı. ZEYTİN; PEYNİR, SUCUK ve SİMİT ile gider, KAYISI ise SAAT, KUŞAK ve FİLE ile: AYI, AT, KUŞ, FİL.",
        },
        {
          type: "p",
          text: "GameLake'teki her tahta, on altı kelimeyi dört gruba ayırmanın **tek bir** yolu olacak şekilde denetlenir; dikkatle düşünürsen cevabı kontrol etmeden önce her zaman kanıtlayabilirsin.",
        },
      ],
    },
    {
      heading: "Takıldığında yardım",
      blocks: [
        {
          type: "ul",
          items: [
            "**Karıştır** kelimelerin yerini değiştirir. Yeni bir diziliş, çoğu zaman görmediğin bir bağlantıyı gösterir.",
            "**Öğret**'e basınca Hops sana kalan en kolay grubu söyler ve kelimelerinden birini verir.",
            "**Günlük** tahta herkes için aynıdır; sonucunu hiçbir şey ele vermeden renkli kareler olarak paylaşabilirsin.",
            "Bir arkadaşına bağlantı göndererek aynı tahtada **yarış**.",
          ],
        },
        {
          type: "p",
          text: "Daha zor tahtaları çözen teknikler için [Kelime Grupları taktikleri](/tr/rehberler/kelime-gruplari-taktikleri/) rehberimizi oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Kelime Grupları'nda kaç hata yapabilirsin?",
      "Dört. Her yanlış deneme bir nilüfere mal olur ve nilüferler bitince tur biter.",
    ],
    [
      "«Bir tane kaldı!» ne demek?",
      "Seçtiğin dört kelimeden üçünün aynı gruptan olduğu anlamına gelir. Bir kelimeyi değiştirip yeniden dene.",
    ],
    [
      "Bir kelime iki grupta olabilir mi?",
      "İki gruba uyar gibi görünebilir, ama çözümde sadece birine aittir. Bu kelimeler tuzaklardır.",
    ],
    [
      "Renkler ne anlama geliyor?",
      "Zorluğu gösterir: limon yeşili basit bir kategori, turkuaz bir özellik ya da yer, turuncu boşluk doldurma, mor ise bir kelime oyunudur.",
    ],
    [
      "Günlük bir Kelime Grupları tahtası var mı?",
      "Evet. Her gün herkes için aynı olan yeni bir tahta çıkar ve sonucunu cevapları ele vermeden paylaşabilirsin.",
    ],
  ],
  related: ["word-groups-strategy", "how-to-unscramble-words", "best-starting-words", "how-to-do-a-crossword-puzzle"],
};

export default article;
