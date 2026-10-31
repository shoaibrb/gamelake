import type { TranslatedArticle } from "../types";

const rook = [
  "d1",
  "d2",
  "d3",
  "d5",
  "d6",
  "d7",
  "d8",
  "a4",
  "b4",
  "c4",
  "e4",
  "f4",
  "g4",
  "h4",
];
const bishop = [
  "a1",
  "b2",
  "c3",
  "e5",
  "f6",
  "g7",
  "h8",
  "a7",
  "b6",
  "c5",
  "e3",
  "f2",
  "g1",
];

const article: TranslatedArticle = {
  source: "how-chess-pieces-move",
  slug: "deplacement-des-pieces-aux-echecs",
  game: "chess",
  title: "Le déplacement des pièces aux échecs : le guide du débutant",
  seoTitle: "Le déplacement des pièces aux échecs | GameLake",
  description:
    "Comment le roi, la dame, la tour, le fou, le cavalier et le pion se déplacent et prennent, avec un schéma par pièce, leur nombre et leur valeur.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Chaque pièce d'échecs a sa propre façon de bouger. La **tour** se déplace en ligne droite, le **fou** en diagonale, la **dame** en ligne droite ou en diagonale, et le **roi** d'une case dans n'importe quelle direction. Le **cavalier** saute en forme de L par-dessus les autres pièces, et le **pion** avance d'une case (deux à son premier coup) mais prend en diagonale.",
  sections: [
    {
      heading: "Les bases, valables pour toutes les pièces",
      blocks: [
        {
          type: "ul",
          items: [
            "On joue une pièce par tour. Les Blancs commencent.",
            "Aucune pièce, sauf le cavalier, ne peut sauter par-dessus une autre. Si quelque chose bloque le chemin, la ligne s'arrête là.",
            "On **prend** une pièce en allant sur la case qu'occupe une pièce adverse, qui est retirée de l'échiquier. On ne peut jamais aller sur une case occupée par sa propre pièce.",
            "Toutes les pièces sauf le pion prennent de la même façon qu'elles se déplacent.",
            "On ne peut jamais jouer un coup qui laisse son propre roi en échec.",
          ],
        },
        {
          type: "p",
          text: "Chaque joueur commence avec **16 pièces** (32 au total) : 1 roi, 1 dame, 2 tours, 2 fous, 2 cavaliers et 8 pions. Si votre échiquier n'est pas encore installé, lisez [comment disposer l'échiquier](/fr/guides/disposition-echiquier/).",
        },
        {
          type: "p",
          text: "Dans les schémas, les points verts montrent où la pièce peut aller depuis sa case.",
        },
      ],
    },
    {
      heading: "La tour",
      blocks: [
        {
          type: "p",
          text: "La tour se déplace d'autant de cases qu'elle veut en ligne droite : en avant, en arrière, à gauche ou à droite. Elle ne peut pas aller en diagonale. Les tours sont les plus fortes sur les colonnes ouvertes, sans pions sur le chemin, et deux tours qui travaillent ensemble sur la même rangée ou la même colonne forment une équipe redoutable.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "Une tour en d4 peut aller sur toutes les cases de la colonne d et de la quatrième rangée : 14 cases.",
          caption: "Une tour en d4 atteint 14 cases sur sa rangée et sa colonne.",
        },
      ],
    },
    {
      heading: "Le fou",
      blocks: [
        {
          type: "p",
          text: "Le fou se déplace d'autant de cases qu'il veut en diagonale. Comme il ne bouge qu'en diagonale, il reste sur la même couleur toute la partie : chaque camp a un fou de cases blanches et un fou de cases noires.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "Un fou en d4 peut se déplacer sur les deux diagonales qui passent par d4, de a1 à h8 et de a7 à g1 : 13 cases.",
          caption:
            "Un fou en d4 couvre ses deux diagonales, 13 cases, toutes foncées comme la sienne.",
        },
      ],
    },
    {
      heading: "La dame",
      blocks: [
        {
          type: "p",
          text: "La dame réunit la tour et le fou : elle se déplace d'autant de cases qu'elle veut en ligne droite ou en diagonale. C'est donc la pièce la plus puissante de l'échiquier. Les débutants la sortent souvent très tôt, mais elle se fait facilement chasser : mieux vaut en général développer d'abord ses cavaliers et ses fous.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "Une dame en d4 peut se déplacer sur la colonne d, la quatrième rangée et les deux diagonales : 27 cases.",
          caption: "Une dame au centre contrôle 27 cases.",
        },
      ],
    },
    {
      heading: "Le roi",
      blocks: [
        {
          type: "p",
          text: "Le roi se déplace d'une case dans n'importe quelle direction. C'est la pièce la plus importante : si votre roi est en échec et ne peut pas s'en sortir, c'est **échec et mat** et la partie est terminée. Un roi ne peut jamais aller sur une case attaquée par une pièce adverse, donc les deux rois ne peuvent jamais se trouver côte à côte.",
        },
        {
          type: "p",
          text: "Une fois par partie, le roi peut aussi **roquer** : il se déplace de deux cases vers une tour, et la tour saute par-dessus lui. Les conditions sont expliquées dans [roque, prise en passant et pat](/fr/guides/roque-prise-en-passant-pat/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "Un roi en e4 peut aller sur chacune des huit cases qui l'entourent : d3, d4, d5, e3, e5, f3, f4 et f5.",
          caption:
            "Le roi se déplace d'une case dans n'importe quelle direction : huit cases depuis le milieu de l'échiquier.",
        },
      ],
    },
    {
      heading: "Le cavalier",
      blocks: [
        {
          type: "p",
          text: "Le cavalier se déplace en **L** : deux cases en ligne droite, puis une case sur le côté (ou une, puis deux). C'est la seule pièce qui peut **sauter par-dessus** les autres : peu importe ce qu'il y a entre les deux, il faut seulement que la case d'arrivée ne soit pas occupée par l'une de vos pièces.",
        },
        {
          type: "p",
          text: "Un repère pratique : le cavalier arrive toujours sur une case de la couleur opposée à celle de départ. Les cavaliers sont les plus forts au centre de l'échiquier, où ils atteignent huit cases ; dans un coin, ils n'en atteignent que deux.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "Un cavalier en d4, entouré de pions en c3, d3, e3, c5, d5 et e5, peut quand même sauter en b3, b5, c2, c6, e2, e6, f3 et f5.",
          caption:
            "Les pièces autour du cavalier ne l'arrêtent pas : depuis d4, il saute sur l'une des huit cases.",
        },
      ],
    },
    {
      heading: "Le pion",
      blocks: [
        {
          type: "p",
          text: "Le pion est la pièce la plus simple, mais celle qui a le plus de règles spéciales :",
        },
        {
          type: "ul",
          items: [
            "Il avance **tout droit d'une case**, jamais en arrière ni sur le côté.",
            "À son **premier coup seulement**, il peut avancer de deux cases.",
            "Il **prend en diagonale**, une case en avant à gauche ou à droite. Il ne peut pas prendre tout droit : un pion bloqué par une pièce juste devant lui ne peut plus avancer.",
            "Quand un pion atteint l'autre bout de l'échiquier, il est **promu** : vous l'échangez contre une dame, une tour, un fou ou un cavalier de votre couleur (presque toujours une dame). La promotion est possible même si vous avez encore votre dame d'origine.",
            "Il existe une dernière prise spéciale, la **prise en passant**, expliquée dans [notre guide du roque, de la prise en passant et du pat](/fr/guides/roque-prise-en-passant-pat/).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe2", "Pc4", "pc5", "pd5"],
            dots: ["e3", "e4"],
            captures: ["d5"],
            highlight: ["e2", "c4"],
          },
          alt: "Un pion blanc en e2 peut aller en e3 ou en e4. Un pion blanc en c4 est bloqué par un pion noir en c5, mais peut prendre en diagonale le pion noir en d5.",
          caption:
            "Le pion e2 peut avancer d'une ou deux cases. Le pion c4 est bloqué devant lui, mais peut prendre en d5.",
        },
      ],
    },
    {
      heading: "Ce que vaut chaque pièce",
      blocks: [
        {
          type: "p",
          text: "Pour juger un échange, les joueurs utilisent une échelle de points approximative. C'est un repère plutôt qu'une règle (un cavalier bien placé peut valoir plus qu'une tour enterrée), mais cela évite de donner une tour contre un fou par inadvertance.",
        },
        {
          type: "table",
          head: ["Pièce", "Déplacement", "Valeur habituelle"],
          rows: [
            [
              "Pion",
              "1 case en avant (2 à son premier coup), prend en diagonale",
              "1",
            ],
            ["Cavalier", "En L, saute par-dessus les pièces", "3"],
            ["Fou", "En diagonale, sans limite de distance", "3"],
            ["Tour", "En ligne droite, sans limite de distance", "5"],
            ["Dame", "En ligne droite ou en diagonale, sans limite", "9"],
            [
              "Roi",
              "Une case dans n'importe quelle direction",
              "Ne s'échange pas : le perdre, c'est perdre la partie",
            ],
          ],
        },
      ],
    },
    {
      heading: "Échec, échec et mat : comment on gagne",
      blocks: [
        {
          type: "p",
          text: "Quand une pièce attaque le roi adverse, ce roi est **en échec**, et le joueur doit l'en sortir dès son coup suivant : en déplaçant le roi, en interposant une pièce ou en prenant l'attaquant. S'il n'y a aucune issue, c'est **échec et mat** et l'attaquant gagne. Le roi n'est jamais réellement pris.",
        },
        {
          type: "p",
          text: "Prêt à essayer ? Sur GameLake, quand vous touchez une pièce, ses coups possibles s'allument : c'est un moyen rapide d'apprendre les déplacements en vrai. Pour voir un mat éclair en action, lisez [le mat du berger : gagner en 4 coups](/fr/guides/mat-du-berger/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien y a-t-il de pièces aux échecs ?",
      "32 au total. Chaque joueur en a 16 : 8 pions, 2 tours, 2 cavaliers, 2 fous, 1 dame et 1 roi.",
    ],
    [
      "Quelle est la pièce la plus puissante aux échecs ?",
      "La dame, car elle peut se déplacer de n'importe quelle distance en ligne droite ou en diagonale. Le roi est la pièce la plus importante, puisque le perdre fait perdre la partie.",
    ],
    [
      "Le cavalier peut-il sauter par-dessus les pièces ?",
      "Oui. Le cavalier est la seule pièce qui peut sauter par-dessus les autres, quelle que soit leur couleur.",
    ],
    [
      "Un pion peut-il reculer ?",
      "Non. Les pions avancent uniquement. Ils prennent en diagonale vers l'avant et, arrivés sur la dernière rangée, ils sont promus en une autre pièce.",
    ],
    [
      "Le roi peut-il prendre ?",
      "Oui, le roi peut prendre une pièce adverse sur n'importe quelle case voisine, à condition qu'elle ne soit pas protégée, car le roi ne peut jamais se mettre en échec.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
