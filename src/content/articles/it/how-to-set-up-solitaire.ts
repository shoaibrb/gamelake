import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-set-up-solitaire",
  slug: "come-si-prepara-il-solitario",
  game: "solitaire",
  title: "Come si prepara il Solitario con le carte vere",
  seoTitle: "Come si prepara il Solitario con le carte | GameLake",
  description:
    "Prepara il Solitario classico con un mazzo vero: 7 colonne, 28 carte, solo l'ultima scoperta, 24 nel tallone. Passo passo con schema e regole.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Mescola un mazzo da 52 carte e distribuisci **sette colonne** da sinistra a destra: 1 carta nella prima, 2 nella seconda, fino a 7 nell'ultima, in tutto **28 carte**. Solo l'ultima carta di ogni colonna è scoperta. Le altre **24 carte** restano coperte e formano il tallone. Lascia spazio sopra le colonne per le quattro pile di base.",
  sections: [
    {
      heading: "Cosa serve",
      blocks: [
        {
          type: "p",
          text: "Il gioco che di solito chiamiamo Solitario è il **Klondike**, la versione che quasi tutti conoscono dal computer. Ti serve un mazzo da 52 carte, senza jolly, e un tavolo abbastanza grande per una fila di sette carte più un'altra fila sopra. Tutto qui.",
        },
      ],
    },
    {
      heading: "Come distribuire il Solitario, passo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Mescola** bene il mazzo. Dopo una partita finita le carte sono quasi ordinate per seme, quindi dai più mescolate decise.",
            "**Primo giro:** metti una carta **scoperta** per iniziare la prima colonna a sinistra. Poi metti una carta **coperta** su ciascuno dei sei posti a destra. Ora hai sette colonne da una carta ciascuna.",
            "**Secondo giro:** salta la prima colonna. Metti una carta **scoperta** sulla seconda colonna, poi una carta **coperta** su ciascuna delle colonne dalla terza alla settima.",
            "**Continua così:** a ogni giro parti da una colonna più a destra, con la prima carta scoperta e le altre coperte. Al settimo giro metti una sola carta scoperta sulla settima colonna.",
            "**Controlla:** le colonne devono avere 1, 2, 3, 4, 5, 6 e 7 carte, ciascuna con una sola carta scoperta in cima. Sono 28 carte.",
            "**Tallone:** metti le 24 carte rimaste coperte sopra la prima colonna. Lascia accanto un posto per gli scarti (le carte che girerai).",
            "**Pile di base:** lascia quattro spazi sopra le colonne di destra, uno per ogni seme. All'inizio sono vuoti.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "setup" },
          alt: "Schema del Solitario. Fila in alto: il tallone di 24 carte coperte, gli scarti vuoti e quattro spazi vuoti per le pile di base. Sotto: sette colonne da 1 a 7 carte, da sinistra a destra, con solo l'ultima carta scoperta.",
          caption:
            "Una distribuzione appena fatta: sette colonne da 1 a 7 carte (solo l'ultima scoperta), il tallone di 24 carte in alto a sinistra e quattro pile di base vuote in alto a destra.",
        },
        {
          type: "tip",
          text: "Una carta per colonna a ogni giro è il metodo tradizionale. Se preferisci distribuire una colonna alla volta va bene lo stesso, purché il mazzo sia ben mescolato: metti le carte coperte e gira l'ultima alla fine.",
        },
      ],
    },
    {
      heading: "I nomi di ogni parte",
      blocks: [
        {
          type: "table",
          head: ["Parte", "Dove", "A cosa serve"],
          rows: [
            [
              "Tableau (colonne)",
              "Le sette colonne",
              "Dove si svolge quasi tutto il gioco. Qui costruisci in ordine decrescente, alternando i colori.",
            ],
            [
              "Tallone",
              "Mazzetto coperto, in alto a sinistra",
              "Le 24 carte non distribuite. Le giri quando finiscono le mosse.",
            ],
            [
              "Scarti",
              "Accanto al tallone",
              "Le carte girate dal tallone. L'ultima è disponibile per giocare.",
            ],
            [
              "Pile di base",
              "Quattro spazi, in alto a destra",
              "Una per seme, da costruire dall'Asso al Re. Riempile tutte e quattro per vincere.",
            ],
          ],
        },
        {
          type: "p",
          text: "Quindi, se ti chiedi **quante file ci sono nel Solitario**, la risposta è **sette colonne** nel tableau (c'è chi le chiama file o pile), più tallone, scarti e quattro pile di base sopra.",
        },
      ],
    },
    {
      heading: "Come si gioca una volta preparato",
      blocks: [
        {
          type: "ul",
          items: [
            "**Obiettivo:** spostare tutte le 52 carte sulle quattro pile di base, ogni seme dall'Asso fino al Re.",
            "**Costruire nel tableau:** metti una carta su una carta scoperta di un valore più alto e di **colore opposto**. Un 9 rosso va su un 10 nero; un 6 nero va su un 7 rosso.",
            "**Spostare sequenze:** puoi spostare insieme un'intera sequenza di carte scoperte, purché la sua carta più bassa si adatti al punto in cui la metti.",
            "**Girare le carte:** quando sposti l'ultima carta scoperta di una colonna, gira la carta coperta che sta sotto.",
            "**Colonne vuote:** in una colonna vuota può andare solo un Re, o una sequenza che inizia con un Re.",
            "**Il tallone:** gira le carte dal tallone sugli scarti. L'ultima carta degli scarti può andare nel tableau o su una pila di base. Quando il tallone finisce, rigira gli scarti per formare un nuovo tallone.",
          ],
        },
        {
          type: "h3",
          text: "Pesca 1 o pesca 3?",
        },
        {
          type: "p",
          text: "Con **pesca 1** giri una carta alla volta dal tallone e a ogni giro passano tutte. Con **pesca 3** ne giri tre alla volta e puoi giocare solo l'ultima, quindi alcune carte restano sepolte finché l'ordine non cambia. Pesca 1 è più facile ed è la scelta migliore mentre impari. Alcune regole di casa, e sistemi di punteggio come il Vegas, limitano anche quante volte puoi ripassare il tallone.",
        },
      ],
    },
    {
      heading: "Errori comuni nella preparazione",
      blocks: [
        {
          type: "ul",
          items: [
            "**Troppe carte scoperte.** All'inizio solo l'ultima carta di ogni colonna è scoperta.",
            "**Conto sbagliato.** Se il tallone non ha 24 carte, una colonna ha il numero sbagliato. Ricontrolla: da 1 a 7.",
            "**Colonne costruite al contrario.** La colonna con una carta sta a sinistra e quella con sette a destra (specchiarle non cambia il gioco, ma questo è lo schema standard che tutti descrivono).",
            "**Jolly lasciati nel mazzo.** Il Solitario classico usa 52 carte.",
          ],
        },
        {
          type: "p",
          text: "Vuoi evitare di mescolare? Su GameLake le carte le distribuisce il gioco: pesca 1 in Facile e in Ogni giorno, pesca 3 in Medio e Difficile, e ogni distribuzione è controllata da un risolutore, così si può sempre vincere. Quando sei pronto per la strategia, leggi [come vincere a Solitario](/it/guide/come-vincere-a-solitario/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quante carte si distribuiscono nel Solitario?",
      "28 carte in sette colonne (1, 2, 3, 4, 5, 6 e 7 carte), con l'ultima carta di ogni colonna scoperta. Le altre 24 carte formano il tallone.",
    ],
    [
      "Quante file ci sono nel Solitario?",
      "Sette colonne nel tableau, a volte chiamate file o pile. Sopra ci sono il tallone, gli scarti e quattro spazi per le pile di base.",
    ],
    [
      "Quali carte sono scoperte nel Solitario?",
      "All'inizio solo l'ultima carta di ciascuna delle sette colonne. Giri la carta successiva ogni volta che le carte scoperte di una colonna vengono spostate.",
    ],
    [
      "Quante carte ci sono nel tallone?",
      "24. Un mazzo da 52 carte meno le 28 distribuite nel tableau.",
    ],
    [
      "Si può giocare a Solitario con due mazzi?",
      "Il Klondike classico usa un solo mazzo. Il [Solitario Spider](/it/giochi/solitario-spider/) è il popolare gioco a due mazzi, con dieci colonne.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-win-solitaire",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
