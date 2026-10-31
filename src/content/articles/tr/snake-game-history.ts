import type { TranslatedArticle } from "../types";

const scene = {
  cols: 10,
  rows: 10,
  body: ["5,5", "4,5", "3,5", "3,6", "3,7", "4,7"],
  food: [
    { at: "8,5", kind: "apple" as const },
    { at: "2,2", kind: "berry" as const },
  ],
};

const article: TranslatedArticle = {
  source: "snake-game-history",
  slug: "yilan-oyunu-tarihi",
  game: "snake",
  title: "Yılan Oyunu: Tarihi ve Nasıl Oynanır?",
  seoTitle: "Yılan Oyunu: Tarihi ve Nasıl Oynanır? | GameLake",
  description:
    "Yılan oyunu nasıl oynanır ve nereden geldi: 1976 atari oyunu Blockade, ev bilgisayarı sürümleri ve onu ünlü yapan Nokia telefon oyunu.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Yılan oyununda her yediğinde uzayan bir çizgiyi yönlendirirsin ve çizgi kendine (ya da bir duvara) çarptığında oyun biter. Fikir 1976 atari oyunu **Blockade**'e dayanır ve **Taneli Armanto**'nun 1997'de Nokia için Snake'i programlamasından sonra dünyaca ünlü oldu; ilk olarak **Nokia 6110** telefonda tanıtıldı.",
  sections: [
    {
      heading: "Yılan oyunu nasıl oynanır",
      blocks: [
        {
          type: "ol",
          items: [
            "**Yılan kendi kendine** her seferinde bir kare **ilerler**. Yalnızca yönünü değiştirebilirsin: yukarı, aşağı, sola ya da sağa.",
            "Tahtada çıkan **yiyeceği ye**. Her lokma yılanı uzatır ve puan getirir; yeni yiyecek başka bir yerde çıkar.",
            "**Kuyruğunu ısırma.** Baş gövdenin herhangi bir parçasına çarparsa oyun biter.",
            "**Kenarlara dikkat et.** Bazı sürümlerde oyunu bitiren duvarlar vardır; bazıları bir taraftan geçip karşı taraftan geri gelmene izin verir.",
            "**Amaç** yüksek puan ya da uzun bir yılandır. Ne kadar uzarsan hareket edecek o kadar az yerin kalır.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "snake", ...scene },
          alt: "Göl renginde küçük bir tahta. Altı kare uzunluğunda yeşil bir yılan sol alttan kıvrılıyor, başı sağdaki kırmızı bir elmayı gösteriyor. Sol üstte bir küme turuncu böğürtlen duruyor.",
          caption:
            "GameLake'in Yılan oyunu: başı elmaya yönlendir ve kendi kuyruğundan uzak dur.",
        },
      ],
    },
    {
      heading: "Yılan oyunu nereden geldi",
      blocks: [
        {
          type: "p",
          text: "Yılan oyununu tek bir kişi tek bir makine için icat etmedi. Bir telefon sürümü onu her yerde en çok oynanan oyunlardan biri yapmadan önce, yaklaşık yirmi yıl boyunca bir atari ve bilgisayar oyunları ailesinden doğdu.",
        },
        {
          type: "table",
          head: ["Yıl", "Oyun", "Ne ekledi"],
          rows: [
            [
              "1976",
              "Blockade (Gremlin, atari salonu)",
              "İki oyuncunun her biri arkasında katı bir iz bırakan bir çizgiyi yönlendirir. Bir ize ilk çarpan kaybeder.",
            ],
            [
              "1977",
              "Surround (Atari, ev konsolu)",
              "Aynı iki kişilik iz fikri, bir ev oyun konsolunda.",
            ],
            [
              "1978",
              "Worm (Peter Trefonas)",
              "Kişisel bilgisayar için bilinen ilk sürüm.",
            ],
            [
              "1982",
              "Nibbler (atari salonu)",
              "Dar bir labirentte yılan yönlendiren tek bir oyuncu.",
            ],
            [
              "1991",
              "Nibbles (QBasic)",
              "Bir süre örnek program olarak MS-DOS'la birlikte geldi, bu yüzden çok sayıda bilgisayarda vardı.",
            ],
            [
              "1997",
              "Snake (Nokia)",
              "Taneli Armanto tarafından programlandı ve ilk olarak Nokia 6110 telefonda tanıtıldı.",
            ],
            [
              "2000",
              "Snake II (Nokia)",
              "3310 gibi daha sonraki siyah-beyaz Nokia telefonlarla geldi.",
            ],
          ],
        },
        {
          type: "p",
          text: "Değişime dikkat et. İlk oyunlar düelloydu: her çizgi kalıcı bir iz bırakıyordu ve rakibini çarptırmaya çalışıyordun. Yılanın yedikçe büyüdüğü ve kendi gövdenin engel olduğu tek kişilik sürüm ise kalıcı olan oldu.",
        },
      ],
    },
    {
      heading: "Telefon sürümü neden bu kadar ünlü oldu",
      blocks: [
        {
          type: "p",
          text: "Nokia'nın Yılan oyunu telefonda hazır geliyordu; böylece milyonlarca insan hiçbir şey satın almadan ya da indirmeden cebinde bir oyun buldu. Donanıma da mükemmel uyuyordu: küçük siyah-beyaz bir ekran, yönlendirmek için birkaç sayı tuşu ve otobüs beklerken oynanacak kadar kısa turlar. Puanları karşılaştırmak kolaydı, bu yüzden arkadaşlar birbirlerinin rekorlarını kırmak için yarıştı.",
        },
        {
          type: "p",
          text: "Yılan oyununun hiç atari oyunu oynamamış insanlara bile tanıdık gelmesinin nedeni bu sadeliktir. O zamandan beri tarayıcı oyunlarından, birçok oyuncunun yılanının aynı arenayı paylaştığı online çok oyunculu sürümlere kadar her yerde karşımıza çıktı.",
        },
      ],
    },
    {
      heading: "Bir Yılan oyunundan diğerine ne değişir",
      blocks: [
        {
          type: "p",
          text: "Öz hiç değişmez: yönlendir, ye, büyü, çarpma. Ama sürümler birkaç bakımdan farklıdır ve başlamadan önce hangi kurallarla oynadığına bakmaya değer:",
        },
        {
          type: "ul",
          items: [
            "**Duvarlar ya da karşıdan çıkma.** Bazı tahtalarda oyun kenarda biter; bazıları yılanın karşı tarafa geçmesine izin verir.",
            "**Hız.** Bazı sürümler tek hızda kalır; pek çoğu yılan büyüdükçe hızlanır ya da bir seviye seçmene izin verir.",
            "**Bonus yiyecek.** Daha çok puan değerinde ama birkaç saniye sonra kaybolan özel yiyecek.",
            "**Engeller.** Atari oyunu Nibbler gibi labirent tarzı sürümler tahtanın içine duvarlar ekler.",
          ],
        },
      ],
    },
    {
      heading: "GameLake'in Klasik görünümü",
      blocks: [
        {
          type: "p",
          text: "GameLake'in Yılan oyunu normalde boyalı bir gölde yüzer; elma, böğürtlen ve altın nilüfer yer. **Klasik görünüm**'ü açarsan o eski telefon ekranlarına bir saygı duruşuna geçer: yeşilimsi gri bir arka plan, koyu kare piksellerden bir yılan, piksel sanatı yiyecekler ve tıpkı eski telefonlardaki gibi çarptıktan sonra birkaç kez yanıp sönen bir yılan. Kurallar ve puanlama değişmez, yalnızca görünüm.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "snake", ...scene },
              alt: "Göl görünümü: mavi-yeşil suda yeşil bir yılan; küçük nilüfer yapraklarının üstünde kırmızı bir elma ve turuncu böğürtlenler.",
              caption: "Göl görünümü.",
            },
            {
              diagram: { kind: "snake", ...scene, classic: true },
              alt: "Klasik görünümde aynı pozisyon: yeşilimsi gri bir ekranda koyu piksel bir yılan, yiyecekler küçük piksel şekiller olarak çizilmiş.",
              caption: "Klasik görünümde aynı an.",
            },
          ],
        },
      ],
    },
    {
      heading: "GameLake'te Yılan oyunu oynamak",
      blocks: [
        {
          type: "table",
          head: ["Hız", "Kenarlar", "Lokma başına puan"],
          rows: [
            ["Kolay", "Karşı taraftan çıkar", "×1"],
            ["Orta", "Karşıdan çıkar, daha hızlı", "×2"],
            ["Zor", "Katı duvarlar, en hızlı", "×3"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Tahta:** 15×15 kare. Yılan 3 kare uzunluğunda başlar ve büyüdükçe biraz hızlanır.",
            "**Yiyecek:** elmalar ve böğürtlenler 10 puan eder ve bir kare ekler. Altın nilüfer 50 puan eder, üç kare ekler ve yaklaşık yedi saniye sonra kaybolur.",
            "**Kombolar:** çarpanını ×5'e kadar artırmak için 3,5 saniye içinde yeniden ye.",
            "**Kontroller:** kaydır, ok tuşlarını ya da W, A, S, D'yi kullan veya ekrandaki yön tuşlarına dokun. Boşluk tuşu duraklatır.",
            "**Yıldızlar:** bir yıldız (galibiyet) için 10, iki yıldız için 18, üç yıldız için 30 uzunluğa ulaş.",
          ],
        },
      ],
    },
    {
      heading: "İlk oyunların için ipuçları",
      blocks: [
        {
          type: "ul",
          items: [
            "Yılanın daha yavaş olduğu ve kenarların karşıdan çıktığı Kolay'la başla.",
            "Kenarlar boyunca ilerle ve tahtanın ortasını açık tut.",
            "Dönüşüne yiyeceğe varmadan birkaç kare önce karar ver.",
            "Yılanından küçük bir alana yönelme.",
          ],
        },
        {
          type: "p",
          text: "Kuyruk kovalama ve zikzak rota dahil bütün püf noktaları için [Yılan oyunu taktikleri](/tr/rehberler/yilan-oyunu-taktikleri/) yazısını oku.",
        },
      ],
    },
  ],
  faq: [
    [
      "Yılan oyununu kim icat etti?",
      "Tek bir kişi değil. Fikir, Gremlin'in 1976 atari oyunu Blockade ile başladı. Ünlü mobil sürümü 1997'de Nokia'da Taneli Armanto programladı.",
    ],
    [
      "Yılan oyunu olan ilk telefon hangisiydi?",
      "Snake'i 1997'de tanıtan Nokia 6110. 3310 dahil daha sonraki Nokia telefonlarda Snake II vardı.",
    ],
    [
      "Yılan duvara çarpınca ne olur?",
      "Sürüme bağlı. Bazılarında oyun biter; bazılarında yılan karşı taraftan çıkar. GameLake'te Kolay ve Orta'da karşıdan çıkar, Zor'da katı duvarlar vardır.",
    ],
    [
      "Yılan neden uzar?",
      "Her lokma uzunluk ekler ve bütün zorluk da budur: yılan ne kadar uzunsa o kadar az boş alanın kalır, ta ki yanlış bir dönüş oyunu bitirene kadar.",
    ],
    [
      "GameLake'te eski tarz Yılan oyunu oynayabilir miyim?",
      "Evet. Yeşilimsi, telefon tarzı bir ekranda piksel bir yılan için Klasik görünüm'ü aç. Kurallar aynı kalır.",
    ],
  ],
  related: [
    "how-to-beat-the-snake-game",
    "how-to-win-2048",
    "minesweeper-rules-and-history",
  ],
};

export default article;
