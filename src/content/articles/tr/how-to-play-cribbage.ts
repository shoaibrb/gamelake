import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-cribbage",
  slug: "cribbage-nasil-oynanir",
  game: "cribbage",
  title: "Cribbage Nasıl Oynanır? Yeni Başlayanlar İçin Kurallar",
  seoTitle: "Cribbage Nasıl Oynanır? Kurallar | GameLake",
  description: "Cribbage kuralları sade bir dille: dağıtım ve crib, açık kart, 31'e kadar oyun, ellerin sayılması ve 121'e varma yarışı.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Cribbage'da her oyuncu **6 kart alır ve 2'sini crib'e atar**; crib, dağıtan oyuncunun ek elidir. Bir **açık kart** çevrilir, sonra oyuncular sırayla kart açar ve toplam 31'i geçmeden **on beş, çift, seri ve 31** için puan alır. Sonunda her el, ardından crib, **açık kartla birlikte sayılır**. Puanlar tahtadaki çivileri ilerletir ve **121'e ilk ulaşan kazanır**.",
  sections: [
    {
      heading: "Neye ihtiyacın var",
      blocks: [
        { type: "p", text: "52 kartlık standart bir deste, çivili bir cribbage tahtası ve iki oyuncu. As 1 sayılır, sayılı kartlar kendi değerindedir; vale, kız ve papaz 10 sayılır. [Cribbage'ı online oyna](/tr/oyunlar/cribbage/): dağıtma, sayma ve çivileri oyun senin yerine yapar." },
        {
          type: "ul",
          items: [
            "**Amaç:** 121 puana ilk ulaşan olmak.",
            "**Toplama için kart değerleri:** A = 1, 2'den 10'a kendi değeri, J, Q, K = 10.",
            "**Seri sırası:** A, 2, 3 … 10, J, Q, K. As her zaman düşüktür, yani Q-K-A seri değildir.",
          ],
        },
      ],
    },
    {
      heading: "1. Dağıtım ve crib",
      blocks: [
        { type: "p", text: "İlk dağıtan için deste kesilir; düşük kartı çeken dağıtır. Dağıtan **herkese altı kart** verir, birer birer. Sonra her oyuncu **crib'e kapalı atacağı iki kartı** seçer. Crib dağıtanındır ve elin sonunda sayılır; bu yüzden dağıtan birlikte puan yapan kartlar atar, diğer oyuncu ise puan yapmayan kartlar. Dağıtım her elde el değiştirir." },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["6♣"] }, { up: ["7♦"] }, { up: ["J♠"] }, { up: ["K♥"] }, { up: ["2♣"] }], ring: ["c0", "c1", "c2", "c3"], warn: ["c4", "c5"], note: "İşaretli dört kartı tut; K ve 2 crib'e gider." },
          alt: "Altı kart: kupa 5, sinek 6, karo 7, maça vale, kupa papaz ve sinek 2. İlk dördü tutulacak kartlar olarak yeşille işaretli; papaz ve 2 atılacak kartlar olarak turuncuyla işaretli.",
          caption: "Tipik bir ilk karar: 5-6-7 serisini valeyle birlikte tut (5 + J = 15), papazı ve 2'yi at.",
        },
      ],
    },
    {
      heading: "2. Açık kart (ve His Heels)",
      blocks: [{ type: "p", text: "Dağıtmayan oyuncu desteyi keser, dağıtan en üstteki kartı çevirir: **açık kart**. Oynanmaz ama sayımda iki el ve crib için beşinci kart sayılır. **Açık kart vale ise dağıtan hemen 2 puan alır**; buna **His Heels** denir." }],
    },
    {
      heading: "3. 31'e kadar kart açma",
      blocks: [
        { type: "p", text: "Dağıtmayan oyuncu ilk kartı açar ve değerini söyler. Oyuncular sırayla birer kart açar ve **toplamı** söyler. Kartının yaptığı şey için puan alırsın:" },
        {
          type: "table",
          head: ["Açtığın kart…", "Puan"],
          rows: [
            ["toplamı tam **15** yaparsa", "2"],
            ["toplamı tam **31** yaparsa", "2"],
            ["az önce açılan kartla **çift** yaparsa", "2"],
            ["art arda **üçlü** yaparsa", "6"],
            ["art arda **dörtlü** yaparsa", "12"],
            ["son açılan kartlarla 3 ya da daha uzun bir **seri** tamamlarsa (sıra fark etmez)", "kart başına 1"],
            ["Go'dan ya da oyunun bitişinden önceki **son kart** ise", "1"],
          ],
          caption: "Kart açma puanları. Tam 31 toplam 2 eder, 2 artı 1 değil.",
        },
        { type: "p", text: "**Toplam asla 31'i geçemez.** 31'i geçmeden kart açamıyorsan **Go** de. Rakibin açabildiği sürece kart açar, sonra go için 1 puan alır (tam 31'e ulaşırsa 2). Toplam sıradaki oyuncuyla 0'dan yeniden başlar ve iki elde de kart kalmayana kadar oyun sürer. Oyunun en son kartı 1 puan alır." },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["7♣"] }, { up: ["8♥"] }, { up: ["6♦"] }, { up: ["9♠"] }], ring: ["c1", "c3"], note: "7 → 15, sonra 21, sonra 30" },
          alt: "Sırayla açılmış dört kart: sinek 7, kupa 8, karo 6 ve maça 9. 8 ve 9 işaretli.",
          caption: "Önce 7, sonra 8: 15, 2 puan. 6 toplamı 21 yapar ve 6-7-8 serisi: 3 puan. 9 toplamı 30 yapar ve dörtlü seri 6-7-8-9: 4 puan.",
        },
      ],
    },
    {
      heading: "4. Ellerin sayılması",
      blocks: [
        { type: "p", text: "Kart açma bitince herkes dört kartını geri alır ve **açık kartla birlikte** sayar. **Önce dağıtmayan sayar**, sonra dağıtan, en son dağıtan crib'i sayar. Önce saymak oyunun sonunda önemlidir: dağıtmayan 121'e ulaşırsa dağıtanın eli hiç sayılmaz." },
        {
          type: "ul",
          items: [
            "**On beşler:** toplamı 15 olan her farklı kart grubu 2 puandır.",
            "**Çiftler:** her çift 2 puandır (üçlü 6, dörtlü 12 eder).",
            "**Seriler:** 3 ya da daha uzun her seride kart başına 1 puan.",
            "**Renk:** eldeki dört kart aynı renkse (aynı takım) 4, açık kart da o renkse 5 puan. Crib'de renk ancak beş kartın beşi de aynıysa sayılır.",
            "**His Nobs:** açık kartla aynı renkteki vale 1 puandır.",
          ],
        },
        { type: "p", text: "[Cribbage puan sayımı rehberimiz](/tr/rehberler/cribbage-puan-sayimi/) bir eli adım adım saymayı tam puan tablosuyla anlatır." },
      ],
    },
    {
      heading: "5. Oyunu kazanmak",
      blocks: [
        { type: "p", text: "Her oyuncu iki çivi kullanır: arkadaki çivi, yeni aldığı puan kadar öndekinin önüne atlar; aradaki mesafe son puanı gösterir. **121'e ilk ulaşan anında kazanır**, kart açmanın ya da sayımın ortasında bile. Kaybeden 91'e ulaşamadıysa bu bir **skunk**'tır (çoğu zaman çift galibiyet sayılır), 61'e ulaşamadıysa **çifte skunk**." },
        { type: "tip", text: "[GameLake cribbage oyununda](/tr/oyunlar/cribbage/) Hops her eli yüksek sesle sayar (on beş iki, on beş dört…), böylece saymayı oynarken öğrenirsin; Öğret de atılacak en iyi iki kartı gösterir." },
      ],
    },
  ],
  faq: [
    ["Cribbage'da kaç kart dağıtılır?", "İki kişilik cribbage'da herkese 6 kart verilir; 2'si crib'e atılır, 4'ü kalır. Üç kişide herkese 5 kart ve desteden bir kart crib'e; dört kişide herkese 5 kart, iki takım hâlinde."],
    ["Cribbage'da önce kim sayar?", "Önce dağıtmayan oyuncu sayar, sonra dağıtan kendi elini, ardından crib'i sayar. Kart açmaya da dağıtmayan başlar."],
    ["Cribbage'da dağıtan ne kazanır?", "Crib'i: her oyuncunun attığı iki karttan oluşan, açık kartla sayılan ikinci bir dört kartlık el. Açık kart vale çıkarsa dağıtan ayrıca 2 puan alır (His Heels)."],
    ["Cribbage'da kart açamazsan ne olur?", "Go dersin. Diğer oyuncu 31'i geçmeyen kartlarını açmaya devam eder ve go için 1, tam 31 için 2 puan alır. Sonra toplam sıfırdan başlar."],
    ["Cribbage'da skunk nedir?", "Kaybeden 91 puana ulaşmadan 121'e varıp kazanmak. 61'den önce kazanmak çifte skunk'tır. Pek çok oyuncu skunk'ı iki galibiyet sayar."],
    ["Bir cribbage oyunu ne kadar sürer?", "İki kişiyle genelde 15–25 dakika. Online, sayım otomatik yapılınca 121'e bir oyun çoğu zaman 10 dakika kadar sürer."],
  ],
  related: ["cribbage-scoring", "best-cribbage-hand-and-strategy", "how-to-play-pinochle"],
};

export default article;
