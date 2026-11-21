import type { TranslatedArticle } from "../types";

/** An example level from later on: colour bricks, steel, crystal, coin bricks, TNT, two baskets and a moving brick. */
const level = [
  "............",
  "SSIaaaaaaISS",
  "abbGbbbbGbba",
  "accCccccCcca",
  "dddddTTddddd",
  "#eeeeeeeeee#",
  "............",
  "...3.....3..",
];

const article: TranslatedArticle = {
  source: "how-to-play-brick-breaker",
  slug: "comment-jouer-au-casse-briques",
  game: "brickbreaker",
  title: "Comment jouer au casse-briques : règles, briques et bonus",
  seoTitle: "Comment jouer au casse-briques : règles | GameLake",
  description:
    "Comment jouer au casse-briques : bougez la raquette, renvoyez la balle, cassez les briques. Règles, briques, bonus, combos, objectifs, étoiles et niveau du jour.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Au casse-briques, vous déplacez une raquette en bas de l'écran et renvoyez une balle vers un mur de briques. Chaque brique touchée se fissure ou se casse ; atteignez l'objectif du niveau (le plus souvent : vider le plateau) pour le réussir. Si la balle tombe en bas, vous perdez une vie : tout le jeu consiste donc à **garder la balle en jeu** tout en **visant les briques qui restent**.",
  sections: [
    {
      heading: "Le but du casse-briques",
      blocks: [
        {
          type: "p",
          text: "Un niveau de casse-briques, c'est un mur de briques en haut de l'écran, une raquette en bas et une balle entre les deux. La balle avance toute seule et rebondit sur les bords, le plafond, les briques et votre raquette. Votre travail principal : bouger la raquette pour que la balle ne passe jamais dessous.",
        },
        {
          type: "p",
          text: "Sur GameLake, le jeu a un look tout doux de **café du coin** : un mur crème carrelé, un comptoir en bois, une **balle crème**, un **plateau en bois** en guise de raquette et des **briques pastel**, chaque couleur avec sa petite forme. Chaque niveau a un objectif : **vider le plateau**, **libérer les chatons**, **ramasser les pièces**, **battre le boss** ou **atteindre un score**. Réussissez-le pour gagner de 1 à 3 étoiles et ouvrir le niveau suivant.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "Un plateau de casse-briques : des briques d'acier dans les coins du haut avec deux briques de cristal, des rangées de briques de couleur avec deux briques pièce dorées, deux paniers avec un chaton endormi dedans, deux briques TNT rouges au milieu, deux murs sombres incassables aux bouts d'une rangée et, plus bas, deux briques mobiles avec des flèches de chaque côté, plus la balle et la raquette.",
          caption:
            "Un niveau d'exemple plus avancé : acier, cristal, briques pièce, paniers, TNT, murs et deux briques mobiles.",
        },
      ],
    },
    {
      heading: "Comment jouer, étape par étape",
      blocks: [
        {
          type: "ol",
          items: [
            "**Bougez la raquette.** Glissez n'importe où pour la déplacer. Sur téléphone, une bande sous le plateau permet aussi d'y glisser le pouce, pour ne jamais cacher la balle. Sur ordinateur, bougez la souris (la raquette la suit directement) ou utilisez les flèches ou A et D.",
            "**Lancez la balle.** La balle démarre posée sur la raquette. Touchez l'écran, cliquez ou appuyez sur Espace pour l'envoyer.",
            "**Gardez-la en jeu.** Placez la raquette sous la balle chaque fois qu'elle redescend. L'endroit où elle tombe sur la raquette décide où elle repart (voir plus bas).",
            "**Atteignez l'objectif.** Videz le plateau, libérez les chatons, ramassez les pièces, battez le boss ou atteignez le score, selon ce que demande le niveau. Le suivant s'ouvre alors.",
            "**Ne tombez pas à court de vies.** Chaque balle qui tombe en bas coûte une vie. Chaque niveau vous donne 5 vies en Facile et 3 en Moyen et Difficile. P ou Échap met en pause, et le plein écran agrandit le plateau.",
          ],
        },
      ],
    },
    {
      heading: "Comment la raquette dirige la balle",
      blocks: [
        {
          type: "p",
          text: "La balle ne rebondit pas sur la raquette comme sur un miroir. L'endroit où elle tombe fixe sa nouvelle direction : le **milieu** l'envoie presque tout droit vers le haut, et plus on va vers un **bout**, plus elle penche de ce côté. C'est la règle la plus importante du jeu, car c'est comme ça qu'on vise.",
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
          alt: "La raquette avec cinq flèches qui en partent : tout droit depuis le milieu, un peu penchées à mi-chemin et très penchées depuis chaque bout.",
          caption:
            "L'endroit où la balle tombe sur la raquette fixe son angle : tout droit au milieu, de plus en plus penché vers chaque bout.",
        },
        {
          type: "tip",
          text: "Envie de viser sans vous presser ? Attrapez une capsule **Raquette collante** : la balle colle quand elle tombe, vous glissez où vous voulez, puis vous touchez l'écran pour la lancer.",
        },
      ],
    },
    {
      heading: "Les types de briques",
      blocks: [
        {
          type: "table",
          head: ["Brique", "Coups pour la casser", "À savoir"],
          rows: [
            ["Brique de couleur", "1", "La brique de base."],
            ["Brique d'acier", "2", "Se fissure après le premier coup."],
            ["Brique de cristal", "3", "La plus solide des briques cassables."],
            ["Brique pièce (dorée)", "1", "Lâche toujours une capsule."],
            [
              "TNT",
              "1",
              "Fait exploser les briques autour. Une autre TNT prise dans l'explosion saute aussi, en chaîne.",
            ],
            [
              "Panier",
              "2",
              "La casser libère un petit chaton. Certains niveaux demandent de tous les libérer.",
            ],
            ["Brique mobile", "Variable", "Glisse de gauche à droite : choisissez bien le moment."],
            ["Mur", "Ne casse jamais", "Visez autour."],
          ],
          caption:
            "Les briques solides se fissurent à chaque coup, vous voyez donc combien il leur reste avant de céder.",
        },
        {
          type: "p",
          text: "Inutile de casser les murs. Ils sont là pour gêner : la balle rebondit dessus, ils protègent des trous et changent les angles à utiliser. Tous les 10 niveaux arrive un **boss** : une grosse créature en briques qui encaisse beaucoup de coups, glisse en haut de l'écran et vous lâche de mauvaises capsules.",
        },
      ],
    },
    {
      heading: "Les bonus",
      blocks: [
        {
          type: "p",
          text: "Certaines briques lâchent une capsule en cassant, et toutes les briques pièce le font. Attrapez la capsule avec la raquette pour obtenir son pouvoir ; ratée, elle tombe en bas. La plupart vous aident, mais deux sont mauvaises : évitez-les.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 80,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
              { kind: "fire", x: 36, y: 58 },
              { kind: "shield", x: 78, y: 58 },
              { kind: "magnet", x: 120, y: 58 },
              { kind: "shrink", x: 162, y: 58 },
              { kind: "fast", x: 204, y: 58 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "Les dix capsules bonus sur deux rangées, chacune avec sa couleur et son symbole ; les deux dernières de la rangée du bas sont rouge foncé.",
          caption:
            "De gauche à droite, rangée du haut : Raquette large, Trois balles, Balle lente, Raquette collante et Laser ; rangée du bas : Boule de feu, Bouclier, Aimant, et les deux à éviter, Rétrécir et Balle rapide.",
        },
        {
          type: "table",
          head: ["Capsule", "Ce qu'elle fait"],
          rows: [
            ["Raquette large", "Élargit la raquette."],
            ["Trois balles", "Vous donne trois balles d'un coup."],
            ["Balle lente", "Ralentit la balle."],
            [
              "Raquette collante",
              "La balle colle à la raquette quand elle tombe : vous pouvez bouger et viser avant de la lancer.",
            ],
            ["Laser", "La raquette tire des lasers sur les briques au-dessus."],
            ["Boule de feu", "La balle traverse les briques au lieu de rebondir."],
            ["Bouclier", "Une ligne sous la raquette qui sauve une balle."],
            ["Aimant", "Attire les capsules qui tombent vers la raquette."],
            ["Rétrécir (mauvaise)", "Rapetisse la raquette. À éviter."],
            ["Balle rapide (mauvaise)", "Accélère la balle. À éviter."],
          ],
        },
      ],
    },
    {
      heading: "Score et combos",
      blocks: [
        {
          type: "p",
          text: "Chaque brique rapporte des points en cassant. Cassez-en plusieurs d'affilée sans que la balle touche la raquette et vous faites un **combo** : dès la 4e brique elles valent **×2**, dès la 7e **×3**, et ça continue jusqu'à **×5**. Dès que la balle touche la raquette, le combo repart de zéro.",
        },
        {
          type: "p",
          text: "Votre score décide de vos **étoiles**, de 1 à 3. Les longs combos et les vies qui restent à la fin le font monter : un niveau propre avec de gros combos, c'est la voie des trois étoiles.",
        },
      ],
    },
    {
      heading: "Facile, Moyen, Difficile, Quotidien et Course",
      blocks: [
        {
          type: "ul",
          items: [
            "**Facile, Moyen et Difficile** : chacun a des niveaux sans fin. Les 5 premiers sont faits main ; ensuite, de nouveaux niveaux sont créés, et le niveau 25 est le même pour tout le monde. Ils deviennent plus durs au fil du jeu : plus de rangées, des briques plus solides et une balle un peu plus rapide.",
            "**Vies** : 5 par niveau en Facile, 3 en Moyen et Difficile.",
            "**Carte des niveaux** : rejouez n'importe quel niveau atteint pour gagner plus d'étoiles.",
            "**Quotidien** : un nouveau niveau chaque jour, le même pour tous.",
            "**Course** : affrontez un ami (ou un inconnu avec Partie rapide) sur les mêmes niveaux avec les mêmes bonus. Le meilleur score quand le temps s'arrête gagne.",
          ],
        },
        {
          type: "tip",
          text: "Vous débutez ? Appuyez sur **Apprends-moi**. Hops montre où la balle va tomber, où placer la raquette pour la rattraper et quelle brique elle va toucher ensuite.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quel est le but du casse-briques ?",
      "Renvoyer la balle avec la raquette pour casser des briques, sans la laisser tomber en bas. Chaque niveau a un objectif : vider le plateau, libérer les chatons, ramasser les pièces, battre le boss ou atteindre un score.",
    ],
    [
      "Comment bouger la raquette sur téléphone ?",
      "Glissez n'importe où sur le jeu, ou glissez le pouce dans la bande sous le plateau. Ainsi, votre pouce ne cache jamais la balle. Touchez l'écran pour lancer.",
    ],
    [
      "Faut-il casser les murs ?",
      "Non. Les murs ne cassent pas et ne comptent pas. Visez autour, ou servez-vous des trous entre eux pour envoyer la balle au-dessus des autres briques.",
    ],
    [
      "Que se passe-t-il si je rate un bonus ?",
      "Il tombe en bas et disparaît. Les bonus sont un plus : mieux vaut en laisser filer un que perdre la balle en lui courant après. Et Rétrécir et Balle rapide, mieux vaut les rater exprès.",
    ],
    [
      "Combien y a-t-il de niveaux ?",
      "Il n'y a pas de fin. Facile, Moyen et Difficile commencent par 5 niveaux faits main, puis de nouveaux niveaux arrivent sans cesse, de plus en plus durs. Tous les 10 niveaux, il y a un boss, et chaque jour un nouveau niveau du jour.",
    ],
    [
      "Comment avoir 3 étoiles ?",
      "En marquant plus de points. Les longs combos et les vies restantes à la fin font monter le score : envoyez la balle au-dessus des briques, attrapez les bonnes capsules et ne la laissez pas tomber. La carte des niveaux permet de rejouer n'importe quel niveau.",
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
