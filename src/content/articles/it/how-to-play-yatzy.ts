import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-yatzy",
  slug: "regole-yatzy",
  game: "yatzy",
  title: "Come si gioca a Yatzy: regole e punteggi",
  seoTitle: "Come si gioca a Yatzy: regole, punti e full | GameLake",
  description: "Le regole dello Yatzy in parole semplici: cinque dadi, tre lanci, ogni casella, il bonus da 63 punti, full e scale. Versione classica e scandinava.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a Yatzy, nel tuo turno **lancia cinque dadi fino a tre volte**, tenendo tra un lancio e l'altro i dadi che vuoi, poi **scrivi il risultato in una casella vuota** della scheda. Ogni casella si usa una sola volta, quindi dopo 13 turni (15 nello Yatzy scandinavo) la scheda è piena e **vince chi ha il totale più alto**. Con **63 punti o più nella sezione superiore** prendi un bonus, e cinque dadi uguali, uno **Yatzy, valgono 50**.",
  sections: [
    {
      heading: "Cosa ti serve",
      blocks: [
        {
          type: "p",
          text: "Cinque dadi a sei facce, una scheda dei punti per ogni giocatore e una matita. Può giocare qualsiasi numero di persone. Lo Yatzy è il gioco di famiglia di pubblico dominio da cui deriva la versione commerciale Yahtzee: le regole sono quasi le stesse. [Gioca a Yatzy online](/it/giochi/yatzy/) e dadi, scheda e somme le fa il gioco per te.",
        },
      ],
    },
    {
      heading: "Un turno, passo dopo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Lancia tutti e cinque i dadi.",
            "Metti da parte i dadi che vuoi tenere e rilancia gli altri. Puoi cambiare idea: i dadi tenuti dopo il primo lancio si possono rilanciare al terzo.",
            "Se vuoi, fai un terzo lancio. Fermati quando sei soddisfatto.",
            "Scegli **una casella vuota** e scrivi il punteggio. Se nessuna va bene, devi comunque riempirne una, segnando 0 (la barri).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Lancio 1", dice: [4, 4, 2, 6, 4], keep: [0, 1, 4] },
              { label: "Lancio 2", dice: [4, 4, 3, 2, 4], keep: [0, 1, 4] },
              { label: "Lancio 3", dice: [4, 4, 4, 4, 4], keep: [0, 1, 2, 3, 4], pts: "Yatzy! 50" },
            ],
          },
          alt: "Tre lanci di cinque dadi. Lancio 1: 4, 4, 2, 6, 4 con i tre 4 tenuti. Lancio 2: 4, 4, 3, 2, 4 con i 4 tenuti di nuovo. Lancio 3: cinque 4, segnati come Yatzy per 50 punti.",
          caption: "Tieni i tre 4 e rilancia gli altri due dadi: al terzo lancio esce uno Yatzy.",
        },
      ],
    },
    {
      heading: "La scheda dei punti (Yatzy classico)",
      blocks: [
        {
          type: "table",
          head: ["Casella", "Cosa serve", "Punti"],
          rows: [
            ["Dagli Uno ai Sei", "Qualsiasi lancio", "Somma solo i dadi di quel numero (tre 5 nei Cinque = 15)"],
            ["Bonus superiore", "63+ da Uno a Sei", "35"],
            ["Tris", "Almeno tre dadi uguali", "Somma di tutti e cinque i dadi"],
            ["Poker", "Almeno quattro dadi uguali", "Somma di tutti e cinque i dadi"],
            ["Full", "Tre dadi di un numero e due di un altro", "25"],
            ["Scala piccola", "Quattro di fila (1-2-3-4, 2-3-4-5 o 3-4-5-6)", "30"],
            ["Scala grande", "Cinque di fila (1-2-3-4-5 o 2-3-4-5-6)", "40"],
            ["Yatzy", "Cinque dadi uguali", "50"],
            ["Chance", "Qualsiasi combinazione", "Somma di tutti e cinque i dadi"],
          ],
          caption: "Ogni Yatzy in più dopo un 50 già segnato vale +100 e fa da jolly.",
        },
      ],
    },
    {
      heading: "Cos'è un full allo Yatzy?",
      blocks: [
        {
          type: "p",
          text: "Un **full è formato da tre dadi di un numero e due di un altro**, come 3-3-3-6-6. Nello Yatzy classico vale sempre **25**, qualunque siano i numeri. Cinque dadi uguali nella maggior parte delle regole non contano come full (manca il secondo numero), a meno che non si usino come jolly.",
        },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Full", dice: [3, 3, 3, 6, 6], keep: [0, 1, 2, 3, 4], pts: "25" }] },
          alt: "Cinque dadi: 3, 3, 3, 6, 6, un full che vale 25.",
          caption: "Tre 3 e due 6: un full.",
        },
      ],
    },
    {
      heading: "Il bonus superiore",
      blocks: [
        {
          type: "p",
          text: "Somma le caselle dagli Uno ai Sei. Se il totale è **63 o più**, prendi un **bonus di 35** (50 nello Yatzy scandinavo). 63 è esattamente **tre dadi per ogni numero** (3 + 6 + 9 + 12 + 15 + 18), quindi punta ad avere almeno tre dadi in ogni casella superiore. Quattro 5 o quattro 6 compensano una casella debole.",
        },
      ],
    },
    {
      heading: "Yatzy scandinavo",
      blocks: [
        {
          type: "p",
          text: "In Danimarca, Svezia, Norvegia e Finlandia lo Yatzy ha 15 caselle e contano solo i dadi che formano la combinazione:",
        },
        {
          type: "table",
          head: ["Casella", "Punti"],
          rows: [
            ["Una coppia / Due coppie", "Solo i dadi della coppia (due 6 = 12)"],
            ["Tris / Poker", "Solo i dadi uguali"],
            ["Scala piccola 1-2-3-4-5", "15"],
            ["Scala grande 2-3-4-5-6", "20"],
            ["Full", "Somma di tutti e cinque i dadi"],
            ["Chance", "Somma di tutti e cinque i dadi"],
            ["Yatzy", "50"],
            ["Bonus (63+ nella sezione superiore)", "50"],
          ],
          caption: "Nel gioco scandinavo niente jolly e niente bonus per gli Yatzy extra.",
        },
        {
          type: "tip",
          text: "Il [gioco Yatzy di GameLake](/it/giochi/yatzy/) ha entrambe le schede: scegli Classico o Scandinavo prima di iniziare. Le caselle libere mostrano sempre quanto varrebbero i tuoi dadi, così non devi fare i conti. Vuoi migliorare? Leggi la nostra [strategia per lo Yatzy](/it/guide/strategia-yatzy/).",
        },
      ],
    },
  ],
  faq: [
    ["Quanti dadi si usano nello Yatzy?", "Cinque dadi. Li lanci tutti, poi puoi rilanciare quelli che vuoi fino a due volte nel tuo turno."],
    ["Quanti lanci si hanno nello Yatzy?", "Fino a tre per turno: il primo lancio e due rilanci. Puoi fermarti dopo uno qualsiasi."],
    ["Cos'è un full allo Yatzy?", "Tre dadi di un numero e due di un altro, come 2-2-2-5-5. Vale 25 nello Yatzy classico, o la somma dei dadi in quello scandinavo."],
    ["Cos'è una scala piccola allo Yatzy?", "Quattro dadi di fila (1-2-3-4, 2-3-4-5 o 3-4-5-6), che vale 30 nello Yatzy classico. In quello scandinavo deve essere esattamente 1-2-3-4-5, per 15 punti."],
    ["Si deve riempire una casella a ogni turno?", "Sì. Se nessuna va bene, scegli una casella in cui segnare 0. Meglio una che per te vale poco, come gli Uno."],
  ],
  related: ["yatzy-strategy", "farkle-rules", "how-to-play-shut-the-box"],
};

export default article;
