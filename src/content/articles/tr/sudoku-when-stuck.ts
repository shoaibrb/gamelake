import type { TranslatedArticle } from "../types";

const pad = (rows: string[]) => rows.join("").padEnd(81, ".");

const article: TranslatedArticle = {
  source: "sudoku-when-stuck",
  slug: "sudoku-cozme-teknikleri",
  game: "sudoku",
  title: "Sudokuda Takıldın mı? İlerlemek İçin 6 Teknik",
  seoTitle: "Sudoku Nasıl Çözülür? Takılınca 6 Teknik | GameLake",
  description:
    "Orta ya da zor bir Sudokuda mı takıldın? Tekleri yeniden tara, adayları not al, sonra açık ikili, gizli ikili ve işaret eden ikiliyi kullan. Çizimlerle.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Sudoku sana kolay sayı vermeyi bıraktığında boş kareler için **bütün adayları not al**, sonra notlardaki kalıplara bak: **gizli tek** (bir satır, sütun ya da kutuda yalnızca tek bir kareye uyan sayı), **açık ikili** (yalnızca aynı iki sayıyı alabilen iki kare), **gizli ikili** ya da **işaret eden ikili** (bir kutunun içinde tek bir çizgiye sıkışmış sayı). Her biri, bir tek ortaya çıkana kadar adayları eler.",
  sections: [
    {
      heading: "Önce: gerçekten takıldığından emin ol",
      blocks: [
        {
          type: "p",
          text: "\"Takıldım\" anlarının çoğu, gözden kaçmış kolay bir hamledir. İleri tekniklere uzanmadan önce dikkatli bir tarama yap:",
        },
        {
          type: "ol",
          items: [
            "Dokuz kutunun hepsinde **1'den 9'a her sayıyı tara**. Daha önce kontrol ettiğin bir sayıyı atlamak kolaydır, ama yeni yerleştirmeler her şeyi değiştirir.",
            "**İki ya da üç boşluğu olan satırlara, sütunlara ve kutulara bak.** Eksikleri listele ve her boşluğu dene.",
            "**En çok yerleştirdiğin sayıya bak.** Tahtada sekiz tane 4 varsa dokuzuncusu genellikle çabucak bulunur.",
          ],
        },
        {
          type: "p",
          text: "Kâğıt üzerinde çözüyorsan hatalara da bak: daha önce yazılmış tek bir yanlış sayı tabloyu imkânsız gösterebilir. Temellerde (tarama ve tekler) yeniysen [Sudoku nasıl oynanır](/tr/rehberler/sudoku-nasil-oynanir/) rehberiyle başla.",
        },
      ],
    },
    {
      heading: "1. Adayları not al",
      blocks: [
        {
          type: "p",
          text: "Adaylar (kurşun kalem işaretleri ya da notlar da denir), her boş karenin hâlâ ne olabileceğini listeleyen küçük sayılardır. Her boş kareye, satırında, sütununda ya da kutusunda henüz olmayan her sayıyı yaz. Yavaş gibi gelir, ama orta ve zor bulmacalarda neredeyse her teknik bu notlardaki kalıpları fark ederek işler.",
        },
        {
          type: "ul",
          items: [
            "Notları her seferinde aynı konuma yaz (1 sol üstte, 9 sağ altta), böylece kalıpları görmek kolaylaşır.",
            "Bir sayı yerleştirdiğinde onu satırındaki, sütunundaki ve kutusundaki her karenin notlarından **hemen** sil. Hataların çoğu eskimiş notlardan çıkar.",
            "GameLake'te adayları yazmak için **Notlar**'ı aç.",
          ],
        },
      ],
    },
    {
      heading: "2. Notlardaki gizli tekler",
      blocks: [
        {
          type: "p",
          text: "Notlar yerindeyken her satırı, sütunu ve kutuyu, **yalnızca tek bir karenin notlarında** geçen bir sayı için tara. O karenin başka adayları olsa bile o sayı oraya gitmek zorundadır. Gizli tekler notlar olmadan çoğu zaman görünmez, notlarla ise apaçık ortadadır.",
        },
      ],
    },
    {
      heading: "3. Açık ikililer",
      blocks: [
        {
          type: "p",
          text: "Aynı satır, sütun ya da kutudaki iki karenin ikisinde de **tam olarak aynı iki aday** varsa, örneğin 2 ve 7, bu iki sayı bu iki kareye birer birer gitmek zorundadır. Hangisinin nereye gideceğini henüz bilmiyorsun, ama **o satırdaki başka hiçbir karenin 2 ya da 7 olamayacağını** biliyorsun. Satırın geri kalanında onları sil.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["1..5.8..9"]),
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: {
              "0,1": "27",
              "0,2": "27",
              "0,4": "2346",
              "0,6": "367",
              "0,7": "3467",
            },
            strike: { "0,4": "2", "0,6": "7", "0,7": "7" },
            highlight: ["0,1", "0,2"],
          },
          alt: "Adayları yazılmış bir Sudoku satırı. İşaretli iki kare yalnızca 2 ya da 7 olabilir. Satırdaki diğer boş karelerde 2'ler ve 7'ler silinmiş.",
          caption:
            "İşaretli iki kare 2'yi ve 7'yi aralarında paylaşıyor, bu yüzden 2 ve 7 satırın geri kalanından çıkıyor (turuncuyla silinmiş).",
        },
        {
          type: "p",
          text: "Aynı mantık, üç adayı paylaşan üç kare için de işler (**açık üçlü**); örneğin {3,4}, {4,7} ve {3,7}: birlikte 3, 4 ve 7'yi tüketirler.",
        },
      ],
    },
    {
      heading: "4. Gizli ikililer",
      blocks: [
        {
          type: "p",
          text: "Gizli ikili bunun ayna görüntüsüdür. İki sayı bir satır, sütun ya da kutuda **yalnızca aynı iki karenin** notlarında geçiyorsa, bu kareler o iki sayıyı almak zorundadır; yani o iki kareden **diğer bütün adayları silebilirsin**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["8.2......", ".5.......", "..9......"]),
            window: { r: 0, c: 0, h: 3, w: 3 },
            notes: {
              "0,1": "1367",
              "1,0": "347",
              "1,2": "347",
              "2,0": "347",
              "2,1": "1467",
            },
            strike: { "0,1": "37", "2,1": "47" },
            highlight: ["0,1", "2,1"],
          },
          alt: "Beş boş karesi olan 3×3'lük bir kutu. 1 ve 6 sayıları yalnızca işaretli iki karede geçiyor, bu yüzden bu karelerin diğer adayları (3, 7 ve 4, 7) silinmiş ve her birinde 1 ile 6 kalmış.",
          caption:
            "Bu kutuda 1 ve 6 yalnızca işaretli iki kareye gidebilir, bu yüzden o kareler başka bir şey olamaz.",
        },
      ],
    },
    {
      heading: "5. İşaret eden ikililer (kutu ve çizgi)",
      blocks: [
        {
          type: "p",
          text: "Bir kutunun içinde belirli bir sayının nereye gidebileceğine bak. O sayı için olası bütün kareler **aynı satırdaysa** (ya da aynı sütundaysa), o sayı bu kutunun içinde o satırda olmak zorundadır; yani kutunun dışında **o satırın başka hiçbir yerinde olamaz**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["9..3..1..", ".6..8..2.", ".57...9.."]),
            window: { r: 0, c: 0, h: 3, w: 9 },
            notes: {
              "0,1": "48",
              "0,2": "248",
              "1,0": "13",
              "1,2": "13",
              "2,0": "28",
              "0,4": "456",
              "0,5": "457",
              "0,7": "458",
              "0,8": "5678",
            },
            strike: { "0,4": "4", "0,5": "4", "0,7": "4" },
            highlight: ["0,1", "0,2"],
          },
          alt: "Adayları yazılmış bir Sudokunun en üst üç satırı. Soldaki kutuda 4 yalnızca en üst satırdaki iki karede aday. Bu yüzden 4, orta ve sağ kutulardaki en üst satır karelerinden silinmiş.",
          caption:
            "Soldaki kutuda 4 yalnızca en üst satıra gidebilir. Yani en üst satırın 4'ü o kutuda ve en üst satırdaki diğer bütün 4'ler silinebilir.",
        },
        {
          type: "p",
          text: "Tersi de işler (bazen **sahiplenme** ya da kutu-çizgi eleme denir): bir sayının bir **satırdaki** adaylarının hepsi tek bir kutunun içine düşüyorsa, o sayıyı kutunun geri kalanından sil.",
        },
      ],
    },
    {
      heading: "6. Zor bulmacalar için bir rutin",
      blocks: [
        {
          type: "ol",
          items: [
            "Önce bütün kolay sayıları not almadan doldur.",
            "Her boş kare için adayları not al.",
            "Notlarda gizli ve açık tekleri ara.",
            "Her satırda, sütunda ve kutuda önce açık ikilileri, sonra gizli ikilileri ara.",
            "Her sayı için işaret eden ikilileri ve kutu-çizgi sahiplenmelerini ara.",
            "Bir şey her silindiğinde 3. adıma dön: elemeler genellikle yeni tekler yaratır.",
          ],
        },
        {
          type: "p",
          text: "Çok zor bulmacalar bazen **X-Wing** (iki farklı satırda aynı iki sütuna sıkışmış bir sayı) gibi daha ileri kalıplar gerektirir, ama önce yukarıdaki teknikleri iyice öğren: neredeyse her orta ve zor bulmacada kullanacağın teknikler bunlar.",
        },
        {
          type: "tip",
          text: "Ara ver. Birkaç dakika sonra dönmek, gözden kaçan bir teki çoğu zaman göze sokar, çünkü aynı kareleri aynı sırayla okumayı bırakırsın.",
        },
        {
          type: "p",
          text: "GameLake'te Orta bulmacalar ikilileri, Zor bulmacalar ise yukarıdakiler gibi kutu-çizgi tekniklerini gerektirecek şekilde hazırlanır; böylece her adımı doğru seviyede çalışabilirsin. Gerçekten takıldıysan **Öğret** düğmesi bir sayıyı doldurmak yerine bir sonraki mantıksal adımı açıklar.",
        },
      ],
    },
  ],
  faq: [
    [
      "Sudokuda takılınca ne yapılır?",
      "1'den 9'a her sayıyı yeniden tara, sonra adayları not al ve gizli tekleri, açık ikilileri, gizli ikilileri ve işaret eden ikilileri ara. Her biri, bir karede tek seçenek kalana kadar seçenekleri eler.",
    ],
    [
      "Sudokuda takılınca tahmin etmeli misin?",
      "Kaçın. Düzgün bir Sudokunun mantıkla bulunabilen tek bir çözümü vardır. Tahmin, çok sonrasına kadar fark etmeyeceğin bir hata riski taşır.",
    ],
    [
      "Sudokuda açık ikili nedir?",
      "Aynı satır, sütun ya da kutuda, aynı iki adaya sahip ve başka adayı olmayan iki kare. Bu iki sayı o birimdeki diğer bütün karelerden silinebilir.",
    ],
    [
      "İşaret eden ikili nedir?",
      "Bir sayının bir kutudaki olası karelerinin hepsi tek bir satırda ya da sütundaysa, sayı oraya gitmek zorundadır; bu yüzden kutunun dışında o satırın ya da sütunun geri kalanından silinebilir.",
    ],
    [
      "Zor Sudoku bulmacaları nasıl çözülür?",
      "Bütün adayları not al ve ikilileri, işaret eden ikilileri ve kutu-çizgi elemelerini sistemli şekilde uygula. Her elemeden sonra tekleri yeniden kontrol et.",
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "how-to-win-solitaire",
  ],
};

export default article;
