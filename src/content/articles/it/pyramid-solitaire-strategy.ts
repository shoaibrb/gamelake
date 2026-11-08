import type { TranslatedArticle } from "../types";

const DEAL = [
  ["Qh"],
  ["3s", "8c"],
  ["Kd", "6h", "Jc"],
  ["2d", "10c", "5h", "Ah"],
  ["7s", "4h", "Qs", "9d", "3c"],
  ["Jd", "6c", "9s", "8h", "2c", "10d"],
  ["Kc", "5d", "4s", "7d", "Ad", "Js", "6s"],
];

const article: TranslatedArticle = {
  source: "pyramid-solitaire-strategy",
  slug: "strategia-solitario-piramide",
  game: "pyramid",
  title: "Strategia per il Solitario Piramide: 8 consigli per vincere di più",
  seoTitle: "Strategia Solitario Piramide: 8 consigli | GameLake",
  description:
    "Vinci più partite a Solitario Piramide: accoppia prima le carte della piramide, libera le file basse, pianifica le coppie e risparmia i giri del mazzo.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Il segreto per vincere a Solitario Piramide è **accoppiare le carte dentro la piramide prima di usare il mazzo**, perché le carte degli scarti tornano al giro successivo, mentre quelle della piramide se ne vanno solo quando le accoppi. Libera **prima le file in basso**, perché ogni carta bassa ne copre due sopra di sé. Prima di prendere una coppia, controlla **cosa libera**, e occhio alle **coppie bloccate**, come un 4 sopra l'unico 9 che potrebbe eliminarlo.",
  sections: [
    {
      heading: "1. Accoppia prima le carte della piramide tra loro",
      blocks: [
        {
          type: "p",
          text: "Ogni carta del mazzo ritorna al giro successivo (finché hai ancora dei giri), ma una carta della piramide se ne va solo quando la accoppi. Quindi, quando una carta libera della piramide può formare una coppia con **un'altra carta della piramide**, di solito è la mossa migliore sul tavolo. Tieni il mazzo per le carte che nella piramide non hanno nessun partner.",
        },
      ],
    },
    {
      heading: "2. Lavora dal basso verso l'alto",
      blocks: [
        {
          type: "p",
          text: "Ogni carta della piramide è coperta da due carte della fila sotto. Liberare la fila in basso scopre il maggior numero di carte nuove, mentre togliere una carta vicino alla cima non scopre niente. Se puoi scegliere tra due coppie equivalenti, prendi quella più in basso.",
        },
      ],
    },
    {
      heading: "3. Guarda cosa libera una coppia",
      blocks: [
        {
          type: "p",
          text: "Prima di togliere una coppia, guarda quali carte libererà. Le coppie migliori **scoprono nuovi partner** per carte che puoi già raggiungere.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: DEAL,
            stock: 20,
            waste: "Qc",
            labels: ["Mazzo", "Scarti"],
            ring: ["7d", "6s", "Ad", "Qc", "8h", "5d"],
            pairs: [
              ["7d", "6s"],
              ["Ad", "Qc"],
            ],
          },
          alt: "Una distribuzione della piramide con la Regina di fiori negli scarti. Il 7 di quadri e il 6 di picche nella fila in basso sono uniti da una linea tratteggiata verde lime, come l'Asso di quadri e la Regina di fiori negli scarti. L'8 di cuori sopra di loro e il 5 di quadri nella fila in basso sono cerchiati in verde lime.",
          caption: "Prendi 7 + 6 e Asso + Regina: insieme liberano l'8 di cuori, che forma coppia con il 5 già libero.",
        },
        {
          type: "tip",
          text: "Una coppia che non libera niente di nuovo va bene quando non c'è di meglio, ma una coppia che libera una carta giocabile subito vale due mosse.",
        },
      ],
    },
    {
      heading: "4. Riconosci presto le coppie bloccate",
      blocks: [
        {
          type: "p",
          text: "È il modo più comune di perdere: una carta sta sopra la carta con cui dovrebbe fare coppia. Un 4 che copre un 9 non potrà mai essere accoppiato con quel 9, perché il 9 si libera solo quando il 4 se n'è andato. Ognuno dei due ha bisogno di un partner **diverso**, quindi devi tenere disponibili gli altri 4 e 9 per loro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: DEAL,
            warn: ["4s", "9s"],
            note: "Il 4 di picche sta sopra il 9 di picche",
          },
          alt: "La distribuzione della piramide con il 4 di picche nella fila in basso e il 9 di picche subito sopra, cerchiati in arancione.",
          caption: "Il 4 di picche copre il 9 di picche. Tieni un altro 9 per il 4, e un altro 4 per il 9.",
        },
        {
          type: "p",
          text: "Per il Re vale il contrario: se ne va da solo, quindi i Re nella piramide non sono mai un problema. Ma una Regina che copre un Asso, un Fante che copre un 2 e così via vanno notati già al primo sguardo.",
        },
      ],
    },
    {
      heading: "5. Conta i partner che ti restano",
      blocks: [
        {
          type: "p",
          text: "Ci sono quattro carte per ogni valore. Se tre 9 sono già usciti e nella piramide ci sono ancora due 4, uno dei 4 non verrà mai eliminato e la partita non si può vincere. Tenere un conto approssimativo delle coppie (soprattutto 6–7, 5–8 e 4–9, facili da sprecare con il mazzo) ti dice quando **trattenerti** dall'usare un partner dagli scarti.",
        },
      ],
    },
    {
      heading: "6. Usa le carte degli scarti quando hai pochi giri",
      blocks: [
        {
          type: "p",
          text: "Con giri illimitati (il livello Facile di GameLake) non c'è fretta: lascia passare una carta degli scarti se la piramide potrebbe servirsene dopo. A **Medio e Difficile** ogni giro conta, quindi una carta degli scarti che si abbina conviene usarla, soprattutto all'ultimo giro, quando non tornerà più.",
        },
      ],
    },
    {
      heading: "7. Non sprecare una carta che serve alla piramide",
      blocks: [
        {
          type: "p",
          text: "Accoppiare una carta degli scarti con un'altra carta degli scarti o del mazzo la elimina, ma toglie anche un partner che la piramide potrebbe aver bisogno. Se nella piramide ci sono ancora tanti 6 e 7, pensaci due volte prima di buttare via insieme un 6 e un 7 dal mazzo.",
        },
      ],
    },
    {
      heading: "8. Se sei bloccato, annulla e guarda di nuovo",
      blocks: [
        {
          type: "p",
          text: "La maggior parte delle partite perse si fa risalire a una coppia presa qualche mossa troppo presto. Su GameLake puoi **Annulla**, e **Insegnami** chiede al risolutore una mossa che mantenga la partita vincibile: Hops la evidenzia e ti spiega perché. Se non è rimasta nessuna linea vincente, ti suggerirà di annullare qualche mossa.",
        },
        {
          type: "p",
          text: "Sei alle prime armi? Parti da [come si gioca a Solitario Piramide](/it/guide/regole-solitario-piramide/), poi [prova una partita](/it/giochi/solitario-piramide/). Ogni partita si può vincere.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore strategia per il Solitario Piramide?",
      "Accoppia le carte della piramide tra loro prima di usare il mazzo, libera prima le file in basso e guarda cosa scopre ogni coppia prima di prenderla.",
    ],
    [
      "Perché non riesco a vincere a Solitario Piramide?",
      "Spesso perché una carta sta sopra il suo unico partner, o perché i partner sono stati spesi con il mazzo. Inoltre molte distribuzioni casuali non si possono vincere affatto; GameLake distribuisce solo partite vincibili.",
    ],
    [
      "Che percentuale di partite a Solitario Piramide si può vincere?",
      "Con distribuzioni casuali e giri limitati se ne vince solo una minoranza. Concedere più giri del mazzo alza molto le probabilità.",
    ],
    [
      "Conviene togliere subito i Re?",
      "Sì. Un Re se ne va da solo e non ha bisogno di nessun partner, quindi toglierlo appena è libero non costa niente.",
    ],
  ],
  related: ["how-to-play-pyramid-solitaire", "how-to-win-solitaire", "freecell-strategy", "spider-solitaire-strategy"],
};

export default article;
