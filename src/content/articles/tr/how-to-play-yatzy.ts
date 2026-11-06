import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-yatzy",
  slug: "yatzy-nasil-oynanir",
  game: "yatzy",
  title: "Yatzy Nasıl Oynanır? Kurallar ve Puanlama",
  seoTitle: "Yatzy Nasıl Oynanır? Kurallar | GameLake",
  description: "Yatzy kuralları sade bir dille: beş zar, üç atış, puan kartındaki her kutu, 63 puanlık bonus, full house ve kentler, klasik ve İskandinav.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Yatzy'de sıran geldiğinde **beş zarı en fazla üç kez atarsın**, atışlar arasında istediğin zarları tutarsın, sonra **sonucu puan kartındaki boş bir kutuya yazarsın**. Her kutu bir kez kullanılır; 13 turdan sonra (İskandinav Yatzy'de 15) kart dolar ve **en yüksek toplam kazanır**. Bonus için **üst bölümde 63 ya da daha fazla** yap; beşi aynı zar, yani **Yatzy, 50 puandır**.",
  sections: [
    {
      heading: "Neye ihtiyacın var",
      blocks: [{ type: "p", text: "Beş adet altı yüzlü zar, her oyuncu için bir puan kartı ve bir kalem. İstediğin kadar kişi oynayabilir. Yatzy, marka sürümü Yahtzee'nin dayandığı, herkese açık klasik aile oyunudur; kurallar neredeyse aynıdır. [Yatzy'yi online oyna](/tr/oyunlar/yatzy/): zarlar, kart ve toplamalar senin yerine yapılır." }],
    },
    {
      heading: "Adım adım bir tur",
      blocks: [
        {
          type: "ol",
          items: [
            "Beş zarın hepsini at.",
            "Tutmak istediğin zarları ayır, kalanları yeniden at. Fikrini değiştirebilirsin: ilk atıştan sonra tuttuğun zarları üçüncü atışta yeniden atabilirsin.",
            "İstersen üçüncü kez at. Memnun olduğunda dur.",
            "**Boş bir kutu** seç ve puanı yaz. Hiçbir şey uymuyorsa yine de bir kutuyu 0 ile doldurman (üstünü çizmen) gerekir.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "1. atış", dice: [4, 4, 2, 6, 4], keep: [0, 1, 4] },
              { label: "2. atış", dice: [4, 4, 3, 2, 4], keep: [0, 1, 4] },
              { label: "3. atış", dice: [4, 4, 4, 4, 4], keep: [0, 1, 2, 3, 4], pts: "Yatzy! 50" },
            ],
          },
          alt: "Beş zarla üç atış. 1. atış: 4, 4, 2, 6, 4; üç 4 tutuluyor. 2. atış: 4, 4, 3, 2, 4; 4'ler yine tutuluyor. 3. atış: beş tane 4, 50 puanlık Yatzy olarak yazılıyor.",
          caption: "Üç 4'ü tut, diğer iki zarı at: üçüncü atış Yatzy yapar.",
        },
      ],
    },
    {
      heading: "Puan kartı (klasik Yatzy)",
      blocks: [
        {
          type: "table",
          head: ["Kutu", "Ne gerekir", "Puan"],
          rows: [
            ["Birler'den Altılar'a", "Her atış", "Yalnızca o sayıdaki zarlar toplanır (Beşler'de üç 5 = 15)"],
            ["Üst bonus", "Birler–Altılar'da 63 ve üstü", "35"],
            ["Üçlü", "En az üç aynı zar", "Beş zarın toplamı"],
            ["Dörtlü", "En az dört aynı zar", "Beş zarın toplamı"],
            ["Full house", "Bir sayıdan üç, başka sayıdan iki", "25"],
            ["Küçük kent", "Art arda dört sayı (1-2-3-4, 2-3-4-5 ya da 3-4-5-6)", "30"],
            ["Büyük kent", "Art arda beş sayı (1-2-3-4-5 ya da 2-3-4-5-6)", "40"],
            ["Yatzy", "Beşi aynı", "50"],
            ["Şans", "Her şey", "Beş zarın toplamı"],
          ],
          caption: "50 yazıldıktan sonra gelen her Yatzy +100 kazandırır ve joker sayılır.",
        },
      ],
    },
    {
      heading: "Yatzy'de full house nedir?",
      blocks: [
        { type: "p", text: "**Full house, bir sayıdan üç ve başka bir sayıdan iki zardır**; 3-3-3-6-6 gibi. Klasik Yatzy'de sayılar ne olursa olsun her zaman **25** puandır. Çoğu kurala göre beşi aynı zar full house sayılmaz (ikinci bir sayı yoktur), joker olarak oynanmadıkça." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Full house", dice: [3, 3, 3, 6, 6], keep: [0, 1, 2, 3, 4], pts: "25" }] },
          alt: "Beş zar: 3, 3, 3, 6, 6; 25 puanlık bir full house.",
          caption: "Üç 3 ve iki 6: full house.",
        },
      ],
    },
    {
      heading: "Üst bonus",
      blocks: [{ type: "p", text: "Birler'den Altılar'a kadar topla. Toplam **63 ya da fazlaysa** **35 puan bonus** alırsın (İskandinav Yatzy'de 50). 63, tam olarak **her sayıdan üç zardır** (3 + 6 + 9 + 12 + 15 + 18); yani her üst kutuda en az üç zar hedefle. Dört tane 5 ya da 6, başka bir zayıf kutuyu telafi eder." }],
    },
    {
      heading: "İskandinav Yatzy",
      blocks: [
        { type: "p", text: "Danimarka, İsveç, Norveç ve Finlandiya'da Yatzy 15 kutuludur ve yalnızca kombinasyonu oluşturan zarlar sayılır:" },
        {
          type: "table",
          head: ["Kutu", "Puan"],
          rows: [
            ["Bir çift / İki çift", "Yalnızca çift zarlar (iki 6 = 12)"],
            ["Üçlü / Dörtlü", "Yalnızca aynı zarlar"],
            ["Küçük kent 1-2-3-4-5", "15"],
            ["Büyük kent 2-3-4-5-6", "20"],
            ["Full house", "Beş zarın toplamı"],
            ["Şans", "Beş zarın toplamı"],
            ["Yatzy", "50"],
            ["Bonus (üstte 63 ve üstü)", "50"],
          ],
          caption: "İskandinav oyununda joker ve ek Yatzy bonusu yoktur.",
        },
        { type: "tip", text: "[GameLake Yatzy](/tr/oyunlar/yatzy/)'de iki puan kartı da var: başlamadan önce Klasik ya da İskandinav'ı seç. Boş kutular zarlarının kaç puan edeceğini hep gösterir, hiç toplama yapman gerekmez. Daha fazlası için [Yatzy taktiklerimizi](/tr/rehberler/yatzy-taktikleri/) oku." },
      ],
    },
  ],
  faq: [
    ["Yatzy'de kaç zar kullanılır?", "Beş. Beşini birden atarsın, sonra sıranda istediğin zarları en fazla iki kez daha atabilirsin."],
    ["Yatzy'de kaç atış hakkı var?", "Turda en fazla üç: ilk atış ve iki yeniden atış. Herhangi birinden sonra durabilirsin."],
    ["Yatzy'de full house nedir?", "Bir sayıdan üç, başka bir sayıdan iki zar; 2-2-2-5-5 gibi. Klasik Yatzy'de 25, İskandinav Yatzy'de zarların toplamı kadar puandır."],
    ["Yatzy'de küçük kent nedir?", "Art arda dört zar (1-2-3-4, 2-3-4-5 ya da 3-4-5-6); klasik Yatzy'de 30 puan. İskandinav Yatzy'de tam olarak 1-2-3-4-5 olmalı ve 15 puandır."],
    ["Her turda bir kutu doldurmak zorunlu mu?", "Evet. Hiçbir şey uymuyorsa 0 yazacağın bir kutu seç. Senin için az değerli olanı seç, Birler gibi."],
  ],
  related: ["yatzy-strategy", "farkle-rules", "how-to-play-shut-the-box"],
};

export default article;
