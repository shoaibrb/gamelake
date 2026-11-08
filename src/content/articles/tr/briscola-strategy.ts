import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "briscola-nasil-kazanilir",
  "source": "briscola-strategy",
  "game": "briscola",
  "title": "Briscola Nasıl Kazanılır: Strateji İpuçları",
  "seoTitle": "Briscola Nasıl Kazanılır: 6 Strateji İpucu | GameLake",
  "description": "Briscola'da kazanmanın yolu: düşük kartla aç, kozları As ve Üçlü'ye sakla, alınan puanları say, eşine yardım et ve son elleri dikkatli oyna.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Briscola'da kazanmak için As'larını, Üçlülerini ve kozlarını küçük ellere harcama: As ya da Üçlü almak için küçük bir koz kullan, puanı olmayan ucuz kartlarla aç.** Çıkan As ve Üçlüleri say, son kozlarını sona sakla. Eşli oyunda, eşin eli alıyorsa ona puan aktar.",
  "sections": [
    {
      "heading": "1. Küçük kartla aç",
      "blocks": [
        {
          "type": "p",
          "text": "Eli açarken **puanı olmayan** ve koz olmayan bir kart oyna (2, 4, 5, 6 ya da 7). Rakip alırsa neredeyse hiçbir şey kazanmaz; ucuza cevap vermek zorunda kalırsa güçlü kartların sonraya kalır."
        }
      ]
    },
    {
      "heading": "2. Büyük ganimet için küçük koz kullan",
      "blocks": [
        {
          "type": "p",
          "text": "İçinde **As (11) ya da Üçlü (10)** olan bir el küçük bir kozu hak eder. İçinde en fazla Papaz olan bir el için koz harcamaya nadiren değer."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "açar"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "alır"
              }
            ],
            "trump": "7d",
            "note": "Küçük bir koz, başka takımın As'ını yener"
          },
          "alt": "Açılan kupa As'ı, koz olan altın 2'liyle alınıyor.",
          "caption": "Koz 2'li 11 puan kazandırır: harika bir takas."
        }
      ]
    },
    {
      "heading": "3. As'ını boşuna kaybetme",
      "blocks": [
        {
          "type": "p",
          "text": "Koz olmayan bir takımın As'ını yalnızca koz yenebilir; bu yüzden onu az koz kaldığında oyna. Koz takımının As'ını sona sakla: onu hiçbir şey yenemez."
        }
      ]
    },
    {
      "heading": "4. As ve Üçlüleri say",
      "blocks": [
        {
          "type": "p",
          "text": "Yalnızca **8 ağır kart** vardır (dört As ve dört Üçlü) ve bunlar **120 puanın 84'ünü** oluşturur. Hangilerinin çıktığını izlemek, özellikle sona doğru, rakibin elinde ne olabileceğini söyler."
        }
      ]
    },
    {
      "heading": "5. Eşine yardım et",
      "blocks": [
        {
          "type": "p",
          "text": "2'ye 2 oyunda eşin eli zaten alıyorsa ve en son sen oynuyorsan, **puanlı** bir kart ekle (varsa As ya da Üçlü). Eli rakip alıyorsa, onu alabilecek en ucuz kartla al."
        }
      ]
    },
    {
      "heading": "6. Son üç eli dikkatle oyna",
      "blocks": [
        {
          "type": "p",
          "text": "Deste bitince her şey bellidir: elin ve oynanan kartlar rakibin elini söyler. Kalan puanları say ve iki el ilerisini düşün."
        },
        {
          "type": "p",
          "text": "[Briscola](/tr/oyunlar/briscola/) oyununda **Bana öğret** ile alıştırma yap; önce [kuralları](/tr/rehberler/briscola-kurallari/) ya da [nasıl oynanır](/tr/rehberler/briscola-nasil-oynanir/) rehberini gözden geçir."
        }
      ]
    }
  ],
  "faq": [
    [
      "Briscola'da nasıl kazanırım?",
      "Ucuz kartlarla aç, As ve Üçlü almak için küçük kozlar kullan, hangi ağır kartların çıktığını takip et ve son üç eli dikkatle oyna."
    ],
    [
      "Kozu ne zaman kullanmalıyım?",
      "Elde As, Üçlü ya da birkaç puan olduğunda. Hiçbir değeri olmayan bir el için koz harcamaktan kaçın."
    ],
    [
      "Eli açmak için en iyi kart hangisi?",
      "Puanı olmayan ve koz olmayan bir kart: 2, 4, 5, 6 ya da 7."
    ],
    [
      "Eşle nasıl oynanır?",
      "Eşin eli alıyorsa ona puan ver; rakipler öndeyse eli alabilen en ucuz kartınla al."
    ],
    [
      "Briscola'da kart sayılır mı?",
      "Evet, sayman da gerekir: oyunların çoğunu yalnızca 8 ağır kart (As'lar ve Üçlüler) belirler."
    ]
  ],
  "related": [
    "briscola-rules",
    "how-to-play-briscola"
  ]
};

export default article;
