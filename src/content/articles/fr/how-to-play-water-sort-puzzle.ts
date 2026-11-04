import type { TranslatedArticle, WaterSortDiagram } from "../types";

/*
 * Walkthrough level copied verbatim from the English guide (checked there with the game engine).
 * Colours: 0 red heart, 1 yellow star, 2 blue drop.
 */
const steps: { jars: number[][]; pour?: [number, number]; good?: number[] }[] =
  [
    { jars: [[0, 2, 2, 1], [0, 1, 0, 0], [2, 1, 1, 2], [], []], pour: [0, 3] },
    { jars: [[0, 2, 2], [0, 1, 0, 0], [2, 1, 1, 2], [1], []], pour: [2, 0] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2, 1, 1], [1], []], pour: [2, 3] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2], [1, 1, 1], []], pour: [0, 2] },
    { jars: [[0], [0, 1, 0, 0], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 0] },
    { jars: [[0, 0, 0], [0, 1], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 3] },
    { jars: [[0, 0, 0], [0], [2, 2, 2, 2], [1, 1, 1, 1], []], pour: [1, 0] },
    {
      jars: [[0, 0, 0, 0], [], [2, 2, 2, 2], [1, 1, 1, 1], []],
      good: [0, 2, 3],
    },
  ];
const step = (i: number): WaterSortDiagram => ({
  kind: "watersort",
  ...steps[i],
});

