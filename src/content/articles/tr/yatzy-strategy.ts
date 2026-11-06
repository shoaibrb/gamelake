import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "yatzy-strategy",
  slug: "yatzy-taktikleri",
  game: "yatzy",
  title: "Yatzy Taktikleri: Hangi Zarlar Tutulur, Nereye Yazılır",
  seoTitle: "Yatzy Taktikleri: Hangi Zarlar Tutulur | GameLake",
  description: "İşe yarayan Yatzy taktikleri: 63 puanlık bonusu almak, hangi zarları tutmak, kentlere ve Yatzy'ye ne zaman oynamak ve hangi kutuyu feda etmek.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "En iyi Yatzy taktiği **önce üst bonusun peşine düşmektir**: Birler'den Altılar'a her sayıdan üç ya da daha fazla yap, çünkü o 35 puan çoğu zaman oyunu belirler. **Yüksek sayıların çift ve üçlülerini tut**, kentlere yalnızca **iki ucu açık dörtlü bir diziden** (2-3-4-5) oyna, **Şans**'ı oyunun sonundaki kötü bir atışa sakla ve 0 yazman gerektiğinde **Birler'i ya da oyunun sonlarında Yatzy'yi feda et**.",
  sections: [
    {
      heading: "1. Önce üst bonus",
      blocks: [
        { type: "p", text: "Birler–Altılar'da 63 ve üstü için verilen 35 puanlık bonus, bir full house'tan değerlidir. **63, tam olarak her sayıdan üç zardır**; yani her üst kutuyu \"üçlü ya da daha iyisi\" olarak düşün. Bir sayıdan dört tane yapmak, daha zayıf bir kutuda harcayabileceğin bir alacaktır: dört 6 (24) ortalamanın 6 üstündedir, Birler'deki bir 0'ı karşılamaya yeter." },
        {
          type: "table",
          head: ["Kutu", "Ortalama (üç zar)", "Dört zar"],
          rows: [
            ["Birler", "3", "+1"],
            ["İkiler", "6", "+2"],
            ["Üçler", "9", "+3"],
            ["Dörtler", "12", "+4"],
            ["Beşler", "15", "+5"],
            ["Altılar", "18", "+6"],
          ],
          caption: "\"Ortalamanın üstünde mi altında mı\" sayısını aklında tut: üst bölüm dolduğunda ortalamada ya da üstündeysen bonus senindir.",
        },
      ],
    },
    {
      heading: "2. İlk atıştan sonra ne tutulur",
      blocks: [
        {
          type: "ol",
          items: [
            "**Üç ya da dört aynı zar:** tut. Aynı sayıdan daha fazlasına oyna; sonuç bir üst kutuya, Üçlü'ye, Dörtlü'ye ya da Yatzy'ye uyar.",
            "**İki ucu açık art arda dört sayı** (2-3-4-5): tut. Bir 1 ya da 6 büyük kent yapar; iki atışta yaklaşık %56 şans.",
            "**İki çift:** full house için tut; iki atışta yaklaşık %56.",
            "**Tek çift:** çifti tut (yüksekse daha iyi) ve üç zarı yeniden at.",
            "**Hiçbir şey:** en yüksek zarı ya da kısa bir diziyi tut ve gerisini at; oyunun sonlarındaysan Şans'a yaz.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Dizi", dice: [2, 3, 4, 5, 5], keep: [0, 1, 2, 3], dim: [4], pts: "1 ya da 6" },
              { label: "Çift", dice: [6, 6, 1, 3, 4], keep: [0, 1], dim: [2, 3, 4], pts: "Altılar" },
            ],
          },
          alt: "İki örnek atış. Birincisi: 2, 3, 4, 5, 5; 2-3-4-5 tutuluyor, bir 5 bir 1 ya da 6 için yeniden atılıyor. İkincisi: 6, 6, 1, 3, 4; iki 6 tutuluyor.",
          caption: "Üstte: iki ucu açık dörtlü dizi, tut. Altta: bir çift ve kısa bir dizi; oyunun başında 6'lar daha değerlidir.",
        },
      ],
    },
    {
      heading: "3. Kentler: açık olanların peşine düş",
      blocks: [
        { type: "p", text: "**İki ucu açık** bir dizinin (2-3-4-5) tamamlanmak için iki yolu vardır. Kapalı bir dizinin (1-2-3-4 ya da 3-4-5-6) tek yolu vardır; iki atışta yaklaşık %31 şans. Oyunun başında üçlü bir dizi için bir çift 6'yı asla bozma." },
        { type: "tip", text: "Küçük ve büyük kent, sayılar ne olursa olsun aynı puanı verir; attığın anda yaz." },
      ],
    },
    {
      heading: "4. Yatzy'nin peşinde",
      blocks: [{ type: "p", text: "Her atışta en çok gelen sayıyı tutarak turların **yaklaşık %4,6'sında** Yatzy yaparsın; kabaca 22 denemede bir. Bütün bir oyunda en az bir Yatzy yapma şansı sanıldığından iyidir, çünkü üçlü ve dörtlü atışlar ek fırsatlar verir. Klasik Yatzy'de her ek Yatzy +100'dür; üst bölümün güvendeyse bu kutuya oynamaya değer." }],
    },
    {
      heading: "5. Sıfır nereye yazılır",
      blocks: [
        {
          type: "ul",
          items: [
            "**Önce Birler'e.** Ortalamada yalnızca 3 eder; oraya yazılan bir 0 bonusa pek zarar vermez.",
            "**Oyunun sonlarında Yatzy'ye.** İki üç tur kalmışken bir Yatzy daha yapma ihtimali düşüktür.",
            "**Şans'a değil.** Şans, hiçbir yere uymayan yüksek bir atış için güvenlik ağındır; erkenden 14 puana harcamak onu boşa harcamaktır.",
            "**İskandinav Yatzy'de önce küçük kent**, çünkü orada kentler yalnızca 15 ve 20 eder.",
          ],
        },
        { type: "tip", text: "[GameLake Yatzy](/tr/oyunlar/yatzy/)'de pratik yap: Öğret, hangi zarları tutacağını ya da hangi kutuya yazacağını nedeniyle söyler. Zor seviyedeki Hops beklenen değere göre oynar; onu yeniyorsan iyi oynuyorsun demektir. Oyunda yeni misin? [Yatzy nasıl oynanır](/tr/rehberler/yatzy-nasil-oynanir/) ile başla." },
      ],
    },
  ],
  faq: [
    ["Yatzy'de en iyi taktik nedir?", "Birler'den Altılar'a her sayıdan en az üç yaparak üst bonusa oynamak, yüksek çift ve üçlüleri tutmak, yalnızca açık kentlere oynamak, Şans'ı acil durumlara saklamak ve sıfırları Birler'e ya da sonlarda Yatzy'ye yazmak."],
    ["Yatzy'de iyi bir puan kaç?", "Klasik Yatzy'de 200 sağlam, 250 çok iyi bir oyundur. Kusursuz oyunla ortalama 250'nin biraz üstündedir."],
    ["Yatzy atma ihtimali nedir?", "Beş zarla tek atışta yaklaşık 1.296'da 1; en çok gelen sayıyı tutarak üç atışlık tam bir turda yaklaşık %4,6."],
    ["Kente mi oynamalı, çifte mi?", "Oyunun başında üçlü bir dizi yerine yüksek bir çifti tut. İki ucu açık art arda dört sayıyı (2-3-4-5 gibi) tut: iki atışta yaklaşık %56 tamamlanır."],
    ["Yatzy'de Şans ne zaman kullanılır?", "Oyunun sonlarında, hiçbir boş kutuya uymayan yüksek bir atışta (20 ve üstü). Erkenden düşük bir toplamla kullanmak güvenlik ağını boşa harcar."],
  ],
  related: ["how-to-play-yatzy", "farkle-strategy", "shut-the-box-strategy"],
};

export default article;
