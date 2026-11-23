import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "whack-a-mole-tips",
  slug: "kostebek-oyunu-taktikleri",
  game: "whackamole",
  title: "Köstebek Oyunu Taktikleri: Yüksek Puan Nasıl Yapılır?",
  seoTitle: "Köstebek Oyunu Taktikleri: Yüksek Puan Yap | GameLake",
  description:
    "Köstebek oyununda yüksek puan için: komboyu bozma, önce altın köstebeği kap, önce çıkana vur, elini ortada dinlendir ve yavru köstebeğe asla vurma.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Köstebek oyununda yüksek puan yapmak için **komboyu sürdür**: tek bir köstebeği bile kaçırmamak hızlı olmaktan daha değerlidir. **Önce altın köstebekleri** kap, iki köstebek dışarıdaysa **önce çıkana** vur, elini alanın **ortasında** dinlendir ve puan kaybettirip komboyu sıfırlayan **yavru köstebeğe asla vurma**.",
  sections: [
    {
      heading: "1. Çıkan her şeyin kaç puan ettiğini bil",
      blocks: [
        {
          type: "p",
          text: "GameLake'in Köstebek Vurma oyununda bir tur 60 saniye sürer ve deliklerden üç çeşit şey çıkar. Hızı düşünmeden önce her birinin puanına ne yaptığını tam olarak bilmek işine yarar:",
        },
        {
          type: "table",
          head: ["Çıkan", "Puan", "Başka ne olur"],
          rows: [
            ["Kahverengi köstebek", "10", "Komboya 1 ekler"],
            [
              "Altın köstebek (taçlı)",
              "50",
              "Komboya 1 ekler ve kahverengi köstebekten daha çabuk saklanır",
            ],
            [
              "Uykucu yavru köstebek (mavi takkeli)",
              "−25",
              "Komboyu sıfırlar",
            ],
            ["Boş delik", "0", "Hiçbir şey: ıskalamak puan kaybettirmez"],
          ],
          caption:
            "Kombo çarpanından önceki puanlar. Puan hiçbir zaman sıfırın altına inmez.",
        },
        {
          type: "p",
          text: "İki şey göze çarpıyor. Altın köstebek **beş** kahverengi köstebeğe bedeldir, bu yüzden her zaman ilk hedefin odur. Boş deliğe vurmak da bedavadır; bir deliğin açılmak üzere olduğundan eminsen erkenden vurabilirsin. Canını yakan tek vuruş yavru köstebeğe yapılandır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "whackamole",
            holes: 9,
            up: [
              { hole: 1, kind: "mole" },
              { hole: 3, kind: "gold", ring: "lime", label: "1" },
              { hole: 8, kind: "turtle", ring: "orange" },
            ],
          },
          alt: "Dokuz delikli bir alan. Ortanın solundaki delikte açık yeşil halkalı ve 1 işaretli bir altın köstebek var. Arkada kahverengi bir köstebek çıkmış. Sağ alttaki takkeli yavru köstebek turuncu halkayla çevrili.",
          caption:
            "Önce altın (açık yeşil halka), sonra kahverengi köstebek. Turuncu halka dokunma demek: o yavru köstebek.",
        },
      ],
    },
    {
      heading: "2. Kombon hızından daha önemli",
      blocks: [
        {
          type: "p",
          text: "Arka arkaya vurduğun her köstebek **komboyu** büyütür ve uzun bir kombo ondan sonraki her köstebeğin puanını katlar. Çarpan puanının yanında görünür (×1, ×2, ×3 ya da ×4):",
        },
        {
          type: "table",
          head: [
            "Arka arkaya köstebek",
            "Çarpan",
            "Kahverengi köstebek eder",
            "Altın köstebek eder",
          ],
          rows: [
            ["1–4", "×1", "10", "50"],
            ["5–9", "×2", "20", "100"],
            ["10–19", "×3", "30", "150"],
            ["20 ya da fazlası", "×4", "40", "200"],
          ],
        },
        {
          type: "p",
          text: "Kombo, **bir köstebek ya da altın köstebek vurulmadan saklanınca** veya yavru köstebeğe vurunca biter. Boş deliği ıskalamak komboyu bozmaz. Bu da oynayışını değiştirmeli: kesintisiz tek bir seride vurulan yirmi kahverengi köstebek **480 puan** getirir, aynı yirmi köstebeği dörder dörder kısa serilerle vurursan yalnızca 200 puan alırsın. Uzun bir serinin ortasında tek bir köstebeği kaçırmak, onun değeri olan 10 puandan çok daha pahalıya patlar.",
        },
        {
          type: "tip",
          text: "Alan kalabalıklaşınca acele edip bir köstebeği kaçırmak ve ×3 ya da ×4 komboyu kaybetmek yerine, her köstebeğe sakin sakin biraz daha geç vurmak daha iyidir.",
        },
      ],
    },
    {
      heading: "3. İki köstebek dışarıdaysa önce çıkana vur",
      blocks: [
        {
          type: "p",
          text: "Tur ilerledikçe köstebekler daha sık çıkar ve daha kısa süre dışarıda kalır, bu yüzden çoğu zaman aynı anda iki üç köstebek görürsün. Çoğu oyuncu hangisi yakınsa ona vurur. Daha iyi kural, **önce çıkana** vurmaktır: ilk o saklanacak ve kaçan bir köstebek komboyu bozar. Yeni çıkan köstebek bir an sonra hâlâ orada olur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "whackamole",
            holes: 9,
            up: [
              { hole: 2, kind: "mole", low: true, label: "1", ring: "lime" },
              { hole: 6, kind: "mole", label: "2" },
            ],
            arrows: [[2, 6]],
          },
          alt: "İki köstebek dışarıda. Sağ arkadaki deliğine gömülmeye başlamış, 1 işaretli ve açık yeşil halkalı. Sol öndeki tamamen dışarıda ve 2 işaretli. Birinciden ikinciye bir ok uzanıyor.",
          caption:
            "Sağ arkadaki köstebek gömülmeye başladı bile: önce ona vur (1), sonra sol öndeki köstebeğe geç (2).",
        },
        {
          type: "p",
          text: "Gömülmeye başlayan köstebek en net işarettir: saniyenin bir kesri kadar vakti kalmıştır. Altın köstebekler bu kuralın istisnasıdır. Kahverengilerden daha çabuk saklanırlar ve beş kat puan verirler, o yüzden önce altına git, sonra diğerlerine bak.",
        },
      ],
    },
    {
      heading: "4. Elini ortada dinlendir",
      blocks: [
        {
          type: "p",
          text: "Çoğu insan gördüğü bir şeye yaklaşık saniyenin dörtte birinde tepki verir, sonra parmağın ya da farenin de yol alması gerekir. Tepki süresi için pek bir şey yapamazsın ama yolu kısaltabilirsin. Vuruşların arasında parmağını (ya da fareyi) alanın **ortasına** geri getir. Oradan her delik kısa bir hareket uzaklıktadır ve hiçbir delik bulunduğun yerden uzak kalmaz.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "whackamole",
            holes: 9,
            rest: true,
            up: [{ hole: 0, kind: "mole" }],
          },
          alt: "Dokuz delik ve alanın ortasında, ortadaki deliğin üstünde kesikli bir daire. Sol arkadaki delikte bir köstebek çıkmış.",
          caption:
            "Üs noktan: her vuruştan sonra ortadaki kesikli daireye geri dön.",
        },
        {
          type: "p",
          text: "Telefonda ya da tablette **iki başparmağını** kullanmayı dene: biri sol sütun, öbürü sağ sütun için, ortayı ikisi de alabilir. GameLake aynı anda birden çok parmağı algılar, yani birlikte çıkan iki köstebeğe birlikte vurabilirsin. Bilgisayarda klavye çoğu zaman fareden hızlıdır: **Q W E**, **A S D** ve **Z X C** tuşları üç sıra deliğe karşılık gelir (Kolay'da üstteki iki sıraya).",
        },
      ],
    },
    {
      heading: "5. Yavru köstebeğe asla vurma",
      blocks: [
        {
          type: "p",
          text: "Uykucu yavru köstebek oyunda hızı cezalandıran tek şeydir. Ona vurmak 25 puan kaybettirir ve komboyu siler; ×4'lük bir seride dikkatsiz tek bir dokunuş yüzlerce puana mal olabilir. Yavru köstebekler köstebeklerden daha uzun süre dışarıda kalır ve turun sonlarına doğru, yani tam da en hızlı vurduğun sırada, daha sık çıkar.",
        },
        {
          type: "ul",
          items: [
            "**Onu tanımayı öğren.** Yavru köstebek ötekilerden küçük ve daha açık renklidir, gözleri kapalıdır ve mavi bir takke takar. Vurulacak köstebekler uyanıktır ve kahverengidir (ya da altın).",
            "**Önce bak, sonra vur.** Gözünün ucunda mavi bir takke belirirse saniyenin bir kesri kadar yavaşla.",
            "**Rahat bırak.** Yavru köstebekle hiç uğraşmak zorunda değilsin. Kendi kendine iner ve gitmesine izin vermek sana hiçbir şey kaybettirmez.",
          ],
        },
      ],
    },
    {
      heading: "6. Doğru seviyeyi seç, akıllıca çalış",
      blocks: [
        {
          type: "p",
          text: "Her seviye alanı ve hızı değiştirir. **Kolay**'da 6 delik vardır ve köstebekler başta neredeyse iki saniye dışarıda kalır. **Orta**'da 9 delik vardır ve aynı anda üç köstebeğe kadar çıkar. **Zor**'da 9 delik vardır, turun sonunda köstebekler yaklaşık yarım saniyede saklanır ve daha çok yavru köstebek çıkar. Her seviyede puanına göre yıldız kazanırsın; bir üst seviyeye geçmeden önce Kolay'da üç yıldız almak harika bir hedeftir.",
        },
        {
          type: "p",
          text: "Hops'la çalışmak için **Öğret**'i aç: köstebeğin çıkacağı sıradaki deliği önceden gösterir, yavru köstebek çıkınca uyarır ve turu biraz yavaşlatır. Yardımlı turlar rekora sayılmaz, o yüzden gönül rahatlığıyla deneme yapabilirsin. Hazır olunca **Günlük** tur herkese aynı deliklerden aynı köstebekleri çıkarır; arkadaşlarınla puan karşılaştırmanın en adil yolu budur. **Yarış** sekmesinde de aynı turu biriyle aynı anda oynar, birbirinizin puanını canlı izlersiniz.",
        },
        {
          type: "p",
          text: "Oyunda yeni misin ya da nereden çıktığını merak mı ediyorsun? [Köstebek oyunu nedir, nasıl başladı](/tr/rehberler/kostebek-oyunu-nedir/) yazısını oku, sonra [Köstebek Vurma oyna](/tr/oyunlar/kostebek-oyunu/) ve komboyu ne kadar sürdürebileceğini gör.",
        },
      ],
    },
  ],
  faq: [
    [
      "Köstebek oyununda en iyi taktik nedir?",
      "Komboyu canlı tut: her köstebeğe saklanmadan önce vur; önce altın köstebeklere, iki köstebek dışarıdaysa önce çıkana, yavru köstebeğe ise asla. Uzun bir kombo puanını dört katına kadar çıkarır.",
    ],
    [
      "Iskalamak puan kaybettirir mi?",
      "Hayır. Boş deliğe vurmak hiçbir şey kaybettirmez ve komboyu bozmaz. Sadece bir köstebeği kaçırmak (kombo biter) ya da yavru köstebeğe vurmak (−25 puan ve kombo biter) zarar verir.",
    ],
    [
      "Altın köstebek kaç puan?",
      "Kombo çarpanından önce 50 puan, yani kahverengi köstebeğin beş katı. ×4 komboyla bir altın köstebek 200 puan eder.",
    ],
    [
      "Fareyle mi klavyeyle mi oynamak daha hızlı?",
      "Çoğu kişi için klavye daha hızlıdır, çünkü her deliğin kendi tuşu vardır ve elinin yol alması gerekmez: Q W E, A S D ve Z X C delik sıralarına karşılık gelir.",
    ],
    [
      "Komboyu neden hep sona doğru kaybediyorum?",
      "60 saniye azaldıkça köstebekler daha sık çıkar ve daha çabuk saklanır, bu yüzden aynı anda iki üç köstebek dışarıda olur. Önce çıkana vur, çünkü ilk o saklanır, ve yavru köstebeğin seni ayartmasına izin verme.",
    ],
  ],
  related: [
    "what-is-whack-a-mole",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
