import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-set-up-solitaire",
  slug: "solitaire-nasil-dizilir",
  game: "solitaire",
  title: "Solitaire Nasıl Dizilir? Gerçek Kartlarla Kurulum",
  seoTitle: "Solitaire Nasıl Dizilir? Kartlarla Kurulum | GameLake",
  description:
    "Klasik Solitaire'i gerçek bir desteyle dağıt: 7 sütun, 28 kart, üstteki kartlar açık, destede 24 kart. Diziliş çizimi ve kurallarla adım adım.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Standart 52'lik bir desteyi karıştır ve soldan sağa **yedi sütun** dağıt: ilk sütuna 1 kart, ikinciye 2 ve sonuncuya 7 olacak şekilde, toplam **28 kart**. Her sütunun yalnızca en üstteki kartı açıktır. Kalan **24 kart** kapalı olarak deste olur ve sütunların üstünde dört temel deste için yer bırakırsın.",
  sections: [
    {
      heading: "Neye ihtiyacın var",
      blocks: [
        {
          type: "p",
          text: "Genellikle Solitaire denen oyun, çoğu kişinin bilgisayardan tanıdığı **Klondike**'tır (kartlarla tek başına oynandığı için halk arasında iskambil falı da denir). Jokerleri çıkarılmış standart bir 52'lik desteye ve yedi kartlık bir sıra ile onun üstünde bir sıra daha sığacak bir masaya ihtiyacın var. Hepsi bu.",
        },
      ],
    },
    {
      heading: "Solitaire adım adım nasıl dağıtılır",
      blocks: [
        {
          type: "ol",
          items: [
            "Desteyi iyice **karıştır**. Biten bir oyundan sonra kartlar türlerine göre sıralı kalır, bu yüzden birkaç kez güzelce karıştır.",
            "**İlk tur:** soldaki ilk sütunu başlatmak için bir kartı **açık** koy. Sonra sağındaki altı yerin her birine birer kart **kapalı** dağıt. Artık birer kartlık yedi sütunun var.",
            "**İkinci tur:** ilk sütunu atla. İkinci sütunun üstüne bir kart **açık**, üçüncüden yedinciye kadar her sütuna birer kart **kapalı** dağıt.",
            "**Devam et:** her tur bir sütun daha sağdan başlar; ilk kart açık, geri kalanlar kapalı. Yedinci turda yedinci sütunun üstüne tek bir açık kart koyarsın.",
            "**Kontrol et:** sütunlarda 1, 2, 3, 4, 5, 6 ve 7 kart olmalı ve her birinin en üstünde tam bir açık kart bulunmalı. Bu 28 kart eder.",
            "**Deste:** kalan 24 kartı ilk sütunun üstüne kapalı olarak koy. Yanında açtığın kartlar için bir boşluk bırak.",
            "**Temel desteler:** sağdaki sütunların üstünde her tür için bir tane olmak üzere dört boşluk bırak. Başta boşturlar.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "setup" },
          alt: "Solitaire dizilişi. Üst sıra: 24 kapalı karttan oluşan deste, boş açık kart yığını ve dört boş temel deste yeri. Altta: soldan sağa 1'den 7'ye kart tutan yedi sütun; her birinin yalnızca en üstteki kartı açık.",
          caption:
            "Yeni bir dağıtım: 1'den 7'ye kartlık yedi sütun (yalnızca üstteki kart açık), sol üstte 24 kartlık deste ve sağ üstte dört boş temel deste.",
        },
        {
          type: "tip",
          text: "Her turda her sütuna bir kart dağıtmak geleneksel yöntemdir. Her sütunu tek seferde dağıtmayı tercih edersen, iyi karıştırılmış bir desteyle sorun yok: kartları kapalı dağıt ve sonunda en üsttekini aç.",
        },
      ],
    },
    {
      heading: "Her bölümün adı",
      blocks: [
        {
          type: "table",
          head: ["Bölüm", "Nerede", "Ne işe yarar"],
          rows: [
            [
              "Masa",
              "Yedi sütun",
              "Oyunun çoğu burada oynanır. Burada kartları renkleri değişerek azalan sırayla dizersin.",
            ],
            [
              "Deste",
              "Sol üstteki kapalı yığın",
              "Dağıtılmamış 24 kart. Hamlen kalmadığında onları açarsın.",
            ],
            [
              "Açık kartlar",
              "Destenin yanı",
              "Desteden açılan kartlar. En üstteki kart oynanabilir.",
            ],
            [
              "Temel desteler",
              "Sağ üstteki dört yer",
              "Her tür için bir tane, As'tan Papaz'a doğru dizilir. Dördünü doldurursan kazanırsın.",
            ],
          ],
        },
        {
          type: "p",
          text: "Yani **Solitaire'de kaç sıra olduğu** sorulduğunda cevap, masadaki **yedi sütun** (bazıları sıra ya da yığın der), artı üstteki deste, açık kartlar ve dört temel destedir.",
        },
      ],
    },
    {
      heading: "Dizdikten sonra nasıl oynanır",
      blocks: [
        {
          type: "ul",
          items: [
            "**Amaç:** 52 kartın hepsini, her tür As'tan Papaz'a doğru olmak üzere dört temel desteye taşımak.",
            "**Masada dizmek:** bir kartı, bir büyük değerdeki ve **zıt renkteki** açık bir kartın üstüne koy. Kırmızı 9 siyah 10'un, siyah 6 kırmızı 7'nin üstüne gider.",
            "**Dizileri taşımak:** açık kartlardan oluşan bütün bir diziyi, en alttaki kartı koyduğun yere uyduğu sürece birlikte taşıyabilirsin.",
            "**Kart açmak:** bir sütundaki son açık kartı başka yere taşıdığında, altındaki kapalı kartı aç.",
            "**Boş sütunlar:** boş bir sütuna yalnızca bir Papaz ya da Papaz'la başlayan bir dizi konabilir.",
            "**Deste:** desteden kartları açık kartlar yığınına çevir. En üstteki açık kart masaya ya da bir temel desteye gidebilir. Deste bitince açık kartlar yığınını ters çevirerek yeni bir deste yap.",
          ],
        },
        {
          type: "h3",
          text: "1 kart mı çekmeli, 3 kart mı?",
        },
        {
          type: "p",
          text: "**1 kart çekmede** desteden her seferinde bir kart açarsın ve her turda her kart önüne gelir. **3 kart çekmede** üçer üçer açarsın ve yalnızca en üsttekini oynayabilirsin, bu yüzden bazı kartlar sıra değişene kadar gömülü kalır. 1 kart çekmek daha kolaydır ve öğrenirken daha iyi bir seçimdir. Bazı ev kuralları ve Vegas gibi puanlama sistemleri desteden kaç kez geçebileceğini de sınırlar.",
        },
      ],
    },
    {
      heading: "Sık yapılan diziliş hataları",
      blocks: [
        {
          type: "ul",
          items: [
            "**Fazla açık kart.** Başta her sütunun yalnızca en üstteki kartı açıktır.",
            "**Yanlış sayı.** Destede 24 kart yoksa bir sütundaki kart sayısı yanlıştır. Yeniden say: 1'den 7'ye.",
            "**Ters dizilmiş sütunlar.** Tek kartlı sütun solda, yedi kartlı sütun sağdadır (aynadaki gibi çevirmek oyunu değiştirmez, ama herkesin anlattığı standart diziliş budur).",
            "**Jokerleri desteden çıkarmamak.** Klasik Solitaire 52 kartla oynanır.",
          ],
        },
        {
          type: "p",
          text: "Karıştırmakla uğraşmak istemiyor musun? GameLake senin için dağıtır: Kolay ve Günlük'te 1 kart çek, Orta ve Zor'da 3 kart çek; her dağıtım kazanılabilsin diye bir çözücüyle kontrol edilir. Stratejiye hazır olduğunda [Solitaire nasıl kazanılır](/tr/rehberler/solitaire-nasil-kazanilir/) rehberini oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Solitaire'de kaç kart dağıtılır?",
      "Yedi sütuna 28 kart (1, 2, 3, 4, 5, 6 ve 7 kart); her sütunun en üstteki kartı açık. Diğer 24 kart desteyi oluşturur.",
    ],
    [
      "Solitaire'de kaç sıra vardır?",
      "Masada, bazen sıra ya da yığın da denen yedi sütun. Bunların üstünde deste, açık kartlar ve dört temel deste yeri bulunur.",
    ],
    [
      "Solitaire'de hangi kartlar açıktır?",
      "Başta yalnızca yedi sütunun her birinin en üstteki kartı. Bir sütunun açık kartları başka yere taşındıkça sıradaki kartı açarsın.",
    ],
    [
      "Destede kaç kart vardır?",
      "24. 52'lik desteden masaya dağıtılan 28 kart çıkınca kalan.",
    ],
    [
      "Solitaire iki desteyle oynanır mı?",
      "Klasik Klondike tek desteyle oynanır. On sütunlu [Spider Solitaire](/tr/oyunlar/spider-solitaire/) ise iki desteyle oynanan popüler oyundur.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-win-solitaire",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
