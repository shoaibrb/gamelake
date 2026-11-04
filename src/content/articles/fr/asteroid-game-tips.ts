import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "asteroid-game-tips",
  slug: "astuces-jeu-asteroides",
  game: "spacerocks",
  title: "Astuces au jeu d'astéroïdes : comment faire un gros score",
  seoTitle: "Jeu d'astéroïdes : astuces pour un gros score | GameLake",
  description:
    "Faire un gros score au jeu d'astéroïdes : restez au centre, poussez par petites touches, tirez devant les rochers, un gros à la fois, soucoupes d'abord.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Pour faire un gros score au jeu d'astéroïdes, **restez près du centre** et laissez venir les rochers, poussez par **petites touches** au lieu de maintenir Voler, **visez là où va le rocher** plutôt que là où il est, et **cassez un seul gros rocher à la fois** pour que le ciel ne se remplisse jamais de petits morceaux rapides. Tirez **d'abord sur les soucoupes** : elles ripostent, et la petite vaut 1 000 points.",
  sections: [
    {
      heading: "1. Restez près du centre et ne volez pas vite",
      blocks: [
        {
          type: "p",
          text: "L'endroit le plus sûr du ciel est celui où vous avez le plus de temps pour réagir, et c'est en général près du centre, avec de l'espace tout autour. Les rochers arrivent de partout et passent d'un bord à l'autre : un vaisseau garé près d'un bord peut être touché par quelque chose qu'il n'a pas encore vu.",
        },
        {
          type: "p",
          text: "Le vaisseau garde sa vitesse quand vous lâchez la poussée, et un vaisseau rapide a moins de temps pour esquiver qu'un lent. La plupart des vaisseaux perdus foncent tout droit dans un groupe de rochers. Donnez de **petites touches** pour vous placer, puis tournez et tirez de là. Si vous glissez trop vite, faites demi-tour et donnez une touche dans l'autre sens.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            wrap: true,
            ship: { at: [500, 500], heading: -30 },
            rocks: [
              { at: [760, 300], size: 2, v: [-110, 85], ring: "orange" },
              { at: [180, 230], size: 3, v: [60, -20] },
              { at: [260, 780], size: 1, v: [-80, 40] },
              { at: [820, 790], size: 3, v: [40, 30] },
            ],
            shots: [[560, 465]],
          },
          alt: "Le vaisseau de Hops au centre du ciel. Un rocher moyen en haut à droite est entouré d'orange, sa flèche pointée vers le vaisseau. Les autres rochers s'éloignent.",
          caption:
            "Du centre, on voit tout arriver. Occupez-vous d'abord du rocher entouré : c'est le seul qui vient vers vous.",
        },
      ],
    },
    {
      heading: "2. Visez là où sera le rocher",
      blocks: [
        {
          type: "p",
          text: "Vos tirs sont rapides, mais pas instantanés. Un tir parcourt environ un tiers du ciel en une demi-seconde, et pendant ce temps le rocher continue d'avancer. Contre un rocher qui se déplace sur le côté, visez un peu **devant lui**, sur sa trajectoire, pour que le tir et le rocher arrivent au même endroit. Les petits rochers sont les plus rapides : il faut viser encore plus devant.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [300, 150, 600, 520],
            ship: { at: [500, 600], heading: -57 },
            rocks: [{ at: [750, 300], size: 2, v: [-90, 0], ring: "lime" }],
            lines: [
              [
                [500, 600],
                [696, 300],
              ],
            ],
            shots: [[565, 500]],
          },
          alt: "Le vaisseau tire en haut à droite. Un rocher moyen se déplace vers la gauche ; des pointillés vont du vaisseau jusqu'à un point juste à gauche du rocher, là où le tir le rencontrera.",
          caption:
            "Le rocher va vers la gauche : le vaisseau vise le bout des pointillés, pas le rocher. C'est là qu'ils se rencontrent.",
        },
        {
          type: "p",
          text: "Les rochers proches demandent très peu d'avance, les lointains davantage. En cas de doute, tirez une courte rafale qui balaie la trajectoire du rocher : avec jusqu'à quatre tirs en l'air, l'un d'eux touche en général. Sur GameLake, **Apprends-moi** trace exactement ces pointillés pour vous, du vaisseau au point de rencontre : un bon moyen de prendre le coup de main.",
        },
      ],
    },
    {
      heading: "3. Cassez un seul gros rocher à la fois",
      blocks: [
        {
          type: "p",
          text: "Chaque gros rocher devient deux moyens puis quatre petits, et à chaque étape les morceaux vont plus vite et sont plus durs à toucher. Si vous tirez sur tous les gros rochers d'un coup, le ciel sera vite plein de petits rochers rapides partant dans tous les sens.",
        },
        {
          type: "p",
          text: "Choisissez plutôt un gros rocher, cassez-le et poursuivez ses morceaux avant de toucher au suivant. Le ciel reste lisible, et les gros rochers lents qui dérivent sur les bords sont faciles à surveiller. C'est aussi bon pour le score : chaque petit morceau vaut 100 points, cinq fois un gros rocher.",
        },
        {
          type: "tip",
          text: "Quand il ne reste qu'un ou deux petits rochers, ne vous précipitez pas. Les soucoupes arrivent plus tôt en fin de vague : vérifiez que vous voyez tout le ciel avant de finir la vague.",
        },
      ],
    },
    {
      heading: "4. Les soucoupes d'abord",
      blocks: [
        {
          type: "p",
          text: "Une soucoupe est la seule chose du ciel qui riposte. La grosse tire au hasard, ce qui est dangereux dans un ciel encombré. La petite vous vise, à peine à côté, et vaut **1 000 points**, autant que dix petits rochers. Quand l'une ou l'autre arrive par le côté, tournez-vous et occupez-vous-en avant de revenir aux rochers.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [100, 200, 800, 560],
            ship: { at: [420, 600], heading: -40 },
            saucer: { at: [760, 330], small: true },
            rocks: [{ at: [250, 330], size: 2, v: [70, 40] }],
            lines: [
              [
                [420, 600],
                [745, 330],
              ],
            ],
            arrows: [{ from: [800, 330], to: [880, 360], color: "orange" }],
          },
          alt: "Une petite soucoupe rose à droite qui s'éloigne. Le vaisseau la vise avec des pointillés et laisse de côté, pour l'instant, un rocher moyen.",
          caption:
            "La petite soucoupe vous vise et vaut 1 000 points. Abattez-la avant qu'elle tire encore, puis revenez aux rochers.",
        },
        {
          type: "p",
          text: "Les tirs et les collisions des soucoupes cassent aussi les rochers, mais ces points-là ne sont pas pour vous. Si une soucoupe percute un rocher, elle disparaît, et vos points avec.",
        },
      ],
    },
    {
      heading: "5. Servez-vous des bords",
      blocks: [
        {
          type: "p",
          text: "Puisque le ciel se rejoint d'un bord à l'autre, vos tirs aussi. Un rocher juste derrière le bord gauche peut être touché en tirant vers le bord droit, souvent plus vite que de faire demi-tour. La même astuce vous sauve en cas de danger : sortir par un bord vous emmène de l'autre côté, loin de la foule.",
        },
        {
          type: "p",
          text: "N'oubliez pas que les rochers passent aussi d'un bord à l'autre. Avant de vous installer près d'un bord, jetez un œil au bord opposé : quelque chose est peut-être sur le point d'arriver.",
        },
      ],
    },
    {
      heading: "6. Faites durer chaque vaisseau",
      blocks: [
        {
          type: "ul",
          items: [
            "**Après un crash**, le vaisseau suivant attend que le centre soit dégagé, puis il est intouchable pendant deux secondes environ. Profitez-en pour vous tourner vers le rocher le plus proche, pas pour filer.",
            "**Les vaisseaux bonus** arrivent tous les 10 000 points (5 000 en Facile). Les soucoupes et les petits rochers sont le chemin le plus rapide.",
            "**Comptez vos tirs.** Seuls quatre tirs peuvent être en l'air (cinq en Facile). Si vous arrosez un rocher lointain, il ne vous en restera peut-être aucun pour un rocher proche.",
            "**Percuter un rocher** le casse et vous donne ses points, mais vous coûte un vaisseau. Ça n'en vaut jamais la peine.",
          ],
        },
      ],
    },
    {
      heading: "Entraînez-vous au Quotidien et défiez un ami",
      blocks: [
        {
          type: "p",
          text: "Le **Quotidien** donne à tout le monde les mêmes rochers à chaque vague : c'est une façon équitable de comparer vos scores avec vos amis et de répéter le même début plusieurs fois. En **Course**, vous et un autre joueur jouez la même partie en Moyen pendant trois minutes, et le meilleur score gagne. Un joueur prudent qui garde ses vaisseaux bat souvent celui qui marque vite et s'écrase tôt.",
        },
        {
          type: "p",
          text: "Rochers de l'espace suit les règles du jeu d'arcade de 1979 Asteroids : ces astuces marchent donc dans la plupart des jeux de ce genre. Vous débutez ? Commencez par [comment jouer au jeu d'astéroïdes](/fr/guides/comment-jouer-jeu-asteroides/), puis [jouez à Rochers de l'espace](/fr/jeux/jeu-de-vaisseau-spatial/) en Facile avec Apprends-moi activé.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie au jeu d'astéroïdes ?",
      "Restez près du centre, bougez par petites touches de poussée, visez là où vont les rochers, cassez un seul gros rocher à la fois et tirez sur les soucoupes dès qu'elles apparaissent.",
    ],
    [
      "Faut-il bouger ou rester sur place ?",
      "Restez plutôt sur place et tournez. Voler vite est la cause de crash la plus courante. Ne bougez que pour sortir de la trajectoire d'un rocher ou rejoindre un espace libre, par petites touches.",
    ],
    [
      "Pourquoi suis-je toujours touché par-derrière ?",
      "Les rochers et les tirs des soucoupes passent d'un bord à l'autre. Ce qui sort d'un côté revient de l'autre : restez loin des bords et regardez en face avant de vous installer.",
    ],
    [
      "Quelles cibles rapportent le plus ?",
      "La petite soucoupe (1 000 points), puis la grosse soucoupe (200) et les petits rochers (100). Les rochers moyens valent 50 et les gros 20.",
    ],
    [
      "Comment avoir plus de vies ?",
      "Marquez 10 000 points pour chaque vaisseau bonus (5 000 en Facile). Vous pouvez avoir jusqu'à 9 vaisseaux.",
    ],
  ],
  related: [
    "how-to-play-asteroid-game",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
