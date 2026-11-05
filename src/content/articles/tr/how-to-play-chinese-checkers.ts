import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-chinese-checkers",
  slug: "cin-damasi-nasil-oynanir",
  game: "chinesecheckers",
  title: "Çin Daması Nasıl Oynanır? Kurallar ve Kurulum",
  seoTitle: "Çin Daması Nasıl Oynanır? Kurallar | GameLake",
  description:
    "2-6 oyuncu için Çin daması kuralları: yıldızın kurulumu, adımlar ve atlamalar, atlama zincirleri, hedef üçgeni, engelleme ve oyunu kazanmak.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Çin daması **altı köşeli bir yıldız** üzerinde **2, 3, 4 ya da 6 oyuncuyla** oynanır; her oyuncunun yıldızın bir köşesinde **10 bilyesi** vardır. Sıra sendeyken bir bilyeyi oynatırsın: ya yandaki boş bir deliğe **bir adım**, ya da tek bir bilyenin (rengi fark etmez) üstünden hemen arkasındaki boş deliğe **bir atlama**; atlayabildiğin sürece **atlamaları zincirleyebilirsin**. Hiçbir taş alınmaz. **Başladığı üçgenin karşısındaki üçgeni** ilk dolduran kazanır.",
  sections: [
    {
      heading: "Tahta ve kurulum",
      blocks: [
        {
          type: "p",
          text: "Tahta **121 delikli** bir yıldızdır: ortada bir altıgen ve altı kenarının her birinde 10 delikli bir üçgen. Her oyuncu bir renk seçer ve bir üçgeni **10 bilyesiyle** doldurur. Hedefin, **tam karşıdaki** üçgendir.",
        },
        {
          type: "table",
          head: ["Oyuncu", "Başlangıç üçgenleri"],
          rows: [
            ["2", "Karşılıklı iki köşe"],
            ["3", "Birer köşe atlayarak, böylece kimse kimsenin karşısında başlamaz"],
            ["4", "Karşılıklı iki çift köşe"],
            ["6", "Altı köşenin hepsi"],
          ],
          caption: "Beş kişiyle adil oynanamaz: oyunculardan birinin karşısında kimse olmaz.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            tint: [
              { camp: 3, color: 0 },
              { camp: 0, color: 1 },
            ],
          },
          alt: "Altı köşeli yıldız tahta: alttaki köşede on pembe bilye, üstteki köşede on fıstık yeşili bilye. Her oyuncunun hedef köşesi kendi rengine boyanmış: pembe yukarıda, yeşil aşağıda.",
          caption: "İki kişilik bir oyun: pembe alttan başlayıp yukarıya yarışır, yeşil de tersine.",
        },
      ],
    },
    {
      heading: "Hareket: adımlar ve atlamalar",
      blocks: [
        {
          type: "p",
          text: "Oyuncular sırayla oynar ve her turda **bir bilye** oynatır. Hamle şunlardan biridir:",
        },
        {
          type: "ul",
          items: [
            "**Adım:** bilyenin hemen yanındaki altı delikten birine, boşsa.",
            "**Atlama:** senin ya da başkasının, yandaki **tek** bir bilyenin üstünden, hemen arkasındaki boş deliğe.",
          ],
        },
        {
          type: "p",
          text: "Bir atlamadan sonra indiğin yerden, istediğin yöne, yapabildiğin kadar **yeniden atlayabilirsin**. Bu zincir oyunun kalbidir: iyi bir zincir tek turda tahtanın yarısını geçer. Adımla atlama karıştırılamaz: adım atınca turun biter.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            marbles: ["-3,4:0", "-2,2:1"],
            path: ["-3,5", "-3,3", "-1,1"],
          },
          alt: "Yıldız tahta. Alttaki köşenin ön sırasındaki pembe bir bilye, hemen önündeki pembe bilyenin, sonra da yeşil bir bilyenin üstünden atlıyor ve iki delik ileriye iniyor; kesikli çizgi yeşil bir halkada bitiyor.",
          caption: "Tek turda iki atlama: önce kendi bilyenin, sonra rakibinkinin üstünden. Hiçbiri alınmaz, ikisi de yerinde kalır.",
        },
      ],
    },
    {
      heading: "Hiçbir taş alınmaz",
      blocks: [
        {
          type: "p",
          text: "Damadan farklı olarak, üstünden atlanan bilyeler **tahtada kalır**. Başkalarının bilyeleri senin için sadece basamaktır, seninkiler de onlar için. Bu yüzden çok oyunculu oyunlarda tahtanın ortası kalabalık ve hareketli olur.",
        },
      ],
    },
    {
      heading: "Hedef üçgenine ulaşmak",
      blocks: [
        {
          type: "p",
          text: "Bir bilye hedef üçgenine girdikten sonra üçgenin **içinde** hareket edebilir ama artık dışarı çıkamaz. Hedefinin **10 deliğinin hepsini** ilk dolduran kazanır.",
        },
        {
          type: "p",
          text: "**Engelleme kuralı:** bir rakip seni durdurmak için hedefinde bir bilyesini bırakabilir. GameLake'in de kullandığı yaygın modern kurala göre, **hedefindeki bütün delikler dolduğu** ve bu bilyelerden **en az biri** senin olduğu anda kazanırsın. Yani birinin üçgeninde oyalanmak hiçbir işe yaramaz.",
        },
      ],
    },
    {
      heading: "GameLake'te oynamak",
      blocks: [
        {
          type: "ul",
          items: [
            "[Çin damasını](/tr/oyunlar/cin-damasi/) kaplumbağa Hops'a karşı **Kolay, Orta ya da Zor** seviyede oyna; daha kalabalık masalarda göldeki arkadaşları da katılır.",
            "Tek cihazı elden ele dolaştırmak için **Arkadaşlar**'ı seç ya da **Çevrimiçi**'ni seçip bir bağlantı gönder: 2, 3, 4 ya da 6 oyuncu.",
            "Bir bilyeye dokun (ya da sürükle), sonra parlayan bir deliğe: küçük nokta adım, halka atlamadır.",
            "Takıldın mı? **Öğret** iyi bir hamle gösterir ve nedenini söyler.",
          ],
        },
        {
          type: "p",
          text: "Merdivenler ve geride bilye bırakmamak gibi taktikler için [Çin daması strateji rehberimizi](/tr/rehberler/cin-damasi-stratejisi/) oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Çin damasında her oyuncunun kaç bilyesi var?",
      "On; yıldızın bir köşesini doldururlar.",
    ],
    [
      "Çin damasında kendi bilyelerinin üstünden atlayabilir misin?",
      "Evet. Hemen arkasındaki delik boş olduğu sürece, senin ya da rakibin olsun, tek duran herhangi bir bilyenin üstünden atlayabilirsin.",
    ],
    [
      "Çin damasında birden fazla atlama yapılabilir mi?",
      "Evet. Bir atlamadan sonra, her atlama kurala uygun olduğu sürece, indiğin yerden istediğin yöne atlamaya devam edebilirsin.",
    ],
    [
      "Çin daması 5 kişiyle oynanır mı?",
      "Adil bir şekilde oynanmaz: bir oyuncunun karşısında kimse olmaz. Oyun 2, 3, 4 ya da 6 kişiyle oynanır.",
    ],
    [
      "Biri üçgenimde bilye bırakırsa ne olur?",
      "Modern kurala göre, hedefindeki bütün delikler dolduğu ve oradaki bilyelerden en az biri senin olduğu anda kazanırsın.",
    ],
    [
      "Çin daması Çin'den mi çıktı?",
      "Hayır. Oyun 1892'de Almanya'da Stern-Halma adıyla icat edildi. Çin daması (İngilizce Chinese Checkers) adı, 1920'lerin sonunda Amerikalı satıcılardan geliyor.",
    ],
  ],
  related: ["chinese-checkers-strategy", "how-to-play-checkers", "checkers-rules-jumps-kings", "how-to-play-reversi"],
};

export default article;
