import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "cribbage-scoring",
  slug: "punteggio-cribbage",
  game: "cribbage",
  title: "Punteggio del Cribbage: come contare una mano (con tabella)",
  seoTitle: "Punteggio Cribbage: come contare una mano | GameLake",
  description: "Come contare una mano a cribbage: quindici, coppie, scale, colore e nobs, tabella completa dei punti, punti del pegging ed esempi passo passo.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per contare una mano a cribbage, prendi le tue **quattro carte più la carta scoperta (starter)** e somma: **2 punti per ogni combinazione che fa 15**, **2 per ogni coppia**, **1 per ogni carta in una scala** di tre o più, **4 per un colore di quattro carte** (5 se anche lo starter è dello stesso seme) e **1 per il Fante del seme dello starter** (His Nobs). Conta in quest'ordine e dillo ad alta voce: \"quindici due, quindici quattro, e una coppia fa sei.\"",
  sections: [
    {
      heading: "Tabella dei punti del cribbage",
      blocks: [
        {
          type: "table",
          head: ["Combinazione", "Punti", "Quando"],
          rows: [
            ["Quindici (carte la cui somma fa 15)", "2 ciascuna", "Pegging e conteggio"],
            ["Coppia", "2", "Pegging e conteggio"],
            ["Tris (pair royal)", "6", "Pegging e conteggio"],
            ["Poker (double pair royal)", "12", "Pegging e conteggio"],
            ["Scala di 3, 4 o 5 carte", "1 per carta", "Pegging e conteggio"],
            ["Colore: 4 carte dello stesso seme in mano", "4 (5 con lo starter)", "Conteggio (solo mano)"],
            ["Colore nella crib (tutte e 5 le carte)", "5", "Conteggio (crib)"],
            ["His Nobs: Fante del seme dello starter", "1", "Conteggio"],
            ["His Heels: lo starter è un Fante", "2 al mazziere", "Alzata"],
            ["Esattamente 31", "2", "Pegging"],
            ["Go, o l'ultima carta", "1", "Pegging"],
          ],
          caption: "Valore delle carte: Asso = 1, dal 2 al 10 il valore scritto, Fante, Donna e Re = 10.",
        },
      ],
    },
    {
      heading: "Come contare una mano, passo dopo passo",
      blocks: [
        {
          type: "p",
          text: "Contare è facile se segui sempre lo stesso ordine. Guarda tutte e cinque le carte (le tue quattro più lo starter) e scorri questa lista:",
        },
        {
          type: "ol",
          items: [
            "**Quindici.** Trova ogni gruppo diverso di carte che fa 15: due carte, tre, quattro o tutte e cinque. Ogni gruppo vale 2 punti.",
            "**Coppie.** Ogni coppia di carte dello stesso valore fa 2. Un tris contiene tre coppie (6), un poker sei coppie (12).",
            "**Scale.** Una scala è formata da tre o più carte in sequenza, il seme non conta. Vale 1 punto per carta. Se una carta è doppia, la scala si conta due volte: 4-5-5-6 sono due scale da tre.",
            "**Colore.** Quattro carte della mano dello stesso seme: 4. Se anche lo starter è di quel seme: 5.",
            "**Nobs.** Un Fante in mano dello stesso seme dello starter: 1.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♥"] }, { up: ["5♣"] }, { up: ["6♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c4"], note: "Mano di quattro carte + starter (cerchiato)" },
          alt: "Una mano di cribbage: 4 di cuori, 5 di fiori, 6 di quadri e Fante di picche, con il 5 di picche come starter, cerchiato.",
          caption: "Esempio: 4♥ 5♣ 6♦ J♠ con lo starter 5♠ vale 17.",
        },
        {
          type: "p",
          text: "Contiamo l'esempio: **quindici** 4+5+6 due volte (una con ciascun 5) e 5+J due volte: quattro quindici, **8**. **Coppia** di 5: **2** (10 finora). **Scale** 4-5-6 due volte, una con ciascun 5: **6** (16). **Nobs**: il J♠ ha lo stesso seme dello starter 5♠: **1**. Totale **17**. Detto ad alta voce: \"quindici due, quattro, sei, otto, una coppia fa dieci, doppia scala sedici, e nobs diciassette.\"",
        },
      ],
    },
    {
      heading: "Scorciatoie per le scale",
      blocks: [
        {
          type: "table",
          head: ["Carte", "Nome", "Punti per scale e coppie"],
          rows: [
            ["4-5-5-6", "Doppia scala da tre", "8 (due scale da 3 + una coppia)"],
            ["4-5-5-6-7", "Doppia scala da quattro", "10 (due scale da 4 + una coppia)"],
            ["4-5-5-5-6", "Tripla scala", "15 (tre scale da 3 + un tris)"],
            ["4-4-5-5-6", "Doppia doppia scala", "16 (quattro scale da 3 + due coppie)"],
          ],
          caption: "I quindici e il nobs si contano in più rispetto a questi punti.",
        },
      ],
    },
    {
      heading: "Contare la crib",
      blocks: [
        {
          type: "p",
          text: "La crib si conta esattamente come una mano, dal mazziere, dopo la sua mano. Una sola differenza: **un colore nella crib richiede tutte e cinque le carte** (le quattro della crib e lo starter) dello stesso seme. Quattro carte dello stesso seme nella crib non valgono nulla.",
        },
      ],
    },
    {
      heading: "Punteggi impossibili",
      blocks: [
        {
          type: "p",
          text: "Nessuna mano può valere **19, 25, 26 o 27**. Per questo i giocatori scherzano sulla \"mano da diciannove\" quando non fanno nemmeno un punto. La mano migliore possibile vale 29: trovi tutto in [le migliori mani di cribbage](/it/guide/miglior-mano-cribbage-strategia/).",
        },
        {
          type: "tip",
          text: "Nel [gioco del Cribbage di GameLake](/it/giochi/cribbage/) ogni conteggio viene detto ad alta voce e ogni gruppo di punti si illumina uno alla volta, così puoi controllare il tuo calcolo.",
        },
      ],
    },
  ],
  faq: [
    ["Come si contano i quindici a cribbage?", "Trova ogni combinazione diversa di carte (due o più) che fa 15, contando Fante, Donna e Re come 10. Ogni combinazione vale 2 punti. La stessa carta può far parte di più quindici."],
    ["Quanto vale una scala a cribbage?", "1 punto per carta: una scala di tre vale 3, di quattro 4, di cinque 5. Una carta doppia crea una doppia scala, che si conta due volte."],
    ["Il colore vale anche nella crib?", "Solo se tutte e cinque le carte, le quattro della crib e lo starter, sono dello stesso seme. In quel caso vale 5 punti."],
    ["Quanto vale His Nobs?", "1 punto: un Fante nella tua mano o nella crib dello stesso seme dello starter."],
    ["Qual è la mano media a cribbage?", "Poco meno di 5 punti in media, crib esclusa. La maggior parte delle mani vale tra 2 e 10 punti: 8 è una buona mano, 12 o più è ottima."],
    ["Si può fare 19 a cribbage?", "No. 19, 25, 26 e 27 sono impossibili, perciò \"19\" è il modo di dire per una mano da zero punti."],
  ],
  related: ["how-to-play-cribbage", "best-cribbage-hand-and-strategy"],
};

export default article;
