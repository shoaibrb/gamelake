import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-checkers",
  slug: "comment-jouer-aux-dames",
  game: "checkers",
  title: "Comment jouer aux dames : règles, mise en place et dames",
  seoTitle: "Comment jouer aux dames : règles et mise en place | GameLake",
  description:
    "Apprenez le jeu de dames en 5 minutes : installer le damier avec 12 pions chacun, déplacer et prendre, aller à dame et gagner. Avec des schémas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Le jeu de dames classique sur 8×8 se joue à deux, avec **12 pions chacun** posés sur les cases foncées des trois rangées les plus proches de chaque joueur. Les pions avancent **d'une case en diagonale**, et l'on prend en **sautant par-dessus** une pièce adverse jusqu'à la case vide derrière elle. Si vous pouvez prendre, vous devez le faire. Atteignez le bout du damier et votre pion devient une **dame**, qui peut aussi reculer. Vous gagnez quand l'adversaire n'a plus de pièces ou ne peut plus bouger.",
  sections: [
    {
      heading: "Le matériel",
      blocks: [
        {
          type: "p",
          text: "Cette version du jeu de dames (les dames anglaises, appelées checkers aux États-Unis) utilise le même plateau que les échecs : 64 cases sur 8 rangées de 8, foncées et claires en alternance. Attention, en France et en Belgique on joue surtout aux dames internationales sur 10×10 ; ici, c'est le jeu sur 8×8. Seules les **32 cases foncées** servent. Chaque joueur a 12 pions plats et ronds de sa couleur, soit **24 pions** en tout. Les jeux sont souvent rouges et noirs, ou blancs et noirs ; sur GameLake, vous jouez les pions turquoise et Hops la tortue les pions ivoire, et les pièces se posent sur les cases foncées couleur prune.",
        },
        {
          type: "p",
          text: "Une pièce ordinaire s'appelle un **pion**. Un pion qui atteint le bout du damier devient une **dame**.",
        },
      ],
    },
    {
      heading: "Comment installer le damier",
      blocks: [
        {
          type: "ol",
          items: [
            "**Tournez le damier dans le bon sens.** Chaque joueur doit avoir une **case foncée dans le coin en bas à gauche** (et une case claire en bas à droite).",
            "**Posez vos 12 pions** sur les cases foncées des trois rangées les plus proches de vous : 4 pions par rangée.",
            "**L'adversaire fait de même** de son côté.",
            "**Laissez vides les deux rangées du milieu.** C'est là que se jouent les premiers coups.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w.w.w.w",
              "w.w.w.w.",
              ".w.w.w.w",
              "........",
              "........",
              "g.g.g.g.",
              ".g.g.g.g",
              "g.g.g.g.",
            ],
            sides: true,
          },
          alt: "Un damier en début de partie. Douze pions ivoire occupent les cases foncées des trois rangées du haut et douze pions turquoise celles des trois rangées du bas. Les deux rangées du milieu sont vides, et la case du coin en bas à gauche est foncée.",
          caption:
            "La position de départ : 12 pions chacun sur les cases foncées, deux rangées vides au milieu et une case foncée dans le coin en bas à gauche de chaque joueur.",
        },
        {
          type: "tip",
          text: "Vérification rapide : si la case du coin à votre droite est foncée, le damier est dans le mauvais sens. Un moyen mnémotechnique : « case claire à droite ».",
        },
        {
          type: "h3",
          text: "Qui commence ?",
        },
        {
          type: "p",
          text: "Selon les règles officielles américaines, c'est le joueur qui a **les pions les plus foncés qui commence**. Entre amis, beaucoup de familles choisissent simplement une couleur ou tirent à pile ou face, puis alternent. Sur GameLake, les turquoise commencent toujours, et contre un ami vous pouvez enchaîner autant de revanches que vous voulez.",
        },
      ],
    },
    {
      heading: "Comment les pièces se déplacent",
      blocks: [
        {
          type: "p",
          text: "Les joueurs déplacent une pièce chacun leur tour. Un pion avance **d'une case en diagonale vers l'avant**, sur une case foncée vide. Il ne peut pas aller tout droit, sur le côté ni (tant qu'il n'est pas dame) en arrière, et il ne peut pas s'arrêter sur une autre pièce.",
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
                  "...w....",
                  "........",
                  "........",
                  "..g.....",
                  "........",
                  "........",
                ],
                highlight: ["5,2"],
                dots: ["4,1", "4,3"],
              },
              alt: "Un pion turquoise avec deux points vert clair sur les deux cases foncées en diagonale devant lui.",
              caption:
                "Un pion a au plus deux coups : une case en diagonale vers l'avant, à gauche ou à droite.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...w....",
                  "..g.....",
                  "........",
                  "........",
                ],
                paths: [["5,2", "3,4"]],
                captures: ["4,3"],
              },
              alt: "Un pion turquoise saute en diagonale par-dessus un pion ivoire juste devant lui et se pose sur la case vide derrière. Le pion ivoire est entouré en orange.",
              caption:
                "Une prise : sautez par-dessus la pièce adverse jusqu'à la case vide juste derrière. La pièce sautée est retirée.",
            },
          ],
        },
      ],
    },
    {
      heading: "Comment prendre (sauter)",
      blocks: [
        {
          type: "p",
          text: "Si une pièce adverse est collée en diagonale à votre pion et que la case **juste derrière elle** est vide, vous pouvez sauter par-dessus et la retirer du damier. Trois règles font tout le sel du jeu :",
        },
        {
          type: "ul",
          items: [
            "**La prise est obligatoire.** Si vous pouvez prendre, vous devez le faire, même si c'est un piège. Si vous avez plusieurs prises possibles, vous choisissez laquelle.",
            "**Continuez à sauter tant que c'est possible.** Si la pièce qui vient de sauter peut encore sauter depuis sa nouvelle case, elle doit continuer. C'est une rafle : double, triple, ou plus.",
            "**Les pions ne prennent que vers l'avant.** Seules les dames peuvent prendre en arrière.",
          ],
        },
        {
          type: "p",
          text: "Ces règles causent la plupart des surprises des débutants, alors nous les avons détaillées une par une avec des schémas dans [règles des dames : prises, rafles et dames](/fr/guides/regles-des-dames-prises-et-rafles/).",
        },
      ],
    },
    {
      heading: "Les dames",
      blocks: [
        {
          type: "p",
          text: "Quand l'un de vos pions atteint la dernière rangée, de l'autre côté du damier, il **va à dame** : avec un vrai jeu, l'adversaire pose sur lui l'un de vos pions pris, et sur GameLake il reçoit une petite couronne dorée. Aller à dame met fin au coup, même si le pion est arrivé au milieu d'une rafle.",
        },
        {
          type: "p",
          text: "Une dame se déplace et prend **en diagonale vers l'avant ou vers l'arrière**, toujours d'une case à la fois (dans cette version, les dames ne filent pas à travers le damier comme un fou aux échecs, contrairement aux dames volantes du jeu international). Cette liberté rend une dame bien plus précieuse qu'un pion.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "..g.....",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["1,2", "0,1"]],
              },
              alt: "Un pion turquoise à une rangée du bout avance en diagonale sur la rangée du haut.",
              caption: "Atteignez la dernière rangée et votre pion va à dame.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...G....",
                  "........",
                  "........",
                  "........",
                ],
                dots: ["3,2", "3,4", "5,2", "5,4"],
              },
              alt: "Une dame verte au milieu du damier avec des points vert clair sur les quatre cases en diagonale autour d'elle.",
              caption:
                "Une dame se déplace d'une case dans l'une des quatre directions diagonales.",
            },
          ],
        },
      ],
    },
    {
      heading: "Comment gagner (et quand c'est match nul)",
      blocks: [
        {
          type: "p",
          text: "Vous gagnez quand l'adversaire **ne peut plus jouer** à son tour, soit parce que vous avez pris toutes ses pièces, soit parce que toutes celles qui lui restent sont bloquées.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "......w.",
              ".....g.g",
              "....g...",
              "........",
              "........",
              ".g......",
              "........",
            ],
            highlight: ["1,6"],
          },
          alt: "L'ivoire n'a plus qu'un pion, en haut à droite. Les deux cases devant lui sont occupées par des pions turquoise, et la case où il atterrirait en sautant est prise aussi : il ne peut pas bouger.",
          caption:
            "À l'ivoire de jouer, mais son dernier pion est bloqué : les deux cases devant lui sont prises et il ne peut pas sauter non plus. Les turquoise gagnent.",
        },
        {
          type: "p",
          text: "Une partie peut aussi être **nulle** : si les deux joueurs sont d'accord, ou si aucun camp ne peut progresser. Les règles de tournoi limitent la durée d'une partie sans prise. Sur GameLake, 40 coups chacun sans prise ni déplacement de pion, ou trois fois la même position, donnent un match nul.",
        },
      ],
    },
    {
      heading: "Les dames pour les débutants et les enfants : les règles en six lignes",
      blocks: [
        {
          type: "ol",
          items: [
            "12 pions chacun, sur les cases foncées de vos trois premières rangées.",
            "Avancez d'une case en diagonale vers l'avant, sur une case vide.",
            "Sautez par-dessus une pièce adverse pour la prendre, et continuez à sauter si vous le pouvez.",
            "Si vous pouvez prendre, vous devez le faire.",
            "Atteignez l'autre bout pour avoir une dame, qui peut aussi reculer.",
            "Prenez toutes les pièces adverses, ou bloquez-les, pour gagner.",
          ],
        },
        {
          type: "p",
          text: "Le plus rapide pour apprendre, c'est de jouer quelques parties. Sur GameLake, Hops fait exprès des erreurs au niveau **Facile**, le jeu montre tous les coups possibles dès que vous prenez une pièce, les pièces qui doivent prendre ont un anneau orange en pointillés, et **Apprends-moi** surligne un bon coup en expliquant pourquoi avec des mots simples. Quand vous serez prêt à gagner, lisez [comment gagner aux dames](/fr/guides/comment-gagner-aux-dames/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien y a-t-il de pions au jeu de dames ?",
      "Dans ce jeu sur 8×8, 24 au total : 12 par joueur. Ils commencent sur les cases foncées des trois rangées les plus proches de chaque joueur. (Les dames internationales sur 10×10 se jouent avec 20 pions chacun.)",
    ],
    [
      "Comment installer un damier ?",
      "Tournez le damier pour que chaque joueur ait une case foncée dans le coin en bas à gauche. Posez vos 12 pions sur les cases foncées de vos trois premières rangées et laissez vides les deux rangées du milieu.",
    ],
    [
      "Quelle couleur commence aux dames ?",
      "Selon les règles officielles de cette version, les pions les plus foncés (souvent les noirs) commencent. Entre amis, on se met souvent d'accord ou on tire à pile ou face. Sur GameLake, les turquoise commencent.",
    ],
    [
      "Les pions peuvent-ils reculer aux dames ?",
      "Seules les dames. Un pion ordinaire ne peut avancer et prendre qu'en diagonale vers l'avant. Une fois promu dame, il peut aller dans les deux sens.",
    ],
    [
      "Que se passe-t-il quand un pion atteint l'autre bout ?",
      "Il va à dame et son coup s'arrête là. Une dame peut se déplacer et prendre en diagonale vers l'avant et vers l'arrière.",
    ],
    [
      "Les checkers, est-ce le jeu de dames ?",
      "Oui, ce sont les dames anglaises sur 8×8 : checkers est le nom américain et draughts le nom britannique. En France, on joue surtout la variante internationale sur 10×10.",
    ],
  ],
  related: [
    "checkers-rules-jumps-kings",
    "how-to-win-checkers",
    "how-to-play-ludo",
    "how-to-play-dominoes",
  ],
};

export default article;
