import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-101-okey",
  slug: "101-nasil-oynanir",
  game: "okey101",
  title: "101 Nasıl Oynanır: Kurallar, El Açma ve Puanlama",
  seoTitle: "101 Nasıl Oynanır: Kurallar ve Puan | GameLake",
  description: "101 okey kuralları: 106 taş ve okey, taş çekme ve atma, seri, per ve çift, 101 puanla el açma, masaya işleme, cezalar ve puan hesaplama.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "101 Okey, **dört kişiyle** ve **106 taşla** oynanan bir Türk taş oyunudur. Herkese **21 taş** dağıtılır (başlayana 22). Sıran gelince **taş çekersin**, açabiliyorsan per açarsın ve **bir taş atarsın**. Bir elde **101 puan ya da daha fazla** seri ve per indirerek ya da **beş çiftle** elini **açarsın**; sonra masadaki her pere işleyebilirsin. Her şeyini ilk açan eli bitirir, son elden sonra **en düşük toplam** kazanır.",
  sections: [
    {
      heading: "Taşlar ve okey",
      blocks: [
        {
          type: "p",
          text: "101 normal bir okey takımıyla oynanır: kırmızı, sarı, mavi ve siyahta **1'den 13'e ikişer** olmak üzere **106 taş** ve **iki sahte okey**. Bir taş **gösterge** olarak açılır. Aynı renkte bir büyüğü **okeydir**: iki okey de jokerdir, her taşın yerine geçer. Sahte okeyler okeyin kendi taşı yerine kullanılır.",
        },
        {
          type: "ul",
          items: [
            "Başlayana **22**, diğerlerine **21 taş** düşer; ortada yirmi kadar taş kalır.",
            "Oyun sağa doğru döner. Başlayan çekmeden per açar (açabiliyorsa) ve bir taş atar.",
            "[101 Okey oyna](/tr/oyunlar/101-okey/): ücretsiz, tekli ya da eşli.",
          ],
        },
      ],
    },
    {
      heading: "Bir el nasıl geçer",
      blocks: [
        {
          type: "p",
          text: "Her sıra aynı üç adımdan oluşur: bir taş çek, istiyorsan ve açabiliyorsan per aç, sonra sağındaki oyuncuya bir taş at.",
        },
        {
          type: "ul",
          items: [
            "Ortadaki destenin üstünden **çek** ya da solundaki oyuncunun attığı taşı al. Onu ancak **bu el masada kullanacaksan** alabilirsin; kullanamıyorsan geri koy.",
            "Per **aç** ya da (açtıysan) masaya taş **işle**.",
            "Bir taş **at**. Her sıra bir taş atarak biter, sonuncusu da.",
          ],
        },
      ],
    },
    {
      heading: "Seri, per ve çift",
      blocks: [
        {
          type: "ul",
          items: [
            "**Seri**, aynı renkte art arda en az üç taştır: kırmızı 4-5-6-7 gibi. **1 sadece küçük sayılır**: 1-2-3 seridir, 12-13-1 değildir.",
            "**Per**, aynı sayının farklı renklerde üç ya da dört taşıdır: siyah, mavi ve sarı 12 gibi.",
            "**Çift**, aynı iki taştır: iki kırmızı 9 gibi. Çiftler ancak çiftten açarsan sayılır.",
            "Okey (joker) bir seride ya da perde her yeri doldurabilir.",
          ],
        },
      ],
    },
    {
      heading: "101 ile el açmak",
      blocks: [
        {
          type: "p",
          text: "Masaya dokunmadan önce **elini açman** gerekir. Bir elde, sayıları toplamı **101 ya da daha fazla** olan seri ve perleri indir. Okey, yerine geçtiği taş kadar sayılır. Bunun yerine **beş çiftle** de açabilirsin, ama o zaman el boyunca çift oynarsın.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Seri · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Per · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Seri · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "Üç perden oluşan bir açılış: 46 puanlık kırmızı 10-11-12-13, 36 puanlık siyah, mavi ve sarı 12'ler ve mavi 8 yerine geçen okeyle mavi 7, okey, mavi 9 (24 puan). Toplam 106 puan.",
          caption: "Toplam 106 puanlık üç per: açmaya yeter. Okey (burada sarı 13) mavi 8'in yerine geçiyor.",
        },
        {
          type: "ul",
          items: [
            "Puan, taşların üzerindeki sayılardır: 13'lerden bir per 39, 1-2-3 serisi sadece 6 eder.",
            "**Son taş hariç her şeyi** tek seferde açabiliyorsan 101'in altında da açabilirsin. Böyle bitirmek (elden bitmek) çift yazar.",
            "Oyunda perin taşlarına dokunup Diz'e bas: per açılış tepsine gider. Tepside 101 görünce Aç'a bas.",
          ],
        },
      ],
    },
    {
      heading: "Açtıktan sonra",
      blocks: [
        {
          type: "ul",
          items: [
            "Sonraki sıralarda kendi türünde (seri ve per ya da çift) yeni perler aç.",
            "Masadaki her seriye ve pere, kendininkine ya da başkasınınkine taş **işle**: kırmızı 5-6-7'nin ucuna kırmızı 8, eksik renk perin dördüncü taşı olur.",
            "Çiftlere kimse işleyemez; masadaki okey konduğu yerde kalır.",
            "Atmak için bir taş bırak: son taş hariç her şeyi açıp sonuncuyu atarak bitirirsin.",
          ],
        },
      ],
    },
    {
      heading: "Cezalar ve puan hesaplama",
      blocks: [
        {
          type: "p",
          text: "Puan golf gibi işler: **düşük olan iyidir**. Her elin puanı toplamına eklenir ve anlaşılan el sayısı bitince en düşük toplam kazanır.",
        },
        {
          type: "ul",
          items: [
            "Eli bitiren **−101** yazar.",
            "Diğerleri **elinde kalan taşların sayılarını** yazar; elde kalan okey **101** sayılır. **Hiç açamayan** **202** yazar.",
            "**Okey atarak** ya da **çiftten açıp** bitirmek her şeyi ikiye katlar (ikisi birden dört kat). Çiftten açan oyuncu da iki kat öder.",
            "**Elden bitmek** (tüm taşlar tek seferde): bitirene −202, diğerlerine 404.",
            "**101 ceza**: okey atmak ya da masadaki bir pere işlenebilecek taşı atmak.",
            "Ortadaki taşlar biterse kimse eli kazanmaz: herkes elindekini yazar, hiç açamayan 202.",
          ],
        },
      ],
    },
    {
      heading: "Eşli 101",
      blocks: [
        {
          type: "p",
          text: "Eşli oyunda karşılıklı oturanlar takımdır: sen ve Pip, Hops ve Shelly'ye karşı. Herkes normal puanlanır, eli bitirenin eşi o el **0** yazar ve toplamı düşük olan takım kazanır.",
        },
      ],
    },
    {
      heading: "İpuçları",
      blocks: [
        {
          type: "ul",
          items: [
            "**Açmadan önce say.** Istakanı perlere göre diz ve topla; 101'e ne kadar kaldığını görürsün.",
            "**Büyük taşlar hızlı açar** ama elinde kalırsa en çok onlar yazar. Erken aç.",
            "**Okeyi sakla**, açılışında kullan ve asla atma: 101 puandır.",
            "**Atmadan önce masaya bak.** Bir pere işlenen taş rakibe 101 puanlık bir hediyedir.",
            "**Çift kumardır.** Altı yedi çift hızlı açar, ama elinde kalan her şey iki kat yazar.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["101'de kaç taş dağıtılır?", "Herkese 21, başlayana 22 taş. Başlayan açabiliyorsa per açar ve çekmeden bir taş atar."],
    ["101 puanın altında açılır mı?", "Sadece son taş hariç bütün taşlarını aynı sırada açıp bitirirsen (elden bitme). Yoksa 101 puanlık seri ve per ya da beş çift gerekir."],
    ["Yandakinin attığı taşı alabilir miyim?", "Evet, solundaki oyuncunun az önce attığı taşı; ama yalnızca aynı sırada masada kullanacaksan."],
    ["101 ile okey aynı mı?", "Hayır. Normal okeyde 14 taşı ıstakanda dizerek bitirirsin, masaya bir şey açılmaz. 101'de masaya açar, perlere işler ve elinde kalanla puan yazarsın."],
  ],
};

export default article;
