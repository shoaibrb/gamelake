import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "best-cribbage-hand-and-strategy",
  slug: "cribbage-en-iyi-el-ve-taktikler",
  game: "cribbage",
  title: "En İyi Cribbage Eli ve Daha Çok Puan İçin Taktikler",
  seoTitle: "En İyi Cribbage Eli (29) ve Taktikler | GameLake",
  description: "Cribbage'ın en yüksek elleri (29, 28, 24), crib'e ne atılır, hangi kartlar tutulur ve yakın oyunları kazandıran kart açma ipuçları.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Cribbage'daki en iyi el **29**'dur: elde üç tane 5 ve bir vale, **dördüncü 5 de valeyle aynı renkte açık kart**. Sekiz on beş (16), dörtlü (12) ve His Nobs (1) içerir. Her elde iyi puan için **5'leri, onluk kartları, çiftleri ve serileri tut**, kalanların iyisini **kendi crib'ine**, kötüsünü rakibinkine at ve **toplamı asla 5 ya da 21'de bırakmayacak** şekilde oyna.",
  sections: [
    {
      heading: "En yüksek cribbage elleri",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["5♣"] }, { up: ["5♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c3", "c4"], note: "29'luk el: J♠ açık kart 5♠ ile aynı renk" },
          alt: "29'luk el: kupa 5, sinek 5, karo 5 ve maça vale; açık kart maça 5. Vale ve açık kart işaretli.",
          caption: "29: vale dört 5'in her biriyle 15 eder, 5'ler üçerli dört şekilde 15 eder, dörtlü 12 ve His Nobs 1.",
        },
        {
          type: "table",
          head: ["El + açık kart", "Puan", "Neden"],
          rows: [
            ["5-5-5-J + 5 (vale açık kartla aynı renk)", "29", "8 on beş, dörtlü, His Nobs"],
            ["5-5-5-5 + herhangi bir 10, J, Q ya da K", "28", "8 on beş, dörtlü"],
            ["5-5-5-J + 5 (başka renkte vale)", "28", "aynısı, His Nobs olmadan"],
            ["4-4-5-5 + 6 ya da 4-5-5-6 + 4", "24", "4 on beş, 2 çift, 4 üçlü seri"],
            ["3-3-3-3 + 9", "24", "6 on beş, dörtlü"],
          ],
          caption: "29 aşağı yukarı 216.000 elde bir gelir. Çoğu oyuncu hiç görmez.",
        },
      ],
    },
    {
      heading: "Crib'e ne atılır",
      blocks: [
        { type: "p", text: "Kart atmak cribbage'daki en önemli karardır. Dört kart tutarsın ama aslında aynı anda **bir el ve bir crib** seçersin:" },
        {
          type: "ul",
          items: [
            "**Kendi crib'in (sen dağıttın):** birlikte puan yapan kartlar at: bir 5, bir çift, toplamı 15 olan iki kart (7-8, 6-9, 5-10) ya da ardışık kartlar (6-7). Oradaki her puan senin.",
            "**Rakibin crib'i:** birlikte 15 edemeyen, birbirinden uzak kartlar at; papaz ve 9 ya da kız ve 2 gibi. Elinden geliyorsa onun crib'ine **asla 5 atma**: destede bu kadar onluk kart varken 5, crib için en iyi karttır.",
            "**Açık kartın büyütebileceği kombinasyonları tut:** 6-7-8 ve 9; açık kart 5, 6, 7, 8, 9 ya da 10 gelirse seriler büyür.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♦"] }, { up: ["5♣"] }, { up: ["6♥"] }, { up: ["6♠"] }, { up: ["K♦"] }, { up: ["9♣"] }], ring: ["c0", "c1", "c2", "c3"], warn: ["c4", "c5"], note: "Hops dağıttı: K ve 9 onun crib'ine gider" },
          alt: "Altı kart: karo 4, sinek 5, kupa 6, maça 6, karo papaz ve sinek 9. İlk dördü tutulacak kartlar olarak yeşille, papaz ve 9 atılacak kartlar olarak turuncuyla işaretli.",
          caption: "4-5-6-6'yı tut (çift seri ve 2 on beş: açık karttan önce 12). Papaz ve 9, Hops'un crib'inde birlikte hiçbir şey yapmaz.",
        },
      ],
    },
    {
      heading: "Kart açma taktikleri",
      blocks: [
        {
          type: "ol",
          items: [
            "**5'ten küçük bir kartla başla** (as ile 4 arası). Rakibin ardından ne açarsa açsın 15 yapamaz. Klasik açılış 4'tür.",
            "**Toplamı 5'te ya da 21'de bırakma.** On altı onluk kart rakibine 15 ya da 31 ve 2 puan verir.",
            "**Çift yapmadan önce düşün.** Onun kartıyla çift yapmak sana 2 getirir ama üçüncüsü ondaysa o 6 alır.",
            "**Serilere dikkat.** Senin 6'nın üstüne 7 açarsa, sonra bir 5 ya da 8 ona üçlü seri verir.",
            "**Sona düşük bir kart sakla.** As ya da 2 çoğu zaman 31'i ya da son kart puanını alır.",
          ],
        },
      ],
    },
    {
      heading: "Skora göre oynamak",
      blocks: [
        { type: "p", text: "Sona doğru skor, nasıl oynayacağını belirler. Bir oyuncu ortalama iki elde yaklaşık 26 puan alır (kart açma, el ve crib); bu yüzden sen ve rakibin 121'e ne kadar uzaksınız, ona bak:" },
        {
          type: "ul",
          items: [
            "**Öndeysen:** güvenli oyna. Savunmacı at, riskli çift ve serilerden kaçın, rakibinin kart açma puanını düşük tut.",
            "**Gerideysen:** risk al. Mümkün olan en yüksek puanlı eli tut ve büyük hamleler ara.",
            "**Önce saymak önemlidir.** Önce dağıtmayan sayar. İki oyuncu da sona yakınsa, dağıtanın eli sayılmadan kazanabilir.",
          ],
        },
        { type: "tip", text: "Bunları [GameLake cribbage oyununda](/tr/oyunlar/cribbage/) çalış: Öğret, atılacak en iyi iki kartı ve açılacak en iyi kartı nedeniyle gösterir; Zor seviyedeki Hops her olası açık kartı hesaba katar. Saymakta yeni misin? [Cribbage puan sayımı](/tr/rehberler/cribbage-puan-sayimi/) ile başla." },
      ],
    },
  ],
  faq: [
    ["Cribbage'da en iyi el hangisi?", "29: elde 5-5-5 ve bir vale, dördüncü 5 de valenin renginde açık kart. On beşlerden 16, dörtlüden 12 ve His Nobs'tan 1 puan eder."],
    ["Cribbage'da ikinci en iyi el hangisi?", "28: dört 5 ve açık kart olarak herhangi bir onluk kart ya da 5-5-5-J ve valeden farklı renkte açık kart 5."],
    ["29'luk el ne kadar nadir?", "Yaklaşık 216.000 elde bir. Ömür boyu oynayan pek çok oyuncu hiç görmez."],
    ["Rakibin crib'ine 5 atılır mı?", "Neredeyse hiç. 5, her 10, vale, kız ve papazla 15 eder; bir crib'in alabileceği en iyi karttır."],
    ["Cribbage'da açılış için en iyi kart hangisi?", "4 ya da daha düşüğü; böylece rakibin cevabıyla 15 yapamaz. Klasik açılış 4'tür: düşük kartlarını toplamın ilerisi için saklar."],
    ["Cribbage şans mı, beceri mi?", "İkisi de. Tek tek elleri kartlar belirler ama birçok oyunda iyi atışlar ve dikkatli kart açma açıkça daha sık kazanır."],
  ],
  related: ["how-to-play-cribbage", "cribbage-scoring", "pinochle-bidding-strategy"],
};

export default article;
