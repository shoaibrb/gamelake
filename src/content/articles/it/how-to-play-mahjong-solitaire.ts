import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mahjong-solitaire",
  slug: "come-si-gioca-a-mahjong",
  game: "mahjong",
  title: "Come si gioca a Mahjong Solitario: regole e tessere",
  seoTitle: "Come si gioca a Mahjong Solitario: regole | GameLake",
  description:
    "Regole del Mahjong Solitario: abbina coppie di tessere libere fino a svuotare il tavolo. Quando una tessera è libera, quali si abbinano e le differenze col Mahjong.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Il Mahjong Solitario è un gioco di abbinamento per una sola persona: svuoti una pila di tessere togliendo **coppie di tessere identiche**. Puoi prendere solo una tessera **libera**, cioè con **niente sopra** e con il **lato sinistro o destro scoperto**. Un fiore qualsiasi si abbina a un altro fiore qualsiasi, e una stagione qualsiasi a un'altra stagione. Usa le tessere del mahjong, ma con le regole del Mahjong a quattro giocatori non c'entra nulla.",
  sections: [
    {
      heading: "Il Mahjong Solitario non è il Mahjong",
      blocks: [
        {
          type: "p",
          text: "I nomi fanno confusione. Il **Mahjong** è un gioco per quattro persone nato in Cina nell'Ottocento: pesci e scarti le tessere per formare una mano vincente, un po' come nel ramino. Il **Mahjong Solitario** prende in prestito solo le tessere. Giochi da solo, non ci sono mani da costruire e tutto il gioco sta nel trovare le coppie.",
        },
        {
          type: "p",
          text: "È anche molto più giovane. La prima versione era un videogioco chiamato Mah-Jongg, scritto da Brodie Lockard nel 1981 per il sistema PLATO, e diventò famoso come Shanghai, pubblicato da Activision nel 1986. Oggi lo chiamano quasi tutti semplicemente Mahjong, ed è per questo che su GameLake lo trovi come Mahjong.",
        },
      ],
    },
    {
      heading: "Le regole",
      blocks: [
        {
          type: "ol",
          items: [
            "Le tessere partono impilate in uno schema su più livelli.",
            "Scegli **due tessere uguali** che siano entrambe **libere**. Escono dal tavolo.",
            "Continua ad abbinare coppie finché il tavolo è vuoto. Hai vinto.",
            "Se non resta nessuna coppia libera, sei bloccato. Nelle versioni più rigide la partita finisce lì; in molte, GameLake compresa, puoi **rimescolare** le tessere rimaste.",
          ],
        },
        {
          type: "p",
          text: "Non c'è un limite di tempo né un ordine da seguire, quindi l'unica vera regola da imparare è quando una tessera è libera.",
        },
      ],
    },
    {
      heading: "Quando una tessera è libera?",
      blocks: [
        {
          type: "p",
          text: "Una tessera è libera quando valgono entrambe queste condizioni:",
        },
        {
          type: "ul",
          items: [
            "**Non c'è niente sopra**, nemmeno in parte.",
            "**Il lato sinistro o il lato destro è scoperto**: almeno su uno dei due lati non c'è nessuna tessera a contatto. Le tessere sopra e sotto nel disegno non contano.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 P2 K3 L4 P5", "F3 L6 G1 K7 F1"],
              [". . S1 . .", ". . . . ."],
            ],
            pick: ["0,1,0", "4,1,0"],
          },
          alt: "Due file di cinque tessere con una tessera, una stagione primavera, appoggiata al centro della fila in alto. Le tessere alle estremità di ogni fila e quella sopra sono luminose; quelle al centro sono più scure. I due fiori alle estremità della fila in basso sono cerchiati di lime.",
          caption:
            "Le tessere luminose sono libere: le estremità delle file e quella sopra. I due fiori alle estremità della fila in basso formano una coppia, anche se sono fiori diversi.",
        },
        {
          type: "p",
          text: "Nel disegno, il 3 di bambù al centro della fila in alto è bloccato due volte: ha una tessera sopra e ha entrambi i lati coperti. Le tessere accanto, come il 2 di cerchi, sono bloccate solo dalle vicine: togli l'1 di caratteri all'estremità della fila e il 2 di cerchi diventa libero.",
        },
        {
          type: "tip",
          text: "Al livello Facile di GameLake le tessere bloccate sono scurite proprio così, quindi vedi al volo cosa si può giocare. A Medio e Difficile devi accorgertene da solo.",
        },
      ],
    },
    {
      heading: "Quali tessere si abbinano?",
      blocks: [
        {
          type: "p",
          text: "La maggior parte delle tessere si abbina solo con il suo **gemello esatto**: stesso disegno, stesso numero. Le eccezioni sono le tessere bonus: i **quattro fiori si abbinano tutti tra loro**, e così le **quattro stagioni**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              [
                "L1 L2 L3 L4 L5 L6 L7 L8 L9",
                "P1 P2 P3 P4 P5 P6 P7 P8 P9",
                "K1 K2 K3 K4 K5 K6 K7 K8 K9",
                "WN WE WS WW G1 G2 G3 . .",
                "F1 F2 F3 F4 S1 S2 S3 S4 .",
              ],
            ],
            dim: false,
          },
          alt: "Tutti i tipi di tessere del mahjong di GameLake: caratteri da 1 a 9, cerchi da 1 a 9, bambù da 1 a 9, quattro venti, tre draghi (rosso, verde, bianco), quattro fiori e quattro stagioni.",
          caption:
            "Le tessere di GameLake, dipinte come porcellana bianca e blu: tre semi da nove (caratteri, cerchi, bambù), quattro venti, tre draghi, quattro fiori e quattro stagioni.",
        },
        {
          type: "table",
          head: ["Gruppo", "Set classico", "GameLake", "Si abbina a"],
          rows: [
            [
              "Semi",
              "Cerchi, bambù, caratteri, 1–9",
              "Caratteri, cerchi, bambù, 1–9, con un numerino nell'angolo",
              "Stesso seme e stesso numero",
            ],
            [
              "Venti",
              "Est, Sud, Ovest, Nord",
              "I quattro venti",
              "Stesso vento",
            ],
            ["Draghi", "Rosso, verde, bianco", "中 rosso, 發 verde, cornice bianca", "Stesso drago"],
            ["Fiori", "Quattro fiori", "Quattro fiori", "Un fiore qualsiasi"],
            [
              "Stagioni",
              "Quattro stagioni",
              "Quattro stagioni",
              "Una stagione qualsiasi",
            ],
          ],
          caption:
            "Un set completo ha 144 tessere: quattro per ogni seme, vento e drago, più una per ogni fiore e stagione.",
        },
      ],
    },
    {
      heading: "Schemi e livelli",
      blocks: [
        {
          type: "p",
          text: "Lo schema classico è la **tartaruga**: tutte le 144 tessere in una forma larga e alta su più livelli. GameLake usa piramidi più alte e strette, che stanno bene sullo schermo del telefono:",
        },
        {
          type: "table",
          head: ["Livello", "Tessere", "Strati", "Aiuto"],
          rows: [
            ["Facile", "72", "2", "Tessere bloccate scurite"],
            ["Medio (e Ogni giorno)", "108", "3", "Nessuna ombreggiatura"],
            ["Difficile", "144", "3", "Nessuna ombreggiatura"],
          ],
        },
        {
          type: "p",
          text: "Difficile usa il set completo, quindi ogni tessera ha esattamente tre gemelle in giro. Facile e Medio usano solo una parte del set, perciò alcune tessere compaiono solo due volte. Ogni tavolo di GameLake è costruito giocando una partita al contrario, quindi si può sempre svuotare.",
        },
      ],
    },
    {
      heading: "Il tuo primo tavolo",
      blocks: [
        {
          type: "p",
          text: "Parti da Facile, dove l'ombreggiatura ti mostra cosa è libero. Prima di ogni coppia guarda **tutte** le tessere libere, invece di prendere la prima coppia che vedi, e preferisci le tessere in cima a una pila o in fondo a una fila lunga: toglierle scopre più tessere nuove. Se tre o quattro tessere uguali sono libere insieme, fermati e scegli le due che ne liberano di più.",
        },
        {
          type: "p",
          text: "Quando il tavolo sembra bloccato, ricontrolla lo strato più alto e le estremità di ogni fila. Spesso una coppia è lì, sotto gli occhi, e il gioco ti avvisa se davvero non ce ne sono.",
        },
      ],
    },
    {
      heading: "Rimescola, Annulla, Insegnami e punteggio",
      blocks: [
        {
          type: "ul",
          items: [
            "**Rimescola** mette le tessere rimaste in una nuova disposizione che si può ancora completare. Usalo quando non restano coppie; costa 50 punti e il risultato a tre stelle.",
            "**Annulla** ritira la tua ultima coppia (fino a 40 di fila) per 10 punti.",
            "**Insegnami** fa illuminare a Hops una coppia e ti spiega perché è una buona scelta, dopo una rapida ricerca per assicurarsi che non lasci il tavolo bloccato.",
            "**Combo:** ogni coppia vale 10 punti, e le coppie fatte a meno di quattro secondi l'una dall'altra moltiplicano il valore, fino a cinque volte.",
          ],
        },
        {
          type: "p",
          text: "Vuoi svuotare i tavoli più in fretta e senza rimescolare? Leggi la [strategia per il Mahjong Solitario](/it/guide/strategia-mahjong-solitario/). Ti piacciono i rompicapo di abbinamento? I [trucchi per Water Sort](/it/guide/trucchi-water-sort-puzzle/) e [come vincere a Campo minato](/it/guide/come-vincere-a-campo-minato/) sono le tappe giuste per continuare.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quali sono le regole del Mahjong Solitario?",
      "Togli tutte le tessere abbinando coppie di tessere libere identiche. Una tessera è libera quando non ha niente sopra e il lato sinistro o destro è scoperto. I fiori si abbinano a qualsiasi fiore e le stagioni a qualsiasi stagione.",
    ],
    [
      "Il Mahjong Solitario è lo stesso del Mahjong?",
      "No. Il Mahjong è un gioco a quattro in cui si pesca e si scarta per formare una mano. Il Mahjong Solitario è un rompicapo di abbinamento per una persona che usa soltanto le stesse tessere.",
    ],
    [
      "Perché non riesco a selezionare una tessera nel Mahjong Solitario?",
      "Perché non è libera. O ha un'altra tessera sopra, oppure ci sono tessere a contatto sia sul lato sinistro sia su quello destro. Togli prima una di quelle.",
    ],
    [
      "Le tessere fiore e stagione devono essere identiche?",
      "No. Qualsiasi fiore si abbina a qualsiasi altro fiore, e qualsiasi stagione a qualsiasi altra stagione.",
    ],
    [
      "Si può vincere ogni partita a Mahjong Solitario?",
      "Non con distribuzioni casuali: alcuni tavoli non si possono svuotare. Ogni tavolo di GameLake è costruito in modo da poterlo svuotare, e Rimescola mantiene questa garanzia.",
    ],
  ],
  related: [
    "mahjong-solitaire-strategy",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
