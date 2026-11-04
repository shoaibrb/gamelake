import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "castling-en-passant-stalemate",
  slug: "rok-gecerken-alma-ve-pat",
  game: "chess",
  title: "Rok, Geçerken Alma ve Pat Nedir? Satranç Kuralları",
  seoTitle: "Rok Nedir? Geçerken Alma ve Pat Kuralı | GameLake",
  description:
    "Yeni başlayanların en çok tartıştığı üç satranç kuralı: rok nasıl ve ne zaman yapılır, geçerken alma nasıl işler ve pat neden beraberliktir.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "**Rok**, şahını bir kaleye doğru iki kare götürür; kale de şahın üzerinden geçtiği kareye atlar. **Geçerken alma**, iki kare ilerleyip piyonunun yanına gelen rakip piyonu, sanki yalnızca bir kare ilerlemiş gibi almanı sağlar. **Pat**, sırası gelen oyuncunun şah altında olmadığı ama yapabileceği geçerli bir hamlesi de olmadığı durumdur: oyun berabere biter.",
  sections: [
    {
      heading: "Rok nedir?",
      blocks: [
        {
          type: "p",
          text: "Rok, satrançta aynı anda iki taşı oynattığın tek hamledir: şahını ve kalelerinden birini. Tek sırada iki faydalı iş görür: şahı piyonlarının arkasına saklar ve bir kaleyi merkeze yaklaştırır.",
        },
        {
          type: "h3",
          text: "Rok nasıl yapılır",
        },
        {
          type: "ul",
          items: [
            "**Kısa rok (şah kanadı):** şah h kalesine doğru iki kare gider (Beyaz için e1'den g1'e), kale de onun yanındaki kareye atlar (h1'den f1'e). **O-O** diye yazılır.",
            "**Uzun rok (vezir kanadı):** şah a kalesine doğru iki kare gider (e1'den c1'e), kale de d1'e atlar. **O-O-O** diye yazılır.",
          ],
        },
        {
          type: "p",
          text: "Siyah da sekizinci sırada aynı şekilde rok yapar: şah g8'e ya da c8'e, kale f8'e ya da d8'e gider. Turnuva oyunlarında önce şahı, sonra kaleyi tek elle oynatırsın.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Ke1", "Rh1"],
                ranks: [1],
              },
              alt: "Rok öncesi Beyaz'ın birinci sırası: a1'de kale, e1'de şah, h1'de kale; aralarındaki kareler boş.",
              caption:
                "Önce: şah e1'de, kaleler a1 ve h1'de, arada hiçbir şey yok.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Kg1", "Rf1"],
                ranks: [1],
                highlight: ["e1", "h1"],
              },
              alt: "Kısa roktan sonra Beyaz'ın birinci sırası: şah g1'de, kale f1'de, diğer kale hâlâ a1'de. Şahın ve kalenin başlangıç kareleri e1 ve h1 işaretli.",
              caption:
                "Kısa roktan (O-O) sonra: şah e1'den g1'e, kale h1'den f1'e. Başlangıç kareleri işaretli.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Kc1", "Rd1", "Rh1"],
                ranks: [1],
                highlight: ["a1", "e1"],
              },
              alt: "Uzun roktan sonra Beyaz'ın birinci sırası: şah c1'de, kale d1'de, diğer kale hâlâ h1'de. Başlangıç kareleri a1 ve e1 işaretli.",
              caption:
                "Uzun roktan (O-O-O) sonra: şah e1'den c1'e, kale a1'den d1'e.",
            },
          ],
        },
        {
          type: "h3",
          text: "Ne zaman rok yapamazsın",
        },
        {
          type: "p",
          text: "Ancak şunların **hepsi** doğruysa rok yapabilirsin:",
        },
        {
          type: "ol",
          items: [
            "Şahın bu oyunda **hiç oynamamış** olmalı.",
            "Rok yapacağın kale **hiç oynamamış** olmalı.",
            "Şah ile o kale arasında **hiç taş olmamalı**.",
            "Şahın şu anda **şah altında olmamalı**.",
            "Şah, rakip bir taşın saldırdığı bir kareden **geçmemeli**.",
            "Şah, hamlenin sonunda **şah altında kalmamalı**.",
          ],
        },
        {
          type: "p",
          text: "İnsanların çoğu zaman yasak sandığı ama yasak olmayan bazı şeyler: **kale** saldırı altında olabilir ve uzun rokta kale saldırı altındaki bir kareden (b1 ya da b8) geçebilir, çünkü yalnızca şahın yolu önemlidir. Daha önce şah altında kaldıysan ama şahı oynatmadan kurtulduysan, sonra yine rok yapabilirsin.",
        },
      ],
    },
    {
      heading: "Geçerken alma nedir?",
      blocks: [
        {
          type: "p",
          text: "Geçerken alma, Fransızca adıyla \"en passant\", yani \"geçerken\". Piyonun ilk hamlede iki kare gidebilmesi yüzünden vardır. Bu kural olmasaydı bir piyon, yalnızca bir kare ilerleseydi onu alabilecek olan bir rakip piyonun yanından sessizce geçip gidebilirdi.",
        },
        {
          type: "p",
          text: "Kural şu: Bir rakip piyon başlangıç karesinden **iki kare** ilerleyip piyonunun **hemen yanına** gelirse, senin piyonun onu **sanki yalnızca bir kare ilerlemiş gibi** alabilir: rakip piyonun atladığı kareye çapraz gidersin ve rakip piyon tahtadan kaldırılır.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe5", "pd5"],
            files: "abcdefgh",
            ranks: [4, 5, 6, 7],
            arrows: [["d7", "d5"]],
            dots: ["d6"],
            captures: ["d5"],
          },
          alt: "Siyahın piyonu az önce d7'den d5'e gidip Beyaz'ın e5'teki piyonunun yanına geldi. Beyaz, e5 piyonunu d6'ya götürerek geçerken alabilir ve d5'teki siyah piyon kaldırılır.",
          caption:
            "Siyah az önce d7'den d5'e oynadı. Beyaz'ın e5 piyonu d6'ya (nokta) giderek onu geçerken alabilir; d5 piyonu (halkalı) kaldırılır.",
        },
        {
          type: "ul",
          items: [
            "Geçerken yalnızca **piyonlar** alabilir ve bu şekilde yalnızca **piyonlar** alınabilir.",
            "Bunun mümkün olması için piyonunun **beşinci sırasında** olması gerekir (Beyaz için 5. sıra, Siyah için 4. sıra).",
            "Bunu **hemen**, bir sonraki hamlende yapmalısın. Başka bir şey oynarsan fırsat kaçar.",
            "İsteğe bağlıdır; ancak tek geçerli hamlen buysa, her hamle gibi onu da oynamak zorundasın.",
          ],
        },
      ],
    },
    {
      heading: "Pat nedir?",
      blocks: [
        {
          type: "p",
          text: "Pat, sırası gelen oyuncunun **hiç geçerli hamlesi olmadığında** ama şahının **şah altında olmadığında** gerçekleşir. Oyun hemen **berabere** biter. Bir oyuncunun ne kadar çok taşı olursa olsun, hiçbir taraf kazanmaz.",
        },
        {
          type: "p",
          text: "Bu, rahatça kazanmakta olan pek çok yeni başlayanı yakalar: rakibin bütün taşlarını alırlar, sonra yalnız kalan şahı yanlışlıkla gidecek yeri olmayan bir durumda bırakırlar. İşte klasik örnek:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["kh8", "Qg6", "Kf6"],
            files: "defgh",
            ranks: [5, 6, 7, 8],
            highlight: ["g6"],
          },
          alt: "Siyah şah h8'de, beyaz vezir g6'da, beyaz şah f6'da. Sıra Siyah'ta. Siyah şah şah altında değil, ama g8, g7 ve h7'nin hepsi saldırı altında, bu yüzden Siyah'ın geçerli hamlesi yok: pat.",
          caption:
            "Sıra Siyah'ta: h8'deki şah şah altında değil, ama g8, g7 ve h7'nin hepsi kontrol ediliyor. Geçerli hamle yok, yani pat ve beraberlik. Vg6 yerine Vg7 oynansaydı şah mat olurdu.",
        },
        {
          type: "table",
          head: ["", "Şah altında mı?", "Geçerli hamle var mı?", "Sonuç"],
          rows: [
            ["Şah", "Evet", "Evet", "Oyun devam eder; şahtan kurtulmak zorundasın"],
            ["Şah mat", "Evet", "Hayır", "Saldıran taraf kazanır"],
            ["Pat", "Hayır", "Hayır", "Beraberlik"],
          ],
        },
        {
          type: "tip",
          text: "Çok öndeyken her hamleden önce sor: \"Bundan sonra rakibimin geçerli bir hamlesi var mı?\" Cevap hayırsa ve şahı şah altında değilse, başka bir hamle bul.",
        },
      ],
    },
    {
      heading: "Satrançta oyunun berabere bittiği diğer durumlar",
      blocks: [
        {
          type: "p",
          text: "Pat, beraberlik yollarından yalnızca biridir. Karşılaşacağın diğerleri:",
        },
        {
          type: "ul",
          items: [
            "**Üç kez tekrar:** aynı pozisyon, sıra aynı oyuncudayken üç kez oluşur.",
            "**50 hamle kuralı:** hiç taş alınmadan ve hiç piyon oynanmadan her oyuncunun 50'şer hamle yapması.",
            "**Yetersiz taş:** iki taraf da asla mat edemez; örneğin şaha karşı şah ya da şah ve file karşı şah.",
            "**Anlaşma:** iki oyuncu da beraberlikte anlaşır.",
          ],
        },
        {
          type: "p",
          text: "GameLake'teki satranç, rok, geçerken alma ve piyon terfisi dahil bu kuralların hepsini uygular; böylece onları Hops'a karşı ya da bir arkadaşınla çalışabilirsin. Taşların kendisinde yeni misin? [Satranç taşları nasıl hareket eder](/tr/rehberler/satranc-taslari-nasil-hareket-eder/) rehberiyle başla.",
        },
      ],
    },
  ],
  faq: [
    [
      "Şah altındayken rok yapılır mı?",
      "Hayır. Şahın şah altındayken rok yapamazsın ve şah saldırı altındaki bir kareden geçemez ya da oraya inemez. Şahı oynatmadan şahtan kurtulduysan sonra rok yapabilirsin.",
    ],
    [
      "Kale saldırı altındayken rok yapılır mı?",
      "Evet. Yalnızca şahın başlangıç karesi, üzerinden geçtiği kare ve indiği kare güvenli olmalıdır.",
    ],
    [
      "Geçerken almak zorunlu mu?",
      "Hayır, isteğe bağlıdır ve yalnızca rakip piyonun iki kare ilerlemesinden hemen sonraki hamlede yapılabilir. Ancak tek geçerli hamlen buysa zorunlu hale gelir.",
    ],
    [
      "Pat galibiyet mi beraberlik mi?",
      "Beraberlik. Sırası gelen oyuncunun hiç geçerli hamlesi yoksa ve şah altında değilse, diğer tarafın çok daha fazla taşı olsa bile oyun berabere biter.",
    ],
    [
      "Şah mat ile pat arasındaki fark nedir?",
      "Şah matta şah, şah altındadır ve kaçamaz, bu yüzden saldıran kazanır. Patta şah, şah altında değildir ama oyuncunun geçerli hamlesi yoktur, bu yüzden oyun berabere biter.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "how-to-set-up-a-chess-board",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
