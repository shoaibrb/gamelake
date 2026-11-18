import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "word-hive-tips",
  "slug": "kelime-turetme-ipuclari",
  "game": "wordhive",
  "title": "Kelime Türetme İpuçları: Daha Çok Kelime Bul, Kraliçe Ol",
  "seoTitle": "Kelime Türetme İpuçları: Daha Çok Kelime Bul | GameLake",
  "description": "Harf peteği oyunları için ipuçları: önce pangramı bul, ekleri ve tekrar eden harfleri kullan, sık sık karıştır ve Kovanın kraliçesi ol.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Bir harf peteğinde daha çok kelime bulmak için **önce pangramı ara** (en çok puanı o verir), sonra bulduğun kelimelere **ek getir** (-U, -SU, -LU, -LUK), **harfleri tekrarla** (TOST, SULU) ve takıldığında **Karıştır'a dokun**. **Harf harf** ilerle: yedi harfin her biriyle başlayan kelimeleri dene.",
  "sections": [
    {
      "heading": "Oyun nasıl oynanır?",
      "blocks": [
        {
          "type": "p",
          "text": "Bir petekte yedi harf alırsın. Her kelime **en az 4 harfli** olmalı ve **ortadaki harfi** içermeli; harfler tekrar edebilir. 4 harfli kelimeler 1 puan, daha uzunlar harf başına 1 puan verir, **pangram** (yedi harfin hepsi) 7 puan daha ekler."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "SDKLOTU"
          },
          "alt": "Yedi harfli bir petek: altın ortada S, çevresinde D, K, L, O, T ve U.",
          "caption": "Her kelimede altın renkli orta harf, S, olmalı."
        }
      ]
    },
    {
      "heading": "1. Önce pangramı bul",
      "blocks": [
        {
          "type": "p",
          "text": "Pangram en değerli kelimedir; onu bulmak hangi harf birleşimlerinin işe yaradığını da gösterir. Burada **DOSTLUK**. Onu fark etmenin başka yolları için [pangram nedir](/guides/what-is-a-pangram/) yazısına bak."
        }
      ]
    },
    {
      "heading": "2. Kelime aileleri kur",
      "blocks": [
        {
          "type": "p",
          "text": "Bir kelimeyi bulunca akrabalarını dene. **DOST**: DOSTU, DOSTLUK. **SOLUK**: SOLUKLU. **ULUS**: ULUSU, ULUSLU. Yalnızca gerçek kelimeler sayılır, dene ve gör."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "SDKLOTU",
            "word": "SOLUKLU"
          },
          "alt": "SOLUKLU yazılı petek; S, O, L, U, K yanıyor, D ve T sönük.",
          "caption": "SOLUKLU: 7 puan, SOLUK'a bir ek."
        }
      ]
    },
    {
      "heading": "3. Ekler ve tekrar eden harfler",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Elindeki harflerle ekler: **-U, -SU, -LU, -LUK** (bu harfler petekteyse).",
            "**Tekrar eden harfler** serbest: TOST, SULU, USUL, KOKUSU.",
            "Kısa kelimeler de sayılır: dört harfliler birikir."
          ]
        },
        {
          "type": "tip",
          "text": "Not almana gerek yok: harf çiftlerini (ST, SK, DO, LU) yüksek sesle söyle ve etrafına ünlü ekle."
        }
      ]
    },
    {
      "heading": "4. Harf harf ilerle",
      "blocks": [
        {
          "type": "p",
          "text": "Dıştaki her harfi sırayla al ve “bununla başlayan, içinde S olan ne var?” diye sor: **D**: DOST, DOLUSU, DOKUSU. **K**: KUTUSU, KUSTU. **T**: TOST, TUTKUSU. **L**: LOTUS, LODOS. **O**: OTSU. Sistemli çalışmak ilhamı beklemekten iyidir."
        }
      ]
    },
    {
      "heading": "5. Karıştır ve ipucu al",
      "blocks": [
        {
          "type": "p",
          "text": "**Karıştır** dıştaki harflerin yerini değiştirir; yeni komşular yeni kelimeler düşündürür. Hâlâ takılıysan [Kelime Türetme](/tr/oyunlar/kelime-turetme/) oyunundaki **Öğret** düğmesi henüz bulmadığın bir kelimenin nasıl başladığını ve kaç harfli olduğunu söyler."
        },
        {
          "type": "p",
          "text": "Seviyeler **Yeni gelen**, İşçi arı, Nektar avcısı, Petek ustası, Bal yapan, **Çalışkan arı** (tur tamamlanmış sayılır), Kovan kahramanı ve **Kovanın kraliçesi** (bütün kelimeler) diye ilerler."
        }
      ]
    }
  ],
  "faq": [
    [
      "Kelime Türetme, Spelling Bee ile aynı mı?",
      "New York Times'ın Spelling Bee oyunu gibi oynanır (yedi harf, zorunlu bir orta harf, pangramlar), ama Türkçe kelime listeleri ve GameLake'e özel seviyelerle. Ücretsizdir ve her gün yeni bir petek gelir."
    ],
    [
      "Harfler tekrar edilebilir mi?",
      "Evet. Her kelimede ortadaki harf olduğu sürece istediğin harfi istediğin kadar kullanabilirsin."
    ],
    [
      "Kelimem neden kabul edilmedi?",
      "4 harften kısa olabilir, ortadaki harfi içermeyebilir ya da listede olmayabilir: özel isimler, küfürler ve çok nadir kelimeler listede yok."
    ],
    [
      "Her petekte kaç kelime var?",
      "Genellikle 20 ile 50 arası, en az bir pangramla."
    ]
  ],
  "related": [
    "what-is-a-pangram",
    "how-to-unscramble-words",
    "word-ladder-tips"
  ]
};

export default article;
