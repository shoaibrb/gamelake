import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "castling-en-passant-stalemate",
  slug: "arrocco-presa-al-varco-stallo",
  game: "chess",
  title: "Arrocco, presa al varco e stallo: le regole spiegate",
  seoTitle: "Arrocco, presa al varco e stallo negli scacchi | GameLake",
  description:
    "Le tre regole degli scacchi che fanno discutere di più: come e quando arroccare, come funziona la presa al varco e perché lo stallo è patta.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**L'arrocco** sposta il re di due case verso una torre, e la torre salta sulla casa che il re ha attraversato. **La presa al varco** permette a un pedone di catturare un pedone avversario che ha appena avanzato di due case fermandosi accanto a lui, come se ne avesse mosso solo una. **Lo stallo** si ha quando chi deve muovere non è sotto scacco ma non ha nessuna mossa legale: la partita finisce patta.",
  sections: [
    {
      heading: "Che cos'è l'arrocco?",
      blocks: [
        {
          type: "p",
          text: "L'arrocco è l'unica mossa degli scacchi in cui muovi due pezzi insieme: il re e una delle tue torri. In un solo turno fai due cose utili: metti il re al riparo dietro i suoi pedoni e porti una torre verso il centro.",
        },
        {
          type: "h3",
          text: "Come si arrocca",
        },
        {
          type: "ul",
          items: [
            "**Arrocco corto (dal lato di re):** il re si sposta di due case verso la torre h (da e1 a g1 per il Bianco) e la torre salta accanto a lui (da h1 a f1). Si scrive **O-O**.",
            "**Arrocco lungo (dal lato di donna):** il re si sposta di due case verso la torre a (da e1 a c1) e la torre salta su d1. Si scrive **O-O-O**.",
          ],
        },
        {
          type: "p",
          text: "Il Nero arrocca allo stesso modo sull'ottava traversa: il re va in g8 o c8, la torre in f8 o d8. Nelle partite di torneo si muove prima il re e poi la torre, usando una sola mano.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Ke1", "Rh1"],
                ranks: [1],
              },
              alt: "La prima traversa del Bianco prima dell'arrocco: torre in a1, re in e1, torre in h1, con le case in mezzo libere.",
              caption:
                "Prima: re in e1, torri in a1 e h1, nessun pezzo in mezzo.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Kg1", "Rf1"],
                ranks: [1],
                highlight: ["e1", "h1"],
              },
              alt: "La prima traversa del Bianco dopo l'arrocco corto: re in g1, torre in f1, l'altra torre ancora in a1. Le case di partenza e1 e h1 sono evidenziate.",
              caption:
                "Dopo l'arrocco corto (O-O): re da e1 a g1, torre da h1 a f1. Case di partenza evidenziate.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Kc1", "Rd1", "Rh1"],
                ranks: [1],
                highlight: ["a1", "e1"],
              },
              alt: "La prima traversa del Bianco dopo l'arrocco lungo: re in c1, torre in d1, l'altra torre ancora in h1. Le case di partenza a1 e e1 sono evidenziate.",
              caption:
                "Dopo l'arrocco lungo (O-O-O): re da e1 a c1, torre da a1 a d1.",
            },
          ],
        },
        {
          type: "h3",
          text: "Quando non puoi arroccare",
        },
        {
          type: "p",
          text: "Puoi arroccare solo se **tutte** queste condizioni sono vere:",
        },
        {
          type: "ol",
          items: [
            "Il tuo re **non si è mai mosso** in questa partita.",
            "La torre con cui arrocchi **non si è mai mossa**.",
            "Non ci sono **pezzi tra** il re e quella torre.",
            "Il tuo re **non è sotto scacco** in questo momento.",
            "Il re **non attraversa** una casa attaccata da un pezzo avversario.",
            "Il re **non finisce sotto scacco** nella casa di arrivo.",
          ],
        },
        {
          type: "p",
          text: "Ci sono cose che molti credono vietate ma non lo sono: la **torre** può essere sotto attacco e, nell'arrocco lungo, la torre può passare su una casa attaccata (b1 o b8), perché conta solo il percorso del re. Puoi anche arroccare più avanti se prima eri sotto scacco, purché tu ne sia uscito senza muovere il re.",
        },
      ],
    },
    {
      heading: "Che cos'è la presa al varco?",
      blocks: [
        {
          type: "p",
          text: "La presa al varco (in francese «en passant», cioè «al passaggio») esiste per via del primo passo doppio del pedone. Senza questa regola, un pedone potrebbe filare oltre un pedone avversario che avrebbe potuto catturarlo se avesse avanzato di una sola casa.",
        },
        {
          type: "p",
          text: "Ecco la regola. Se un pedone avversario avanza di **due case** dalla sua casa di partenza e si ferma **proprio accanto** al tuo pedone, tu puoi catturarlo **come se avesse mosso di una sola casa**: ti sposti in diagonale sulla casa che ha saltato e il pedone avversario viene tolto dalla scacchiera.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe5", "pd5"],
            files: "abcdefgh",
            ranks: [4, 5, 6, 7],
            arrows: [["d7", "d5"]],
            dots: ["d6"],
            captures: ["d5"],
          },
          alt: "Il pedone nero è appena andato da d7 a d5, fermandosi accanto al pedone bianco in e5. Il Bianco può catturare con la presa al varco portando il pedone e5 in d6 e togliendo il pedone nero in d5.",
          caption:
            "Il Nero ha appena giocato d7-d5. Il pedone bianco in e5 può prenderlo al varco andando in d6 (puntino); il pedone in d5 (cerchiato) viene tolto.",
        },
        {
          type: "ul",
          items: [
            "Solo i **pedoni** possono catturare al varco, e solo i **pedoni** possono essere catturati così.",
            "Il tuo pedone deve trovarsi sulla sua **quinta traversa** (la 5 per il Bianco, la 4 per il Nero) perché sia possibile.",
            "Devi farlo **subito**, alla mossa immediatamente successiva. Se giochi altro, l'occasione è persa.",
            "È facoltativa, a meno che non sia la tua unica mossa legale: in quel caso devi giocarla come qualsiasi altra mossa.",
          ],
        },
      ],
    },
    {
      heading: "Che cos'è lo stallo?",
      blocks: [
        {
          type: "p",
          text: "Lo stallo si verifica quando chi deve muovere **non ha mosse legali** ma il suo re **non è sotto scacco**. La partita finisce subito in **patta**. Nessuno vince, per quanto materiale abbia in più uno dei due giocatori.",
        },
        {
          type: "p",
          text: "È un errore in cui cadono tanti principianti che stanno vincendo facilmente: catturano tutti i pezzi avversari e poi lasciano per distrazione il re solitario senza case dove andare. Ecco l'esempio classico:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["kh8", "Qg6", "Kf6"],
            files: "defgh",
            ranks: [5, 6, 7, 8],
            highlight: ["g6"],
          },
          alt: "Re nero in h8, donna bianca in g6, re bianco in f6. Tocca al Nero. Il re nero non è sotto scacco, ma g8, g7 e h7 sono tutte attaccate, quindi il Nero non ha mosse legali: stallo.",
          caption:
            "Tocca al Nero: il re in h8 non è sotto scacco, ma g8, g7 e h7 sono tutte controllate. Nessuna mossa legale, quindi è stallo e patta. Con Dg7 al posto di Dg6 sarebbe stato scacco matto.",
        },
        {
          type: "table",
          head: ["", "Re sotto scacco?", "Mosse legali?", "Risultato"],
          rows: [
            ["Scacco", "Sì", "Sì", "La partita continua; devi uscire dallo scacco"],
            ["Scacco matto", "Sì", "No", "Vince chi attacca"],
            ["Stallo", "No", "No", "Patta"],
          ],
        },
        {
          type: "tip",
          text: "Quando sei molto in vantaggio, prima di ogni mossa chiediti: «Dopo questa, il mio avversario ha una mossa legale?» Se la risposta è no e il suo re non è sotto scacco, cerca un'altra mossa.",
        },
      ],
    },
    {
      heading: "Gli altri modi per pattare una partita",
      blocks: [
        {
          type: "p",
          text: "Lo stallo è solo una delle patte possibili. Le altre che incontrerai:",
        },
        {
          type: "ul",
          items: [
            "**Triplice ripetizione:** la stessa posizione si presenta tre volte con lo stesso giocatore al tratto.",
            "**La regola delle 50 mosse:** 50 mosse per ciascun giocatore senza catture né mosse di pedone.",
            "**Materiale insufficiente:** nessuno dei due può dare scacco matto, per esempio re contro re, oppure re e alfiere contro re.",
            "**Accordo:** i due giocatori concordano la patta.",
          ],
        },
        {
          type: "p",
          text: "Gli [Scacchi](/it/giochi/scacchi/) di GameLake applicano tutte queste regole, compresi arrocco, presa al varco e promozione del pedone, così puoi allenarti contro Hops o con un amico. Sei alle prime armi con i pezzi? Parti da [come si muovono i pezzi degli scacchi](/it/guide/come-si-muovono-i-pezzi-scacchi/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Si può arroccare quando si è sotto scacco?",
      "No. Non puoi arroccare mentre il tuo re è sotto scacco, e il re non può attraversare né fermarsi su una casa attaccata. Puoi arroccare più avanti se sei uscito dallo scacco senza muovere il re.",
    ],
    [
      "Si può arroccare se la torre è sotto attacco?",
      "Sì. Devono essere sicure solo la casa di partenza del re, quella che attraversa e quella di arrivo.",
    ],
    [
      "La presa al varco è obbligatoria?",
      "No, è facoltativa e si può fare solo alla mossa immediatamente successiva all'avanzata di due case del pedone avversario. Diventa obbligatoria solo se è la tua unica mossa legale.",
    ],
    [
      "Lo stallo è una vittoria o una patta?",
      "È una patta. Se chi deve muovere non ha mosse legali e non è sotto scacco, la partita finisce patta, anche se l'altro ha molti più pezzi.",
    ],
    [
      "Qual è la differenza tra scacco matto e stallo?",
      "Nello scacco matto il re è sotto scacco e non può scappare, quindi vince chi attacca. Nello stallo il re non è sotto scacco ma il giocatore non ha mosse legali, quindi la partita è patta.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "how-to-set-up-a-chess-board",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
