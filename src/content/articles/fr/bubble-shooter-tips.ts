import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "astuces-bubble-shooter",
  game: "bubbleshooter",
  title: "Astuces Bubble Shooter : comment réussir chaque niveau",
  seoTitle: "Astuces Bubble Shooter : réussir chaque niveau | GameLake",
  description:
    "Réussissez Bubble Shooter en moins de tirs : faites tomber les grappes, rebondissez, libérez les lanternes, utilisez bulles spéciales et bonus.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "Pour réussir un niveau de Bubble Shooter, **visez les bulles qui retiennent de grosses grappes** : éclatez-les et tout ce qui pend en dessous tombe d'un coup, pour bien plus de points. **Rebondissez sur les bords** pour atteindre les trous inaccessibles en ligne droite, **échangez** quand la couleur en cours ne va nulle part et **jouez pour l'objectif du niveau**, car chaque niveau vous donne un nombre de tirs limité.",
  sections: [
    {
      heading: "Comment se déroule un niveau",
      blocks: [
        {
          type: "p",
          text: "Vous visez avec le lanceur en bas et tirez une bulle à la fois. Elle se colle là où elle touche une autre bulle ou le plafond. Si elle rejoint un groupe d'**au moins trois bulles de la même couleur**, tout le groupe éclate, et les bulles qui ne sont plus reliées au plafond tombent dans les poches à points du bas. Chaque niveau a un objectif (vider le plateau, libérer les lanternes prisonnières, faire tomber un certain nombre de bulles ou atteindre un score) et un nombre fixe de tirs, affiché en haut à droite. Si vos tirs s'épuisent ou si une bulle franchit la ligne du bas, vous recommencez le niveau.",
        },
        {
          type: "p",
          text: "Sur GameLake, chaque couleur a aussi son propre symbole (cœur, étoile, feuille, goutte, lune et fleur) : vous pouvez associer par forme autant que par couleur.",
        },
      ],
    },
    {
      heading: "1. Faites tomber des grappes au lieu de seulement éclater",
      blocks: [
        {
          type: "p",
          text: "Éclater trois bulles en enlève trois. Éclater les trois auxquelles **pend** une grappe entière peut en enlever quinze. Avant chaque tir, cherchez les petits groupes d'une couleur près du haut dont dépend tout ce qui se trouve en dessous. Ce sont vos meilleures cibles, même si un groupe plus gros de la même couleur est plus facile à toucher plus bas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "aab..dd..",
              "ab...bff",
              "cc...eecc",
              "d....ab.",
              "......a..",
            ],
            shooter: "d",
            next: "e",
            target: "0,4",
            pop: ["0,4", "0,5", "0,6"],
            fall: [
              "1,5",
              "1,6",
              "1,7",
              "2,5",
              "2,6",
              "2,7",
              "2,8",
              "3,5",
              "3,6",
              "4,6",
            ],
          },
          alt: "Un plateau de Bubble Shooter. Une bulle bleue est tirée tout droit vers le plafond, à côté de deux bulles bleues. Une grappe de dix bulles d'autres couleurs pend à ces deux bleues, sur la droite.",
          caption:
            "Tirez la bleue tout droit à côté des deux bleues du plafond. Trois éclatent (vert citron) et les dix bulles qui y pendaient (orange) tombent.",
        },
        {
          type: "p",
          text: "Et ça rapporte plus. Sur GameLake, chaque bulle éclatée vaut 50 points, alors que chaque bulle qui tombe vaut 80 **plus** la poche où elle atterrit (de 100 à 500). Le tir ci-dessus rapporte au moins 150 pour les éclatements et 1 800 pour les dix bulles qui tombent ; éclater trois bulles isolées ailleurs en rapporterait 150.",
        },
      ],
    },
    {
      heading: "2. Les tirs en rebond sur les bords",
      blocks: [
        {
          type: "p",
          text: "Les bords sont vos meilleurs alliés. Une bulle qui rebondit arrive en biais : elle peut atteindre des trous cachés derrière d'autres bulles ou sous un surplomb. La ligne de visée montre le rebond : en Facile, elle va jusqu'au point où la bulle se colle, alors qu'en Moyen et en Difficile elle est plus courte et c'est à vous d'estimer le reste.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "bbcceeddf",
              "bcceedfd",
              "baaedeff.",
              "..dfeb..",
              "..edfe...",
              "..ce.d..",
            ],
            shooter: "a",
            next: "c",
            target: "3,1",
            bounce: "left",
            pop: ["2,1", "2,2", "3,1"],
          },
          alt: "Une bulle rose rebondit sur le bord gauche et monte dans un petit trou sous deux bulles roses, sur la gauche. Un tir direct vers ce trou heurterait les bulles qui pendent au milieu.",
          caption:
            "Le trou sous les deux roses est caché derrière les bulles du milieu. En rebondissant sur le bord gauche, la rose s'y glisse et trois éclatent.",
        },
        {
          type: "tip",
          text: "Plus votre cible est proche du bord, plus le rebond doit se faire haut sur le bord. Pour une cible plus au centre, rebondissez plus bas. Sur téléphone, faites glisser votre pouce sur la bande du bas pour ajuster l'angle sans cacher la ligne de visée.",
        },
      ],
    },
    {
      heading: "3. Échangez et prévoyez deux bulles à l'avance",
      blocks: [
        {
          type: "p",
          text: "Vous voyez toujours la bulle suivante à côté du lanceur. Touchez le lanceur (ou appuyez sur S) pour tirer celle-là d'abord. Avant de tirer, regardez les deux : si la couleur en cours n'a pas de bonne place mais que la suivante en a une, échangez. Si les deux conviennent, jouez celle qui prépare l'autre, par exemple en posant une bleue maintenant pour que la prochaine bleue fasse éclater un groupe.",
        },
      ],
    },
    {
      heading: "4. Jouez pour l'objectif",
      blocks: [
        {
          type: "ul",
          items: [
            "**Libérez les lanternes :** une bulle de lanterne ne s'associe jamais à une couleur, elle n'est donc libérée qu'en tombant. Repérez les bulles qui la relient au plafond et coupez-les. Les lanternes sont souvent en haut : un rebond jusqu'à la rangée du haut est souvent le chemin le plus rapide.",
            "**Décrochez des bulles :** seules les bulles qui tombent comptent, pas celles qui éclatent. Laissez de côté les éclatements faciles et visez les liens qui retiennent de grosses grappes.",
            "**Marquez des points :** faites tomber les grappes au-dessus de la poche du milieu et gardez le combo. Chaque tir restant une fois le score atteint rapporte 150 de plus.",
            "**Videz le plateau :** finissez les couleurs. Une fois la dernière bulle d'une couleur partie, elle ne sort plus dans le lanceur.",
          ],
        },
      ],
    },
    {
      heading: "5. Mettez les bulles spéciales de votre côté",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bombe :** elle explose quand votre tir la touche ou qu'une bulle voisine éclate, et nettoie deux anneaux autour d'elle. Faites-la sauter là où elle détache aussi une grappe, et vous empochez la chute en plus.",
            "**Arc-en-ciel :** elle rejoint n'importe quelle couleur, c'est donc un trio gratuit pour ce que vous avez dans le lanceur. Gardez-la pour une couleur qui n'a pas d'autre place.",
            "**Étoile :** touchez-la avec la couleur la plus présente sur le plateau, et toutes les bulles de cette couleur éclatent d'un coup.",
            "**Glace :** une bulle gelée ne s'associe pas tant qu'une bulle voisine n'a pas éclaté. Dégelez-la d'abord, ou considérez-la comme un mur pour l'instant.",
            "**Enchaînée :** elle tient bon même quand vous la détachez. Faites éclater une voisine pour briser la chaîne avant de compter sur une grosse chute en dessous.",
          ],
        },
      ],
    },
    {
      heading: "6. Gardez les bonus pour les niveaux difficiles",
      blocks: [
        {
          type: "p",
          text: "Les bonus se gagnent, ils ne s'achètent jamais : pour un premier niveau fini avec 3 étoiles, tous les 5 niveaux et avec le défi du jour. Utilisez-les donc là où ils comptent. Une **Boule de feu** tirée à travers la partie la plus dense d'un niveau Boss brûle tout un couloir et rebondit sur les bords. Une **Bombe** posée dans la foule nettoie un anneau de couleurs mélangées. Un **Arc-en-ciel** placé entre plusieurs groupes de couleur les fait tous éclater. La **Visée longue** affiche la ligne de visée complète et le point d'arrivée pendant 4 tirs, idéale pour une série de rebonds délicats en Moyen ou en Difficile.",
        },
        {
          type: "tip",
          text: "Sur ordinateur, les touches 1 à 4 chargent les bonus : pas besoin de quitter le plateau des yeux.",
        },
      ],
    },
    {
      heading: "7. Gardez une longueur d'avance sur le plafond",
      blocks: [
        {
          type: "p",
          text: "Dans les niveaux plus avancés, tout le plateau descend d'une rangée tous les quelques tirs, et **chaque tir compte**, y compris ceux qui éclatent quelque chose :",
        },
        {
          type: "table",
          head: ["Mode", "Couleurs", "Le plafond descend", "Ligne de visée"],
          rows: [
            ["Facile", "3, jusqu'à 5", "Dès le niveau 20, d'abord tous les 14 tirs", "Complète"],
            ["Moyen", "4, jusqu'à 6", "Dès le niveau 8, d'abord tous les 11 tirs", "Plus courte"],
            ["Difficile", "5, jusqu'à 6", "Dès le niveau 1, d'abord tous les 9 tirs", "Courte"],
          ],
          caption:
            "Le plafond accélère un peu au fil des niveaux, et encore plus dans les niveaux Boss.",
        },
        {
          type: "p",
          text: "Surveillez vos bulles **les plus basses**, pas la moyenne. Un long chapelet qui pend au milieu atteint la ligne bien avant le reste du plateau. Quand une descente approche, consacrez un tir à enlever ce qui pend le plus bas, même si ce n'est pas votre meilleur tir pour le score.",
        },
      ],
    },
    {
      heading: "8. Plus d'étoiles : combos, poches et tirs en réserve",
      blocks: [
        {
          type: "p",
          text: "Gagner donne une étoile ; la barre d'étoiles en haut indique les scores de la deuxième et de la troisième. Trois choses vous y font monter. **Les combos :** chaque tir d'affilée qui éclate quelque chose multiplie ses points (×1,25, ×1,5 et jusqu'au double), alors évitez les tirs perdus. **Les poches :** les grappes lâchées au milieu tombent dans la poche à 500. **Les tirs en réserve :** chaque tir restant quand vous gagnez rapporte 150, et vider tout le plateau ajoute 1 000.",
        },
      ],
    },
    {
      heading: "Les erreurs courantes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Éclater le groupe le plus facile** au lieu de celui qui retient une grappe.",
            "**Oublier l'objectif,** par exemple éclater des bulles en bas dans un niveau de lanternes.",
            "**Tirer tout droit au milieu à chaque fois,** ce qui entasse les bulles au centre et les amène le plus vite à la ligne.",
            "**Oublier de regarder la bulle suivante** avant de tirer l'actuelle.",
            "**Compter sur une bulle de glace ou enchaînée** avant d'avoir fait éclater une voisine.",
          ],
        },
        {
          type: "p",
          text: "Commencez en Facile, où la ligne de visée montre exactement où la bulle va se coller, pour vous entraîner aux rebonds. Passez ensuite en Moyen et en Difficile, où la ligne raccourcit et où vous devez estimer le rebond vous-même. Si vous bloquez, touchez **Apprends-moi** et Hops vous montre le meilleur tir. Si ce genre de casse-tête vous plaît, essayez ensuite nos [astuces Block Puzzle](/fr/guides/astuces-block-puzzle/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment gagner à Bubble Shooter ?",
      "Atteignez l'objectif du niveau avant d'être à court de tirs et avant qu'une bulle ne franchisse la ligne du bas. Visez les bulles qui retiennent de gros groupes pour faire tomber des grappes entières d'un coup.",
    ],
    [
      "Quelle est la meilleure stratégie au Bubble Shooter ?",
      "Faites tomber les grappes en éclatant les bulles auxquelles elles pendent, servez-vous des rebonds pour atteindre les trous cachés, échangez quand la couleur en cours ne va nulle part et jouez toujours pour l'objectif du niveau.",
    ],
    [
      "Comment faire rebondir ses tirs au Bubble Shooter ?",
      "Visez un bord plutôt que les bulles. La bulle rebondit avec le même angle, ce qui lui permet d'atteindre des trous derrière d'autres bulles. La ligne de visée pointillée de GameLake montre le rebond.",
    ],
    [
      "Les bulles qui tombent rapportent-elles plus ?",
      "Oui. Sur GameLake, une bulle éclatée vaut 50 points, alors qu'une bulle qui tombe vaut 80 plus la poche où elle atterrit, de 100 sur les côtés à 500 au milieu.",
    ],
    [
      "Comment libérer les lanternes ?",
      "Coupez ce qui les retient. Une bulle de lanterne ne s'associe jamais à une couleur : éclatez les bulles qui la relient au plafond et elle tombe libre.",
    ],
    [
      "Quand utiliser un bonus ?",
      "Dans les niveaux que vous ne passez pas sans, comme les niveaux Boss. Les bonus ne se gagnent qu'en jouant : gardez-les pour les moments où une Boule de feu ou une Bombe nettoie beaucoup d'un coup.",
    ],
    [
      "Peut-on jouer au Bubble Shooter sans distinguer les couleurs ?",
      "Oui. Chaque couleur a son propre symbole, les joueurs daltoniens peuvent donc associer les bulles par forme.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
