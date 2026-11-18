import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-solve-star-battle",
  "slug": "star-battle-nasil-cozulur",
  "game": "starbattle",
  "title": "Star Battle Nasıl Çözülür? Kurallar ve 5 Teknik",
  "seoTitle": "Star Battle Nasıl Çözülür? Kurallar ve İpuçları | GameLake",
  "description": "Star Battle kuralları ve her bulmacayı çözen beş teknik: tekler, değen yıldızlar, sıkıştırma ve satır hilesi, resimlerle.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "related": [
    "logic-puzzles-for-adults",
    "how-to-solve-nonograms",
    "sudoku-when-stuck"
  ],
  "answer": "Star Battle'ı çözmek için **her satıra, her sütuna ve her renkli bölgeye bir yıldız** koy; iki yıldız **birbirine değmesin**, çaprazdan bile. **En küçük bölgeden** başla, bir yıldızın elediği her kareye nokta koy ve **geriye tek boş karesi kalan** grupları ara. Bu iş bittiğinde, bir bölgenin **bütün boş karelerinin engellediği** bir kare bul ve onu noktala.",
  "sections": [
    {
      "heading": "Kurallar",
      "blocks": [
        {
          "type": "p",
          "text": "Star Battle, renkli bölgelere ayrılmış bir ızgaradır. GameLake'te ızgaralar **Kolay**'da 6×6, **Orta**'da 8×8, **Zor**'da 10×10'dur ve bir yıldızı şuralara koyarsın:"
        },
        {
          "type": "ul",
          "items": [
            "her **satıra**,",
            "her **sütuna**,",
            "her **bölgeye** (her renge),",
            "ve hiçbir iki yıldız **birbirine değmemeli**, yan yana da çapraz da."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0",
              "2,2",
              "3,4",
              "4,1",
              "5,3"
            ]
          },
          "alt": "Altı vitray renginde çözülmüş 6×6 Star Battle ızgarası; her satırda, sütunda ve bölgede birer altın yıldız var, hiçbir yıldız birbirine değmiyor.",
          "caption": "Çözülmüş bir 6×6 ızgara: her satır, sütun ve renkte bir yıldız, hiçbiri değmiyor."
        },
        {
          "type": "p",
          "text": "Her bulmacanın tam olarak bir çözümü vardır ve yalnızca mantıkla çözülür; yani asla tahmin etmen gerekmez. Bir kareye bir kez dokunursan **nokta** (burada yıldız yok), iki kez dokunursan **yıldız** olur; sürükleyerek nokta boyayabilirsin."
        }
      ]
    },
    {
      "heading": "1. En küçük bölgeden başla",
      "blocks": [
        {
          "type": "p",
          "text": "Tek kareli bir bölgenin yıldızı mutlaka o karede olur. Bir sırada duran iki ya da üç karelik bir bölge de çok az seçenek bırakır. Her bulmaca küçük bölgelerden açılır."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "ring": [
              "0,5"
            ],
            "focus": "a"
          },
          "alt": "Aynı ızgara; yalnızca sağ üst köşedeki tek kareli bölge aydınlık ve o kare altın bir halkayla çevrili.",
          "caption": "Sağ üstteki bölge tek kare, yani yıldız oraya gider."
        }
      ]
    },
    {
      "heading": "2. Her yıldızın çevresine nokta koy",
      "blocks": [
        {
          "type": "p",
          "text": "Bir yıldızı yerleştirir yerleştirmez **satırını, sütununu, bölgesini ve çevresindeki sekiz kareyi** noktala. Hataların çoğu bu adımdan çıkar, o yüzden her seferinde yap: bir sonraki yıldızı ortaya çıkaran şey bu noktalardır."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,4",
              "1,5",
              "2,5",
              "3,5",
              "4,5",
              "5,5"
            ]
          },
          "alt": "Sağ üst köşede bir yıldız; üst satırın tamamında, sağ sütunun tamamında ve yıldızın yanındaki karelerde noktalar var.",
          "caption": "Bir yıldız kendi satırını, sütununu ve komşularını eler."
        }
      ]
    },
    {
      "heading": "3. Tekleri ara",
      "blocks": [
        {
          "type": "p",
          "text": "Noktalardan sonra bütün satırlara, sütunlara ve bölgelere göz at: biri **yıldızsızsa ve yalnızca bir boş karesi kaldıysa** yıldız oraya gider. Kolay ızgaralarda bulmacanın büyük kısmı, art arda gelen noktalar ve teklerden ibarettir."
        }
      ]
    },
    {
      "heading": "4. Sıkıştırma: her seçeneğin engellediği kareler",
      "blocks": [
        {
          "type": "p",
          "text": "Bir bölgenin (ya da satırın, sütunun) **bütün boş kareleri aynı dış kareye değiyorsa** o kare yıldız olamaz: yıldız hangi kareye girerse girsin ona değerdi. Onu noktala."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,1",
              "1,2",
              "1,3",
              "1,4",
              "1,5",
              "2,0",
              "2,1",
              "2,5",
              "3,0",
              "3,5",
              "4,0",
              "4,5",
              "5,0",
              "5,5"
            ],
            "ring": [
              "4,2"
            ],
            "lines": [
              "c1"
            ]
          },
          "alt": "İkinci sütunun alt yarısında üç boş kare kaldı; beşinci satırda bunların sağındaki kare, üçü de ona değdiği için altın halkayla çevrili.",
          "caption": "2. sütunda üç boş kare var ve hepsi halkalı kareye değiyor, o yüzden ona nokta konur."
        },
        {
          "type": "tip",
          "text": "Sıkıştırmalar en çok uzun, ince bölgelerin yanında ve bir satırın son boş karelerinde çıkar: önce oralara bak."
        }
      ]
    },
    {
      "heading": "5. Satır hilesi: k satırda k bölge",
      "blocks": [
        {
          "type": "p",
          "text": "İki bölge tümüyle **aynı iki satıra** sığıyorsa, o iki satırın yıldızları bu bölgelere ait olmak zorundadır. Yani o satırlardaki diğer bütün kareler nokta olur. Aynısı üç satırda üç bölge için ve sütunlar için de geçerlidir."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbaaaaa",
              "bbbbbada",
              "cbbeeadd",
              "eeeeeeed",
              "ffeeeeeh",
              "gfffeeeh",
              "ggfffffh",
              "gggfffhh"
            ],
            "stars": [
              "2,0"
            ],
            "dots": [
              "0,0",
              "0,3",
              "0,7",
              "1,0",
              "1,1",
              "1,7",
              "2,1",
              "2,2",
              "2,3",
              "2,4",
              "2,5",
              "2,6",
              "2,7",
              "3,0",
              "3,1",
              "3,6",
              "4,0",
              "4,6",
              "5,0",
              "6,0",
              "6,2",
              "7,0"
            ],
            "ring": [
              "1,6"
            ],
            "focus": "ab",
            "lines": [
              "r0",
              "r1"
            ]
          },
          "alt": "İki bölgenin yalnızca üstteki iki satırda yer aldığı 8×8 ızgara; bu satırlar aydınlık ve ikinci satırdaki başka bir bölgenin karesi halkayla çevrili.",
          "caption": "a ve b bölgeleri yalnızca üstteki iki satıra ulaşıyor, bu yüzden başka bölgeye ait halkalı kare noktadır."
        },
        {
          "type": "p",
          "text": "**Orta** ve **Zor** ızgaraların çoğunu açan teknik budur. Bir kenara yakın bölgelerin boş satırlarını say; sayı tutunca kalanları noktala."
        }
      ]
    },
    {
      "heading": "Takıldın mı? Öğret'i kullan",
      "blocks": [
        {
          "type": "p",
          "text": "[Star Battle](/tr/oyunlar/star-battle/) içinde Hops bir sonraki mantıklı adımı gösterebilir: **Öğret**'e dokun, kareler nedenle birlikte aydınlansın (bir tek, bir sıkıştırma ya da satır hilesi). Her gün yeni bir **Günlük** ızgara da var."
        }
      ]
    }
  ],
  "faq": [
    [
      "Star Battle'da her satıra kaç yıldız konur?",
      "GameLake ızgaralarında her satıra, sütuna ve bölgeye bir yıldız. Daha büyük yarışma ızgaralarında (10×10 ve üstü) çoğu zaman aynı kurallarla her satıra, sütuna ve bölgeye iki yıldız konur."
    ],
    [
      "Yıldızlar çaprazdan değebilir mi?",
      "Hayır. İki yıldız hiçbir yönde yan yana olamaz, çaprazlar da dahil."
    ],
    [
      "Hiç tahmin yürütmek gerekir mi?",
      "Hayır. Her bulmacanın yalnızca mantıkla ulaşılan tek bir çözümü vardır: tekler, yıldız çevresindeki noktalar, sıkıştırmalar ve satır hilesi."
    ],
    [
      "En zor Star Battle boyutu hangisi?",
      "GameLake'te Zor, on bölgeli 10×10'dur. Daha büyük ızgaralarda satır hilesini aynı anda üç ya da dört bölgeyle uygulaman gerekir."
    ]
  ]
};

export default article;
