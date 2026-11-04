import type { TranslatedArticle } from "../types";

/*
 * Facts and diagrams copied from the English guide (checked there against the game's engine).
 */
const article: TranslatedArticle = {
  source: "dinosaur-game-high-score-tips",
  slug: "jeu-du-dinosaure-astuces-record",
  game: "dinorun",
  title: "Jeu du dinosaure : astuces pour battre votre record",
  seoTitle: "Jeu du dinosaure : astuces pour un record | GameLake",
  description:
    "Battez votre record au jeu du dinosaure : regardez le bord droit, sautez au milieu de la fenêtre, maintenez pour les rondins, baissez-vous au besoin.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Pour faire un record au jeu du dinosaure, **regardez le côté droit de l'écran** plutôt que votre dino, **sautez au milieu de la fenêtre sûre** plutôt qu'au plus tôt, **maintenez le saut** pour les longs rondins et les obstacles par deux, **ne vous baissez que** pour les libellules à hauteur de tête, et **redescendez vite** en appuyant vers le bas en l'air quand vous avez sauté trop tôt. La plupart des courses se terminent sur un saut précipité, pas à cause de la vitesse.",
  sections: [
    {
      heading: "1. Regardez le bord droit, pas le dino",
      blocks: [
        {
          type: "p",
          text: "Votre dino ne bouge jamais à gauche ni à droite : inutile de le regarder. Tout ce qui termine une course arrive par le **bord droit**, et plus tôt vous le voyez, plus vous avez le temps de choisir entre un petit saut, un saut maintenu ou vous baisser. Posez votre regard aux deux tiers de l'écran environ et laissez le dino se débrouiller.",
        },
        {
          type: "p",
          text: "C'est de plus en plus important à mesure que la course accélère. En Moyen, le dino atteint sa vitesse maximale au bout d'une minute et demie environ, et à ce moment-là un obstacle traverse l'écran en bien moins d'une seconde.",
        },
      ],
    },
    {
      heading: "2. Sautez au milieu de la fenêtre",
      blocks: [
        {
          type: "p",
          text: "Chaque obstacle a sa **fenêtre** : un bout de rive devant lui d'où le saut fonctionne. Sautez avant la fenêtre et vous retombez sur l'obstacle ; après, et vous le percutez. La fenêtre est étroite, environ un tiers de seconde pour un petit saut : visez donc son **milieu**, pas son début.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [60, 380],
            obstacles: [{ kind: "reed", x: 300, n: 2, ring: "lime" }],
            ghosts: [
              { x: 100, h: 0, pose: "run" },
              { x: 240, h: 0, pose: "run" },
            ],
            jumps: [
              { x: 100, v: 7 },
              { x: 240, v: 7 },
            ],
            dino: { x: 170, h: 0, pose: "run" },
            arrows: [
              { from: [193, -18], to: [128, -18], color: "orange" },
              { from: [193, -18], to: [258, -18], color: "orange" },
            ],
          },
          alt: "Trois dinos devant deux roseaux. Les arcs de saut en pointillés du dino estompé de gauche et du dino estompé de droite passent tous les deux les roseaux ; le dino plein est à mi-chemin entre eux. Des flèches orange en dessous montrent l'écart entre les deux.",
          caption:
            "À cette vitesse, tout saut entre les deux dinos estompés passe les roseaux : celui de gauche de justesse, celui de droite au dernier moment. Le dino plein, au milieu, est la place confortable.",
        },
        {
          type: "p",
          text: "En règle générale, sautez quand l'obstacle est à **une ou deux longueurs de dino**, et un peu plus loin à mesure que vous allez vite. L'erreur la plus courante est de sauter dès que quelque chose apparaît, ce qui vous fait atterrir pile dessus. Les sauts tardifs pardonnent plus que les sauts précoces : un saut rapide marche presque jusqu'à ce que votre museau touche l'obstacle.",
        },
      ],
    },
    {
      heading: "3. Dans le doute, maintenez le saut",
      blocks: [
        {
          type: "p",
          text: "Un saut maintenu monte plus haut et reste en l'air environ un tiers plus longtemps qu'un petit saut. C'est le bon geste pour les **longs rondins** et pour **deux obstacles rapprochés**, mais il pardonne aussi davantage : dans l'exemple ci-dessus, un saut maintenu passe les roseaux même en partant bien avant le dino de gauche.",
        },
        {
          type: "p",
          text: "Le prix à payer : vous atterrissez plus tard. Quand les obstacles se rapprochent (en Difficile, ou tard dans une course en Moyen), l'habitude de toujours maintenir peut vous faire atterrir juste quand le suivant arrive. Gardez le petit saut pour les roseaux et les rochers, et le saut maintenu pour quand il le faut ou quand vous avez sauté tôt.",
        },
        {
          type: "tip",
          text: "Si vous appuyez sur sauter juste avant d'atterrir, le dino resaute dès que ses pattes touchent le sol. Pas besoin d'attendre d'être au sol pour appuyer.",
        },
      ],
    },
    {
      heading: "4. Ne vous baissez que pour les libellules à hauteur de tête",
      blocks: [
        {
          type: "p",
          text: "Les libellules volent à trois hauteurs. Seule celle du milieu, au niveau de la tête du dino, demande de **se baisser**. Une basse se saute comme un rocher, et une haute passe sans danger au-dessus de vous, tant que vous ne sautez pas dedans.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [40, 300],
            obstacles: [{ kind: "fly", x: 122, y: 66, ring: "orange" }],
            berries: [{ x: 200, y: 78 }],
            jumps: [{ x: 62, v: 7, color: "orange" }],
            dino: { x: 62, h: 0, pose: "run" },
          },
          alt: "Une libellule haute entourée d'orange au-dessus de la rive, avec des baies qui flottent derrière elle. Un arc de saut orange en pointillés part du dino et traverse la libellule.",
          caption:
            "Le piège : des baies qui flottent derrière une libellule haute. Sautez pour les prendre maintenant et vous foncez droit dedans. Sans bouger, elle passe au-dessus de votre tête.",
        },
        {
          type: "p",
          text: "Se baisser en l'air fait **redescendre vite** le dino. Si vous avez sauté trop tôt et voyez arriver l'obstacle suivant, appuyez vers le bas (ou glissez vers le bas) pour revenir plus tôt au sol.",
        },
      ],
    },
    {
      heading: "5. Les baies sont un bonus, pas le but",
      blocks: [
        {
          type: "p",
          text: "Chaque baie rapporte **10 points**, autant que 10 mètres : quelques grappes peuvent bien gonfler votre score. Les baies basses se ramassent juste en courant dedans ; celles qui flottent en hauteur demandent un saut. Prenez-les quand la rive devant est dégagée, et laissez-les quand une libellule est tout près ou qu'un obstacle suit juste derrière. Un saut gourmand coûte bien plus que n'importe quelle baie.",
        },
      ],
    },
    {
      heading: "6. Restez calme la nuit et à pleine vitesse",
      blocks: [
        {
          type: "p",
          text: "Tous les 700 mètres, la rive passe à la nuit pendant un moment. Rien ne change pour les obstacles, mais les nouvelles couleurs sont un moment classique pour perdre sa concentration, surtout en Look classique où le noir et le blanc s'inversent. Attendez-vous-y, et gardez les yeux sur le bord droit.",
        },
        {
          type: "p",
          text: "Une fois la **vitesse maximale** atteinte, la course ne devient plus plus difficile : si vous êtes arrivé jusque-là, il s'agit surtout de garder le même rythme. Respirez, ne vous crispez pas et gardez des touches brèves.",
        },
      ],
    },
    {
      heading: "7. Entraînez-vous malin",
      blocks: [
        {
          type: "ul",
          items: [
            "**Apprends-moi** : Hops entoure le prochain obstacle et crie « saute » ou « baisse-toi » juste à temps, en expliquant pourquoi. Le suivre pendant quelques courses est le moyen le plus rapide d'apprendre le timing. Les courses guidées ne comptent pas pour le record.",
            "**Facile** vous donne trois cœurs : une erreur ne met pas fin à la leçon.",
            "Le **Quotidien** est le même parcours pour tout le monde, toute la journée : jouez-le quelques fois et vous en connaîtrez les pièges.",
            "Une **Course** vous met sur le même parcours qu'un autre joueur, à la même vitesse : celui qui fait le moins d'erreurs gagne.",
          ],
        },
        {
          type: "p",
          text: "Vous découvrez le jeu ? Commencez par [comment jouer au jeu du dinosaure](/fr/guides/comment-jouer-au-jeu-du-dinosaure/), puis [jouez au Jeu du dinosaure](/fr/jeux/jeu-du-dinosaure/) et voyez jusqu'où vous allez.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment faire un gros score au jeu du dinosaure ?",
      "Regardez le côté droit de l'écran, sautez au milieu de la fenêtre sûre plutôt qu'au plus tôt, maintenez le saut pour les longs rondins et les obstacles par deux, ne vous baissez que pour les libellules à hauteur de tête, et appuyez vers le bas en l'air pour redescendre quand vous avez sauté trop tôt.",
    ],
    [
      "Qu'est-ce qu'un bon score au jeu du dinosaure ?",
      "Dans le Jeu du dinosaure de GameLake, 200 mètres en Moyen donnent votre première étoile, 500 mètres deux étoiles et 1 000 mètres trois. En Facile, les étoiles arrivent à 150, 400 et 800 mètres.",
    ],
    [
      "Pourquoi est-ce que je m'écrase toujours en sautant ?",
      "En général parce que vous sautez trop tôt et retombez sur l'obstacle. Attendez qu'il soit à une ou deux longueurs de dino. Pour les longs rondins, maintenez le saut pour qu'il dure plus longtemps.",
    ],
    [
      "Le jeu du dinosaure accélère-t-il sans fin ?",
      "Seulement jusqu'à une vitesse maximale. En Moyen, le dino l'atteint au bout d'une minute et demie environ ; ensuite, la vitesse ne bouge plus.",
    ],
    [
      "Existe-t-il des triches pour le jeu du dinosaure ?",
      "Pas sur GameLake : les scores sont enregistrés pendant la partie, et les courses en ligne rejouent chaque saut sur le serveur pour vérifier la distance. Le raccourci honnête, c'est Apprends-moi, qui vous montre exactement quand sauter et quand vous baisser.",
    ],
  ],
  related: [
    "how-to-play-dinosaur-game",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
