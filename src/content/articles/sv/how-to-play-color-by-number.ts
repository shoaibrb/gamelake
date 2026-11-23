import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-by-number",
  slug: "mala-efter-nummer-guide",
  game: "colorbynumber",
  title: "Måla efter nummer: så går det till",
  seoTitle: "Måla efter nummer: så går det till | GameLake",
  description: "Så fungerar måla efter nummer: välj en färg, måla rutorna med dess nummer, dra över ytor, zooma, dagens bild och måla tillsammans med vänner.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "I måla efter nummer har varje ruta i bilden ett **nummer**, och varje nummer är en **färg** i listan. Välj en färg och måla **alla rutor med dess nummer**: tryck på dem en i taget eller **dra över en yta** för att fylla den i ett svep. Bara rutor med rätt nummer tar färgen, så du kan inte förstöra bilden. När alla rutor är målade är bilden klar.",
  sections: [
    {
      "heading": "Målet: varje ruta i sin färg",
      "blocks": [
        {
          "type": "p",
          "text": "En måla efter nummer-bild börjar som ett rutnät av ljusa rutor med små siffror. Färglistan bredvid (eller under) bilden visar vilken färg som hör till vilket nummer. Måla alla, så kommer bilden fram: en luftballong, en fyr i skymningen, en sovande katt och 22 till, alla ritade för GameLake."
        },
        {
          "type": "ul",
          "items": [
            "Bilderna finns i **tre storlekar**: Lätt har 20 × 20 rutor, Normal 32 × 32 och Svår 48 × 48.",
            "Samma bild ser likadan ut i alla storlekar; ju större, desto fler detaljer (och desto längre tid).",
            "Det du har målat **sparas i varje bild**, så du kan sluta halvvägs och fortsätta senare.",
            "[Spela måla efter nummer](/sv/spel/mala-efter-nummer/) gratis, utan nedladdning."
          ]
        }
      ]
    },
    {
      "heading": "Så målar du",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Välj en färg.** Dess rutor får en svag ton så att du hittar dem direkt.",
            "**Tryck på en ruta** med det numret för att måla den. Trycker du på ett annat nummer får du veta vilket nummer rutan har.",
            "**Dra** över rader och ytor: ett svep målar alla rutor som passar under fingret och hoppar över resten.",
            "När en färg är klar **väljs nästa** åt dig."
          ]
        }
      ]
    },
    {
      "heading": "Zooma i stora bilder",
      "blocks": [
        {
          "type": "p",
          "text": "På en telefon nyper du med två fingrar för att zooma och drar med två fingrar för att flytta. På en dator zoomar du med mushjulet där pekaren är, drar med höger musknapp för att flytta eller trycker + och - (0 visar hela bilden). Siffrorna syns så fort rutorna är stora nog att läsa. Tangenterna 1 till 9 väljer färg."
        }
      ]
    },
    {
      "heading": "Tips",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Börja med de stora färgerna.** Bakgrunder som himmel och gräs går fort med långa svep och får bilden att synas tidigt.",
            "**Gör klart en färg innan du byter.** Siffran bredvid varje färg visar hur många rutor som är kvar.",
            "**Missat en ruta?** Tryck på Hops: han pekar ut närmaste ruta i din färg och visar den. (En bild som du gör klart med hans hjälp hamnar inte på topplistan.)",
            "**Testa Svår på en dator** eller med zoom på telefonen: 2 304 rutor ger de mest detaljerade bilderna."
          ]
        }
      ]
    },
    {
      "heading": "Dagens bild och måla tillsammans",
      "blocks": [
        {
          "type": "p",
          "text": "Varje dag får alla samma bild i storleken Normal, och när du gör klart den håller du din svit vid liv. Med Måla tillsammans målar upp till fyra personer samma bild samtidigt från sina telefoner eller datorer: skicka länken, välj färger och se varandras markörer röra sig över bilden. Hops målar med på varje tom plats."
        }
      ]
    }
  ],
  related: ["how-to-play-categories-game"],
  faq: [["Kan jag måla en ruta i fel färg?", "Nej. En ruta tar bara färgen för sitt eget nummer, så bilden blir alltid rätt."], ["Hur lång tid tar en bild?", "En bild på 20 × 20 tar några minuter; en på 48 × 48 kan ta en halvtimme eller mer. Klockan går bara medan du målar."], ["Är måla efter nummer gratis?", "Ja. Alla 25 bilder i alla tre storlekar är gratis, utan konto och utan nedladdning."], ["Kan jag måla med vänner?", "Ja. Välj Måla tillsammans på startkortet, skicka länken, så kan upp till fyra personer måla samma bild samtidigt."]],
};

export default article;
