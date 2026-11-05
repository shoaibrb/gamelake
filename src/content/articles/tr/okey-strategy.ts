import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "okey-strategy",
  slug: "okey-taktikleri",
  game: "okey",
  title: "Okey Taktikleri: Eli İlk Bitirmek İçin 9 İpucu",
  seoTitle: "Okey Taktikleri: Daha Çok Kazanmak İçin İpuçları | GameLake",
  description:
    "El kazandıran okey taktikleri: okeyi sakla, iki yana açılan ikilileri tut, komşularını oku, sağındakini besleme ve ne zaman çifte gideceğini bil.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Okeyde kazanmak için **okeyi asla atma** (sağındaki oyuncuya bedava joker olur), arası boş ikililer (5-7) yerine kırmızı 5-6 gibi **iki yana açılan ikilileri tut** ve **sağındaki oyuncunun ne aldığını izle**, böylece ihtiyacı olan taşları ona atmazsın. Atılan taşları say: bir taşın iki kopyası da gittiyse onu bekleyen set ölüdür. Daha başta beş ya da daha fazla çiftin varsa **çifte gitmek** çoğu zaman daha hızlıdır.",
  sections: [
    {
      heading: "1. Okeyi bul ve sakla",
      blocks: [
        {
          type: "p",
          text: "Gösterge açılır açılmaz aynı renkte bir üstünü say ve o taşı ıstakanda ara. İki okey de jokerdir, yani yarım kalmış her seti tamamlar. **Okeyi asla atma**: sağındaki oyuncu bedava joker kazanır.",
        },
      ],
    },
    {
      heading: "2. Arası boş ikili yerine açık uçlu ikili",
      blocks: [
        {
          type: "p",
          text: "Aynı renkte yan yana iki taş, **iki taraftan da** seriye dönüşebilir: kırmızı 5-6 hem 4'ü hem 7'yi bekler, toplam dört taş. Arası boş iki taş ise **tam ortadaki** taşı ister: kırmızı 5-7 yalnızca kırmızı 6'yı bekler, iki taş.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Açık", tiles: ["r5", "r6"], note: "4 ya da 7: 4 taş" },
              { label: "Arası boş", tiles: ["r5", "", "r7"], note: "yalnız 6: 2 taş" },
            ],
            ring: ["0,0", "0,1"],
            warn: ["1,0", "1,2"],
          },
          alt: "İki sıra. Açık: yeşil çerçeveli kırmızı 5 ve kırmızı 6, 4'ü ya da 7'yi bekliyor, dört taş. Arası boş: turuncu çerçeveli kırmızı 5 ve kırmızı 7, yalnızca 6'yı bekliyor, iki taş.",
          caption: "Açık uçlu bir ikili, arası boş ikilinin iki katı taş bekler.",
        },
      ],
    },
    {
      heading: "3. Önce yalnız taşları at",
      blocks: [
        {
          type: "p",
          text: "Elin başında hiçbir şeye bağlanmayan taşları at: aynı renkte komşusu, aynı sayıda eşi olmayanları. İki ayrı sete girebilecek taşları sakla (hem kırmızı 6'nın yanında duran hem de 7'lerden bir pere girebilecek bir kırmızı 7 gibi); en esnek taşların onlardır.",
        },
      ],
    },
    {
      heading: "4. Sağındakini besleme",
      blocks: [
        {
          type: "p",
          text: "Attığın her taş sağındaki oyuncunun önüne düşer. Daha önce senden mavi 8 aldıysa büyük ihtimalle mavi 7-9 ya da 8'ler topluyordur. Mavi 7, mavi 9 ya da başka bir 8 atmak ona eli bitirtebilir. Emin değilsen daha önce almadığı bir taşı at.",
        },
      ],
    },
    {
      heading: "5. Solundakini oku",
      blocks: [
        {
          type: "p",
          text: "Solundaki oyuncunun attığı taşlar neye ihtiyacı olmadığını, yerden aldıkları da neye ihtiyacı olduğunu söyler. Onun taşını yerden almak da herkese ne topladığını gösterir; bu yüzden ancak bir seti tamamlıyorsa ya da güçlü bir ikiliye oturuyorsa al.",
        },
      ],
    },
    {
      heading: "6. Ölü taşları say",
      blocks: [
        {
          type: "p",
          text: "Her taştan yalnızca iki tane var. İki kırmızı 6 da atıldıysa kırmızı 5-7 boşluğun okey olmadan asla dolmaz. Ölü setleri erkenden boz ve o taşları hâlâ bitebilecek bir şey için kullan.",
        },
      ],
    },
    {
      heading: "7. Ne zaman çifte gideceğini bil",
      blocks: [
        {
          type: "p",
          text: "İlk birkaç sırada **beş ya da daha fazla çiftin** varsa yedi çift çoğu zaman en hızlı bitiştir ve herkese 2 yerine 4 puan kaybettirir. Yine de atılanlara dikkat et: bir çift, bir taşın tek eşine ihtiyaç duyar; o eş çoktan atıldıysa o çift asla tamamlanmaz.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [{ tiles: ["r3", "r3", "", "y9", "y9", "", "b12", "b12", "", "k5", "k5", "", "r11", "r11"] }, { tiles: ["b2", "y6", "k13"] }],
            ring: ["0,0", "0,1", "0,3", "0,4", "0,6", "0,7", "0,9", "0,10", "0,12", "0,13"],
          },
          alt: "Yeşil çerçeveli beş çiftli bir ıstaka: kırmızı 3'ler, sarı 9'lar, mavi 12'ler, siyah 5'ler ve kırmızı 11'ler; altta üç tek taş: mavi 2, sarı 6, siyah 13.",
          caption: "Beş çift hazır: iki çift daha ve el 4 puanla biter.",
        },
      ],
    },
    {
      heading: "8. Okeyi bitişe sakla",
      blocks: [
        {
          type: "p",
          text: "Son taş olarak **okey atarak bitirmek** kazancını ikiye katlar (herkesten 2 yerine 4 puan). Istakan okeysiz de tamamsa okeyi sona sakla ve onu atarak bitir. Çiftten bitirip okey atmak 8 puan eder.",
        },
      ],
    },
    {
      heading: "9. Göstergeyi göster",
      blocks: [
        {
          type: "p",
          text: "Göstergenin eşi sana geldiyse ilk sırana göster: diğer herkes bir puan kaybeder. Unutması kolay ve bedava.",
        },
        {
          type: "p",
          text: "Bu taktikleri [GameLake'te okey](/tr/oyunlar/okey/) oynayarak Hops'a karşı dene. **Öğret** alacağın ya da atacağın taşı gösterir ve nedenini söyler. Oyuna yeni mi başlıyorsun? [Okey nasıl oynanır](/tr/rehberler/okey-nasil-oynanir/) rehberiyle başla.",
        },
      ],
    },
  ],
  faq: [
    [
      "Okeyde en iyi taktik nedir?",
      "Okeyi sakla, açık uçlu ikilileri tut, önce yalnız taşları at ve sağındaki oyuncunun topladığı taşları atmaktan kaçın.",
    ],
    [
      "Okey atılır mı?",
      "Sadece bitiş taşı olarak; bu kazancını ikiye katlar. Başka zaman okey atmak sıradaki oyuncuya bedava joker vermektir.",
    ],
    [
      "Okeyde ne zaman çifte gidilir?",
      "Elin başında beş ya da daha fazla çiftin varsa. Yedi çift hızlı biter ve herkese 4 puan kaybettirir.",
    ],
    [
      "Diğer oyuncuların ne istediği nasıl anlaşılır?",
      "Bir önceki oyuncudan yerden aldıkları ve attıkları taşlara bak. İkisi de hangi renk ve sayıları topladıklarını gösterir.",
    ],
  ],
  related: ["how-to-play-okey", "dominoes-strategy", "mahjong-solitaire-strategy"],
};

export default article;
