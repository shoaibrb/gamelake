import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "checkers-rules-jumps-kings",
  slug: "regles-des-dames-prises-et-rafles",
  game: "checkers",
  title: "Règles des dames expliquées : rafles, prise obligatoire et recul",
  seoTitle: "Règles des dames : rafles et prise obligatoire | GameLake",
  description:
    "Peut-on faire une rafle aux dames ? La prise est-elle obligatoire ? Peut-on reculer ? Les règles officielles, les règles maison et les autres variantes.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Aux dames anglaises sur 8×8 : **oui, on peut faire une rafle** (double, triple…), tant que la même pièce trouve des pièces à sauter. **Oui, la prise est obligatoire** dès qu'une prise est possible, mais vous choisissez laquelle. **Non, un pion ne peut ni reculer ni prendre en arrière** ; seule une dame le peut. Un pion qui atteint la dernière rangée va à dame, et son tour s'arrête là.",
  sections: [
    {
      heading: "Peut-on faire une rafle aux dames ?",
      blocks: [
        {
          type: "p",
          text: "Oui. Après une prise, si la même pièce peut sauter une autre pièce adverse depuis sa case d'arrivée, elle **doit continuer** dans le même tour. Il n'y a pas de limite : une prise double, triple ou plus longue encore ne forme qu'un seul coup, et la pièce peut changer de diagonale entre deux sauts. Toutes les pièces sautées sont retirées.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w...w..",
              "....w...",
              "........",
              "....w...",
              "........",
              "..w.....",
              ".g...g..",
              "g...g...",
            ],
            paths: [["6,1", "4,3", "2,5", "0,3"]],
            captures: ["5,2", "3,4", "1,4"],
          },
          alt: "Un pion turquoise en bas à gauche saute trois pions ivoire d'affilée : deux fois vers le haut à droite, puis vers le haut à gauche jusqu'à la rangée du haut, où il va à dame.",
          caption:
            "Une rafle de trois pièces. Le turquoise saute trois pions ivoire en un seul coup, change de direction pour le dernier saut et arrive sur la dernière rangée, où il va à dame.",
        },
        {
          type: "h3",
          text: "Peut-on prendre trois pièces d'un coup ?",
        },
        {
          type: "p",
          text: "Oui, et les règles traitent ce cas exactement comme une prise double : une pièce, un tour, autant de sauts que possible. Un **pion** ne peut sauter que vers l'avant pendant la rafle, alors qu'une **dame** peut sauter vers l'avant et vers l'arrière. Une pièce ne peut pas sauter deux fois la même pièce adverse dans un même coup.",
        },
      ],
    },
    {
      heading: "La prise est-elle obligatoire aux dames ?",
      blocks: [
        {
          type: "p",
          text: "Oui. Aux dames, **la prise est obligatoire** : si l'une de vos pièces peut sauter, vous devez prendre au lieu de jouer un coup normal. C'est cette règle qui rend le jeu si tactique, car l'adversaire peut vous offrir une pièce en sachant que vous serez obligé de la prendre.",
        },
        {
          type: "ul",
          items: [
            "**Vous choisissez quelle prise.** Si deux pièces différentes peuvent sauter, ou si une pièce peut sauter dans deux directions, prenez celle que vous voulez.",
            "**Vous n'êtes pas obligé de prendre le plus de pièces.** Aux dames anglaises, vous pouvez choisir une prise simple même si une rafle double est possible ailleurs.",
            "**Vous devez en revanche finir la rafle** que vous avez commencée. Impossible de s'arrêter en plein milieu.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".....w.w",
              "w.w.....",
              "........",
              "........",
              ".w...w..",
              "..g...g.",
              "...g....",
              "........",
            ],
            must: ["5,2", "5,6"],
            paths: [
              ["5,2", "3,0"],
              ["5,6", "3,4"],
            ],
            crosses: ["5,4"],
          },
          alt: "Deux pions turquoise ont chacun un pion ivoire en diagonale devant eux avec une case vide derrière : les deux peuvent prendre. Un troisième pion turquoise, derrière eux, a un coup normal barré d'une croix car il est interdit.",
          caption:
            "Le turquoise peut prendre avec l'une ou l'autre des pièces entourées, au choix. Un coup normal, comme celui qui est barré, est interdit tant qu'une prise est possible.",
        },
        {
          type: "h3",
          text: "Qu'est-ce que « souffler » un pion ?",
        },
        {
          type: "p",
          text: "Autrefois, et encore dans bien des parties entre amis, si vous oubliiez une prise, l'adversaire pouvait vous « souffler » : retirer la pièce qui aurait dû prendre. Le soufflage ne fait plus partie des règles officielles. Aujourd'hui, une prise oubliée est simplement corrigée : on reprend le coup et on joue la prise. Sur GameLake, le jeu ne vous laisse pas jouer un coup normal quand une prise est possible, donc vous ne pouvez pas en oublier une par accident.",
        },
      ],
    },
    {
      heading: "Peut-on reculer aux dames ?",
      blocks: [
        {
          type: "p",
          text: "**Pas avec un pion ordinaire.** Aux dames anglaises, un pion avance et prend **uniquement en diagonale vers l'avant**, vers le camp adverse. Il ne peut pas reculer, ni sauter une pièce adverse placée derrière lui, même quand la case au-delà est vide.",
        },
        {
          type: "p",
          text: "**Une dame, si.** Dès qu'un pion va à dame, il se déplace et prend en diagonale dans les quatre directions, une case à la fois. C'est pourquoi la première dame est souvent un tournant de la partie.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "....g...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                highlight: ["3,4"],
                dots: ["2,3", "2,5"],
                crosses: ["5,2"],
              },
              alt: "Un pion turquoise avec un pion ivoire en diagonale derrière lui. Le pion peut aller sur les deux cases devant lui, mais la case du saut en arrière est barrée.",
              caption:
                "Un pion ne peut pas prendre en arrière : seuls les deux coups vers l'avant sont permis.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "....G...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,4", "5,2"]],
                captures: ["4,3"],
              },
              alt: "La même position avec une dame verte au lieu d'un pion. La dame saute en arrière par-dessus le pion ivoire et le prend.",
              caption:
                "Une dame, si : même position, mais cette fois le saut en arrière est une prise (et elle est obligatoire).",
            },
          ],
        },
      ],
    },
    {
      heading: "Les dames et la promotion : les détails",
      blocks: [
        {
          type: "ul",
          items: [
            "**Quand :** un pion va à dame dès qu'il arrive sur la dernière rangée, par un coup normal ou par une prise.",
            "**Aller à dame termine le tour.** Si un pion atteint la dernière rangée au milieu d'une rafle, il s'arrête là, même si, devenu dame, il pourrait continuer à sauter. Il pourra prendre au tour suivant.",
            "**Jusqu'où va une dame :** une case en diagonale à chaque pas, vers l'avant ou vers l'arrière. Aux dames anglaises, les dames ne volent pas à travers le damier.",
            "**Combien de dames :** aucune limite. Avec un vrai jeu, on marque une dame en posant dessus une pièce prise de la même couleur.",
          ],
        },
      ],
    },
    {
      heading: "Les règles maison courantes",
      blocks: [
        {
          type: "p",
          text: "Beaucoup de gens apprennent les dames en famille, avec des règles qui ont dérivé au fil des ans. Aucune n'est fausse pour une partie amicale, mais ce ne sont pas les règles officielles, et elles changent beaucoup la stratégie.",
        },
        {
          type: "table",
          head: ["Règle", "Dames anglaises officielles", "Règle maison fréquente"],
          rows: [
            [
              "Prise",
              "Obligatoire",
              "Facultative, ou « souffler » la pièce qui n'a pas pris",
            ],
            ["Pions qui prennent en arrière", "Interdit", "Parfois permis"],
            [
              "Déplacement des dames",
              "Une case à la fois",
              "N'importe quelle distance sur une diagonale",
            ],
            [
              "Dernière rangée atteinte en pleine rafle",
              "Le tour s'arrête",
              "La nouvelle dame continue à sauter",
            ],
            ["Qui commence", "Les pions les plus foncés", "Au choix des joueurs"],
          ],
          caption:
            "Les règles officielles comparées aux règles que beaucoup de familles jouent à la maison.",
        },
        {
          type: "p",
          text: "GameLake suit les règles officielles des dames anglaises (américaines) : les mêmes réflexes marcheront contre Hops et dans n'importe quelle partie de club ou de tournoi de cette variante.",
        },
      ],
    },
    {
      heading: "Les dames internationales et les autres variantes",
      blocks: [
        {
          type: "p",
          text: "Ce jeu n'est qu'un membre d'une grande famille de jeux de dames, et plusieurs des règles ci-dessus sont justement celles où les variantes diffèrent. Si vous avez appris ailleurs (en France, ce sera souvent les dames internationales) et que les règles vous semblaient différentes, voici sans doute pourquoi.",
        },
        {
          type: "table",
          head: [
            "Variante",
            "Damier et pions",
            "Les pions prennent en arrière ?",
            "Dames",
          ],
          rows: [
            [
              "Dames américaines / anglaises",
              "8×8, 12 chacun",
              "Non",
              "Une case à la fois",
            ],
            [
              "Dames internationales",
              "10×10, 20 chacun",
              "Oui",
              "N'importe quelle distance (« volantes »)",
            ],
            ["Dames russes", "8×8, 12 chacun", "Oui", "N'importe quelle distance"],
            ["Dames brésiliennes", "8×8, 12 chacun", "Oui", "N'importe quelle distance"],
          ],
          caption:
            "Comment les principales variantes diffèrent sur les règles qui font le plus débat.",
        },
        {
          type: "p",
          text: "Les dames internationales ont aussi une **règle de la prise majoritaire** : quand vous avez le choix entre plusieurs prises, vous devez jouer celle qui prend le plus de pièces, et les blancs commencent. Aux dames russes, un pion qui atteint la dernière rangée au milieu d'une prise devient dame immédiatement et continue de sauter en tant que dame.",
        },
      ],
    },
  ],
  faq: [
    [
      "Peut-on faire une rafle aux dames ?",
      "Oui. Si une pièce peut encore sauter après une prise, elle doit continuer dans le même tour. Les prises doubles, triples et plus longues sont toutes permises.",
    ],
    [
      "Peut-on reculer aux dames ?",
      "Seulement avec une dame. Les pions ordinaires avancent et prennent uniquement en diagonale vers l'avant. Une fois promue, une dame peut aussi reculer et prendre en arrière. (Aux dames internationales, les pions peuvent prendre en arrière.)",
    ],
    [
      "La prise est-elle obligatoire aux dames ?",
      "Oui, selon les règles officielles. Si vous pouvez prendre, vous devez le faire, mais vous pouvez choisir laquelle quand il y en a plusieurs.",
    ],
    [
      "Peut-on prendre trois pions d'un coup aux dames ?",
      "Oui. Une pièce continue de sauter tant qu'il y a des pièces adverses à sauter avec une case vide derrière elles : les prises triples et plus longues sont donc permises.",
    ],
    [
      "Une dame peut-elle prendre en arrière ?",
      "Oui. Une dame peut sauter dans les quatre directions diagonales, et mélanger sauts vers l'avant et vers l'arrière dans une même rafle.",
    ],
    [
      "Aller à dame termine-t-il le tour ?",
      "Oui. Aux dames anglaises, un pion qui atteint la dernière rangée va à dame et s'arrête, même au milieu d'une rafle.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "how-to-win-checkers",
    "castling-en-passant-stalemate",
  ],
};

export default article;
