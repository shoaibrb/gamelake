import type { TranslatedArticle } from "../types";

/** One of the three peaks: its top card, then 2, 3 and 4 cards (the last row is part of the bottom row of ten). */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "8c", "7s", "3d"]];
const AFTER = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "", "3d"]];

const article: TranslatedArticle = {
  source: "how-to-play-tripeaks-solitaire",
  slug: "regles-solitaire-tripeaks",
  game: "tripeaks",
  title: "Règles du Solitaire TriPeaks : comment jouer et marquer des points",
  seoTitle: "Solitaire TriPeaks : règles et comment jouer | GameLake",
  description:
    "Les règles du Solitaire TriPeaks : les trois pics, les cartes cachées, un rang au-dessus ou en dessous, rois et as, la pioche et le score des séries.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Au Solitaire TriPeaks, **28 cartes forment trois pics qui se chevauchent** et il faut les vider sur une seule défausse. Toute carte visible que rien ne recouvre peut aller sur la défausse si elle est **d'un rang au-dessus ou en dessous** de la carte du dessus, quelle que soit la couleur. Les cartes se retournent dès qu'elles sont dégagées, et si rien ne va, vous retournez une carte de la pioche. **Videz les trois pics pour gagner** ; ce sont les longues séries qui rapportent le plus.",
  sections: [
    {
      heading: "La mise en place",
      blocks: [
        {
          type: "p",
          text: "Le TriPeaks se joue avec un jeu de 52 cartes. La **mise en place de 28 cartes** compte quatre rangées : les **trois sommets**, puis **6** cartes, puis **9**, toutes face cachée, et enfin une **rangée du bas de 10** cartes face visible. Chaque carte est à moitié recouverte par les deux cartes du dessous : on dirait trois montagnes côte à côte qui partagent la rangée du bas.",
        },
        {
          type: "p",
          text: "Les **24 autres cartes** forment la pioche. Sa première carte est retournée pour commencer la **défausse**, ce qui en laisse 23 à piocher.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", labels: ["Pioche", "Défausse"] },
          alt: "Un pic d'une mise en place de TriPeaks : un roi au sommet, puis deux, trois et quatre cartes, les cartes recouvertes assombries. En dessous, la pioche face cachée et le 9 de trèfle sur la défausse.",
          caption: "L'un des trois pics. Seule la rangée du bas commence face visible ; dans le jeu, les cartes assombries restent cachées jusqu'à ce qu'elles soient dégagées.",
        },
      ],
    },
    {
      heading: "Jouer des cartes sur la défausse",
      blocks: [
        {
          type: "p",
          text: "Une carte se joue quand elle est **visible et dégagée**, c'est-à-dire qu'aucune carte n'est posée dessus. Elle va sur la défausse si elle est **exactement d'un rang au-dessus ou en dessous** de la carte du dessus : un 8 va sur un 7 ou un 9. Ni la couleur (pique, cœur…) ni le rouge ou le noir ne comptent. Touchez la carte, ou faites-la glisser sur la défausse ; en **Facile**, les cartes qui conviennent s'allument.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", ring: ["8c", "9c"], maxWidth: 300 },
              alt: "Le pic avec le 9 de trèfle sur la défausse. Le 8 de trèfle de la rangée du bas et le 9 de trèfle sont entourés en vert citron.",
              caption: "Le 8♣ va sur le 9♣.",
            },
            {
              diagram: { kind: "pyramid", rows: AFTER, stock: 23, waste: "7s", ring: ["6d", "7s"], maxWidth: 300 },
              alt: "Le même pic après avoir joué le 8 de trèfle et le 7 de pique. Les deux places de la rangée du bas sont vides, et le 6 de carreau au-dessus est dégagé et entouré en vert citron, tout comme le 7 de pique, désormais sur la défausse.",
              caption: "Puis le 7♠ sur le 8♣. Le 6♦ est dégagé, se retourne et convient aussi.",
            },
          ],
        },
        {
          type: "p",
          text: "Une carte cachée **se retourne dès que les deux cartes qui la recouvrent sont parties**. Avant, impossible de la voir : chaque nouvelle carte est une surprise qui peut prolonger votre série.",
        },
      ],
    },
    {
      heading: "Rois et as",
      blocks: [
        {
          type: "table",
          head: ["Niveau", "Roi et as", "Exemple"],
          rows: [
            ["Facile", "Se suivent (Q–K–A–2)", "Un roi va sur un as ou une dame"],
            ["Moyen et Du jour", "Se suivent (Q–K–A–2)", "Un as va sur un roi ou un 2"],
            ["Difficile", "Ne se suivent pas", "Un roi ne va que sur une dame, un as que sur un 2"],
          ],
          caption: "Dans la plupart des parties de TriPeaks, les rangs bouclent. Le niveau Difficile se joue sans.",
        },
      ],
    },
    {
      heading: "La pioche",
      blocks: [
        {
          type: "p",
          text: "Si rien ne va, touchez la pioche : sa carte du dessus se retourne sur la défausse et devient la carte sur laquelle jouer. Le badge de la pioche indique combien de cartes il reste. La pioche ne se parcourt **qu'une seule fois**. Piocher interrompt aussi votre série en cours : jouez d'abord tout ce qui a du sens.",
        },
      ],
    },
    {
      heading: "Comment marquer des points",
      blocks: [
        {
          type: "p",
          text: "Chaque carte jouée depuis les pics allonge votre **série**. La première carte d'une série vaut **10**, la deuxième **20**, la troisième **30**, et ainsi de suite : les longues séries valent bien plus que les courtes. Piocher une carte lance une nouvelle série. Le compteur **Série** au-dessus de la table indique la longueur de la série en cours.",
        },
        {
          type: "table",
          head: ["Longueur de la série", "Points de la série"],
          rows: [
            ["1 carte", "10"],
            ["3 cartes", "60"],
            ["5 cartes", "150"],
            ["10 cartes", "550"],
          ],
          caption: "Une série de 10 rapporte 550 ; deux séries de 5 seulement 300.",
        },
        {
          type: "ul",
          items: [
            "**Sommets** : +150 chacun, et **+500** pour le dernier, qui fait gagner la partie.",
            "**Cartes de pioche en réserve** : +25 par carte encore dans la pioche quand vous gagnez.",
            "**Rapidité** : un bonus de temps si vous gagnez en moins de 4 minutes en Facile, 6 en Moyen et dans le mode Du jour, ou 8 en Difficile.",
            "**Niveau** : le total est doublé en Moyen et dans le mode Du jour, triplé en Difficile.",
          ],
        },
        {
          type: "p",
          text: "Les étoiles dépendent de la pioche : gagnez avec 3 cartes ou plus en réserve pour deux étoiles, 8 ou plus pour trois. La carte de fin affiche aussi votre **Meilleure série**.",
        },
      ],
    },
    {
      heading: "Gagner, perdre et Annuler",
      blocks: [
        {
          type: "p",
          text: "Vous gagnez quand **les trois pics sont vidés**, soit les 28 cartes. Si la pioche est vide et qu'aucune carte dégagée ne convient, vous n'avez plus de coup. Toutes les donnes de TriPeaks au hasard ne sont pas gagnables, mais chaque donne de GameLake a été **vérifiée par un solveur** selon les règles de son niveau : elle peut toujours être gagnée. **Annuler** reprend des coups (score et série compris), et **Rejouer cette donne** recommence la même donne.",
        },
      ],
    },
    {
      heading: "Niveaux, mode Du jour et Apprends-moi",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Roi et as", "Donnes"],
          rows: [
            ["Facile", "Se suivent", "Les donnes les plus douces ; les cartes qui conviennent s'allument"],
            ["Moyen", "Se suivent", "Des donnes plus dures"],
            ["Difficile", "Ne se suivent pas", "Les donnes qu'un joueur occasionnel vide rarement"],
            ["Du jour", "Se suivent", "Une donne, la même pour tout le monde chaque jour"],
          ],
        },
        {
          type: "p",
          text: "Bloqué ? Touchez **Apprends-moi**. Hops demande au solveur un coup qui garde la donne gagnable, le met en évidence et explique pourquoi en une ligne, par exemple qu'il retourne une carte cachée ou lance une longue série. Il ne dévoile jamais une carte cachée. Si les pics ne peuvent plus être vidés, il vous conseille d'annuler quelques coups.",
        },
      ],
    },
    {
      heading: "Une première partie, pas à pas",
      blocks: [
        {
          type: "ol",
          items: [
            "Regardez la carte du dessus de la défausse et repérez toutes les cartes visibles d'un rang au-dessus ou en dessous.",
            "Privilégiez les cartes qui **retournent** une carte cachée.",
            "Prolongez la série aussi longtemps que possible ; chaque carte rapporte plus que la précédente.",
            "Si rien ne va, piochez une carte et lancez une nouvelle série.",
            "Continuez jusqu'à ce que les trois sommets soient tombés.",
          ],
        },
        {
          type: "p",
          text: "Pour la tactique, lisez la [stratégie du Solitaire TriPeaks](/fr/guides/strategie-solitaire-tripeaks/). Le [Solitaire Golf](/fr/guides/regles-solitaire-golf/) suit la même règle du rang au-dessus ou en dessous sur un parcours de neuf trous, et le [Spider Solitaire](/fr/guides/regles-spider-solitaire/) et le [solitaire Pyramide](/fr/guides/regles-pyramide-solitaire/) sont de bonnes étapes suivantes. Ou [jouez au Solitaire TriPeaks](/fr/jeux/solitaire-tripeaks/) tout de suite.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment jouer au Solitaire TriPeaks ?",
      "Posez sur la défausse toute carte visible que rien ne recouvre si elle est d'un rang au-dessus ou en dessous de la carte du dessus, quelle que soit la couleur. Les cartes se retournent une fois dégagées. Si rien ne va, piochez une carte. Videz les trois pics pour gagner.",
    ],
    [
      "Combien de cartes compte chaque rangée du TriPeaks ?",
      "Trois sommets, puis 6, puis 9, et une rangée du bas de 10 : 28 cartes. Seule la rangée du bas commence face visible. Les 24 autres cartes forment la pioche.",
    ],
    [
      "Peut-on poser un roi sur un as au TriPeaks ?",
      "En Facile, en Moyen et dans le mode Du jour, oui : le roi et l'as se suivent, donc un roi va sur un as ou une dame. En Difficile, les rangs ne bouclent pas.",
    ],
    [
      "Comment se calcule le score au TriPeaks ?",
      "Chaque carte d'une série vaut 10 de plus que la précédente (10, 20, 30…), et piocher lance une nouvelle série. Les sommets ajoutent 150 (le dernier 500), chaque carte de pioche en réserve 25, et une victoire rapide un bonus de temps.",
    ],
    [
      "Qui a inventé le TriPeaks ?",
      "Le TriPeaks a été créé par Robert Hogue en 1989. C'est un proche parent du Solitaire Golf, plus ancien, joué sur trois pics au lieu de sept colonnes.",
    ],
  ],
  related: ["tripeaks-solitaire-strategy", "how-to-play-golf-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-spider-solitaire"],
};

export default article;
