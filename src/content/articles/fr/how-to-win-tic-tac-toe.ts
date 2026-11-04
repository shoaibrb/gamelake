import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-tic-tac-toe",
  slug: "comment-gagner-au-morpion",
  game: "tictactoe",
  title: "Comment gagner au morpion à tous les coups (ou ne jamais perdre)",
  seoTitle: "Comment gagner au morpion à tous les coups | GameLake",
  description:
    "Le coin, la fourchette et la seule réponse qui vous sauve : comment gagner au morpion, ne jamais perdre et pourquoi un bot parfait reste imbattable.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Personne ne peut gagner au morpion à tous les coups : si aucun des deux joueurs ne se trompe, chaque partie se termine par un match nul. Ce que vous pouvez faire, c'est **ne jamais perdre** et gagner dès que votre adversaire fait une erreur. Commencez, prenez un coin et visez une **fourchette** : un coup qui crée deux lignes de trois à compléter en même temps, pour que l'adversaire ne puisse en bloquer qu'une.",
  sections: [
    {
      heading: "Peut-on gagner au morpion à tous les coups ?",
      blocks: [
        {
          type: "p",
          text: "Non, et il est utile de savoir pourquoi. Le morpion (le tic-tac-toe en trois sur trois) est un jeu résolu : toutes les positions possibles ont été calculées et, si les deux camps jouent parfaitement, la partie se termine toujours par un nul. Le vrai objectif est donc double : jouer de façon à ne jamais pouvoir perdre, et tendre des pièges qui battent quiconque commet une seule erreur.",
        },
        {
          type: "p",
          text: "Bonne nouvelle : la plupart des gens la commettent, cette erreur, surtout à leur deuxième coup. La suite de ce guide vous montre précisément quels coups sont des erreurs et comment les punir.",
        },
        {
          type: "p",
          text: "Dans les schémas ci-dessous, les cases portent le numéro du coup. X commence toujours.",
        },
      ],
    },
    {
      heading: "Le meilleur premier coup : prendre un coin",
      blocks: [
        {
          type: "p",
          text: "Le centre est l'ouverture la plus populaire et elle est parfaitement sûre, mais un **coin** donne à l'adversaire plus d'occasions de se tromper. Face à un coin, le second joueur n'a qu'une seule réponse qui tient le nul : le centre. Toutes les autres perdent si vous jouez juste.",
        },
        {
          type: "p",
          text: "Voici ce qui se passe s'il répond à votre coin par la case de bord juste à côté (une réponse très fréquente) :",
        },
        {
          type: "ol",
          items: [
            "X prend le coin en haut à gauche (1). O prend la case du milieu en haut (2).",
            "X prend le centre (3). X menace maintenant la diagonale du haut à gauche au bas à droite, donc O doit bloquer le coin en bas à droite (4).",
            "X prend la case du milieu à gauche (5). X menace désormais la ligne du milieu **et** la colonne de gauche. O ne peut en bloquer qu'une, et X gagne au coup suivant.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["X1", "O2", "", "X5", "X3", "", "", "", "O4"],
            highlight: [5, 6],
          },
          alt: "Grille de morpion. X1 dans le coin en haut à gauche, O2 en haut au milieu, X3 au centre, O4 dans le coin en bas à droite, X5 au milieu à gauche. Les cases du milieu à droite et du coin en bas à gauche sont entourées : X gagne sur l'une ou l'autre.",
          caption:
            "Ouverture dans un coin, réponse sur un bord. Après X5, X menace deux lignes (entourées). O ne peut en arrêter qu'une.",
        },
        {
          type: "p",
          text: "Si O répond au coin par le **coin opposé**, X prend un autre coin (par exemple en haut à droite). O doit bloquer la ligne du haut, puis X prend le dernier coin libre du côté gauche et crée deux menaces d'un coup : la colonne de gauche et la diagonale. Là encore, O ne peut en bloquer qu'une.",
        },
      ],
    },
    {
      heading: "Ce qu'est une fourchette, et comment la préparer",
      blocks: [
        {
          type: "p",
          text: "Toute victoire forcée au morpion se termine par une fourchette : un seul coup qui crée deux lignes différentes auxquelles il ne manque qu'un symbole. On ne peut pas bloquer deux cases en un seul tour, alors une fourchette gagne sur-le-champ.",
        },
        {
          type: "p",
          text: "Pour construire des fourchettes, pensez en coins. Un coin appartient à trois lignes (une ligne, une colonne et une diagonale), le centre à quatre et une case de bord à deux seulement. Deux de vos symboles dans des coins plus le centre vous donnent plus de lignes qui se croisent que n'importe quoi d'autre : c'est pourquoi la plupart des fourchettes naissent de combinaisons coins et centre.",
        },
        {
          type: "p",
          text: "L'autre moitié de l'astuce, ce sont les coups qui forcent. Dans le schéma ci-dessus, X3 crée une menace, donc la réponse de O (O4) est forcée. Comme O doit bloquer, il n'a jamais un coup libre pour empêcher la fourchette qui arrive. Menace, blocage forcé, fourchette : c'est le rythme de presque toutes les victoires.",
        },
        {
          type: "tip",
          text: "Avant chaque coup, vérifiez dans cet ordre : 1) Puis-je gagner tout de suite ? 2) Dois-je bloquer une ligne de deux ? 3) Puis-je faire une fourchette ? 4) Puis-je créer une menace qui oblige l'adversaire à répondre ? Seulement ensuite, pensez au reste.",
        },
      ],
    },
    {
      heading: "Si vous commencez au centre",
      blocks: [
        {
          type: "p",
          text: "Quand X ouvre au centre, O doit répondre dans un **coin**. Une réponse sur un bord perd. Voici comment X la punit :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["X3", "O2", "", "", "X1", "", "X5", "", "O4"],
            highlight: [2, 3],
          },
          alt: "Grille de morpion. X1 au centre, O2 sur le bord en haut au milieu, X3 dans le coin en haut à gauche, O4 dans le coin en bas à droite, X5 dans le coin en bas à gauche. Le coin en haut à droite et la case du milieu à gauche sont entourés : ce sont les deux cases gagnantes de X.",
          caption:
            "Ouverture au centre, réponse sur un bord. X3 force O4, puis X5 crée une fourchette sur la colonne de gauche et l'autre diagonale.",
        },
        {
          type: "p",
          text: "Si O répond bien dans un coin, la partie devrait finir par un nul. X peut encore tenter le coin opposé pour voir si O enchaîne avec un coin imprudent, mais face à une bonne défense il n'y a pas de victoire forcée.",
        },
      ],
    },
    {
      heading: "Comment ne jamais perdre quand vous jouez en second",
      blocks: [
        {
          type: "p",
          text: "Avec les O, vous ne pouvez pas forcer la victoire contre quelqu'un qui joue bien, mais vous pouvez garantir le nul si vous retenez trois règles :",
        },
        {
          type: "ul",
          items: [
            "**Si X prend un coin, prenez le centre.** C'est la seule réponse sûre.",
            "**Si X prend le centre, prenez un coin.** Jamais un bord.",
            "**Si X prend un bord,** le centre est la réponse sûre la plus simple (les coins voisins du X ou le bord opposé tiennent aussi).",
          ],
        },
        {
          type: "p",
          text: "Ensuite, méfiez-vous du piège classique. X prend un coin, vous prenez le centre, et X prend le coin **opposé**. Il semble naturel de prendre un autre coin, mais c'est perdant : X vous bloque et obtient une fourchette. Le bon coup est un **bord**. Il crée votre propre menace, X doit la bloquer, et la partie s'éteint tranquillement sur un nul.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["X1", "", "", "", "O2", "", "", "", "X3"],
            highlight: [1, 3, 5, 7],
            warn: [2, 6],
          },
          alt: "Grille de morpion. X1 en haut à gauche, O2 au centre, X3 en bas à droite. Les quatre cases de bord sont entourées en vert, car sûres ; les deux coins libres sont entourés en orange, car perdants.",
          caption:
            "Au tour de O. N'importe quel bord (vert) tient le nul. Chacun des deux coins (orange) perd sur une fourchette.",
        },
      ],
    },
    {
      heading: "Comment battre le morpion « impossible »",
      blocks: [
        {
          type: "p",
          text: "Un morpion « impossible » est un bot qui joue parfaitement, et un joueur parfait ne peut pas être battu. Le mieux qu'on puisse obtenir contre lui, c'est un nul. Si vous voyez une vidéo ou un post qui promet une astuce pour battre un bot parfait, soit le bot n'est pas vraiment parfait, soit la vidéo ne montre pas toute la partie.",
        },
        {
          type: "p",
          text: "C'est quand même un excellent entraînement. Jouer contre un adversaire parfait vous apprend les réponses sûres jusqu'à ce qu'elles deviennent automatiques, et ce sont les mêmes qui vous évitent de perdre contre des humains. Sur GameLake, Hops la grenouille joue parfaitement en **Difficile** : y arracher un nul est donc un bon résultat. En **Facile** et **Moyen**, il commet de vraies erreurs : c'est là qu'il faut s'entraîner aux fourchettes vues plus haut.",
        },
      ],
    },
    {
      heading: "Les erreurs fréquentes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Foncer sur sa propre ligne et rater celle de l'adversaire.** Vérifiez toujours si l'adversaire a deux symboles alignés avant de compléter les vôtres.",
            "**Jouer un bord comme premier coup avec les O.** Face à une ouverture dans un coin ou au centre, c'est perdant.",
            "**Répondre aux coins opposés par un coin.** Dans la position coin, centre, coin opposé, jouez un bord.",
            "**Créer une menace qui l'aide.** Une menace oblige l'adversaire à bloquer. Assurez-vous que la case avec laquelle il bloque ne lui donne pas une ligne de deux à laquelle vous devrez ensuite répondre.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Existe-t-il un moyen de gagner au morpion à tous les coups ?",
      "Non. Si les deux joueurs jouent parfaitement, la partie se termine toujours par un nul. Vous pouvez vous assurer de ne jamais perdre, et vous gagnerez chaque fois que l'adversaire se trompe, ce qui arrive souvent.",
    ],
    [
      "Quel est le meilleur premier coup au morpion ?",
      "Un coin. Il est aussi sûr que le centre et ne laisse au second joueur qu'une seule bonne réponse (le centre). Toute autre réponse à une ouverture dans un coin perd.",
    ],
    [
      "Qui a l'avantage au morpion ?",
      "Le premier joueur. Les deux camps peuvent forcer le nul, mais X a plus de façons de tendre des pièges, donc X gagne plus souvent dans les parties entre amis.",
    ],
    [
      "Comment battre le morpion impossible ?",
      "On ne peut pas. Un bot impossible joue parfaitement, donc le meilleur résultat est le nul. Servez-vous-en pour apprendre les réponses sûres, puis utilisez les fourchettes contre les joueurs qui se trompent.",
    ],
    [
      "Qu'est-ce qu'une fourchette au morpion ?",
      "Un coup qui crée en même temps deux lignes différentes de deux symboles. L'adversaire ne peut en bloquer qu'une, alors vous complétez l'autre et vous gagnez.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "how-to-win-chess-in-4-moves",
    "how-to-win-minesweeper",
  ],
};

export default article;
