import type { TranslatedArticle } from "../types";

/** Medium level 1 of the game, as the diagram's example field. */
const level = [
  "............",
  "SSSSSSSSSSSS",
  "aaaaaGaaaaaa",
  "bbbbbbbbbbbb",
  "SSSSSSSSSSSS",
  "ccccccGccccc",
  "dddddddddddd",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "blok-kirma-oyunu-nasil-oynanir",
  game: "brickbreaker",
  title: "Blok Kırma Oyunu Nasıl Oynanır? Kurallar ve Güçler",
  seoTitle: "Blok Kırma Oyunu Nasıl Oynanır? Kurallar | GameLake",
  description:
    "Blok Kırma nasıl oynanır: raketi kaydır, topu sektir, bütün blokları kır. Kurallar, blok türleri, güçlendirmeler, puanlar, canlar ve Günlük bölüm.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Blok kırma oyununda ekranın altında bir raketi sağa sola kaydırır ve bir topu yukarıdaki blok duvarına sektirirsin. Topun çarptığı her blok çatlar ya da kırılır; bölümü kazanmak için hepsini temizle. Top raketinin yanından geçip düşerse bir can kaybedersin. Yani bütün oyun, **topu oyunda tutarken** onu **kalan bloklara yöneltmekten** ibarettir.",
  sections: [
    {
      heading: "Blok Kırma oyununun amacı",
      blocks: [
        {
          type: "p",
          text: "Bir blok kırma bölümünde ekranın üstünde bir blok duvarı, altta bir raket ve aralarında bir top vardır. Top kendi kendine hareket eder; duvarlardan, tavandan, bloklardan ve raketinden seker. Senin tek işin, top asla yanından düşmesin diye raketi oynatmaktır.",
        },
        {
          type: "p",
          text: "GameLake'te raket yüzen bir **kütük**, top bir **inci**, bloklar da göldeki **kabuklar, taşlar ve buz bloklarıdır**. Kırılabilen her blok kırıldığında bölüm biter. Oyunu kazanmak için Kolay, Orta ya da Zor'un beş bölümünün hepsini temizle.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Bir Blok Kırma sahası: en üstte bir sıra gri taş, altında iki altın kabukla birlikte pembe, sarı, gri, yeşil ve mavi kabuk sıraları, suyun ortasında bir inci ve en altta kütükten bir raket.",
          caption:
            "Orta'nın 1. bölümü: üstte taşlar, kabuk sıraları, iki altın kabuk ve altta bekleyen kütük.",
        },
      ],
    },
    {
      heading: "Adım adım nasıl oynanır",
      blocks: [
        {
          type: "ol",
          items: [
            "**Raketi oynat.** Telefonda gölün herhangi bir yerinde sürükle: kütük parmağının hareketini izler, böylece başparmağın asla inciyi kapatmaz. Bilgisayarda fareyi oynat ya da ok tuşlarını basılı tut.",
            "**Topu at.** İnci başta kütüğün üstünde durur. Yukarı göndermek için parmağını kaldır, tıkla ya da Boşluk'a bas. Beklersen birkaç saniye sonra kendiliğinden gider.",
            "**Sektirmeye devam et.** İnci her aşağı indiğinde kütüğü altına getir. Kütüğün neresine düştüğü, sonra nereye gideceğini belirler (aşağıya bak).",
            "**Bütün blokları kır.** Kırılabilen son blok da gidince bölüm temizlenir ve inci kütüğe dönmüş olarak sıradaki bölüm başlar.",
            "**Canların bitmesin.** Kütüğün yanından düşen inci göle batar ve bir cana mal olur. Kolay'da 5, Orta ve Zor'da 3 canla başlarsın.",
          ],
        },
      ],
    },
    {
      heading: "Raket topu nasıl yönlendirir",
      blocks: [
        {
          type: "p",
          text: "Top raketten ayna gibi sekmez. Düştüğü nokta yeni yönünü belirler: **orta** onu neredeyse dik yukarı gönderir, bir **uca** doğru gittikçe o tarafa daha çok yatar; dikeyden yaklaşık 62 dereceye kadar. Oyunun en önemli kuralı budur, çünkü nişanı böyle alırsın.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "Kütükten bir raket ve ondan yükselen beş ok: ortadan dik yukarı, yarı yoldan biraz dışa yatık ve her iki uçtan dışa doğru çok yatık.",
          caption:
            "İncinin kütüğe düştüğü yer açısını belirler: ortadan dik yukarı, uçlara doğru yana daha yatık.",
        },
        {
          type: "tip",
          text: "Top asla yatay uçamaz. Nasıl sekerse seksin her zaman belli bir açıyla yükselir ya da alçalır; hiçbir şey kırmayan bir döngüye takılırsa oyun onu hafifçe yeni bir yola iter.",
        },
      ],
    },
    {
      heading: "Blok türleri",
      blocks: [
        {
          type: "table",
          head: ["Blok", "Kaç vuruşta kırılır", "Puan"],
          rows: [
            ["Kabuk (pembe, sarı, yeşil, mavi, mor, turuncu)", "1", "10"],
            ["Taş (gri)", "2", "25"],
            ["Buz bloğu", "3", "40"],
            [
              "Altın kabuk (içinde inci olan)",
              "1, ve her zaman bir güçlendirme düşürür",
              "50",
            ],
            ["Yosunlu kaya", "Hiç kırılmaz", "0"],
          ],
          caption:
            "Taşlar ilk vuruşta çatlar, buzda da her vuruşta çatlaklar derinleşir; böylece kırılmaya ne kadar yakın olduklarını görürsün.",
        },
        {
          type: "p",
          text: "Bölümü temizlemek için yosunlu kayaları kırman gerekmez. Yolu kesmek için oradadırlar: top onlardan seker, yani boşlukları korurlar ve kullanman gereken açıları değiştirirler.",
        },
      ],
    },
    {
      heading: "Güçlendirmeler",
      blocks: [
        {
          type: "p",
          text: "Bazı bloklar kırılınca bir baloncuk düşürür; altın kabukların hepsi düşürür. Gücünü almak için baloncuğu kütükle yakala; kaçırırsan göle batar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 44,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "Yan yana beş güçlendirme baloncuğu: çift oklu sarı, üç noktalı pembe, sarmallı mavi, fincan şekilli açık yeşil ve küçük kaplumbağa yüzlü yeşil.",
          caption:
            "Soldan sağa: Uzun kütük, Üç inci, Yavaş inci, Yapışkan kütük ve Lazer kaplumbağa.",
        },
        {
          type: "table",
          head: ["Güçlendirme", "Ne yapar", "Ne kadar sürer"],
          rows: [
            [
              "Uzun kütük",
              "Kütük yaklaşık yarısı kadar uzar",
              "14 saniye",
            ],
            [
              "Üç inci",
              "Oyundaki her inci üçe bölünür (aynı anda en fazla 6)",
              "Düşene kadar",
            ],
            [
              "Yavaş inci",
              "İnci hızının yaklaşık %60'ıyla hareket eder",
              "10 saniye",
            ],
            [
              "Yapışkan kütük",
              "İnci düşünce kütüğe yapışır, böylece bırakmadan önce hareket edip nişan alabilirsin",
              "12 saniye",
            ],
            [
              "Lazer kaplumbağa",
              "Kütüğe küçük bir kaplumbağa oturur ve saniyede iki kez üstündeki bloklara ateş eder",
              "8 saniye",
            ],
          ],
        },
        {
          type: "p",
          text: "Gölün üst köşesindeki küçük baloncuklar hangi güçlendirmelerin açık olduğunu ve her birinin ne kadar süresi kaldığını gösterir. Can kaybetmek hepsini bitirir.",
        },
      ],
    },
    {
      heading: "Puanlar ve kombolar",
      blocks: [
        {
          type: "p",
          text: "Her blok kırıldığında puanını verir. Top kütüğe değmeden art arda birkaç blok kırarsan bir **kombo** kurarsın: 4. ile 6. bloklar iki kat, 7. ile 9. üç kat puan verir ve bu böyle **×5**'e kadar gider. Bir bölümü temizlemek 200 puan ekler, bütün oyunu bitirmek de kalan her can için 100 puan ekler.",
        },
        {
          type: "p",
          text: "Top kırdığın her blokla biraz da hızlanır, yani bölümün sonu başından daha hızlıdır. Kolay ve Orta'da bölüm temizlemek bir can geri verir (bir sınıra kadar); bu da beş bölümlük bir oyunu yeni başlayanlar için adil kılar.",
        },
      ],
    },
    {
      heading: "Kolay, Orta, Zor, Günlük ve Yarış",
      blocks: [
        {
          type: "ul",
          items: [
            "**Kolay**: geniş bir kütük, yavaş bir inci, 5 can ve kolay kabuk bölümleri. Küçük oyuncular için ideal.",
            "**Orta**: normal bir kütük, 3 can, daha çok taş ve buz, bir de ilk yosunlu kayalar.",
            "**Zor**: kısa bir kütük, hızlı bir inci, fazladan can yok ve kayaların blokları dar boşlukların arkasına sakladığı bölümler.",
            "**Günlük**: her gün herkes için aynı olan yeni bir bölüm; Orta kurallarıyla oynanır ve kendi sıralaması vardır.",
            "**Yarış**: bir arkadaşınla (ya da Hızlı eşleşme ile bir yabancıyla) aynı güçlendirmelerle aynı bölümlerde oyna. İki buçuk dakika sonunda en yüksek puan kazanır.",
          ],
        },
        {
          type: "p",
          text: "Oyunun altında bir de **Klasik görünüm** düğmesi var: gölü siyah zemin üzerinde renkli blok sıraları, düz bir raket ve kare bir topla retro bir atari ekranına çevirir.",
        },
        {
          type: "tip",
          text: "Oyunda yeni misin? **Öğret**'e bas. İnci her düştüğünde Hops nereye ineceğini, onu yakalaman gereken yeri gösteren soluk bir kütüğü ve incinin sonra seçtiği bir bloğa gideceği çizgiyi çizer, bunu tek cümleyle de söyler. İnci biraz yavaşlar; yardımlı oyunlar alıştırma sayılır, sıralamaya girmez.",
        },
      ],
    },
  ],
  faq: [
    [
      "Blok Kırma oyununun amacı nedir?",
      "Topu raketinden sektirerek ekrandaki bütün blokları kırmak, topu raketin yanından düşürmeden. Kaybettiğin her top bir cana mal olur; canların bitmeden bölümü temizle.",
    ],
    [
      "Telefonda raket nasıl kontrol edilir?",
      "Oyunun herhangi bir yerinde sürükle. Raket parmağının altında durmaz, parmağının hareketini izler; böylece başparmağın ekranın altındayken yön verebilir ve topu görmeye devam edersin.",
    ],
    [
      "Gri kayaları kırmam gerekiyor mu?",
      "Hayır. Yosunlu kayalar kırılamaz ve sayılmaz. Bütün kabuklar, taşlar, buz blokları ve altın kabuklar gidince bölüm temizlenir.",
    ],
    [
      "Bir güçlendirmeyi kaçırırsam ne olur?",
      "Göle batar ve kaybolur. Güçlendirmeler bir bonustur; peşinden koşarken topu kaybetmektense birini bırakmak genelde daha iyidir.",
    ],
    [
      "Kaç bölüm var?",
      "Kolay, Orta ve Zor'da beşer el yapımı bölüm, artı her gün yeni bir Günlük bölüm. Çevrim içi yarışlar Orta ve Zor bölümlerini karışık sırayla kullanır.",
    ],
  ],
  related: [
    "brick-breaker-tips",
    "brick-breaker-history",
    "how-to-play-bubble-shooter",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
