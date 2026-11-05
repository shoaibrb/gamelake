import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-scoring",
  slug: "spades-puan-hesaplama",
  game: "spades",
  title: "Spades Puan Hesaplama: Söz, Fazla El ve Nil",
  seoTitle: "Spades Puan Hesaplama: Söz, Fazla El ve Nil | GameLake",
  description:
    "Spades'te puan nasıl hesaplanır: söz verilen el başına 10 puan, fazla el başına 1, her 10 fazla elde 100 ceza, Nil ve Kör Nil, örneklerle.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Spades'te sözü kadar el alan takım **söz verilen her el için 10 puan**, fazladan aldığı her el (**fazla el**) için **1 puan** yazar. Sözünden az el alan takım **söz verilen her el için 10 puan kaybeder**. **Her 10 fazla elde 100 puan** ceza vardır. Tutan **Nil** +100, tutmayan −100'dür; Kör Nil bunu 200'e çıkarır.",
  sections: [
    {
      heading: "Takım sözü: iki sözün toplamı",
      blocks: [
        {
          type: "p",
          text: "Spades oyuncuya göre değil takıma göre puanlanır. Oyundan önce herkes bir el sayısı söyler ve iki eşin sözleri takımın **toplam sözünde** toplanır. Sen 4, eşin 3 derse, takımınız 13 elden en az 7'sini almalıdır. Hangisinin aldığı fark etmez.",
        },
        {
          type: "p",
          text: "Tek istisna Nil'dir; ayrı puanlanır (aşağıya bak). Oyuna yeniysen önce [Spades nasıl oynanır](/tr/rehberler/spades-nasil-oynanir/) rehberini oku, sonra buraya dön.",
        },
      ],
    },
    {
      heading: "Sözü tutmak",
      blocks: [
        {
          type: "p",
          text: "Takımın toplam söz kadar **ya da daha fazla** el alırsa **söz verilen her el için 10 puan** yazar. Sözün üstündeki eller **tanesi 1 puan** eder. Bu ekstra ellere **fazla el** denir ve ayrı bir sayaçta da tutulur.",
        },
        {
          type: "table",
          head: ["Söz", "Alınan el", "Puan", "Eklenen fazla el"],
          rows: [
            ["7", "7", "70", "0"],
            ["7", "9", "72", "2"],
            ["4", "8", "44", "4"],
            ["10", "10", "100", "0"],
          ],
          caption: "Tutan söz: söz verilen el başına 10, fazladan her el için 1.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", tags: ["söz 4 → 5", "söz 2 → 2", "söz 3 → 4", "söz 3 → 2"] },
          alt: "Her oyuncunun sözü ve aldığı ellerle yeşil masa, söz → el olarak: sen 4 deyip 5 aldın, Pip 2 deyip 2 aldı, Hops 3 deyip 4 aldı, Shelly 3 deyip 2 aldı.",
          caption: "Takımınız 7 dedi ve 9 aldı: 70 puan ve 2 fazla el, 72. Pip ve Shelly 5 dedi ama sadece 4 aldı: −50.",
        },
      ],
    },
    {
      heading: "Sözü tutturamamak",
      blocks: [
        {
          type: "p",
          text: "Takımın sözden tek bir el bile eksik alırsa **söz verilen her el için 10 puan kaybedersiniz**. Aldığınız eller puan getirmez ve fazla el sayılmaz. 8 deyip 7 alırsanız takımınız **−80** yazar.",
        },
        {
          type: "tip",
          text: "Bir el eksik kalmak beş el eksik kalmakla aynı cezaya mal olur; söz artık kurtulmuyorsa diğer takımı bozmaya oyna: fazla el yutmalarını sağla ya da sözlerini tutmalarını engelle.",
        },
      ],
    },
    {
      heading: "Fazla eller ve 100 puanlık ceza",
      blocks: [
        {
          type: "p",
          text: "Her fazla el 1 puandır, bu yüzden birkaç fazla el zararsız görünür. Ama fazla eller dağıtımdan dağıtıma birikir ve **bir takım 10 fazla ele ulaştığı her seferde 100 puan kaybeder**, sayaç da 10 düşer. Puan kâğıdında skorun son hanesi çoğunlukla fazla elleri gösterir: 352, 350 puan ve 2 fazla el demektir.",
        },
        {
          type: "table",
          head: ["Dağıtım", "Söz", "El", "Puan", "Fazla el", "Toplam"],
          rows: [
            ["1", "6", "9", "+63", "3", "63"],
            ["2", "5", "8", "+53", "6", "116"],
            ["3", "7", "9", "+72", "8", "188"],
            ["4", "4", "7", "+43, −100", "11 → 1", "131"],
          ],
          caption: "Her dağıtımda biraz az söz vermek: 4. dağıtımdaki üç fazla el sayacı 10'un üstüne çıkarır ve 100 puana mal olur.",
        },
        {
          type: "p",
          text: "Bu yüzden iyi oyuncular **sözü tam isabetle verir** ve söz garantilenince kalan elleri bilerek kaybeder. Oyunun sonlarında fazla elleri diğer takıma itmek (istemedikleri elleri almalarına izin vermek) gerçek bir taktiktir.",
        },
      ],
    },
    {
      heading: "Nil: sıfır deyip sıfır almak",
      blocks: [
        {
          type: "p",
          text: "Bir oyuncu **Nil** diyerek hiç el almayacağına söz verebilir. Nil ayrı puanlanır ve eşinin sözü takımın bütün sözü olur.",
        },
        {
          type: "ul",
          items: [
            "**Tutan Nil** (Nil diyen hiç el almadı): **+100**.",
            "**Tutmayan Nil** (bir veya daha fazla el aldı): **−100**.",
            "Nil diyenin aldığı eller eşinin sözüne **yardım etmez**. Takımın fazla eli sayılır.",
            "Eşin sözü, tutsa da tutmasa da Nil'e ek olarak normal şekilde puanlanır.",
          ],
        },
        {
          type: "table",
          head: ["Sözler", "Eller", "Nil", "Takım sözü", "Dağıtım toplamı"],
          rows: [
            ["Sen Nil, Hops 5", "Sen 0, Hops 6", "+100", "+51", "+151"],
            ["Sen Nil, Hops 5", "Sen 1, Hops 5", "−100", "+50, +1 fazla el", "−49"],
            ["Sen Nil, Hops 5", "Sen 0, Hops 4", "+100", "−50", "+50"],
          ],
          caption: "Nil ve eşin sözü ayrı ayrı puanlanır, sonra toplanır.",
        },
      ],
    },
    {
      heading: "Kör Nil",
      blocks: [
        {
          type: "p",
          text: "**Kör Nil**, kartlara bakmadan söylenir. Oyuncu hiç el almazsa **+200**, bir el bile alırsa **−200** eder. Çok riskli bir söz olduğu için masaların çoğu buna sadece çok geride kalan takıma izin verir; GameLake'te açabileceğin bir seçenektir ve takımın **100 puan veya daha fazla** gerideyken kullanılabilir.",
        },
      ],
    },
    {
      heading: "Oyunu kazanmak ve kaybetmek",
      blocks: [
        {
          type: "ul",
          items: [
            "**500 puana** ilk ulaşan takım kazanır (GameLake'in kısa oyununda 250).",
            "İki takım aynı dağıtımda hedefi geçerse **yüksek puan** kazanır; tam eşitlikte bir dağıtım daha oynanır.",
            "**−200'e** düşen takım oyunu hemen kaybeder.",
          ],
        },
        {
          type: "p",
          text: "Puanlamayı uygulamaya dökmek mi istiyorsun? [Spades taktikleri rehberimiz](/tr/rehberler/spades-taktikleri/) elleri saymayı, fazla elden kaçınmayı ve diğer takımı batırmayı anlatıyor.",
        },
      ],
    },
  ],
  faq: [
    [
      "Spades'te fazla el kaç puan?",
      "Tanesi bir puan. Ama biriken her 10 fazla elde takım 100 puan kaybeder, bu yüzden genellikle kaçınmaya değer.",
    ],
    [
      "Spades'te 10 fazla ele ulaşınca ne olur?",
      "Takımın 100 puan kaybeder ve sayaçtan 10 fazla el silinir. 10'u aşanlar bir sonraki cezaya sayılır.",
    ],
    [
      "Spades'te Nil kaç puan?",
      "Nil diyen hiç el almazsa 100 puan, bir veya daha fazla alırsa eksi 100. Kör Nil iki yönde de 200 eder.",
    ],
    [
      "Nil diyenin aldığı eller eşine sayılır mı?",
      "Hayır. Eşin sözüne sayılmaz; takımın fazla eli olarak sayılır.",
    ],
    [
      "Spades'te batınca kaç puan yazılır?",
      "Takımın söz verdiği her el için eksi 10. Alınan eller puan getirmez ve fazla el sayılmaz.",
    ],
    [
      "Spades oyunu kaç puanda biter?",
      "Standart oyunda 500 puanda. −200'e düşen takım kaybeder.",
    ],
  ],
  related: ["how-to-play-spades", "spades-strategy", "how-to-play-hearts"],
};

export default article;
