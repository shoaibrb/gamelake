import type { TranslatedArticle } from "../types";

const PYRAMID = [
  ["Kh"],
  ["4c", "9s"],
  ["Qd", "7c", "2h"],
  ["5s", "Jd", "8h", "3c"],
  ["10s", "6d", "Ac", "9h", "Ks"],
  ["2s", "7h", "4d", "Qc", "10h", "6c"],
  ["8d", "5c", "Jh", "3d", "9c", "Ah", "Qs"],
];

const article: TranslatedArticle = {
  source: "how-to-play-pyramid-solitaire",
  slug: "regles-pyramide-solitaire",
  game: "pyramid",
  title: "Règles du solitaire Pyramide : comment jouer",
  seoTitle: "Règles du solitaire Pyramide : comment jouer | GameLake",
  description:
    "Les règles du solitaire Pyramide : les 28 cartes, les paires qui font 13, les rois, la pioche et la défausse, le nombre de tours et comment gagner.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Au solitaire Pyramide, **28 cartes sont posées face visible en une pyramide de sept rangées**, et il faut la vider en retirant **des paires de cartes dégagées dont la somme fait 13**. L'as vaut 1, le valet 11 et la dame 12 : les paires sont donc A+D, 2+V, 3+10, 4+9, 5+8 et 6+7, et **le roi (13) part seul**. Les 24 autres cartes forment une pioche que vous retournez une à une pour trouver des paires. Videz les 28 cartes de la pyramide pour gagner.",
  sections: [
    {
      heading: "La mise en place",
      blocks: [
        {
          type: "p",
          text: "On utilise un jeu de 52 cartes. Posez **une carte sur la rangée du haut, deux sur la suivante, puis trois**, et ainsi de suite jusqu'à **sept sur la rangée du bas** : 28 cartes en tout, toutes face visible. Chaque rangée chevauche celle du dessus, si bien que chaque carte est à moitié couverte par les deux cartes en dessous. Les **24 cartes restantes** forment la pioche, face cachée.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PYRAMID, stock: 24, labels: ["Pioche", "Défausse"] },
          alt: "Une donne de solitaire Pyramide : sept rangées de cartes face visible, d'un roi au sommet à sept cartes en bas, les cartes couvertes plus sombres. Dessous, une pioche face cachée et une défausse vide.",
          caption: "La donne : 28 cartes en sept rangées. Au début, seule la rangée du bas est dégagée (en clair) ; les cartes sombres sont couvertes.",
        },
      ],
    },
    {
      heading: "Valeur des cartes et paires de 13",
      blocks: [
        {
          type: "table",
          head: ["Carte", "Valeur", "Paire"],
          rows: [
            ["As", "1", "Dame"],
            ["2", "2", "Valet"],
            ["3", "3", "10"],
            ["4", "4", "9"],
            ["5", "5", "8"],
            ["6", "6", "7"],
            ["Roi", "13", "Part seul"],
          ],
          caption: "La couleur ne compte pas : n'importe quel 5 va avec n'importe quel 8.",
        },
        {
          type: "tip",
          text: "Un moyen simple de s'en souvenir : la paire d'une carte, c'est 13 moins sa valeur. Et le roi n'a besoin de rien.",
        },
      ],
    },
    {
      heading: "Quelles cartes peut-on jouer ?",
      blocks: [
        {
          type: "p",
          text: "Une carte de la pyramide est **dégagée** (jouable) quand plus aucune carte ne la recouvre, c'est-à-dire quand les deux cartes juste en dessous, sur la rangée suivante, sont parties. Au début, seules les sept cartes de la rangée du bas sont dégagées. Chaque paire retirée peut libérer une ou deux cartes au-dessus.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 23,
            waste: "2c",
            labels: ["Pioche", "Défausse"],
            ring: ["8d", "5c", "Ah", "Qs", "Jh", "2c"],
            pairs: [
              ["8d", "5c"],
              ["Ah", "Qs"],
              ["Jh", "2c"],
            ],
          },
          alt: "La même pyramide avec trois paires reliées par des pointillés verts : le 8 et le 5 en bas à gauche, l'as et la dame en bas à droite, et le valet de cœur de la rangée du bas avec le 2 de trèfle de la défausse.",
          caption: "Trois paires prêtes : 8 + 5, as + dame, et le valet avec le 2 qui vient d'arriver sur la défausse.",
        },
      ],
    },
    {
      heading: "La pioche et la défausse",
      blocks: [
        {
          type: "p",
          text: "Quand il vous faut une nouvelle carte, retournez la carte du dessus de la pioche sur la **défausse**. La carte du dessus de la défausse est toujours jouable : associez-la à une carte dégagée de la pyramide, ou retirez-la seule si c'est un roi.",
        },
        {
          type: "p",
          text: "Quand la pioche est vide, vous pouvez retourner la défausse pour former une nouvelle pioche et la parcourir encore. Combien de fois dépend des règles : la Pyramide classique permet en général un ou deux tours. Sur GameLake, **Facile** vous laisse la parcourir autant de fois que vous voulez, **Moyen** et la **donne du jour** permettent deux tours de plus et **Difficile** un de plus.",
        },
      ],
    },
    {
      heading: "Comment gagner",
      blocks: [
        {
          type: "p",
          text: "Vous gagnez quand **les 28 cartes de la pyramide ont disparu**. Les cartes restées dans la pioche ou la défausse ne comptent pas. Si vous n'avez plus de tours et qu'il reste des cartes dans la pyramide, la partie est perdue.",
        },
        {
          type: "p",
          text: "Beaucoup de donnes de Pyramide tirées au hasard sont impossibles à gagner, d'où la réputation de difficulté du jeu. Chaque donne de GameLake **a été vérifiée par un solveur** avec les règles de son niveau : toutes peuvent être vidées avec les bons coups.",
        },
      ],
    },
    {
      heading: "Une première partie, pas à pas",
      blocks: [
        {
          type: "ol",
          items: [
            "Retirez les **rois** dégagés. Ils ne coûtent rien.",
            "Cherchez dans la rangée du bas des **paires internes à la pyramide** : ce sont les coups les plus précieux.",
            "Retournez une carte de la pioche. Si elle forme une paire avec une carte dégagée, retirez-les ; sinon, continuez à piocher.",
            "Après chaque paire, regardez ce que vous avez **dégagé** : une nouvelle carte peut faire paire avec une autre déjà libre.",
            "Quand la pioche est vide, retournez la défausse et continuez, tant qu'il vous reste des tours.",
          ],
        },
        {
          type: "p",
          text: "Prêt pour la tactique ? Notre [guide de stratégie du solitaire Pyramide](/fr/guides/strategie-pyramide-solitaire/) explique quelle paire retirer en premier et comment ne pas rester bloqué. Ou [jouez au solitaire Pyramide](/fr/jeux/pyramide-solitaire/) maintenant et touchez **Apprends-moi** en cas de blocage.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelles cartes font 13 au solitaire Pyramide ?",
      "As + dame, 2 + valet, 3 + 10, 4 + 9, 5 + 8 et 6 + 7. Le roi vaut 13 à lui seul et part seul.",
    ],
    [
      "Combien de cartes compte la pyramide ?",
      "28, en sept rangées, d'une carte au sommet à sept en bas. Les 24 autres cartes forment la pioche.",
    ],
    [
      "Peut-on associer une carte avec celle qui la recouvre ?",
      "Non. Les deux cartes doivent être dégagées en même temps, et une carte n'est dégagée que lorsque les deux cartes en dessous sont parties.",
    ],
    [
      "Combien de fois peut-on parcourir la pioche au solitaire Pyramide ?",
      "Cela dépend des règles. Les parties classiques permettent d'un à trois tours. Sur GameLake, Facile est illimité, Moyen et la donne du jour permettent deux tours de plus et Difficile un de plus.",
    ],
    [
      "Le solitaire Pyramide est-il difficile à gagner ?",
      "Avec des donnes au hasard, la plupart des parties sont impossibles. GameLake ne distribue que des parties qu'un solveur a prouvées gagnables : toutes peuvent donc être gagnées.",
    ],
  ],
  related: ["pyramid-solitaire-strategy", "how-to-play-solitaire", "how-to-win-solitaire", "how-to-play-freecell"],
};

export default article;
