import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "chinese-checkers-strategy",
  slug: "cin-damasi-stratejisi",
  game: "chinesecheckers",
  title: "Çin Daması Stratejisi: Kazanmak İçin 7 İpucu",
  seoTitle: "Çin Daması Stratejisi: Kazanmak İçin 7 İpucu | GameLake",
  description:
    "Çin damasında daha çok kazan: uzun atlama zincirleri için merdiven kur, grup hâlinde ilerle, geride bilye bırakma ve hedefi en uçtan doldur.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Çin damasında kazandıran fikir **merdivendir**: aralarında birer boş delik bırakılarak sıralanmış bilyeler, tek turda tahta boyunca **uzun atlama zincirleri** yapmanı sağlar. Bilyelerini **grup hâlinde** ilerlet ki birbirlerine merdiven olmaya devam etsinler, arkada **geride kalan bilye** bırakma, **rakip bilyeleri basamak** olarak kullan ve hedef üçgenini **en uçtan başlayarak** doldur ki son bilyelerine yer kalsın.",
  sections: [
    {
      heading: "1. Merdiven kur",
      blocks: [
        {
          type: "p",
          text: "Merdiven, **aralarında birer boş delik** olan bir bilye sırasıdır. Bir uçtaki bilye her basamağın üstünden sırayla atlayabilir ve her atlamada iki sıra ilerler. Dört basamaklı bir merdiven bir bilyeyi tek turda sekiz sıra ilerletir; bir adım ise sadece bir sıra.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [{ camp: 3, color: 1 }],
            marbles: ["-2,5:0", "-2,4:0", "-2,2:0", "-2,0:0", "-2,-2:0", "-4,5:0", "-3,5:0", "-1,5:0", "-4,6:0", "-3,6:0"],
            path: ["-2,5", "-2,3", "-2,1", "-2,-1", "-2,-3"],
          },
          alt: "Yıldız tahta. Kırmızı bilyeler ortada, aralarında birer delik olacak şekilde düz bir çizgide duruyor. Alttaki kırmızı bir bilye sırayla hepsinin üstünden dört kez atlıyor; kesikli çizgi yukarıya yakın yeşil bir halkada bitiyor.",
          caption: "Dört basamak, dört atlama: tek bir bilye tek turda tahtanın neredeyse tamamını geçer.",
        },
      ],
    },
    {
      heading: "2. Grup hâlinde ilerle",
      blocks: [
        {
          type: "p",
          text: "Birlikte ilerleyen bilyeler birbirine merdiven olmaya devam eder. İyi bir düzen şudur: **en arkadaki** bilyeyi diğerlerinin üstünden ileri atlat, sonra onu bir sonraki bilye için basamak yap. Çok önde tek başına kalan bir bilyenin üstünden atlayacağı kimse yoktur.",
        },
      ],
    },
    {
      heading: "3. Geride bilye bırakma",
      blocks: [
        {
          type: "p",
          text: "Çekişmeli bir oyunu kaybetmenin en yaygın yolu: dokuz bilye hedefte, biri ise çok geride takılmış, atlayacak bir şey bulamadan her turda bir adım ilerliyor. Son bilyelerini erkenden getir; diğerleri onlara hâlâ yardım edebilirken.",
        },
      ],
    },
    {
      heading: "4. Başkalarının bilyelerini kullan",
      blocks: [
        {
          type: "p",
          text: "Her rengin üstünden atlanabilir. Ters yöne giden rakipler tahtanın ortasında çoğu zaman mükemmel basamaklar bırakır. Her hamleden önce onların bilyelerini de kullanan zincirlere bak.",
        },
      ],
    },
    {
      heading: "5. Rakibine merdiven kurma",
      blocks: [
        {
          type: "p",
          text: "Basamakların herkesin işine yarar. İki kişilik bir oyunda yanlış yöne bakan bir merdiven, rakibini tahta boyunca uçurabilir. Bir hamle sana biraz, ona çok yardım ediyorsa başka bir hamle seç.",
        },
      ],
    },
    {
      heading: "6. Başlangıç üçgeninden çık",
      blocks: [
        {
          type: "p",
          text: "Modern kurala göre bir hedef, bütün delikleri dolu olduğunda ve bilyelerden en az biri sahibine ait olduğunda dolmuş sayılır. Yani evde bıraktığın bilyeler, bir rakibin senin üçgeninde **oyunu bitirmesine yardım edebilir**. Başlangıç üçgenini erkenden boşalt.",
        },
      ],
    },
    {
      heading: "7. Hedefi en uçtan doldur",
      blocks: [
        {
          type: "p",
          text: "İlk bilyelerini hedef üçgeninin **en uçtaki köşesine** gönder. Önce ön sırayı doldurursan arkadan gelen bilyeler sıkışarak geçmek zorunda kalır ve son hamleler yavaş tek adımlara döner.",
        },
        {
          type: "p",
          text: "Hepsini [GameLake'te Çin damasında](/tr/oyunlar/cin-damasi/) Hops'a karşı dene. **Öğret** iyi bir hamle ve onun kaç sıra kazandırdığını gösterir. Oyunda yeni misin? [Çin daması nasıl oynanır](/tr/rehberler/cin-damasi-nasil-oynanir/) rehberiyle başla.",
        },
      ],
    },
  ],
  faq: [
    [
      "Çin damasında en iyi strateji nedir?",
      "Uzun atlama zincirleri için merdivenler (aralarında birer delik olan sıralı bilyeler) kurmak, grup hâlinde ilerlemek ve hiçbir bilyeyi çok geride bırakmamak.",
    ],
    [
      "Çin damasında nasıl daha hızlı ilerlenir?",
      "Atlama zincirleriyle. Her atlama iki sıra kazandırır ve bir zincir tek turda birçok atlama içerebilir.",
    ],
    [
      "Çin damasında diğer oyuncuları engellemeli misin?",
      "Nadiren. Modern kurala göre bir rakibin hedefinde bırakılan bilyeler onun kazanmasını engelleyemez ve üstünden atlanan bilyeler asla alınmaz.",
    ],
    [
      "Hedef üçgeni nasıl hızlı doldurulur?",
      "İlk bilyelerini en uçtaki köşeye yerleştir; böylece sonrakiler kalan deliklere doğrudan atlayabilir.",
    ],
  ],
  related: ["how-to-play-chinese-checkers", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
