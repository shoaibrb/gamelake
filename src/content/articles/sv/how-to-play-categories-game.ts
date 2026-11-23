import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-categories-game",
  slug: "stopp-spelet-regler",
  game: "stop",
  title: "Stopp-spelet: regler och tips",
  seoTitle: "Stopp-spelet: regler och poäng | GameLake",
  description: "Reglerna för Stopp-spelet (kategorispelet): bokstaven, åtta kategorier, ropa STOPP, poäng 10 och 5 och tips för att vinna, mot Hops eller med vänner.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "I Stopp-spelet dras en **bokstav**, och alla skriver **ett svar per kategori** som börjar på den: ett land, en stad, ett djur, ett förnamn och så vidare. Den som först fyller i **alla kategorier** ropar **STOPP**, och alla lägger ner pennan. Ett svar som **ingen annan har ger 10**, ett svar som **två eller fler har ger 5**, och ett tomt eller fel svar ger 0. Efter fem bokstäver vinner den med flest poäng.",
  sections: [
    {
      "heading": "Målet: ett ord i varje kategori",
      "blocks": [
        {
          "type": "p",
          "text": "Varje runda har en bokstav och åtta kategorier. Du ska fylla alla åtta med riktiga svar som börjar på bokstaven, snabbare än de andra och med ord de inte kommer på. Spelet har många namn: Stopp, Stadt Land Fluss i Tyskland, Petit Bac i Frankrike, Nomi Cose Città i Italien, İsim Şehir i Turkiet och Adedonha i Brasilien. Brädspelet Scattergories bygger på samma idé."
        },
        {
          "type": "ul",
          "items": [
            "Varje runda drar **8 av 10 kategorier**: land, stad, djur, frukt eller grönsak, förnamn, yrke, mat, klädesplagg, sak i hemmet och färg.",
            "En runda tar högst **90 sekunder**. När någon ropar STOPP har de andra **3 sekunder** att skriva klart ordet.",
            "Ett spel är **5 bokstäver** mot Hops, och 3 eller 5 online.",
            "[Spela Stopp](/sv/spel/stopp/) gratis, utan nedladdning."
          ]
        }
      ]
    },
    {
      "heading": "Ropa STOPP",
      "blocks": [
        {
          "type": "p",
          "text": "Du får ropa STOPP först när alla åtta svar börjar på bokstaven (en grön bock syns bredvid vart och ett). Att ropa tidigt är spelets bästa vapen: de andra förlorar svaren de inte hunnit skriva. Ropar ingen STOPP läggs pennorna ner när tiden är slut."
        }
      ]
    },
    {
      "heading": "Poängen",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**10 poäng**: ett rätt svar som ingen annan gav.",
            "**5 poäng**: ett rätt svar som någon annan också gav (Mexiko och Mexiko).",
            "**0 poäng**: en tom rad, ett svar på fel bokstav eller ett som bordet strök.",
            "Stora och små bokstäver spelar ingen roll. Å, Ä och Ö är egna bokstäver: ett ord på Ä räknas inte för A."
          ]
        },
        {
          "type": "p",
          "text": "Hops kollar svaren i sitt ordhäfte. Skriver du ett riktigt svar som han inte känner till, tryck på Räkna det: det ger poäng, och det spelet räknas som träning så att topplistorna förblir rättvisa. Online räknas svar som häftet inte känner till, om inte minst hälften av de andra spelarna stryker dem."
        }
      ]
    },
    {
      "heading": "Tips för att vinna",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Fyll i de lätta raderna först.** Förnamn, länder och djur kommer snabbt; spara färger och saker i hemmet till sist.",
            "**Satsa på det ovanliga.** Ett ovanligt svar är värt dubbelt så mycket som ett vanligt. Skriver alla Mexiko på M ger Malta dubbelt.",
            "**Håll koll på bordet.** När någon är nära åtta, skriv *något* på varje rad i stället för att leta efter det perfekta ordet.",
            "**Nyanser och arter räknas.** Magenta och mint är färger; mård och mullvad är djur lika mycket som mus.",
            "**Ropa STOPP så fort du kan.** Om du inte ligger långt efter tar det poäng från alla andra att bli klar först."
          ]
        }
      ]
    },
    {
      "heading": "Spela online med vänner",
      "blocks": [
        {
          "type": "p",
          "text": "Tryck på Online på startkortet, skapa ett bord och skicka länken till dina vänner. 2 till 8 personer får samma bokstav, och ingen ser de andras ord förrän pennorna ligger. Sedan visas alla svar bredvid varandra, så att ni kan skratta åt dubbletterna och stryka de påhittade. Hops tar varje tom plats."
        }
      ]
    }
  ],
  related: ["best-starting-words"],
  faq: [["Hur många kan spela Stopp?", "Hur många ni vill. Mot Hops är ni två; online 2 till 8 personer vid ett bord."], ["Vilka kategorier finns?", "Land, stad, djur, frukt eller grönsak, förnamn, yrke, mat, klädesplagg, sak i hemmet och färg. Varje bokstav använder åtta av dem."], ["Vilka bokstäver kommer?", "Bara bokstäver som många ord börjar på, så att varje kategori har svar. Svåra bokstäver som C, I, J, Q, U, X, Y och Å, Ä, Ö är inte med."], ["Finns det ett dagligt Stopp?", "Ja. Varje dag får alla samma bokstav och kategorier, med 90 sekunder att fylla i dem själv."]],
};

export default article;
