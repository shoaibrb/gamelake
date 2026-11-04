import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-asteroid-game",
  slug: "comment-jouer-jeu-asteroides",
  game: "spacerocks",
  title: "Comment jouer au jeu d'astéroïdes : règles et commandes",
  seoTitle: "Jeu d'astéroïdes : règles et commandes | GameLake",
  description:
    "Les règles du jeu d'astéroïdes simplement : tourner, voler, tirer, rochers en trois tailles, bords qui se rejoignent, soucoupes, vagues et vaisseaux bonus.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Dans un jeu d'astéroïdes, vous pilotez un petit vaisseau qui peut **tourner, avancer et tirer**, et vous cassez les rochers qui dérivent à l'écran. Chaque tir coupe un rocher en deux : **gros → moyen → petit**, et les petits s'émiettent pour de bon. Cassez tous les rochers pour finir la vague, méfiez-vous des soucoupes qui ripostent et n'oubliez pas que tout **passe d'un bord à l'autre**. La partie se termine quand votre dernier vaisseau est touché.",
  sections: [
    {
      heading: "Le but du jeu",
      blocks: [
        {
          type: "p",
          text: "Vous marquez des points en cassant des rochers et en abattant des soucoupes, et vous essayez de survivre le plus longtemps possible. Il n'y a pas de dernier niveau : chaque vague apporte plus de rochers, un peu plus rapides, jusqu'à ce qu'un rocher ou une soucoupe finisse par vous avoir. Le score est ce qu'il faut battre : votre record, celui d'un ami ou celui du Quotidien.",
        },
        {
          type: "p",
          text: "Sur GameLake, le jeu s'appelle [Rochers de l'espace](/fr/jeux/jeu-de-vaisseau-spatial/). Hops la grenouille pilote un vaisseau nénuphar dans un ciel étoilé, les rochers sont de gentils blocs lavande, gris et sable, et les soucoupes ont de petits visages souriants. Les règles sont celles du classique d'arcade.",
        },
      ],
    },
    {
      heading: "Les commandes : tourner, voler et tirer",
      blocks: [
        {
          type: "p",
          text: "Votre vaisseau ne sait faire que trois choses, et tout le reste vient de leur combinaison :",
        },
        {
          type: "table",
          head: ["Action", "Clavier", "Mobile : Manette", "Mobile : Viser"],
          rows: [
            [
              "Tourner",
              "← → ou A D",
              "Boutons ↺ et ↻",
              "Touchez le ciel : le vaisseau se tourne vers votre doigt",
            ],
            ["Avancer", "↑ ou W", "Bouton ▲", "Maintenez le bouton Voler"],
            [
              "Tirer",
              "Espace (maintenez pour tirer en continu)",
              "Bouton Tirer",
              "Tire tout seul tant que vous touchez le ciel",
            ],
            ["Pause", "P ou Échap", "❚❚ sous le ciel", "❚❚ sous le ciel"],
          ],
        },
        {
          type: "p",
          text: "Sur mobile, choisissez Viser ou Manette sous le ciel. Facile démarre en Viser, les autres modes en Manette, et le jeu retient votre choix.",
        },
        {
          type: "p",
          text: "Le vaisseau fait un tour complet en une seconde et demie environ : il est donc plus rapide de se tourner vers un rocher que de voler autour. En maintenant Tirer, vous tirez en continu, six ou sept tirs par seconde, mais **quatre de vos tirs** seulement peuvent être à l'écran en même temps (cinq en Facile). Chaque tir parcourt un peu plus de la moitié du ciel avant de s'éteindre.",
        },
      ],
    },
    {
      heading: "L'inertie : le vaisseau continue de glisser",
      blocks: [
        {
          type: "p",
          text: "Il n'y a pas de frein. Quand vous lâchez Voler, le vaisseau continue de glisser dans la même direction et ne ralentit que doucement, comme dans l'espace. Pour vous arrêter, faites demi-tour et donnez une courte poussée. Pour changer de direction, tournez d'abord, puis volez : la nouvelle poussée s'ajoute à l'ancien mouvement.",
        },
        {
          type: "tip",
          text: "De petites pressions sur Voler se contrôlent bien mieux qu'un appui continu. Un vaisseau trop rapide, c'est la façon la plus courante de perdre une vie.",
        },
      ],
    },
    {
      heading: "Les bords : il n'y a pas de murs",
      blocks: [
        {
          type: "p",
          text: "Le ciel n'a pas de bord. Sortez par la droite et vous réapparaissez à gauche, à la même hauteur ; sortez par le haut et vous revenez par le bas. Les rochers, les soucoupes et vos tirs font pareil : un rocher peut donc vous toucher par-derrière après avoir franchi un bord, et un tir parti d'un côté peut toucher quelque chose de l'autre.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            wrap: true,
            ship: { at: [880, 480], heading: 0 },
            arrows: [
              { from: [930, 480], to: [995, 480] },
              { from: [5, 480], to: [110, 480] },
            ],
            shots: [[60, 300]],
            rocks: [
              { at: [130, 300], size: 2, ring: "lime" },
              { at: [520, 160], size: 3 },
              { at: [470, 800], size: 1, v: [-90, 50] },
            ],
            lines: [
              [
                [900, 300],
                [998, 300],
              ],
              [
                [2, 300],
                [50, 300],
              ],
            ],
          },
          alt: "Le ciel nocturne avec une bordure en pointillés. Le vaisseau de Hops est près du bord droit, tourné vers la droite ; une flèche sort par le bord droit et une autre entre par la gauche à la même hauteur. Un tir sorti par la droite va toucher un rocher moyen près du bord gauche.",
          caption:
            "Sortez par un bord et vous revenez par le bord opposé. Les tirs aussi : le rocher de gauche peut être touché depuis la droite.",
        },
      ],
    },
    {
      heading: "Les rochers se brisent : gros, moyen, petit",
      blocks: [
        {
          type: "p",
          text: "Chaque rocher touché se brise. Un **gros** rocher se coupe en deux **moyens**, un moyen en deux **petits**, et un petit s'émiette tout simplement. Les morceaux partent dans de nouvelles directions, et les plus petits vont plus vite : un ciel qui commençait avec quatre rochers lents peut vite en compter une douzaine de rapides.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [0, 0, 1000, 420],
            rocks: [
              { at: [150, 190], size: 3, label: "20" },
              { at: [470, 110], size: 2, v: [70, -30] },
              { at: [470, 270], size: 2, label: "50", v: [60, 40] },
              { at: [790, 70], size: 1 },
              { at: [880, 150], size: 1 },
              { at: [790, 250], size: 1 },
              { at: [880, 330], size: 1, label: "100" },
            ],
            arrows: [
              { from: [250, 190], to: [380, 190], color: "cream" },
              { from: [560, 190], to: [700, 190], color: "cream" },
            ],
          },
          alt: "Un gros rocher lavande qui vaut 20 points, une flèche vers deux rochers gris moyens à 50, puis une flèche vers quatre petits rochers sable à 100.",
          caption:
            "Un gros rocher devient deux moyens, puis quatre petits : 20 + 2 × 50 + 4 × 100 = 520 points en tout.",
        },
        {
          type: "table",
          head: ["Cible", "Points", "Ce qui se passe"],
          rows: [
            ["Gros rocher", "20", "Se coupe en 2 rochers moyens"],
            ["Rocher moyen", "50", "Se coupe en 2 petits rochers"],
            ["Petit rocher", "100", "S'émiette pour de bon"],
            ["Grosse soucoupe", "200", "Disparaît"],
            ["Petite soucoupe", "1 000", "Disparaît"],
          ],
        },
        {
          type: "p",
          text: "Les points sont les mêmes dans tous les modes. Percuter un rocher le casse aussi et vous rapporte ses points, mais vous coûte un vaisseau.",
        },
      ],
    },
    {
      heading: "Les soucoupes",
      blocks: [
        {
          type: "p",
          text: "De temps en temps, une soucoupe entre par la gauche ou par la droite, ondule de haut en bas et repart par l'autre côté si vous ne l'avez pas eue. La **grosse soucoupe** tire au hasard. La **petite soucoupe** vaut cinq fois plus, car elle vise votre vaisseau, à peine à côté. En Moyen, la petite soucoupe arrive à partir de la vague 3, en Difficile dès la vague 2, et jamais en Facile.",
        },
        {
          type: "p",
          text: "Les tirs des soucoupes cassent les rochers qu'ils touchent, et une soucoupe qui percute un rocher est détruite avec lui, mais rien de tout cela ne vous rapporte de points. Les soucoupes arrivent aussi plus tôt quand il ne reste que quelques rochers : impossible de faire durer une vague indéfiniment.",
        },
      ],
    },
    {
      heading: "Vagues, vies et vaisseaux bonus",
      blocks: [
        {
          type: "ul",
          items: [
            "**Vagues** : en Moyen, la vague 1 commence avec 4 gros rochers (3 en Facile, 5 en Difficile) qui arrivent des bords. Chaque nouvelle vague en ajoute deux, jusqu'à 9 (7 en Facile, 10 en Difficile), et les rochers vont un peu plus vite à chaque vague.",
            "**Finir une vague** : cassez tous les rochers. Après une courte pause, la vague suivante arrive. Votre vaisseau garde sa place et sa vitesse.",
            "**Vaisseaux** : vous en avez 3 au départ (5 en Facile). Quand vous êtes touché, le vaisseau suivant apparaît au centre dès qu'aucun rocher n'est trop près, et il est intouchable pendant deux secondes environ.",
            "**Vaisseaux bonus** : un tous les 10 000 points (tous les 5 000 en Facile), jusqu'à 9 à la fois.",
            "**Fin de partie** : quand votre dernier vaisseau est touché. Finir 1, 3 ou 5 vagues rapporte une, deux ou trois étoiles.",
          ],
        },
      ],
    },
    {
      heading: "Les modes : Facile, Moyen, Difficile, Quotidien et Course",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Ce qui change"],
          rows: [
            [
              "Facile",
              "5 vaisseaux, des rochers plus lents, seulement de grosses soucoupes calmes, une zone d'impact plus petite et une protection plus longue pour chaque nouveau vaisseau",
            ],
            [
              "Moyen",
              "Le vrai esprit arcade : 3 vaisseaux, 4 gros rochers au départ, petites soucoupes dès la vague 3",
            ],
            [
              "Difficile",
              "Des rochers plus rapides, 5 gros rochers au départ, petites soucoupes très précises dès la vague 2",
            ],
            [
              "Quotidien",
              "Les règles du Moyen, avec les mêmes rochers à chaque vague pour tout le monde aujourd'hui",
            ],
            [
              "Course",
              "Affrontez quelqu'un en ligne : la même partie en Moyen pour vous deux, le meilleur score après 3 minutes gagne",
            ],
          ],
        },
        {
          type: "p",
          text: "En course, le serveur de la table rejoue chacun de vos gestes pour vérifier votre score : les scores affichés sont donc bien réels. Si vous perdez votre dernier vaisseau tôt, votre score compte quand même, et l'autre joueur continue jusqu'à la fin du chrono.",
        },
      ],
    },
    {
      heading: "Look classique et Apprends-moi",
      blocks: [
        {
          type: "p",
          text: "Rochers de l'espace est la version GameLake du classique d'arcade de 1979, Asteroids. Activez le **Look classique** sous le jeu pour remplacer le lac nocturne par des traits blancs lumineux sur écran noir, avec un score en style vectoriel dans le coin, comme sur un vieux moniteur vectoriel. Les règles ne changent pas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            classic: true,
            window: [150, 150, 700, 500],
            ship: { at: [500, 420], heading: -60, thrust: true },
            rocks: [
              { at: [300, 260], size: 3 },
              { at: [700, 300], size: 2 },
              { at: [640, 560], size: 1 },
            ],
            shots: [
              [545, 340],
              [575, 290],
            ],
            saucer: { at: [380, 560] },
          },
          alt: "Le Look classique : des rochers en contour blanc, un vaisseau triangulaire avec une petite flamme, deux tirs carrés et une soucoupe en contour sur fond noir.",
          caption: "Look classique : le même jeu, dessiné en traits vectoriels lumineux.",
        },
        {
          type: "p",
          text: "Activez **Apprends-moi** et le jeu ralentit un peu pendant que Hops vous guide : il entoure le rocher qui va vous atteindre, trace des pointillés jusqu'à l'endroit où votre tir le rencontrera et vous prévient quand vous volez trop vite. Les parties guidées sont de l'entraînement : elles ne comptent pas comme record. Pour aller plus loin que les règles, lisez [nos astuces pour un gros score](/fr/guides/astuces-jeu-asteroides/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment joue-t-on au jeu d'astéroïdes ?",
      "Tournez votre vaisseau, avancez et tirez sur les rochers. Chaque tir coupe un rocher (un gros en deux moyens, un moyen en deux petits, les petits s'émiettent). Cassez tous les rochers pour finir la vague, évitez les soucoupes et leurs tirs, et continuez jusqu'à ce que votre dernier vaisseau soit touché.",
    ],
    [
      "Quelles sont les commandes sur ordinateur ?",
      "Les flèches gauche et droite (ou A et D) pour tourner, la flèche du haut (ou W) pour avancer, Espace pour tirer et P pour la pause.",
    ],
    [
      "Peut-on y jouer sur mobile ?",
      "Oui. Choisissez Viser pour toucher le ciel là où vous voulez tirer (le vaisseau se tourne et tire tout seul, et un bouton Voler vous fait avancer), ou Manette pour avoir les boutons tourner et voler à gauche et un bouton Tirer à droite.",
    ],
    [
      "Combien de points valent les rochers ?",
      "Les gros 20, les moyens 50 et les petits 100. Une grosse soucoupe vaut 200 et une petite 1 000. Un gros rocher cassé jusqu'au bout rapporte 520 points.",
    ],
    [
      "Comment gagner des vies en plus ?",
      "Vous gagnez un vaisseau tous les 10 000 points (tous les 5 000 en Facile), jusqu'à 9 vaisseaux à la fois.",
    ],
    [
      "Y a-t-il un bouton hyperespace ?",
      "Non. Rochers de l'espace s'en tient à tourner, voler et tirer. Un nouveau vaisseau est intouchable pendant deux secondes environ, et Facile vous donne plutôt une zone d'impact plus petite et plus de vaisseaux.",
    ],
  ],
  related: [
    "asteroid-game-tips",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
