import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "regles-bubble-shooter",
  game: "bubbleshooter",
  title: "Règles du Bubble Shooter : comment jouer et astuces",
  seoTitle: "Règles du Bubble Shooter et astuces | GameLake",
  description:
    "Les règles du Bubble Shooter pour débuter : viser et rebondir, assortir trois bulles, bulles qui tombent, plafond qui descend, score, étoiles et niveaux.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Au Bubble Shooter, vous orientez un lanceur en bas de l'écran et tirez des bulles de couleur vers le plateau. Une bulle se colle là où elle touche, et quand elle rejoint **trois bulles ou plus de la même couleur**, elles éclatent. Les bulles qui restent suspendues sans rien pour les retenir tombent, avec des points bonus. Tous les quelques tirs, **le plafond descend d'une rangée** : videz toutes les bulles avant qu'une seule ne franchisse la ligne du bas.",
  sections: [
    {
      heading: "Le but",
      blocks: [
        {
          type: "p",
          text: "Un plateau de bulles pend du haut de l'écran, et votre mission est de toutes les faire disparaître. Vous gagnez quand la dernière bulle éclate ou tombe, et vous perdez si une bulle finit sous la ligne pointillée près du lanceur. L'idée remonte au jeu d'arcade Puzzle Bobble de 1994, et d'innombrables versions ont suivi. Ce guide explique les règles du [Bubble Shooter de GameLake](/fr/jeux/bubble-shooter/), fidèle à la formule classique.",
        },
      ],
    },
    {
      heading: "Viser et tirer",
      blocks: [
        {
          type: "ul",
          items: [
            "**Visez** en faisant glisser (ou en maintenant) votre doigt n'importe où au-dessus du lanceur. Une ligne pointillée montre le trajet de la bulle.",
            "**Tirez** en relâchant. Sur ordinateur, vous pouvez aussi viser avec les flèches et tirer avec la barre d'espace.",
            "**Rebondissez** sur les bords pour atteindre les bulles inaccessibles en ligne droite. La ligne de visée montre le premier rebond.",
            "La bulle vole jusqu'à toucher une autre bulle ou le plafond, puis se colle dans le trou le plus proche.",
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
          text: "Quand votre bulle se pose contre d'autres bulles de **la même couleur**, comptez tout le groupe relié, nouvelle bulle comprise. Trois ou plus, et le groupe éclate. Deux ne suffisent pas : la bulle reste en place, ce qui peut quand même servir de point de départ à un futur trio.",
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
          alt: "Un plateau de bulles de couleur. Le lanceur contient une bulle bleue (goutte), visant un trou à côté de deux bulles bleues. La nouvelle bulle et les deux bulles bleues qu'elle touche sont entourées en vert clair.",
          caption:
            "La bulle bleue se pose à côté de deux bleues. Cela fait un groupe de trois : les trois éclatent.",
        },
        {
          type: "p",
          text: "Sur GameLake, chaque couleur a aussi son symbole : un cœur rose, une étoile jaune, une feuille verte, une goutte bleue, une lune violette et une fleur orange. Vous pouvez donc assortir par la forme comme par la couleur.",
        },
      ],
    },
    {
      heading: "Les bulles qui tombent",
      blocks: [
        {
          type: "p",
          text: "Après un éclatement, toutes les bulles qui ne sont plus reliées au plafond par une chaîne d'autres bulles tombent du plateau. Leur couleur ne compte pas. Les bulles qui tombent rapportent le double, et c'est ainsi qu'on vide vite les grands niveaux.",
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
          alt: "Un plateau où une grappe de sept bulles pend sous deux bulles bleues en haut. Le tir complète un groupe bleu de trois, entouré en vert clair, et les sept bulles suspendues en dessous sont entourées de pointillés orange.",
          caption:
            "Éclater les trois bleues (vert clair) libère les sept bulles en dessous (pointillés orange). Sur GameLake, ce tir rapporte 240 points avant le multiplicateur de difficulté.",
        },
      ],
    },
    {
      heading: "Le plafond et la ligne",
      blocks: [
        {
          type: "p",
          text: "Chaque tir rapproche de la prochaine **descente du plafond** : quand le compte arrive à zéro, tout le plateau descend d'une rangée. Les points sous le lanceur indiquent combien de tirs il reste, et **chaque** tir compte, y compris ceux qui font éclater quelque chose.",
        },
        {
          type: "p",
          text: "Si une bulle finit sous la ligne pointillée, la partie est perdue. Surveillez donc vos bulles **les plus basses**, pas la hauteur moyenne du plateau : une seule file qui pend au milieu atteint la ligne en premier.",
        },
      ],
    },
    {
      heading: "Échanger et la bulle suivante",
      blocks: [
        {
          type: "p",
          text: "Vous voyez toujours la **bulle suivante** à côté du lanceur. Touchez le lanceur (ou le bouton Échanger, ou S au clavier) pour les intervertir. L'échange est gratuit et vous pouvez le faire autant de fois que vous voulez avant de tirer.",
        },
        {
          type: "p",
          text: "Le lanceur ne charge que les couleurs **encore présentes sur le plateau**. Quand vous faites disparaître la dernière bulle d'une couleur, cette couleur ne revient plus : la fin d'un niveau devient plus facile à mesure que les couleurs disparaissent.",
        },
      ],
    },
    {
      heading: "Les niveaux de difficulté et le niveau du jour",
      blocks: [
        {
          type: "table",
          head: [
            "Niveau",
            "Couleurs",
            "Rangées au départ",
            "Le plafond descend tous les",
            "Ligne de visée",
            "Points ×",
          ],
          rows: [
            ["Facile", "4", "6", "10 tirs", "Complète, jusqu'au point d'impact", "1"],
            ["Moyen", "5", "7", "7 tirs", "Moyenne", "2"],
            ["Difficile", "6", "8", "6 tirs", "Courte", "3"],
            ["Niveau du jour", "5", "7", "7 tirs", "Moyenne", "2"],
          ],
          caption:
            "Le niveau du jour est le même pour tous les joueurs, change à minuit et a son propre classement.",
        },
        {
          type: "p",
          text: "En Facile, le plateau commence aussi avec de plus gros paquets de même couleur : il y a plus d'associations toutes prêtes. En Difficile, les couleurs sont plus mélangées et la ligne de visée plus courte vous oblige à juger vous-même les tirs longs et les rebonds.",
        },
      ],
    },
    {
      heading: "Le score et les étoiles",
      blocks: [
        {
          type: "table",
          head: ["Ce qui se passe", "Points"],
          rows: [
            ["Chaque bulle qui éclate", "10"],
            ["Chaque bulle qui tombe", "20"],
            ["Six ou plus qui tombent en un tir", "+10 de plus pour chacune"],
            ["Plateau vidé", "500 de bonus"],
          ],
          caption:
            "Le tout est ensuite multiplié par le coefficient du niveau : ×1 en Facile, ×2 en Moyen et au niveau du jour, ×3 en Difficile.",
        },
        {
          type: "p",
          text: "Quand vous videz le plateau, vous gagnez aussi **une à trois étoiles**, selon le nombre de tirs utilisés par rapport au nombre de bulles de départ. Ne dépassez pas 30 % des bulles de départ en tirs pour trois étoiles, ou 50 % pour deux. En Facile, avec 51 bulles au départ, cela fait 15 tirs ou moins pour trois étoiles.",
        },
      ],
    },
    {
      heading: "Cinq conseils pour débuter",
      blocks: [
        {
          type: "ol",
          items: [
            "**Visez ce qui retient les autres.** Éclater trois bulles près du haut peut faire tomber toute une grappe, pour bien plus de points que trois bulles en bas.",
            "**Utilisez les bords.** Un tir en rebond passe derrière les obstacles et sous les surplombs.",
            "**Regardez la bulle suivante avant de tirer.** Si l'actuelle n'a aucune bonne place, échangez.",
            "**Garez les couleurs gênantes** à côté de bulles de la même couleur, ou sur les côtés, jamais au milieu où elles bloqueraient les tirs suivants.",
            "**Surveillez le compte à rebours.** Juste avant la descente du plafond, occupez-vous de ce qui pend le plus bas.",
          ],
        },
        {
          type: "p",
          text: "Pour en savoir plus sur les rebonds, prévoir deux bulles à l'avance et décrocher trois étoiles, lisez nos [astuces Bubble Shooter](/fr/guides/astuces-bubble-shooter/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment joue-t-on au Bubble Shooter ?",
      "Orientez le lanceur et tirez des bulles vers le plateau. Quand une bulle rejoint trois bulles ou plus de la même couleur, elles éclatent, et les bulles restées suspendues tombent. Videz tout le plateau avant qu'une bulle ne franchisse la ligne du bas.",
    ],
    [
      "Combien de bulles faut-il assortir ?",
      "Trois ou plus de la même couleur, en comptant la bulle que vous venez de tirer. Deux bulles d'une couleur restent sur le plateau.",
    ],
    [
      "Pourquoi des bulles tombent-elles sans éclater ?",
      "Les bulles doivent être reliées au plafond par d'autres bulles. Quand vous éclatez celles qui retiennent un groupe, tout ce qui est en dessous tombe, quelle que soit sa couleur.",
    ],
    [
      "Quand le plafond descend-il ?",
      "Après un nombre fixe de tirs : tous les 10 en Facile, 7 en Moyen et au niveau du jour, et 6 en Difficile. Les points sous le lanceur font le compte à rebours.",
    ],
    [
      "Comment obtenir trois étoiles au Bubble Shooter ?",
      "Videz le plateau en utilisant au plus 30 % du nombre de bulles de départ en tirs. Les grosses chutes de bulles sont le moyen d'y arriver.",
    ],
    [
      "Le Bubble Shooter est-il gratuit sur GameLake ?",
      "Oui. Il est gratuit dans votre navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
