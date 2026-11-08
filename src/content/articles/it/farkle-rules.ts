import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-rules",
  slug: "regole-farkle",
  game: "farkle",
  title: "Regole di Farkle: come si gioca a questo gioco di dadi",
  seoTitle: "Regole di Farkle: come si gioca, passo dopo passo | GameLake",
  description:
    "Le regole di Farkle spiegate bene: cosa serve, come funziona un turno, quali dadi fanno punti, dadi caldi, cos'è un Farkle, i 500 punti per entrare e la vittoria a 10.000.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Farkle è un gioco di dadi per **due o più giocatori** che si gioca con **sei dadi**. Al tuo turno tiri tutti e sei, **metti da parte almeno un dado che fa punti** (un 1 vale 100, un 5 vale 50, tre dadi uguali valgono la faccia × 100), poi scegli: **ritirare i dadi rimasti** per fare più punti, oppure **mettere al sicuro** quello che hai. Se un tiro non ha neanche un dado che fa punti, è un **Farkle**: perdi tutti i punti di quel turno. Il primo che arriva a **10.000 punti** fa partire l'ultimo giro, e vince il punteggio più alto.",
  sections: [
    {
      heading: "Cosa serve",
      blocks: [
        {
          type: "ul",
          items: [
            "**Sei dadi normali** e un bicchiere o un vassoio per tirarli.",
            "**Due o più giocatori**: Farkle va bene per qualsiasi numero, ma da 2 a 6 è il più divertente.",
            "**Carta e penna** per segnare i punti (oppure gioca a [Farkle su GameLake](/it/giochi/farkle/), che somma tutto al posto tuo).",
          ],
        },
        {
          type: "p",
          text: "Farkle ha tanti altri nomi: **Zilch, 10.000, Ten Thousand, Hot Dice, Dix mille, Zehntausend**. Le regole qui sotto sono quelle della versione moderna più diffusa.",
        },
      ],
    },
    {
      heading: "Come funziona un turno",
      blocks: [
        {
          type: "ol",
          items: [
            "**Tira tutti e sei i dadi.**",
            "**Metti da parte almeno un dado che fa punti** (o una combinazione che fa punti). Puoi tenerne più di uno, ma ogni dado che tieni deve fare punti, e i dadi che fanno punti devono venire **dallo stesso tiro**.",
            "**Decidi: ritirare o incassare.** Ritira i dadi che non hai tenuto per provare a fare più punti, oppure incassa il totale del turno e passa i dadi.",
            "**Vai avanti** finché te la senti. A ogni tiro metti da parte almeno un altro dado che fa punti.",
            "Se un tiro **non ha nessun dado che fa punti**, hai fatto Farkle: il turno finisce e non segni niente.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Tiro 1", dice: [1, 4, 5, 2, 6, 6], keep: [0, 2], pts: "+150" },
              { label: "Tiro 2", dice: [5, 5, 5, 2], keep: [0, 1, 2], pts: "+500" },
              { label: "Incassa", dice: [], pts: "650" },
            ],
          },
          alt: "Righe di dadi. Tiro 1: 1, 4, 5, 2, 6, 6 con l'1 e il 5 cerchiati in verde lime, più 150. Tiro 2, con quattro dadi: 5, 5, 5, 2 con i tre 5 cerchiati, più 500. Poi Incassa: 650.",
          caption: "Tieni l'1 e il 5 (150), ritira quattro dadi, esce un tris di 5 (500), poi incassa 650 invece di rischiare con un solo dado.",
        },
      ],
    },
    {
      heading: "Quali dadi fanno punti",
      blocks: [
        {
          type: "table",
          head: ["Dadi", "Punti"],
          rows: [
            ["Ogni 1", "100"],
            ["Ogni 5", "50"],
            ["Tre 1", "1.000"],
            ["Tre 2 / 3 / 4 / 5 / 6", "200 / 300 / 400 / 500 / 600"],
            ["Poker (quattro uguali)", "1.000"],
            ["Cinque uguali", "2.000"],
            ["Sei uguali", "3.000"],
            ["Scala 1-2-3-4-5-6", "1.500"],
            ["Tre coppie", "1.500"],
            ["Quattro uguali + una coppia", "1.500"],
            ["Due tris", "2.500"],
          ],
          caption: "Il punteggio moderno più comune di Farkle, quello usato su GameLake.",
        },
        {
          type: "p",
          text: "Da soli, 2, 3, 4 e 6 non valgono niente: contano solo nei tris o nelle combinazioni più grandi. Trovi tutto spiegato con esempi nella nostra [tabella dei punteggi di Farkle](/it/guide/punteggi-farkle/).",
        },
      ],
    },
    {
      heading: "Cos'è un Farkle?",
      blocks: [
        {
          type: "p",
          text: "Un **Farkle** è un tiro in cui nessun dado fa punti: niente 1, niente 5, niente tris e nessuna combinazione da sei dadi. Quando succede, il turno finisce subito e **perdi tutti i punti messi da parte in quel turno**. I punti incassati nei turni precedenti sono al sicuro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Tiro 1", dice: [1, 1, 3, 4, 6, 2], keep: [0, 1], pts: "+200" },
              { label: "Tiro 2", dice: [5, 2, 3, 4], keep: [0], pts: "+50" },
              { label: "Tiro 3", dice: [2, 3, 6], dim: [0, 1, 2], pts: "Farkle!", farkle: true },
            ],
          },
          alt: "Tiro 1: 1, 1, 3, 4, 6, 2 con entrambi gli 1 cerchiati, più 200. Tiro 2: 5, 2, 3, 4 con il 5 cerchiato, più 50. Tiro 3: 2, 3, 6, tutti attenuati, con la scritta Farkle in arancione.",
          caption: "Hai messo insieme 250 punti, poi tre dadi senza nulla che faccia punti: è un Farkle, e il turno vale 0.",
        },
      ],
    },
    {
      heading: "Dadi caldi",
      blocks: [
        {
          type: "p",
          text: "Se in un turno riesci a mettere da parte **tutti e sei i dadi** come dadi che fanno punti, hai i **dadi caldi** (hot dice): riprendi tutti e sei i dadi e tirali di nuovo, tenendo i punti accumulati fino a quel momento. Non c'è limite: puoi ripartire ancora e ancora, finché non fai Farkle.",
        },
      ],
    },
    {
      heading: "Entrare in gioco (facoltativo)",
      blocks: [
        {
          type: "p",
          text: "Molti giocano con una regola della casa: la tua **prima incassata deve essere di almeno 500 punti**. Fino ad allora devi continuare a tirare finché il turno non arriva a 500 (o fai Farkle provandoci). Su GameLake è un'opzione che si chiama **500 per entrare in gioco**, disattivata di default.",
        },
      ],
    },
    {
      heading: "Vincere: 10.000 e l'ultimo giro",
      blocks: [
        {
          type: "p",
          text: "Il primo che incassa **10.000 punti o più** fissa l'obiettivo. Ogni altro giocatore ha poi **un ultimo turno** per superarlo. Dopo, **vince il punteggio più alto**. Se in quell'ultimo turno stai inseguendo chi è in testa, ricorda che devi superarlo: fermarti prima equivale a perdere.",
        },
      ],
    },
    {
      heading: "Varianti comuni",
      blocks: [
        {
          type: "ul",
          items: [
            "Le **tre coppie** a volte valgono 750 invece di 1.500.",
            "**Quattro, cinque o sei dadi uguali** a volte valgono il doppio, il triplo o il quadruplo del punteggio del tris.",
            "Alcuni tavoli aggiungono la **penalità dei tre Farkle**: se fai Farkle per tre turni di fila perdi 1.000 punti.",
            "Alcune partite sono più brevi, a **5.000** punti.",
          ],
        },
        {
          type: "p",
          text: "Mettetevi d'accordo sulle varianti prima di cominciare. Poi metti in pratica le regole con la nostra [guida alla strategia di Farkle](/it/guide/strategia-farkle/), oppure [gioca a Farkle](/it/giochi/farkle/) contro Hops, la tartaruga.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quanti dadi servono per giocare a Farkle?",
      "Sei dadi normali. Li tiri tutti e sei all'inizio di ogni turno, poi sempre meno man mano che metti da parte i dadi che fanno punti.",
    ],
    [
      "Cosa succede quando fai Farkle?",
      "Il turno finisce e perdi tutti i punti accumulati in quel turno. I punti incassati nei turni precedenti restano tuoi.",
    ],
    [
      "A Farkle devi tenere tutti i dadi che fanno punti?",
      "No. A ogni tiro devi tenere almeno un dado che fa punti, ma puoi ritirare gli altri. Tenerne meno ti lascia più dadi per il tiro successivo.",
    ],
    [
      "Si possono unire dadi di tiri diversi per fare un tris?",
      "No. Le combinazioni devono venire da un solo tiro. Due 4 in un tiro e un 4 in quello dopo non valgono niente.",
    ],
    [
      "Quanti punti servono per vincere a Farkle?",
      "10.000 nel gioco standard. Il primo che ci arriva fa partire un ultimo giro in cui tutti gli altri hanno ancora un turno.",
    ],
    [
      "Farkle è lo stesso gioco di Zilch?",
      "Sì. Zilch, 10.000, Hot Dice e Farkle sono nomi della stessa famiglia di giochi di dadi, con piccole differenze nei punteggi.",
    ],
  ],
  related: ["farkle-scoring", "farkle-strategy", "how-to-play-ludo", "how-to-keep-score-in-dominoes"],
};

export default article;
