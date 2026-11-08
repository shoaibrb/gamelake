import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "tressette-nasil-kazanilir",
  "source": "tressette-strategy",
  "game": "tressette",
  "title": "Tressette'te Nasıl Kazanılır: Strateji İpuçları",
  "seoTitle": "Tressette'te Nasıl Kazanılır: 7 Strateji İpucu | GameLake",
  "description": "Tressette'te kazanmanın yolu: yalnızca yenilmez kartlarla aç, son el için kart sakla, eşine puan aktar, takımları say ve busso, striscio, volo işaretlerini öğren.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Tressette'te kazanmak için As'ları, Üçlü'leri ve İkili'leri al, son el için sağlam bir kart sakla.** Yalnızca rakiplerin yenemeyeceği kartlarla aç, deste durduğu sürece zayıf kartlarından kurtul, deste bitince oynanmış takımları say. Eşinle oynuyorsan onun kazanan ellerine puan ekle ve asla eli üstüne alma.",
  "sections": [
    {
      "heading": "1. Kimsenin yenemeyeceği kartla aç",
      "blocks": [
        {
          "type": "p",
          "text": "Üçlü kendi takımında her kartı yener; bu yüzden **Üçlü oynandıktan sonra o takımın en iyi kartı İkili olur**, Üçlü ve İkili de gidince As. Kartı bir **hâkim kart** olduğunda aç (takımında dışarıda daha yüksek kart kalmamışken): eli alırsın ve açma sırası sende kalır."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "oynandı"
              },
              {
                "code": "2s",
                "ring": "lime",
                "tag": "hâkim"
              },
              {
                "code": "1s"
              },
              {
                "code": "10s"
              }
            ],
            "note": "Kılıç Üçlü'sü oynandıktan sonra kalan en iyi kılıç İkili'dir"
          },
          "alt": "Kılıç Üçlü'sü oynandı, yani kılıç İkili'si artık kalan en iyi kılıçtır.",
          "caption": "Üçlü'den sonra takımın hâkim kartı İkili'dir."
        }
      ]
    },
    {
      "heading": "2. Erkenden yalnız As açma",
      "blocks": [
        {
          "type": "p",
          "text": "As tam bir puan eder ama güç olarak yalnızca **üçüncü** sıradadır. Takımının Üçlü'sü ve İkili'si hâlâ dışarıdaysa bir rakip onu alabilir. As'ı daha yüksek kartlar oynanana kadar sakla ya da yenilmeyeceğinden emin olduğunda aç."
        }
      ]
    },
    {
      "heading": "3. Desteden yararlan: zayıf kartları erken at",
      "blocks": [
        {
          "type": "p",
          "text": "İki kişiyle **deste durduğu sürece istediğin kartı oynayabilirsin**. Bunu en zayıf kartlarından (kısa takımlardaki 4, 5 ve 6'lar) kurtulmak ve **Üçlü'leri, İkili'leri ve As'ları** önemli eller için saklamak için kullan. Ucuz bir kartla ele kazanmak sana ilk çekme hakkını da verir."
        }
      ]
    },
    {
      "heading": "4. Son el için kart sakla",
      "blocks": [
        {
          "type": "p",
          "text": "Son el **tam bir puan** eder, bir As kadar. Sağlam bir kartı (hâkim bir kartı ya da bir Üçlü'yü) puansız bir ele harcamak yerine en sona sakla."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3d",
                "ring": "lime",
                "tag": "sakla"
              },
              {
                "code": "4b"
              },
              {
                "code": "6c"
              }
            ],
            "note": "Son el için sağlam bir kart sakla: bütün bir puan eder"
          },
          "alt": "Son el için elde tutulan altın Üçlü'sü; yanında atılacak bir 4 ve bir 6.",
          "caption": "Son el için sağlam bir kart sakla."
        }
      ]
    },
    {
      "heading": "5. Eşine yardım et",
      "blocks": [
        {
          "type": "p",
          "text": "Eşli oyunda eşinin zaten aldığı bir **eli üstüne alma**. Bunun yerine **puanlı bir kart ekle**: bir As, Üçlü, İkili ya da resimli kart, onun elinde değil senin elinde olduğundan daha çok değer taşır."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "eş açıyor"
              },
              {
                "code": "5c",
                "tag": "rakip"
              },
              {
                "code": "10c",
                "ring": "lime",
                "tag": "puan ekle"
              },
              {
                "code": "2d"
              }
            ],
            "note": "Eşin eli alıyor: onun eline puanlı bir kart at"
          },
          "alt": "Eşin kupa As'ıyla eli alıyor; sen de kupa Papaz'ını ekliyorsun.",
          "caption": "Eşinin kazanan eline puan ekle."
        }
      ]
    },
    {
      "heading": "6. Deste bitince takımları say",
      "blocks": [
        {
          "type": "p",
          "text": "Deste bitince takıma uymak zorundasın, böylece oyun bir sayma oyununa döner. Her takımda **10 kart** vardır: her takımdan kaçının oynandığını, özellikle de Üçlü'leri, İkili'leri ve As'ları takip et. Kimin hangi takımdan bittiğini bilmek, kimin uyamayacağını ve takımdaki son kartının ne zaman hâkim olduğunu söyler."
        }
      ]
    },
    {
      "heading": "7. Masa işaretleri (busso, striscio, volo)",
      "blocks": [
        {
          "type": "p",
          "text": "Gerçek masada dört oyuncu kart atarken üç işaret kullanabilir. Anlamları bölgeye göre değişir, ama olağan olanlar şunlardır: **busso** (masaya vurmak) \"bu takımdan güçlü kartlarım var, bana aç\" demektir; **striscio** (kartı sürmek) \"bu takımdan daha çok kartım var\"; **volo** (kartı uçurmak) ise \"bu takımdan kartım kalmadı\". GameLake işaret kullanmaz: eşin Hops yalnızca kartlara bakarak oynar, o yüzden say ve sade oyna."
        }
      ]
    }
  ],
  "faq": [
    [
      "Tressette'te nasıl kazanırım?",
      "As'ları, Üçlü'leri ve İkili'leri al, yalnızca hâkim kartlarla aç, deste durduğu sürece zayıf kartlarından kurtul ve bütün bir puan eden son el için sağlam bir kart sakla."
    ],
    [
      "İlk önce As'ımı açmalı mıyım?",
      "O takımın Üçlü'sü ve İkili'si hâlâ dışarıdayken hayır: ikisi de onu yener. As'ı takımında kalan en iyi kart olduğunda aç."
    ],
    [
      "Tressette'te hâkim kart nedir?",
      "Bir takımda kalan en iyi kart: örneğin Üçlü oynandıktan sonra İkili. Onu açmak eli kazandırır."
    ],
    [
      "Tressette'te eşime nasıl yardım ederim?",
      "Zaten aldığı bir eli üstüne alma, ona puanlı bir kart ekle ve en iyi kartlarını hâlâ açık olan eller için sakla."
    ],
    [
      "Tressette'te busso, striscio ve volo ne demek?",
      "Gerçek masada eşler arasındaki işaretlerdir: busso (vurmak) genelde o takımdan güçlü kartın olduğunu, striscio (sürmek) daha çok kartın olduğunu, volo (uçurmak) ise kartının kalmadığını anlatır. Bölgeye göre değişirler ve GameLake'te kullanılmazlar."
    ]
  ],
  "related": [
    "tressette-rules",
    "how-to-play-tressette"
  ]
};

export default article;
