import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "good-hangman-words",
  slug: "adam-asmaca-kelimeleri",
  game: "hangman",
  title: "Her Seviye İçin Adam Asmaca Kelimeleri ve Deyimleri",
  seoTitle: "Adam Asmaca Kelimeleri ve Deyimleri | GameLake",
  description: "Çocuklar, aileler ve partiler için iyi adam asmaca kelimeleri: kolay kelimeler, kategoriler, deyimler, eğlenceli ifadeler ve birkaç zor kelime.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "İyi adam asmaca kelimeleri **herkesin bildiği ama yine de birkaç tahmin gerektiren** kelimelerdir. Çocuklar için **sık harflerden oluşan 5–10 harfli kelimeler** seç; KELEBEK ya da KAPLUMBAĞA gibi. Yetişkinler için **kategoriler** (hayvanlar, yiyecekler, ülkeler) ya da ÇOCUK OYUNCAĞI gibi **deyimler** kullan. Gerçek bir meydan okuma için BUZ, GÜÇ ya da ÖKÜZ gibi **nadir harfli kısa kelimeler** seç.",
  sections: [
    {
      heading: "İyi bir adam asmaca kelimesi nasıl olur",
      blocks: [
        {
          type: "ul",
          items: [
            "**Herkes bilir.** Eğlence kelimeyi bulmakta, yeni bir kelime öğrenmekte değil.",
            "**Oyunculara uyar.** Küçük çocuklar için uzun ve tanıdık kelimeler; yetişkinler için daha kısa ve sinsi olanlar.",
            "**Harfleri çeşitlidir.** Yalnızca sık harflerden oluşan kelime birkaç tahminde çözülür; bir iki nadir harf işi ilginçleştirir.",
            "**Kategori yardım eder.** \"Bir hayvan\" demek zor bir kelimeyi bile adil yapar. GameLake Adam Asmaca her zaman kategoriyi gösterir.",
          ],
        },
      ],
    },
    {
      heading: "Çocuklar için kolay kelimeler",
      blocks: [
        { type: "p", text: "Uzun kelimeler daha kolaydır, çünkü her doğru harf kelimenin daha büyük bir kısmını doldurur. Bunların hepsi sık harfler kullanır ve kolayca gözünde canlanır:" },
        {
          type: "table",
          head: ["Hayvanlar", "Yiyecekler", "Eşyalar"],
          rows: [
            ["KELEBEK", "KARPUZ", "GÖKKUŞAĞI"],
            ["KAPLUMBAĞA", "PATATES", "BALON"],
            ["KANGURU", "MAKARNA", "OYUNCAK AYI"],
            ["PENGUEN", "DONDURMA", "KARDAN ADAM"],
            ["TAVŞAN", "ÇİKOLATA", "BİSİKLET"],
            ["AHTAPOT", "KURABİYE", "HAZİNE"],
            ["TİMSAH", "LİMONATA", "KUMDAN KALE"],
            ["YUNUS", "PASTA", "DİNOZOR"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EAKN", used: [1, 3], slots: "KE_E_EK", theme: "Böcek" },
          alt: "E, A, K ve N harf kartları; A ve N hata olarak soluk. Altında bir böcek için yarısı çözülmüş KE_E_EK deseni.",
          caption: "Bir böcek, 7 harf: E ve K'den (ve iki hatadan) sonra şekil zaten KELEBEK diyor.",
        },
      ],
    },
    {
      heading: "Kategoriye göre kelimeler",
      blocks: [
        {
          type: "table",
          head: ["Kategori", "Kelimeler"],
          rows: [
            ["Sporlar", "FUTBOL, TENİS, BASKETBOL, YÜZME, GÜREŞ, VOLEYBOL"],
            ["Ülkeler", "MEKSİKA, NORVEÇ, JAPONYA, BREZİLYA, MISIR, İZLANDA"],
            ["Meslekler", "PİLOT, FIRINCI, DOKTOR, TESİSATÇI, İTFAİYECİ, ASTRONOT"],
            ["Hava durumu", "ŞİMŞEK, KASIRGA, YAĞMUR, TİPİ, SİS, DOLU"],
            ["Müzik", "GİTAR, KEMAN, DAVUL, TROMPET, PİYANO, KSİLOFON"],
            ["Deniz", "BALİNA, KÖPEKBALIĞI, MERCAN, DENİZATI, DENİZANASI, ISTAKOZ"],
            ["Uzay", "GEZEGEN, KUYRUKLU YILDIZ, GALAKSİ, ROKET, ASTEROİT, YÖRÜNGE"],
            ["Bayram ve kutlamalar", "BALKABAĞI, KAR TANESİ, HAVAİ FİŞEK, HEDİYE, KOSTÜM, GEÇİT TÖRENİ"],
          ],
        },
      ],
    },
    {
      heading: "Adam asmaca için iyi deyimler",
      blocks: [
        { type: "p", text: "Deyimler ve ifadeler grupla harika gider: boşluklar kelimelerin uzunluğunu ele verir ama bulunacak çok harf vardır. Kelimeler arasındaki boşlukları baştan göster." },
        {
          type: "table",
          head: ["Deyimler ve atasözleri", "Eğlenceli ifadeler"],
          rows: [
            ["ÇOCUK OYUNCAĞI", "İYİ Kİ DOĞDUN"],
            ["GEÇ OLSUN GÜÇ OLMASIN", "BİR VARMIŞ BİR YOKMUŞ"],
            ["DAMLAYA DAMLAYA GÖL OLUR", "UYKU VAKTİ"],
            ["BALIK BAŞTAN KOKAR", "ÇİKOLATALI DONDURMA"],
            ["AYAĞINI YORGANINA GÖRE UZAT", "YAZ TATİLİ"],
            ["ÜZÜM ÜZÜME BAKA BAKA KARARIR", "PEYNİRLİ TOST"],
            ["SÜTTEN AĞZI YANAN YOĞURDU ÜFLEYEREK YER", "DERİN BİR NEFES AL"],
            ["BOŞ ÇUVAL DİK DURMAZ", "OYUN GECESİ"],
          ],
        },
      ],
    },
    {
      heading: "Bitirmek için birkaç zor kelime",
      blocks: [
        { type: "p", text: "Birini zor durumda bırakmak mı istiyorsun? Nadir harfli kısa kelimeler neredeyse herkesi yener: **BUZ, TUZ, GÜÇ, ÖKÜZ, JUDO, ŞOFÖR, KIRMIZI ve YOĞURT**. Tam liste ve neden işe yaradıkları için [zor adam asmaca kelimelerine](/tr/rehberler/zor-adam-asmaca-kelimeleri/) bak." },
        { type: "tip", text: "Bunlarla [GameLake Adam Asmaca](/tr/oyunlar/adam-asmaca/)'da oyna: aynı cihazda bir arkadaşına gizli kelime yazmak için 2 oyuncuyu, 2 ile 6 kişiyle oynamak için Çevrimiçi'yi seç. Tek kişilik her kelimenin bir kategorisi vardır." },
      ],
    },
  ],
  faq: [
    ["Çocuklar için iyi adam asmaca kelimeleri hangileri?", "Sık harfli, uzun ve tanıdık kelimeler: KELEBEK, KAPLUMBAĞA, KANGURU, BALON, ÇİKOLATA, BİSİKLET ve DİNOZOR. Hayvan ya da yiyecek gibi kategoriyi de söyle."],
    ["Adam asmaca için iyi bir deyim hangisi?", "Herkesin bildiği deyimler ve ifadeler: ÇOCUK OYUNCAĞI, BİR VARMIŞ BİR YOKMUŞ, GEÇ OLSUN GÜÇ OLMASIN ya da DAMLAYA DAMLAYA GÖL OLUR. Kelimeler arasındaki boşlukları göster."],
    ["Adam asmaca için iyi bir uzun kelime hangisi?", "Uzun kelimeler aslında daha kolay tahmin edilir. KAPLUMBAĞA, KÖPEKBALIĞI ve İTFAİYECİ hızlı ve eğlenceli bir tur için iyi uzun seçimlerdir."],
    ["Adam asmaca kelimesi kaç harf olmalı?", "Çocuklar için 5–10 harf. Zorlanmak isteyen yetişkinler için bir iki nadir harfli 3–5 harf."],
    ["Adam asmacada kategori söylenmeli mi?", "Evet, özellikle zor kelimelerde oyunu adil ve eğlenceli tutar. GameLake'inki gibi online adam asmaca oyunları kategoriyi kelimenin üstünde gösterir."],
  ],
  related: ["hard-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
