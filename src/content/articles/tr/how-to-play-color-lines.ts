import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-lines",
  slug: "renkli-toplar-nasil-oynanir",
  game: "colorlines",
  title: "Renkli Toplar Nasıl Oynanır: Kurallar ve İpuçları",
  seoTitle: "Renkli Toplar Nasıl Oynanır | GameLake",
  description: "Renkli Toplar (Color Lines) nasıl oynanır: topları boş yollardan taşımak, bir renkten beş dizmek, üç yeni top, puanlama ve 75 hamlelik meydan okuma.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Renkli Toplar'da her turda **bir topu**, **boş karelerden** (yukarı, aşağı, sola ya da sağa) ulaşabildiği herhangi bir boş kareye taşırsın. Bir renkten **beş ya da daha fazlasını** bir sıraya, sütuna ya da çapraza dizersen **kaybolur ve puan getirir**. Hiçbir şey silmeyen bir hamle **üç yeni top** getirir ve 9 × 9'luk tahta **dolunca** oyun biter.",
  sections: [
    {
      "heading": "Tahta ve toplar",
      "blocks": [
        {
          "type": "p",
          "text": "Oyun, üzerine birkaç cam top dağılmış 9 × 9'luk bir tahtada oynanır. Üç top daha Sıradaki üç satırında bekler: hamlenden sonra hangi renklerin geleceğini hep görürsün. Kolay beş renkle, Normal altı, Zor yedi renkle oynanır; renk azaldıkça sıra tamamlamak kolaylaşır."
        },
        {
          "type": "ul",
          "items": [
            "Bir topa dokun, kaldır; sonra boş bir kareye dokun. Top oraya en kısa yoldan yuvarlanır.",
            "Top ancak iki kareyi **boş karelerden bir yol** birleştiriyorsa gider. Toplar birbirinin üstünden atlamaz, çapraz da gitmez.",
            "[Renkli Toplar oyna](/tr/oyunlar/renkli-toplar/): ücretsiz, indirme yok."
          ]
        }
      ]
    },
    {
      "heading": "Sıra yapmak ve puan",
      "blocks": [
        {
          "type": "p",
          "text": "Bir renkten düz bir çizgide beş ya da daha fazla top bir anda kaybolur: yatay, dikey ya da iki çaprazdan birinde. Sıra yapan hamle yeni top getirmez, yani iyi bir sıra serisi tahtayı açık tutar."
        },
        {
          "type": "ul",
          "items": [
            "Beş top: **10 puan**. Altı: 12. Yedi: 16. Sekiz: 22. Dokuz: 30.",
            "Bir **artı** (aynı toptan geçen iki sıra) iki sıranın bütün toplarını alır ve tek büyük hamle sayılır.",
            "Yeni toplar beşlik bir sıra oluşturacak şekilde düşerse o da kaybolur ve sana sayılır."
          ]
        }
      ]
    },
    {
      "heading": "İpuçları",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Ortayı açık tut.** Ortadaki bir top neredeyse her yere ulaşır; köşelere sıkışan toplar takılır.",
            "**Aynı anda birkaç sıra kur.** Bir iki topa ihtiyacı olan iki üç sıra, yeni topların işine yarama şansını artırır.",
            "**Sıradaki üç'e bak.** Kurduğun renk geliyorsa sıranın yanında ona yer bırak.",
            "**Kendi yolunu kapatma.** Hamleden önce, sonra gereken topların hâlâ çıkabildiğinden emin ol.",
            "**Hops'a sor.** İyi bir hamle için yüzüne dokun (oyun alıştırma sayılır ve sıralamalara girmez)."
          ]
        }
      ]
    },
    {
      "heading": "Günün tahtası ve meydan okuma",
      "blocks": [
        {
          "type": "p",
          "text": "Günün tahtası her gün herkes için aynıdır, Normal seviyededir ve tek hakkın vardır. Meydan okumada sen ve arkadaşın aynı tohumu alırsınız, yani aynı toplar aynı yerlere gelir. Her biriniz 75 hamle oynar, yüksek puan kazanır. Bağlantı gönder ya da hızlı eşleşmeyi kullan."
        }
      ]
    }
  ],
  related: ["how-to-play-color-by-number"],
  faq: [["Top çapraz gidebilir mi?", "Hayır. Top boş karelerden yukarı, aşağı, sola ya da sağa gider. Kaybolan sıralar ise çapraz olabilir."], ["Yeni toplar oyunu zorlaştırmak için mi yerleştiriliyor?", "Hayır. Yeni toplar oyunun kendi tohumuyla rastgele boş karelere düşer. Nasıl oynadığına asla bakmaz."], ["Renkli Toplar ücretsiz mi?", "Evet. Telefonda ve bilgisayarda ücretsiz; hesap ve indirme yok."], ["İyi bir puan kaçtır?", "Normal'de birkaç yüz puan sağlam bir oyundur; üç yıldız için 700'ü geç. Kolay ve Zor'un kendi sınırları var."]],
};

export default article;
