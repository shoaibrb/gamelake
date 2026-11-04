import type { TranslatedArticle } from "../types";

/*
 * Numbers and diagrams copied from the English guide (checked there against the game's engine).
 */
const article: TranslatedArticle = {
  source: "how-to-play-dinosaur-game",
  slug: "comment-jouer-au-jeu-du-dinosaure",
  game: "dinorun",
  title: "Comment jouer au jeu du dinosaure : sauter et se baisser",
  seoTitle: "Comment jouer au jeu du dinosaure | GameLake",
  description:
    "Comment marche le jeu du dinosaure : touchez pour sauter, maintenez pour sauter plus haut, glissez vers le bas pour vous baisser. Obstacles, score et fin.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Dans le jeu du dinosaure, votre dino court tout seul et vous ne faites que deux choses : **sauter** (touchez l'écran ou appuyez sur Espace ou ↑) et **vous baisser** (glissez vers le bas ou appuyez sur ↓). Sautez par-dessus tout ce qui est au sol, baissez-vous sous ce qui vole à hauteur de tête, et tenez bon pendant que le jeu accélère. Votre score grandit à chaque mètre parcouru, et la course s'arrête quand vous heurtez quelque chose.",
  sections: [
    {
      heading: "Le but : courir le plus loin possible",
      blocks: [
        {
          type: "p",
          text: "Le jeu du dinosaure est un **jeu de course infinie**. Pas de niveaux ni de ligne d'arrivée : la rive défile sans fin, et la seule question est jusqu'où vous irez. Dans la version de GameLake, le [Jeu du dinosaure](/fr/jeux/jeu-du-dinosaure/) (Dino Run), un adorable dino corail court au bord d'un lac entre roseaux, rochers, rondins et libellules. Il s'inspire du célèbre jeu du dinosaure hors ligne qui apparaît dans les navigateurs quand Internet est coupé, et il se joue de la même façon : tout ce qui suit marche aussi là-bas.",
        },
        {
          type: "p",
          text: "Votre **score**, c'est la distance parcourue en mètres, plus **10 points par baie** ramassée en chemin. Votre meilleur score à chaque niveau est enregistré sur votre appareil.",
        },
      ],
    },
    {
      heading: "Les commandes",
      blocks: [
        {
          type: "table",
          head: ["Pour…", "Sur téléphone ou tablette", "Au clavier"],
          rows: [
            ["Commencer à courir", "Touchez la rive", "Espace"],
            ["Sauter", "Touchez", "Espace, ↑ ou W"],
            ["Sauter plus haut", "Gardez le doigt appuyé", "Maintenez Espace"],
            ["Se baisser", "Glissez vers le bas, ou maintenez le bouton ↓", "Maintenez ↓ ou S"],
            ["Redescendre vite d'un saut", "Glissez vers le bas en l'air", "↓ en l'air"],
            ["Pause", "Le bouton pause", "P ou Échap"],
          ],
          caption: "À la souris, cliquez sur la rive pour sauter.",
        },
        {
          type: "p",
          text: "C'est tout : on ne court ni à gauche ni à droite, et on n'attaque pas. Tout le jeu repose sur le **timing** de ces deux gestes.",
        },
      ],
    },
    {
      heading: "Sauter : touchez pour un petit saut, maintenez pour un grand",
      blocks: [
        {
          type: "p",
          text: "Une **touche** rapide donne un petit saut : le dino reste en l'air un peu plus d'une demi-seconde et monte à environ une fois et demie sa propre hauteur. Ça suffit pour les roseaux, les rochers et les rondins courts.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [20, 330],
            obstacles: [{ kind: "reed", x: 120, n: 2, ring: "lime" }],
            jumps: [{ x: 40, v: 5.6 }],
            ghosts: [
              { x: 40, h: 0, pose: "run" },
              { x: 90, h: 67 },
              { x: 186, h: 62 },
            ],
            dino: { x: 135, h: 87, pose: "air" },
          },
          alt: "La rive vue de côté. Le dino saute un peu avant un groupe de deux roseaux, suit un arc en pointillés au-dessus d'eux et atterrit bien après.",
          caption:
            "Un petit saut au-dessus de deux roseaux. Les pointillés montrent le trajet des pattes du dino, calculé avec la vraie physique de saut du jeu.",
        },
        {
          type: "p",
          text: "**Maintenez** le saut (gardez le doigt sur l'écran ou Espace enfoncé) et le dino continue de monter un instant de plus : un saut maintenu va environ une fois et demie plus haut et reste en l'air environ un tiers plus longtemps. Il le faut pour les **longs rondins** et, plus loin dans la course, pour **deux obstacles rapprochés** à passer d'un seul saut.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [30, 360],
            obstacles: [{ kind: "log", x: 170, w: 92 }],
            jumps: [
              { x: 60, v: 5.6, color: "orange" },
              { x: 60, v: 5.6, hold: 14, color: "lime" },
            ],
            dino: { x: 60, h: 0, pose: "run" },
          },
          alt: "Deux arcs de saut en pointillés partent du même endroit devant un long rondin. L'arc orange, plus bas, retombe sur le bout du rondin ; l'arc vert citron, plus haut, atterrit après.",
          caption:
            "Même point de départ, même vitesse : un petit saut (orange) retombe sur le bout du long rondin, un saut maintenu (vert citron) le passe.",
        },
        {
          type: "tip",
          text: "Le timing compte plus que la hauteur. Sautez **trop tôt** et vous retombez sur l'obstacle ; un saut rapide marche jusqu'au tout dernier moment. Si vous appuyez sur sauter juste avant d'atterrir d'un saut précédent, le dino resaute dès que ses pattes touchent le sol.",
        },
      ],
    },
    {
      heading: "Se baisser : seulement pour les libellules à hauteur de tête",
      blocks: [
        {
          type: "p",
          text: "Après le premier bout de rive, des **libellules** arrivent en flèche, un peu plus vite que le sol ne défile. Elles volent à trois hauteurs, et chacune demande un geste différent :",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 140, y: 6, ring: "lime" }],
                jumps: [{ x: 70, v: 5.6 }],
                dino: { x: 70, h: 0, pose: "run" },
              },
              alt: "Une libellule qui vole juste au-dessus du sol, avec un arc de saut en pointillés au-dessus.",
              caption: "Basse : sautez par-dessus, comme un rocher.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 34, ring: "lime" }],
                dino: { x: 62, h: 0, pose: "duck" },
              },
              alt: "Un dino baissé, avec une libellule qui passe juste au-dessus de son dos.",
              caption: "À hauteur de tête : baissez-vous.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 66 }],
                dino: { x: 62, h: 0, pose: "run" },
              },
              alt: "Un dino debout, avec une libellule qui vole bien au-dessus de sa tête.",
              caption: "Haute : continuez simplement de courir.",
            },
          ],
        },
        {
          type: "p",
          text: "Se baisser en l'air sert aussi : le dino **redescend vite**, donc si vous avez sauté trop tôt, vous pouvez revenir au sol à temps pour l'obstacle suivant.",
        },
      ],
    },
    {
      heading: "Tout ce qu'on croise sur la rive, et quoi faire",
      blocks: [
        {
          type: "table",
          head: ["Obstacle", "À quoi il ressemble", "Que faire"],
          rows: [
            ["Roseaux", "1 à 3 massettes à tête brune", "Touchez pour sauter"],
            ["Rocher", "Une pierre grise, petite ou grosse", "Touchez pour sauter"],
            [
              "Rondin",
              "Un long tronc tombé, parfois avec un champignon",
              "Maintenez pour les longs",
            ],
            [
              "Deux à la suite",
              "Un petit rocher juste derrière autre chose",
              "Un saut maintenu passe les deux",
            ],
            ["Libellule basse", "Elle vole juste au-dessus du sol", "Sautez"],
            ["Libellule à hauteur de tête", "Au niveau de la tête du dino", "Baissez-vous"],
            ["Libellule haute", "Bien au-dessus du dino", "Rien : passez dessous en courant"],
            [
              "Baies",
              "Grappes bleues ou roses, certaines flottent en hauteur",
              "Courez ou sautez dedans : 10 points chacune",
            ],
          ],
        },
      ],
    },
    {
      heading: "Vitesse, nuit… et est-ce que ça finit un jour ?",
      blocks: [
        {
          type: "p",
          text: "La course **accélère** sans arrêt jusqu'à atteindre sa vitesse maximale, au bout d'une minute et demie environ en Moyen. Plus vite, c'est moins de temps pour réagir, mais aussi des sauts plus longs : le timing change donc au fil de la course.",
        },
        {
          type: "p",
          text: "Tous les **700 mètres**, le soir tombe et la rive passe à la nuit pendant un moment, avec des étoiles, la lune et des couleurs plus sombres ; puis le soleil revient. Rien d'autre ne change la nuit, mais c'est un moment classique pour perdre sa concentration.",
        },
        {
          type: "p",
          text: "Et non, le jeu **ne finit jamais** tout seul : le parcours continue à l'infini. Une course ne s'arrête que quand vous heurtez quelque chose (en Facile, vous avez trois cœurs, il faut donc trois chocs).",
        },
      ],
    },
    {
      heading: "Les modes, Apprends-moi et le Look classique",
      blocks: [
        {
          type: "ul",
          items: [
            "**Facile** démarre plus lentement, donne 3 cœurs et retarde l'arrivée des libellules. Idéal pour les enfants et les premières courses.",
            "**Moyen** et **Difficile** arrêtent la course au premier choc ; Difficile est plus rapide dès le départ, avec plus de libellules et des écarts plus serrés.",
            "Le **Quotidien** est le même parcours pour tous les joueurs ce jour-là : vous pouvez comparer vos distances avec vos amis.",
            "La **Course** vous met sur le même parcours qu'un autre joueur, en même temps. Son dino fantôme court à côté de vous, et celui qui va le plus loin gagne.",
            "Avec **Apprends-moi**, Hops la grenouille marque le prochain obstacle et crie « saute » ou « baisse-toi » au bon moment, en expliquant pourquoi. Les courses guidées ne comptent pas pour le record.",
            "Le **Look classique** passe en pixels gris sur fond blanc, comme le jeu hors ligne des navigateurs, avec des couleurs inversées la nuit.",
          ],
        },
        {
          type: "p",
          text: "Prêt à battre votre record ? Lisez nos [astuces pour faire un record au jeu du dinosaure](/fr/guides/jeu-du-dinosaure-astuces-record/), ou [jouez au Jeu du dinosaure](/fr/jeux/jeu-du-dinosaure/) tout de suite.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment jouer au jeu du dinosaure ?",
      "Touchez l'écran ou appuyez sur Espace pour sauter, glissez vers le bas ou appuyez sur ↓ pour vous baisser. Sautez par-dessus tout ce qui est au sol, baissez-vous sous les libellules à hauteur de tête et courez le plus loin possible.",
    ],
    [
      "Comment sauter plus haut au jeu du dinosaure ?",
      "Maintenez le saut au lieu de toucher brièvement : gardez le doigt sur l'écran ou Espace enfoncé. Un saut maintenu va environ une fois et demie plus haut et reste plus longtemps en l'air.",
    ],
    [
      "Le jeu du dinosaure a-t-il une fin ?",
      "Non. C'est un jeu de course infinie : le parcours ne s'arrête jamais. Il accélère jusqu'à une vitesse maximale, et la course se termine quand vous heurtez quelque chose.",
    ],
    [
      "Comment se baisser sur téléphone ?",
      "Glissez vers le bas sur le jeu, ou maintenez le bouton rond ↓ dans le coin en bas. Relâchez pour vous relever.",
    ],
    [
      "Peut-on jouer au jeu du dinosaure sans coupure d'Internet ?",
      "Oui. Le Jeu du dinosaure de GameLake se joue de la même façon dans n'importe quel navigateur, sur téléphone ou ordinateur, quand vous voulez. Il est gratuit, sans téléchargement ni compte.",
    ],
  ],
  related: [
    "dinosaur-game-high-score-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
