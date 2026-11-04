import type { TranslatedArticle } from "../types";

/** Medium level 1 of the game, as the diagram's example field. */
const level = [
  "............",
  "SSSSSSSSSSSS",
  "aaaaaGaaaaaa",
  "bbbbbbbbbbbb",
  "SSSSSSSSSSSS",
  "ccccccGccccc",
  "dddddddddddd",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "comment-jouer-au-casse-briques",
  game: "brickbreaker",
  title: "Comment jouer au casse-briques : règles, briques et bonus",
  seoTitle: "Comment jouer au casse-briques : règles | GameLake",
  description:
    "Comment jouer au casse-briques : bougez la raquette, renvoyez la balle, cassez toutes les briques. Règles, briques, bonus, score, vies et niveau du jour.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Au casse-briques, vous déplacez une raquette en bas de l'écran et renvoyez une balle vers un mur de briques. Chaque brique touchée se fissure ou se casse ; cassez-les toutes pour finir le niveau. Si la balle passe sous la raquette, vous perdez une vie : tout le jeu consiste donc à **garder la balle en jeu** tout en **la dirigeant vers les briques qui restent**.",
  sections: [
    {
      heading: "Le but du casse-briques",
      blocks: [
        {
          type: "p",
          text: "Un niveau de casse-briques, c'est un mur de briques en haut de l'écran, une raquette en bas et une balle entre les deux. La balle avance toute seule et rebondit sur les murs, le plafond, les briques et votre raquette. Votre seul travail : déplacer la raquette pour que la balle ne passe jamais dessous.",
        },
        {
          type: "p",
          text: "Sur GameLake, la raquette est une **bûche** qui flotte, la balle une **perle** et les briques sont des **coquillages, des pierres et des blocs de glace** sur un lac. Un niveau est terminé quand toutes les briques cassables sont cassées. Terminez les cinq niveaux de Facile, Moyen ou Difficile pour gagner la partie.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Un niveau de casse-briques : une rangée de pierres grises en haut, des rangées de coquillages roses, jaunes, gris, verts et bleus en dessous avec deux coquillages dorés, une perle au milieu de l'eau et une bûche en guise de raquette en bas.",
          caption:
            "Le niveau 1 en Moyen : des pierres en haut, des rangées de coquillages, deux coquillages dorés et la bûche qui attend en bas.",
        },
      ],
    },
    {
      heading: "Comment jouer, étape par étape",
      blocks: [
        {
          type: "ol",
          items: [
            "**Déplacez la raquette.** Sur mobile, glissez n'importe où sur le lac : la bûche suit le mouvement de votre doigt, donc votre pouce ne cache jamais la perle. Sur ordinateur, bougez la souris ou maintenez les flèches.",
            "**Lancez la balle.** La perle commence posée sur la bûche. Levez le doigt, cliquez ou appuyez sur Espace pour l'envoyer vers le haut. Si vous attendez, elle part toute seule au bout de quelques secondes.",
            "**Gardez-la en jeu.** Placez la bûche sous la perle chaque fois qu'elle redescend. L'endroit où elle tombe sur la bûche décide de sa direction (voir plus bas).",
            "**Cassez toutes les briques.** Quand la dernière brique cassable disparaît, le niveau est terminé et le suivant commence avec la perle sur la bûche.",
            "**Gardez des vies.** Une perle qui passe sous la bûche coule dans le lac et coûte une vie. Vous commencez avec 5 vies en Facile et 3 en Moyen et Difficile.",
          ],
        },
      ],
    },
    {
      heading: "Comment la raquette dirige la balle",
      blocks: [
        {
          type: "p",
          text: "La balle ne rebondit pas simplement comme sur un miroir. L'endroit où elle touche la raquette fixe sa nouvelle direction : le **milieu** l'envoie presque tout droit, et plus on va vers un **bout**, plus elle penche de ce côté, jusqu'à environ 62 degrés de la verticale. C'est la règle la plus importante du jeu, car c'est comme ça qu'on vise.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "La bûche avec cinq flèches qui en partent : tout droit depuis le milieu, un peu penchées depuis la mi-longueur et très penchées depuis chaque bout.",
          caption:
            "L'endroit où la perle tombe sur la bûche fixe son angle : tout droit au milieu, de plus en plus penché vers chaque bout.",
        },
        {
          type: "tip",
          text: "La balle ne peut jamais voler à plat. Quel que soit le rebond, elle monte ou descend toujours avec un angle franc, et si elle se coince dans une boucle qui ne casse rien, le jeu la pousse sur une nouvelle trajectoire.",
        },
      ],
    },
    {
      heading: "Les types de briques",
      blocks: [
        {
          type: "table",
          head: ["Brique", "Coups pour la casser", "Points"],
          rows: [
            ["Coquillage (rose, jaune, vert, bleu, violet, orange)", "1", "10"],
            ["Pierre (grise)", "2", "25"],
            ["Bloc de glace", "3", "40"],
            [
              "Coquillage doré (avec une perle)",
              "1, et il lâche toujours un bonus",
              "50",
            ],
            ["Rocher moussu", "Ne casse jamais", "0"],
          ],
          caption:
            "Les pierres se fissurent dès le premier coup et la glace se fend un peu plus à chaque coup : vous voyez ainsi combien il reste avant qu'elles cassent.",
        },
        {
          type: "p",
          text: "Pas besoin de casser les rochers moussus pour finir un niveau. Ils sont là pour gêner : la balle rebondit dessus, ils protègent des passages et changent les angles à utiliser.",
        },
      ],
    },
    {
      heading: "Les bonus",
      blocks: [
        {
          type: "p",
          text: "Certaines briques lâchent une bulle en cassant, et chaque coquillage doré en lâche une. Attrapez la bulle avec la bûche pour obtenir son bonus ; si vous la ratez, elle coule dans le lac.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 44,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "Cinq bulles de bonus alignées : jaune avec une double flèche, rose avec trois points, bleue avec une spirale, vert citron avec une forme de coupe et verte avec une petite tête de grenouille.",
          caption:
            "De gauche à droite : Longue bûche, Trois perles, Perle lente, Bûche collante et Grenouille laser.",
        },
        {
          type: "table",
          head: ["Bonus", "Effet", "Durée"],
          rows: [
            [
              "Longue bûche",
              "La bûche s'allonge d'environ moitié",
              "14 secondes",
            ],
            [
              "Trois perles",
              "Chaque perle en jeu se divise en trois (jusqu'à 6 à la fois)",
              "Jusqu'à ce qu'elles tombent",
            ],
            [
              "Perle lente",
              "La perle avance à environ 60 % de sa vitesse",
              "10 secondes",
            ],
            [
              "Bûche collante",
              "La perle colle à la bûche quand elle tombe dessus : vous pouvez bouger et viser avant de la lâcher",
              "12 secondes",
            ],
            [
              "Grenouille laser",
              "Une grenouille s'assoit sur la bûche et tire sur les briques au-dessus deux fois par seconde",
              "8 secondes",
            ],
          ],
        },
        {
          type: "p",
          text: "De petites bulles dans le coin en haut du lac montrent les bonus actifs et le temps qu'il reste à chacun. Perdre une vie les arrête tous.",
        },
      ],
    },
    {
      heading: "Score et combos",
      blocks: [
        {
          type: "p",
          text: "Chaque brique rapporte ses points en cassant. Cassez-en plusieurs à la suite sans que la balle touche la bûche et vous faites un **combo** : de la 4e à la 6e brique, les points sont doublés, de la 7e à la 9e triplés, et ainsi de suite jusqu'à **×5**. Finir un niveau rapporte 200 points, et terminer toute la partie rapporte 100 points par vie restante.",
        },
        {
          type: "p",
          text: "La balle accélère aussi un peu à chaque brique cassée : la fin d'un niveau va donc plus vite que le début. En Facile et en Moyen, finir un niveau rend une vie (jusqu'à une limite), ce qui rend une partie complète de cinq niveaux jouable pour les débutants.",
        },
      ],
    },
    {
      heading: "Facile, Moyen, Difficile, Quotidien et Course",
      blocks: [
        {
          type: "ul",
          items: [
            "**Facile** : une bûche large, une perle lente, 5 vies et des niveaux de coquillages faciles. Idéal pour les plus jeunes.",
            "**Moyen** : une bûche normale, 3 vies, plus de pierres et de glace, et les premiers rochers moussus.",
            "**Difficile** : une bûche courte, une perle rapide, pas de vie en plus, et des niveaux où les rochers cachent les briques derrière des passages étroits.",
            "**Quotidien** : un nouveau niveau chaque jour, le même pour tous, joué avec les règles du Moyen et avec son propre classement.",
            "**Course** : affrontez un ami (ou un inconnu avec Partie rapide) sur la même suite de niveaux avec les mêmes bonus. Le meilleur score après deux minutes et demie gagne.",
          ],
        },
        {
          type: "p",
          text: "Il y a aussi un interrupteur **Look classique** sous le jeu : il transforme le lac en écran d'arcade rétro, avec des rangées de briques colorées sur fond noir, une raquette plate et une balle carrée.",
        },
        {
          type: "tip",
          text: "Vous découvrez le jeu ? Appuyez sur **Apprends-moi**. Chaque fois que la perle redescend, Hops dessine où elle va tomber, une bûche transparente là où la rattraper et la ligne qu'elle prendra ensuite vers une brique qu'il a choisie, et il l'explique en une phrase. La perle va un peu moins vite, et une partie guidée compte comme entraînement : elle reste hors classement.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quel est le but du casse-briques ?",
      "Casser toutes les briques de l'écran en faisant rebondir une balle sur votre raquette, sans la laisser passer dessous. Chaque balle perdue coûte une vie ; terminez le niveau avant d'en manquer.",
    ],
    [
      "Comment contrôler la raquette sur mobile ?",
      "Glissez n'importe où sur le jeu. La raquette suit le mouvement de votre doigt au lieu de rester dessous : vous pouvez donc la diriger avec le pouce en bas de l'écran et toujours voir la balle.",
    ],
    [
      "Faut-il casser les rochers gris ?",
      "Non. Les rochers moussus sont incassables et ne comptent pas. Un niveau est terminé quand tous les coquillages, pierres, blocs de glace et coquillages dorés ont disparu.",
    ],
    [
      "Que se passe-t-il si je rate un bonus ?",
      "Il coule dans le lac et il est perdu. Les bonus sont un plus : il vaut généralement mieux en laisser filer un que perdre la balle en lui courant après.",
    ],
    [
      "Combien y a-t-il de niveaux ?",
      "Cinq niveaux faits main en Facile, en Moyen et en Difficile, plus un nouveau niveau Quotidien chaque jour. Les courses en ligne utilisent les niveaux Moyen et Difficile dans un ordre mélangé.",
    ],
  ],
  related: [
    "brick-breaker-tips",
    "brick-breaker-history",
    "how-to-play-bubble-shooter",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
