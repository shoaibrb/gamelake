import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "tic-tac-toe-strategy",
  slug: "strategie-morpion",
  game: "tictactoe",
  title: "Stratégie au morpion : toutes les ouvertures expliquées",
  seoTitle: "Stratégie au morpion : toutes les ouvertures | GameLake",
  description:
    "Coin, centre ou bord : chaque premier coup au morpion, les réponses qui tiennent, celles qui perdent, et comment faire ou empêcher une fourchette.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Au morpion, il existe trois sortes de premier coup : un **coin**, le **centre** ou un **bord**. Les trois mènent au nul avec un jeu parfait, mais elles diffèrent par le nombre de réponses perdantes. Face à un coin, 7 des 8 réponses perdent et seul le centre tient. Face au centre, les 4 réponses sur un bord perdent. Face à un bord, 4 des 8 réponses perdent. Toute victoire vient d'une **fourchette**, et toute défense sûre l'empêche avant qu'elle ne se forme.",
  sections: [
    {
      heading: "Les trois ouvertures en un coup d'œil",
      blocks: [
        {
          type: "p",
          text: "Par symétrie, il n'y a que trois premiers coups différents : les quatre coins sont le même coup tourné, et les quatre bords aussi. Nous avons vérifié chaque réponse à chacun avec un programme minimax, le même type de recherche complète qu'utilise Hops la tortue en Difficile, et classé les réponses entre celles qui tiennent le nul et celles qui perdent face à un jeu correct.",
        },
        {
          type: "table",
          head: [
            "X ouvre…",
            "Réponses de O qui tiennent le nul",
            "Réponses de O qui perdent",
          ],
          rows: [
            ["**Dans un coin**", "Le centre (1 sur 8)", "Les 7 autres"],
            ["**Au centre**", "N'importe quel coin (4 sur 8)", "N'importe quel bord (4)"],
            [
              "**Sur un bord**",
              "Le centre, les deux coins à côté du X ou le bord opposé (4 sur 8)",
              "Les deux bords à côté du X ou les deux coins éloignés (4)",
            ],
          ],
          caption:
            "Vérifié par recherche informatique sur toutes les positions. X joue toujours en premier.",
        },
        {
          type: "p",
          text: "Le coin est donc la meilleure ouverture en pratique : aussi sûre que le centre, elle laisse à l'adversaire le chemin le plus étroit. Si vous jouez en second, ce tableau est tout votre plan de défense en trois lignes. Ce guide passe en revue chaque ouverture. Pour la version courte, lisez [comment gagner au morpion à tous les coups](/fr/guides/comment-gagner-au-morpion/).",
        },
      ],
    },
    {
      heading: "Ouverture dans un coin : comment perdent les mauvaises réponses",
      blocks: [
        {
          type: "p",
          text: "Toutes les réponses perdantes à un coin tombent de la même façon : X crée une menace, O est obligé de bloquer, et le coup suivant de X menace deux lignes à la fois. Deux exemples qu'on voit rarement dans les guides :",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "O2", "O4", "", "", "X3", "", "X5"],
                highlight: [4, 7],
              },
              alt: "X1 en haut à gauche, O2 en haut à droite, X3 en bas à gauche, O4 au milieu à gauche, X5 en bas à droite. Le centre et la case du milieu en bas sont entourés : ce sont les deux cases gagnantes de X.",
              caption:
                "O prend **l'autre coin** du même côté. X3 menace la colonne de gauche, O4 bloque, et X5 fait une fourchette sur la ligne du bas et la diagonale.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "X5", "", "X3", "O2", "", "", "O4"],
                highlight: [1, 6],
              },
              alt: "X1 en haut à gauche, O2 au milieu à droite, X3 au centre, O4 en bas à droite, X5 en haut à droite. La case du milieu en haut et le coin en bas à gauche sont entourés : ce sont les deux cases gagnantes de X.",
              caption:
                "O prend **un bord éloigné**. X3 au centre menace la diagonale, O4 bloque, et X5 fait une fourchette sur la ligne du haut et l'autre diagonale.",
            },
          ],
        },
        {
          type: "p",
          text: "Les autres réponses perdantes fonctionnent pareil. Face au coin opposé, X prend un troisième coin, force un blocage sur le bord entre les deux et fait sa fourchette avec le dernier coin. Face à un bord voisin du X, X prend le centre, force un blocage dans le coin éloigné et fait sa fourchette le long du côté.",
        },
        {
          type: "tip",
          text: "Avec les O, l'ouverture dans un coin est simple : **prenez le centre, à chaque fois**. Ensuite, si X prend le coin opposé, répondez sur un bord, jamais dans un coin.",
        },
      ],
    },
    {
      heading: "Ouverture au centre : la réponse dans un coin et un piège en miroir",
      blocks: [
        {
          type: "p",
          text: "Si X commence au centre, O doit répondre dans un coin, et cela tient le nul. La suite la plus piégeuse pour X est le **coin opposé**. Là, le conseil s'inverse : dans cette position, O doit prendre **un autre coin**. N'importe quel bord perd.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "O4", "X5", "", "X1", "", "", "", "X3"],
            highlight: [5, 6],
          },
          alt: "X1 au centre, O2 en haut à gauche, X3 en bas à droite, O4 en haut au milieu, X5 en haut à droite. La case du milieu à droite et le coin en bas à gauche sont entourés : ce sont les deux cases gagnantes de X.",
          caption:
            "O4 sur un bord menace la ligne du haut, mais X5 la bloque et fait en même temps une fourchette sur la colonne de droite et la diagonale.",
        },
        {
          type: "p",
          text: "Comparez avec l'ouverture dans un coin, où O est au centre entre deux coins de X et doit jouer un bord. Les positions se ressemblent, mais c'est le propriétaire du centre qui décide de la bonne réponse. Le test est le même dans les deux cas : après votre coup, X peut-il jouer un coup qui vous bloque **et** crée deux menaces ? Si oui, choisissez une autre case.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "", "", "", "X1", "", "", "", "X3"],
            highlight: [2, 6],
            warn: [1, 3, 5, 7],
          },
          alt: "X1 au centre, O2 en haut à gauche, X3 en bas à droite. Les deux coins libres sont entourés en vert car sûrs ; les quatre bords sont entourés en orange car perdants.",
          caption:
            "Au tour de O après centre, coin, coin opposé. Chacun des coins libres (vert) tient. Chaque bord (orange) perd.",
        },
      ],
    },
    {
      heading: "Ouverture sur un bord : rare, et c'est là le danger",
      blocks: [
        {
          type: "p",
          text: "Presque personne n'ouvre sur un bord, donc presque personne ne connaît la réponse. La moitié des réponses de O sont sûres : le centre, l'un des coins qui touchent le X, ou le bord juste en face. L'autre moitié perd, et les deux qui semblent les plus naturelles, les bords juste à côté du X, en font partie.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["", "X1", "", "", "", "", "", "", ""],
                highlight: [0, 2, 4, 7],
                warn: [3, 5, 6, 8],
              },
              alt: "X1 sur le bord du haut, au milieu. Anneaux verts sur les coins du haut, le centre et le bord du bas ; anneaux orange sur les bords du milieu à gauche et à droite et sur les deux coins du bas.",
              caption:
                "Face à une ouverture sur le bord du haut, les réponses vertes tiennent le nul et les orange perdent.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X3", "X1", "O4", "O2", "X5", "", "", "", ""],
                highlight: [7, 8],
              },
              alt: "X1 en haut au milieu, O2 au milieu à gauche, X3 en haut à gauche, O4 en haut à droite, X5 au centre. La case du milieu en bas et le coin en bas à droite sont entourés : ce sont les deux cases gagnantes de X.",
              caption:
                "O2 sur le bord voisin du X perd : X3 menace la ligne du haut, O4 bloque, et X5 fait une fourchette sur la colonne du milieu et la diagonale.",
            },
          ],
        },
        {
          type: "p",
          text: "Les trois mêmes coups (coin, blocage forcé, centre) battent aussi une réponse dans l'un des coins éloignés. À retenir avec les X : l'ouverture sur un bord est une bonne arme de surprise contre quelqu'un qui ne connaît que les règles du coin et du centre.",
        },
      ],
    },
    {
      heading: "Les fourchettes : comment se gagne chaque partie",
      blocks: [
        {
          type: "p",
          text: "Une fourchette est un seul coup qui vous laisse deux lignes auxquelles il manque chacune un symbole. L'adversaire peut en bloquer une, vous terminez l'autre. Entre deux joueurs attentifs, la fourchette est le seul moyen de gagner.",
        },
        {
          type: "p",
          text: "Les fourchettes naissent des cases qui appartiennent à beaucoup de lignes. Le centre est sur 4 des 8 lignes, chaque coin sur 3 et chaque bord sur 2 seulement : voilà pourquoi presque toutes les fourchettes utilisent le centre ou deux coins. Regardez à nouveau les schémas : chaque X5 gagnant se trouve là où deux lignes de X se croisent.",
        },
        {
          type: "p",
          text: "L'autre ingrédient, c'est le **coup forcé**. Une fourchette demande deux coups libres pour se préparer, et l'adversaire joue entre les deux. Une menace règle le problème : elle choisit sa réponse à sa place, et pose son symbole sur une case qui ne gâche pas votre plan.",
        },
      ],
    },
    {
      heading: "Comment empêcher une fourchette avant qu'elle n'arrive",
      blocks: [
        {
          type: "p",
          text: "Bloquer une ligne de deux, c'est facile à retenir. Repérer une fourchette un coup à l'avance, voilà le vrai savoir-faire défensif. Quand l'adversaire pourrait faire une fourchette au coup suivant, vous avez deux solutions :",
        },
        {
          type: "ol",
          items: [
            "**Prendre vous-même la case de la fourchette**, s'il n'y en a qu'une.",
            "**Créer votre propre menace**, qui l'oblige à bloquer sur une case qui n'est **pas** une case de fourchette pour lui.",
          ],
        },
        {
          type: "p",
          text: "La seconde a un piège. Dans la position coin, centre, coin opposé, O qui prend un coin crée bien une menace, mais le blocage forcé de X tombe sur le dernier coin, qui est justement la case de la fourchette. X bloque et fait sa fourchette du même coup. Une menace sur un bord oblige au contraire X à jouer sur un bord, où il ne fait rien.",
        },
      ],
    },
    {
      heading: "Une liste qui ne perd jamais",
      blocks: [
        {
          type: "p",
          text: "Parcourez cette liste avant chaque coup et jouez la première chose qui s'applique. Nous l'avons testée contre toutes les suites de coups adverses possibles, en jouant en premier comme en second, et elle n'a jamais perdu une partie.",
        },
        {
          type: "ol",
          items: [
            "**Gagner** : compléter votre propre ligne de trois.",
            "**Bloquer** : arrêter sa ligne de deux.",
            "**Fourchette** : créer deux menaces à la fois.",
            "**Empêcher sa fourchette** : prendre la case de la fourchette, ou créer une menace dont le blocage n'est pas une case de fourchette pour lui.",
            "**Le centre**, s'il est libre.",
            "**Le coin opposé** à l'un des siens.",
            "**N'importe quel coin libre.**",
            "**N'importe quel bord libre.**",
          ],
        },
      ],
    },
    {
      heading: "Entraînez-vous aux ouvertures contre Hops",
      blocks: [
        {
          type: "p",
          text: "Dans [le morpion de GameLake](/fr/jeux/morpion/), vous jouez le X à la craie blanche et Hops le O à la craie jaune, et le premier coup change de camp à chaque partie : vous vous entraînez donc des deux côtés de chaque ouverture. En **Facile**, Hops joue le plus souvent un coup au hasard, et en **Moyen** environ un coup sur quatre est aléatoire : c'est là que les pièges de ce guide paient. En **Difficile**, il explore toutes les positions, donc un nul y signifie que vous avez défendu parfaitement. Vous pouvez aussi choisir **2 joueurs** pour tester l'ouverture sur un bord sur un ami.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quel est le meilleur premier coup au morpion ?",
      "Un coin. Comme toutes les ouvertures, il mène au nul avec un jeu parfait, mais 7 des 8 réponses perdent : c'est lui qui donne à l'adversaire le plus d'occasions de se tromper.",
    ],
    [
      "Que faire si l'adversaire commence dans un coin ?",
      "Prenez le centre. C'est la seule réponse qui ne perd pas. S'il prend ensuite le coin opposé, jouez un bord, pas un coin.",
    ],
    [
      "Que faire si l'adversaire commence au centre ?",
      "Prenez un coin ; n'importe quel bord perd. S'il prend ensuite le coin opposé au vôtre, prenez l'un des deux coins restants.",
    ],
    [
      "Et si le premier joueur commence sur un bord ?",
      "Prenez le centre, un coin qui touche son symbole ou le bord juste en face. Les deux bords à côté de son symbole et les deux coins éloignés perdent tous.",
    ],
    [
      "Combien y a-t-il de parties de morpion possibles ?",
      "255 168 parties différentes si l'on compte chaque ordre de coups et qu'on s'arrête quand quelqu'un gagne. Les rotations et les symétries réduisent beaucoup ce nombre, et avec un jeu parfait chacune des trois ouvertures mène au nul.",
    ],
    [
      "Le second joueur peut-il gagner au morpion ?",
      "Seulement si le premier joueur se trompe. Le premier joueur peut toujours forcer au moins le nul, et le second aussi.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-play-four-in-a-row",
    "how-to-win-connect-4",
  ],
};

export default article;
