import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-okey",
  slug: "regole-okey",
  game: "okey",
  title: "Regole di Okey: come si gioca al gioco turco con le tessere",
  seoTitle: "Regole di Okey: tessere, okey e punteggio | GameLake",
  description:
    "Regole di Okey per principianti: le 106 tessere, l'indicatore e l'okey jolly, la distribuzione, pesca e scarto, scale, tris, sette coppie, chiusura e punteggio.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Okey è un gioco turco con le tessere per **quattro giocatori** e **106 tessere**: i numeri da 1 a 13 in quattro colori, due copie ciascuno, più due falsi jolly. Ogni giocatore riceve 14 tessere (chi inizia ne ha 15). Al tuo turno **peschi una tessera** dal mazzo al centro o quella che il vicino di sinistra ha appena scartato, poi **ne scarti una**. Vince la mano il primo che riesce a sistemare **14 tessere in scale e tris**, oppure in **sette coppie**. L'**okey**, la tessera di valore subito superiore all'indicatore scoperto, fa da jolly.",
  sections: [
    {
      heading: "Le tessere",
      blocks: [
        {
          type: "p",
          text: "Un set di Okey ha **106 tessere**: i numeri da **1 a 13** in **quattro colori** (rosso, giallo, blu e nero), **due copie ciascuno**, per un totale di 104, più **due falsi jolly** (sahte okey). I giocatori siedono attorno a un tavolo, ognuno con il proprio supporto (ıstaka).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Rosso", tiles: ["r1", "r2", "r3", "r4", "r5", "r6", "r7"] },
              { label: "Giallo", tiles: ["y1", "y2", "y3", "y4", "y5", "y6", "y7"] },
              { label: "Blu", tiles: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"] },
              { label: "Nero", tiles: ["k1", "k2", "k3", "k4", "k5", "k6", "k7"] },
              { label: "Falsi jolly", tiles: ["J", "J"] },
            ],
          },
          alt: "Tessere di Okey da 1 a 7 nei quattro colori: rosso con un punto, giallo con un triangolo, blu con un quadrato e nero con un rombo; sotto, due tessere falso jolly con una stella verde.",
          caption: "Quattro colori da 1 a 13 (qui da 1 a 7), due copie di ogni tessera e due falsi jolly.",
        },
      ],
    },
    {
      heading: "L'indicatore e l'okey",
      blocks: [
        {
          type: "p",
          text: "Dopo la distribuzione, una tessera viene scoperta: è l'**indicatore** (gösterge). La tessera **di valore subito superiore e dello stesso colore** è l'**okey** di questa mano, e entrambe le sue copie sono **jolly**: possono sostituire qualsiasi tessera ti serva. Dopo il 13 torna l'1, quindi se l'indicatore è un 13 nero, l'okey è l'1 nero.",
        },
        {
          type: "diagram",
          diagram: { kind: "okey", indicator: "y7", okey: "y8", rows: [{ tiles: ["b4", "b5", "y8", "b7"], sets: [[0, 3]] }], wild: ["0,2"] },
          alt: "L'indicatore, un 7 giallo, con una freccia verso l'okey, un 8 giallo cerchiato d'oro. Sotto, una scala con 4 blu, 5 blu, l'8 giallo che fa da 6 blu e 7 blu, sottolineata in verde lime.",
          caption: "Indicatore 7 giallo, quindi l'8 giallo è l'okey. Qui sostituisce il 6 blu che manca.",
        },
        {
          type: "p",
          text: "I due **falsi jolly** non sono jolly: ognuno vale come il **numero e il colore dell'okey**. Se l'okey è l'8 giallo, un falso jolly è semplicemente un 8 giallo.",
        },
      ],
    },
    {
      heading: "La distribuzione",
      blocks: [
        {
          type: "p",
          text: "Tutte le tessere vengono mescolate coperte e disposte in pile. Chi inizia riceve **15 tessere**, tutti gli altri **14**. Le tessere rimaste formano il mazzo al centro. Chi inizia comincia **scartando** una tessera, così ne ha 14 anche lui.",
        },
      ],
    },
    {
      heading: "Un turno: pesca una tessera, scartane una",
      blocks: [
        {
          type: "ol",
          items: [
            "**Pesca una tessera**: la prima del mazzo al centro oppure quella appena scartata dal giocatore alla tua **sinistra**.",
            "**Sistema il tuo supporto.** Raggruppa le tessere in combinazioni mentre giochi.",
            "**Scarta una tessera** scoperta alla tua destra. Il giocatore dopo di te può prenderla.",
          ],
        },
        {
          type: "p",
          text: "Si gioca verso **destra** (in senso antiorario), come si usa in Turchia. Alla fine del turno hai sempre 14 tessere.",
        },
      ],
    },
    {
      heading: "Scale, tris e coppie",
      blocks: [
        {
          type: "ul",
          items: [
            "**Scala (seri):** 3 o più tessere **dello stesso colore in sequenza**, come 4-5-6 rosso. Un 1 può seguire un 13 (12-13-1), ma la scala non può \"girare l'angolo\" (13-1-2 non è valida).",
            "**Tris (per):** 3 o 4 tessere con **lo stesso numero in colori diversi**, come 9 rosso, 9 blu, 9 nero. Due tessere dello stesso colore non possono stare nello stesso tris.",
            "**Sette coppie (çift):** invece di scale e tris, puoi chiudere con **sette coppie** di tessere identiche.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Scala", tiles: ["r4", "r5", "r6", "r7"], sets: [[0, 3]] },
              { label: "Scala (13-1)", tiles: ["b12", "b13", "b1"], sets: [[0, 2]] },
              { label: "Tris", tiles: ["r9", "b9", "k9"], sets: [[0, 2]] },
              { label: "Non è un tris", tiles: ["y3", "y3", "k3"] },
            ],
            warn: ["3,0", "3,1"],
          },
          alt: "Quattro file. Una scala con 4, 5, 6, 7 rossi. Una scala con 12, 13, 1 blu. Un tris di 9 rosso, blu e nero. Infine 3 giallo, 3 giallo, 3 nero, con i due 3 gialli cerchiati d'arancione.",
          caption: "Le scale sono dello stesso colore in sequenza; i tris hanno lo stesso numero in colori diversi. Due 3 gialli non possono stare nello stesso tris.",
        },
      ],
    },
    {
      heading: "Chiudere la mano",
      blocks: [
        {
          type: "p",
          text: "Quando, dopo aver pescato, le tue **14 tessere formano tutte delle combinazioni** (o sette coppie), appoggia la 15ª tessera coperta sul mazzo al centro e mostra il tuo supporto: hai **chiuso** (bitirmek) e vinci la mano.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            indicator: "k10",
            okey: "k11",
            rows: [
              { tiles: ["r3", "r4", "r5", "", "y7", "b7", "k7", "r7"], sets: [[0, 2], [4, 7]] },
              { tiles: ["b10", "k11", "b12", "b13", "", "k1", "k2", "k3"], sets: [[0, 3], [5, 7]], note: "✓" },
            ],
            wild: ["1,1"],
          },
          alt: "Un supporto pronto a chiudere, con indicatore 10 nero e okey 11 nero. Fila in alto: 3-4-5 rosso e quattro 7 in quattro colori. Fila in basso: 10 blu, l'11 nero okey che fa da 11 blu, 12 blu, 13 blu, poi 1-2-3 nero. Ogni combinazione è sottolineata.",
          caption: "Quattordici tessere in quattro combinazioni, con l'okey che riempie il buco nella scala blu. È ora di chiudere.",
        },
        {
          type: "p",
          text: "Se il mazzo al centro finisce prima che qualcuno chiuda, la mano è patta e nessuno perde punti.",
        },
      ],
    },
    {
      heading: "Il punteggio",
      blocks: [
        {
          type: "p",
          text: "Nei vari caffè l'Okey si conta in molti modi. Il gioco a punti più diffuso, quello usato su GameLake, funziona così:",
        },
        {
          type: "table",
          head: ["Cosa è successo", "Ogni altro giocatore perde"],
          rows: [
            ["Una chiusura normale", "2 punti"],
            ["Chiudere scartando l'okey", "4 punti"],
            ["Chiudere con sette coppie", "4 punti"],
            ["Sette coppie e scarto dell'okey", "8 punti"],
            ["Mostrare il gemello dell'indicatore al primo turno", "1 punto"],
          ],
          caption: "Tutti partono con 20 punti (10 in una partita breve).",
        },
        {
          type: "p",
          text: "La partita finisce quando qualcuno arriva a **0**, e vince il giocatore con il **punteggio più alto**.",
        },
      ],
    },
    {
      heading: "Mostrare l'indicatore",
      blocks: [
        {
          type: "p",
          text: "Se hai in mano l'**altra copia della tessera indicatore**, puoi mostrarla al tuo **primo turno** e tutti gli altri giocatori perdono 1 punto. Dopo il primo turno è troppo tardi.",
        },
      ],
    },
    {
      heading: "Gioca a Okey online",
      blocks: [
        {
          type: "p",
          text: "[Okey su GameLake](/it/giochi/okey/) ti porta a un tavolo con la tartaruga Hops e i suoi amici dello stagno Pip e Shelly, con tre livelli di difficoltà. Tocca **Scale**, **Tris** o **Coppie** per ordinare il tuo supporto, trascina le tessere per sistemarle e premi **Insegnami** perché Hops ti indichi la tessera da prendere o da scartare. Puoi anche invitare online fino a tre amici. La nostra [guida alla strategia di Okey](/it/guide/strategia-okey/) ti spiega come vincere più mani.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quante tessere ci sono in Okey?",
      "106: i numeri da 1 a 13 in quattro colori, due copie ciascuno (104), più due falsi jolly.",
    ],
    [
      "Come si trova la tessera okey?",
      "Guarda l'indicatore scoperto. L'okey è la tessera di valore subito superiore dello stesso colore; dopo il 13 viene l'1. Entrambe le copie dell'okey sono jolly.",
    ],
    [
      "Cos'è il falso jolly in Okey?",
      "Una tessera con una stella o un quadrifoglio che vale come il numero e il colore dell'okey. Non è un jolly.",
    ],
    [
      "13 e 1 possono stare nella stessa scala?",
      "Sì, 12-13-1 è una scala. Ma la scala non può girare l'angolo: 13-1-2 non è valida.",
    ],
    [
      "Quante tessere servono per chiudere a Okey?",
      "Quattordici tessere in scale e tris (o sette coppie), più una quindicesima tessera che appoggi sul mazzo al centro per chiudere.",
    ],
    [
      "Okey è lo stesso gioco di 101 Okey?",
      "No. Nel 101 Okey cali le combinazioni sul tavolo quando raggiungono 101 punti. L'Okey classico si vince completando tutto il supporto.",
    ],
  ],
  related: ["okey-strategy", "how-to-play-dominoes", "how-to-play-mahjong-solitaire"],
};

export default article;
