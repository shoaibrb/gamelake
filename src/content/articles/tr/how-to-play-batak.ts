import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-batak",
  slug: "batak-nasil-oynanir",
  game: "batak",
  title: "Batak Nasıl Oynanır? İhaleli ve Eşli Batak Kuralları",
  seoTitle: "Batak Nasıl Oynanır? İhaleli Batak Kuralları | GameLake",
  description:
    "Batak kuralları: dağıtım, ihale, koz seçimi, yerdeki türü atma ve yükseltme, koz kırılması, puan hesabı, batmak ve eşli batak, örneklerle.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Batak, 52 kartlık desteyle **dört kişi** oynanan bir Türk iskambil oyunudur. Herkese 13 kart dağıtıldıktan sonra **ihale** yapılır: oyuncular kaç el alacaklarını söyler, en az 4. İhaleyi alan **kozu söyler** ve ilk kartı atar. Elinde varsa **yerdeki türü atmak ve yükseltmek** zorundasın; o tür yoksa **koz atarsın**. Her el 1 puandır. Sözünü tutan ihaleci aldığı elleri yazar; tutamayan **batar** ve ihale kadar puan kaybeder.",
  sections: [
    {
      heading: "Oyuncular ve kartlar",
      blocks: [
        {
          type: "p",
          text: "Batak, standart **52 kartlık** desteyle (as en büyük) ve **dört oyuncuyla** oynanır. **İhaleli batakta** herkes kendi için oynar; **eşli batakta** karşılıklı oturan oyuncular takım olur. Türkiye'deki alışkanlık gibi oyun **sağa doğru** (saat yönünün tersine) döner.",
        },
        {
          type: "p",
          text: "Aşağıdaki bütün kuralları [GameLake'te Batak](/tr/oyunlar/batak/) oynayarak, kaplumbağa Hops ve göletteki arkadaşları Shelly ile Pip'e karşı deneyebilirsin.",
        },
      ],
    },
    {
      heading: "Dağıtım",
      blocks: [
        {
          type: "p",
          text: "Desteyi karıştırıp 52 kartın hepsini dağıt; herkeste **13** kart olsun. Her elden sonra dağıtma sırası sağa geçer.",
        },
      ],
    },
    {
      heading: "İhale",
      blocks: [
        {
          type: "p",
          text: "Dağıtanın sağındaki oyuncudan başlayarak herkes ya bir sayı **söyler** ya da **pas** der. Her söz **bir öncekinden yüksek** olmalıdır. İhale en az **4'ten** (eşli batakta 7'den) başlar, en çok 13 olur. Pas diyen oyuncu o elin ihalesinden çıkar.",
        },
        {
          type: "ul",
          items: [
            "Diğer herkes pas deyince (ya da biri 13 deyince) ihale biter.",
            "İlk üç oyuncu pas derse **dağıtan ihaleyi almak zorundadır**, en az başlangıç sayısıyla.",
            "İhaleyi kazanan oyuncuya **ihaleci** (ihaleyi alan) denir.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            tags: ["5", "pas", "6", "pas"],
            hand: ["As", "Ks", "Qs", "9s", "6s", "4s", "Ah", "Jh", "5h", "Kd", "8d", "3c", "2c"],
            ring: ["As", "Ks", "Qs", "Ah", "Kd"],
          },
          alt: "Masada sözler: sen 5, Pip pas, Hops 6, Shelly pas. Elin: maça as, papaz, kız, 9, 6 ve 4; kupa as, vale ve 5; karo papaz ve 8; sinek 3 ve 2. Büyük maçalar, kupa as ve karo papaz yeşil çerçeveli.",
          caption: "Üç büyüğüyle altı maça: maça koz için güçlü bir el. Hops 6 dedi; 7 diyebilir ya da pas geçebilirsin.",
        },
      ],
    },
    {
      heading: "Koz seçmek",
      blocks: [
        {
          type: "p",
          text: "İhaleci **kozu** söyler ve **ilk kartı** atar. En çok kartın ve en büyük kartların olduğu türü seç: koz, atıldığı her eli alır.",
        },
      ],
    },
    {
      heading: "Eller nasıl oynanır?",
      blocks: [
        {
          type: "p",
          text: "Batakın kuralları çoğu iskambil oyunundan daha sıkıdır:",
        },
        {
          type: "ol",
          items: [
            "**Yerdeki türü at.** Açılan türden kartın varsa onu oynamak zorundasın.",
            "**Yükseltebiliyorsan yükselt.** Yerdeki o türün en büyük kartını geçebiliyorsan geçmek zorundasın (yükseltme zorunluluğu).",
            "**O tür yok mu? Koz at.** Koz atmak zorundasın; yerde koz varsa elinde büyüğü varsa onu geçmelisin.",
            "**Ne tür ne koz var mı?** O zaman istediğin kartı atarsın.",
          ],
        },
        {
          type: "p",
          text: "Eli **en büyük koz** alır; elde koz yoksa **açılan türün en büyük kartı**. Eli alan bir sonraki eli açar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            trick: ["Kh", "2s", "Qh", "9h"],
            lead: 3,
            winner: 1,
            ring: ["2s"],
          },
          alt: "Maçanın koz olduğu bir el. Sağdaki Shelly kupa 9 açtı, sen kupa papaz, yukarıdaki Hops kupa kız attı; soldaki Pip'te kupa yok, yeşil çerçeveli maça 2 ile kozladı. Ok Pip'i gösteriyor.",
          caption: "Koz maça. Pip'te kupa olmadığı için koz atmak zorunda: maça 2 bile senin papazını alır.",
        },
      ],
    },
    {
      heading: "Koz kırılması",
      blocks: [
        {
          type: "p",
          text: "Başka bir türe koz atılmadan **koz açılmaz** (koz kırılmadan koz açılmaz). Koz kırıldıktan sonra herkes koz açabilir. Elinde sadece koz kalan oyuncu ise her zaman koz açabilir.",
        },
      ],
    },
    {
      heading: "Puan hesabı ve batmak",
      blocks: [
        {
          type: "table",
          head: ["Oyuncu", "Aldığı", "Puan"],
          rows: [
            ["İhaleci (6 dedi)", "7 el", "+7"],
            ["İhaleci (6 dedi)", "5 el", "−6 (batar)"],
            ["Diğer oyuncular", "kaç el olursa", "her el +1"],
          ],
          caption: "Her el 1 puandır. İhaleci sözünü tutmalı, yoksa ihale kadar puan kaybeder.",
        },
        {
          type: "p",
          text: "Oyun belirli sayıda turdan oluşur (GameLake'te 3, 5 ya da 10). **En yüksek toplamı** olan kazanır; zirvede eşitlik varsa bir tur daha oynanır.",
        },
      ],
    },
    {
      heading: "Eşli batak",
      blocks: [
        {
          type: "p",
          text: "Eşli batakta karşılıklı oturanlar takımdır ve aldıkları eller **birlikte sayılır**, ihale için de. En düşük ihale **7'dir**. Gerisi aynıdır. GameLake'te eşli batağı karşında Hops'la, Shelly ve Pip'e karşı oynarsın.",
        },
        {
          type: "p",
          text: "Daha iyi ihale yapmak mı istiyorsun? [Batak taktikleri](/tr/rehberler/batak-taktikleri/) rehberimizi oku ya da [Batak oyna](/tr/oyunlar/batak/) ve her söz ve kart için Hops'un fikrini almak üzere **Öğret**'e bas.",
        },
      ],
    },
  ],
  faq: [
    [
      "Batakta herkese kaç kart dağıtılır?",
      "On üç. 52 kartlık destenin tamamı dört oyuncuya dağıtılır.",
    ],
    [
      "Batakta ihale en az kaçtan başlar?",
      "İhaleli batakta 4'ten, eşli batakta 7'den. Herkes pas derse dağıtan ihaleyi en düşük sayıyla almak zorundadır.",
    ],
    [
      "Batakta yükseltmek zorunlu mu?",
      "Evet. Yerdeki türün en büyük kartını geçebiliyorsan geçmek zorundasın. Koz için de aynısı geçerlidir.",
    ],
    [
      "Batakta koz açılır mı?",
      "Koz kırılmadan, yani biri başka bir türe koz atmadan açılmaz. Elinde sadece koz varsa açabilirsin.",
    ],
    [
      "İhaleci sözünü tutamazsa ne olur?",
      "Batar ve söylediği kadar puan kaybeder. Diğer oyuncular yine aldıkları elleri yazar.",
    ],
    [
      "İhaleli batak ile eşli batak arasındaki fark nedir?",
      "İhaleli batakta herkes tek başına oynar ve ihale en az 4'tür. Eşli batakta karşılıklı oturanlar takımdır, elleri birlikte sayılır ve ihale en az 7'dir.",
    ],
  ],
  related: ["batak-strategy", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
