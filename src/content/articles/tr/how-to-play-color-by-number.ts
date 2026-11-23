import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-by-number",
  slug: "sayilarla-boyama-nasil-oynanir",
  game: "colorbynumber",
  title: "Sayılarla Boyama Nasıl Oynanır: Kurallar ve İpuçları",
  seoTitle: "Sayılarla Boyama Nasıl Oynanır | GameLake",
  description: "Sayılarla boyama nasıl oynanır: renk seçmek, numaralı kareleri boyamak, sürükleyerek doldurmak, yakınlaştırmak, günün resmi ve arkadaşlarla boyamak.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Sayılarla boyamada resmin her karesinde bir **sayı** vardır ve her sayı listedeki bir **renktir**. Bir renk seç, sonra **o sayının bütün karelerini** boya: tek tek dokun ya da bir bölgeyi tek seferde doldurmak için **üzerinden sürükle**. Rengi yalnızca doğru sayılı kareler alır, yani resmi bozamazsın. Bütün kareler boyanınca resim biter.",
  sections: [
    {
      "heading": "Amaç: her kare kendi renginde",
      "blocks": [
        {
          "type": "p",
          "text": "Sayılarla boyama resmi, her birinde küçük bir sayı olan soluk karelerden oluşan bir ızgara olarak başlar. Resmin yanındaki (ya da altındaki) renk listesi hangi sayının hangi renk olduğunu söyler. Hepsini boyayınca resim çıkar: bir sıcak hava balonu, akşamüstü bir deniz feneri, uyuyan bir kedi ve 22 resim daha; hepsi GameLake için çizildi."
        },
        {
          "type": "ul",
          "items": [
            "Resimlerin **üç boyutu** var: Kolay 20 × 20 kare, Normal 32 × 32, Zor 48 × 48.",
            "Aynı resim her boyutta aynı görünür; büyüdükçe daha çok ayrıntı gösterir (ve daha uzun sürer).",
            "İlerlemen **her resimde kaydedilir**, yarıda bırakıp sonra dönebilirsin.",
            "[Sayılarla boyama oyna](/tr/oyunlar/sayilarla-boyama/): ücretsiz, indirme yok."
          ]
        }
      ]
    },
    {
      "heading": "Nasıl boyanır",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Bir renk seç.** Kareleri hafifçe renklenir, böylece onları bir bakışta bulursun.",
            "O sayıdaki bir **kareye dokun**, boyansın. Başka bir sayıya dokunursan o karenin kaç olduğunu söyler.",
            "Satırların ve bölgelerin üzerinden **sürükle**: tek hareket parmağının altındaki uyan bütün kareleri boyar, diğerlerini atlar.",
            "Bir renk bitince **sıradaki renk** senin için seçilir."
          ]
        }
      ]
    },
    {
      "heading": "Büyük resimlerde yakınlaştırma",
      "blocks": [
        {
          "type": "p",
          "text": "Telefonda iki parmakla sıkıştırarak yakınlaştır, iki parmakla kaydırarak gez. Bilgisayarda fare tekerleğiyle imlecin olduğu yere yakınlaş, gezmek için sağ tuşla sürükle ya da + ve - tuşlarına bas (0 resmin tamamını gösterir). Kareler okunacak kadar büyüyünce sayılar görünür. 1'den 9'a kadar tuşlar renk seçer."
        }
      ]
    },
    {
      "heading": "İpuçları",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Büyük renklerle başla.** Gökyüzü ve çimen gibi arka planlar uzun sürüklemelerle hızla biter ve resmi erkenden ortaya çıkarır.",
            "**Bir rengi bitirmeden ötekine geçme.** Her rengin yanındaki sayı kaç kare kaldığını gösterir.",
            "**Bir kareyi mi kaçırdın?** Hops'a dokun: rengindeki en yakın kareyi gösterir ve ekrana getirir. (Onun yardımıyla bitirdiğin resim sıralamaya girmez.)",
            "**Zor'u bilgisayarda dene** ya da telefonda yakınlaştırarak: 2.304 kare en ayrıntılı resimleri verir."
          ]
        }
      ]
    },
    {
      "heading": "Günün resmi ve birlikte boyamak",
      "blocks": [
        {
          "type": "p",
          "text": "Her gün herkes Normal boyutta aynı resmi alır ve onu bitirmek günlük serini sürdürür. Birlikte boya ile en çok dört kişi aynı resmi aynı anda kendi telefonlarından ya da bilgisayarlarından boyar: bağlantıyı gönder, renkleri seç ve birbirinizin imlecini izleyin. Boş koltuklarda Hops da boyar."
        }
      ]
    }
  ],
  related: ["how-to-play-categories-game"],
  faq: [["Bir kareyi yanlış renge boyayabilir miyim?", "Hayır. Her kare yalnızca kendi sayısının rengini alır, yani resim her zaman doğru çıkar."], ["Bir resim ne kadar sürer?", "20 × 20 bir resim birkaç dakika sürer; 48 × 48 bir resim yarım saati geçebilir. Saat yalnızca sen boyarken işler."], ["Sayılarla boyama ücretsiz mi?", "Evet. 25 resmin üç boyutu da ücretsiz; hesap ve indirme gerekmez."], ["Arkadaşlarla oynayabilir miyim?", "Evet. Başlangıç kartında Birlikte boya'yı seç, bağlantıyı gönder; en çok dört kişi aynı resmi aynı anda boyar."]],
};

export default article;
