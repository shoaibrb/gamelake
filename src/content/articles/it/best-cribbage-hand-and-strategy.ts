import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "best-cribbage-hand-and-strategy",
  slug: "miglior-mano-cribbage-strategia",
  game: "cribbage",
  title: "La migliore mano a cribbage e la strategia per fare più punti",
  seoTitle: "Migliore mano a cribbage (29) e strategia | GameLake",
  description: "Le mani più alte a cribbage (29, 28, 24), cosa scartare nel crib, quali carte tenere e come fare pegging per vincere le partite combattute.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "La mano migliore a cribbage vale **29**: tre 5 e il Fante in mano, con il **quarto 5 come carta di cut, dello stesso seme del Fante**. Fa otto quindici (16), un poker (12) e His Nobs (1). Per fare punti a ogni mano, **tieni cinque, figure e dieci, coppie e scale**, scarta le carte migliori che avanzano nel **tuo crib** e le peggiori in quello dell'avversario, e nel pegging **non lasciare mai il conteggio a 5 o a 21**.",
  sections: [
    {
      heading: "Le mani più alte a cribbage",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["5♣"] }, { up: ["5♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c3", "c4"], note: "La mano da 29: il J♠ ha lo stesso seme del 5♠ di cut" },
          alt: "La mano da 29: 5 di cuori, 5 di fiori, 5 di quadri e Fante di picche, con il 5 di picche come carta di cut. Il Fante e la carta di cut sono cerchiati.",
          caption: "29: il Fante fa 15 con ognuno dei quattro 5, i 5 fanno 15 in quattro modi a tre a tre, il poker vale 12 e His Nobs 1.",
        },
        {
          type: "table",
          head: ["Mano + cut", "Punti", "Perché"],
          rows: [
            ["5-5-5-J + 5 (Fante dello stesso seme del cut)", "29", "8 quindici, poker, His Nobs"],
            ["5-5-5-5 + qualsiasi 10, J, Q o K", "28", "8 quindici, poker"],
            ["5-5-5-J + 5 (Fante di un altro seme)", "28", "come sopra, senza His Nobs"],
            ["4-4-5-5 + 6, oppure 4-5-5-6 + 4", "24", "4 quindici, 2 coppie, 4 scale da tre"],
            ["3-3-3-3 + 9", "24", "6 quindici, poker"],
          ],
          caption: "Un 29 esce circa una volta ogni 216.000 mani. La maggior parte dei giocatori non ne vede mai uno.",
        },
      ],
    },
    {
      heading: "Cosa scartare nel crib",
      blocks: [
        {
          type: "p",
          text: "Lo scarto è la decisione più importante del cribbage. Tieni quattro carte, ma in realtà scegli **una mano e un crib** insieme:",
        },
        {
          type: "ul",
          items: [
            "**Il tuo crib (hai dato tu):** scarta carte che fanno punti insieme: un 5, una coppia, due carte che fanno 15 (7-8, 6-9, 5-10) o carte vicine (6-7). Ogni punto lì è tuo.",
            "**Il crib dell'avversario:** scarta carte lontane tra loro che non possono fare 15 insieme, come un Re e un 9, o una Donna e un 2. **Non scartare mai un 5** nel suo crib, se puoi evitarlo: con tutte le figure e i dieci del mazzo, un 5 è la carta migliore che un crib possa ricevere.",
            "**Tieni combinazioni che il cut può migliorare:** 6-7-8 con un 9 può diventare una scala più lunga con un cut di 5, 6, 7, 8, 9 o 10.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♦"] }, { up: ["5♣"] }, { up: ["6♥"] }, { up: ["6♠"] }, { up: ["K♦"] }, { up: ["9♣"] }], ring: ["c0", "c1", "c2", "c3"], warn: ["c4", "c5"], note: "Hops ha ricevuto queste carte: K e 9 vanno nel suo crib" },
          alt: "Sei carte: 4 di quadri, 5 di fiori, 6 di cuori, 6 di picche, Re di quadri e 9 di fiori. Le prime quattro sono cerchiate in verde lime e sono da tenere; il Re e il 9 sono cerchiati in arancione e sono da scartare.",
          caption: "Tieni 4-5-6-6 (doppia scala, 2 quindici: 12 prima del cut). K e 9 non fanno niente insieme nel crib di Hops.",
        },
      ],
    },
    {
      heading: "Strategia nel pegging",
      blocks: [
        {
          type: "ol",
          items: [
            "**Apri con una carta sotto il 5** (un Asso o un 4). Niente di ciò che l'avversario gioca dopo può fare 15. Il 4 è l'apertura classica.",
            "**Evita di lasciare il conteggio a 5 o a 21.** Sedici carte da dieci darebbero all'avversario 15 o 31 per 2 punti.",
            "**Pensaci prima di fare coppia.** Fare coppia con la sua carta vale 2 per te, ma se ha la terza, lui ne fa 6.",
            "**Attenzione alle scale.** Se gioca un 7 sul tuo 6, un 5 o un 8 gli fa una scala da tre subito dopo.",
            "**Tieni una carta bassa per la fine.** Un Asso o un 2 spesso prende il 31 o il punto dell'ultima carta.",
          ],
        },
      ],
    },
    {
      heading: "Leggere il tabellone",
      blocks: [
        {
          type: "p",
          text: "Verso la fine, il punteggio decide come giocare. In media un giocatore fa circa 26 punti ogni due mani (pegging, mano e crib), quindi guarda quanto manca a te e all'avversario per arrivare a 121:",
        },
        {
          type: "ul",
          items: [
            "**Sei in vantaggio:** gioca sul sicuro. Scarta in modo difensivo, evita coppie e scale rischiose e tieni basso il pegging dell'avversario.",
            "**Sei dietro:** rischia. Tieni la mano con il punteggio potenziale più alto e punta a grandi giocate nel pegging.",
            "**Contare per primi conta.** Chi non ha dato conta per primo. Quando i due giocatori sono vicini, può vincere prima che venga contata la mano di chi ha dato.",
          ],
        },
        {
          type: "tip",
          text: "Allenati con il [gioco del Cribbage di GameLake](/it/giochi/cribbage/): Insegnami ti mostra le due carte migliori da scartare e la migliore da giocare nel pegging, con la spiegazione, e Hops Difficile valuta ogni possibile carta di cut. Sei alle prime armi con il conteggio? Parti dal [punteggio del cribbage](/it/guide/punteggio-cribbage/).",
        },
      ],
    },
  ],
  faq: [
    ["Qual è la mano migliore a cribbage?", "Il 29: 5-5-5 e un Fante in mano, con il quarto 5 come carta di cut dello stesso seme del Fante. Vale 16 per i quindici, 12 per il poker e 1 per His Nobs."],
    ["Qual è la seconda mano migliore a cribbage?", "Il 28: quattro 5 con un cut qualsiasi da dieci o figura, oppure 5-5-5-J con un 5 di cut di seme diverso dal Fante."],
    ["Quanto è rara una mano da 29 a cribbage?", "Circa 1 mano su 216.000. Molti giocatori non ne vedono mai una in tutta la vita."],
    ["Si dovrebbe mai scartare un 5 nel crib dell'avversario?", "Quasi mai. Un 5 fa 15 con ogni 10, Fante, Donna e Re, quindi è la singola carta migliore che un crib possa ricevere."],
    ["Qual è la carta migliore con cui aprire a cribbage?", "Un 4 o una carta più bassa, così l'avversario non può fare 15 con la risposta. Il 4 è l'apertura classica: ti lascia le carte basse per più avanti nel conteggio."],
    ["Il cribbage è fortuna o abilità?", "Un po' di entrambe. Le carte decidono le singole mani, ma su molte partite scarti giusti e pegging attento vincono molto più spesso."],
  ],
  related: ["how-to-play-cribbage", "cribbage-scoring", "pinochle-bidding-strategy"],
};

export default article;