const article: TranslatedArticle = {
  source: "how-to-play-water-sort-puzzle",
  slug: "regles-water-sort",
  game: "watersort",
  title: "Règles du Water Sort : comment jouer et premiers niveaux",
  seoTitle: "Règles du Water Sort : comment jouer | GameLake",
  description:
    "Apprenez le Water Sort en cinq minutes : les règles du versement, combien d'eau passe, et un petit niveau résolu versement par versement.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Au Water Sort, vous versez de l'eau colorée d'un bocal à l'autre jusqu'à ce que **chaque bocal ne contienne qu'une seule couleur**. Touchez un bocal, puis un autre pour verser : l'eau ne va que **sur la même couleur ou dans un bocal vide**, et chaque bocal contient 4 couches. Toutes les couches identiques du dessus se versent ensemble, autant qu'il en rentre.",
  sections: [
    {
      heading: "Les règles",
      blocks: [
        {
          type: "ul",
          items: [
            "**But :** trier l'eau pour que chaque bocal soit plein d'une seule couleur (ou vide). Un bocal terminé reçoit un bouchon nénuphar.",
            "**Verser :** touchez le bocal d'où verser, puis celui où verser.",
            "**Assortir :** l'eau ne se pose que sur **la même couleur**, ou dans un **bocal vide**. Un bocal plein ne prend rien.",
            "**Contenance :** chaque bocal contient **4 couches**.",
            "**Ordre :** seule la couleur du dessus peut bouger. Les couches du dessous attendent que tout ce qui est au-dessus soit parti.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[3, 1], [2, 3, 0], [0, 0, 0, 0], []],
            good: [3],
            bad: [1, 2],
          },
          alt: "Quatre bocaux. Le premier contient du vert avec du jaune dessus. Le deuxième du bleu, du vert et du rouge dessus. Le troisième est plein de rouge. Le quatrième est vide et entouré en vert clair ; le deuxième et le troisième sont entourés en orange.",
          caption:
            "Où peut aller le jaune ? Dans le bocal vide (vert clair). Pas sur le rouge, ni dans le bocal plein (orange).",
        },
        {
          type: "p",
          text: "Chaque couleur a son propre symbole sur chaque couche (un cœur pour le rouge, une étoile pour le jaune, une goutte pour le bleu, etc.) : vous pouvez jouer par la forme si les couleurs sont difficiles à distinguer.",
        },
      ],
    },
    {
      heading: "Combien d'eau passe",
      blocks: [
        {
          type: "p",
          text: "Un versement déplace **toutes les couches de la couleur du dessus qui se suivent**, tant qu'il y a de la place. Si le bocal de destination a moins de place que cela, seule la quantité qui rentre passe, et le reste ne bouge pas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[2, 1, 1, 1], [0, 0, 1], []],
            pour: [0, 1],
          },
          alt: "Le premier bocal contient du bleu avec trois couches de jaune dessus. Le deuxième contient deux rouges et un jaune, avec une place libre. Une flèche montre un versement du premier bocal vers le deuxième.",
          caption:
            "Trois jaunes sur le dessus, mais une seule place : un jaune passe et deux restent.",
        },
        {
          type: "p",
          text: "Un versement partiel comme celui-ci est permis, mais il répartit le jaune entre deux bocaux, ce qui coûte en général des versements plus tard. Mieux vaut compter la place libre avant de toucher.",
        },
      ],
    },
    {
      heading: "Pas à pas : un échauffement à trois couleurs",
      blocks: [
        {
          type: "p",
          text: "Voici un petit niveau résolu versement par versement, avec du rouge, du jaune et du bleu et deux bocaux vides. Numérotez les bocaux de 1 à 5 depuis la gauche. Il est plus petit que n'importe quel vrai niveau de GameLake, mais toutes ses idées s'appliquent. Nous l'avons vérifié avec le solveur du jeu : impossible de le trier en moins de 7 versements.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: step(0),
              alt: "Départ. Bocal 1 : rouge, bleu, bleu, jaune dessus. Bocal 2 : rouge, jaune, rouge, rouge. Bocal 3 : bleu, jaune, jaune, bleu. Bocaux 4 et 5 vides. Flèche du bocal 1 vers le bocal 4.",
              caption:
                "1. Rien ne correspond encore : garez le jaune du bocal 1 dans un bocal vide. Cela découvre deux bleus.",
            },
            {
              diagram: step(1),
              alt: "Le bocal 1 a maintenant du bleu dessus, le bocal 4 contient un jaune. Flèche du bocal 3 vers le bocal 1.",
              caption:
                "2. Versez le bleu du dessus du bocal 3 sur les bleus du bocal 1. Cela découvre les jaunes du bocal 3.",
            },
            {
              diagram: step(2),
              alt: "Le bocal 3 a maintenant deux jaunes dessus. Flèche du bocal 3 vers le bocal 4.",
              caption:
                "3. Les deux jaunes se versent ensemble sur le jaune du bocal 4.",
            },
            {
              diagram: step(3),
              alt: "Le bocal 3 contient un seul bleu, le bocal 1 trois bleus sur un rouge. Flèche du bocal 1 vers le bocal 3.",
              caption:
                "4. Les trois bleus se versent sur le bleu du bocal 3. Le bocal bleu est terminé.",
            },
            {
              diagram: step(4),
              alt: "Le bocal 1 contient un rouge, le bocal 3 est plein de bleu avec un bouchon. Flèche du bocal 2 vers le bocal 1.",
              caption: "5. Les deux rouges du dessus du bocal 2 rejoignent le rouge resté dans le bocal 1.",
            },
            {
              diagram: step(5),
              alt: "Le bocal 2 a maintenant du jaune dessus. Flèche du bocal 2 vers le bocal 4.",
              caption: "6. Le jaune complète le bocal 4.",
            },
            {
              diagram: step(6),
              alt: "Le bocal 2 contient un rouge. Flèche du bocal 2 vers le bocal 1.",
              caption: "7. Le dernier rouge complète le bocal 1.",
            },
            {
              diagram: step(7),
              alt: "Trié : le bocal 1 plein de rouge, le bocal 3 plein de bleu, le bocal 4 plein de jaune, chacun avec un bouchon, et les bocaux 2 et 5 vides.",
              caption:
                "Trié en 7 versements, sans jamais avoir eu besoin du deuxième bocal vide.",
            },
          ],
        },
        {
          type: "p",
          text: "Trois réflexes ont tout fait : le seul versement dans un bocal vide a été celui qui **découvrait quelque chose d'utile** (les bleus), tous les autres sont allés **sur une couleur identique**, et chaque bocal a été **terminé dès que possible**. Garder le bocal 5 vide du début à la fin, c'était s'assurer d'avoir toujours une porte de sortie.",
        },
      ],
    },
    {
      heading: "Quatre erreurs de débutant",
      blocks: [
        {
          type: "ol",
          items: [
            "**Remplir tôt les deux bocaux vides.** Sans bocal vide, une couleur enfouie ne peut aller que sur un dessus identique, et il n'y en a souvent pas. Essayez de garder un bocal vide le plus longtemps possible.",
            "**Verser sans regarder dessous.** Avant chaque versement, regardez ce qu'il découvre. Si cette couleur n'a nulle part où aller, le versement ne fait peut-être que déplacer le problème.",
            "**Disperser une couleur.** Les versements partiels et le fait de verser la même couleur dans deux bocaux différents l'éparpillent. La regrouper ensuite coûte des versements, et les versements coûtent des étoiles.",
            "**Explorer avec Annuler.** Les annulations sont limitées : réfléchissez un ou deux versements à l'avance au lieu de tâtonner. Si un niveau a mal tourné, **Recommencer** le remet à zéro et vous rend vos annulations.",
          ],
        },
      ],
    },
    {
      heading: "Vos premiers niveaux sur GameLake",
      blocks: [
        {
          type: "p",
          text: "Chaque niveau est tiré au hasard puis vérifié par un solveur : il existe toujours un moyen de le trier. Chacun commence avec **deux bocaux vides**, et le nombre de couleurs augmente au fil des niveaux :",
        },
        {
          type: "table",
          head: ["Mode", "Couleurs", "Annulations par niveau", "+ Bocal"],
          rows: [
            ["Facile", "4 (niveaux 1 à 3), puis 5", "5", "Une fois par niveau"],
            ["Moyen", "7 (niveaux 1 à 5), puis 8", "3", "Une fois par niveau"],
            ["Difficile", "10, jusqu'à 12", "1", "Non"],
            ["Défi du jour", "9", "2", "Non"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Le par** est le nombre de versements de la meilleure solution de Hops. Égalez-le pour trois étoiles ; quelques versements de plus en rapportent encore deux.",
            "**Annuler** reprend un versement, **+ Bocal** ajoute un bocal vide supplémentaire, et **Recommencer** vous rend le niveau et vos annulations.",
            "**Apprends-moi** calcule une solution gagnante à partir de là où vous en êtes et explique le prochain versement, par exemple : « Utilisez le bocal vide pour libérer le bleu du dessous : versez-y le jaune. » S'il n'y a plus de solution gagnante, il vous le dit.",
            "Le **défi du jour** est le même casse-tête pour tous les joueurs : comparez vos versements avec vos amis.",
          ],
        },
        {
          type: "p",
          text: "Envie d'aller plus loin ? [Les astuces Water Sort](/fr/guides/astuces-water-sort/) expliquent comment protéger vos bocaux vides, prévoir quelques versements à l'avance et vous sortir d'une mauvaise passe.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment joue-t-on au Water Sort ?",
      "Touchez un bocal, puis un autre, pour verser. L'eau ne va que sur la même couleur ou dans un bocal vide, et chaque bocal contient 4 couches. Rangez chaque couleur dans son propre bocal pour gagner.",
    ],
    [
      "Peut-on verser de l'eau sur une autre couleur ?",
      "Non. On ne peut verser que sur la même couleur du dessus, ou dans un bocal vide.",
    ],
    [
      "Que se passe-t-il si le bocal n'a pas assez de place ?",
      "Seules les couches qui rentrent sont versées ; les autres restent dans le premier bocal.",
    ],
    [
      "Combien de bocaux vides a-t-on ?",
      "Chaque niveau de GameLake commence avec deux. En Facile et en Moyen, vous pouvez en ajouter un par niveau avec + Bocal.",
    ],
    [
      "Tous les niveaux ont-ils une solution ?",
      "Oui. Chaque niveau est vérifié par un solveur avant que vous le jouiez, et le par vient de la meilleure solution du solveur.",
    ],
  ],
  related: [
    "water-sort-puzzle-tips",
    "how-to-play-block-puzzle",
    "how-to-solve-nonograms",
  ],
};

export default article;
