import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "briscola-nasil-oynanir",
  "source": "how-to-play-briscola",
  "game": "briscola",
  "title": "Briscola Nasıl Oynanır: Dağıtım ve İlk Eller",
  "seoTitle": "Briscola Nasıl Oynanır: Dağıtım ve İlk Eller | GameLake",
  "description": "Briscola adım adım nasıl oynanır: kaç kart dağıtılır, koz ne işe yarar, ilk hangi kartı oynamalı ve çevrimiçi ya da eşle nasıl oynanır.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Briscola'da 40 kartlık desteden 3 kart alırsın ve her elde bir kart oynarsın.** Açılan bir kart koz takımını belirler. Açılan takımın en yüksek kartı eli alır; ama biri koz oynarsa o kazanır. Eli alan iki kartı toplar, ilk o çeker ve yeni eli açar. **Kazanmak için 120 puanın 61'ini topla**: As 11, Üçlü 10 puandır.",
  "sections": [
    {
      "heading": "Kaç kart dağıtılır?",
      "blocks": [
        {
          "type": "p",
          "text": "40 kartlık İtalyan destesinden **herkese 3 kart**. Her elden sonra önce eli alan, sonra diğerleri çeker; böylece deste bitene kadar elin hep 3 karta tamamlanır. 4 kişiyle 2'ye 2 oynanır ve eşin karşında oturur."
        }
      ]
    },
    {
      "heading": "İlk elleriniz",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Açık duran karta bak: onun takımı **kozdur**.",
            "Eli **sen açıyorsan**, puanı olmayan düşük bir kart oyna ve kozlarını sakla.",
            "**Sen cevap veriyorsan** şunu sor: almaya değer bir şey var mı? Masada As ya da Üçlü varsa küçük bir koz buna değer.",
            "Değeri yoksa **bırak gitsin**: en ucuz kartını at."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "ring": "lime"
              },
              {
                "code": "4b"
              },
              {
                "code": "7s"
              }
            ],
            "trump": "5c",
            "note": "Elin: ucuz 4'lüyle aç, As'ı sakla"
          },
          "alt": "Elde altın As, sopa 4'lü ve kılıç 7'li var; koz kupa 5'li.",
          "caption": "Ucuz 4'lüyle aç: As daha iyi bir ana kadar bekler."
        }
      ]
    },
    {
      "heading": "Eli kim alır?",
      "blocks": [
        {
          "type": "p",
          "text": "İki kart da oynanınca karşılaştırılır: **açılan takımın en yüksek kartı** kazanır, ama **koz her zaman** başka takımları yener. Açılan takımdan kartın yoksa istediğini oynayabilirsin: kazanmak için bir koz ya da ucuza kaybetmek için puansız bir kart."
        }
      ]
    },
    {
      "heading": "Puanları saymak",
      "blocks": [
        {
          "type": "p",
          "text": "Oyun sonunda destende topladıklarını say: **As 11, Üçlü 10, Papaz 4, Atlı 3, Vale 2**. 61 kazandırır. [GameLake'te Briscola](/tr/oyunlar/briscola/) oynarken şimdiye kadar aldığın puanlar hep ekranda görünür."
        }
      ]
    },
    {
      "heading": "Briscola'yı çevrimiçi oynamak",
      "blocks": [
        {
          "type": "p",
          "text": "[GameLake'te Briscola](/tr/oyunlar/briscola/) oynarken Kolay, Orta ya da Zor seviyede Hops'a karşı oynayabilir, ya da bir arkadaşın (2 kişi) veya eşli 4 kişilik oyun için bir **çevrimiçi masa** açabilirsin: davet bağlantısını paylaş, boş koltukları Hops doldurur. Oynamak için bir karta dokun; en iyi kartı ve nedenini görmek için **Bana öğret**'e bas. Ayrıntılar için [kurallara](/tr/rehberler/briscola-kurallari/) bak."
        }
      ]
    },
    {
      "heading": "Sık yapılan hatalar",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "As ya da Üçlü'yü çok erken açmak; bir koz onu alabilir.",
            "Hiçbir değeri olmayan bir el için koz harcamak.",
            "Hangi kozların çıktığını unutmak."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Briscola'da kaç kart dağıtılır?",
      "40 kartlık desteden her oyuncuya 3 kart. Sonraki kart koz olarak destenin altına açık konur."
    ],
    [
      "Briscola'da kim başlar?",
      "Normalde dağıtıcının solundaki oyuncu. Hops'a karşı sen başlarsın; sonrasında her eli alan, bir sonraki eli açar."
    ],
    [
      "Briscola'yı çevrimiçi ücretsiz oynayabilir miyim?",
      "Evet. GameLake'te Briscola'yı Hops'a karşı ya da bir arkadaşınla çevrimiçi masada oynayabilirsin."
    ],
    [
      "Briscola'yı kaç kişi oynar?",
      "İki kişi, ya da ikişerli iki takım halinde dört kişi."
    ],
    [
      "Deste bitince ne olur?",
      "Kimse çekmez ve son üç eli oynarsınız. En son çeken oyuncu açık duran koz kartını alır."
    ]
  ],
  "related": [
    "briscola-rules",
    "briscola-strategy"
  ]
};

export default article;
