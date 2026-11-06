import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "mini-golf-nasil-oynanir",
  game: "minigolf",
  title: "Mini Golf Nasıl Oynanır? Kurallar, Par ve Puanlama",
  seoTitle: "Mini Golf Nasıl Oynanır? Kurallar ve Par | GameLake",
  description:
    "Sade bir dille mini golf kuralları: nasıl vurulur, par ne demek, skor nasıl tutulur, su ve saha dışı cezaları, birdie, bogey ve tek vuruşta delik.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Mini golfte topu başlangıç noktasından deliğe olabildiğince az vuruşla sokarsın. Her deliğin bir **parı** vardır: iyi bir oyuncunun ihtiyaç duyduğu vuruş sayısı (genelde 2 ya da 3). Her vuruşu say, top suya ya da saha dışına giderse **bir ceza vuruşu** ekle; bütün deliklerden sonra **en düşük toplam kazanır**.",
  sections: [
    {
      heading: "Temel kurallar",
      blocks: [
        {
          type: "p",
          text: "Mini golf (minyatür golf de denir) yalnızca put vuruşlarından oluşan golftür. Her delik kısa, duvarlarla çevrili bir pisttir: bir ucunda başlangıç noktası, öbür ucunda delik, aralarında da engeller vardır: rampalar, tamponlar, tüneller, su ve meşhur yel değirmeni.",
        },
        {
          type: "ol",
          items: [
            "Topunu başlangıç noktasına (başlama halısına) koy ve deliğe doğru vur.",
            "Topu durduğu yerden oyna. Her vuruş, minicik bir dokunuş bile olsa, bir **vuruş** sayılır.",
            "Top deliğe düşene kadar vurmaya devam et. Delik böylece biter.",
            "O delikteki vuruş sayını yaz, sonra herkes bir sonraki deliğe geçer.",
            "Son delikten sonra (genelde 9 ya da 18) vuruşları topla. **En düşük toplam kazanır**.",
          ],
        },
        {
          type: "p",
          text: "Gerçek sahalar birkaç ev kuralı ekler ve bunlar yerden yere değişir. En yaygınları: yeniden vurmadan önce topun durmasını bekle, deliğe en uzak oyuncu önce vurur, duvara yaslanmış bir top duvardan bir sopa başı uzaklığa çekilebilir ve zor bir delik herkesi bekletmesin diye **delik başına en fazla vuruş sayısı** vardır (genelde 6).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 270, power: 72.5 }],
          },
          alt: "Yukarıdan görülen bir mini golf deliği: etrafı taş duvarla çevrili yeşil bir alan, ortada açık suyun üzerinden geçen dar bir ahşap iskele, altta başlangıç noktası ve üstte açık yeşil bayraklı delik. Noktalı bir çizgi başlangıçtaki toptan dümdüz, iskelenin üstünden deliğe gidiyor.",
          caption:
            "GameLake'in Kolay parkurunun 3. deliği: başlangıç altta, delik üstte, iskelenin yanında açık su. Düz ve orta sertlikte bir vuruş tek vuruşta delik olur.",
        },
      ],
    },
    {
      heading: "Mini golfte par ne demek?",
      blocks: [
        {
          type: "p",
          text: "**Par**, iyi bir oyuncunun bir delik için ihtiyaç duyması beklenen vuruş sayısıdır. Mini golfte genelde 2 ya da 3'tür; uzun ya da zor bir delik için arada bir par 4 olur. Bütün deliklerin parlarını toplarsan parkurun parını bulursun.",
        },
        {
          type: "p",
          text: "Skorun çoğu zaman para göre verilir: \"par\" ona eşit olduğun, \"+3\" üç vuruş fazla, \"−2\" iki vuruş eksik demektir. Golfte tek bir delikteki her sonucun da bir adı vardır:",
        },
        {
          type: "table",
          head: ["Adı", "Delikteki vuruş", "Par 3'te örnek"],
          rows: [
            ["Tek vuruşta delik (ace)", "1", "1"],
            ["Eagle", "Parın 2 altı", "1"],
            ["Birdie", "Parın 1 altı", "2"],
            ["Par", "Tam par", "3"],
            ["Bogey", "Parın 1 üstü", "4"],
            ["Double bogey", "Parın 2 üstü", "5"],
          ],
          caption:
            "Par 3'te tek vuruşta delik aynı zamanda eagle'dır; çoğu oyuncu yine de buna tek vuruşta delik der.",
        },
        {
          type: "p",
          text: "GameLake'te her par, deliği gerçek oyun fiziğiyle oynayan bir çözücüyle belirlendi: par, binde bir tutan bir hile vuruşuyla değil, nişanın ya da gücün biraz kaysa bile işe yarayan vuruşlarla gereken en az vuruş sayısıdır.",
        },
      ],
    },
    {
      heading: "Skor nasıl tutulur",
      blocks: [
        {
          type: "p",
          text: "Her oyuncu için bir satır, her delik için bir sütun olan bir skor kartı kullan. Her delikten sonra, ceza vuruşları dahil kaç vuruş sürdüğünü yaz. Sonunda her satırı topla. Her deliğin parını en üste yazmak işe yarar; böylece herkes oyun boyunca nasıl gittiğini görür.",
        },
        {
          type: "table",
          head: ["Delik", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Toplam"],
          rows: [
            ["Par", "2", "2", "2", "2", "2", "2", "2", "3", "3", "20"],
            ["Ana", "2", "3", "1", "2", "2", "4", "2", "3", "3", "22"],
            ["Ben", "3", "2", "2", "2", "3", "2", "2", "4", "3", "23"],
          ],
          caption:
            "Doldurulmuş bir kart. Ana, 6. delikteki 4'e rağmen parın iki üstü, 22 ile kazanıyor.",
        },
        {
          type: "p",
          text: "Oyunda skor kartı parkurun altında kendiliğinden dolar. Parın altındaki her skorun kutusu turkuaz, tek vuruşta delik ise altın rengi olur; oynarken para göre toplamın parkurun üstünde görünür.",
        },
      ],
    },
    {
      heading: "Cezalar: su, saha dışı ve vuruş sınırı",
      blocks: [
        {
          type: "p",
          text: "Topun suya düşer ya da sahanın dışına sekerse **bir ceza vuruşu eklersin** ve vurduğun yerden yeniden oynarsın (bazı sahalar topu dışarı çıktığı yerin yakınına bırakmana izin verir). Yani suya düşmek toplam iki vuruşa mal olur: vuruşun kendisi ve ceza.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 247, power: 70, tone: "bad" }],
          },
          alt: "Aynı delik. Turuncu noktalı bir çizgi başlangıçtan fazla sola nişanlanmış olarak çıkıyor, duvarın yanından yukarı yuvarlanıp ahşap iskelenin kenarından suya düşüyor; turuncu bir halka suya düştüğü yeri gösteriyor.",
          caption:
            "Biraz fazla sola nişan alınınca top iskelenin kenarından yuvarlanıp düşer. Bu, vuruş artı bir ceza vuruşu demektir ve sonraki vuruş yine başlangıçtan yapılır.",
        },
        {
          type: "ul",
          items: [
            "**Su ya da saha dışı:** +1 vuruş, vurduğun yerden yeniden oyna.",
            "**Vuruş sınırı:** çoğu saha delik başına bir üst sınır koyar, genelde 6. GameLake'te sınır 10: ondan sonra top alınır ve o delik için 10 yazılır.",
            "**Hareketli engeller:** bir değirmen kanadı ya da hareket eden bir kütük topunu geri iterse ceza yoktur. Topu durduğu yerden oynarsın.",
          ],
        },
      ],
    },
    {
      heading: "Tek vuruşta delik nasıl olur",
      blocks: [
        {
          type: "p",
          text: "Tek vuruşta delik (ace), topu ilk vuruşta deliğe sokmaktır. Mini golfte gerçek golften çok daha sık görülür, çünkü delikler kısadır ve duvarlar topu deliğe yönlendirebilir. Hız da nişan kadar önemlidir: deliğe fazla hızlı gelen top üstünden atlar.",
        },
        {
          type: "p",
          text: "Bazı sahalar son delikteki tek vuruşa ödül verir. GameLake'te tek vuruşta delik bütün skorlar içinde en çok puanı getirir, Hops havai fişek patlatır ve skor kartında altın rengi bir kutu olarak görünür.",
        },
      ],
    },
    {
      heading: "GameLake'te mini golf",
      blocks: [
        {
          type: "p",
          text: "GameLake'in [Mini Golf](/tr/oyunlar/mini-golf/) oyunu delikleri bir gölün üstündeki nilüferlere, ahşap iskelelere ve taş yollara yerleştirir. Aynı kurallarla oynanır: en az vuruş kazanır, su bir vuruşa mal olur ve her deliğin bir parı vardır.",
        },
        {
          type: "ul",
          items: [
            "**Vuruş:** sapan gerer gibi sahanın herhangi bir yerinden geri sürükle ve bırak. Ok yönü ve gücü gösterir.",
            "**Kolay, Orta ve Zor** dokuz delikli parkurlardır. Kolay'ın etrafı duvarlıdır ve her vuruşun başlangıcını noktalı bir çizgiyle gösterir; Orta ve Zor açık su, kütükler, yel değirmenleri ve eğimler ekler.",
            "**Günlük:** her gün herkes için aynı olan yeni bir dokuz delikli parkur; üç kolay, üç orta ve üç zor delik.",
            "**2–4 oyuncu:** tek telefonu elden ele geçirin. Her oyuncu sırayla deliği bitirir, ortak skor kartı herkesin vuruşlarını tutar.",
            "**Yarış:** aynı dokuz deliği çevrim içi biriyle aynı anda oyna. En az vuruş kazanır; daha çok delik bitiren, daha az bitireni yener.",
            "**Öğret:** Hops sıradaki vuruşun için iyi bir çizgi ve güç çizer, neden işe yaradığını da anlatır.",
          ],
        },
        {
          type: "p",
          text: "Skorunu düşürmeye hazır mısın? [Mini golf taktiklerimizi](/tr/rehberler/mini-golf-taktikleri/) oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mini golfün temel kuralları neler?",
      "Topu başlangıç noktasından deliğe olabildiğince az vuruşla sok ve her zaman durduğu yerden oyna. Her vuruş bir vuruş sayılır, su ya da saha dışı bir ceza vuruşu ekler ve bütün deliklerden sonra en düşük toplam kazanır.",
    ],
    [
      "Mini golfte par nedir?",
      "Par, iyi bir oyuncunun bir delik için ihtiyaç duyması gereken vuruş sayısıdır; mini golfte genelde 2 ya da 3. Parın bir altı birdie, bir üstü bogey'dir.",
    ],
    [
      "Mini golfte en fazla vuruş sayısı var mı?",
      "Çoğu saha bir sınır koyar, genelde delik başına 6 vuruş; böylece yavaş delikler grubu bekletmez. GameLake'te sınır 10'dur, ondan sonra top alınır.",
    ],
    [
      "Mini golfte top suya düşerse ne olur?",
      "Bir ceza vuruşu eklersin ve vurduğun yerden yeniden oynarsın; yani suya düşmek toplam iki vuruşa mal olur.",
    ],
    [
      "Mini golfte iyi skor kaçtır?",
      "Parkurun parında ya da ona yakın bitirmek çok iyi bir turdur. Çoğu amatör oyuncu için parın birkaç vuruş üstü normaldir; tek bir tek vuruşta delik de her turu güzel bir tura çevirir.",
    ],
    [
      "Bir mini golf parkurunda kaç delik vardır?",
      "Çoğu parkurda 18 delik, küçüklerinde 9 delik vardır. Günlük dahil her GameLake parkuru 9 deliklidir.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
