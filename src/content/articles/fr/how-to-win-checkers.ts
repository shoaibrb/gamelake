import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-checkers",
  slug: "comment-gagner-aux-dames",
  game: "checkers",
  title: "Comment gagner aux dames : la stratégie pour débuter",
  seoTitle: "Comment gagner aux dames : stratégie débutant | GameLake",
  description:
    "Gagnez plus aux dames : tenez le centre, gardez votre dernière rangée, couvrez vos pions et forcez des prises pour en gagner deux. Le jeu est-il résolu ?",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour gagner aux dames, **contrôlez le centre**, **gardez votre dernière rangée** le plus longtemps possible pour empêcher l'adversaire d'aller à dame, et **déplacez vos pions par paires** pour qu'aucun ne puisse être pris. Puis servez-vous de la prise obligatoire : offrez un pion que l'adversaire **doit** prendre, pour en reprendre deux. Allez à dame tôt et échangez quand vous menez. Contre un jeu parfait, personne ne peut forcer la victoire : les dames sur 8×8 ont été résolues en 2007, et c'est un nul.",
  sections: [
    {
      heading: "1. Contrôlez le centre",
      blocks: [
        {
          type: "p",
          text: "Les pions au milieu du damier ont deux coups vers l'avant et peuvent s'épauler dans les deux directions. Les pions sur les bords n'ont qu'un seul coup. En début de partie, dirigez vos pions vers les cases centrales et empêchez l'adversaire de s'y installer. Un centre solide vous permet de choisir où se déroule le combat.",
        },
        {
          type: "p",
          text: "Les bords ont tout de même leur utilité : un pion sur le côté du damier **ne peut pas être pris**, car il n'y a pas de case derrière lui où atterrir. Ce sont donc des refuges sûrs, mais pas très actifs.",
        },
      ],
    },
    {
      heading: "2. Gardez votre dernière rangée",
      blocks: [
        {
          type: "p",
          text: "Votre dernière rangée est la rangée où l'adversaire va à dame. Tant que vos pions y restent, les siens ne peuvent pas atterrir sur ces cases pour devenir dames. Les débutants bougent souvent leurs pions du fond en premier parce qu'ils sont loin de l'action : c'est exactement l'inverse qu'il faut faire.",
        },
        {
          type: "p",
          text: "Inutile de garder les quatre pour toujours. Beaucoup de joueurs conservent deux pions sur la dernière rangée jusque tard dans la partie et développent les autres. Quand vous commencez à les bouger, assurez-vous que les pions adverses sont encore loin.",
        },
      ],
    },
    {
      heading: "3. Couvrez vos pions",
      blocks: [
        {
          type: "p",
          text: "Un pion ne peut être pris que si la case **en diagonale derrière lui** (du point de vue de l'attaquant) est vide. Avancez donc par paires et en triangles : un pion qui a un allié juste derrière lui est à l'abri de ce côté. Avant chaque coup, regardez la case que vous quittez : ouvre-t-elle une case d'arrivée pour une prise adverse ?",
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
                  "..w.....",
                  "...g....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,2", "5,4"]],
                captures: ["4,3"],
              },
              alt: "Un pion turquoise avec une case vide derrière lui. Un pion ivoire saute par-dessus en diagonale et le prend.",
              caption:
                "En prise : la case derrière le pion turquoise est vide, l'ivoire peut donc le sauter.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "..w.....",
                  "...g....",
                  "....g...",
                  "........",
                  "........",
                ],
                highlight: ["5,4"],
              },
              alt: "Le même pion turquoise, avec cette fois un second pion turquoise sur la case en diagonale derrière lui : le pion ivoire n'a nulle part où atterrir.",
              caption:
                "Couvert : un second pion occupe la case d'arrivée, la prise est impossible.",
            },
          ],
        },
      ],
    },
    {
      heading: "4. Forcez des prises pour gagner deux contre un",
      blocks: [
        {
          type: "p",
          text: "Comme la prise est obligatoire, vous pouvez **choisir le coup de l'adversaire à sa place**. Offrez un pion à un endroit où le prendre attire sa pièce sur une case que vous pouvez sauter, idéalement avec une prise double. Les joueurs de dames appellent ça un **coup**, et c'est ainsi que se gagnent et se perdent la plupart des parties entre débutants.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  ".w......",
                  "..w.....",
                  "........",
                  "..w.w...",
                  "........",
                  "..g.g...",
                  ".....g..",
                  "......g.",
                ],
                paths: [["5,4", "4,3"]],
                highlight: ["5,4"],
              },
              alt: "Le turquoise avance un pion dans le trou entre deux pions ivoire, où l'un d'eux sera obligé de le prendre.",
              caption:
                "Étape 1 : le turquoise avance exprès. Le seul coup légal de l'ivoire est de le prendre.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  ".w......",
                  "..w.....",
                  "........",
                  "....w...",
                  "........",
                  "..g.w...",
                  ".....g..",
                  "......g.",
                ],
                paths: [["6,5", "4,3", "2,5"]],
                captures: ["5,4", "3,4"],
              },
              alt: "Après la prise forcée de l'ivoire, sa pièce a atterri devant un pion turquoise. Le turquoise fait une prise double et enlève deux pions ivoire.",
              caption:
                "Étape 2 : l'ivoire a dû atterrir juste devant le pion arrière du turquoise, qui prend deux pièces d'un coup. Un pion donné, deux pris.",
            },
          ],
        },
        {
          type: "p",
          text: "Le revers de la médaille : avant de jouer, demandez-vous **quelle prise je m'impose au prochain tour.** L'adversaire peut tendre les mêmes pièges. Si un coup lui permet de vous offrir un pion qui entraîne le vôtre au mauvais endroit, jouez autre chose.",
        },
      ],
    },
    {
      heading: "5. Allez à dame, puis servez-vous-en",
      blocks: [
        {
          type: "p",
          text: "Une dame se déplace dans les deux sens : elle peut attaquer les pions par-derrière, où ils ne peuvent pas riposter, et se replier quand elle est en danger. Cherchez un chemin libre vers la dernière rangée dès que le damier commence à s'ouvrir, et quand vous obtenez une dame, remettez-la tout de suite dans le jeu au lieu de la laisser dans son coin.",
        },
      ],
    },
    {
      heading: "6. Échangez quand vous menez",
      blocks: [
        {
          type: "p",
          text: "Si vous avez un pion d'avance, échangez pièce contre pièce. Mener 4 contre 3 est un avantage bien plus grand que 12 contre 11, et avec moins de pièces sur le damier, l'adversaire a plus de mal à préparer des coups. Si vous êtes derrière, faites l'inverse : gardez des pièces sur le damier et cherchez la tactique.",
        },
      ],
    },
    {
      heading: "7. Connaissez le coin double en finale",
      blocks: [
        {
          type: "p",
          text: "Chaque joueur a un **coin double** à sa droite : deux cases jouables côte à côte près du coin. Une dame seule qui s'y cache peut faire la navette entre ces deux cases, ce qui la rend difficile à piéger. Si vous êtes en retard, réfugiez-vous dans un coin double ; si vous menez, empêchez la dame adverse d'y entrer et poussez-la vers un coin simple (la case foncée isolée dans le coin gauche de chaque joueur) ou vers les bords.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "........",
              "........",
              "........",
              ".....G..",
              "..G.....",
              ".......W",
              "........",
            ],
            highlight: ["7,6", "6,7", "0,1", "1,0"],
          },
          alt: "Un damier avec deux dames vertes et une dame ivoire. Les deux paires de cases des coins en bas à droite et en haut à gauche sont mises en évidence ; la dame ivoire est dans la paire en bas à droite.",
          caption:
            "Les deux coins doubles sont mis en évidence. La dame seule de l'ivoire s'est réfugiée dans l'un d'eux, où elle peut aller et venir entre deux cases.",
        },
      ],
    },
    {
      heading: "Le jeu de dames est-il résolu ?",
      blocks: [
        {
          type: "p",
          text: "Oui, du moins sur 8×8. En 2007, une équipe de l'université de l'Alberta dirigée par **Jonathan Schaeffer** a publié dans la revue Science la preuve que ce jeu est **nul avec un jeu parfait** des deux côtés. Leur programme, **Chinook**, est imbattable : le mieux qu'on puisse obtenir contre lui, c'est un nul. L'équipe avait lancé le projet en 1989 et fait tourner des calculs sur des dizaines d'ordinateurs pendant des années ; le jeu compte environ 500 milliards de milliards (5 × 10²⁰) de positions possibles, même si la preuve n'a eu besoin d'en explorer qu'une petite partie.",
        },
        {
          type: "p",
          text: "Chinook avait déjà marqué l'histoire : en 1994, il est devenu le premier programme informatique à remporter un titre de champion du monde face aux humains, tous jeux confondus, après que son match contre Marion Tinsley, considéré comme le plus grand joueur de tous les temps, s'est arrêté sur l'abandon de Tinsley pour raisons de santé.",
        },
        {
          type: "p",
          text: "Ce que ça signifie pour vous : il n'existe pas de suite secrète qui gagne à tous les coups. Mais les humains font des erreurs, et les idées ci-dessus servent à en faire moins que l'adversaire.",
        },
      ],
    },
    {
      heading: "Les erreurs fréquentes des débutants",
      blocks: [
        {
          type: "ul",
          items: [
            "**Vider tôt sa dernière rangée,** ce qui permet à l'autre camp d'aller facilement à dame.",
            "**Laisser des pions isolés avec une case vide derrière eux.**",
            "**Oublier que la prise est obligatoire,** et tomber dans un coup à deux contre un.",
            "**Pousser un pion tout seul en avant.** Il finit en général encerclé et pris.",
            "**Échanger quand on est en retard,** ce qui ne fait que creuser l'écart.",
          ],
        },
        {
          type: "p",
          text: "Entraînez-vous à ces idées contre Hops sur GameLake. En Facile, il se trompe souvent, en Moyen moins, et en Difficile il calcule de nombreux coups à l'avance sans se tromper. Bloqué ? **Apprends-moi** surligne un bon coup et vous dit pourquoi : une prise sans risque, un échange ou une raison de garder votre dernière rangée. Vous découvrez le jeu ? Commencez par [comment jouer aux dames](/fr/guides/comment-jouer-aux-dames/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Le jeu de dames est-il résolu ?",
      "Oui, sur 8×8. L'équipe de Jonathan Schaeffer à l'université de l'Alberta a prouvé en 2007 que la partie est nulle si les deux joueurs jouent parfaitement. Leur programme Chinook ne peut pas perdre.",
    ],
    [
      "Qui a résolu le jeu de dames ?",
      "Une équipe de l'université de l'Alberta dirigée par Jonathan Schaeffer, avec le programme Chinook. Le résultat a été publié dans Science en 2007.",
    ],
    [
      "Y a-t-il une astuce pour toujours gagner aux dames ?",
      "Non. Avec un jeu parfait, c'est un nul, donc aucune stratégie ne gagne à tous les coups. Contrôler le centre, garder sa dernière rangée et préparer des coups à deux contre un gagne la plupart des parties contre des humains.",
    ],
    [
      "Vaut-il mieux commencer ou jouer en second aux dames ?",
      "Avec un jeu parfait, cela ne change rien, puisque la partie est nulle. Entre amis, la préparation et l'absence d'erreurs comptent bien plus que l'ordre de jeu.",
    ],
    [
      "Qu'est-ce qu'un coup aux dames ?",
      "Un coup qui donne volontairement un pion pour obliger l'adversaire à le prendre, afin de reprendre derrière plus de pièces, en général deux contre un.",
    ],
    [
      "Faut-il bouger sa dernière rangée aux dames ?",
      "Gardez-en au moins une partie le plus longtemps possible. Les pions de votre dernière rangée empêchent l'adversaire d'aller à dame.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "checkers-rules-jumps-kings",
    "how-to-win-connect-4",
  ],
};

export default article;
