import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-unscramble-words",
  slug: "karisik-harflerden-kelime-bulma",
  game: "scramble",
  title: "Karışık Harflerden Kelime Bulma: İşe Yarayan 9 Yöntem",
  seoTitle: "Karışık Harflerden Kelime Bulma: 9 Yöntem | GameLake",
  description:
    "Karışık harfleri kafadan sıralamanın yolları: ilk harf, Türkçenin sık ekleri, ünlü uyumu, ünlüler ve ünsüzler ve ipucu.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Karışık harflerden kelime bulmak için **önce sık görülen harf gruplarını ara**: -LIK, -LI, -CI, -LAR gibi ekler ve kelimenin kökü. Onları ayır ve kalan harfleri **olası bir ilk harften başlayarak** dene; Türkçe kelimeler iki ünsüzle başlamaz. Ünlüleri ve ünsüzleri ayırmak, ünlü uyumuna güvenmek, ipucunu ya da temayı kullanmak ve **harfleri başka bir sırayla yeniden yazmak** (ya da daire şeklinde) kelimenin ortaya çıkmasına yardım eder.",
  sections: [
    {
      heading: "1. Ekleri ayır",
      blocks: [
        {
          type: "p",
          text: "Türkçe eklerle kurulan bir dil, bu yüzden uzun kelimelerin çoğu birkaç sık ekle biter. **-LIK, -Lİ, -CI, -LAR, -SIZ ya da -MAK** harflerini görürsen onları bir blok olarak ayır. Geriye çok daha kısa bir bulmaca kalır.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "KILRAZEM", highlight: [0, 1, 2], slots: "_____LIK" },
          alt: "Krem rengi kartlarda karışık harfler K I L R A Z E M; K, I ve L sarıyla vurgulu. Altında cevap satırı L I K ile bitiyor ve önünde beş boşluk var.",
          caption: "L, I ve K -LIK ekini yapar. Geriye M, E, Z, A ve R kalır: MEZAR + LIK = MEZARLIK.",
        },
      ],
    },
    {
      heading: "2. Birlikte gelen harfleri ara",
      blocks: [
        {
          type: "p",
          text: "Bazı harfler ve heceler çok sık bir arada görülür. Onları bulmak bulmacayı daha da küçültür:",
        },
        {
          type: "table",
          head: ["Ara", "Örnekler"],
          rows: [
            ["-LIK / -LİK / -LUK / -LÜK", "KİTAPLIK, GÖZLÜK, TUZLUK"],
            ["-CI / -Cİ / -ÇI / -Çİ", "BALIKÇI, SÜTÇÜ, OYUNCU"],
            ["-LI / -Lİ ve -SIZ / -SİZ", "TUZLU, EVLİ, SUSUZ"],
            ["-LAR / -LER", "ÇOCUKLAR, KEDİLER"],
            ["Ğ (hep bir ünlünün ardından)", "DAĞ, YAĞMUR, ÖĞRETMEN"],
          ],
          caption: "Türkçede sık görülen ekler ve harfler.",
        },
      ],
    },
    {
      heading: "3. İlk harfi tahmin et",
      blocks: [
        {
          type: "p",
          text: "İlk harf sabitlenince kelimeleri görmek çok daha kolaylaşır. Her ünsüzü sırayla başa koyup kelimenin başını yüksek sesle söyle: «B… BA… BAL…». Türkçe kelimeler **iki ünsüzle başlamaz** (TREN gibi alıntılar dışında) ve **Ğ ile hiç kelime başlamaz**; bu da seçenekleri hızla daraltır.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "KILAB", slots: "B____", highlight: [4] },
          alt: "Karışık harfler K I L A B; B yeşille vurgulu. Altında cevap satırı B ile başlıyor ve dört boşluk var.",
          caption: "Önce B'yi dene; arkasından bir ünlü gelmeli: BA… BAL… BALIK.",
        },
      ],
    },
    {
      heading: "4. Ünlüleri ve ünsüzleri ayır",
      blocks: [
        {
          type: "p",
          text: "Ünlüleri (A, E, I, İ, O, Ö, U, Ü) bir satıra, ünsüzleri başka bir satıra yaz. Türkçe kelimeler çoğunlukla ünsüz ve ünlüyü sırayla dizer, bu yüzden ünsüz-ünlü-ünsüz-ünlü deseni iyi bir ilk denemedir. **Ünlü uyumu** da işe yarar: Türkçe kökenli kelimelerde kalın ünlüler (A, I, O, U) ve ince ünlüler (E, İ, Ö, Ü) genellikle karışmaz.",
        },
      ],
    },
    {
      heading: "5. İpucunu ya da temayı kullan",
      blocks: [
        {
          type: "p",
          text: "Tema elindeki en iyi yardımdır. Tema **Meyveler** ise birkaç meyve düşün ve harflerle karşılaştır: ELMA, KİRAZ, ARMUT… [GameLake'teki Anagram](/tr/oyunlar/anagram/) dahil bulmacaların çoğu tam da bu yüzden bir tema verir.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Meyveler", tiles: "ZARİK", slots: "KİRAZ", solved: true },
          alt: "Karışık harfler Z A R İ K'nin üstünde Meyveler teması. Altında yeşil kartlarda çözüm KİRAZ.",
          caption: "Meyveler temasıyla ZARİK hızla çözülür: KİRAZ. Harfler listedeki başka bir kelimeyi oluşturursa oyun onu da kabul eder.",
        },
      ],
    },
    {
      heading: "6. Harfleri başka bir sırayla yeniden yaz",
      blocks: [
        {
          type: "p",
          text: "Beyin ilk gördüğü sıraya takılır. Harfleri yeniden yaz: **daire şeklinde**, alfabetik sırayla ya da tersten. Çevrimiçi oyunda **Karıştır**'a dokun. Yeni bir diziliş çoğu zaman kelimeyi göze sokar.",
        },
      ],
    },
    {
      heading: "7. Harfleri say",
      blocks: [
        {
          type: "p",
          text: "Bir kelime buldun ama bir harf arttıysa cevap o değildir. Her harfin kaç kez geçtiğini say, özellikle çift harfleri: SAAT'te iki A, DİKKAT'te iki K var.",
        },
      ],
    },
    {
      heading: "8. İçindeki daha kısa kelimeleri ara",
      blocks: [
        {
          type: "p",
          text: "Uzun kelimeler çoğu zaman kısa kelimelerden oluşur. Harflerin içinde saklı küçük kelimeler ara: BUZDOLABI'nda BUZ ve DOLAP, KARDANADAM'da KAR ve ADAM var. Bitişik yazılan birleşik kelimeler temalı bulmacalarda sık çıkar.",
        },
      ],
    },
    {
      heading: "9. Her gün biraz alıştırma yap",
      blocks: [
        {
          type: "p",
          text: "Harfleri sıralamak alıştırmayla hızlanır, çünkü desenleri düşünmeden tanımaya başlarsın. Günlük bir meydan okuma en kolay alışkanlıktır: GameLake'in [günlük Anagram meydan okuması](/tr/oyunlar/anagram/) her gün herkese yeni bir tema getirir. Mevsimlik alıştırma için cevaplarıyla birlikte [yılbaşı](/tr/rehberler/yilbasi-anagramlari/), [Şükran Günü](/tr/rehberler/sukran-gunu-anagramlari/) ve [Cadılar Bayramı](/tr/rehberler/cadilar-bayrami-anagramlari/) anagramlarımızı dene.",
        },
      ],
    },
  ],
  faq: [
    [
      "Karışık bir kelimeyi çözmenin en hızlı yolu nedir?",
      "-LIK ya da -CI gibi ekleri ayır, ilk harfi tahmin et (iki ünsüzle başlamayacağını hatırla) ve ünlü uyumuna bak. Bir tema ya da ipucu seçenekleri hemen daraltır.",
    ],
    [
      "Aynı harfler birden fazla kelime oluşturabilir mi?",
      "Çoğu zaman evet: ELMA ve ALEM, ya da KASA ve SAKA. GameLake'teki Anagram'da tam olarak aynı harfleri kullanan listedeki her kelime geçerlidir.",
    ],
    [
      "Karışık kelime bulmacaları zihne iyi gelir mi?",
      "Yazım, kelime bilgisi ve desen tanıma için iyi bir alıştırmadır; birçok kişi kelime bulmacalarını günlük küçük bir zihin egzersizi olarak kullanır.",
    ],
    [
      "Türkçede kelimeler çoğunlukla hangi harflerle başlar?",
      "K, B, S, A, T ve Y çok sayıda kelimeyi başlatır. Ğ ile hiç kelime başlamaz ve Türkçe kökenli kelimeler iki ünsüzle başlamaz.",
    ],
  ],
  related: ["christmas-word-scramble", "halloween-word-scramble", "best-starting-words", "how-to-find-words-in-a-word-search"],
};

export default article;
