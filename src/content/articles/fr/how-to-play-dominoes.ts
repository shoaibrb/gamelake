import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dominoes",
  slug: "regles-du-domino",
  game: "dominoes",
  title: "Règles du domino : comment jouer aux dominos quand on débute",
  seoTitle: "Règles du domino : comment jouer aux dominos | GameLake",
  description:
    "Comment jouer aux dominos : 7 dominos chacun, bouts assortis, doubles, pioche, points restés en main et partie en 100 points, et conseils pour débuter.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour jouer aux dominos, mélangez face cachée les 28 dominos d'un jeu double-six et prenez-en **7 chacun** (à 2 joueurs). Le plus gros double commence, puis chacun pose à son tour un domino dont un chiffre **correspond à un bout libre** de la chaîne. Si vous ne pouvez pas jouer, vous piochez (ou vous passez, en jeu bloqué). Le premier à vider sa main marque **les points restés dans les autres mains**, et le premier à **100 points** gagne.",
  sections: [
    {
      heading: "Le matériel : le jeu double-six",
      blocks: [
        {
          type: "p",
          text: "Le jeu classique est le **double-six** : 28 pièces rectangulaires, chacune divisée en deux moitiés qui portent de 0 à 6 points. Chaque paire de chiffres apparaît exactement une fois, du 0-0 (le double blanc) au 6-6. Sept dominos sont des **doubles**, avec le même chiffre sur les deux moitiés. En additionnant tous les dominos, le jeu compte 168 points.",
        },
        {
          type: "p",
          text: "Quelques mots que vous entendrez souvent :",
        },
        {
          type: "ul",
          items: [
            "**Pioche** : le tas de dominos face cachée que personne n'a encore pris.",
            "**Chaîne** : la ligne de dominos posés sur la table.",
            "**Bouts libres** : les deux chiffres aux extrémités de la chaîne. Ce sont les seuls endroits où l'on peut jouer.",
            "**Domino !** : ce qu'on annonce en posant son dernier domino.",
          ],
        },
      ],
    },
    {
      heading: "La mise en place : combien de dominos par joueur",
      blocks: [
        {
          type: "p",
          text: "Retournez les 28 dominos face cachée et mélangez-les. Chaque joueur prend ensuite ses dominos et les pose sur la tranche pour être le seul à voir les points. Ce qui reste forme la pioche.",
        },
        {
          type: "table",
          head: ["Joueurs", "Dominos chacun", "Restant dans la pioche"],
          rows: [
            ["2", "7", "14"],
            ["3", "5 (en général)", "13"],
            ["4", "5 (en général)", "8"],
          ],
          caption:
            "Sept dominos chacun, c'est la norme à deux. Pour trois ou quatre joueurs, les règles varient (certaines en donnent 6 ou 7) : mettez-vous d'accord avant de commencer.",
        },
        {
          type: "p",
          text: "À quatre, on peut aussi jouer en deux équipes de deux, les partenaires assis face à face. Tout ce qui suit fonctionne de la même manière.",
        },
      ],
    },
    {
      heading: "Qui commence",
      blocks: [
        {
          type: "p",
          text: "Le joueur qui a le **plus gros double** commence en le posant face visible au milieu de la table : le 6-6 si quelqu'un l'a, sinon le 5-5, puis le 4-4, et ainsi de suite. On joue ensuite à tour de rôle vers la gauche.",
        },
        {
          type: "p",
          text: "À deux joueurs, 14 dominos restent dans la pioche, si bien qu'il arrive que personne n'ait de double. Chaque maison a sa règle : certains remélangent, d'autres font commencer le domino le plus lourd, d'autres encore tirent un domino chacun pour décider. Sur GameLake, c'est le domino le plus lourd qui commence.",
        },
      ],
    },
    {
      heading: "Comment jouer : assortir les bouts",
      blocks: [
        {
          type: "p",
          text: "À votre tour, posez **un domino** dont un chiffre correspond à l'un des deux bouts libres. Placez-le bout à bout pour que les moitiés identiques se touchent. L'autre moitié du domino devient le nouveau bout libre.",
        },
        {
          type: "p",
          text: "**Les doubles se posent en travers**, perpendiculairement à la chaîne. Un double ne change pas le chiffre du bout : posez le 2-2 sur un 2, et le bout reste un 2.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 6],
              [6, 6],
              [6, 2],
              [2, 2],
              [2, 5],
            ],
            ends: true,
            hand: [
              [5, 1],
              [4, 0],
              [3, 1],
            ],
            fits: [0, 1],
            handLabel: "Vos dominos",
          },
          alt: "Une chaîne de dominos : 4-6, le double 6-6 posé en travers, 6-2, le double 2-2 posé en travers, puis 2-5. Des cercles vert clair marquent les bouts libres, 4 à gauche et 5 à droite. En dessous, une main de trois dominos : 5-1 et 4-0 sont entourés en vert, pas le 3-1.",
          caption:
            "La partie a commencé par le 6-6, et toutes les moitiés qui se touchent correspondent. Les bouts libres sont 4 et 5 : le 5-1 va à droite et le 4-0 à gauche. Le 3-1 ne peut pas encore être joué.",
        },
      ],
    },
    {
      heading: "Quand on ne peut pas jouer : avec pioche ou bloqué",
      blocks: [
        {
          type: "p",
          text: "Tôt ou tard, vous n'aurez aucun domino qui va à l'un des bouts. La suite dépend de la variante que vous jouez.",
        },
        {
          type: "ul",
          items: [
            "**Jeu avec pioche** : prenez des dominos dans la pioche un par un jusqu'à en avoir un jouable, puis posez-le. Si la pioche est vide, vous passez. (Certaines règles laissent les deux derniers dominos dans la pioche sans jamais les piocher.)",
            "**Jeu bloqué** : on ne pioche jamais. La pioche reste face cachée pendant toute la manche, et si vous ne pouvez pas jouer, vous passez, tout simplement.",
          ],
        },
        {
          type: "p",
          text: "Le jeu avec pioche est plus accueillant pour les débutants, car on reste rarement coincé longtemps. Le jeu bloqué est plus serré : chaque fois que vous passez, l'adversaire gagne un tour gratuit, alors couper ses chiffres compte beaucoup plus.",
        },
      ],
    },
    {
      heading: "Compter les points et gagner",
      blocks: [
        {
          type: "p",
          text: "Une manche se termine de deux façons :",
        },
        {
          type: "ol",
          items: [
            "**Quelqu'un vide sa main.** Le premier à poser son dernier domino gagne la manche et marque le total des points restés dans la main des autres joueurs.",
            "**La partie est bloquée.** Personne ne peut jouer (et, dans le jeu avec pioche, la pioche ne peut plus aider). Chacun compte les points de sa main, et **le plus petit total gagne**. En cas d'égalité pour le plus petit total, personne ne marque cette manche.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 5],
              [3, 1],
              [2, 0],
            ],
            handLabel: "Main de Hops : 11 + 4 + 2 = 17 points",
          },
          alt: "Trois dominos restés dans une main : 6-5, 3-1 et 2-0, soit 17 points au total.",
          caption:
            "Vous avez vidé votre main en premier et Hops reste avec ces trois dominos : vous marquez 17 points. L'essentiel vient du 6-5 dont il ne s'est jamais débarrassé.",
        },
        {
          type: "p",
          text: "Enchaînez les manches en additionnant les points. L'objectif habituel est **100 points** à deux joueurs. Les détails varient selon les règles : certaines donnent au gagnant d'une manche bloquée la différence entre les deux mains plutôt que toute la main du perdant, et à trois ou quatre on joue souvent en 61 points.",
        },
      ],
    },
    {
      heading: "Jouer aux dominos à 2 sur GameLake",
      blocks: [
        {
          type: "p",
          text: "[Les dominos de GameLake](/fr/jeux/dominos/) se jouent à deux : vous contre Hops la grenouille. Chacun reçoit 7 dominos d'un jeu double-six et les 14 autres forment la pioche. Le plus gros double commence, ou le domino le plus lourd si aucun de vous n'a de double.",
        },
        {
          type: "ul",
          items: [
            "**Pioche ou Bloqué.** Les règles avec pioche sont activées par défaut. Touchez le bouton Règles pour passer en Bloqué : vous passez au lieu de piocher.",
            "**Facile, Moyen ou Difficile.** Facile se joue en 50 points ; Moyen et Difficile en 100. En Difficile, Hops se souvient des chiffres sur lesquels vous n'avez pas pu jouer.",
            "**Poser un domino.** Les dominos jouables se soulèvent dans votre main. Touchez-en un ou faites-le glisser vers un bout ; s'il va aux deux bouts, touchez celui que vous voulez.",
            "**Les points.** Videz votre main en premier et vous marquez les points de la main de Hops. Dans une manche bloquée, la main la plus légère gagne et marque les points de l'autre ; en cas d'égalité, personne ne marque.",
            "**Apprends-moi.** Bloqué ? Touchez Apprends-moi : Hops surligne un bon domino et explique pourquoi, par exemple parce qu'il vous débarrasse d'un domino lourd ou qu'il lui laisse un chiffre qu'il ne peut pas assortir.",
          ],
        },
      ],
    },
    {
      heading: "Conseils de stratégie pour débuter",
      blocks: [
        {
          type: "h3",
          text: "1. Débarrassez-vous tôt des dominos lourds",
        },
        {
          type: "p",
          text: "Si l'adversaire vide sa main en premier, chaque point de votre main compte pour lui. Se faire prendre avec un 6-6, un 6-5 ou un 5-5 coûte cher : à situation égale, posez-les tant que vous le pouvez.",
        },
        {
          type: "h3",
          text: "2. Ne gardez pas vos doubles",
        },
        {
          type: "p",
          text: "Un domino normal peut aller avec deux chiffres différents, un double avec un seul. Ce sont donc les dominos les plus susceptibles de rester coincés dans votre main. Posez-les dès que l'occasion se présente.",
        },
        {
          type: "h3",
          text: "3. Gardez des chiffres variés",
        },
        {
          type: "p",
          text: "Plus vous avez de chiffres différents, plus vous avez de chances de pouvoir répondre au bout que l'adversaire vous laisse. Si vous hésitez entre deux dominos, pensez à ce que chacun laisse dans votre main, pas seulement à ce qu'il met sur la table.",
        },
        {
          type: "h3",
          text: "4. Faites des bouts vos chiffres",
        },
        {
          type: "p",
          text: "Si vous avez trois ou quatre dominos avec un 3, essayez de laisser un 3 en bout libre. Vous pourrez continuer à y répondre, et l'adversaire a moins de chances d'en avoir un.",
        },
        {
          type: "h3",
          text: "5. Observez quand l'adversaire pioche ou passe",
        },
        {
          type: "tip",
          text: "Quand l'adversaire pioche ou passe, c'est qu'il n'avait **aucun domino qui allait à l'un des bouts** à ce moment-là. Essayez de laisser de nouveau ces chiffres ouverts pour l'obliger à piocher ou passer encore.",
        },
      ],
    },
    {
      heading: "Les autres jeux de dominos",
      blocks: [
        {
          type: "p",
          text: "Les jeux avec pioche et bloqué ci-dessus sont le point de départ classique, mais les mêmes dominos servent à bien d'autres jeux. Le **train mexicain** utilise des jeux plus grands et donne à chaque joueur son propre train de dominos, et le **Muggins** (ou « tous les cinq ») fait marquer des points en cours de partie chaque fois que la somme des bouts est un multiple de cinq. Une fois à l'aise avec les bouts à assortir et le comptage des points, vous les apprendrez sans peine.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien de dominos reçoit chaque joueur ?",
      "À deux joueurs, chacun prend 7 dominos d'un jeu double-six et les 14 autres forment la pioche. À trois ou quatre, la plupart des règles en donnent 5 chacun, certaines 6 ou 7 : mettez-vous d'accord avant de commencer.",
    ],
    [
      "Qui commence aux dominos ?",
      "Le joueur qui a le plus gros double, en commençant par le 6-6, le pose en premier. Si personne n'a de double, les règles maison varient ; sur GameLake, c'est le domino le plus lourd qui commence.",
    ],
    [
      "Que faire si l'on ne peut pas poser de domino ?",
      "Dans le jeu avec pioche, vous piochez jusqu'à trouver un domino qui va, et vous ne passez que si la pioche est vide. Dans le jeu bloqué, vous passez simplement.",
    ],
    [
      "Comment compter les points aux dominos ?",
      "Le joueur qui vide sa main en premier marque les points restés dans la main des autres. Si la partie est bloquée, la main la plus légère gagne la manche. Le premier à atteindre l'objectif, en général 100, gagne.",
    ],
    [
      "Comment pose-t-on les doubles aux dominos ?",
      "Les doubles se posent en travers de la chaîne. Ils ne changent pas le chiffre du bout : après un 4-4, le bout libre est toujours un 4.",
    ],
    [
      "Peut-on jouer aux dominos à 2 ?",
      "Oui. À deux, c'est le jeu classique : 7 dominos chacun, 14 dans la pioche, partie en 100 points. Sur GameLake, vous pouvez jouer en tête-à-tête contre Hops la grenouille gratuitement.",
    ],
  ],
  related: ["how-to-play-ludo", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
