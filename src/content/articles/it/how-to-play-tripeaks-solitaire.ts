import type { TranslatedArticle } from "../types";

/** One of the three peaks: its top card, then 2, 3 and 4 cards (the last row is part of the bottom row of ten). */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "8c", "7s", "3d"]];
const AFTER = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "", "3d"]];

const article: TranslatedArticle = {
  source: "how-to-play-tripeaks-solitaire",
  slug: "regole-solitario-tripeaks",
  game: "tripeaks",
  title: "Come si gioca a Solitario TriPeaks: regole e punteggio",
  seoTitle: "Come si gioca a Solitario TriPeaks: regole | GameLake",
  description:
    "Le regole del Solitario TriPeaks spiegate semplici: le tre cime, le carte coperte, una più alta o più bassa sul mazzetto, Re e Assi, il tallone e il punteggio.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Nel Solitario TriPeaks **28 carte formano tre cime sovrapposte** e le elimini una dopo l'altra su un unico mazzetto. Ogni carta scoperta e libera, cioè senza altre carte sopra, può andare sul mazzetto se è **di un valore più alta o più bassa** della carta in cima, qualunque sia il seme. Le carte si girano appena restano libere e, quando non c'è nessuna mossa, giri una carta dal tallone. **Per vincere devi svuotare tutte e tre le cime**: le serie lunghe fanno più punti.",
  sections: [
    {
      heading: "La disposizione delle carte",
      blocks: [
        {
          type: "p",
          text: "Il TriPeaks si gioca con un solo mazzo da 52 carte. La **disposizione da 28 carte** è fatta di quattro file: le **tre punte**, poi **6** carte, poi **9**, tutte coperte, e infine una **fila in basso da 10** carte scoperte. Ogni carta è coperta a metà da due carte della fila sotto, così lo schema sembra tre montagne affiancate che condividono la fila in basso.",
        },
        {
          type: "p",
          text: "Le altre **24 carte** formano il tallone. La prima viene girata a faccia in su per iniziare il **mazzetto**, e ne restano 23 da pescare.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", labels: ["Tallone", "Mazzetto"] },
          alt: "Una cima della disposizione TriPeaks: un Re in cima, poi due, tre e quattro carte, con quelle coperte in tono più scuro. Sotto, il tallone coperto e il 9 di fiori sul mazzetto.",
          caption: "Una delle tre cime. Solo la fila in basso parte scoperta; le carte più scure sono coperte nel gioco finché non restano libere.",
        },
      ],
    },
    {
      heading: "Giocare le carte sul mazzetto",
      blocks: [
        {
          type: "p",
          text: "Puoi giocare una carta quando è **scoperta e libera**, cioè senza nessuna carta sopra. Va sul mazzetto se ha **esattamente un valore in più o in meno** della carta in cima: un 8 va su un 7 o su un 9. I semi e i colori non contano. Tocca la carta, oppure trascinala sul mazzetto; in modalità **Facile** le carte giocabili si illuminano.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", ring: ["8c", "9c"], maxWidth: 300 },
              alt: "La cima con il 9 di fiori sul mazzetto. L'8 di fiori nella fila in basso e il 9 di fiori sono cerchiati di verde lime.",
              caption: "L'8♣ va sul 9♣.",
            },
            {
              diagram: { kind: "pyramid", rows: AFTER, stock: 23, waste: "7s", ring: ["6d", "7s"], maxWidth: 300 },
              alt: "La stessa cima dopo aver giocato l'8 di fiori e il 7 di picche. I due posti nella fila in basso sono vuoti, e il 6 di quadri sopra di loro è libero e cerchiato di verde lime, come il 7 di picche ora sul mazzetto.",
              caption: "Poi il 7♠ sull'8♣. Ora il 6♦ è libero, si gira e va bene anche lui.",
            },
          ],
        },
        {
          type: "p",
          text: "Una carta coperta **si gira appena le due carte che la coprono sono sparite**. Prima non la vedi, quindi ogni carta nuova è una sorpresa che può far continuare la tua serie.",
        },
      ],
    },
    {
      heading: "Re e Assi",
      blocks: [
        {
          type: "table",
          head: ["Livello", "Re e Assi", "Esempio"],
          rows: [
            ["Facile", "Sono vicini (Q–K–A–2)", "Un Re va su un Asso o su una Regina"],
            ["Medio e Ogni giorno", "Sono vicini (Q–K–A–2)", "Un Asso va su un Re o su un 2"],
            ["Difficile", "Non sono vicini", "Un Re va solo su una Regina, un Asso solo su un 2"],
          ],
          caption: "Nella maggior parte dei TriPeaks i valori si chiudono ad anello. In Difficile si gioca senza.",
        },
      ],
    },
    {
      heading: "Il tallone",
      blocks: [
        {
          type: "p",
          text: "Quando nessuna carta va bene, tocca il tallone: la carta in cima si gira sul mazzetto e diventa quella su cui giocare. Il numero sul tallone indica quante carte restano. Il tallone si scorre **una volta sola**. Pescare interrompe anche la tua serie, quindi gioca prima tutto ciò che ha senso giocare.",
        },
      ],
    },
    {
      heading: "Come funziona il punteggio",
      blocks: [
        {
          type: "p",
          text: "Ogni carta che giochi dalle cime allunga la tua **serie**. La prima carta di una serie vale **10**, la seconda **20**, la terza **30** e così via, quindi le serie lunghe valgono molto più di quelle corte. Girare una carta del tallone fa partire una nuova serie. Il contatore **Serie** sopra il tavolo mostra a che punto sei.",
        },
        {
          type: "table",
          head: ["Lunghezza della serie", "Punti della serie"],
          rows: [
            ["1 carta", "10"],
            ["3 carte", "60"],
            ["5 carte", "150"],
            ["10 carte", "550"],
          ],
          caption: "Una serie da 10 vale 550; due serie da 5 valgono solo 300.",
        },
        {
          type: "ul",
          items: [
            "**Punte delle cime**: +150 ciascuna, e **+500** per l'ultima, quella che fa vincere la partita.",
            "**Carte avanzate nel tallone**: +25 per ogni carta ancora nel tallone quando vinci.",
            "**Velocità**: un bonus a tempo se vinci entro 4 minuti in Facile, 6 in Medio e Ogni giorno, o 8 in Difficile.",
            "**Livello**: il totale raddoppia in Medio e Ogni giorno e triplica in Difficile.",
          ],
        },
        {
          type: "p",
          text: "Le stelle dipendono dal tallone: vinci con 3 o più carte avanzate per due stelle, con 8 o più per tre. Nella schermata finale vedi anche la tua **Serie migliore**.",
        },
      ],
    },
    {
      heading: "Vincere, perdere e Annulla",
      blocks: [
        {
          type: "p",
          text: "Vinci quando **tutte e tre le cime sono vuote**, cioè tutte le 28 carte. Se il tallone è finito e nessuna carta libera va bene, non hai più mosse. Non tutte le distribuzioni casuali del TriPeaks si possono risolvere, ma ogni partita su GameLake è stata **verificata da un risolutore** con le regole del suo livello, quindi si può sempre vincere. **Annulla** riprende le mosse indietro (anche punteggio e serie), e **Riprova questa partita** riparte dalla stessa distribuzione.",
        },
      ],
    },
    {
      heading: "Livelli, Ogni giorno e Insegnami",
      blocks: [
        {
          type: "table",
          head: ["Modalità", "Re e Assi", "Partite"],
          rows: [
            ["Facile", "Sono vicini", "Le più semplici; le carte giocabili si illuminano"],
            ["Medio", "Sono vicini", "Partite più toste"],
            ["Difficile", "Non sono vicini", "Quelle che un giocatore occasionale raramente completa"],
            ["Ogni giorno", "Sono vicini", "Una sola partita al giorno, uguale per tutti"],
          ],
        },
        {
          type: "p",
          text: "Sei bloccato? Premi **Insegnami**. Hops chiede al risolutore una mossa che lasci la partita vincibile, la evidenzia e ti dice in una riga perché, per esempio che gira una carta coperta o fa partire una serie lunga. Non svela mai una carta coperta. Se le cime non si possono più svuotare, ti consiglia di annullare qualche mossa.",
        },
      ],
    },
    {
      heading: "La prima partita, passo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Guarda la carta in cima al mazzetto e cerca tutte le carte scoperte di un valore sopra o sotto.",
            "Preferisci le carte che **girano** una carta coperta.",
            "Mantieni la serie più a lungo che puoi: ogni carta vale più della precedente.",
            "Quando nessuna carta va bene, gira una carta del tallone e inizia una nuova serie.",
            "Continua finché non sono sparite le punte di tutte e tre le cime.",
          ],
        },
        {
          type: "p",
          text: "Per le tattiche, leggi la [guida alla strategia del Solitario TriPeaks](/it/guide/strategia-solitario-tripeaks/). Il [Solitario Golf](/it/guide/regole-solitario-golf/) usa la stessa regola di una carta su o giù in un giro da nove buche, e il [Solitario Spider](/it/guide/regole-solitario-spider/) e il [Solitario Piramide](/it/guide/regole-solitario-piramide/) sono ottimi passi successivi. Oppure [gioca subito a Solitario TriPeaks](/it/giochi/solitario-tripeaks/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si gioca a Solitario TriPeaks?",
      "Gioca sul mazzetto ogni carta scoperta e libera che sia di un valore più alta o più bassa della carta in cima, qualunque sia il seme. Le carte si girano quando restano libere. Quando nessuna va bene, gira una carta dal tallone. Per vincere devi svuotare tutte e tre le cime.",
    ],
    [
      "Quante carte ci sono in ogni fila del TriPeaks?",
      "Tre punte, poi 6, poi 9, poi una fila in basso da 10: in tutto 28 carte. Solo la fila in basso parte scoperta. Le altre 24 carte formano il tallone.",
    ],
    [
      "Nel TriPeaks un Re può andare su un Asso?",
      "In Facile, Medio e Ogni giorno sì: Re e Asso sono vicini, quindi un Re va su un Asso o su una Regina. In Difficile i valori non si chiudono ad anello.",
    ],
    [
      "Come funziona il punteggio del TriPeaks?",
      "Ogni carta di una serie vale 10 in più della precedente (10, 20, 30…), e pescare dal tallone fa partire una nuova serie. Le punte delle cime aggiungono 150 (l'ultima 500), le carte avanzate nel tallone 25 ciascuna, e una vittoria veloce dà un bonus a tempo.",
    ],
    [
      "Chi ha inventato il TriPeaks?",
      "Il TriPeaks è stato creato da Robert Hogue nel 1989. È un parente stretto del più antico Solitario Golf, giocato su tre cime invece che su sette colonne.",
    ],
  ],
  related: ["tripeaks-solitaire-strategy", "how-to-play-golf-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-spider-solitaire"],
};

export default article;
