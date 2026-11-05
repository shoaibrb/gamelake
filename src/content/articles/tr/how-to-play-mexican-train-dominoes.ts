import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mexican-train-dominoes",
  slug: "meksika-treni-domino-nasil-oynanir",
  game: "dominoes",
  title: "Meksika Treni Domino Nasıl Oynanır?",
  seoTitle: "Meksika Treni Domino Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Meksika Treni kuralları: 91 taşlık çift 12'li set, herkes kaç taşla başlar, trenler ve işaretler, çiftler ve 13 el boyunca puanlama.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Meksika Treni **91 taşlık çift 12'li bir setle** oynanır. 2 ila 4 oyuncuda herkes **15 taşla**, 5 ya da 6 oyuncuda **12**, 7 ya da 8 oyuncuda ise kural kâğıdına göre **10 ya da 11** taşla başlar. Elin çifti ortada durur, her oyuncu ondan dışa doğru kendi trenini kurar ve herkes ortak **Meksika Treni**'ne ekleme yapabilir. Elini bitiren 0 puan alır ve 13 elin sonunda **en düşük toplam** kazanır.",
  sections: [
    {
      heading: "Neye ihtiyacın var",
      blocks: [
        {
          type: "p",
          text: "Bir **çift 12'li set**: 0'dan 12'ye kadar her sayı ikilisinin bulunduğu, 0-0'dan 12-12'ye 13 çift dahil 91 taş. Her sayı 13 taşta geçer ve bütün set 1.092 nokta tutar. Kutulu setlerin çoğunda bir **istasyon** (ortasında başlangıç çifti için yuvası olan bir göbek) ve küçük tren işaretleri de bulunur, ama madeni paralar da aynı işi görür: her oyuncuya bir tane, artı Meksika Treni için bir tane.",
        },
        {
          type: "tip",
          text: "**GameLake hakkında**: [domino oyunumuz](/tr/oyunlar/domino/), çift altılı setle kaplumbağa Hops'a karşı oynanan klasik iki kişilik çekmeli ya da bloklu dominodur; Meksika Treni değildir. Eşleştirme ve sayma becerileri aynıdır, yani aile oyun geceleri arasında pratik yapmanın hızlı bir yoludur.",
        },
      ],
    },
    {
      heading: "Her oyuncu kaç taşla başlar",
      blocks: [
        {
          type: "p",
          text: "91 taşın hepsini kapalı çevir ve karıştır. Her oyuncu elini çeker ve taşları yan yatırarak diker; kalanlar pazarı oluşturur.",
        },
        {
          type: "table",
          head: ["Oyuncu", "Kişi başı taş", "Pazarda kalan"],
          rows: [
            ["2", "15", "61"],
            ["3", "15", "46"],
            ["4", "15", "31"],
            ["5", "12", "31"],
            ["6", "12", "19"],
            ["7", "10 ya da 11", "21 ya da 14"],
            ["8", "10 ya da 11", "11 ya da 3"],
          ],
          caption:
            "Kural kâğıtları dört oyuncuya kadar 15, beş ya da altı oyuncu için 12 taşta hemfikirdir. Yedi ya da sekiz oyuncuda kimi 10, kimi 11 dağıtır; setinin kurallarına bak ya da başlamadan anlaşın.",
        },
      ],
    },
    {
      heading: "Bir eli hazırlamak",
      blocks: [
        {
          type: "p",
          text: "Tam bir oyun **13 el** sürer ve her el, **lokomotif** denen farklı bir çiftle başlar. 1. el 12-12'yi, 2. el 11-11'i kullanır ve 13. eldeki boş çifte kadar böyle iner.",
        },
        {
          type: "ol",
          items: [
            "Elin çifti kimdeyse onu ortaya (varsa istasyona) koyar. Kimsede yoksa oyuncular o çift çıkana kadar sırayla pazardan taş çeker. Bazı gruplar dağıtmadan önce o çifti ayırıp doğrudan ortaya koyar.",
            "O oyuncu başlar ve oyun saat yönünde ilerler.",
          ],
        },
      ],
    },
    {
      heading: "Senin trenin, onların trenleri ve Meksika Treni",
      blocks: [
        {
          type: "p",
          text: "Her oyuncu bir **kişisel tren** kurar: lokomotiften kendi oturduğu yere doğru uzanan bir taş dizisi. İlk taş lokomotifin sayısına uymalı, sonraki her taş da tıpkı normal bir domino dizisinde olduğu gibi trenin açık ucuna uymalıdır. Bir de herkesin başlatıp ekleme yapabileceği ortak bir **Meksika Treni** vardır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "trains",
            engine: 12,
            trains: [
              {
                label: "Senin trenin",
                tiles: [
                  [12, 5],
                  [5, 9],
                ],
                highlight: true,
              },
              {
                label: "Hops'un treni (işaretli)",
                tiles: [
                  [12, 3],
                  [3, 8],
                ],
                marker: true,
              },
              { label: "Meksika Treni", tiles: [[12, 7]] },
            ],
          },
          alt: "İstasyonda 12-12 lokomotifi ve ondan çıkan üç tren. Senin trenin: 12-5, sonra 5-9; 9 ucu halkalı. Hops'un treni: 12-3, sonra 3-8; ucunda turuncu bir işaret var. Meksika Treni: tek bir 12-7 taşı.",
          caption:
            "Süren bir 1. el; noktalar yerine sayılarla çizildi. Kendi 9'una, Meksika Treni'nin 7'sine ya da Hops'un 8'ine oynayabilirsin, çünkü onun işareti geçen sefer oynayamadığını gösteriyor.",
        },
        {
          type: "p",
          text: "Kendi trenin özeldir: üstüne işaretini koyana kadar ona yalnızca sen oynayabilirsin.",
        },
      ],
    },
    {
      heading: "Sıranı oynamak",
      blocks: [
        {
          type: "ol",
          items: [
            "Kendi trenine, Meksika Treni'ne ya da üstünde işaret olan başka bir oyuncunun trenine **bir taş** oyna.",
            "Oynayamıyorsan pazardan **bir taş çek**. Oynamana izin verilen bir yere uyuyorsa oyna.",
            "Hâlâ oynayamıyorsan pas geç ve kendi treninin ucuna **işaretini koy**. Artık tren herkese açıktır.",
            "Kendi trenine yeniden oynadığın anda işaretin kalkar.",
          ],
        },
        {
          type: "p",
          text: "Oynayabiliyorsan oynamak zorundasın ve uyan bir taşın varken taş çekemezsin. Pazar boşken oynayamayan oyuncu sadece pas geçer ve işaretini koyar.",
        },
        {
          type: "p",
          text: "**İlk tur**: pek çok grup, her oyuncunun ilk turunda kendi trenine koyabildiği kadar taş koymasına izin verir; bu, açılışı hızlandırır. Diğerleri baştan itibaren birer taş oynar. İkisi de yaygındır, dağıtmadan önce anlaşın.",
        },
      ],
    },
    {
      heading: "Çiftler kapatılmak zorundadır",
      blocks: [
        {
          type: "p",
          text: "Çiftler enine konur ve kendilerine has bir kuralları vardır. Bir çift oynadığında **bir taş daha** oynamak zorundasın; ya çiftin üstüne ya da oynamana izin verilen başka herhangi bir yere. Oynayamazsan taş çek; yine oynayamazsan işaretini koy.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "trains",
            engine: 12,
            trains: [
              {
                label: "Senin trenin",
                tiles: [
                  [12, 5],
                  [5, 5],
                ],
                highlight: true,
              },
              { label: "Meksika Treni", tiles: [[12, 7]] },
            ],
          },
          alt: "12-12 lokomotifi ve iki tren. Senin trenin açık yeşil halkalı 5-5 çiftiyle bitiyor. Meksika Treni'nde tek bir 12-7 taşı var.",
          caption:
            "Açık bir çift, burada 5-5, kimse başka yere oynamadan önce bir 5 ile kapatılmak zorundadır; senin özel treninde olsa bile.",
        },
        {
          type: "p",
          text: "Kapatılmamış bir çift \"açık\" kalır ve sırası gelen her oyuncu başka yere oynamadan önce onu kapatmak zorundadır, birinin özel treninde olsa bile. Kapatamayan oyuncu taş çeker, bu da işe yaramazsa işaretini koyar ve görev sıradaki oyuncuya geçer. Bazı kural kâğıtları bunu yumuşatır, örneğin çift oyuncunun son taşıysa; seninkine bak.",
        },
      ],
    },
    {
      heading: "Eli bitirmek ve puanlama",
      blocks: [
        {
          type: "p",
          text: "El, biri son taşını oynadığında ya da kimse oynayamadığında ve pazar boşken biter. Sonra herkes elinde kalan taşlardaki noktaları toplar. Bunlar **ceza puanlarıdır**: elini bitiren oyuncu 0 alır, diğer herkes kendi toplamını puanına ekler.",
        },
        {
          type: "p",
          text: "13 elin hepsinden sonra **en düşük toplam kazanır**. Çoğu kuralda boşlar 0 sayılır, ama bazı kural kâğıtları boş çifti, elinde yakalanan için 50 puan sayar. Vaktin az mı? Daha az el oyna; örneğin yalnızca 12'den 6'ya kadarki çiftler.",
        },
        {
          type: "p",
          text: "Bu, kazananın diğer oyuncuların noktalarını topladığı ve yüksek puanın kazandığı klasik oyunların tersidir. [Dominoda puan nasıl hesaplanır](/tr/rehberler/dominoda-puan-nasil-hesaplanir/) rehberimiz bunları anlatıyor.",
        },
      ],
    },
    {
      heading: "Meksika Treni ile klasik domino karşılaştırması",
      blocks: [
        {
          type: "table",
          head: ["", "Meksika Treni", "Klasik çekmeli / bloklu"],
          rows: [
            ["Set", "Çift 12'li, 91 taş", "Çift altılı, 28 taş"],
            ["Oyuncu", "2 ila 8", "2 ila 4"],
            ["El", "10 ila 15 taş", "7 taş (iki oyuncu)"],
            [
              "Nereye oynarsın",
              "Kendi trenin, Meksika Treni ya da işaretli trenler",
              "Tek ortak dizinin iki ucu",
            ],
            [
              "Puanlama",
              "Kendi kalan noktaların; en düşük toplam kazanır",
              "Kazanan diğerlerinin noktalarını alır; 100'e ilk ulaşan kazanır",
            ],
          ],
        },
      ],
    },
    {
      heading: "İlk oyunun için ipuçları",
      blocks: [
        {
          type: "ul",
          items: [
            "**Trenini planla.** İlk taş masaya inmeden önce elini lokomotifin sayısıyla başlayan bir zincire diz. Tek tek oynayabileceğin uzun bir zincir, işaretini uzak tutar.",
            "**Meksika Treni'ni acil durumlara sakla.** Başkalarının kullanamadığı tek tren seninkidir. Bir taş zincirine uymadığında ortak trenlere oyna.",
            "**Ağır taşlardan kurtul.** Elinde kalan her şey aleyhine sayılır; en çok da 12'ler ve 11'ler can yakar.",
            "**İşaretlere dikkat et.** İşaretli bir tren, zincirine uymayan bir taşı atmak için bir fırsattır.",
            "**Çift oynamadan önce düşün.** Hazırda devam taşın olsun, yoksa işaretini koymak zorunda kalırsın.",
          ],
        },
        {
          type: "p",
          text: "[Domino taktikleri](/tr/rehberler/domino-taktikleri/) rehberimizdeki taş saymak ve kimin oynayamadığını hatırlamak gibi alışkanlıkların çoğu Meksika Treni'nde de işe yarar.",
        },
      ],
    },
  ],
  faq: [
    [
      "Meksika Treni setinde kaç taş var?",
      "91. Çift 12'li bir sette, 13 çift dahil 0'dan 12'ye her sayı ikilisi bir kez bulunur.",
    ],
    [
      "Meksika Treni'nde kaç taşla başlanır?",
      "2 ila 4 oyuncuda kişi başı 15, 5 ya da 6 oyuncuda 12, 7 ya da 8 oyuncuda kural kâğıdına göre 10 ya da 11.",
    ],
    [
      "Meksika Treni'ni hangi çift başlatır?",
      "1. eli 12-12 başlatır. Sonraki her el bir alttaki çifti kullanır ve 13. elde boş çiftle biter.",
    ],
    [
      "Meksika Treni domino nasıl kazanılır?",
      "Bütün ellerin sonunda en düşük toplama sahip ol. Her elde elinde kalan noktaları puanına eklersin; elini bitiren oyuncu 0 alır.",
    ],
    [
      "Meksika Treni'nde çift oynayınca ne olur?",
      "Hemen bir taş daha oynamak zorundasın. Kapatılmamış bir çift, kimse başka yere oynamadan önce sıradaki oyuncular tarafından kapatılmalıdır.",
    ],
    [
      "GameLake'te Meksika Treni oynayabilir miyim?",
      "Hayır. GameLake'in dominosu, çift altılı setle kaplumbağa Hops'a karşı bire bir oynanan klasik çekmeli ve bloklu oyundur; tarayıcında ücretsiz.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "how-to-keep-score-in-dominoes",
    "dominoes-strategy",
  ],
};

export default article;
