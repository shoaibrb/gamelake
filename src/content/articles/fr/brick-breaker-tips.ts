import type { TranslatedArticle } from "../types";

/** Un mur avec une colonne ouverte : la chance classique d'envoyer la balle au-dessus des briques. */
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
    "Des astuces de casse-briques qui marchent : visez avec les bouts de la raquette, passez au-dessus des briques, faites des combos, utilisez la TNT et battez les boss.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Pour bien jouer au casse-briques, **visez avec la raquette** : le milieu envoie la balle tout droit, les bouts l'envoient très en biais. Servez-vous-en pour **ouvrir un passage et envoyer la balle au-dessus des briques**, où elle en casse beaucoup toute seule et fait un gros combo. Gardez les yeux sur la balle plutôt que sur les capsules, évitez les mauvaises et gardez les tirs en biais pour les dernières briques.",
  sections: [
    {
      heading: "1. Visez avec la raquette, pas avec la chance",
      blocks: [
        {
          type: "p",
          text: "Dans tous les casse-briques, c'est la raquette qui dirige la balle. Sur GameLake, l'endroit où la balle tombe sur la plateau en bois décide de sa nouvelle direction : le milieu l'envoie presque tout droit, à mi-chemin elle penche un peu, et tout au bout elle part avec l'angle le plus fort.",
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
            "Le milieu de la raquette envoie la balle tout droit ; les bouts l'envoient sur les côtés.",
        },
        {
          type: "p",
          text: "Pour envoyer la balle à gauche, rattrapez-la avec la partie **gauche** de la raquette ; pour l'envoyer à droite, avec la partie **droite**. Bougez un peu en avance et laissez la balle tomber où vous voulez, au lieu de lui courir après à la dernière seconde, ce qui finit presque toujours par un coup au milieu. Sur téléphone, glissez le pouce dans la bande sous le plateau pour voir tout le terrain.",
        },
        {
          type: "tip",
          text: "Difficile à visualiser ? Activez **Apprends-moi** et Hops vous le montre : où la balle va tomber, où placer la raquette et quelle brique elle va toucher.",
        },
      ],
    },
    {
      heading: "2. Creusez un passage et envoyez la balle au-dessus des briques",
      blocks: [
        {
          type: "p",
          text: "Le meilleur qui puisse arriver dans un niveau, c'est que la balle passe **derrière** le mur. Là-haut, elle rebondit entre le plafond et l'arrière des briques et les casse l'une après l'autre sans revenir vers vous. C'est aussi comme ça qu'on fait les plus gros combos.",
        },
        {
          type: "p",
          text: "Pour y arriver, choisissez une colonne (plutôt près d'un bord, où il est facile de viser) et tapez dedans jusqu'à l'ouvrir entièrement. Puis envoyez la balle dans ce passage avec un tir en biais depuis le bout de la raquette. Si le niveau a des murs, cherchez les trous entre eux : ce sont des passages tout prêts.",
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
          alt: "Cinq rangées de briques avec une colonne ouverte près du bord droit. Une ligne pointillée part de la raquette, rebondit sur le bord droit, passe par la colonne ouverte puis zigzague en haut, avec beaucoup de briques de la rangée du haut estompées là où elle les a cassées.",
          caption:
            "Un seul tir dans la colonne ouverte, et la balle casse l'arrière du mur (les briques estompées sont cassées).",
        },
      ],
    },
    {
      heading: "3. Faites des combos pour les gros scores",
      blocks: [
        {
          type: "p",
          text: "Les points se multiplient tant que la balle casse des briques sans toucher la raquette : dès la 4e brique elles valent ×2, dès la 7e ×3, et le multiplicateur grimpe jusqu'à ×5. Un tir dans un passage comme celui du dessus rapporte bien plus que les mêmes briques cassées une à une, et plus de points, c'est plus d'étoiles.",
        },
        {
          type: "ul",
          items: [
            "La **TNT** est un cadeau pour le combo : une explosion casse les briques autour et, s'il y a d'autres TNT à portée, toute la chaîne saute. Visez-la quand elle est à côté de briques d'acier ou de cristal.",
            "**Trois balles** est une machine à combos. Plusieurs balles cassent des briques pendant que le combo monte, et il ne repart à zéro que quand une balle touche la raquette.",
            "La **Boule de feu** traverse les briques : un tir de feu dans un mur épais peut casser toute une ligne d'un coup.",
          ],
        },
      ],
    },
    {
      heading: "4. Profitez des bonus, mais ne leur courez jamais après",
      blocks: [
        {
          type: "p",
          text: "Perdre une vie coûte plus que ce que rapporte n'importe quel bonus. La règle est donc simple : **la balle d'abord**. N'allez chercher une capsule que quand la balle est haut et s'éloigne de vous. Et apprenez à reconnaître les deux mauvaises, **Rétrécir** et **Balle rapide** : laissez-les tomber.",
        },
        {
          type: "table",
          head: ["Bonus", "Meilleur usage"],
          rows: [
            [
              "Raquette large",
              "Détendez-vous et tentez des tirs en biais avec les bouts ; une raquette plus large pardonne les rattrapages tardifs.",
            ],
            [
              "Trois balles",
              "Envoyez les balles en plus dans un passage ou sur les briques solides ; n'essayez pas de sauver les trois.",
            ],
            [
              "Balle lente",
              "Parfaite pour les dernières briques, quand il faut des rattrapages calmes et précis.",
            ],
            [
              "Raquette collante",
              "Attrapez, glissez où vous voulez, puis touchez l'écran pour envoyer la balle exactement là où vous visez.",
            ],
            [
              "Laser",
              "Garez la raquette sous une colonne d'acier ou de cristal et laissez les lasers la grignoter.",
            ],
            [
              "Boule de feu",
              "Envoyez-la dans la partie la plus épaisse du mur ou droit sur un boss.",
            ],
            [
              "Bouclier",
              "Un filet de sécurité pour une balle : le bon moment pour tenter un tir risqué.",
            ],
            [
              "Aimant",
              "Les capsules viennent à vous et vous gardez l'œil sur la balle. Attention : il attire aussi les mauvaises.",
            ],
          ],
        },
        {
          type: "p",
          text: "Les briques pièce lâchent toujours un bonus : cassez-les tôt, car plus le pouvoir arrive vite, plus il sert pendant le niveau. Dans les niveaux « ramasser les pièces », ce sont même elles l'objectif.",
        },
      ],
    },
    {
      heading: "5. Finissez vite les dernières briques",
      blocks: [
        {
          type: "p",
          text: "Ce sont les deux ou trois dernières briques qui prennent le plus de temps dans un niveau. Deux habitudes aident :",
        },
        {
          type: "ol",
          items: [
            "**Regardez où est la brique, puis visez-la.** Une brique près d'un bord se touche le plus facilement avec un tir en biais depuis l'autre bout de la raquette, en rebondissant sur le bord au passage. Les briques mobiles glissent de gauche à droite : visez où elles vont, pas où elles sont.",
            "**Changez d'angle si vous ratez sans cesse.** Si la balle monte et descend toujours par le même chemin, rattrapez-la avec une autre partie de la raquette.",
          ],
        },
        {
          type: "p",
          text: "Regardez aussi l'objectif du niveau. Dans un niveau « libérer les chatons », il suffit de casser les paniers (2 coups chacune), et dans un niveau « atteindre un score », oubliez la dernière brique dès que le score est atteint.",
        },
      ],
    },
    {
      heading: "6. Restez calme quand ça accélère",
      blocks: [
        {
          type: "p",
          text: "Les niveaux avancés ont plus de rangées, des briques plus solides et une balle un peu plus rapide, et la capsule Balle rapide l'accélère encore. Gardez la raquette près du milieu quand la balle est haut, pour ne jamais être à plus d'un demi-écran de l'endroit où elle redescend. Le plein écran agrandit le plateau, ce qui aide beaucoup sur téléphone.",
        },
        {
          type: "p",
          text: "Tous les 10 niveaux arrive un **boss** : une grosse créature en briques qui encaisse beaucoup de coups, glisse en haut et lâche de mauvaises capsules. Évitez ce qu'il lâche, gardez la balle en jeu et usez-le petit à petit ; une Boule de feu ou un Laser raccourcit beaucoup le combat.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment viser au casse-briques ?",
      "Avec la raquette. L'endroit où la balle tombe fixe l'angle : le milieu l'envoie presque tout droit et les bouts très en biais. Rattrapez-la avec la partie gauche pour l'envoyer à gauche, avec la partie droite pour l'envoyer à droite.",
    ],
    [
      "Quelle est la meilleure stratégie au casse-briques ?",
      "Ouvrir une colonne près d'un bord et y envoyer la balle. Une fois au-dessus des briques, elle en casse beaucoup toute seule et fait un gros combo, pendant que vous attendez qu'elle revienne.",
    ],
    [
      "Comment faire un gros score ?",
      "Avec de longs combos. Les points se multiplient tant que la balle casse des briques sans toucher la raquette, jusqu'à ×5 : les passages, les chaînes de TNT et les trois balles rapportent bien plus que les coups isolés. Les vies restantes à la fin font aussi monter le score.",
    ],
    [
      "Comment battre un boss ?",
      "D'abord, gardez la balle en jeu et touchez le boss chaque fois qu'il passe sur sa route. Évitez les mauvaises capsules qu'il lâche, et attrapez une Boule de feu ou un Laser s'il en tombe : ils en viennent à bout bien plus vite.",
    ],
    [
      "Faut-il toujours attraper les bonus ?",
      "Non. Seulement quand la balle est bien haut, et jamais Rétrécir ni Balle rapide. Rater un bon bonus ne coûte rien, mais perdre la balle coûte une vie.",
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
