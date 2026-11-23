import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-by-number",
  slug: "come-colorare-con-i-numeri",
  game: "colorbynumber",
  title: "Come colorare con i numeri: regole e consigli",
  seoTitle: "Come colorare con i numeri: regole | GameLake",
  description: "Come colorare con i numeri: scegliere un colore, colorare le sue caselle, trascinare, ingrandire, il disegno del giorno e colorare insieme.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Nel colorare con i numeri ogni casella del disegno ha un **numero**, e ogni numero è un **colore** della lista. Scegli un colore e colora **tutte le caselle con il suo numero**: toccale una alla volta o **trascina su una zona** per riempirla in un colpo. Solo le caselle col numero giusto prendono il colore, quindi non puoi rovinare il disegno. Quando tutte le caselle sono colorate, il disegno è finito.",
  sections: [
    {
      "heading": "Lo scopo: ogni casella col suo colore",
      "blocks": [
        {
          "type": "p",
          "text": "Un disegno da colorare con i numeri parte come una griglia di caselle chiare, ognuna con un piccolo numero. La lista dei colori accanto al disegno (o sotto) dice quale colore va con ogni numero. Colorale tutte e il disegno appare: una mongolfiera, un faro al tramonto, un gatto che dorme e altri 22, tutti disegnati per GameLake."
        },
        {
          "type": "ul",
          "items": [
            "I disegni hanno **tre misure**: Facile è 20 × 20 caselle, Normale 32 × 32 e Difficile 48 × 48.",
            "Lo stesso disegno è uguale in ogni misura; più è grande, più dettagli ha (e più tempo ci vuole).",
            "I tuoi progressi **restano salvati su ogni disegno**, così puoi fermarti a metà e tornare dopo.",
            "[Colora con i numeri](/it/giochi/colora-con-i-numeri/) gratis, senza download."
          ]
        }
      ]
    },
    {
      "heading": "Come colorare",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Scegli un colore.** Le sue caselle si tingono appena, così le trovi a colpo d'occhio.",
            "**Tocca una casella** con quel numero per colorarla. Se tocchi un altro numero, ti dice che numero ha quella casella.",
            "**Trascina** su righe e zone: un solo gesto colora tutte le caselle giuste sotto il dito e salta le altre.",
            "Quando un colore è finito, **il successivo viene scelto** per te."
          ]
        }
      ]
    },
    {
      "heading": "Ingrandire i disegni grandi",
      "blocks": [
        {
          "type": "p",
          "text": "Sul telefono, pizzica con due dita per ingrandire e scorri con due dita per muoverti. Al computer, gira la rotellina per ingrandire dove si trova il puntatore, trascina col tasto destro per muoverti o premi + e - (0 mostra tutto il disegno). I numeri compaiono appena le caselle sono abbastanza grandi da leggerli. I tasti da 1 a 9 scelgono i colori."
        }
      ]
    },
    {
      "heading": "Consigli",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Comincia dai colori grandi.** Sfondi come il cielo e l'erba vanno veloci con trascinate lunghe e fanno apparire presto il disegno.",
            "**Finisci un colore prima di cambiare.** Il numero accanto a ogni colore dice quante caselle restano.",
            "**Ti sfugge una casella?** Tocca Hops: indica la casella più vicina del tuo colore e la porta in vista. (Un disegno finito col suo aiuto non va in classifica.)",
            "**Prova Difficile al computer** o con lo zoom sul telefono: 2.304 caselle danno i disegni più dettagliati."
          ]
        }
      ]
    },
    {
      "heading": "Il disegno del giorno e colorare insieme",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni giorno tutti ricevono lo stesso disegno in misura Normale, e finirlo mantiene la tua serie. Con Colorare insieme, fino a quattro persone colorano lo stesso disegno nello stesso momento dai loro telefoni o computer: manda il link, scegliete i colori e guardate muoversi i cursori degli altri. Hops colora nei posti liberi."
        }
      ]
    }
  ],
  related: ["how-to-play-categories-game"],
  faq: [["Posso colorare una casella del colore sbagliato?", "No. Ogni casella accetta solo il colore del suo numero, quindi il disegno viene sempre giusto."], ["Quanto ci vuole per un disegno?", "Un disegno 20 × 20 richiede qualche minuto; uno 48 × 48 può richiedere mezz'ora o più. Il cronometro va solo mentre colori."], ["Colorare con i numeri è gratis?", "Sì. Tutti i 25 disegni nelle tre misure sono gratis, senza account e senza download."], ["Posso giocare con gli amici?", "Sì. Scegli Colorare insieme nella scheda iniziale, manda il link, e fino a quattro persone colorano lo stesso disegno insieme."]],
};

export default article;
