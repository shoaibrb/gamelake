import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "fruit-merge-fruit-order",
  "slug": "karpuz-oyunu-meyve-sirasi",
  "game": "fruitmerge",
  "title": "Karpuz Oyunu Meyve Sırası: 11 Meyvenin Tamamı",
  "seoTitle": "Karpuz Oyunu Meyve Sırası: 11 Meyve | GameLake",
  "description": "Karpuz oyununda kirazdan karpuza meyve sırası, her birleşmenin puanı ve kasaya hangi meyvelerin düşebildiği.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "GameLake'in karpuz oyununda küçükten büyüğe meyve sırası şöyle: **kiraz, çilek, üzüm, limon, portakal, elma, armut, şeftali, ananas, kavun ve karpuz**. Aynı iki meyve bir sonrakine dönüşür. Yalnızca ilk beşini (kirazdan portakala) bırakırsın; daha büyükler hep birleşmeyle gelir.",
  "sections": [
    {
      "heading": "11 meyvenin sırası",
      "blocks": [
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Kirazdan karpuza 1'den 11'e numaralı on bir meyve.",
          "caption": "1 kiraz → 11 karpuz."
        },
        {
          "type": "table",
          "head": [
            "#",
            "Meyve",
            "Yapınca kazanılan puan"
          ],
          "rows": [
            [
              "1",
              "Kiraz",
              "1 (bırakılır)"
            ],
            [
              "2",
              "Çilek",
              "3"
            ],
            [
              "3",
              "Üzüm",
              "6"
            ],
            [
              "4",
              "Limon",
              "10"
            ],
            [
              "5",
              "Portakal",
              "15"
            ],
            [
              "6",
              "Elma",
              "21"
            ],
            [
              "7",
              "Armut",
              "28"
            ],
            [
              "8",
              "Şeftali",
              "36"
            ],
            [
              "9",
              "Ananas",
              "45"
            ],
            [
              "10",
              "Kavun",
              "55"
            ],
            [
              "11",
              "Karpuz",
              "66"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Kasaya hangi meyveler düşer?",
      "blocks": [
        {
          "type": "p",
          "text": "Bıraktığın meyve her zaman **en küçük beş meyveden** biridir: kiraz, çilek, üzüm, limon ya da portakal (küçükler daha sık gelir). Elma ve üstündekiler yalnızca birleşmeyle ortaya çıkar."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain",
            "from": 0,
            "to": 4
          },
          "alt": "Bırakabileceğin beş meyve: kiraz, çilek, üzüm, limon ve portakal.",
          "caption": "Düşebilen beş meyve."
        }
      ]
    },
    {
      "heading": "Bir karpuz kaç birleşme eder?",
      "blocks": [
        {
          "type": "p",
          "text": "Her meyve bir öncekinin iki tanesidir; yani bir karpuz **2 kavun**, 4 ananas, 8 şeftali… **1.024 kiraz** eder. [Karpuz yapma taktiklerinin](/tr/rehberler/karpuz-oyunu-taktikleri/) hepsi bu yüzden düzenli bir sıra kurmakla ilgili."
        }
      ]
    },
    {
      "heading": "Farklı sürümler, farklı meyveler",
      "blocks": [
        {
          "type": "p",
          "text": "Fikir bir Çin tarayıcı oyunundan çıktı ve Japon **Suika Game** adıyla ünlendi; onun sırasında GameLake'teki limon ve portakalın yerinde bir dekopon (bir narenciye) ve bir trabzon hurması var. Kural her sürümde aynı: aynı iki meyve bir üsttekini yapar. GameLake'in ücretsiz sürümünü, [Karpuz Oyunu](/tr/oyunlar/karpuz-oyunu/)'nu oyna."
        }
      ]
    }
  ],
  "faq": [
    [
      "Şeftaliden sonra ne gelir?",
      "Ananas, sonra kavun, sonra karpuz."
    ],
    [
      "Karpuz oyunundaki en büyük meyve hangisi?",
      "11 numaralı karpuz. Birbirine değen iki karpuz büyümek yerine patlayıp kasadan çıkar."
    ],
    [
      "Hangi meyveleri bırakabilirsin?",
      "Yalnızca kiraz, çilek, üzüm, limon ve portakal."
    ]
  ],
  "related": [
    "watermelon-game-tips",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
