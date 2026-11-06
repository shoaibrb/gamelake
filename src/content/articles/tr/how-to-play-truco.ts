import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-truco",
  slug: "truco-nasil-oynanir",
  game: "truco",
  title: "Truco Nasıl Oynanır? Arjantin Kart Oyununun Kuralları",
  seoTitle: "Truco Nasıl Oynanır? Kurallar | GameLake",
  description: "Arjantin Truco'sunu öğren: İspanyol destesi, kart sıralaması, eller, Envido ve Truco çağrıları, Quiero ve No quiero ve puanların nasıl sayıldığı.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Truco, **40 kartlık İspanyol destesiyle** oynanır; herkese üç kart dağıtılır. Eli kazanmak için **üç elden ikisini al**. İlk elde aynı renkten en iyi iki kartın için **Envido** diyebilir, sıran geldiğinde istediğin an **Truco** diyerek elin değerini 1'den 2 puana çıkarabilirsin (sonra Retruco 3, Vale cuatro 4). Rakibin **Quiero** (kabul) ya da **No quiero** (ret) der. 15 ya da 30 puana ilk ulaşan kazanır.",
  sections: [
    {
      heading: "Deste ve kart sıralaması",
      blocks: [
        { type: "p", text: "İspanyol destesinin dört rengi vardır: **kılıç (espadas), sopa (bastos), altın (oros) ve kupa (copas)**; kartlar 1–7 ve 10–12 numaralıdır. Truco'nun sıralaması kendine özgüdür ve öğrenilmesi gerekir:" },
        {
          type: "table",
          head: ["Sıra", "Kartlar"],
          rows: [
            ["1 (en yüksek)", "Kılıç ası (ancho de espadas)"],
            ["2", "Sopa ası (ancho de bastos)"],
            ["3", "Kılıç 7'si"],
            ["4", "Altın 7'si"],
            ["5", "Bütün 3'ler"],
            ["6", "Bütün 2'ler"],
            ["7", "Altın ası, kupa ası"],
            ["8", "Bütün 12'ler"],
            ["9", "Bütün 11'ler"],
            ["10", "Bütün 10'lar"],
            ["11", "Sopa 7'si, kupa 7'si"],
            ["12", "Bütün 6'lar"],
            ["13", "Bütün 5'ler"],
            ["14 (en düşük)", "Bütün 4'ler"],
          ],
          caption: "Aynı sıradaki kartlar berabere kalır (parda).",
        },
        { type: "p", text: "[Truco'yu online oyna](/tr/oyunlar/truco/): Hops'a ya da bir arkadaşına karşı; kartlar renkleriyle çizildiği için sırayı oynarken öğrenirsin." },
      ],
    },
    {
      heading: "Bir el nasıl oynanır",
      blocks: [
        {
          type: "ol",
          items: [
            "Herkes üç kart alır. Dağıtmayan oyuncu (mano) ilk kartı oynar.",
            "Her elde iki oyuncu da birer kart oynar; büyük kart eli alır.",
            "Eli kazanmak için **iki el al**.",
            "Beraberlik: ilk el berabere kalırsa ikinci el belirler; ilkini alıp ikincisi berabere kalırsa sen kazanırsın; üçü de berabere kalırsa mano kazanır.",
          ],
        },
      ],
    },
    {
      heading: "Envido",
      blocks: [
        { type: "p", text: "Yalnızca ilk elde, kartını oynamadan önce **Envido** diyebilirsin. Kabul edilirse ikiniz de envido sayınızı söylersiniz ve yüksek olan kazanır (beraberlikte mano kazanır)." },
        {
          type: "table",
          head: ["Kartların", "Envido"],
          rows: [
            ["Kılıç 7'si ve 6'sı + herhangi biri", "33 (en iyisi)"],
            ["Altın 5'i ve 2'si + herhangi biri", "27"],
            ["Kupa 12'si ve 11'i + herhangi biri", "20 (resimli kartlar 0 sayılır)"],
            ["Farklı renklerden 3, 7 ve 12", "7 (en yüksek tek kart)"],
          ],
          caption: "Aynı renkten iki kart: 20 + numaraları. Yoksa: en yüksek kartın.",
        },
        {
          type: "table",
          head: ["Çağrı", "Kabul edilirse", "Reddedilirse"],
          rows: [
            ["Envido", "2", "1"],
            ["Envido + Envido", "4", "2"],
            ["Real envido", "3 fazlası", "öncekiler"],
            ["Falta envido", "öndekinin kazanmak için gereken puanı", "öncekiler"],
          ],
        },
      ],
    },
    {
      heading: "Truco",
      blocks: [
        { type: "p", text: "Sıran geldiğinde **Truco** diyebilirsin: el artık 2 puan değerindedir. Rakip **Quiero**, **No quiero** (sen 1 puan alırsın ve el biter) der ya da **Retruco** (3) diye yükseltir. İlk çağıran sonra **Vale cuatro** (4) diye yükseltebilir. Bir sonraki yükseltmeyi yalnızca son yükseltmeyi yapmayan taraf yapabilir." },
        { type: "tip", text: "Önce Envido gelir: rakip ilk elde Truco derse sen yine Envido diyebilirsin; Truco, Envido sonuçlanana kadar bekler." },
      ],
    },
    {
      heading: "Çekilmek",
      blocks: [{ type: "p", text: "Sıran geldiğinde çekilebilirsin (desteye gitmek, irse al mazo): rakibin elin değerini alır. Herhangi bir Envido'dan önce ilk elde çekilirsen rakibe bir puan daha verirsin." }],
    },
  ],
  faq: [
    ["Truco'da en iyi kart hangisi?", "Kılıç ası (ancho de espadas), sonra sopa ası, kılıç 7'si ve altın 7'si."],
    ["Envido nasıl sayılır?", "Aynı renkten iki kart: 20 artı numaraları (10, 11 ve 12 sıfır sayılır). Aynı renkten iki kart yoksa en yüksek kartın."],
    ["Bir Truco oyunu kaç puandır?", "Genelde 30 (15'lik iki yarı, 'malas' ve 'buenas'). GameLake'te 15'e ya da 30'a oynayabilirsin."],
    ["Brezilya'da Truco aynı mı?", "Hayır. Brezilya Truco'su (Paulista ya da Mineiro) farklı bir deste ve açılan bir kart kullanır. GameLake Arjantin kurallarıyla oynar."],
  ],
  related: ["truco-strategy", "how-to-play-pinochle", "how-to-play-hearts"],
};

export default article;
