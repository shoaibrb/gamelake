import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "regles-bubble-shooter",
  game: "bubbleshooter",
  title: "Règles du Bubble Shooter : comment jouer et astuces",
  seoTitle: "Règles du Bubble Shooter et astuces | GameLake",
  description:
    "Les règles du Bubble Shooter pour débuter : viser, assortir trois bulles, chutes et poches, objectifs, bulles spéciales, bonus et étoiles.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "Au Bubble Shooter, vous visez avec un lanceur en bas de l'écran et tirez des bulles de couleur vers le plateau. Une bulle se colle là où elle touche et, quand elle rejoint **au moins trois bulles de la même couleur**, elles éclatent. Les bulles qui ne tiennent plus à rien **tombent** dans des poches à points et rapportent des points bonus. Chaque niveau vous donne **un nombre de tirs limité** et un **objectif** : vider le plateau, libérer les bébés tortues prisonniers, faire tomber un certain nombre de bulles ou atteindre un score.",
  sections: [
    {
      heading: "Le but du jeu",
      blocks: [
        {
          type: "p",
          text: "Un amas de bulles pend du haut de l'écran, et chaque niveau vous dit quoi en faire. L'idée remonte au jeu d'arcade Puzzle Bobble de 1994, et d'innombrables versions ont suivi. Ce guide explique les règles du [Bubble Shooter de GameLake](/fr/jeux/bubble-shooter/), qui se joue sur un plateau bleu nuit tout calme, avec des niveaux sans fin. L'objectif et vos tirs restants s'affichent en haut :",
        },
        {
          type: "ul",
          items: [
            "**Videz le plateau :** éclatez ou faites tomber toutes les bulles.",
            "**Libérez les tortues :** des bébés tortues sont prisonniers de bulles. Faites tomber chacune en coupant ce qui la retient.",
            "**Décrochez des bulles :** faites tomber un nombre donné de bulles.",
            "**Marquez des points :** atteignez le score indiqué avant d'être à court de tirs.",
          ],
        },
        {
          type: "p",
          text: "Vider tout le plateau fait toujours gagner, quel que soit l'objectif. Vous perdez le niveau si vos tirs s'épuisent avant, ou si une bulle se retrouve sous la ligne près du lanceur. Les tirs qu'il vous reste quand vous gagnez rapportent un bonus.",
        },
      ],
    },
    {
      heading: "Viser et tirer",
      blocks: [
        {
          type: "ul",
          items: [
            "**Visez** en glissant n'importe où au-dessus du lanceur. Une ligne pointillée montre où ira la bulle.",
            "**Tirez** en relâchant. Sur écran tactile, vous pouvez aussi glisser de gauche à droite sur la bande tout en bas et relâcher là, pour que votre pouce ne cache jamais la ligne de visée. Sur ordinateur, visez avec les flèches et tirez avec la barre d'espace.",
            "**Rebondissez** sur les bords pour atteindre des bulles impossibles à toucher en ligne droite. La ligne de visée montre le rebond.",
            "La bulle avance jusqu'à toucher une autre bulle ou le plafond, puis se colle dans le trou le plus proche.",
          ],
        },
        {
          type: "p",
          text: "Le plateau est rangé comme un nid d'abeilles : des rangées de 9 bulles alternent avec des rangées de 8 décalées d'une demi-bulle vers la droite, si bien que chaque bulle peut en toucher jusqu'à six autres.",
        },
      ],
    },
    {
      heading: "Assortir trois bulles : comment elles éclatent",
      blocks: [
        {
          type: "p",
          text: "Quand votre bulle se pose contre d'autres bulles de la **même couleur**, comptez tout le groupe relié, nouvelle bulle comprise. À partir de trois, le groupe éclate. Deux ne suffisent pas : la bulle reste en place, ce qui peut quand même servir de départ à un futur trio.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: ["abcabcabc", "bcadcabc", "ca.d.bca.", "e......."],
            shooter: "d",
            next: "a",
            target: "2,4",
            pop: ["1,3", "2,3", "2,4"],
            depth: 9,
          },
          alt: "Un plateau de bulles colorées. Le lanceur contient une bulle bleue avec une goutte, visant un trou à côté de deux bulles bleues. La nouvelle bulle et les deux bleues qu'elle touche sont entourées en vert citron.",
          caption:
            "La bulle bleue se pose à côté de deux bleues. Cela fait un groupe de trois : les trois éclatent.",
        },
        {
          type: "p",
          text: "Sur GameLake, les bulles brillent doucement sur le plateau de nuit et chaque couleur a son propre symbole : un cœur rose, une étoile couleur miel, une feuille vert citron, une goutte bleu ciel, une lune lilas et une fleur pêche. Vous pouvez donc associer par forme autant que par couleur.",
        },
      ],
    },
    {
      heading: "Les bulles qui tombent et les poches à points",
      blocks: [
        {
          type: "p",
          text: "Après un éclatement, toutes les bulles qui ne sont plus reliées au plafond, par une chaîne d'autres bulles, tombent du plateau. Leur couleur n'a pas d'importance. Les bulles qui tombent valent plus que les bulles éclatées, et c'est grâce à elles qu'on vide vite les grands niveaux.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "abc.d.cab",
              "ab.ed.ab",
              "c..be...c",
              "..aa....",
              "..bb.....",
            ],
            shooter: "d",
            next: "c",
            target: "2,5",
            pop: ["0,4", "1,4", "2,5"],
            fall: ["1,3", "2,3", "2,4", "3,2", "3,3", "4,2", "4,3"],
            depth: 9,
          },
          alt: "Un plateau où une grappe de sept bulles pend à deux bulles bleues en haut. Le tir complète un groupe bleu de trois, entouré en vert citron, et les sept bulles suspendues en dessous sont entourées de pointillés orange.",
          caption:
            "Éclater les trois bleues (vert citron) détache les sept bulles du dessous (pointillés orange). Chacune rapporte des points et tombe dans une poche qui en ajoute.",
        },
        {
          type: "p",
          text: "Les bulles qui tombent atterrissent dans **cinq poches à points** le long du bas, qui valent **100, 250, 500, 250 et 100** points de gauche à droite. Une bulle tombe à peu près sous l'endroit où elle pendait, à un rebond près : les grappes lâchées au milieu rapportent donc souvent le plus.",
        },
      ],
    },
    {
      heading: "Les tirs, le plafond et la ligne",
      blocks: [
        {
          type: "p",
          text: "Chaque niveau a un nombre fixe de **tirs**, affiché en haut à droite. Tous comptent, y compris ceux qui éclatent quelque chose : jouez pour l'objectif plutôt que de tirer sur ce qui est le plus facile.",
        },
        {
          type: "p",
          text: "Dans les niveaux plus avancés, **le plafond descend** : tous les quelques tirs, tout le plateau descend d'une rangée. En Facile, cela commence au niveau 20, en Moyen au niveau 8, et en Difficile dès le premier niveau. Si une bulle se retrouve sous la ligne, le niveau est perdu. Surveillez donc vos bulles **les plus basses**, pas la hauteur moyenne du plateau : un seul chapelet qui pend au milieu atteint la ligne en premier.",
        },
      ],
    },
    {
      heading: "Échanger et la bulle suivante",
      blocks: [
        {
          type: "p",
          text: "Vous voyez toujours la bulle **suivante** à côté du lanceur. Touchez le lanceur (ou appuyez sur S au clavier) pour les échanger. L'échange est gratuit et vous pouvez le faire autant de fois que vous voulez avant de tirer.",
        },
        {
          type: "p",
          text: "Le lanceur ne charge que des couleurs **encore présentes sur le plateau**. Quand vous éliminez la dernière bulle d'une couleur, cette couleur ne sort plus : la fin d'un niveau devient donc plus facile à mesure que les couleurs disparaissent.",
        },
      ],
    },
    {
      heading: "Les bulles spéciales",
      blocks: [
        {
          type: "p",
          text: "Les bulles spéciales arrivent petit à petit au fil des niveaux, dans le même ordre quelle que soit la difficulté :",
        },
        {
          type: "table",
          head: ["Bulle", "Ce qu'elle fait", "Apparaît au"],
          rows: [
            ["Bombe", "Fait sauter deux anneaux de bulles autour d'elle quand votre tir la touche ou qu'une bulle voisine éclate", "Niveau 2"],
            ["Arc-en-ciel", "Rejoint n'importe quel groupe de couleur : elle complète un trio de toute couleur", "Niveau 4"],
            ["Étoile", "Éclate toutes les bulles de la couleur avec laquelle vous la touchez, sur tout le plateau", "Niveau 6"],
            ["Glace", "Gelée : ne s'associe à rien tant qu'une bulle voisine n'a pas éclaté pour la dégeler", "Niveau 8"],
            ["Enchaînée", "Reste accrochée toute seule même une fois détachée, jusqu'à ce qu'une bulle voisine éclate", "Niveau 14"],
          ],
          caption: "Les niveaux Boss et le défi du jour en ont souvent davantage.",
        },
      ],
    },
    {
      heading: "Les bonus",
      blocks: [
        {
          type: "p",
          text: "Les bonus sont des tirs spéciaux que vous chargez à la place d'une bulle. Ils sont rangés sous le plateau : touchez-en un pour le charger, ou appuyez sur 1 à 4 sur ordinateur. Vous en avez quelques-uns au départ et vous n'en gagnez d'autres qu'en jouant. Il n'y a rien à acheter.",
        },
        {
          type: "table",
          head: ["Bonus", "Ce qu'il fait"],
          rows: [
            ["Boule de feu", "Traverse toutes les bulles sur son chemin, en rebondissant sur les bords"],
            ["Bombe", "Fait exploser les bulles là où elle atterrit"],
            ["Arc-en-ciel", "Éclate tous les groupes de couleur qu'il touche"],
            ["Visée longue", "Affiche la ligne de visée complète et le point d'arrivée de la bulle pendant 4 tirs"],
          ],
        },
        {
          type: "p",
          text: "Vous gagnez des bonus en finissant un niveau avec **3 étoiles** pour la première fois, en finissant **chaque 5e niveau** et en gagnant le **défi du jour**.",
        },
      ],
    },
    {
      heading: "Niveaux sans fin, difficulté et défi du jour",
      blocks: [
        {
          type: "p",
          text: "Il n'y a pas de dernier niveau. Facile, Moyen et Difficile sont chacun un parcours de niveaux 1, 2, 3 et ainsi de suite, et votre progression et vos étoiles sont enregistrées séparément pour chacun. Chaque niveau est construit à partir d'une forme (rangées, cœur, losange, arche, colonnes, zigzag, entonnoir, anneaux ou ailes) et il est le même pour tous les joueurs : vous pouvez comparer vos scores entre amis. La difficulté monte pas à pas : plus de couleurs, plus de rangées, plus de bulles spéciales et, plus tard, un plafond qui descend. **Un niveau sur 10 est un niveau Boss**, avec une couleur de plus, une rangée de plus, un plafond plus rapide et des bébés tortues à libérer.",
        },
        {
          type: "table",
          head: ["Mode", "Couleurs", "Plafond", "Ligne de visée"],
          rows: [
            ["Facile", "3, jusqu'à 5", "Immobile jusqu'au niveau 20", "Complète, jusqu'au point d'arrivée"],
            ["Moyen", "4, jusqu'à 6", "Descend dès le niveau 8", "Plus courte"],
            ["Difficile", "5, jusqu'à 6", "Descend dès le niveau 1", "Courte"],
            ["Défi du jour", "Un niveau Moyen de milieu de parcours", "Comme en Moyen", "Plus courte"],
          ],
          caption:
            "Le défi du jour est un niveau spécial par jour, le même pour tous les joueurs, avec son propre classement.",
        },
      ],
    },
    {
      heading: "Score, combos et étoiles",
      blocks: [
        {
          type: "table",
          head: ["Ce qui se passe", "Points"],
          rows: [
            ["Chaque bulle qui éclate", "50"],
            ["Chaque bulle qui tombe", "80, plus sa poche (de 100 à 500)"],
            ["Chaque tortue libérée", "500"],
            ["Chaque tir restant quand vous gagnez", "150"],
            ["Vider tout le plateau", "1 000 de bonus"],
          ],
          caption:
            "Dégeler la glace, briser les chaînes et brûler des bulles avec la Boule de feu rapportent aussi un peu.",
        },
        {
          type: "p",
          text: "Les tirs d'affilée qui éclatent quelque chose forment un **combo** : le deuxième compte ×1,25, le troisième ×1,5, et ainsi de suite jusqu'au double des points. Un tir qui n'éclate rien met fin au combo.",
        },
        {
          type: "p",
          text: "Chaque niveau donne **une à trois étoiles**. Gagner donne la première ; la barre d'étoiles en haut indique les scores à atteindre pour la deuxième et la troisième. Les grosses chutes, la poche du milieu, les longs combos et les tirs gardés pour la fin permettent d'en avoir trois.",
        },
      ],
    },
    {
      heading: "Cinq astuces pour débuter",
      blocks: [
        {
          type: "ol",
          items: [
            "**Lisez d'abord l'objectif.** Dans un niveau de tortues, seules comptent vraiment les bulles qui retiennent les tortues.",
            "**Visez ce qui retient le reste.** Éclater trois bulles près du haut peut faire tomber toute une grappe, pour bien plus de points qu'en éclatant trois bulles en bas.",
            "**Servez-vous des bords.** Un tir en rebond envoie votre bulle derrière les obstacles et sous les surplombs.",
            "**Regardez la bulle suivante avant de tirer.** Si l'actuelle n'a pas de bonne place, échangez.",
            "**Bloqué ? Touchez Apprends-moi.** Hops, la tortue assise à côté du lanceur, vous montre le meilleur tir et vous explique pourquoi.",
          ],
        },
        {
          type: "p",
          text: "Pour aller plus loin sur les rebonds, les bulles spéciales, les bonus et les trois étoiles, lisez nos [astuces Bubble Shooter](/fr/guides/astuces-bubble-shooter/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment jouer au Bubble Shooter ?",
      "Visez avec le lanceur et tirez des bulles sur le plateau. Quand une bulle rejoint au moins trois bulles de la même couleur, elles éclatent, et celles qui restent suspendues tombent dans les poches à points. Atteignez l'objectif du niveau avant d'être à court de tirs et avant qu'une bulle ne franchisse la ligne du bas.",
    ],
    [
      "Combien de bulles faut-il assortir ?",
      "Trois ou plus de la même couleur, en comptant celle que vous venez de tirer. Deux bulles d'une couleur restent sur le plateau. Une bulle arc-en-ciel compte comme n'importe quelle couleur.",
    ],
    [
      "Combien y a-t-il de niveaux ?",
      "Ils ne s'arrêtent jamais. Facile, Moyen et Difficile ont chacun leur propre suite infinie de niveaux, construits à partir de formes et identiques pour tous, avec un niveau Boss tous les 10 niveaux.",
    ],
    [
      "Comment libérer les tortues ?",
      "Faites tomber leurs bulles. Les bulles de tortue ne s'associent à aucune couleur : éclatez ou coupez les bulles qui relient chaque tortue au plafond, et elle tombe libre.",
    ],
    [
      "Comment obtenir des bonus ?",
      "En jouant : finissez un niveau avec 3 étoiles pour la première fois, finissez chaque 5e niveau ou gagnez le défi du jour. Les bonus ne s'achètent pas.",
    ],
    [
      "Comment avoir trois étoiles au Bubble Shooter ?",
      "Dépassez la troisième marque de la barre d'étoiles. Faites tomber de grosses grappes au-dessus de la poche du milieu, enchaînez les combos et gagnez avec des tirs en réserve, puisque chaque tir restant rapporte 150 points.",
    ],
    [
      "Bubble Shooter est-il gratuit sur GameLake ?",
      "Oui. Il est gratuit dans votre navigateur sur téléphone, tablette ou ordinateur, sans téléchargement, sans compte et sans rien à acheter.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
