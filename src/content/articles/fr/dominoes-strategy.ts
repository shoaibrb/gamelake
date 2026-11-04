import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "dominoes-strategy",
  slug: "strategie-dominos",
  game: "dominoes",
  title: "Stratégie aux dominos : comment gagner plus de manches",
  seoTitle: "Stratégie aux dominos : gagner plus de manches | GameLake",
  description:
    "La stratégie qui gagne aux dominos : videz les gros dominos, gardez des chiffres variés, comptez les sept et lisez chaque pioche. Testée en simulation.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour gagner plus souvent aux dominos, jouez **tôt les dominos lourds et les doubles**, gardez **des chiffres variés** en main et orientez les bouts vers des chiffres **que vous avez et que l'adversaire n'a pas**. Le plus gros avantage, c'est la mémoire : quand l'adversaire pioche ou passe, il vient de vous montrer deux chiffres qui lui manquent. Dans nos simulations du jeu avec pioche de GameLake, retenir cela suffisait à faire passer les victoires d'un bon joueur contre Hops en Difficile de 37 % à 59 %.",
  sections: [
    {
      heading: "Comment se gagnent vraiment les manches",
      blocks: [
        {
          type: "p",
          text: "Une manche de dominos, avec pioche ou bloquée, se termine de deux façons. Quelqu'un **vide sa main** en posant son dernier domino et marque les points restés dans l'autre main, ou la partie est **bloquée** parce que personne ne peut jouer, et la main la plus légère gagne. Chaque décision cherche donc un équilibre entre deux objectifs : vous débarrasser de vos dominos sans rester coincé, et ne pas vous faire prendre avec beaucoup de points si ça tourne mal.",
        },
        {
          type: "p",
          text: "Si vous débutez, commencez par [les règles du domino](/fr/guides/regles-du-domino/). Ce guide suppose que vous connaissez les bases et que vous voulez gagner plus souvent.",
        },
      ],
    },
    {
      heading: "Ce que disent les chiffres",
      blocks: [
        {
          type: "p",
          text: "Nous avons reproduit les règles des dominos de GameLake dans un simulateur et joué 1 500 parties en 100 points avec chacune de cinq stratégies simples contre Hops en **Difficile**, qui pèse chaque domino et se souvient des chiffres sur lesquels vous n'avez pas pu jouer.",
        },
        {
          type: "table",
          head: ["Votre stratégie (avec pioche)", "Parties gagnées contre Hops en Difficile"],
          rows: [
            ["Toujours jouer votre domino le plus léger", "Environ 10 %"],
            ["Toujours jouer votre domino le plus lourd", "Environ 25 %"],
            ["Garder le plus de chiffres différents en main", "Environ 32 %"],
            ["Tout peser, mais ignorer pioches et passes", "Environ 37 %"],
            [
              "**Tout peser et retenir pioches et passes**",
              "**Environ 59 %**",
            ],
          ],
          caption:
            "« Tout peser », c'est le même équilibre de critères que le bouton Apprends-moi de GameLake : poids, doubles, réponses au tour suivant, variété et bouts libres.",
        },
        {
          type: "p",
          text: "Deux leçons ressortent. Garder ses dominos lourds est le moyen le plus rapide de perdre, et le saut de 37 % à 59 % vient uniquement de l'attention portée à ce que l'autre joueur ne peut pas faire. Les cinq réflexes ci-dessous sont ceux de cette stratégie gagnante.",
        },
      ],
    },
    {
      heading: "1. Comptez les sept",
      blocks: [
        {
          type: "p",
          text: "Dans un jeu double-six, chaque chiffre apparaît sur exactement **sept dominos** : un avec chacun des autres chiffres, plus son double. Comptez les dominos d'un chiffre que vous voyez, sur la table et dans votre main. Quand les sept sont repérés, l'adversaire ne peut en avoir aucun, et un bout libre qui montre ce chiffre est un bout sur lequel il ne pourra jamais jouer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [2, 3],
              [3, 3],
              [3, 1],
              [1, 5],
            ],
            ends: true,
            hand: [
              [3, 5],
              [3, 0],
              [3, 4],
              [3, 6],
            ],
            fits: [0],
            handLabel: "Vos dominos",
          },
          alt: "Une chaîne de dominos : 2-3, le double 3-3, 3-1 et 1-5, avec les bouts libres 2 et 5. En dessous, une main de 3-5, 3-0, 3-4 et 3-6 ; le 3-5 est entouré en vert clair.",
          caption:
            "Trois 3 sont sur la table et les quatre autres dans votre main : Hops n'en a aucun. Posez le 3-5 sur le 5, et ce bout devient un 3 auquel il ne pourra jamais répondre.",
        },
        {
          type: "p",
          text: "Même un compte partiel aide. Si cinq 4 sont déjà visibles et que vous en avez un, il n'en reste qu'un seul ailleurs : un 4 en bout a de grandes chances de bloquer l'adversaire.",
        },
      ],
    },
    {
      heading: "2. Lisez chaque pioche et chaque passe",
      blocks: [
        {
          type: "p",
          text: "Quand l'adversaire pioche ou passe, il n'avait **aucun domino qui allait à l'un des bouts**. Notez les deux chiffres. Tant qu'il n'a pas joué l'un d'eux, il y a fort à parier qu'il ne l'a toujours pas : essayez de laisser ces chiffres aux bouts pour l'obliger à piocher encore.",
        },
        {
          type: "tip",
          text: "Ça marche dans les deux sens. Hops en Difficile retient les chiffres sur lesquels **vous** n'avez pas pu jouer, et un adversaire humain attentif aussi. Si vous devez piocher, attendez-vous à voir ces chiffres revenir aux bouts.",
        },
        {
          type: "p",
          text: "En fin de manche, c'est encore plus important. Quand l'adversaire n'a plus qu'un ou deux dominos, un bout qu'il ne peut pas assortir peut faire toute la différence entre lui qui finit et vous qui finissez.",
        },
      ],
    },
    {
      heading: "3. Videz le poids tôt, et les doubles aussi",
      blocks: [
        {
          type: "p",
          text: "Chaque point resté dans votre main est un point pour l'adversaire s'il finit, et une main lourde perd la plupart des manches bloquées. Jouer le domino le plus léger d'abord a été la pire stratégie testée, et jouer le plus lourd a plus que doublé ses résultats.",
        },
        {
          type: "p",
          text: "Les doubles demandent une attention particulière. Un 5-3 va sur un 5 ou sur un 3, mais un 5-5 ne va que sur un 5 : les doubles sont donc les dominos qui restent le plus souvent coincés. Quand un double va quelque part, c'est en général le bon moment pour le jouer, et c'est encore plus vrai pour un gros double comme le 6-6 ou le 5-5.",
        },
        {
          type: "p",
          text: "Mais pas à l'aveugle. Jouer systématiquement le plus lourd perdait encore trois parties sur quatre contre Hops en Difficile. Si le domino lourd ne vous laisse rien à jouer au tour suivant, un plus léger qui vous garde de la souplesse est souvent meilleur.",
        },
      ],
    },
    {
      heading: "4. Gardez des chiffres variés",
      blocks: [
        {
          type: "p",
          text: "Plus vous avez de chiffres différents, plus vous avez de chances de répondre à ce que l'adversaire vous laisse. Avant de jouer, regardez ce que chaque choix **laisse dans votre main**, pas seulement ce qu'il pose sur la table. Une main de 6-4, 6-2 et 6-1 est fragile : un 6 sur la table et tout va bien, mais sans 6 vous piochez. Une main de 6-4, 3-2 et 5-1 peut répondre à six chiffres différents.",
        },
        {
          type: "p",
          text: "Demandez-vous aussi : pourrai-je rejouer au prochain tour ? Un coup qui ne vous laisse aucun domino allant à l'un des nouveaux bouts, sauf si c'est votre dernier, appelle une pioche ou une passe.",
        },
      ],
    },
    {
      heading: "5. Faites des bouts vos chiffres",
      blocks: [
        {
          type: "p",
          text: "Si vous avez trois dominos ou plus avec le même chiffre, jouez de façon à le faire apparaître en bout. Vous pourrez continuer à y répondre, et plus vous avez d'un chiffre, moins l'adversaire peut en avoir. Combinez avec le compte du réflexe 1 : un bout qui est à la fois votre chiffre fort et son chiffre manquant, c'est le meilleur bout possible.",
        },
      ],
    },
    {
      heading: "Avec pioche ou bloqué : adaptez votre plan",
      blocks: [
        {
          type: "p",
          text: "Les réflexes sont les mêmes dans les deux jeux, mais l'équilibre change. Dans nos simulations, environ 15 % des manches avec pioche se terminaient bloquées, contre environ 63 % des manches en jeu bloqué, où il n'y a pas de pioche pour sauver un joueur coincé.",
        },
        {
          type: "ul",
          items: [
            "**Jeu avec pioche** : finir le premier décide de la plupart des manches. La souplesse et la lecture des pioches comptent le plus, car un joueur qui doit piocher ramasse des dominos et des points en plus.",
            "**Jeu bloqué** : la plupart des manches finissent bloquées, donc **la main la plus légère gagne**. Se débarrasser des dominos lourds compte énormément : jouer le plus léger d'abord ne gagnait qu'environ 9 % des parties bloquées contre Hops en Difficile, contre environ 56 % pour le plus lourd d'abord.",
          ],
        },
      ],
    },
    {
      heading: "Apprenez à peser avec Apprends-moi",
      blocks: [
        {
          type: "p",
          text: "Dans [les dominos de GameLake](/fr/jeux/dominos/), touchez **Apprends-moi** à votre tour : Hops surligne un bon domino et dit pourquoi avec des mots simples. Il vous débarrasse d'un domino lourd, joue un double tant qu'il va encore, garde en bout un chiffre que vous avez en nombre, ou lui laisse un chiffre qu'il a montré ne pas avoir. Si aucun domino ne va, il vous dit de piocher ou de passer. Essayez de deviner son choix avant de toucher le bouton, et vous jouerez bientôt vous-même la stratégie à 59 %.",
        },
        {
          type: "p",
          text: "Entraînez-vous d'abord en **Facile** : ce Hops-là joue son domino le plus léger, l'habitude perdante d'après notre tableau, et la partie se joue en 50 points. En **Moyen**, il prend les dominos lourds avec une part de hasard, et en **Difficile** il pèse tout. Passez de Pioche à Bloqué avec le bouton Règles.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie aux dominos ?",
      "Jouez tôt les dominos lourds et les doubles, gardez des chiffres variés en main, faites de votre chiffre fort un bout libre et retenez les chiffres sur lesquels l'adversaire n'a pas pu jouer.",
    ],
    [
      "Faut-il jouer les doubles en premier aux dominos ?",
      "En général, oui, quand ils vont. Un double ne correspond qu'à un seul chiffre : c'est le domino qui risque le plus de rester coincé dans votre main. Les gros doubles comme le 6-6 et le 5-5 sont les plus urgents.",
    ],
    [
      "Les dominos, c'est de la chance ou de l'habileté ?",
      "Les deux. La distribution, c'est la chance, mais sur une partie entière l'habileté l'emporte. Dans nos simulations, une stratégie soignée battait le même bot Difficile environ six fois plus souvent que jouer son domino le plus léger.",
    ],
    [
      "Comment savoir quels dominos a l'adversaire ?",
      "Comptez les sept dominos de chaque chiffre que vous voyez, et surveillez les pioches et les passes. Un joueur qui pioche ou passe n'avait aucun domino allant à l'un des bouts.",
    ],
    [
      "Peut-on piocher si l'on peut jouer ?",
      "Pas dans le jeu classique avec pioche, ni sur GameLake. On ne pioche que si aucun domino de sa main ne va à l'un des bouts.",
    ],
    [
      "Comment gagner aux dominos bloqués ?",
      "Gardez une main légère. La plupart des manches bloquées se terminent sans que personne ne puisse jouer, et c'est alors la main la plus légère qui gagne : débarrassez-vous tôt des dominos lourds et des doubles.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "how-to-keep-score-in-dominoes",
    "how-to-play-mexican-train-dominoes",
  ],
};

export default article;
