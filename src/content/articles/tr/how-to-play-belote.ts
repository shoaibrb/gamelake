import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-belote",
  slug: "belot-nasil-oynanir",
  game: "belote",
  title: "Belot Nasıl Oynanır? Fransız Kart Oyununun Kuralları",
  seoTitle: "Belot Nasıl Oynanır? Yeni Başlayanlara Kurallar | GameLake",
  description:
    "Belot kuralları: 32 kartlık deste, dağıtım, kozu almak, kart değerleri, renge uymak ve kozla kesmek, belote-rebelote, dedans ve kapot.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Belot (Fransızca yazılışıyla Belote), karşılıklı oturan **iki ortaklı takımla dört kişi** ve **32 kartla** (7'den asa) oynanan bir Fransız kart oyunudur. Dağıtımdan sonra bir kart açılır ve oyuncular kimin **onun rengini koz olarak alacağına** karar verir. **8 el** oynanır: renge uyarsın, uyamıyorsan kozla kesersin, rakip kestiyse yapabiliyorsan daha büyük kozla üstten kesersin. Kartların puanı vardır (**kozun valesi 20, kozun 9'u 14**), her dağıtımda toplam 162. Kozu alan takım **savunmadan fazla** puan yapmalıdır; yapamazsa **dedans** (Fransızca «içeride») olur ve bütün puanları savunma alır.",
  sections: [
    {
      heading: "Oyuncular ve kartlar",
      blocks: [
        {
          type: "p",
          text: "Belot **32 kartlık desteyle** oynanır: her renkte 7, 8, 9, 10, vale, kız, papaz ve as. Dört oyuncu **iki takım** olur; ortaklar karşılıklı oturur. Oyun, Fransa'daki gibi **sağa** doğru (saat yönünün tersine) döner.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", tags: ["", "", "ortak", ""] },
          alt: "Yukarıdan görülen yuvarlak yeşil bir kart masası. Sen aşağıda, Shelly solda, ortağın olarak işaretli Hops yukarıda ve Pip sağda.",
          caption: "Sen ve Hops, Shelly ve Pip'e karşı: GameLake'teki Belote'ta olduğu gibi.",
        },
      ],
    },
    {
      heading: "Dağıtım ve açılan kart",
      blocks: [
        {
          type: "p",
          text: "Dağıtan herkese **5 kart** verir (önce 3, sonra 2) ve sıradaki kartı ortaya **yüzü yukarı** açar. Bu kart bir koz rengi önerir.",
        },
      ],
    },
    {
      heading: "Kozu almak (söz turu)",
      blocks: [
        {
          type: "ol",
          items: [
            "**Birinci tur:** dağıtanın sağındaki oyuncudan başlayarak herkes ya **alır** (açılan kartın rengini koz kabul eder) ya da **pas** der.",
            "**İkinci tur:** herkes pas dediyse her oyuncu koz olarak **başka bir renk seçebilir** ya da yine pas diyebilir.",
            "Dördü de iki kez pas derse kartlar toplanır ve sıradaki oyuncu dağıtır.",
          ],
        },
        {
          type: "p",
          text: "Alan oyuncu **açılan kartı ve 2 kart daha** alır; diğerleri **3 kart daha** alır. Artık herkesin 8 kartı vardır. Alan oyuncunun takımı **alan takım**, diğer takım **savunma** olur.",
        },
      ],
    },
    {
      heading: "Kartların sırası ve puanları",
      blocks: [
        {
          type: "table",
          head: ["Kart", "Kozda", "Diğer renklerde"],
          rows: [
            ["Vale", "20 (en büyük)", "2"],
            ["9", "14", "0"],
            ["As", "11", "11 (en büyük)"],
            ["10", "10", "10"],
            ["Papaz", "4", "4"],
            ["Kız", "3", "3"],
            ["8", "0", "0"],
            ["7", "0", "0"],
          ],
          caption: "Koz sırası: J, 9, A, 10, K, Q, 8, 7. Diğer renklerin sırası: A, 10, K, Q, J, 9, 8, 7.",
        },
        {
          type: "p",
          text: "Kartların hepsi **152 puan** eder, son eli alan takım da **10 puan daha** yazar (dix de der, «sonuncunun onu»): her dağıtımda **162 puan**.",
        },
      ],
    },
    {
      heading: "Elleri oynamak",
      blocks: [
        {
          type: "p",
          text: "İlk eli dağıtanın sağındaki oyuncu açar. Oyun kuralları:",
        },
        {
          type: "ul",
          items: [
            "Yapabiliyorsan **renge uy**.",
            "**Koz açıldığında**, yapabiliyorsan masadaki en büyük kozdan **daha büyük bir koz** atmalısın.",
            "**O renk sende yok mu?** **Kozla kesmelisin**; ama el **ortağındaysa** buna gerek yok (o zaman istediğin kartı atabilirsin).",
            "Bir rakip zaten kozla kestiyse, yapabiliyorsan **daha büyük kozla üstten kesmelisin**; yapamıyorsan yine de bir koz atmalısın (**alttan koz**).",
            "O renkten de kozdan da kartın yoksa istediğin kartı at.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", trick: ["9s", "7s", "10h", "Kh"], lead: 2, winner: 0, ring: ["9s"], warn: ["7s"] },
          alt: "Kozun maça olduğu bir el. Yukarıdaki Hops kupa 10 ile açtı, soldaki Shelly maça 7 ile kesti (turuncu halka), sen maça 9 ile üstten kestin (yeşil halka) ve sağdaki Pip kupa papaz attı. Bir ok seni gösteriyor.",
          caption: "Koz maça. Hops kupa 10 ile açıyor, Shelly 7 ile kesiyor. Sende de kupa yok, bu yüzden üstten kesmelisin: maça 9'un eli alır.",
        },
        {
          type: "p",
          text: "Eli **en büyük koz** alır; koz atılmadıysa **açılan rengin en büyük kartı** alır.",
        },
      ],
    },
    {
      heading: "Belote ve rebelote",
      blocks: [
        {
          type: "p",
          text: "Kozun **papazı ve kızı** sendeyse **20 puan** yazarsın. İkisinden ilkini oynarken «belote», ikincisini oynarken «rebelote» dersin. GameLake'te bunu oyun senin yerine söyler.",
        },
      ],
    },
    {
      heading: "Dağıtımın puanı: tamam, dedans ya da kapot",
      blocks: [
        {
          type: "ul",
          items: [
            "**Alan takım kontratı tutturur**, eğer savunmadan **fazla** puan yaparsa (belote dahil). O zaman her takım kendi puanını yazar.",
            "**Dedans** («içeride»): alan takım daha az yaparsa savunma **162 puanın hepsini** ve bütün deklarasyonları alır (belote-rebelote, onu elinde tutan takımda kalır).",
            "**Litige** (beraberlik): puanlar eşit. Savunma kendi puanını yazar; alan takımın puanı ise bir sonraki dağıtımı kazanana gider.",
            "**Kapot** (Fransızca capot): **8 elin hepsini** alan takım 162 yerine **252** yazar.",
          ],
        },
        {
          type: "p",
          text: "Bir dağıtımın sonunda **1000 puana** ilk ulaşan takım kazanır (GameLake'te 500 ve 1500 de var). Puan sayımı, [Belot'ta puan nasıl sayılır](/tr/rehberler/belot-puanlama/) rehberinde adım adım anlatılıyor.",
        },
      ],
    },
    {
      heading: "Deklarasyonlar (isteğe bağlı)",
      blocks: [
        {
          type: "p",
          text: "Birçok masada **deklarasyonlarla** (Fransızca annonces) oynanır: elindeki sıralı kartlar ve dörtlüler için ilk kartınla birlikte söylediğin ek puanlar. Üçlü seri (tierce, sıralı 3 kart) 20, dörtlü seri (cinquante) 50, beşli seri (cent) 100 puandır; dört vale 200, dört 9 150, dört as, 10, papaz ya da kız 100 eder. Sadece en iyi deklarasyona sahip takım kendi deklarasyonlarını yazar. GameLake'te, çoğu online salonda olduğu gibi, varsayılan olarak kapalıdır.",
        },
        {
          type: "p",
          text: "Oynamaya hazır mısın? [GameLake'te Belote](/tr/oyunlar/belote/) seni kaplumbağa Hops'la ortak yapar; **Öğret** de almalı mısın, hangi kartı oynamalısın, söyler.",
        },
      ],
    },
  ],
  faq: [
    [
      "Belot kaç kartla oynanır?",
      "32 kartla: her rengin 7, 8, 9, 10, vale, kız, papaz ve ası. Her oyuncu 8 kart alır.",
    ],
    [
      "Belot'ta en büyük kart hangisi?",
      "Kozun valesi (20 puan), ardından kozun 9'u (14). Diğer renklerde en büyük kart as.",
    ],
    [
      "Bir Belot dağıtımında kaç puan var?",
      "162: kartlarda 152, son el için 10. Kapot (8 elin hepsi) 252 eder.",
    ],
    [
      "Belot'ta dedans ne demek?",
      "Kozu alan takım savunmadan az puan yaptı demektir; bu durumda dağıtımın 162 puanının hepsini savunma yazar.",
    ],
    [
      "Belot'ta kozla kesmek zorunlu mu?",
      "Evet, renge uyamıyorsan zorunlu; ama el zaten ortağındaysa değil.",
    ],
    [
      "Belote-rebelote nedir?",
      "Kozun papazı ile kızının aynı oyuncuda olması. 20 puan eder ve iki kartın her biri oynanırken söylenir.",
    ],
  ],
  related: ["belote-scoring", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
