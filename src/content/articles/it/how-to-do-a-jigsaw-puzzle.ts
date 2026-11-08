import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-do-a-jigsaw-puzzle",
  slug: "come-fare-un-puzzle",
  game: "jigsaw",
  title: "Come fare un puzzle: la guida per principianti",
  seoTitle: "Come fare un puzzle: guida per principianti | GameLake",
  description:
    "Sei alle prime armi con i puzzle? Cos'è un puzzle, da quanti pezzi iniziare, come prepararti e l'ordine passo passo per finire ogni puzzle.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per fare un puzzle, gira tutti i pezzi con l'immagine verso l'alto, **trova gli angoli e i pezzi con un lato dritto e costruisci la cornice**, poi **dividi gli altri pezzi per gruppi di colore** e completa l'immagine una zona alla volta, partendo dalle parti più riconoscibili. Chi inizia si trova meglio con un puzzle piccolo, un piano piatto ben illuminato e l'immagine della scatola (o dello schermo) a portata d'occhio.",
  sections: [
    {
      heading: "Cos'è un puzzle?",
      blocks: [
        {
          type: "p",
          text: "Un puzzle è un'immagine tagliata in tanti piccoli pezzi a incastro che devi rimettere insieme. La maggior parte dei pezzi si unisce ai vicini con **sporgenze** arrotondate (le parti che escono, chiamate anche nodi) e **incavi** (i buchi in cui si infilano). Ogni pezzo ha un solo posto giusto, quindi il puzzle è finito quando l'immagine torna intera.",
        },
        {
          type: "diagram",
          diagram: { kind: "jigsaw", layout: "kinds" },
          alt: "Tre pezzi di puzzle affiancati: un pezzo d'angolo con due lati dritti, un pezzo di bordo con un lato dritto e un pezzo centrale con sporgenze e incavi su tutti e quattro i lati. I lati dritti sono segnati in verde lime.",
          caption:
            "I tre tipi di pezzo. I lati dritti sono il primo indizio per capire dove va un pezzo.",
        },
        {
          type: "p",
          text: "Il nome inglese, jigsaw, viene dalle seghe sottili usate un tempo per tagliare i puzzle di legno: i primi, realizzati a Londra intorno al 1760, erano mappe ritagliate per insegnare la geografia. Oggi quasi tutti sono di cartoncino stampato e sempre più persone li fanno sullo schermo, come i [Puzzle](/it/giochi/puzzle-online/) online gratuiti di GameLake.",
        },
      ],
    },
    {
      heading: "Come scegliere il primo puzzle",
      blocks: [
        {
          type: "p",
          text: "Il numero di pezzi conta molto, ma non è l'unica cosa che rende difficile un puzzle. Un'immagine chiara, con tanti colori e oggetti diversi, è molto più facile di una con grandi zone uniformi di cielo, mare o neve, perché in quelle zone hai solo la forma dei pezzi su cui ragionare.",
        },
        {
          type: "ul",
          items: [
            "**Parti in piccolo.** Su carta, qualche centinaio di pezzi è un primo progetto comodo; online, da una dozzina a qualche decina di pezzi va bene per la prima volta.",
            "**Scegli un'immagine ricca e colorata,** con oggetti ben distinti: animali, edifici, barche, fiori.",
            "**Evita grandi zone uniformi, sfumature e motivi ripetuti** finché non hai qualche puzzle alle spalle.",
            "**Sali di livello poco alla volta.** Quando un puzzle ti sembra facile, raddoppia più o meno i pezzi per il successivo.",
          ],
        },
        {
          type: "p",
          text: "Le modalità di GameLake seguono la stessa scala. Ogni immagine è una scena illustrata orizzontale, tagliata in una griglia di pezzi:",
        },
        {
          type: "table",
          head: ["Modalità", "Griglia", "Pezzi", "Pezzi di bordo", "Immagine fantasma"],
          rows: [
            ["Facile", "4 × 3", "12", "10", "Attiva"],
            ["Ogni giorno", "6 × 5", "30", "18", "Facoltativa"],
            ["Medio", "7 × 5", "35", "20", "Facoltativa"],
            ["Difficile", "9 × 7", "63", "28", "Assente"],
          ],
          caption:
            "I pezzi di bordo sono i quattro angoli più i lati. In una griglia piccola la maggior parte dei pezzi è di bordo; in una grande, la maggior parte è centrale.",
        },
      ],
    },
    {
      heading: "Prepara il tuo spazio",
      blocks: [
        {
          type: "p",
          text: "Per un puzzle sul tavolo, un po' di preparazione ti fa risparmiare un sacco di ricerche dopo:",
        },
        {
          type: "ul",
          items: [
            "**Un piano piatto più grande del puzzle finito,** con spazio intorno per i mucchietti dei pezzi divisi.",
            "**Luce buona e uniforme.** Ombre e riflessi fanno sembrare uguali colori simili.",
            "**Il coperchio della scatola o un'immagine** che puoi guardare senza spostare i pezzi.",
            "**Qualche vassoio, piatto o coperchio** per tenere separati i gruppi di colore.",
            "Se il puzzle deve essere spostato prima di finirlo, una tavola o un tappeto arrotolabile sotto ti permette di sollevarlo senza smontarlo.",
          ],
        },
        {
          type: "p",
          text: "Su telefono o computer la preparazione è già fatta. Su GameLake la griglia si adatta allo schermo, i pezzi sciolti aspettano in un vassoio che puoi scorrere con il dito e l'immagine è a un tocco di distanza con **Fantasma**, che mostra una copia sbiadita sulla griglia stessa.",
        },
      ],
    },
    {
      heading: "Passo passo: come mettere insieme un puzzle",
      blocks: [
        {
          type: "ol",
          items: [
            "**Gira tutti i pezzi a faccia in su.** Non puoi dividere quello che non vedi. Sullo schermo i pezzi arrivano già a faccia in su e dritti.",
            "**Trova gli angoli.** Hanno due lati dritti e ce ne sono solo quattro.",
            "**Raccogli i pezzi di bordo** (un lato dritto) e uniscili a formare la cornice. La cornice ti dice quanto è grande l'immagine e dà a tutti gli altri pezzi qualcosa a cui attaccarsi.",
            "**Dividi i pezzi centrali per colore** in gruppi approssimativi: cielo, acqua, erba, dettagli vivaci.",
            "**Completa prima le parti più riconoscibili:** volti, scritte, contorni netti e colori accesi, usando l'immagine come mappa.",
            "**Costruisci verso l'esterno partendo da ciò che hai già messo.** Un buco con vicini su due o tre lati è molto più facile da riempire di uno spazio vuoto.",
            "**Lascia per ultime le zone uniformi** e dividi quei pezzi per forma: conta sporgenze e incavi su ogni lato.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "jigsaw",
            layout: "board",
            cols: 7,
            rows: 5,
            placed: "frame",
            highlight: [8, 12],
          },
          alt: "Una griglia di puzzle 7 per 5 con l'intera cornice di 20 pezzi di bordo al suo posto: cielo in alto, acqua ai lati ed erba in basso. I 15 spazi centrali sono vuoti e i due angoli interni in alto sono evidenziati in verde lime.",
          caption:
            "Una griglia di dimensione Media con la cornice completata. I buchi evidenziati negli angoli interni toccano due pezzi già posati, quindi sono i prossimi pezzi più facili.",
        },
        {
          type: "tip",
          text: "Due pezzi sciolti che stanno chiaramente insieme si possono unire prima di sapere dove vanno. Su GameLake, avvicina un pezzo al suo compagno: si agganciano e si muovono come uno solo.",
        },
      ],
    },
    {
      heading: "Quando sei bloccato",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cambia metodo.** Se finora hai cercato il pezzo che entra in un buco, prendi un pezzo e cerca il suo buco.",
            "**Controlla la forma, non solo il colore.** Un buco con incavi su due lati richiede un pezzo con sporgenze su quei due lati.",
            "**Fai una piccola pausa.** Tornare con occhi freschi spesso basta.",
            "**Usa l'immagine.** Su GameLake attiva Fantasma (in Facile è sempre attivo), tocca **Bordi** per vedere solo i pezzi con un lato dritto, oppure tocca **Insegnami** per far evidenziare un pezzo a Hops e vedere dove va.",
          ],
        },
        {
          type: "p",
          text: "Quando le basi ti sembrano facili, il passo successivo è la velocità. [Come fare un puzzle più velocemente](/it/guide/come-fare-un-puzzle-piu-velocemente/) ha dieci consigli per questo, e su GameLake un completamento veloce senza Insegnami vale tre stelle: circa 6 secondi a pezzo in Facile, 7 in Medio e nella sfida Ogni giorno, 8 in Difficile.",
        },
      ],
    },
  ],
  faq: [
    [
      "Cos'è un puzzle?",
      "Un'immagine tagliata in tanti pezzi a incastro che devi rimettere insieme. I pezzi si uniscono con sporgenze arrotondate che entrano negli incavi corrispondenti dei pezzi vicini.",
    ],
    [
      "Qual è il primo passo per fare un puzzle?",
      "Gira tutti i pezzi a faccia in su, poi trova i quattro angoli e i pezzi con un lato dritto e costruisci la cornice.",
    ],
    [
      "Da quanti pezzi dovrebbe partire chi inizia?",
      "Da un puzzle che riesci a finire in una o due sedute: qualche centinaio di pezzi su carta, oppure da 12 a 35 pezzi online. Un'immagine colorata e ricca di dettagli rende più facile qualsiasi dimensione.",
    ],
    [
      "Perché in inglese i puzzle si chiamano jigsaw?",
      "Dalle seghe sottili usate per tagliare i puzzle di legno. I primi, intorno al 1760, erano mappe incollate sul legno e ritagliate lungo i confini.",
    ],
    [
      "Nei puzzle di GameLake bisogna ruotare i pezzi?",
      "No. Ogni pezzo è già dritto, quindi devi solo capire dove va.",
    ],
  ],
  related: [
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
