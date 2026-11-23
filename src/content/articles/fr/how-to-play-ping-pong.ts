import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-ping-pong",
  slug: "regles-du-ping-pong",
  game: "tabletennis",
  title: "Règles du ping-pong : points, service et comment jouer",
  seoTitle: "Règles du ping-pong : points et service | GameLake",
  description:
    "Les règles du ping-pong : les bases, le compte des points en 11, qui sert et quand, comment servir dans les règles, et comment se joue le jeu en ligne.",
  published: "2026-11-01",
  updated: "2026-11-13",
  answer:
    "Au ping-pong, deux joueurs se renvoient une balle légère par-dessus un filet avec des raquettes. Vous gagnez le point quand l'adversaire rate la balle, l'envoie dans le filet ou hors de la table. Une manche se joue en **11 points, avec deux points d'écart** ; le service passe à l'autre joueur **tous les deux points**, puis à chaque point dès que le score atteint 10–10.",
  sections: [
    {
      heading: "Le matériel et le but du jeu",
      blocks: [
        {
          type: "p",
          text: "Le ping-pong (le sport officiel s'appelle le tennis de table) se joue sur une table partagée en deux par un filet bas. Chaque joueur a une raquette, et il n'y a qu'une petite balle légère. Le but est simple : renvoyer la balle sur la moitié de l'adversaire jusqu'à ce qu'il ne puisse plus la renvoyer.",
        },
        {
          type: "p",
          text: "Vous voulez juste des échanges rapides, sans règles à apprendre ? Jouez à [Ping-pong](/fr/jeux/jeu-de-ping-pong/), notre jeu d'arcade : faites glisser votre raquette, ouvrez l'angle avec le bord et affrontez Hops, un ami sur le même appareil ou quelqu'un en ligne.",
        },
        {
          type: "p",
          text: "Une table réglementaire mesure 2,74 m de long et 1,525 m de large (9 pieds sur 5), le filet fait 15,25 cm (6 pouces) de haut et la balle 40 mm de diamètre. Rien de tout ça n'est nécessaire pour une partie entre amis sur la table de la cuisine, et pas besoin de table du tout pour s'entraîner : le [jeu de tennis de table de GameLake](/fr/jeux/tennis-de-table/) marche sur téléphone ou ordinateur.",
        },
      ],
    },
    {
      heading: "Les règles de base",
      blocks: [
        {
          type: "ol",
          items: [
            "Le serveur commence chaque point. La balle doit rebondir une fois du côté du serveur, passer le filet et rebondir du côté du receveur.",
            "Après le service, chaque joueur doit laisser la balle rebondir **une fois** de son côté, puis la renvoyer pour qu'elle tombe de l'autre côté. Interdit de la reprendre de volée (avant le rebond).",
            "Vous gagnez le point si l'adversaire rate la balle, la laisse rebondir deux fois, l'envoie dans le filet ou la frappe sans qu'elle tombe sur votre moitié.",
            "Une balle qui touche le haut du filet pendant un échange et retombe de l'autre côté est bonne. On continue.",
            "Si un service touche le filet puis retombe correctement, c'est un **let** : personne ne marque et le serveur ressert.",
            "Interdit de toucher la table avec la main libre ou de la déplacer pendant un point.",
          ],
        },
        {
          type: "tip",
          text: "Le jeu de GameLake suit lui aussi ces règles : la balle doit rebondir de l'autre côté, une frappe dans le filet ou hors de la table fait perdre le point, tout comme deux rebonds de votre côté. Seul Ping-pong, notre jeu d'arcade à part, garde la version arcade plus simple, où la balle arrive directement sur vous et où l'on marque quand elle passe l'autre raquette.",
        },
      ],
    },
    {
      heading: "Comment compter les points",
      blocks: [
        {
          type: "p",
          text: "Chaque échange rapporte un point, quel que soit le serveur. Le premier joueur à **11 points** gagne la manche, mais seulement avec **deux points d'écart**. À 10–10, le jeu continue jusqu'à ce que quelqu'un ait deux points d'avance : une manche peut donc finir 12–10, 13–11 ou même plus tard.",
        },
        {
          type: "table",
          head: ["Score", "Ce qui se passe"],
          rows: [
            ["11–9", "Manche terminée : 11 points avec deux points d'écart."],
            ["11–10", "Pas encore fini : l'écart n'est que d'un point."],
            ["10–10", "Égalité : le premier à prendre deux points d'avance gagne."],
            ["12–10", "Manche terminée après l'égalité."],
          ],
          caption: "Quand se termine une manche de ping-pong.",
        },
        {
          type: "p",
          text: "En compétition, les matchs se jouent au meilleur des trois, cinq ou sept manches. Les anciennes règles faisaient jouer les manches en 21 points avec cinq services chacun ; les règles internationales sont passées à 11 points en 2001, et c'est ce que presque tout le monde joue aujourd'hui, GameLake compris.",
        },
      ],
    },
    {
      heading: "Qui sert, et quand",
      blocks: [
        {
          type: "p",
          text: "Les joueurs servent à tour de rôle **deux points chacun**. Tous les deux points, le service passe à l'autre joueur, peu importe qui les a gagnés. Dès que le score atteint **10–10**, le service change après **chaque** point, pour que personne n'ait deux services de suite quand tout se joue sur le fil.",
        },
        {
          type: "table",
          head: ["Points", "Qui sert"],
          rows: [
            ["1er et 2e", "Joueur A"],
            ["3e et 4e", "Joueur B"],
            ["5e et 6e", "Joueur A"],
            ["… et ainsi de suite …", "deux services chacun"],
            ["À partir de 10–10", "un service chacun, en alternance"],
          ],
          caption: "L'ordre des services dans une manche où le joueur A sert en premier.",
        },
        {
          type: "p",
          text: "Le joueur qui a reçu en premier dans une manche sert en premier dans la suivante. Sur GameLake, la même règle des deux services chacun, avec un service chacun à partir de 10–10, est intégrée.",
        },
      ],
    },
    {
      heading: "Comment servir dans les règles",
      blocks: [
        {
          type: "ol",
          items: [
            "Placez-vous derrière votre bout de table. Tenez la balle immobile sur votre **paume ouverte et à plat**, au-dessus du niveau de la table.",
            "Lancez-la **verticalement à au moins 16 cm** de haut, sans lui donner d'effet avec les doigts.",
            "Frappez-la quand elle redescend, depuis l'arrière de votre ligne de fond, pour qu'elle rebondisse **une fois de votre côté** puis une fois du côté adverse.",
            "Laissez la balle visible pour l'adversaire tout le temps ; ne la cachez pas derrière votre corps ou votre bras.",
          ],
        },
        {
          type: "p",
          text: "En simple, vous pouvez servir de n'importe où vers n'importe où sur la table. En double, le service doit partir en diagonale, de votre moitié droite vers la moitié droite de l'adversaire : c'est à ça que sert la ligne centrale.",
        },
        {
          type: "tip",
          text: "Les débutants perdent la plupart de leurs services en lançant la balle et en frappant fort. Un service doux et bas qui rebondit près du filet est plus dur à attaquer qu'un service rapide.",
        },
      ],
    },
    {
      heading: "Comment se joue la version GameLake",
      blocks: [
        {
          type: "p",
          text: "Sur GameLake, le ping-pong se joue pour de vrai, dans un club néon vu en 3D depuis derrière votre raquette. Vous déplacez la raquette en largeur, mais aussi vers l'avant et vers l'arrière (sur téléphone, glissez vers le haut pour avancer et vers le bas pour reculer ; sur ordinateur, la souris ou les flèches), et elle frappe la balle là où elle la rencontre après le rebond : vous pouvez donc avancer pour la prendre tôt. La balle a de la hauteur, rebondit sur la table, peut toucher le filet ou sortir, et deux rebonds de votre côté font perdre le point. En 11 points, avec 2 points d'écart, le service changeant tous les deux points.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            zones: true,
            rival: null,
            maxWidth: 360,
          },
          alt: "La vue 3D du jeu depuis derrière votre raquette rouge : cinq tirs en pointillés en partent. Celui du milieu (vert citron) tombe au milieu du camp adverse, deux (cyan) tombent plus près des côtés et les deux plus extérieurs (orange) tombent au-delà des lignes de côté, marqués d'un ✕. Des anneaux marquent l'endroit où chacun tombe.",
          caption:
            "Tracé avec la physique du jeu : le centre de la raquette donne un renvoi sûr ; plus la balle la touche loin du centre, plus elle part large, et l'extrême bord lui fait rater la table.",
        },
        {
          type: "ul",
          items: [
            "**Raquette** : le centre de la raquette donne un renvoi sûr ; le bord envoie la balle large et peut lui faire rater la table.",
            "**Effet** : poussez la raquette vers l'avant dans la balle en frappant pour un lift, plus rapide, plus bas et plus long ; tirez-la vers l'arrière pour un coupé, plus lent, plus haut et plus court. Bouger la raquette sur le côté en frappant fait tourner la balle.",
            "**Smash** : glissez en diagonale (vers l'avant et d'un côté) en frappant et vous smashez. Vos renvois dans un échange remplissent aussi une jauge de puissance : quand elle est pleine, touchez SMASH (ou appuyez sur S) et votre prochaine frappe est un smash rapide et long.",
            "**Modes** : la Tournée, une échelle d'adversaires au style bien à eux avec un boss tous les 5 matchs ; Facile, Moyen ou Difficile contre Hops.",
          ],
        },
        {
          type: "p",
          text: "Vous débutez ? Activez **Apprends-moi** : Hops montre où la balle va rebondir et un anneau lumineux où placer la raquette, et explique le centre sûr, le bord et les effets. Pour gagner plus de points, lisez nos [astuces de ping-pong](/fr/guides/astuces-ping-pong/).",
        },
        {
          type: "p",
          text: "Envie de plus rapide ? [Ping-pong](/fr/jeux/jeu-de-ping-pong/) est la version arcade : pas de rebonds à compter, seulement des échanges rapides vus du dessus. Affrontez Hops en Facile, Moyen ou Difficile, ou jouez à deux.",
        },
      ],
    },
  ],
  faq: [
    [
      "En combien de points se joue une manche de ping-pong ?",
      "Une manche se joue en 11 points, avec deux points d'écart. À 10–10, la manche continue jusqu'à ce qu'un joueur mène de deux points.",
    ],
    [
      "Tous les combien change-t-on de service au ping-pong ?",
      "Tous les deux points. À partir de 10–10, le service change après chaque point.",
    ],
    [
      "Faut-il deux points d'écart pour gagner au ping-pong ?",
      "Oui. Il faut au moins 11 points et deux points d'avance : une manche peut donc finir 11–9, 12–10, 13–11, etc.",
    ],
    [
      "La balle peut-elle toucher le filet au ping-pong ?",
      "Pendant un échange, oui : si elle touche le filet et retombe de l'autre côté, le jeu continue. Au service, une balle qui touche le filet et retombe correctement est un let : on ressert.",
    ],
    [
      "Peut-on jouer au ping-pong en ligne avec un ami ?",
      "Oui. Sur GameLake, choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. Les parties en ligne utilisent la version arcade du jeu : vous jouez en même temps, chacun sur votre écran, et la table arbitre chaque frappe.",
    ],
  ],
  related: [
    "ping-pong-tips",
    "ping-pong-vs-table-tennis",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
