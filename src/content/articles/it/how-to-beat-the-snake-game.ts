import type { TranslatedArticle } from "../types";

/** Un percorso a zigzag su righe intere, da `from` (una riga su cui si trova la testa) per `rows` righe. */
function zigzag(startX: number, row: number, dir: 1 | -1, rows: number) {
  const out: string[] = [];
  let x = startX;
  let d = dir;
  for (let y = row; y < row + rows; y++) {
    while (x >= 0 && x <= 14) {
      out.push(`${x},${y}`);
      x += d;
    }
    x -= d;
    d = d === 1 ? -1 : 1;
    if (y + 1 < row + rows) out.push(`${x},${y + 1}`);
    x += d;
  }
  return out;
}

const article: TranslatedArticle = {
  source: "how-to-beat-the-snake-game",
  slug: "come-vincere-a-snake",
  game: "snake",
  title: "Come vincere a Snake: trucchi per un punteggio alto",
  seoTitle: "Come vincere a Snake: trucchi per il record | GameLake",
  description:
    "Come battere Snake e fare il record: resta sui bordi, gira in anticipo, non entrare in spazi più piccoli del serpente, segui la coda e sfrutta le combo.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "A Snake si vince crescendo e facendo più punti possibile prima di schiantarsi, e la partita perfetta riempie tutta la griglia. Resta sui **bordi** e lascia libero il centro, **gira in anticipo** invece che all'ultimo quadretto, non infilarti mai in uno **spazio più piccolo del tuo corpo** e, quando sei lungo, **segui la coda**. Su GameLake mangiare in fretta costruisce una combo fino a ×5.",
  sections: [
    {
      heading: "Che cosa vuol dire vincere a Snake?",
      blocks: [
        {
          type: "p",
          text: "Snake non ha un ultimo livello. Ogni partita finisce quando il serpente si schianta, quindi vincere significa raggiungere un obiettivo: il tuo record, una lunghezza da battere o quello definitivo, riempire ogni quadretto della griglia.",
        },
        {
          type: "p",
          text: "Su GameLake il serpente parte lungo 3 quadretti su una griglia 15×15. Arriva a una lunghezza di **10** e la partita vale come vittoria (una stella); **18** ti dà due stelle e **30** tre stelle. Una partita perfetta riempirebbe tutti i 225 quadretti.",
        },
      ],
    },
    {
      heading: "Come funzionano i punti su GameLake",
      blocks: [
        {
          type: "table",
          head: ["Cibo", "Punti", "Crescita"],
          rows: [
            ["Mela o bacca", "10", "+1 quadretto"],
            [
              "Loto dorato",
              "50",
              "+3 quadretti (svanisce dopo circa 7 secondi)",
            ],
          ],
        },
        {
          type: "p",
          text: "I punti vengono poi moltiplicati due volte. La velocità li moltiplica per **×1 in Facile, ×2 in Medio e ×3 in Difficile**. E se mangi di nuovo entro **3,5 secondi** dall'ultimo boccone, la combo sale di uno, fino a un massimo di **×5**. Un loto dorato in Difficile con combo ×5 vale 50 × 3 × 5 = **750 punti**, quanto 75 mele normali in Facile.",
        },
        {
          type: "table",
          head: ["Velocità", "Mosse al secondo all'inizio", "Bordi"],
          rows: [
            ["Facile", "circa 7", "Si passa dall'altra parte"],
            ["Medio", "circa 9", "Si passa dall'altra parte"],
            ["Difficile", "circa 12", "Muri solidi"],
          ],
          caption:
            "Il serpente accelera anche un pochino ogni volta che cresce di 5 quadretti.",
        },
      ],
    },
    {
      heading: "Trucco 1: resta sui bordi e tieni libero il centro",
      blocks: [
        {
          type: "p",
          text: "La maggior parte degli schianti succede quando il corpo del serpente taglia la griglia in tanti spazi piccoli. Se viaggi lungo i bordi e ci torni dopo ogni boccone, il corpo resta all'esterno e il centro rimane un unico grande spazio libero. Il cibo compare sempre su un quadretto vuoto: tuffati a prenderlo e torna fuori.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "0,9",
              "0,10",
              "0,11",
              "0,12",
              "0,13",
              "0,14",
              "1,14",
              "2,14",
              "3,14",
              "4,14",
              "5,14",
              "6,14",
              "7,14",
              "8,14",
              "9,14",
              "10,14",
            ],
            food: [
              { at: "6,4", kind: "apple" },
              { at: "11,8", kind: "berry" },
            ],
            path: [
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "1,4",
              "2,4",
              "3,4",
              "4,4",
              "5,4",
              "6,4",
            ],
          },
          alt: "Una griglia 15 per 15 con i muri. Il serpente sta lungo il bordo inferiore e su per il bordo sinistro, con la testa rivolta verso l'alto. Una linea tratteggiata sale lungo il bordo sinistro e poi va in orizzontale fino a una mela in alto, verso il centro. Il centro della griglia è vuoto.",
          caption:
            "Il corpo costeggia i bordi, così il centro resta libero. Pianifica la svolta verso la mela con qualche quadretto di anticipo.",
        },
      ],
    },
    {
      heading: "Trucco 2: gira in anticipo, non davanti al cibo",
      blocks: [
        {
          type: "p",
          text: "Quando si va veloci, l'ultimo quadretto prima di un muro o del tuo corpo è il peggior posto per decidere dove andare. Scegli il percorso mentre sei ancora a qualche quadretto di distanza: in quale riga o colonna girerai e da che parte andrai dopo il boccone.",
        },
        {
          type: "p",
          text: "Per un'inversione a U veloce, premi le due svolte una subito dopo l'altra (per esempio su, poi sinistra). GameLake ricorda fino a tre svolte in ordine, quindi un doppio tocco rapido diventa un'inversione pulita invece di uno schianto. Una svolta dritta contro il tuo collo viene ignorata.",
        },
      ],
    },
    {
      heading: "Trucco 3: non entrare mai in uno spazio più piccolo del tuo corpo",
      blocks: [
        {
          type: "p",
          text: "È la regola che decide le partite lunghe. Prima di girare in uno spazio chiuso, conta più o meno i suoi quadretti. Se lo spazio è più piccolo del serpente, finirai lo spazio prima che la coda si sposti e ti apra un'uscita. Gira dall'altra parte, anche se il cibo è dentro la tasca.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            walls: true,
            body: [
              "9,6",
              "8,6",
              "7,6",
              "6,6",
              "5,6",
              "5,7",
              "5,8",
              "5,9",
              "4,9",
              "3,9",
              "2,9",
              "1,9",
              "0,9",
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "0,3",
              "0,2",
              "1,2",
              "2,2",
              "3,2",
              "4,2",
            ],
            danger: ["9,7"],
            path: ["9,5", "9,4", "9,3"],
          },
          alt: "Una griglia 10 per 10 con i muri. Un serpente di 24 quadretti scende lungo il bordo sinistro dall'alto, corre lungo il fondo e poi risale e attraversa in modo che la testa arrivi al muro di destra. Sotto la testa c'è una tasca chiusa di 12 quadretti vuoti nell'angolo in basso a destra, con l'ingresso cerchiato di arancione. Una linea tratteggiata mostra la testa che gira verso l'alto.",
          caption:
            "Un serpente di 24 quadretti non sopravvive in una tasca da 12: la coda non fa in tempo ad aprire un'uscita. Gira verso l'alto.",
        },
      ],
    },
    {
      heading: "Trucco 4: segui la coda quando sei lungo",
      blocks: [
        {
          type: "p",
          text: "La coda è l'unica parte del serpente che si allontana sempre. Su GameLake puoi persino spostarti nel quadretto che la coda sta lasciando, perché sarà libero quando ci arriva la testa (a meno che tu non abbia appena mangiato: in quel caso la coda resta ferma per un passo mentre cresci). Quando sei in trappola, inseguire la coda ti fa guadagnare tempo finché lo spazio non si riapre.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: [
              "4,4",
              "4,5",
              "4,6",
              "5,6",
              "6,6",
              "6,5",
              "6,4",
              "6,3",
              "5,3",
              "4,3",
            ],
            path: ["4,3", "5,3", "6,3"],
            food: [{ at: "8,1", kind: "berry" }],
          },
          alt: "Un serpente di 10 quadretti arrotolato in un piccolo anello, con la testa rivolta verso l'alto, sul quadretto che contiene la punta della sua coda. Una linea tratteggiata segue la coda lungo l'anello.",
          caption:
            "Spostarsi nel quadretto che la coda sta lasciando è sicuro, quindi un anello stretto può girare in tondo mentre aspetti che si apra un varco.",
        },
      ],
    },
    {
      heading: "Trucco 5: sfrutta i bordi in Facile e Medio",
      blocks: [
        {
          type: "p",
          text: "In Facile e Medio non ci sono muri: esci da un lato e rientri da quello opposto. La griglia diventa un anello e ti regala delle scorciatoie. Il cibo vicino al bordo destro può essere più vicino se vai a sinistra attraverso il muro. Ricorda che anche il tuo corpo fa il giro, quindi controlla il lato opposto prima di passare.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: ["1,4", "0,4", "9,4", "8,4", "7,4", "7,5", "7,6"],
            food: [{ at: "3,4", kind: "apple" }],
            path: ["2,4", "3,4"],
          },
          alt: "Una griglia 10 per 10 senza muri. La testa del serpente è vicino al bordo sinistro e il resto del corpo continua sul bordo destro, perché è appena passato attraverso il lato della griglia. Una mela è due quadretti davanti alla testa.",
          caption:
            "Passaggio da un lato all'altro: il serpente è uscito dal bordo destro ed è rientrato da sinistra, proprio accanto alla mela.",
        },
      ],
    },
    {
      heading: "Trucco 6: insegui il loto solo se la strada è libera",
      blocks: [
        {
          type: "p",
          text: "A volte dopo aver mangiato compare un loto dorato. Vale cinque mele, ti fa crescere di tre e mantiene viva la combo, ma svanisce dopo circa sette secondi. Vai a prenderlo quando il percorso è aperto. Infilarsi in un varco stretto per raggiungerlo è il modo classico per buttare via una partita lunga, soprattutto perché ti allunga di tre quadretti in un colpo solo.",
        },
      ],
    },
    {
      heading: "Il percorso a zigzag per una partita quasi perfetta",
      blocks: [
        {
          type: "p",
          text: "I serpenti molto lunghi hanno bisogno di un percorso fisso. Il più sicuro spazza la griglia per righe, avanti e indietro come quando si falcia un prato, così il corpo resta sempre in ordinate linee parallele e non ci sono mai tasche in cui cadere. È lento, quindi perderai le combo, ma è così che si giocano le partite più lunghe.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "9,1",
              "10,1",
              "11,1",
              "12,1",
              "13,1",
              "14,1",
              "14,0",
              "13,0",
              "12,0",
              "11,0",
              "10,0",
              "9,0",
              "8,0",
              "7,0",
              "6,0",
            ],
            food: [{ at: "4,5", kind: "apple" }],
            path: zigzag(8, 1, -1, 5),
          },
          alt: "Una griglia 15 per 15 con i muri. Il serpente corre verso destra lungo la riga in alto, poi gira verso il basso e torna a sinistra lungo la seconda riga. Una linea tratteggiata continua lo schema avanti e indietro sulle righe successive.",
          caption:
            "Come falciare il prato: righe intere avanti e indietro, così il corpo non lascia mai un vuoto in cui restare intrappolato.",
        },
        {
          type: "p",
          text: "Una nota per Difficile: la griglia 15×15 ha un numero dispari di quadretti, mentre un anello chiuso su una griglia ne visita sempre un numero pari. Quindi nessun anello può coprire tutti i 225 quadretti e la fine di una partita perfetta richiede sempre un passo fuori dallo schema.",
        },
      ],
    },
    {
      heading: "Comandi e altri piccoli vantaggi",
      blocks: [
        {
          type: "ul",
          items: [
            "**Guida** il serpente scorrendo il dito sulla griglia, con le frecce o con W, A, S, D, oppure con il pad sullo schermo.",
            "**Pausa** con il pulsante di pausa o la barra spaziatrice. Il gioco si mette in pausa da solo anche se cambi scheda.",
            "**Parti da Facile.** Passi più lenti e bordi senza muri sono il posto migliore per imparare le abitudini sui bordi e sulla coda prima dei muri di Difficile.",
            "Il tuo record viene salvato per ogni velocità, quindi confronta sempre cose simili.",
          ],
        },
        {
          type: "p",
          text: "Ti incuriosisce da dove viene il gioco? Leggi [la storia del gioco Snake](/it/guide/storia-gioco-snake/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Si può davvero battere Snake?",
      "Solo riempiendo l'intera griglia, ed è difficilissimo. La maggior parte dei giocatori punta invece a battere il proprio record o un obiettivo di lunghezza. Su GameLake, una lunghezza di 10 vale come vittoria.",
    ],
    [
      "Qual è la migliore strategia a Snake?",
      "Resta sui bordi, lascia libero il centro, pianifica le svolte in anticipo, non entrare mai in uno spazio più piccolo del tuo corpo e segui la coda quando sei lungo.",
    ],
    [
      "Come si fa un punteggio alto a Snake su GameLake?",
      "Gioca in Medio o Difficile per il moltiplicatore ×2 o ×3, mangia il cibo a meno di 3,5 secondi di distanza uno dall'altro per costruire una combo fino a ×5 e prendi i fiori di loto dorato quando la strada è libera.",
    ],
    [
      "Il serpente può passare attraverso i muri?",
      "In Facile e Medio sì: rientra dal lato opposto. In Difficile i bordi sono muri solidi e toccarne uno chiude la partita.",
    ],
    [
      "Il serpente può tornare indietro su se stesso?",
      "No. Una svolta dritta nella direzione da cui arrivi viene ignorata, quindi non puoi schiantarti contro il collo premendo il tasto sbagliato.",
    ],
  ],
  related: ["snake-game-history", "how-to-win-2048", "bubble-shooter-tips"],
};

export default article;
