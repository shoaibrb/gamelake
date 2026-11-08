import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-cribbage",
  slug: "regole-cribbage",
  game: "cribbage",
  title: "Come si gioca a Cribbage: le regole per principianti",
  seoTitle: "Come si gioca a Cribbage: regole per 2 giocatori | GameLake",
  description: "Le regole del cribbage in parole semplici: distribuzione e crib, la carta di partenza, il pegging fino a 31, il conteggio e la corsa a 121.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a cribbage, ogni giocatore riceve **6 carte e ne getta 2 nel crib**, una mano bonus per chi distribuisce. Si scopre una carta di **partenza**, poi si calano le carte a turno, facendo punti con **15, coppie, scale e 31** senza mai superare 31. Alla fine si **contano le mani, e poi il crib, insieme alla carta di partenza**. I punti si segnano con i pioli sul tabellone e **vince chi arriva per primo a 121**.",
  sections: [
    {
      heading: "Cosa serve",
      blocks: [
        {
          type: "p",
          text: "Un mazzo da 52 carte, un tabellone da cribbage con i pioli e due giocatori. Gli assi sono bassi (valgono 1), le carte numeriche valgono il loro numero e Jack, Regina e Re valgono 10. [Gioca a cribbage online](/it/giochi/cribbage/) e distribuzione, conteggio e pegging sono fatti per te.",
        },
        {
          type: "ul",
          items: [
            "**Obiettivo:** essere il primo a segnare 121 punti.",
            "**Valore delle carte** per le somme: A = 1, da 2 a 10 = il numero stesso, J, Q, K = 10.",
            "**Ordine per le scale:** A, 2, 3 … 10, J, Q, K. L'asso è sempre basso, quindi Q-K-A non è una scala.",
          ],
        },
      ],
    },
    {
      heading: "1. La distribuzione e il crib",
      blocks: [
        {
          type: "p",
          text: "Si alza una carta per decidere chi distribuisce per primo: chi pesca la carta più bassa fa il mazziere. Il mazziere dà **sei carte a testa**, una alla volta. Poi ogni giocatore sceglie **due carte da gettare coperte nel crib**. Il crib appartiene al mazziere e viene contato a fine mano: quindi il mazziere getta carte che fanno punti insieme, l'avversario ne getta che non ne fanno. Il mazzo passa all'altro giocatore a ogni mano.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["6♣"] }, { up: ["7♦"] }, { up: ["J♠"] }, { up: ["K♥"] }, { up: ["2♣"] }], ring: ["c0", "c1", "c2", "c3"], warn: ["c4", "c5"], note: "Tieni le quattro carte cerchiate; il K e il 2 vanno nel crib." },
          alt: "Sei carte: 5 di cuori, 6 di fiori, 7 di quadri, Jack di picche, Re di cuori e 2 di fiori. Le prime quattro sono cerchiate in verde lime come carte da tenere; il Re e il 2 sono cerchiati in arancione come carte da gettare.",
          caption: "Una tipica prima scelta: tieni la scala 5-6-7 con il Jack (5 + J = 15), getta il Re e il 2.",
        },
      ],
    },
    {
      heading: "2. La carta di partenza (e His Heels)",
      blocks: [
        {
          type: "p",
          text: "Chi non distribuisce alza il mazzo e il mazziere scopre la carta in cima: è la **carta di partenza**. Non si gioca, ma nel conteggio vale come quinta carta sia per le mani sia per il crib. **Se la carta di partenza è un Jack, il mazziere segna subito 2 punti**: si chiama **His Heels**.",
        },
      ],
    },
    {
      heading: "3. Il pegging: il gioco fino a 31",
      blocks: [
        {
          type: "p",
          text: "Chi non distribuisce cala la prima carta scoperta e dice il suo valore. Poi si gioca una carta a testa, dicendo il **totale corrente**. Fai punti in base a ciò che la tua carta provoca:",
        },
        {
          type: "table",
          head: ["Cali una carta che…", "Punti"],
          rows: [
            ["porta il totale esattamente a **15**", "2"],
            ["porta il totale esattamente a **31**", "2"],
            ["fa **coppia** con la carta appena giocata", "2"],
            ["forma un **tris** consecutivo (pair royal)", "6"],
            ["forma un **poker** consecutivo", "12"],
            ["completa una **scala** di 3 o più carte con quelle appena giocate (in qualsiasi ordine)", "1 per carta"],
            ["è l'**ultima carta** prima di un Go o della fine del gioco", "1"],
          ],
          caption: "I punti del pegging. Arrivare esattamente a 31 vale 2 in totale, non 2 più 1.",
        },
        {
          type: "p",
          text: "**Il totale non può mai superare 31.** Se non puoi calare nessuna carta senza superare 31, di' **Go**. L'avversario continua a calare carte finché può, poi segna 1 punto per il go (o 2 se arriva esattamente a 31). Il totale riparte da 0 con il giocatore successivo e si va avanti finché entrambe le mani sono vuote. L'ultima carta in assoluto del gioco vale 1 punto.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["7♣"] }, { up: ["8♥"] }, { up: ["6♦"] }, { up: ["9♠"] }], ring: ["c1", "c3"], note: "7 → 15, poi 21, poi 30" },
          alt: "Quattro carte calate in fila: 7 di fiori, 8 di cuori, 6 di quadri e 9 di picche. L'8 e il 9 sono cerchiati.",
          caption: "7 poi 8 fa 15 per 2 punti. Il 6 porta a 21 e forma la scala 6-7-8 per 3. Il 9 porta a 30 e forma la scala di quattro, 6-7-8-9, per 4.",
        },
      ],
    },
    {
      heading: "4. Lo show: il conteggio delle mani",
      blocks: [
        {
          type: "p",
          text: "Dopo il gioco ogni giocatore riprende in mano le sue quattro carte e le conta **insieme alla carta di partenza**. **Conta per primo chi non distribuisce**, poi il mazziere, che infine conta anche il crib. Contare per primi conta molto a fine partita: se chi non distribuisce arriva a 121, la mano del mazziere non viene nemmeno contata.",
        },
        {
          type: "ul",
          items: [
            "**Quindici:** ogni diversa combinazione di carte che somma 15 vale 2.",
            "**Coppie:** ogni coppia vale 2 (quindi un tris vale 6 e un poker 12).",
            "**Scale:** 1 punto per carta in ogni scala di 3 o più carte.",
            "**Colore:** quattro carte dello stesso seme in mano valgono 4, oppure 5 se anche la carta di partenza è dello stesso seme. Il crib fa punti con il colore solo se tutte e cinque le carte coincidono.",
            "**His Nobs:** il Jack dello stesso seme della carta di partenza vale 1.",
          ],
        },
        {
          type: "p",
          text: "La nostra [guida al punteggio del cribbage](/it/guide/punteggio-cribbage/) spiega passo passo come contare una mano, con una tabella completa dei punti.",
        },
      ],
    },
    {
      heading: "5. Vincere la partita",
      blocks: [
        {
          type: "p",
          text: "Ogni giocatore muove due pioli: quello posteriore salta davanti a quello anteriore tanti buchi quanti sono i punti appena fatti, così la distanza tra i due mostra l'ultimo punteggio. **Chi arriva per primo a 121 vince all'istante**, anche a metà pegging o a metà show. Se lo sconfitto non ha raggiunto 91 punti è uno **skunk** (spesso contato come doppia vittoria), e sotto i 61 è un **doppio skunk**.",
        },
        {
          type: "tip",
          text: "Nel [cribbage di GameLake](/it/giochi/cribbage/) Hops conta ogni mano ad alta voce (quindici due, quindici quattro…) così impari il conteggio giocando, e Insegnami ti mostra le due carte migliori da gettare.",
        },
      ],
    },
  ],
  faq: [
    ["Quante carte si ricevono a cribbage?", "Nel cribbage a due giocatori ognuno riceve 6 carte e ne getta 2 nel crib, tenendone 4. In tre si ricevono 5 carte a testa più una carta dal mazzo nel crib, e in quattro 5 a testa, giocando a squadre di due."],
    ["Chi conta per primo a cribbage?", "Conta per primo chi non distribuisce (il pone), poi il mazziere conta la sua mano, poi il mazziere conta il crib. Anche il pegging comincia da chi non distribuisce."],
    ["Cosa ottiene il mazziere a cribbage?", "Il crib, una seconda mano di quattro carte fatta con le due carte che ogni giocatore ha scartato, contata insieme alla carta di partenza. Il mazziere segna anche 2 punti se la carta di partenza è un Jack (His Heels)."],
    ["Cosa succede se non puoi giocare a cribbage?", "Di' Go. L'altro giocatore continua a calare le carte che stanno sotto il 31 e segna 1 punto per il go, o 2 se arriva esattamente a 31. Poi il totale riparte da zero."],
    ["Cos'è uno skunk a cribbage?", "Vincere arrivando a 121 prima che lo sconfitto raggiunga 91 punti. Sotto i 61 è un doppio skunk. Molti giocatori contano lo skunk come due partite vinte."],
    ["Quanto dura una partita di cribbage?", "Di solito dai 15 ai 25 minuti in due. Online, con il conteggio fatto per te, una partita a 121 dura spesso circa 10 minuti."],
  ],
  related: ["cribbage-scoring", "best-cribbage-hand-and-strategy", "how-to-play-pinochle"],
};

export default article;
