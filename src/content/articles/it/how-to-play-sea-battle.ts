import type { TranslatedArticle } from "../types";

const fleet = [
  { r: 1, c: 1, len: 5 },
  { r: 3, c: 8, len: 4, vertical: true },
  { r: 4, c: 1, len: 3 },
  { r: 6, c: 4, len: 3, vertical: true },
  { r: 9, c: 7, len: 2 },
];

const article: TranslatedArticle = {
  source: "how-to-play-sea-battle",
  slug: "regole-battaglia-navale",
  game: "battleship",
  title: "Come si gioca a Battaglia navale: regole e preparazione",
  seoTitle: "Regole di Battaglia navale e preparazione | GameLake",
  description:
    "Le regole di Battaglia navale per principianti: griglia 10×10, flotta di cinque navi, come posizionarle, colpi, acqua e colpito, affondamento e vittoria.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "In Battaglia navale, due giocatori nascondono ciascuno una flotta di navi su una **griglia 10×10**, poi a turno chiamano una casella per sparare sulla griglia dell'avversario. Chi difende risponde **colpito** o **acqua**, e una nave **affonda** quando tutte le sue caselle sono state colpite. Vince chi affonda per primo tutta la flotta nemica.",
  sections: [
    {
      heading: "Che cosa serve",
      blocks: [
        {
          type: "p",
          text: "Battaglia navale è un gioco di intuito per due giocatori che si fa con carta e penna da generazioni. Ogni giocatore ha bisogno di due griglie 10×10: una per le proprie navi e una per segnare i colpi sparati all'avversario. Di solito le colonne hanno le lettere **da A a J** e le righe i numeri **da 1 a 10**, così ogni casella ha un nome come B2 o I7.",
        },
        {
          type: "p",
          text: "Giocando online, i conti li fa il gioco per te. Su GameLake giochi contro **Hops la tartaruga**: vedi il tuo mare con le tue navi, il mare di Hops resta nascosto e ogni colpo e ogni acqua vengono segnati in automatico.",
        },
      ],
    },
    {
      heading: "La flotta",
      blocks: [
        {
          type: "table",
          head: ["Lunghezza della nave", "Quante", "Caselle"],
          rows: [
            ["5 caselle", "1", "5"],
            ["4 caselle", "1", "4"],
            ["3 caselle", "2", "6"],
            ["2 caselle", "1", "2"],
            ["**Totale**", "**5 navi**", "**17**"],
          ],
          caption: "La flotta di GameLake, uguale per entrambi i giocatori.",
        },
        {
          type: "p",
          text: "È la flotta più comune e significa che 17 caselle su 100 nascondono una nave. Alcune versioni su carta usano più navi, ma più piccole: mettetevi d'accordo sulla flotta prima di iniziare.",
        },
      ],
    },
    {
      heading: "Come posizionare le navi",
      blocks: [
        {
          type: "ol",
          items: [
            "Metti ogni nave in **linea retta**, in orizzontale o in verticale. Niente navi in diagonale.",
            "Ogni casella di una nave deve stare **dentro la griglia** e le navi non possono sovrapporsi.",
            "Su GameLake le navi **non si toccano mai**, nemmeno negli angoli: attorno a ogni nave c'è sempre almeno una casella d'acqua. Molti giocatori su carta usano la stessa regola.",
            "Tieni segreta la tua disposizione. Su carta, siediti in modo che l'avversario non veda la tua griglia.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: Array(10).fill(".........."),
            boats: fleet,
          },
          alt: "Una griglia 10 per 10 con le lettere da A a J in orizzontale e i numeri da 1 a 10 in verticale. Una nave da 5 caselle è in orizzontale da B2 a F2. Una nave da 4 caselle scende in verticale da I4 a I7. Una nave da 3 è in orizzontale da B5 a D5, un'altra scende in verticale da E7 a E9, e una nave da 2 è in orizzontale da H10 a I10. Nessuna nave ne tocca un'altra.",
          caption:
            "Una flotta valida: cinque navi in linea retta, nessuna a contatto con le altre, nemmeno in diagonale.",
        },
        {
          type: "p",
          text: "Su GameLake non devi trascinare le navi una per una. Premi **Mescola navi** finché la disposizione ti convince, poi **Inizia la battaglia**. Ogni disposizione rispetta le regole qui sopra.",
        },
      ],
    },
    {
      heading: "A turno: come si spara",
      blocks: [
        {
          type: "ol",
          items: [
            "Al tuo turno **chiami una casella** sulla griglia dell'avversario (su GameLake la tocchi).",
            "L'avversario risponde **acqua** se la casella è vuota o **colpito** se c'è un pezzo di nave. Segna il risultato: GameLake mostra un colpo con un segno arancione e l'acqua con un anello bianco.",
            "Quando tutte le caselle di una nave sono state colpite, chi difende dice **affondata**. GameLake rivela la nave affondata sulla griglia.",
            "Su GameLake, un **colpo o un affondamento ti dà un altro tiro**. Dopo un'acqua tocca a Hops sparare sul tuo mare.",
            "Spari per primo tu. Si va avanti finché una flotta non è distrutta.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            coords: true,
            rows: [
              "....o.....",
              ".......o..",
              "..o.......",
              "eeeee...t.",
              "exxxe...x.",
              "eeeee...x.",
              "......o.t.",
              ".o........",
              "......o...",
              ".........o",
            ],
            boats: [{ r: 4, c: 1, len: 3, sunk: true }],
          },
          alt: "Il mare di Hops a metà partita. Una nave affondata da 3 caselle è in orizzontale da B5 a D5, e le caselle attorno sono barrate perché vuote. Due colpi sono in colonna su I5 e I6, con le caselle sopra e sotto, I4 e I7, cerchiate come prossimi tiri. Anelli bianchi segnano l'acqua altrove.",
          caption:
            "A metà partita: una nave affondata (le caselle barrate attorno sono per forza acqua) e due colpi in colonna. Il prossimo tiro va su I4 o I7.",
        },
      ],
    },
    {
      heading: "Tenere il conto su carta",
      blocks: [
        {
          type: "p",
          text: "Se giochi con carta e penna, segnare tutto con ordine evita le discussioni. Sulla seconda griglia annota i tuoi colpi: una croce per ogni colpito e un puntino per ogni acqua. Segna allo stesso modo i colpi dell'avversario sulla tua griglia, così entrambi sapete sempre quali caselle sono già state chiamate. Tieni un elenco della flotta e spunta ogni nave che affonda.",
        },
        {
          type: "p",
          text: "Dì ogni colpo ad alta voce con lettera e numero («C7») e rispondi sempre con sincerità e subito. Il gioco funziona solo se entrambi vi fidate delle risposte: è anche per questo che giocare online contro Hops è comodo, perché il computer non bara.",
        },
      ],
    },
    {
      heading: "Come si vince",
      blocks: [
        {
          type: "p",
          text: "Affonda tutte e cinque le navi dell'avversario, cioè tutte le 17 caselle, prima che lui affondi le tue. Su GameLake la schermata finale mostra quanti colpi hai sparato e la tua precisione, così alla prossima partita puoi provare a vincere con meno tiri.",
        },
      ],
    },
    {
      heading: "Differenze di regole in cui puoi imbatterti",
      blocks: [
        {
          type: "p",
          text: "Battaglia navale si gioca con carta e penna da tanto tempo, quindi ogni famiglia e ogni paese ha le sue varianti. Ecco le differenze più comuni:",
        },
        {
          type: "table",
          head: ["Regola", "GameLake", "Alternativa comune"],
          rows: [
            [
              "Dopo un colpo",
              "Spari ancora",
              "Un solo tiro per turno, colpito o acqua (la regola abituale del gioco da tavolo in scatola)",
            ],
            [
              "Navi a contatto",
              "Vietato, nemmeno in diagonale",
              "Permesso, purché le navi non si sovrappongano",
            ],
            [
              "Dire quale nave è affondata",
              "La nave affondata compare sulla griglia",
              "Chi difende dice «affondata» e spesso il nome della nave",
            ],
            [
              "Tiri per turno",
              "Uno alla volta",
              "Variante a salve: un tiro per ognuna delle tue navi ancora a galla",
            ],
          ],
        },
        {
          type: "p",
          text: "La regola del non contatto rende il gioco più simile a un rompicapo: appena una nave affonda, sai che tutte le caselle attorno sono vuote.",
        },
      ],
    },
    {
      heading: "Tre consigli per cominciare",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cerca a scacchiera.** La nave più piccola è lunga due caselle, quindi copre sempre una casella di ciascun colore. Se spari solo su un colore, trovi tutte le navi con la metà dei tiri.",
            "**Dopo un colpo, prova le quattro caselle attorno.** Quando hai due colpi in fila, continua lungo quella linea finché la nave non affonda.",
            "**Salta l'acqua attorno alle navi affondate.** Su GameLake le navi non si toccano mai, quindi quelle caselle sono sempre vuote.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seabattle",
            rows: [
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
              "c.c.c.c.c.",
              ".c.c.c.c.c",
            ],
            boats: fleet,
          },
          alt: "La stessa flotta con dei puntini su una casella sì e una no, a scacchiera. Ogni nave copre almeno un puntino.",
          caption:
            "Puntini su metà delle caselle: ogni nave poggia su almeno uno di essi.",
        },
        {
          type: "p",
          text: "Anche i tre livelli di Hops giocano in modo diverso. A **Facile** spara a caso ma finisce le navi che colpisce; a **Medio** cerca a scacchiera; a **Difficile** calcola dove è più probabile che stiano le tue navi.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quante navi ci sono in Battaglia navale?",
      "Su GameLake cinque: una da 5 caselle, una da 4, due da 3 e una da 2, per un totale di 17 caselle. Le versioni su carta a volte usano una flotta diversa.",
    ],
    [
      "Le navi possono toccarsi in Battaglia navale?",
      "Non su GameLake: ogni nave ha almeno una casella d'acqua attorno, diagonali comprese. Alcune versioni su carta e da tavolo permettono il contatto.",
    ],
    [
      "Si spara di nuovo dopo un colpo?",
      "Su GameLake sì: un colpo o un affondamento ti fa sparare ancora. In alcune versioni, comprese le regole abituali del gioco in scatola, ogni giocatore spara una volta per turno qualunque sia il risultato.",
    ],
    [
      "Battaglia navale è lo stesso gioco di Battleship?",
      "È lo stesso classico gioco navale di intuito che molti conoscono con il nome del gioco da tavolo americano, qui giocato su una carta nautica con barche di legno. Griglia, flotta e idea sono le stesse; cambiano solo poche regole.",
    ],
    [
      "Chi comincia a Battaglia navale?",
      "Su GameLake spari sempre per primo tu. Su carta di solito si tira una moneta o si comincia a turno.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
