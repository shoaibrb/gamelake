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
  updated: "2026-11-09",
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
          diagram: { kind: "lakegolf", hole: 3, shots: [{ angle: 90, power: 87 }] },
          alt: "Nilüfer Gölü parkurunun 3. deliği yukarıdan: krem kenarlıklı iki yuvarlak yeşil alan, mavi suyun üstünde dar bir tahta köprüyle birleşiyor; köprüde turuncu bir ? kutusu var. Başlangıç noktası altta, kırmızı bayraklı delik üstte. Limon yeşili noktalı bir çizgi başlangıçtaki toptan dümdüz çıkıp köprüyü geçiyor ve deliğe giriyor.",
          caption:
            "3. delik, Tahta Köprü: başlangıç altta, delik üstte. Doğru güçte düz bir vuruş köprüyü (ve ? kutusunu) geçer ve tek vuruşta deliğe girer.",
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
          text: "GameLake'te her par, deliği gerçek oyun fiziğiyle oynayan bir program tarafından belirlendi: par, nişan ya da güç biraz şaşsa da işe yarayan vuruşlarla gereken en az vuruş sayısıdır, binde bir tutan bir şans vuruşu değil. Nilüfer Gölü'nün ilk 9 deliği par 19, 18 deliğin tamamı par 42'dir.",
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
          rows: [
            ["Par", "2", "2", "2", "3", "2", "2", "2", "2", "2", "19"],
            ["Ana", "2", "3", "1", "3", "2", "2", "2", "2", "3", "20"],
            ["Ben", "3", "2", "2", "4", "1", "3", "2", "2", "2", "21"],
          ],
          caption:
            "Nilüfer Gölü'nün ilk 9 deliği için doldurulmuş bir kart. Ben 5. delikte tek vuruşta delik yapsa da Ana 20 ile, parın bir üstünde, kazanıyor.",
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
          diagram: {
            kind: "lakegolf",
            hole: 9,
            shots: [
              { angle: 87, power: 88 },
              { angle: 84, power: 80, tone: "bad" },
            ],
          },
          alt: "Nilüfer Gölü'nün 9. deliği yukarıdan: üstünde üç yuvarlak gölet olan geniş bir yeşil alan ve solda bir ? kutusu. Başlangıçtan iki noktalı çizgi çıkıyor. Limon yeşili olan göletlerin arasından geçip üstteki deliğe varıyor. Turuncu olan biraz daha sağdan çıkıyor ve ortadaki gölette, turuncu bir halkayla işaretli yerde bitiyor.",
          caption:
            "9. delik, Nilüfer Havuzu. Yeşil vuruş göletlerin arasından süzülüp deliğe düşer. Biraz daha sağa nişan alınan turuncu vuruş gölete girer: vuruş artı bir ceza vuruşu, ve başlangıçtan tekrar.",
        },
        {
          type: "ul",
          items: [
            "**Su:** +1 vuruş, vurduğun yerden tekrar oyna.",
            "**Vuruş sınırı:** çoğu saha delik başına bir üst sınır koyar, genelde 6. GameLake'te Hops topu Kolay, Orta ve Günlük'te 8, Zor'da 6 vuruştan sonra alır ve o delik için bu sayı yazılır.",
            "**Hareketli engeller:** bir değirmen kanadı ya da kayan bir kütük topunu geri iterse ceza yoktur. Topu durduğu yerden oynarsın.",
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
          text: "GameLake'in [Mini Golf](/tr/oyunlar/mini-golf/) oyunu **Nilüfer Gölü** adlı 3D bir parkurdur: bir gölün üstünde art arda dizilmiş 18 delik, yeşil alanlar, ahşap köprüler ve iskeleler. Topu deliğe soktuğunda sıradaki delik hemen oradadır ve kamera ona doğru süzülür. Her yeni delik önce deliğin tamamını gösterir, sonra kamera topuna iner. Kurallar aynıdır: en az vuruş kazanır, su bir vuruşa mal olur ve her deliğin bir parı vardır.",
        },
        {
          type: "ul",
          items: [
            "**Vuruş:** topundan geriye doğru, sapan gibi sürükle. Ne kadar çok çekersen vuruş o kadar güçlü olur; vurmak için bırak. Bilgisayarda ok tuşları nişan alır ve gücü ayarlar, Boşluk vurur.",
            "**Kamera:** kamerayı çevirmek için başka herhangi bir yeri sürükle, yakınlaştırmak için iki parmakla sıkıştır (ya da fare tekerleğini kullan). 🔭 ileriye, sıradaki deliğe bakar; ⟲ kamerayı topuna geri getirir.",
            "**Kolay** ilk 9 deliktir (1–9) ve bitirince 10–18. deliklerle devam edebilirsin. **Orta** 18 deliğin tamamıdır. **Zor** yine 18 deliktir ve top 8 yerine 6 vuruştan sonra alınır. Kolay'da noktalar ayrıca topun nereden yuvarlanacağını gösterir ve delikler topu daha uzaktan çeker. Kolay ve Orta'da okun rengi gücü gösterir (yeşil hafif, sarı orta, kırmızı tam güç); Zor'da ok beyazdır, yel değirmenleri ve kütükler daha hızlı döner.",
            "**Günlük:** parkurdan art arda altı delik; her gün herkes için aynıdır, böylece skorları karşılaştırabilirsin.",
            "**Parti:** Çevrimiçi'yi seçip bağlantıyı paylaş ve 8 oyuncuya kadar aynı deliği aynı anda oyna; her deliğin bir süresi var, boş koltukları Hops doldurur. Ya da aynı oyunu çevrimdışı oynamak için Hops ile parti'yi seç. Toplar birbirine çarpar, ? kutuları sabotaj ekler: Dondur, Rüzgâr, Sis ve Takas.",
            "**Öğret:** Hops gerçek fizikle bir vuruş planlar, çizgiyi sahaya çizer ve açıklar. Öğret'in yardım ettiği turlar alıştırma sayılır.",
          ],
        },
        {
          type: "p",
          text: "Delikler her seferinde bir fikir getirir: önce köprüler ve virajlar, sonra tamponlar, tepeler, kum, bir yel değirmeni, içi boş bir kütük, göletler, topu yokuş yukarı taşıyan hız pedleri, birbirinden farklı tempoda dönen iki değirmen, kaygan ıslak tahtalar ve kayan kütükler. Bazı deliklerde bir **? kutusu** vardır: içinden geçerek bir eşya kazanırsın (çantan üç eşya alır). **Hayalet top** bir vuruş boyunca tamponların, değirmenlerin ve kütüklerin içinden geçer, **Mıknatıs delik** topu daha uzaktan çeker, **Yapışkan top** eğimlere aldırmaz ve daha erken durur, **Mulligan** ise son vuruşunu yeniden yapmanı sağlar. Bir eşyayı sıradaki vuruşta açmak için ona dokun.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 8, shots: [{ angle: 104, power: 85 }] },
          alt: "Nilüfer Gölü'nün 8. deliği yukarıdan: ortasında su olan U biçiminde bir yeşil alan; başlangıç sol kolun altında, delik sağ kolun altında. Soldaki kısa bir yan yol, içi boş bir kütüğün karanlık ağzında bitiyor. Limon yeşili noktalı çizgi başlangıçtan kütüğe gidiyor, noktalı bir yay içinden geçişi gösteriyor ve top sağ koldaki çıkış kütüğünden çıkıp deliğin hemen üstündeki yeşil halkaya kadar yuvarlanıyor.",
          caption:
            "8. delik, Kütük Tüneli. U'nun etrafından uzun yoldan gitmek yerine, soldaki içi boş kütüğe tam güçle bir vuruş topu öbür taraftan çıkarır, deliğe küçük bir dokunuş mesafede.",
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
      "Par, iyi bir oyuncunun bir delik için ihtiyaç duyması gereken vuruş sayısıdır; mini golfte genelde 2 ya da 3. Parın bir altı birdie, bir üstü bogey'dir. GameLake'in Nilüfer Gölü parkurunda ilk 9 delik par 19, 18 deliğin tamamı par 42'dir.",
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
      "Çoğu parkurda 18 delik, küçüklerde 9 delik olur. GameLake'in Nilüfer Gölü parkurunda 18 delik var: Kolay ilk 9'u, Orta ve Zor 18'ini oynar, Günlük ise art arda altı deliktir.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
