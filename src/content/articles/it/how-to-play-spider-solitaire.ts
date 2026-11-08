import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-spider-solitaire",
  slug: "regole-solitario-spider",
  game: "spider",
  title: "Come si gioca a Solitario Spider: regole e preparazione",
  seoTitle: "Solitario Spider: regole e preparazione | GameLake",
  description:
    "Regole e preparazione del Solitario Spider: due mazzi, dieci colonne, 1, 2 o 4 semi. Come distribuire, costruire, spostare le sequenze e vincere.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Il Solitario Spider si gioca con **due mazzi** (104 carte). Distribuisci **54 carte in dieci colonne**, sei nelle prime quattro e cinque nelle altre sei, con scoperta solo la carta in cima; le altre **50** formano il tallone. Costruisci in ordine decrescente su qualsiasi seme, ma si spostano insieme solo le **sequenze dello stesso seme**. Una sequenza completa **dal Re all'Asso in un solo seme** esce dal tavolo, e vinci quando togli tutte e otto le sequenze.",
  sections: [
    {
      heading: "Cosa ti serve",
      blocks: [
        {
          type: "p",
          text: "Lo Spider si gioca con due mazzi da 52 carte mescolati insieme, senza jolly. Il gioco ha tre versioni, che prendono il nome dal numero di semi in gioco:",
        },
        {
          type: "ul",
          items: [
            "**1 seme:** tutte le 104 carte sono di picche (otto serie da Asso a Re). La versione più facile.",
            "**2 semi:** picche e cuori, quattro serie per ciascuno.",
            "**4 semi:** due mazzi completi, due serie per ogni seme. Il classico, e molto più difficile.",
          ],
        },
        {
          type: "p",
          text: "Con le carte vere giocherai quasi sempre a 4 semi, perché le altre versioni richiedono otto serie di picche. Sullo schermo puoi scegliere quella che vuoi: su GameLake **Facile** è a 1 seme, **Medio** a 2 semi e **Difficile** a 4 semi.",
        },
      ],
    },
    {
      heading: "Come si prepara il Solitario Spider",
      blocks: [
        {
          type: "ol",
          items: [
            "Mescola bene insieme i due mazzi.",
            "Distribuisci **dieci colonne** da sinistra a destra, tutte coperte, ripassando la fila più volte finché non hai distribuito **54 carte**. Le prime quattro colonne finiscono con **6 carte** e le altre sei con **5**.",
            "Scopri la **carta in cima** di ogni colonna.",
            "Metti le **50 carte** rimaste coperte da parte: è il tallone. Verranno distribuite in **cinque giri da dieci**, una carta su ogni colonna.",
            "Lascia spazio per le sequenze completate. Non ci sono fondazioni da costruire: le sequenze complete dal Re all'Asso escono semplicemente dal tavolo.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 50 }],
            topLabels: [
              { from: 0, to: 3, text: "Tallone: 50 carte = 5 giri da 10" },
            ],
            columns: [
              { down: 5, up: ["Q♠"] },
              { down: 5, up: ["8♠"] },
              { down: 5, up: ["6♠"] },
              { down: 5, up: ["Q♠"] },
              { down: 4, up: ["J♠"] },
              { down: 4, up: ["7♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["10♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["5♠"] },
            ],
            numbers: true,
          },
          alt: "Una distribuzione del Solitario Spider: il tallone di 50 carte in alto a sinistra e dieci colonne sotto. Le colonne da 1 a 4 hanno cinque carte coperte e una scoperta; le colonne da 5 a 10 hanno quattro carte coperte e una scoperta. Le carte scoperte sono Q, 8, 6, Q, J, 7, 4, 10, 4 e 5 di picche.",
          caption:
            "Una vera distribuzione a 1 seme di GameLake: 6 carte in ognuna delle prime quattro colonne, 5 nelle altre, 54 in tutto.",
        },
        {
          type: "tip",
          text: "Controllo rapido: 4 × 6 + 6 × 5 = 54 sul tavolo, e 104 − 54 = 50 nel tallone. Se il tuo tallone non ha 50 carte, a una colonna ne manca qualcuna.",
        },
      ],
    },
    {
      heading: "Le regole",
      blocks: [
        {
          type: "h3",
          text: "Costruire in ordine decrescente",
        },
        {
          type: "p",
          text: "Puoi mettere una carta scoperta su qualsiasi carta di **un valore più alto**, qualunque sia il seme o il colore: un 7 di cuori su un 8 di picche va benissimo. Sull'Asso non si mette niente, e un Re può andare solo in una colonna vuota.",
        },
        {
          type: "h3",
          text: "Spostare le sequenze: solo dello stesso seme",
        },
        {
          type: "p",
          text: "È la regola che rende lo Spider diverso dagli altri. Puoi prendere un gruppo di carte e spostarlo in un colpo solo, ma **solo se è una sequenza di un unico seme**, come 8♠ 7♠ 6♠. Una sequenza mista come 9♥ 8♠ può stare in una colonna, ma non si sposta come gruppo: dovresti spostare prima l'8♠.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 2, up: ["10♠", "9♥", "8♠", "7♠"] },
              { down: 3, up: ["9♠"] },
            ],
            ring: ["c0.2-"],
            warn: ["c0.1"],
            arrows: [["c0.2", "c1+"]],
            note: "8♠ 7♠ si spostano insieme; il 9♥ spezza la sequenza",
          },
          alt: "La colonna 1 ha due carte coperte sotto 10♠, 9♥, 8♠ e 7♠. L'8♠ e il 7♠ sono cerchiati in verde lime e una freccia li sposta sul 9♠ della colonna 2. Il 9♥ è cerchiato in arancione.",
          caption:
            "L'8♠ e il 7♠ sono dello stesso seme, quindi si spostano in coppia sul 9♠. Il 9♥ è di un altro seme, quindi non può venire con loro.",
        },
        {
          type: "h3",
          text: "Girare le carte e colonne vuote",
        },
        {
          type: "p",
          text: "Quando sposti l'ultima carta scoperta di una colonna, la carta coperta sotto si gira. Quando una colonna è completamente vuota, ci può andare **qualsiasi** carta o sequenza dello stesso seme, non solo un Re come nel Solitario classico. Le colonne vuote sono la cosa più utile del gioco.",
        },
        {
          type: "h3",
          text: "Distribuire dal tallone",
        },
        {
          type: "p",
          text: "Quando non hai più mosse utili, distribuisci dieci carte dal tallone, **una scoperta su ogni colonna**. Non puoi distribuire se c'è una colonna vuota, quindi riempi prima i buchi. (L'unica eccezione, su GameLake, è verso la fine, quando sul tavolo restano meno di dieci carte.) Dopo cinque giri il tallone è finito.",
        },
        {
          type: "h3",
          text: "Completare una sequenza",
        },
        {
          type: "p",
          text: "Appena una colonna termina con **tutte e tredici le carte di un seme, dal Re all'Asso**, quella sequenza esce dal tavolo. Su GameLake vola via da sola. Fallo otto volte (8 × 13 = 104 carte) e hai vinto.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                down: 1,
                up: ["K♥", "Q♥", "J♥", "10♥", "9♥", "8♥", "7♥", "6♥"],
              },
              { down: 2, up: ["5♥", "4♥", "3♥", "2♥", "A♥"] },
            ],
            ring: ["c0.0-"],
            arrows: [["c1.0", "c0+"]],
            note: "Da K ad A in un solo seme: la sequenza esce dal tavolo",
          },
          alt: "La colonna 1 contiene una sequenza di cuori dal Re al 6, sopra una carta coperta. La colonna 2 contiene 5, 4, 3, 2 e Asso di cuori, e una freccia li sposta sul 6 di cuori.",
          caption:
            "Spostando dal 5♥ all'A♥ sul 6♥ si completa la sequenza dal Re all'Asso di cuori: le tredici carte escono e la carta coperta si gira.",
        },
      ],
    },
    {
      heading: "1, 2 o 4 semi: quale scegliere?",
      blocks: [
        {
          type: "table",
          head: ["Semi", "Su GameLake", "Com'è"],
          rows: [
            [
              "1 seme",
              "Facile",
              "Ogni sequenza è dello stesso seme, quindi ogni sequenza si può spostare. Il posto migliore per imparare le mosse.",
            ],
            [
              "2 semi",
              "Medio e Ogni giorno",
              "Devi tenere separate picche e cuori per spostare le sequenze lunghe. Il livello che a molti dà più soddisfazione.",
            ],
            [
              "4 semi",
              "Difficile",
              "Le sequenze lunghe dello stesso seme sono rare, quindi contano molto le colonne vuote e Annulla. Molte partite si perdono anche giocando con attenzione.",
            ],
          ],
        },
        {
          type: "p",
          text: "Lo Spider si gioca con le carte vere almeno dalla metà del Novecento, ed è diventato popolarissimo quando Microsoft l'ha inserito in Windows (la prima volta nel pacchetto Plus! 98), con gli stessi livelli a 1, 2 e 4 semi. Se sei alle prime armi, comincia con 1 seme: le regole sono le stesse, c'è solo meno da sbrogliare.",
        },
      ],
    },
    {
      heading: "Come finisce la partita",
      blocks: [
        {
          type: "ul",
          items: [
            "**Vinci** quando tutte e otto le sequenze sono uscite dal tavolo.",
            "**Sei bloccato** quando il tallone è vuoto e nessuna mossa aiuta. Con le carte vere la partita finisce lì; su GameLake puoi usare Annulla fino a 40 mosse e provare un'altra strada.",
          ],
        },
        {
          type: "p",
          text: "Su GameLake, tocca una carta per mandarla nel posto migliore (prima una carta dello stesso seme), oppure trascinala. Con **Insegnami**, Hops ti evidenzia una buona mossa e ti spiega perché, per esempio perché gira una carta nascosta o svuota una colonna. Quando conosci le regole, leggi la [strategia del Solitario Spider](/it/guide/strategia-solitario-spider/) per vincere più partite.",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si prepara il Solitario Spider?",
      "Mescola insieme due mazzi e distribuisci 54 carte in dieci colonne: 6 carte nelle prime quattro, 5 nelle altre sei. Scopri la carta in cima di ogni colonna e tieni le altre 50 carte come tallone, da distribuire dieci alla volta.",
    ],
    [
      "Nel Solitario Spider si può spostare qualsiasi sequenza?",
      "No. Puoi mettere qualsiasi carta su una carta di valore più alto, ma si spostano insieme solo le sequenze dello stesso seme. Le sequenze di semi misti vanno smontate una carta alla volta.",
    ],
    [
      "Cosa può andare in una colonna vuota nello Spider?",
      "Qualsiasi carta o sequenza dello stesso seme. A differenza del Solitario classico, non deve essere per forza un Re.",
    ],
    [
      "Perché non riesco a distribuire nuove carte nel Solitario Spider?",
      "Ogni colonna deve avere almeno una carta prima di distribuire. Sposta prima una carta o una sequenza nella colonna vuota, poi distribuisci.",
    ],
    [
      "Il Solitario Spider è più difficile del Solitario normale?",
      "Con 1 seme spesso è più facile. Con 2 o 4 semi è più difficile, perché si spostano insieme solo le sequenze dello stesso seme e non puoi sapere cosa porteranno i cinque giri.",
    ],
  ],
  related: [
    "spider-solitaire-strategy",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
