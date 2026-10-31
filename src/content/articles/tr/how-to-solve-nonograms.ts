import type { TranslatedArticle } from "../types";

const heartRows = ["1 1", "5", "5", "3", "1"];
const heartCols = ["2", "4", "4", "4", "2"];

const article: TranslatedArticle = {
  source: "how-to-solve-nonograms",
  slug: "nonogram-nasil-cozulur",
  game: "nonograms",
  title: "Nonogram Nasıl Çözülür? Yeni Başlayanlar İçin Rehber",
  seoTitle: "Nonogram Nasıl Çözülür? Adım Adım Rehber | GameLake",
  description:
    "Adım adım nonogram çözmeyi öğren: ipuçları nasıl işler, çakışma hilesi, tam dolan çizgiler, ulaşılamayan kareler, kenardan zorlama ve biten çizgiler.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bir nonogramı çözmek için her seferinde tek bir satır ya da sütunla çalış ve yalnızca kanıtlayabildiğin kareleri işaretle. İpuçlarının toplamı bütün çizgiyi dolduran çizgilerle başla, sonra **çakışmayı** kullan: her bloğu gidebildiği kadar sola ve gidebildiği kadar sağa kaydır ve iki seferde de kapladığı kareleri boya. Hiçbir bloğun ulaşamadığı kareleri çarpıyla işaretle, sonra resim ortaya çıkana kadar satırlarla sütunlar arasında gidip gel.",
  sections: [
    {
      heading: "Nonogram ipuçları nasıl işler",
      blocks: [
        {
          type: "p",
          text: "Nonogram, her satırın yanında ve her sütunun üstünde sayılar olan bir tablodur. Her sayı, o çizgideki boyalı karelerden oluşan bir **bloktur** ve sırayla dizilir. \"3 1\", 3'lük bir blok, sonra en az bir boş kare, sonra 1'lik bir blok demektir. 0, bütün çizginin boş olduğu anlamına gelir. Her çizgiyi ipucuna uyacak şekilde doldurursan piksel bir resim ortaya çıkar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.#.", "#####", "#####", ".###.", "..#.."],
            rowClues: heartRows,
            colClues: heartCols,
          },
          alt: "Kalp gösteren, çözülmüş 5'e 5'lik bir nonogram. Yukarıdan satır ipuçları: 1 1, 5, 5, 3, 1. Soldan sütun ipuçları: 2, 4, 4, 4, 2.",
          caption:
            "Çözülmüş 5×5'lik bir nonogram: ipuçları bir kalbi tarif ediyor. Sonda onu adım adım çözeceğiz.",
        },
        {
          type: "p",
          text: "Bu bulmacalar 1980'lerin sonunda Japonya'da, Non Ishida ve ondan bağımsız olarak bulmaca yazarı Tetsuya Nishio tarafından icat edildi. Nonogram adı \"Non\" ile \"diyagram\"dan gelir; griddler, hanjie, sayılarla boyama ya da picross adlarıyla da karşına çıkabilir.",
        },
      ],
    },
    {
      heading: "1. teknik: Tam dolan çizgiler",
      blocks: [
        {
          type: "p",
          text: "İpucundaki sayıları topla ve her iki blok arasına bir boşluk ekle. Toplam çizginin uzunluğuna eşitse sığdırmanın tek bir yolu vardır ve bütün çizgiyi bir anda doldurabilirsin. Çizgi uzunluğuna eşit bir ipucu (5 karelik bir satırda 5 gibi) en basit durumdur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["++++*+++++"],
            rowClues: ["4 5"],
          },
          alt: "İpucu 4 5 olan 10 karelik bir satır: ilk dört kare boyalı, beşinci kare çarpılı ve son beş kare boyalı.",
          caption:
            "4 + 1 boşluk + 5 = 10, yani 10 karelik bu satır hemen belli.",
        },
      ],
    },
    {
      heading: "2. teknik: Çakışma (basit kutular)",
      blocks: [
        {
          type: "p",
          text: "Nonogramlardaki en işe yarar hile budur. Bir bloğu bir uca gidebildiği kadar it, sonra diğer uca gidebildiği kadar. **İki seferde de** kaplanan her kare, blok gerçekte nerede olursa olsun boyalı olmak zorundadır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaaaaaa...", "...aaaaaaa", "...++++..."],
            rowClues: ["sol", "sağ", "7"],
          },
          alt: "10 karelik üç satır. İlki sola itilmiş 7'lik bir bloğu, ikincisi aynı bloğun sağa itilmiş halini, üçüncüsü ise iki seferde de kaplanan ortadaki 4 karenin boyandığını gösteriyor.",
          caption:
            "10 karelik bir satırda 7: sola da itsen sağa da itsen her zaman ortadaki 4 kareyi kaplar.",
        },
        {
          type: "p",
          text: "Saymanın hızlı yolu: çakışma, ipucu eksi artan boş alandır. Burada 10 − 7 = 3 boş kare kalıyor, yani 7 − 3 = 4 kare kesin. Çizgisinin yarısından büyük her blok, boş bir çizgide sana bir şey verir.",
        },
        {
          type: "p",
          text: "Birden fazla blokla da işler. Hepsini aralarında birer boşlukla sola, sonra hepsini sağa yığ ve her bloğu kendisiyle karşılaştır:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaa.aaaa..", "..aaa.aaaa", "..+...++.."],
            rowClues: ["sol", "sağ", "3 4"],
          },
          alt: "10 karelik üç satır. 3'lük ve 4'lük bloklar önce sola, sonra sağa yığılmış. Sonuçta 3. kare (iki seferde de 3'ün kapladığı) ile 7. ve 8. kareler (iki seferde de 4'ün kapladığı) boyalı.",
          caption:
            "10 karelik bir satırda 3 4 ipucu: 3 her zaman 3. kareyi, 4 her zaman 7. ve 8. kareleri kaplar.",
        },
        {
          type: "tip",
          text: "Bir bloğu yalnızca **kendisiyle** karşılaştır. Sağa itilen 3'ün sola itilen 4 ile çakıştığı yerde hiçbir şey kanıtlanmaz, çünkü bunlar farklı bloklardır.",
        },
      ],
    },
    {
      heading: "3. teknik: Hiçbir bloğun ulaşamadığı kareleri çarpıla",
      blocks: [
        {
          type: "p",
          text: "Bir çizgide bazı kareler boyandıktan sonra bloklar o kadar serbest kayamaz. Her bloğun hâlâ nereye kadar ulaşabileceğini bul; bütün blokların erişiminin dışında kalan her kare boş olmak zorundadır, yani onu çarpıyla işaretle (buna bazen **basit boşluklar** denir).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*...#...**"],
            rowClues: ["4"],
          },
          alt: "İpucu 4 olan 10 karelik bir satır. 5. kare zaten boyalı. 1. kare ile 9. ve 10. kareler çarpılı; 5. karenin iki yanındaki dörder kare hâlâ açık.",
          caption:
            "Tek 4, boyalı kareyi içermek zorunda, yani onun iki yanına en fazla 3 kare uzanır. 1., 9. ve 10. kareler elendi.",
        },
      ],
    },
    {
      heading: "4. teknik: Kenardan zorlama",
      blocks: [
        {
          type: "p",
          text: "Tablonun kenarındaki (ya da çarpılı bir karenin hemen yanındaki) boyalı bir kare ancak **ilk bloğun başlangıcı** olabilir. Yani bütün blok belli olur ve ondan sonraki kare boş olmak zorundadır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["#++*......"],
            rowClues: ["3 2"],
          },
          alt: "İpucu 3 2 olan 10 karelik bir satır. İlk kare boyalı, bu yüzden 3'ü tamamlamak için 2. ve 3. kareler boyanmış, 4. kare çarpılmış.",
          caption:
            "İlk kare boyalı, yani 3 oradan başlamak zorunda: iki kare daha boya ve sonrakini çarpıla.",
        },
        {
          type: "p",
          text: "Kenara yakın boyalı bir kare de benzer şekilde işler. İlk ipucu 3 olan bir satırda ikinci karenin boyalı olması, 3'ün üçüncü kareyi de kaplaması gerektiği anlamına gelir, çünkü blok kenardan daha solda başlayamaz.",
        },
      ],
    },
    {
      heading: "5. teknik: Biten bloklar ve biten çizgiler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tamamlanmış bir bloğun iki yanına çarpı konur.** Bir blok zaten ipucu kadar uzunsa, hemen öncesindeki ve sonrasındaki kareler boş olmak zorundadır.",
            "**Biten bir çizgi çarpılanır.** Bir çizginin bütün blokları çizildiğinde içindeki diğer bütün kareler boştur. GameLake'te **Oto ✕**'i açarsan oyun onları senin için çarpılar.",
            "**0 bütün çizgiyi temizler.** Her kareyi çarpıla.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**#**##***"],
            rowClues: ["1 2"],
          },
          alt: "İpucu 1 2 olan 10 karelik bir satır. 1 ve 2 zaten boyalı, bu yüzden diğer bütün kareler çarpılı.",
          caption:
            "1 de 2 de çizildi, yani satırın geri kalanı boş.",
        },
        {
          type: "p",
          text: "Çarpılar da boyalı kareler kadar önemlidir. Her çarpı bir bloğun kayabileceği alanı kısaltır ve bu, onu kesen çizgiler için doğrudan çakışma ve erişim tekniklerine geri döner.",
        },
      ],
    },
    {
      heading: "Hepsini birleştir: 5×5'lik bir kalbi çöz",
      blocks: [
        {
          type: "p",
          text: "İşte en baştaki kalp; satırlarla sütunlar arasında gidip gelerek yalnızca yukarıdaki tekniklerle çözüldü:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: [".....", "+++++", "+++++", "..+..", "....."],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [1, 2, 3],
              },
              alt: "1. adım: 2. ve 3. satırlar tamamen boyalı, 4. satırın orta karesi boyalı.",
              caption:
                "1. Satırlar: iki 5 kendi satırlarını dolduruyor, 3'ün çakışması da 4. satırın orta karesini veriyor.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["*...*", "#####", "#####", "*+#+*", "*...*"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [0, 1, 3, 4],
              },
              alt: "2. adım: dış sütunlar tamamlandı, bu yüzden diğer kareleri çarpılı. 2. ve 4. sütunlardaki 4'ler 4. satırı dolduruyor.",
              caption:
                "2. Sütunlar: dıştaki 2'ler bitti, kalanı çarpıla. 2. ve 4. sütunlardaki 4'ler 4. satırı kaplamak zorunda.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x+*+x", "#####", "#####", "x###x", "x...x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [0],
              },
              alt: "3. adım: en üst satırda iki uç çarpılıyken 1 1, ortada bir boşlukla 2. ve 4. karelere gitmek zorunda.",
              caption:
                "3. Satırlar: en üst satırda 1 1 için yalnızca üç kare kaldı, yani boyalı, boşluk, boyalı olmak zorunda.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x#x#x", "#####", "#####", "x###x", "x*+*x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [1, 2, 3],
              },
              alt: "4. adım: ortadaki sütunun 4'ü en alt satıra ulaşmak zorunda, 2. ve 4. sütunların en alt kareleri çarpılı. Kalp tamamlandı.",
              caption:
                "4. Sütunlar: ortadaki 4 en alt satıra ulaşmak zorunda; 2. ve 4. sütunlar bitti. Çözüldü!",
            },
          ],
        },
      ],
    },
    {
      heading: "GameLake'te nonogram çözmek",
      blocks: [
        {
          type: "p",
          text: "GameLake'teki her nonogram, yalnızca bu rehberdeki türden akıl yürütmeyle, **her seferinde tek bir çizgiyle** ulaşılabilen tek bir cevabı olduğundan emin olmak için bir çözücüyle kontrol edildi; yani asla tahmin etmen gerekmez. **Kolay** (5×5 ile 8×8), **Orta** (10×10), **Zor** (15×15) ya da 10×10'luk **Günlük** resmi seç.",
        },
        {
          type: "ul",
          items: [
            "Boyamak için bir kareye dokun ya da birkaç kare boyamak için bir çizgi boyunca sürükle. Kareleri çarpılamak için ✕'e geç ya da basılı tut.",
            "Kolay, Orta ve Günlük yanlış bir kareyi hemen gösterir; Orta ve Günlük'te üç canın var. Zor, resim doğru olana kadar hiçbir şeyi kontrol etmez, bu yüzden takip için çarpıları kullan.",
            "Takıldın mı? **Öğret**, çözebileceğin sıradaki kareleri işaretler ve nedenini yukarıdaki terimlerle söyler: tam dolan bir çizgi, çakışma (10 karelik satırda bir 7 için: \"nereden başlarsa başlasın ortadaki 4 kare boyalı olmalı\"), hiçbir bloğun ulaşamadığı kareler, yalnızca tek bir yere gidebilen bir blok ya da çarpılanacak biten bir çizgi.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Nonogram nasıl çözülür?",
      "Her seferinde tek bir çizgiyle çalış. İpuçları tam uzunluğa eşit olan çizgileri doldur, büyük ipuçlarında çakışma hilesini kullan, hiçbir bloğun ulaşamadığı kareleri çarpıla ve satırlarla sütunlar arasında gidip gelmeye devam et.",
    ],
    [
      "Nonograma nereden başlamalıyım?",
      "En büyük ipuçlarından ve tam dolan çizgilerden; örneğin 5 karelik bir satırda 5 ya da 10 karelik bir satırda 4 5. Bunlar boş bir tabloda sana kare verir.",
    ],
    [
      "Nonogramda tahmin etmek gerekir mi?",
      "İyi yapılmış bir bulmacada hayır. GameLake'teki her nonogram, her seferinde tek bir çizgiyle mantıkla çözülebilir ve tek bir cevabı vardır.",
    ],
    [
      "Nonogramda 0 ne anlama gelir?",
      "O çizgide hiç boyalı kare olmadığı; yani içindeki her kareyi çarpılayabilirsin.",
    ],
    [
      "Nonogramın başka adları nelerdir?",
      "Griddler, hanjie, sayılarla boyama ve picross, aynı tür resimli mantık bulmacasının diğer adlarıdır.",
    ],
    [
      "Nonogramı kim icat etti?",
      "Non Ishida ve Tetsuya Nishio, birbirinden bağımsız olarak, 1980'lerin sonunda Japonya'da. Ad \"Non\" ve \"diyagram\" sözcüklerinden gelir.",
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "best-starting-words",
  ],
};

export default article;
