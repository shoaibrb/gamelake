import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-2048",
  slug: "come-si-gioca-a-2048",
  game: "2048",
  title: "Come si gioca a 2048: le regole per iniziare",
  seoTitle: "Come si gioca a 2048: regole per principianti | GameLake",
  description:
    "Le regole di 2048 spiegate semplici: come si muovono e si fondono le tessere, come si calcola il punteggio, quando finisce la partita e un piano per vincere.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "2048 si gioca su una griglia 4×4 di tessere numerate. Scorri il dito (o premi una freccia) e **tutte le tessere scivolano** il più lontano possibile in quella direzione; due tessere con lo **stesso numero** che si scontrano si fondono in una sola, che vale la loro somma. Dopo ogni mossa compare un nuovo 2 o 4. Crea una **tessera 2048** per vincere; la partita finisce quando la griglia è piena e nessuna tessera può fondersi.",
  sections: [
    {
      heading: "Le regole di 2048, passo dopo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**La griglia** parte con due tessere, ognuna un 2 o un 4, su una griglia 4×4.",
            "**Scorri** verso l'alto, il basso, sinistra o destra. Tutte le tessere sulla griglia scivolano in quella direzione finché non toccano il bordo o un'altra tessera.",
            "**Fusione:** quando due tessere con lo stesso numero si scontrano, diventano una sola tessera di valore doppio. 2 e 2 fanno 4, 4 e 4 fanno 8, e così via fino a 2048.",
            "**Una nuova tessera** (un 2, o ogni tanto un 4) compare in una casella vuota a caso dopo ogni mossa che cambia la griglia. Uno scorrimento che non sposta nulla non conta.",
            "**Vinci** quando crei una tessera 2048. Puoi continuare per ottenere una tessera ancora più grande e un punteggio più alto.",
            "**Perdi** quando ogni casella è piena e nessuna coppia di tessere vicine è uguale, quindi nessuno scorrimento può cambiare nulla.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 0, 0, 2],
              [0, 0, 0, 0],
              [0, 4, 0, 0],
              [0, 0, 0, 4],
            ],
            good: ["0,0", "0,3"],
          },
          alt: "Una griglia 4 per 4 con un 2 in ciascun angolo in alto e due 4 più in basso. I due 2 sono cerchiati.",
          caption:
            "Se scorri a sinistra o a destra, i due 2 si avvicinano e si fondono in un 4.",
        },
      ],
    },
    {
      heading: "Come scivolano e si fondono le tessere",
      blocks: [
        {
          type: "p",
          text: "La maggior parte dei principianti capisce subito l'idea di base. Sono questi tre dettagli a mettere in difficoltà:",
        },
        {
          type: "ul",
          items: [
            "**Una tessera si fonde una sola volta per mossa.** Quattro 2 in fila diventano due 4, non un 8. I due nuovi 4 potranno fondersi al prossimo scorrimento.",
            "**Le tessere più vicine al bordo verso cui scorri si fondono per prime.** In una riga di tre 8 scorsa a sinistra, i due 8 di sinistra si fondono e il terzo scivola accanto a loro.",
            "**Una tessera nata da una fusione non si fonde di nuovo nella stessa mossa,** anche se finisce vicino a una tessera uguale. 2, 2, 4 scorso a sinistra diventa 4, 4, non 8.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [2, 2, 2, 2],
                  [4, 0, 4, 8],
                  [2, 2, 4, 0],
                  [0, 8, 8, 8],
                ],
                swipe: "left",
              },
              alt: "Prima dello scorrimento. Riga uno: 2, 2, 2, 2. Riga due: 4, vuota, 4, 8. Riga tre: 2, 2, 4, vuota. Riga quattro: vuota, 8, 8, 8.",
              caption: "Quattro righe prima di scorrere a sinistra...",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [4, 4, 0, 0],
                  [8, 8, 0, 0],
                  [4, 4, 0, 0],
                  [16, 8, 0, 0],
                ],
              },
              alt: "Dopo lo scorrimento. Riga uno: 4, 4. Riga due: 8, 8. Riga tre: 4, 4. Riga quattro: 16, 8.",
              caption:
                "...e dopo (prima che compaia la nuova tessera). Ogni tessera si è fusa al massimo una volta.",
            },
          ],
        },
      ],
    },
    {
      heading: "Come funziona il punteggio",
      blocks: [
        {
          type: "p",
          text: "Ogni fusione aggiunge al punteggio il valore della nuova tessera. Fondere due 2 vale 4, due 64 valgono 128, e l'ultima coppia di 1024 vale 2048. Scorrere senza fondere non dà punti. Poiché ogni tessera grande nasce da tante piccole fusioni, una tessera 2048 costruita a partire dai 2 ti ha fatto guadagnare circa 20.000 punti lungo la strada.",
        },
        {
          type: "p",
          text: "GameLake conserva il tuo **miglior punteggio** per ogni modalità, così puoi vedere se stai migliorando.",
        },
      ],
    },
    {
      heading: "Quando finisce la partita?",
      blocks: [
        {
          type: "p",
          text: "La partita non è finita solo perché la griglia è piena. Finché due tessere che si toccano (affiancate o una sopra l'altra) hanno lo stesso numero, uno scorrimento può fonderle e liberare una casella. Finisce solo quando la griglia è piena **e** nessuna coppia di vicine è uguale.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 4, 2, 4],
              [4, 2, 4, 2],
              [2, 4, 2, 4],
              [4, 2, 4, 2],
            ],
          },
          alt: "Una griglia piena in cui 2 e 4 si alternano come una scacchiera, quindi nessuna coppia di tessere vicine è uguale.",
          caption:
            "Partita finita: ogni casella è piena e nessuna coppia di tessere vicine è uguale, quindi non si può muovere nulla.",
        },
      ],
    },
    {
      heading: "Un piano semplice per la tua prima vittoria",
      blocks: [
        {
          type: "p",
          text: "Scorrere a caso di solito porta a una tessera massima di 128 o 256. Questo piano per principianti porta la maggior parte delle persone molto più lontano:",
        },
        {
          type: "ol",
          items: [
            "**Scegli un angolo** (per esempio in basso a sinistra) e cerca di tenerci la tessera più grande per tutta la partita.",
            "**Scorri soprattutto in due direzioni**, giù e sinistra per quell'angolo. Usa destra quando sei bloccato, e su solo quando nient'altro si muove.",
            "**Tieni piena la riga in basso** così le tessere grandi non escono dal loro posto.",
            "**Metti le tessere in ordine** a partire dall'angolo: 256, 128, 64, 32... così una sola fusione alla fine può far partire una catena di fusioni.",
          ],
        },
        {
          type: "p",
          text: "Questa è la strategia dell'angolo in breve. La nostra guida completa, [come vincere a 2048](/it/guide/come-vincere-a-2048/), ti mostra la catena a serpente, le mosse da evitare e come rimediare quando la tessera grande viene tirata fuori dall'angolo.",
        },
      ],
    },
    {
      heading: "Errori comuni dei principianti",
      blocks: [
        {
          type: "ul",
          items: [
            "**Fondere tutto quello che vedi.** Una fusione al centro della griglia fa piacere, ma spesso sparpaglia le tessere. Chiediti se aiuta il tuo angolo.",
            "**Usare tutte e quattro le direzioni allo stesso modo.** Così la tessera più grande gira per la griglia e le nuove tessere restano intrappolate dietro di lei.",
            "**Dimenticare che le nuove tessere riempiono i buchi.** Ogni scorrimento aggiunge una tessera, quindi una mossa che apre un buco accanto alla tessera grande invita un 2 a finirci dentro.",
            "**Avere fretta.** La griglia può sembrare tranquilla e poi riempirsi in pochi scorrimenti. Rallenta quando più di metà delle caselle è occupata.",
          ],
        },
      ],
    },
    {
      heading: "Giocare a 2048 su GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modalità", "Griglia", "Annulla"],
          rows: [
            ["Facile", "5×5", "Sì, l'ultima mossa"],
            ["Medio", "4×4 (la misura classica)", "Sì, l'ultima mossa"],
            ["Difficile", "4×4", "No"],
            ["Ogni giorno", "4×4", "No"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Comandi:** scorri il dito su telefono o tablet; al computer usa le frecce o W, A, S, D.",
            "**Ogni giorno:** tutti ricevono le stesse nuove tessere negli stessi punti, quindi i punteggi giornalieri sono una gara equa. Cambia a mezzanotte.",
            "**Continua:** dopo aver creato 2048, vai avanti verso 4096 oppure inizia una nuova partita.",
          ],
        },
      ],
    },
    {
      heading: "Da dove viene 2048",
      blocks: [
        {
          type: "p",
          text: "2048 è stato creato dallo sviluppatore web italiano **Gabriele Cirulli** e pubblicato gratis online a **marzo 2014**. Era una variante di rompicapi a numeri scorrevoli già esistenti e, siccome il codice era open source, ne sono nate moltissime versioni. La griglia 4×4, i 2 e i 4 e l'obiettivo di 2048 vengono tutti da quell'originale.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è l'obiettivo di 2048?",
      "Far scivolare e fondere tessere uguali fino a creare una tessera che vale 2048. Dopo puoi continuare a giocare per un punteggio più alto.",
    ],
    [
      "Come si fondono le tessere in 2048?",
      "Quando due tessere con lo stesso numero si scontrano durante uno scorrimento, si uniscono in una sola tessera che vale la loro somma. Ogni tessera può fondersi una sola volta per mossa.",
    ],
    [
      "Perché è comparso un 4 invece di un 2?",
      "Le nuove tessere sono di solito dei 2, ma ogni tanto compare un 4. Su GameLake succede a circa una nuova tessera su dieci.",
    ],
    [
      "Quando finisce la partita a 2048?",
      "Quando ogni casella è piena e nessuna coppia di tessere vicine ha lo stesso numero, quindi nessuno scorrimento può cambiare la griglia.",
    ],
    [
      "2048 è un gioco di fortuna o di abilità?",
      "Entrambe. Dove compaiono le nuove tessere è casuale, ma è il modo in cui sistemi la griglia a decidere la maggior parte delle partite. Una strategia costante dell'angolo vince molto più spesso dello scorrere a caso.",
    ],
  ],
  related: ["how-to-win-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
