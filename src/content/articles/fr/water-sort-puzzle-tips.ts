import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "water-sort-puzzle-tips",
  slug: "astuces-water-sort",
  game: "watersort",
  title: "Astuces Water Sort : comment résoudre chaque niveau",
  seoTitle: "Astuces Water Sort : résoudre chaque niveau | GameLake",
  description:
    "Résoudre les niveaux de Water Sort : gardez un bocal vide, regardez ce que révèle chaque versement, finissez les bocaux tôt et servez-vous des aides.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour résoudre un niveau de Water Sort, gardez un **bocal vide** le plus longtemps possible et, avant chaque versement, regardez **quelle couleur il fait apparaître** et où elle pourra aller ensuite. Terminez un bocal dès qu'un versement le remplit, ne dispersez pas une couleur dans plusieurs bocaux et annulez tôt plutôt que tard. Sur GameLake, chaque niveau est d'abord vérifié par un solveur : il y a toujours une solution.",
  sections: [
    {
      heading: "Les règles en 30 secondes",
      blocks: [
        {
          type: "ul",
          items: [
            "Touchez un bocal pour le prendre, puis touchez un autre bocal pour verser dedans.",
            "L'eau ne se verse que sur la **même couleur** ou dans un **bocal vide**.",
            "Chaque bocal contient **4 couches**. Toutes les couches de la couleur du dessus se versent ensemble, autant qu'il en rentre ; le reste ne bouge pas.",
            "Un bocal plein d'une seule couleur reçoit un bouchon nénuphar : il est terminé. Rangez chaque couleur dans son propre bocal pour gagner.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[0, 2, 1, 1], [3, 1], []],
            pour: [0, 1],
          },
          alt: "Trois bocaux. Le premier contient du rouge, du bleu et deux couches de jaune sur le dessus. Le deuxième contient du vert avec une couche de jaune dessus. Le troisième est vide. Une flèche montre un versement du premier bocal vers le deuxième.",
          caption:
            "Les deux couches de jaune se versent ensemble sur le jaune et remplissent le deuxième bocal. Verser du jaune sur du vert serait interdit.",
        },
        {
          type: "p",
          text: "Si le bocal cible n'a de place que pour une partie de la couleur du dessus, seule cette partie se déplace. Trois jaunes versés dans un bocal qui n'a qu'une place libre n'en déplacent qu'un et en laissent deux derrière, ce qui est rarement ce qu'on veut.",
        },
      ],
    },
    {
      heading: "Astuce 1 : protégez votre bocal vide",
      blocks: [
        {
          type: "p",
          text: "Chaque niveau de GameLake commence avec **deux bocaux vides**, et ce sont les choses les plus précieuses du plateau. Un bocal vide est le seul endroit où mettre une couleur qui n'a nulle part ailleurs où aller : c'est grâce à lui qu'on dégage les couches enfouies.",
        },
        {
          type: "p",
          text: "Évitez de remplir un bocal vide avec une couleur qui va juste y rester. Un bon usage du bocal vide, c'est un versement qui vous permettra de le vider de nouveau bientôt, ou qui commence un bocal que vous pourrez terminer : la même couleur qui sort de deux ou trois autres bocaux dans les versements suivants.",
        },
      ],
    },
    {
      heading: "Astuce 2 : regardez ce que révèle chaque versement",
      blocks: [
        {
          type: "p",
          text: "Chaque versement révèle la couche du dessous. Avant de verser, demandez-vous : une fois cette couleur déplacée, où va la couleur d'en dessous ? Si la réponse est « nulle part », le versement ne fait peut-être que déplacer le problème. Si la couleur du dessous peut aller directement sur une couleur identique, le versement est en général bon.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0, 4], [3, 0], []],
                pour: [0, 2],
              },
              alt: "Le premier bocal contient du bleu, deux couches de rouge et du violet sur le dessus. Le deuxième contient du vert et du rouge. Le troisième est vide. Une flèche montre le violet versé dans le bocal vide.",
              caption: "Garez le violet dans le bocal vide…",
            },
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0], [3, 0], [4]],
                pour: [0, 1],
              },
              alt: "Le premier bocal a maintenant deux couches de rouge sur le dessus, et une flèche montre qu'elles se versent sur le rouge du deuxième bocal.",
              caption:
                "…et les deux rouges qu'il cachait peuvent rejoindre l'autre rouge.",
            },
          ],
        },
        {
          type: "p",
          text: "C'est exactement ainsi qu'**Apprends-moi** explique un tel versement : « Utilisez le bocal vide pour libérer le rouge du dessous : versez-y le violet. »",
        },
      ],
    },
    {
      heading: "Astuce 3 : terminez les bocaux dès que possible",
      blocks: [
        {
          type: "p",
          text: "Un versement qui complète un bocal vaut presque toujours la peine. Un bocal terminé est hors du jeu pour de bon, il ne peut plus jamais être bloqué, et c'est une couleur de moins à gérer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [
              [1, 1, 1],
              [2, 0, 1],
              [0, 0, 2],
            ],
            pour: [1, 0],
            good: [0],
          },
          alt: "Le premier bocal contient trois couches de jaune. Le deuxième contient du bleu, du rouge et du jaune sur le dessus. Une flèche montre le jaune versé dans le premier bocal, qui devient plein de jaune.",
          caption:
            "Un seul versement complète le bocal jaune, qui reçoit son bouchon nénuphar.",
        },
      ],
    },
    {
      heading: "Astuce 4 : gardez chaque couleur groupée",
      blocks: [
        {
          type: "p",
          text: "Répartir une couleur entre deux bocaux à moitié pleins vous coûte des versements plus tard, car il faudra la regrouper, et cela prend de la place dont vous avez besoin pour d'autres couleurs. Quand deux bocaux ont la même couleur sur le dessus, versez **la plus petite pile sur la plus grande**, pour que la plus grande devienne la maison de cette couleur.",
        },
        {
          type: "p",
          text: "Une couleur tout au **fond** d'un bocal est une candidate naturelle pour être la couleur finale de ce bocal : une fois que tout ce qui est au-dessus est parti, les autres couches de cette couleur peuvent y être versées directement.",
        },
      ],
    },
    {
      heading: "Astuce 5 : prévoyez deux ou trois versements à l'avance",
      blocks: [
        {
          type: "ol",
          items: [
            "Cherchez les versements qui complètent un bocal. Faites-les en premier.",
            "Cherchez les versements sur une couleur identique qui font aussi apparaître une couleur qui a un endroit où aller.",
            "Seulement ensuite, utilisez un bocal vide, en choisissant le versement qui libère la couche la plus utile en dessous.",
            "Si toutes les options vous laissent sans bocal vide et sans couleurs assorties sur le dessus, arrêtez-vous et annulez avant d'être coincé.",
          ],
        },
        {
          type: "tip",
          text: "Moins de versements, plus d'étoiles. Égalez la meilleure solution de Hops (le **par** du niveau) pour trois étoiles ; rester à environ un quart au-dessus du par, plus un, en rapporte encore deux.",
        },
      ],
    },
    {
      heading: "Bloqué : annuler, + Bocal, recommencer ou Apprends-moi",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Couleurs", "Annulations par niveau", "+ Bocal"],
          rows: [
            ["Facile", "4–5", "5", "Oui, une fois par niveau"],
            ["Moyen", "7–8", "3", "Oui, une fois par niveau"],
            ["Difficile", "10–12", "1", "Non"],
            ["Défi du jour", "9", "2", "Non"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Annuler** reprend votre dernier versement. Vous n'en avez que quelques-uns par niveau : servez-vous-en pour revenir sur une erreur, pas pour explorer.",
            "**+ Bocal** ajoute un bocal vide supplémentaire en Facile et en Moyen. C'est une grosse aide sur un plateau encombré : gardez-le pour quand vous en avez vraiment besoin.",
            "**Recommencer** remet le niveau à zéro et vous rend vos annulations.",
            "**Apprends-moi** calcule une solution gagnante à partir de là où vous en êtes et explique le prochain versement avec des mots simples. S'il n'y a plus de solution gagnante, il vous le dit, pour que vous sachiez qu'il faut annuler ou recommencer.",
          ],
        },
      ],
    },
    {
      heading: "Tous les niveaux de Water Sort ont-ils une solution ?",
      blocks: [
        {
          type: "p",
          text: "Sur GameLake, oui. Chaque niveau est tiré au hasard, puis un solveur cherche comment le trier avant même que vous le voyiez. Les niveaux que le solveur ne sait pas trier, et ceux qui sont trop faciles, sont écartés. Le nombre de versements de la meilleure solution du solveur devient le par du niveau. Autrement dit, si vous êtes bloqué, le niveau n'est pas cassé : un versement précédent vous a fait quitter le chemin gagnant, et annuler, recommencer ou Apprends-moi vous y ramèneront.",
        },
        {
          type: "p",
          text: "Les joueurs daltoniens peuvent trier par forme : chaque couleur a son propre symbole sur chaque couche, comme un cœur, une étoile, une goutte, une feuille ou une lune.",
        },
      ],
    },
  ],
  faq: [
    [
      "Tous les niveaux de Water Sort ont-ils une solution ?",
      "Sur GameLake, oui. Chaque niveau est vérifié par un solveur avant que vous le jouiez : il existe donc toujours une solution gagnante depuis le départ.",
    ],
    [
      "Combien de couches contient chaque bocal ?",
      "Quatre. Un bocal avec quatre couches d'une seule couleur est terminé et reçoit un bouchon nénuphar.",
    ],
    [
      "Peut-on verser sur une autre couleur dans Water Sort ?",
      "Non. L'eau ne se verse que sur la même couleur ou dans un bocal vide.",
    ],
    [
      "Que faire quand on est bloqué dans Water Sort ?",
      "Annulez quelques versements, ajoutez le bocal en plus en Facile ou Moyen, ou recommencez. Apprends-moi montre un versement qui mène encore à la victoire, ou vous dit qu'il n'y a plus de solution.",
    ],
    [
      "Comment obtenir trois étoiles ?",
      "Résolvez le niveau en autant de versements que la meilleure solution de Hops (le par), ou moins. Quelques versements au-dessus du par rapportent encore deux étoiles.",
    ],
  ],
  related: [
    "how-to-play-water-sort-puzzle",
    "block-puzzle-tips",
    "how-to-solve-nonograms",
  ],
};

export default article;
