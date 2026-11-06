import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "nine-mens-morris-strategy",
  slug: "dokuz-tas-taktikleri",
  game: "morris",
  title: "Dokuz Taş Taktikleri: Nasıl Kazanılır?",
  seoTitle: "Dokuz Taş Taktikleri: Nasıl Kazanılır? | GameLake",
  description: "Dokuz Taş'ta kazanmanın yolları: kavşak noktalarını al, üçlü kovalamak yerine engelle, çifte üçlü kur ve taşlarını hareketli tut.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Dokuz Taş'ta kazanmak için **taş dizerken kavşak noktalarını al** (kenar ortaları dört çizgiyi birleştirir), kendi üçlülerin peşinden koşmak yerine **rakibin ikililerini engelle** ve bir **çifte üçlü** kurmaya çalış: iki üçlü arasında gidip gelen bir taş her hamlede bir taş alır. Her şeyden önemlisi, **taşların hareket edebilsin**: hamle yapamayan kaybeder.",
  sections: [
    {
      heading: "Dizme: konum üçlüden önemli",
      blocks: [
        { type: "p", text: "Dizme aşamasında hemen bir üçlü yapmak cazip gelir, ama aceleyle kurulan üçlü taşlarını genelde bir yere yığar ve sıkıştırır. İyi oyuncular **hareket alanını** düşünerek dizer: kenar ortalarındaki noktaların dört komşusu vardır, köşelerin yalnızca iki." },
        {
          type: "table",
          head: ["Nokta türü", "Komşu", "Dizerken değeri"],
          rows: [
            ["Ortadaki karenin kenar ortaları", "4", "En iyi"],
            ["Dış ya da iç karenin kenar ortaları", "3", "İyi"],
            ["Köşeler", "2", "En zayıf"],
          ],
        },
        { type: "tip", text: "Rakibin üçüncü noktası boş bir ikilisi olduğunda, önce kendi üçlünü kapatamıyorsan onu engelle." },
      ],
    },
    {
      heading: "Çifte üçlü",
      blocks: [
        { type: "p", text: "**Çifte üçlü** (yürüyen üçlü de denir), bir taşın bir üçlüden çıkıp ötekine girebildiği bir dizilimdir. Böylece her hamle bir üçlü kapatır ve bir taş alır; rakip bunu çok nadiren durdurabilir. Taş oynatma aşamasında böyle bir dizilim kurmak genelde oyunu kazandırır." },
        {
          type: "ol",
          items: [
            "Ortak bir noktası olan ve her birinde iki taşın bulunan iki çizgi hazırla.",
            "Ortak noktadaki taşı ileri geri oynat.",
            "Her hamlede bir taş al; seni engelleyebilecek taşları hedef al.",
          ],
        },
      ],
    },
    {
      heading: "Oynatma: alanını koru",
      blocks: [
        {
          type: "ul",
          items: [
            "Geçerli hamlelerini say: neredeyse sıkıştıysan, üçlü kovalamadan önce kendine yer aç.",
            "Taşları kıstır: rakibin taşlarını çevirip hamlesiz bırak; bu, senin daha az taşın olsa bile kazandırır.",
            "Önce engelleyeni al: bir üçlü kapattığında, bir sonraki üçlünü engelleyen taşı tahtadan çıkar.",
          ],
        },
      ],
    },
    {
      heading: "Uçmalı oyun sonu",
      blocks: [
        { type: "p", text: "Rakibin uçabildiğinde her yerdeki her üçlüyü engelleyebilir; bu yüzden **aynı anda iki tehdit** gerekir: üçlü olmasına bir hamle kalmış iki çizgi. Rakip yalnızca birini engelleyebilir. Uçma kapalıysa asıl silah taşları kıstırmaktır." },
        { type: "p", text: "[Dokuz Taş](/tr/oyunlar/dokuz-tas/)'ta Zor seviyede Hops'a karşı pratik yap ve onun hamlesini ve nedenini görmek için **Öğret**'e dokun." },
      ],
    },
  ],
  faq: [
    ["Dokuz Taş'ta en iyi açılış nedir?", "Tek bir en iyi hamle yok, ama kenar ortalarına, özellikle ortadaki karenin kenar ortalarına taş koymak en çok seçeneği açık tutar."],
    ["Dokuz Taş çözülmüş bir oyun mu?", "Evet: iki taraf da kusursuz oynarsa oyun berabere biter; bunu 1990'larda bilgisayarlar gösterdi."],
    ["Çifte üçlü nasıl durdurulur?", "Kurulmadan engelleyerek: boş bir noktayı paylaşan, ikişer taşlı iki çizgiye dikkat et ve oraya taş koy."],
    ["Fırsat varken hep üçlü yapmalı mıyım?", "Oynatma aşamasında genelde evet. Dizme aşamasında rakibi engellemek ya da iyi bir noktayı almak çoğu zaman daha iyidir."],
  ],
  related: ["how-to-play-nine-mens-morris", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
