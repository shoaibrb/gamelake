import type { TranslatedArticle } from "../types";

/** A wall with one open column: the classic chance to get the pearl above the bricks. */
const gap = [
  "............",
  "aaaaaaaaa.aa",
  "bbbbbbbbb.bb",
  "ccccccccc.cc",
  "ddddddddd.dd",
  "eeeeeeeee.ee",
];

const article: TranslatedArticle = {
  source: "brick-breaker-tips",
  slug: "astuces-casse-briques",
  game: "brickbreaker",
  title: "Astuces casse-briques : bien viser et finir les niveaux vite",
  seoTitle: "Astuces casse-briques : viser et finir vite | GameLake",
  description:
    "Des astuces de casse-briques qui marchent : visez avec les bouts de la raquette, passez au-dessus des briques, faites des combos et finissez vite.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Pour devenir bon au casse-briques, **visez avec la raquette** : le milieu envoie la balle tout droit et les bouts l'envoient en biais. Servez-vous-en pour **ouvrir un passage et envoyer la balle au-dessus des briques**, où elle en casse beaucoup toute seule. Gardez les yeux sur la balle plutôt que sur les bonus, et gardez les tirs très en biais pour les dernières briques.",
  sections: [
    {
      heading: "1. Visez avec la raquette, pas avec la chance",
      blocks: [
        {
          type: "p",
          text: "Dans tout casse-briques, c'est la raquette qui dirige la balle. Sur GameLake, l'endroit où la perle tombe sur la bûche décide de sa nouvelle direction : le milieu l'envoie presque tout droit, la mi-longueur la fait pencher un peu et le tout bout donne l'angle le plus fort, environ 62 degrés de la verticale.",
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
            "Le milieu de la bûche envoie la perle tout droit ; les bouts l'envoient sur les côtés.",
        },
        {
          type: "p",
          text: "Pour envoyer la balle à gauche, rattrapez-la avec la partie **gauche** de la raquette ; pour l'envoyer à droite, avec la partie **droite**. Placez-vous un peu en avance et laissez la balle tomber où vous voulez, au lieu de lui courir après à la dernière seconde, ce qui finit presque toujours par un coup au milieu.",
        },
        {
          type: "tip",
          text: "Difficile à imaginer ? Activez **Apprends-moi** et Hops dessine tout pour vous : où la perle va tomber, une bûche transparente là où la rattraper et la ligne qu'elle prendra vers la brique qu'il a choisie. Les parties guidées sont de l'entraînement et ne comptent pas au classement.",
        },
      ],
    },
    {
      heading: "2. Creusez un passage et envoyez la balle au-dessus des briques",
      blocks: [
        {
          type: "p",
          text: "Le meilleur moment d'un niveau de casse-briques, c'est quand la balle passe **derrière** le mur. Là-haut, elle rebondit entre le plafond et l'arrière des briques et les casse l'une après l'autre sans revenir vers vous. C'est aussi comme ça qu'on fait les plus gros combos.",
        },
        {
          type: "p",
          text: "Pour y arriver, choisissez une colonne (souvent près d'un mur de côté, où il est facile de viser) et frappez-la jusqu'à l'ouvrir entièrement. Envoyez ensuite la balle dans ce passage avec un tir très en biais depuis le bout de la raquette.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: gap,
            paddle: 200,
            shot: { u: 0.4, seconds: 4 },
            maxWidth: 340,
          },
          alt: "Cinq rangées de coquillages avec une colonne ouverte près du côté droit. Des pointillés montent depuis la bûche, rebondissent sur le mur de droite, passent par la colonne ouverte puis zigzaguent tout en haut ; beaucoup de coquillages de la rangée du haut sont estompés là où ils ont été cassés.",
          caption:
            "Tracé avec la vraie physique du jeu : un seul tir dans la colonne ouverte, et la perle casse tout le long de l'arrière du mur (les coquillages estompés sont cassés).",
        },
      ],
    },
    {
      heading: "3. Faites des combos pour les gros scores",
      blocks: [
        {
          type: "p",
          text: "Les points se multiplient tant que la balle casse des briques sans toucher votre raquette. Sur GameLake, chaque brique ajoute un au combo : de la 4e à la 6e brique, les points sont ×2, de la 7e à la 9e ×3, et à partir de la 13e chaque brique compte ×5. Un tir dans un passage comme celui du dessus rapporte bien plus que les mêmes briques cassées une par une.",
        },
        {
          type: "ul",
          items: [
            "Cassez les **briques solides** (pierres et glace) pendant un combo si vous pouvez : un bloc de glace vaut 40 points, donc 200 à ×5.",
            "**Trois perles** est une machine à combos. Plusieurs perles cassent des briques pendant que le combo monte, et il ne repart à zéro que quand l'une d'elles touche la bûche.",
            "Les tirs de la **Grenouille laser** comptent aussi : chaque brique qu'elle casse s'ajoute au combo.",
          ],
        },
      ],
    },
    {
      heading: "4. Profitez des bonus, mais ne leur courez jamais après",
      blocks: [
        {
          type: "p",
          text: "Perdre une vie coûte plus que ce que n'importe quel bonus rapporte, et perdre une vie éteint aussi tous vos bonus. La règle est donc simple : **la balle d'abord**. N'allez chercher une bulle que si la balle est haut et s'éloigne de vous.",
        },
        {
          type: "table",
          head: ["Bonus", "Meilleur usage"],
          rows: [
            [
              "Longue bûche",
              "Détendez-vous et tentez les tirs en biais depuis les bouts ; une bûche plus large pardonne les rattrapages tardifs.",
            ],
            [
              "Trois perles",
              "Envoyez les perles en plus vers un passage ou les briques solides ; n'essayez pas de sauver les trois.",
            ],
            [
              "Perle lente",
              "Parfaite pour les dernières briques, quand il faut des rattrapages précis.",
            ],
            [
              "Bûche collante",
              "Attrapez, glissez où vous voulez, puis levez le doigt pour envoyer la perle exactement où vous visez.",
            ],
            [
              "Grenouille laser",
              "Placez la bûche sous une colonne de pierres ou de glace et laissez les tirs la grignoter.",
            ],
          ],
        },
        {
          type: "p",
          text: "Les coquillages dorés lâchent toujours un bonus : cassez-les tôt. Plus le bonus arrive vite, plus il sert longtemps dans le niveau.",
        },
      ],
    },
    {
      heading: "5. Finissez vite les dernières briques",
      blocks: [
        {
          type: "p",
          text: "C'est sur les deux ou trois dernières briques qu'on perd le plus de temps dans un niveau. Deux habitudes aident :",
        },
        {
          type: "ol",
          items: [
            "**Regardez où est la brique, puis visez-la.** Une brique près d'un mur de côté se touche le plus facilement avec un tir en biais depuis le bout opposé de la raquette, en rebondissant sur le mur au passage.",
            "**Changez d'angle si vous ratez sans cesse.** Si la balle fait toujours le même aller-retour, rattrapez-la sur une autre partie de la raquette. (Si une balle tourne un moment dans la même boucle sans rien casser, le jeu la penche aussi un peu pour qu'elle ne boucle pas à l'infini.)",
          ],
        },
      ],
    },
    {
      heading: "6. Restez calme quand ça accélère",
      blocks: [
        {
          type: "p",
          text: "La balle va un peu plus vite à chaque brique cassée : chaque niveau finit donc plus vite qu'il n'a commencé, et Difficile démarre plus vite avec une bûche plus courte. Gardez la raquette près du milieu quand la balle est haut, pour n'être jamais à plus d'un demi-écran de l'endroit où elle redescend. Sur mobile, glissez avec le pouce bas sur l'écran : la bûche suit le mouvement de votre doigt, donc votre main reste hors du chemin.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment viser au casse-briques ?",
      "Avec la raquette. L'endroit où la balle la touche fixe l'angle : le milieu l'envoie presque tout droit et les bouts l'envoient jusqu'à environ 62 degrés. Rattrapez-la avec la partie gauche pour l'envoyer à gauche, avec la partie droite pour l'envoyer à droite.",
    ],
    [
      "Quelle est la meilleure stratégie au casse-briques ?",
      "Ouvrez une colonne près d'un mur de côté et envoyez la balle dedans. Une fois au-dessus des briques, elle en casse beaucoup toute seule et fait un gros combo, pendant que vous attendez qu'elle revienne.",
    ],
    [
      "Comment faire un gros score ?",
      "Avec de longs combos. Les points se multiplient tant que la balle casse des briques sans toucher la raquette, jusqu'à ×5 sur GameLake : les tirs dans un passage et les perles multiples rapportent bien plus que les coups isolés. Finir une partie avec des vies restantes ajoute aussi un bonus.",
    ],
    [
      "Comment empêcher la balle de faire toujours le même aller-retour ?",
      "Rattrapez-la sur une autre partie de la raquette pour changer son angle. GameLake ne laisse jamais la balle voler à plat, et la penche un peu si elle boucle un moment sans rien casser.",
    ],
    [
      "Faut-il toujours attraper les bonus ?",
      "Non. Seulement quand la balle est haut, en sécurité. Rater un bonus ne coûte rien, mais perdre la balle coûte une vie et éteint tous vos bonus.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-history",
    "bubble-shooter-tips",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
