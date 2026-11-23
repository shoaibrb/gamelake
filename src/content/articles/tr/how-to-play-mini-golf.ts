import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "mini-golf-nasil-oynanir",
  game: "minigolf",
  title: "Mini Golf Nasıl Oynanır? Kurallar, Par ve Puanlama",
  seoTitle: "Mini Golf Nasıl Oynanır? Kurallar ve Par | GameLake",
  description:
    "Sade bir dille mini golf kuralları: nasıl vurulur, par ne demek, skor nasıl tutulur, su cezası, vuruş sınırı, birdie, bogey ve tek vuruşta delik.",
  published: "2026-11-01",
  updated: "2026-11-15",
  answer:
    "Mini golfte topu başlangıç noktasından deliğe olabildiğince az vuruşla sokarsın. Her deliğin bir **parı** vardır: iyi bir oyuncunun ihtiyaç duyduğu vuruş sayısı (genelde 2 ya da 3). Her vuruşu say, top suya düşerse **bir ceza vuruşu** ekle; bütün deliklerden sonra **en düşük toplam kazanır**.",
  sections: [
    {
      heading: "Temel kurallar",
      blocks: [
        {
          type: "p",
          text: "Mini golf, golfün yalnızca put kısmıdır. Her delik, etrafı kenarlıkla çevrili kısa bir yoldur: bir ucunda başlangıç noktası, öbür ucunda delik, aralarında da engeller vardır: tepeler, tamponlar, köprüler, kum, su ve meşhur yel değirmeni.",
        },
        {
          type: "ol",
          items: [
            "Topunu başlangıç noktasına (başlangıç halısına) koy ve deliğe doğru vur.",
            "Topu durduğu yerden oyna. Küçük bir dokunuş bile olsa her vuruş bir **vuruş** sayılır.",
            "Top deliğe düşene kadar vurmaya devam et. Delik bitti.",
            "O delikteki vuruşlarını yaz, sonra herkes sıradaki deliğe geçer.",
            "Son delikten sonra (genelde 9. ya da 18.) vuruşları topla. **En düşük toplam kazanır**.",
          ],
        },
        {
          type: "p",
          text: "Gerçek sahalar birkaç ev kuralı ekler ve bunlar yerden yere değişir. En yaygınları: tekrar vurmadan önce topun durmasını bekle, deliğe en uzak olan önce vurur, kenarlığa yaslanmış bir top bir karış uzağa alınabilir ve zor bir delik herkesi bekletmesin diye **delik başına en fazla vuruş sayısı** (çoğu zaman 6) vardır.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
          alt: "Çit Parkı'nın 2. deliği, Yel Değirmeni Kapısı, yukarıdan: ortasından bir çitle ikiye bölünmüş çizgili bir çimen, çitin ortasında kırmızı bir yel değirmeni kapısı, deliğin iki yanında pembe çiçek tarhları ve birkaç tampon. Başlangıç altta, kırmızı bayraklı delik üstte. Limon yeşili noktalı bir çizgi başlangıçtaki toptan dümdüz kapıdan geçip deliğe giriyor.",
          caption:
            "2. delik, Yel Değirmeni Kapısı: başlangıç altta, delik üstte. Doğru güçte düz bir vuruş kapı açıkken içinden geçer: tek vuruşta delik.",
        },
      ],
    },
    {
      heading: "Mini golfte par ne demek?",
      blocks: [
        {
          type: "p",
          text: "**Par**, iyi bir oyuncunun bir delik için ihtiyaç duyması beklenen vuruş sayısıdır. Mini golfte genelde 2 ya da 3'tür; uzun ya da zor bir delikte arada bir par 4 olur. Bütün deliklerin parlarını toplarsan parkurun parını bulursun.",
        },
        {
          type: "p",
          text: "Skor çoğu zaman para göre söylenir: \"E\" (even, eşit) parı tutturduğun, \"+3\" üç vuruş fazla, \"−2\" iki vuruş eksik demektir. Golfte tek bir delikteki her sonucun da bir adı vardır:",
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
            "Par 3'te tek vuruşta delik aynı zamanda eagle'dır; çoğu oyuncu sadece tek vuruşta delik der.",
        },
        {
          type: "p",
          text: "GameLake'te her parı, deliği oyunun gerçek fiziğiyle oynayan bir denetleyici belirledi: par, nişan ya da güç biraz kaysa da işe yarayan vuruşlarla en az vuruş sayısıdır, binde bir tutan bir hile vuruşu değil. Çit Parkı'nın 9 deliği par 29'dur.",
        },
      ],
    },
    {
      heading: "Skor nasıl tutulur",
      blocks: [
        {
          type: "p",
          text: "Her oyuncu için bir satır, her delik için bir sütun olan bir skor kartı kullan. Her delikten sonra, ceza vuruşları dahil kaç vuruş tuttuğunu yaz. Sonunda her satırı topla. Herkes nasıl gittiğini görsün diye her deliğin parını en üste yazmak işe yarar.",
        },
        {
          type: "table",
          head: ["Delik", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Toplam"],
          rows: [["Par", "3", "2", "4", "3", "3", "3", "4", "3", "4", "29"], ["Ana", "3", "2", "4", "3", "3", "2", "4", "3", "5", "29"], ["Ben", "4", "1", "4", "3", "4", "3", "5", "3", "4", "31"]],
          caption:
            "Çit Parkı için doldurulmuş bir kart. Ben 2. delikte tek vuruşta deliğe sokmasına rağmen Ana parı tutturarak 29 ile kazanıyor.",
        },
        {
          type: "p",
          text: "Oyunda kaleme gerek yok: sahanın üstündeki çubuk deliği, parını, o delikteki vuruşlarını ve para göre toplamını gösterir. Tur bitince en fazla üç yıldız kazanırsın: par ya da altında bitirirsen üç.",
        },
      ],
    },
    {
      heading: "Cezalar: su ve vuruş sınırı",
      blocks: [
        {
          type: "p",
          text: "Top suya düşerse **bir ceza vuruşu eklersin** ve vurduğun yerden tekrar oynarsın (bazı sahalar topu düştüğü yerin yakınına bırakmana izin verir). Yani suya düşmek toplam iki vuruşa mal olur: vuruşun kendisi ve ceza.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 0, power: 95 }, { angle: 3, power: 90, tone: "bad" }] },
          alt: "Kanyon Tepeleri'nin 3. deliği, İkiz Kemerler, yukarıdan: ortasında büyük, karanlık bir çukur olan geniş bir yeşil, çukurun üstünde tahta bir köprü, köşelerde küçük çukurlar ve sağda deliğin önünde bir pervane. Soldaki başlangıçtan iki noktalı çizgi çıkıyor. Limon yeşili olan köprüden geçip karşı tarafta duruyor. Turuncu olan biraz daha yukarıdan çıkıyor, köprünün kenarından kayıyor ve turuncu bir halkayla işaretli çukurda bitiyor.",
          caption:
            "3. delik, İkiz Kemerler. Limon yeşili vuruş tahta köprüde kalıyor. Birkaç derece kayan turuncu vuruş çukura düşüyor; çukur su gibidir: vuruş artı bir ceza vuruşu, vurduğun yerden yeniden oynarsın.",
        },
        {
          type: "ul",
          items: [
            "**Su:** +1 vuruş, vurduğun yerden tekrar oyna.",
            "**Vuruş sınırı:** çoğu saha delik başına bir üst sınır koyar, genelde 6. GameLake'te Hops topu Kolay, Orta ve Günlük'te 8, Zor'da 6 vuruştan sonra alır ve o delik için bu sayı yazılır.",
            "**Hareketli engeller:** bir yel değirmeni, pervane, çim biçme makinesi ya da yuvarlanan kartopu topunu iterse ceza yoktur. Top nerede durursa oradan oynarsın.",
          ],
        },
      ],
    },
    {
      heading: "Tek vuruşta delik nasıl olur",
      blocks: [
        {
          type: "p",
          text: "Tek vuruşta delik (ace), topu ilk vuruşunda deliğe sokmaktır. Mini golfte gerçek golften çok daha sık olur, çünkü delikler kısadır ve kenarlıklar topu deliğe yönlendirebilir. Hız da nişan kadar önemlidir: deliğe çok hızlı gelen top deliğin ağzına çarpıp geçip gidebilir.",
        },
        {
          type: "p",
          text: "Bazı sahalar son delikte yapılan tek vuruşa ödül verir. GameLake'te tek vuruşta delik en çok puanı getiren sonuçtur ve Hops seninle birlikte kutlar.",
        },
      ],
    },
    {
      heading: "GameLake'te mini golf",
      blocks: [
        {
          type: "p",
          text: "GameLake'in [Mini Golf](/tr/oyunlar/mini-golf/) oyunu 3D'dir ve 9 delikli dört parkuru vardır: **Çit Parkı** (bahçe çimenleri ve çit labirentleri), **Neon Şehir** (gece bir şehrin üstünde labirentler), **Kanyon Tepeleri** (basamak basamak inen kızıl kaya bulmaca delikleri) ve **Buzlu Zirve** (karlı tepeler). Turdan önce açılan parkur haritasından birini seç (Menü düğmesi haritayı yeniden açar). Topu deliğe soktuğunda kamera bir sonraki deliğe kayar; her delik önce tamamını gösterir, sonra kamera topuna iner. Kurallar aynıdır: en az vuruşla bitiren kazanır, çukurlar ve düşüşler bir vuruşa mal olur ve her deliğin bir parı vardır.",
        },
        {
          type: "ul",
          items: [
            "**Vuruş:** topundan geriye doğru, sapan gibi sürükle. Ne kadar çok çekersen vuruş o kadar güçlü olur; vurmak için bırak. Bilgisayarda ok tuşları nişan alır ve gücü ayarlar, Boşluk vurur.",
            "**Kamera:** kamerayı çevirmek için başka herhangi bir yeri sürükle, yakınlaştırmak için iki parmakla sıkıştır (ya da fare tekerleğini kullan). 🔭 ileriye, sıradaki deliğe bakar; ⟲ kamerayı topuna geri getirir.",
            "**Kolay, Orta ve Zor**'un hepsi 9 deliği oynar. Kolay'da noktalar topun nereye yuvarlanacağını gösterir ve delikler topu daha uzaktan çeker. Kolay ve Orta'da okun rengi gücü gösterir (yeşil hafif, sarı orta, kırmızı tam); Zor'da ok beyazdır, yel değirmenleri ve hareketli engeller daha hızlıdır ve top 8 yerine 6 vuruştan sonra alınır.",
            "**Günlük:** Çit Parkı'ndan altı delik, her gün herkes için aynı, böylece skorları karşılaştırabilirsin.",
            "**Parti:** Online'ı seç ve bağlantıyı paylaş; herhangi bir parkurda 8 oyuncuya kadar aynı deliğe aynı anda vurun, her delikte süre var (boş koltukları Hops doldurur) ya da aynı oyunu çevrimdışı oynamak için Hops'a Karşı Parti'yi seç. Toplar birbirine çarpar, ? kutuları da sabotaj ekler: Dondur, Rüzgâr, Sis, Takas, Çamur ve Minik Delik.",
            "**Öğret:** Hops gerçek fizikle bir vuruş planlar, çizgiyi sahaya çizer ve açıklar. Öğret'in yardım ettiği turlar alıştırma sayılır.",
          ],
        },
        {
          type: "p",
          text: "Her parkurun kendi numaraları var: Çit Parkı'nda çit labirentleri, yel değirmeni kapıları, çim biçme makineleri ve çiçek tarhları; Neon Şehir'de dönen çubuklar, kayan lazer çubuklar, hız pedleri ve yavaşlatan yapışkan; Kanyon Tepeleri'nde basamaktan düşüşler, atlama rampaları, çukurlar, maden vagonları ve yuvarlanan kayalar; Buzlu Zirve'de yokuşlar, buz, kar yığınları, yuvarlanan kartopları ve yürüyen kardan adamlar. Bazı deliklerde bir **? kutusu** vardır: içinden geçerek bir eşya kazanırsın (çantan üç eşya alır). **Hayalet top** bir vuruş boyunca tamponların, değirmenlerin ve hareketli engellerin içinden geçer, **Mıknatıs delik** topu daha uzaktan çeker, **Yapışkan top** daha erken durur, **Mulligan** ise son vuruşunu yeniden yapmanı sağlar. Bir eşyayı sıradaki vuruşta açmak için ona dokun.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 180, power: 82 }] },
          alt: "Kanyon Tepeleri'nin 6. deliği, Tepe Atlayışı, yukarıdan: derin bir kanyonla ikiye bölünmüş bir yeşil, üstte dar bir tahta köprü ve ortada karşıya bakan bir atlama rampası. Başlangıç sağda, önünde bir hız pedi var; delik solda. Limon yeşili noktalı bir çizgi pedden ve rampadan geçiyor, kanyonu havadan aşıyor ve deliğe yuvarlanıyor.",
          caption:
            "6. delik, Tepe Atlayışı. Dar köprü yerine, hız pedinden ve rampadan geçen sert bir vuruş kanyonun üstünden uçup deliğe giriyor.",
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
      "Topu başlangıç noktasından deliğe olabildiğince az vuruşla sok ve her zaman durduğu yerden oyna. Her vuruş sayılır, su bir ceza vuruşu ekler ve bütün deliklerden sonra en düşük toplam kazanır.",
    ],
    [
      "Mini golfte par nedir?",
      "Par, iyi bir oyuncunun bir delik için ihtiyaç duyması gereken vuruş sayısıdır; mini golfte genelde 2 ile 4 arasıdır. Parın bir altı birdie, bir üstü bogey'dir. GameLake'in Çit Parkı parkurunda 9 delik par 29'dur.",
    ],
    [
      "Mini golfte en fazla vuruş sayısı var mı?",
      "Çoğu sahada var, genelde delik başına 6 vuruş; böylece yavaş delikler grubu bekletmez. GameLake'te top Kolay, Orta ve Günlük'te 8, Zor'da 6 vuruştan sonra alınır.",
    ],
    [
      "Mini golfte top suya düşerse ne olur?",
      "Bir ceza vuruşu eklersin ve vurduğun yerden tekrar oynarsın; yani suya düşmek toplam iki vuruşa mal olur.",
    ],
    [
      "Mini golfte iyi skor nedir?",
      "Parkur parında ya da ona yakın bitirmek çok iyi bir turdur. Çoğu sıradan oyuncu için parın birkaç vuruş üstü normaldir ve tek bir tek vuruşta delik bile her turu güzel yapar. GameLake'te par ya da altında bitirmek üç yıldız kazandırır.",
    ],
    [
      "Bir mini golf parkurunda kaç delik olur?",
      "Çoğu parkurda 18 delik, küçüklerde 9 delik vardır. GameLake'te 9 delikli dört 3D parkur var (Çit Parkı, Neon Şehir, Kanyon Tepeleri ve Buzlu Zirve) ve Günlük art arda altı deliktir.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
