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
  slug: "strategie-pyramide-solitaire",
  game: "pyramid",
  title: "Stratégie du solitaire Pyramide : 8 conseils pour gagner plus",
  seoTitle: "Stratégie du solitaire Pyramide : 8 conseils | GameLake",
  description:
    "Gagnez plus au solitaire Pyramide : paires dans la pyramide, le bas d'abord, les bonnes paires, les blocages à repérer et les tours à économiser.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La clé pour gagner au solitaire Pyramide est d'**associer les cartes de la pyramide entre elles avant d'utiliser la pioche** : les cartes de la défausse reviennent au tour suivant, mais celles de la pyramide ne partent que si vous les associez. Videz **d'abord les rangées du bas**, car chaque carte du bas en couvre deux au-dessus. Avant de retirer une paire, regardez **ce qu'elle dégage**, et surveillez les **blocages**, comme un 4 posé sur le seul 9 qui pourrait le retirer.",
  sections: [
    {
      heading: "1. Associez d'abord les cartes de la pyramide",
      blocks: [
        {
          type: "p",
          text: "Chaque carte de la pioche revient au tour suivant (tant qu'il vous reste des tours), mais une carte de la pyramide ne part que si vous l'associez. Quand une carte dégagée de la pyramide peut faire paire avec **une autre carte de la pyramide**, c'est donc souvent le meilleur coup possible. Gardez la pioche pour les cartes qui n'ont pas de partenaire dans la pyramide.",
        },
      ],
    },
    {
      heading: "2. Travaillez de bas en haut",
      blocks: [
        {
          type: "p",
          text: "Chaque carte de la pyramide est couverte par deux cartes de la rangée du dessous. Vider la rangée du bas libère davantage de nouvelles cartes, alors que retirer une carte près du sommet ne libère rien. Entre deux paires équivalentes, retirez celle qui est le plus bas.",
        },
      ],
    },
    {
      heading: "3. Regardez ce qu'une paire dégage",
      blocks: [
        {
          type: "p",
          text: "Avant de retirer une paire, regardez quelles cartes elle va libérer. Les meilleures paires **dégagent de nouvelles paires** pour des cartes que vous avez déjà sous la main.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: DEAL,
            stock: 20,
            waste: "Qc",
            labels: ["Pioche", "Défausse"],
            ring: ["7d", "6s", "Ad", "Qc", "8h", "5d"],
            pairs: [
              ["7d", "6s"],
              ["Ad", "Qc"],
            ],
          },
          alt: "Une donne de pyramide avec la dame de trèfle sur la défausse. Le 7 de carreau et le 6 de pique de la rangée du bas sont reliés par un pointillé vert, tout comme l'as de carreau et la dame de trèfle de la défausse. Le 8 de cœur au-dessus et le 5 de carreau de la rangée du bas ont un anneau vert.",
          caption: "Retirez 7 + 6 et as + dame : ensemble, elles dégagent le 8 de cœur, qui fait paire avec le 5 déjà libre.",
        },
        {
          type: "tip",
          text: "Une paire qui ne dégage rien convient quand il n'y a pas mieux, mais une paire qui dégage une carte jouable tout de suite vaut deux coups.",
        },
      ],
    },
    {
      heading: "4. Repérez tôt les blocages",
      blocks: [
        {
          type: "p",
          text: "La façon la plus courante de perdre : une carte posée sur celle avec laquelle elle ferait paire. Un 4 qui couvre un 9 ne pourra jamais être associé à ce 9, car le 9 ne se dégage qu'une fois le 4 parti. Chacun a besoin d'un partenaire **différent** : gardez-leur les autres 4 et 9.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: DEAL, warn: ["4s", "9s"], note: "Le 4 de pique couvre le 9 de pique" },
          alt: "La donne de pyramide avec le 4 de pique de la rangée du bas et le 9 de pique juste au-dessus entourés d'un anneau orange.",
          caption: "Le 4 de pique couvre le 9 de pique. Gardez un autre 9 pour le 4 et un autre 4 pour le 9.",
        },
        {
          type: "p",
          text: "Cela n'arrive pas avec les rois : ils partent seuls et ne bloquent jamais rien, donc les rois de la pyramide ne posent jamais problème. Mais une dame sur un as, un valet sur un 2 et autres cas semblables méritent votre attention dès le premier coup d'œil.",
        },
      ],
    },
    {
      heading: "5. Comptez les paires qui restent",
      blocks: [
        {
          type: "p",
          text: "Il y a quatre cartes de chaque valeur. Si trois 9 sont déjà partis et qu'il reste deux 4 dans la pyramide, l'un de ces 4 ne partira jamais et la partie est perdue. Tenir un compte approximatif des paires (surtout 6–7, 5–8 et 4–9, faciles à gaspiller dans la pioche) vous dit quand **ne pas** utiliser une paire de la défausse.",
        },
      ],
    },
    {
      heading: "6. Utilisez la défausse quand il reste peu de tours",
      blocks: [
        {
          type: "p",
          text: "Avec des tours illimités (le niveau Facile de GameLake), rien ne presse : laissez passer une carte de la défausse si la pyramide risque d'en avoir besoin plus tard. En **Moyen et Difficile**, chaque tour compte : une carte de la défausse qui convient doit en général être jouée, surtout au dernier tour, quand elle ne reviendra plus.",
        },
      ],
    },
    {
      heading: "7. Ne gaspillez pas une carte dont la pyramide a besoin",
      blocks: [
        {
          type: "p",
          text: "Associer une carte de la défausse à une autre de la défausse ou de la pioche la retire, mais retire aussi un partenaire dont la pyramide aurait pu avoir besoin. S'il reste beaucoup de 6 et de 7 dans la pyramide, réfléchissez à deux fois avant de retirer ensemble un 6 et un 7 de la pioche.",
        },
      ],
    },
    {
      heading: "8. Bloqué ? Annulez et regardez de nouveau",
      blocks: [
        {
          type: "p",
          text: "La plupart des parties perdues viennent d'une paire retirée quelques coups trop tôt. Sur GameLake, vous pouvez annuler, et **Apprends-moi** demande au solveur un coup qui garde la donne gagnable : Hops le met en évidence et vous dit pourquoi. S'il n'existe plus de chemin gagnant, il vous propose d'annuler quelques coups.",
        },
        {
          type: "p",
          text: "Vous débutez ? Commencez par [les règles du solitaire Pyramide](/fr/guides/regles-pyramide-solitaire/), puis [essayez une donne](/fr/jeux/pyramide-solitaire/). Toutes sont gagnables.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie au solitaire Pyramide ?",
      "Associer les cartes de la pyramide entre elles avant d'utiliser la pioche, vider d'abord les rangées du bas et regarder ce que chaque paire dégage avant de la retirer.",
    ],
    [
      "Pourquoi je n'arrive pas à gagner au solitaire Pyramide ?",
      "Souvent parce qu'une carte est posée sur son seul partenaire, ou que les paires ont été gaspillées dans la pioche. De plus, beaucoup de donnes au hasard sont impossibles ; GameLake ne distribue que des parties gagnables.",
    ],
    [
      "Quel pourcentage de parties de solitaire Pyramide peut-on gagner ?",
      "Avec des donnes au hasard et des tours limités, seulement une minorité. Autoriser plus de tours de pioche augmente beaucoup les chances.",
    ],
    [
      "Faut-il retirer les rois tout de suite ?",
      "Oui. Un roi part seul et n'a jamais besoin de partenaire : le retirer dès qu'il est dégagé ne coûte rien.",
    ],
  ],
  related: ["how-to-play-pyramid-solitaire", "how-to-win-solitaire", "freecell-strategy", "spider-solitaire-strategy"],
};

export default article;
