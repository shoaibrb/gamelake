import type { TranslatedArticle } from "../types";

const EMPTY = Array.from({ length: 10 }, () => "..........");

/** Every square where row + column is even: the checkerboard every boat must touch. */
const CHECKER = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 2 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Every third diagonal: enough once the smallest boat left is 3 long. */
const EVERY_THIRD = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 3 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Rows with some squares replaced: [row, col, char]. */
function mark(marks: [number, number, string][]) {
  const rows = EMPTY.map((r) => r.split(""));
  for (const [r, c, ch] of marks) rows[r][c] = ch;
  return rows.map((r) => r.join(""));
}

const article: TranslatedArticle = {
  source: "sea-battle-strategy",
  slug: "strategia-battaglia-navale",
  game: "battleship",
  title: "Strategia per Battaglia navale: dove sparare e come nascondere le navi",
  seoTitle: "Strategia Battaglia navale: colpi e posizioni | GameLake",
  description:
    "Vinci più partite a Battaglia navale: caccia a scacchiera, mira al centro, affonda le barche in fretta e sfrutta la regola del non-contatto.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per vincere a Battaglia navale, **cerca a scacchiera**: ogni barca è lunga almeno due caselle, quindi sparare a una casella sì e una no basta per trovarle tutte. Parti dal **centro**, dove si sovrappongono più posizioni possibili. Dopo un colpo a segno, spara alle quattro caselle intorno, poi **segui la linea**. Su GameLake le barche non si toccano mai, quindi salta le caselle attorno a una barca affondata.",
  sections: [
    {
      heading: "Le regole che decidono la strategia",
      blocks: [
        {
          type: "p",
          text: "Battaglia navale è il classico gioco di navi e di colpi a indovinare, quello che molti conoscono dal gioco da tavolo. Su GameLake tu e Hops nascondete cinque barche su una carta nautica 10×10, righe da A a J e colonne da 1 a 10:",
        },
        {
          type: "table",
          head: ["Barca", "Lunghezza"],
          rows: [
            ["Traghetto", "5"],
            ["Rimorchiatore", "4"],
            ["Barca a vela", "3"],
            ["Barca a remi", "3"],
            ["Canoa", "2"],
          ],
          caption: "17 caselle di barca su 100.",
        },
        {
          type: "p",
          text: "Due regole contano più di tutte per la strategia. **Le barche non si toccano mai**, nemmeno in diagonale, quindi intorno a ognuna c'è sempre un anello di acqua libera. E **un colpo a segno o un affondamento ti dà un altro tiro**, perciò finire una barca in fretta ti fa tenere il turno.",
        },
      ],
    },
    {
      heading: "La caccia: spara a scacchiera",
      blocks: [
        {
          type: "p",
          text: "Immagina la carta nautica come una scacchiera. Una barca lunga due o più caselle, in orizzontale o in verticale, copre sempre almeno una casella scura **e** una chiara. Quindi, se spari solo sulle caselle scure, colpisci di sicuro ogni barca almeno una volta, con al massimo **50 colpi invece di 100**.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: CHECKER },
          alt: "Una griglia 10 per 10 con una casella su due colorata di verde acqua a scacchiera, 50 caselle in tutto.",
          caption:
            "Le 50 caselle verde acqua: ogni barca della carta ne tocca almeno una.",
        },
        {
          type: "p",
          text: "Quando la canoa è affondata, la barca più piccola rimasta è lunga tre e puoi allargare ancora le maglie: basta una diagonale **ogni tre**, cioè solo 34 caselle.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: EVERY_THIRD },
          alt: "Una griglia 10 per 10 con linee diagonali di caselle verde acqua, una diagonale ogni tre, 34 caselle in tutto.",
          caption:
            "Con solo barche da 3 o più rimaste, queste 34 caselle bastano per trovarle tutte.",
        },
      ],
    },
    {
      heading: "Mira prima al centro",
      blocks: [
        {
          type: "p",
          text: "Non tutte le caselle hanno la stessa probabilità di contenere una barca. Conta in quanti modi ogni barca può passare per una casella e vince il centro senza storia: una casella d'angolo può essere coperta in soli 10 modi dalle cinque barche, una casella centrale in 34. I bordi sono meno probabili semplicemente perché lì le barche hanno meno modi di starci.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            heat: true,
            numbers: true,
          },
          alt: "Una mappa di calore della carta nautica 10 per 10 vuota. Ogni casella mostra in quanti modi le cinque barche possono coprirla: 10 negli angoli, fino a 34 nelle quattro caselle centrali.",
          caption:
            "Su una carta vuota: in quanti modi le cinque barche possono passare per ogni casella. Più è scuro l'arancione, più è probabile.",
        },
        {
          type: "p",
          text: "Quindi inizia la tua scacchiera dal centro e vai verso l'esterno. Man mano che si accumulano i colpi a vuoto, rifai il conto a mente: una casella circondata da acqua già colpita non può più contenere il traghetto, perciò i tratti di acqua aperta diventano i bersagli migliori. È esattamente così che gioca Hops a livello **Difficile**.",
        },
      ],
    },
    {
      heading: "Il bersaglio: dopo un colpo a segno",
      blocks: [
        {
          type: "p",
          text: "Un colpo a segno ti dice che lì c'è una barca, ma non in che direzione. Spara alle **quattro caselle vicine** (sopra, sotto, a sinistra, a destra), mai in diagonale: le barche non si piegano. Quando un secondo colpo rivela la direzione, continua lungo quella linea finché non fai acqua, poi torna indietro e prova l'altra estremità.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [3, 4, "*"],
                  [5, 4, "*"],
                  [4, 3, "*"],
                  [4, 5, "*"],
                ]),
              },
              alt: "Un colpo a segno in E5, con anelli di mira verde lime sulle quattro caselle vicine: D5, F5, E4 e E6.",
              caption: "Un colpo a segno in E5: prova le quattro caselle intorno.",
            },
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [4, 5, "x"],
                  [3, 4, "o"],
                  [4, 3, "*"],
                  [4, 6, "*"],
                ]),
              },
              alt: "Colpi a segno in E5 ed E6 e acqua in D5. Anelli di mira verde lime segnano E4 ed E7, le due estremità della linea.",
              caption:
                "Un secondo colpo in E6: la barca è orizzontale, quindi spara alle estremità, E4 ed E7.",
            },
          ],
        },
        {
          type: "tip",
          text: "Dato che un colpo a segno ti dà un altro tiro, una fase di mira fatta bene può affondare un'intera barca in un solo turno.",
        },
      ],
    },
    {
      heading: "Sfrutta la regola del non-contatto",
      blocks: [
        {
          type: "p",
          text: "Quando una barca affonda, ogni casella che la tocca, angoli compresi, è acqua libera. Cancella quelle caselle e non sprecare nemmeno un colpo. Attorno a un traghetto affondato in mare aperto sono fino a 16 caselle a cui non devi mai sparare.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: mark([
              [2, 3, "x"],
              [2, 4, "x"],
              [2, 5, "x"],
              [1, 2, "-"],
              [1, 3, "-"],
              [1, 4, "-"],
              [1, 5, "-"],
              [1, 6, "-"],
              [2, 2, "-"],
              [2, 6, "-"],
              [3, 2, "-"],
              [3, 3, "-"],
              [3, 4, "-"],
              [3, 5, "-"],
              [3, 6, "-"],
            ]),
            boats: [{ r: 2, c: 3, len: 3 }],
          },
          alt: "Una barca affondata da tre caselle in C4-C6 con un colpo a segno su ogni casella. Le dodici caselle intorno, da B3 a D7, sono barrate come acqua libera.",
          caption:
            "Una barca a vela affondata in C4–C6: le 12 caselle barrate intorno non possono contenere una barca.",
        },
        {
          type: "p",
          text: "La stessa regola aiuta anche durante la caccia. Una casella incastrata tra l'anello di una barca affondata e il bordo può essere troppo piccola per qualsiasi barca ancora a galla, quindi puoi saltare anche quella.",
        },
      ],
    },
    {
      heading: "Dove nascondere le tue navi",
      blocks: [
        {
          type: "p",
          text: "Su GameLake non trascini le barche: premi **Mescola barche** finché non ti piace la disposizione, e ogni disposizione rispetta la regola del non-contatto. Quindi la domanda è quale tenere.",
        },
        {
          type: "ul",
          items: [
            "**Contro Hops a Difficile, preferisci i bordi.** Difficile mira dove le barche entrano in più modi, cioè al centro. In 3.000 partite di prova fatte con il codice del gioco stesso, le flotte con almeno metà delle caselle sul bordo hanno resistito circa quattro colpi in più contro Difficile rispetto a quelle con meno di un quinto sul bordo.",
            "**A Facile e Medio, non cambia quasi niente.** Facile spara a caso e Medio caccia a scacchiera, quindi nessuna disposizione è molto più sicura di un'altra. Nelle nostre partite di prova la differenza era di circa un colpo.",
            "**Contro le persone, evita gli schemi.** Cinque barche tutte in fila, o la stessa disposizione a ogni partita, si notano subito. Mescola bordi e acqua aperta, orizzontali e verticali.",
            "**Nascondi bene la canoa.** Con due sole caselle è la barca più difficile da trovare: contro Difficile è stata l'ultima barca rimasta in più della metà delle nostre partite di prova, e una barca ancora a galla è una partita non ancora persa.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            boats: [
              { r: 9, c: 2, len: 5 },
              { r: 1, c: 9, len: 4, vertical: true },
              { r: 0, c: 1, len: 3 },
              { r: 4, c: 0, len: 3, vertical: true },
              { r: 5, c: 5, len: 2, vertical: true },
            ],
          },
          alt: "Una flotta disposta per lo più lungo i bordi: il traghetto in J3-J7, il rimorchiatore in verticale da B10 a E10, una barca da tre in A2-A4, un'altra in verticale da E1 a G1 e la canoa in acqua aperta in F6 e G6.",
          caption:
            "Una disposizione adatta a Difficile: quattro barche sui bordi, nessuna a contatto, e la canoa in acqua aperta così lo schema non salta subito all'occhio.",
        },
      ],
    },
    {
      heading: "Come gioca Hops",
      blocks: [
        {
          type: "table",
          head: ["Livello", "Come caccia Hops", "Dopo un colpo a segno"],
          rows: [
            ["Facile", "Caselle a caso", "Finisce la barca"],
            [
              "Medio",
              "Caselle a caso sulla scacchiera, saltando l'acqua attorno alle barche affondate",
              "Finisce la barca",
            ],
            [
              "Difficile",
              "La casella dove entrano più posizioni di barca, ricalcolata a ogni colpo",
              "Finisce la barca",
            ],
          ],
        },
        {
          type: "p",
          text: "Per battere Difficile devi cacciare almeno bene quanto lui, cioè usare insieme la scacchiera, il centro per primo e la regola del non-contatto. Se ti piacciono i giochi di logica e probabilità, [come vincere a Campo minato](/it/guide/come-vincere-a-campo-minato/) usa lo stesso tipo di ragionamento, e [come vincere a Dama](/it/guide/come-vincere-a-dama/) e [come vincere a Forza 4](/it/guide/come-vincere-a-forza-4/) sono ottime prossime sfide contro Hops.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore strategia a Battaglia navale?",
      "Caccia a scacchiera partendo dal centro, dopo un colpo a segno spara alle quattro caselle vicine e segui la linea, e salta ogni casella che tocca una barca affondata.",
    ],
    [
      "Qual è il posto migliore dove mettere le navi?",
      "Non esiste una casella sempre sicura, ma contro un avversario basato sulle probabilità come Hops a Difficile, le barche lungo i bordi durano un po' di più perché il centro viene setacciato per primo. Contro le persone, evita gli schemi prevedibili.",
    ],
    [
      "Qual è il miglior primo colpo?",
      "Una delle quattro caselle centrali (E5, E6, F5 o F6). Possono essere coperte da più posizioni di barca di qualsiasi altra casella.",
    ],
    [
      "Le navi possono toccarsi a Battaglia navale?",
      "Non su GameLake: le barche non si toccano mai, nemmeno negli angoli. Alcune regole da tavolo lo permettono, quindi mettetevi d'accordo prima di giocare con gli amici.",
    ],
    [
      "Si gioca di nuovo dopo un colpo a segno?",
      "Su GameLake sì: un colpo a segno o un affondamento ti fa sparare ancora. Dopo un colpo a vuoto, tocca all'altro giocatore.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-checkers",
  ],
};

export default article;
