import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-nine-mens-morris",
  slug: "dokuz-tas-nasil-oynanir",
  game: "morris",
  title: "Dokuz Taş Nasıl Oynanır? Kurallar ve Tahta",
  seoTitle: "Dokuz Taş Nasıl Oynanır? Kurallar | GameLake",
  description: "Yeni başlayanlar için Dokuz Taş kuralları: tahta, taş dizme ve oynatma, üçlü (dokuz), taş alma, üç taşla uçma ve nasıl kazanılır.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Dokuz Taş'ta her oyuncunun **9 taşı** vardır. Önce taşları sırayla tahtadaki 24 noktaya **dizersiniz**, sonra çizgiler boyunca komşu boş noktaya **kaydırırsınız**. Bir çizgi üzerinde yan yana gelen üç taşın bir **üçlü** (dokuz) yapar ve **rakibin bir taşını almanı** sağlar. Rakibin **iki taşı** kaldığında ya da **hamle yapamadığında** kazanırsın.",
  sections: [
    {
      heading: "Tahta",
      blocks: [
        { type: "p", text: "Tahta, iç içe üç kareden ve bu karelerin kenar ortalarından geçen dört çizgiden oluşur: taşların durduğu **24 nokta**. Kenar ortalarındaki noktaların dörde kadar komşusu vardır; köşelerin yalnızca iki." },
        {
          type: "ul",
          items: [
            "İki oyuncu: Beyaz ve Siyah, her birinin 9 taşı var.",
            "İlk Beyaz oynar.",
            "[Dokuz Taş'ı online oyna](/tr/oyunlar/dokuz-tas/): Hops'a ya da bir arkadaşına karşı.",
          ],
        },
      ],
    },
    {
      heading: "1. aşama: taş dizme",
      blocks: [{ type: "p", text: "Sırayla, 18 taşın hepsi tahtaya girene kadar herhangi bir boş noktaya birer taş koyun. Dizme sırasında bile yan yana üç taş üçlü sayılır." }],
    },
    {
      heading: "2. aşama: taş oynatma",
      blocks: [{ type: "p", text: "Artık sırayla taşlarından birini bir çizgi boyunca **komşu boş noktaya** kaydırırsın. Taşların üzerinden atlanmaz. Sıran geldiğinde hiç geçerli hamlen yoksa kaybedersin." }],
    },
    {
      heading: "Üçlüler ve taş alma",
      blocks: [
        {
          type: "ul",
          items: [
            "**Üçlü**, aynı çizgi üzerinde yan yana duran üç taşındır (yatay ya da dikey, asla çapraz değil).",
            "Bir üçlüyü **kapattığında** rakibin bir taşını tahtadan alırsın.",
            "Bir **üçlünün içindeki** taşı alamazsın; ancak rakibin bütün taşları üçlüdeyse alabilirsin.",
            "Bir üçlüyü açıp sonraki bir hamlede yeniden kapatmak yeni üçlü sayılır.",
          ],
        },
      ],
    },
    {
      heading: "Uçma",
      blocks: [{ type: "p", text: "Bir oyuncunun **üç taşı** kaldığında **uçabilir**: taşını yalnızca komşu noktaya değil, herhangi bir boş noktaya götürebilir. Uçma oyun sonunu kazanmayı çok zorlaştırır, bu yüzden birçok kişi bu kuralsız oynar (GameLake'te Uçmak yok anahtarı var)." }],
    },
    {
      heading: "Oyun nasıl biter",
      blocks: [
        {
          type: "table",
          head: ["Bitiş", "Sonuç"],
          rows: [
            ["Rakibin 2 taşı kaldı", "Kazanırsın"],
            ["Rakibin geçerli hamlesi yok", "Kazanırsın"],
            ["Aynı konum üç kez", "Berabere"],
            ["Üçlüsüz 50 hamle", "Berabere"],
          ],
        },
      ],
    },
  ],
  faq: [
    ["Her oyuncunun kaç taşı olur?", "Dokuzar; oyunun adı da buradan gelir. Oniki Taş, çaprazları olan bir tahtada on iki taşla oynanır."],
    ["Üçlüdeki bir taş alınabilir mi?", "Yalnızca rakibin bütün taşları üçlüdeyse."],
    ["Dokuz Taş'ta uçma nedir?", "Yalnızca üç taşı kalan oyuncu taşını herhangi bir boş noktaya götürebilir. Birçok oyuncu bu kuralı kapatır."],
    ["İlk kim oynar?", "Beyaz. GameLake'te Hops'a karşı Beyaz oynarsın; online oyunlarda renkler her oyunda değişir."],
  ],
  related: ["nine-mens-morris-strategy", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
