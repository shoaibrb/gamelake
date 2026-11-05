import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-ping-pong",
  slug: "masa-tenisi-kurallari",
  game: "pingpong",
  title: "Masa Tenisi Kuralları: Nasıl Oynanır, Sayı ve Servis",
  seoTitle: "Masa Tenisi Kuralları: Sayı ve Servis | GameLake",
  description:
    "Masa tenisi nasıl oynanır: temel kurallar, 11 sayıya kadar puanlama, servisi kimin ne zaman attığı, kurallara uygun servis ve online oyunun işleyişi.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Masa tenisinde (pinpon) iki oyuncu raketlerle hafif bir topu filenin üstünden karşılıklı vurur. Rakibin topu kaçırınca, fileye vurunca ya da masanın dışına atınca sayı senindir. Bir oyun **11 sayıya kadar oynanır ve 2 sayı farkla kazanılır**; servis **her iki sayıda bir** diğer oyuncuya geçer, skor 10–10 olunca da her sayıda değişir.",
  sections: [
    {
      heading: "Gerekenler ve oyunun amacı",
      blocks: [
        {
          type: "p",
          text: "Masa tenisi (gündelik dilde pinpon ya da ping pong), alçak bir fileyle ikiye bölünmüş bir masada oynanır. Her oyuncunun bir raketi vardır ve küçük, hafif tek bir top kullanılır. Amaç basit: topu, rakibin geri gönderemeyene kadar onun yarısına vurmaya devam etmek.",
        },
        {
          type: "p",
          text: "Tam boy bir masa 2,74 m uzunluğunda ve 1,525 m genişliğindedir, file 15,25 cm yüksekliğindedir ve top 40 mm çapındadır. Yine de mutfak masasında keyfine bir oyun için bunların hiçbirine gerek yok; çalışmak içinse masaya bile gerek yok: [GameLake'in masa tenisi oyunu](/tr/oyunlar/masa-tenisi-oyunu/) telefonda da bilgisayarda da çalışır.",
        },
      ],
    },
    {
      heading: "Temel kurallar",
      blocks: [
        {
          type: "ol",
          items: [
            "Her sayıyı servis atan başlatır. Top önce servis atanın tarafında bir kez sekmeli, fileyi aşmalı ve karşılayanın tarafında sekmelidir.",
            "Servisten sonra her oyuncu topun kendi tarafında **bir kez** sekmesine izin vermeli, sonra onu karşı tarafa düşecek şekilde geri vurmalıdır. Topa vole vuramazsın (sekmeden vuramazsın).",
            "Rakibin topu kaçırırsa, iki kez sekmesine izin verirse, fileye vurursa ya da senin yarına düşürmezse sayı senindir.",
            "Ralli sırasında filenin üstüne sürtüp yine de karşı tarafa düşen top geçerlidir. Oyun devam eder.",
            "Servis fileye değip sonra doğru yere düşerse bu bir **let**tir: kimse sayı almaz ve servis yeniden atılır.",
            "Bir sayı sırasında boştaki elinle masaya dokunamaz ya da masayı oynatamazsın.",
          ],
        },
        {
          type: "tip",
          text: "Online oyunda kurallar klasik raket oyunu sürümüne göre sadeleştirildi: top masada sekmeden doğrudan sana gelir ve öbür raketin arkasına geçtiği her seferde sayı alırsın. Aşağıdaki puanlama ve servis kuralları ise gerçekleriyle aynı.",
        },
      ],
    },
    {
      heading: "Puanlama nasıl işler?",
      blocks: [
        {
          type: "p",
          text: "Servisi kim atmış olursa olsun her ralli bir sayı getirir. **11 sayıya** ilk ulaşan oyunu kazanır, ama yalnızca **iki sayı** farkla. 10–10'da (düs) biri iki sayı öne geçene kadar oyun sürer, yani bir oyun 12–10, 13–11 ya da daha da uzun bitebilir.",
        },
        {
          type: "table",
          head: ["Skor", "Ne olur"],
          rows: [
            ["11–9", "Oyun biter: iki sayı farkla 11 sayı."],
            ["11–10", "Henüz bitmedi: fark yalnızca bir sayı."],
            ["10–10", "Düs: iki sayı öne geçen ilk oyuncu kazanır."],
            ["12–10", "Düsten sonra oyun biter."],
          ],
          caption: "Bir masa tenisi oyunu ne zaman biter?",
        },
        {
          type: "p",
          text: "Resmî maçlar üç, beş ya da yedi oyun üzerinden oynanır. Eski kurallarda oyunlar 21 sayıya kadar, her oyuncuya beşer servisle oynanırdı; uluslararası kurallar 2001'de 11 sayıya geçti ve bugün GameLake dahil neredeyse herkes böyle oynuyor.",
        },
      ],
    },
    {
      heading: "Servisi kim, ne zaman atar?",
      blocks: [
        {
          type: "p",
          text: "Oyuncular sırayla **ikişer sayı** servis atar. Her iki sayıdan sonra, sayıları kim kazanmış olursa olsun, servis diğer oyuncuya geçer. Skor **10–10**'a gelince servis bunun yerine **her** sayıdan sonra değişir; böylece oyun bıçak sırtındayken kimse arka arkaya iki servis atmaz.",
        },
        {
          type: "table",
          head: ["Sayılar", "Servisi kim atar"],
          rows: [
            ["1. ve 2.", "A oyuncusu"],
            ["3. ve 4.", "B oyuncusu"],
            ["5. ve 6.", "A oyuncusu"],
            ["… ve böyle devam eder …", "her oyuncuya iki servis"],
            ["10–10'dan itibaren", "sırayla birer servis"],
          ],
          caption: "İlk servisi A oyuncusunun attığı bir oyunda servis sırası.",
        },
        {
          type: "p",
          text: "Bir oyunda önce karşılayan oyuncu, sonraki oyunda önce servis atar. GameLake'te Hops'a karşı ilk oyunda servisi sen atarsın, rövanşta o başlar; ikişer servis kuralı ve 10–10'dan sonra tek servis de oyunun içinde.",
        },
      ],
    },
    {
      heading: "Kurallara uygun servis nasıl atılır?",
      blocks: [
        {
          type: "ol",
          items: [
            "Masanın kendi ucunun arkasında dur. Topu **açık, düz avucunda**, masa hizasının üstünde hareketsiz tut.",
            "Topu parmaklarınla döndürmeden **dosdoğru en az 16 cm** yukarı at.",
            "Topa inerken, dip çizgisinin arkasından vur; top **önce kendi tarafında bir kez**, sonra rakibinin tarafında bir kez seksin.",
            "Top baştan sona rakibinin görebileceği yerde olsun; onu vücudunun ya da kolunun arkasına saklama.",
          ],
        },
        {
          type: "p",
          text: "Teklerde masanın her yerinden her yerine servis atabilirsin. Çiftlerde servis çapraz atılmalıdır, senin sağ yarından rakibinin sağ yarına; orta çizgi de bunun içindir.",
        },
        {
          type: "tip",
          text: "Yeni başlayanlar servislerin çoğunu topu atıp sert vurarak kaybeder. Fileye yakın seken yumuşak, alçak bir servise hücum etmek hızlı bir servise göre daha zordur.",
        },
      ],
    },
    {
      heading: "GameLake sürümü nasıl oynanır?",
      blocks: [
        {
          type: "p",
          text: "Online oyun, masa tenisini ekranda eğlenceli kılan kısımları korur. Sen ve kaplumbağa Hops gölde yüzen bir masada karşı karşıyasınız. Raketini kendi ucunda kaydırırsın; top sana masada sekmeden gelir ve bir raketin arkasına geçerse sayıyı diğer oyuncu alır. 11'e ilk ulaşan kazanır, 2 sayı fark gerekir ve servis her iki sayıda bir değişir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pingpong",
            zones: true,
            hop: null,
            from: 230,
            to: 410,
            maxWidth: 380,
          },
          alt: "Masanın altında açık yeşil raketin ve ondan yükselen beş ok: ortadan dümdüz yukarı, kenarlara doğru gittikçe daha fazla yana yatan oklar.",
          caption:
            "Topun raketine değdiği yer açısını belirler: orta düz gönderir, kenarlar yana gönderir.",
        },
        {
          type: "ul",
          items: [
            "**Açı**: topun rakete değdiği nokta yönünü belirler; en uçta düz çizgiden yaklaşık 54 dereceye kadar.",
            "**Falso**: vururken raketini yana oynatırsan top karşıya giderken kavis çizer.",
            "**Hız**: bir rallideki her vuruş topu biraz daha hızlandırır, ta ki uzun bir ralli gerçekten hızlanana kadar.",
            "**Modlar**: Hops'a karşı Kolay, Orta ya da Zor, tek telefonda (üst ve alt yarı) ya da klavyede (W/S ve ok tuşları) 2 oyuncu ya da gerçek zamanlı Çevrimiçi bir arkadaşa karşı.",
          ],
        },
        {
          type: "p",
          text: "Yeni misin? **Öğret**'i aç; Hops topun nereye geleceğini ve raketini nereye koyman gerektiğini çizer, nedenini de tek satırda söyler. Yardımlı oyunlar antrenmandır ve galibiyet sayılmaz. Zor'da Hops'u yenmenin yolları için [masa tenisi taktiklerimizi](/tr/rehberler/masa-tenisi-taktikleri/) oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Masa tenisinde bir oyun kaç sayıdır?",
      "Bir oyun 11 sayıya kadar oynanır ve iki sayı farkla kazanılmalıdır. 10–10'da oyun, bir oyuncu iki sayı öne geçene kadar sürer.",
    ],
    [
      "Masa tenisinde servis ne sıklıkla değişir?",
      "Her iki sayıda bir. 10–10'dan itibaren servis her sayıdan sonra değişir.",
    ],
    [
      "Masa tenisinde 2 sayı farkla mı kazanmak gerekir?",
      "Evet. En az 11 sayı ve iki sayılık bir fark gerekir, yani bir oyun 11–9, 12–10, 13–11 gibi bitebilir.",
    ],
    [
      "Masa tenisinde top fileye değebilir mi?",
      "Rallide evet: fileye sürtüp karşı tarafa düşerse oyun devam eder. Serviste ise fileye değip doğru yere düşen top lettir ve servis yeniden atılır.",
    ],
    [
      "Arkadaşımla online masa tenisi oynayabilir miyim?",
      "Evet. GameLake'te Çevrimiçi'ni, sonra Arkadaşınla oyna'yı seç ve bağlantıyı gönder. İkiniz aynı anda kendi ekranınızda oynarsınız ve her vuruşu masa yönetir.",
    ],
  ],
  related: [
    "ping-pong-tips",
    "ping-pong-vs-table-tennis",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
