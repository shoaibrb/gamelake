import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "astuces-bubble-shooter",
  game: "bubbleshooter",
  title: "Astuces Bubble Shooter : comment réussir chaque niveau",
  seoTitle: "Astuces Bubble Shooter : réussir chaque niveau | GameLake",
  description:
    "Videz les niveaux de Bubble Shooter en moins de tirs : faites tomber les grappes, rebondissez sur les bords, échangez les bulles et devancez le plafond.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour vider un niveau de Bubble Shooter, **visez les bulles qui retiennent de grosses grappes** : éclatez-les et tout ce qui pend en dessous tombe d'un coup, pour deux fois plus de points. **Faites rebondir vos tirs sur les bords** pour atteindre les trous inaccessibles en ligne droite, **échangez** avec la bulle suivante quand la couleur actuelle ne va nulle part, et empêchez les bulles du milieu de descendre, car **le plafond descend d'une rangée tous les quelques tirs**.",
  sections: [
    {
      heading: "Comment marche un niveau",
      blocks: [
        {
          type: "p",
          text: "Vous orientez le lanceur en bas et tirez une bulle à la fois. Elle se colle là où elle touche une autre bulle ou le plafond. Si elle rejoint un groupe de **trois bulles ou plus de la même couleur**, tout le groupe éclate. Les bulles qui ne sont alors plus reliées au plafond tombent aussi. Éclatez toutes les bulles pour gagner ; si une bulle se retrouve sous la ligne pointillée du bas, la partie est perdue.",
        },
        {
          type: "p",
          text: "Sur GameLake, chaque couleur a aussi son propre symbole (cœur, étoile, feuille, goutte, lune et fleur) : vous pouvez donc assortir les bulles par la forme autant que par la couleur.",
        },
      ],
    },
    {
      heading: "1. Faites tomber des grappes au lieu de seulement éclater",
      blocks: [
        {
          type: "p",
          text: "Éclater trois bulles en retire trois. Éclater les trois auxquelles toute une grappe est **accrochée** peut en retirer quinze. Avant chaque tir, cherchez près du haut de petits groupes d'une couleur dont tout ce qui est en dessous dépend. Ce sont vos meilleures cibles, même si un groupe plus gros de la même couleur est plus facile à toucher plus bas.",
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
          alt: "Un plateau de Bubble Shooter. Une bulle bleue est tirée tout droit vers le plafond, à côté de deux bulles bleues. Une grappe de dix bulles d'autres couleurs pend sous ces deux bleues, à droite.",
          caption:
            "Tirez le bleu tout droit à côté des deux bleues du plafond. Trois éclatent (vert clair) et les dix bulles accrochées en dessous (orange) tombent.",
        },
        {
          type: "p",
          text: "Ça rapporte aussi plus. Sur GameLake, chaque bulle éclatée vaut 10 points et chaque bulle tombée 20, et en faire tomber six ou plus d'un coup ajoute un bonus de 10 de plus par bulle. Le tir ci-dessus vaut 330 points avant le multiplicateur de difficulté ; éclater trois bulles isolées ailleurs en vaudrait 30.",
        },
      ],
    },
    {
      heading: "2. Rebondissez sur les bords",
      blocks: [
        {
          type: "p",
          text: "Les bords sont vos meilleurs alliés. Une bulle qui rebondit sur un bord arrive en biais : elle peut atteindre des trous cachés derrière d'autres bulles ou sous un surplomb. La ligne de visée de GameLake montre le rebond : alignez-la, vérifiez où s'arrête la ligne pointillée, et tirez.",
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
          alt: "Une bulle rose rebondit sur le bord gauche et remonte dans un petit trou sous deux bulles roses, sur le côté gauche. Un tir droit vers ce trou toucherait les bulles qui pendent au milieu.",
          caption:
            "Le trou sous les deux roses est caché derrière les bulles du milieu. Par le bord gauche, la rose s'y glisse et trois éclatent.",
        },
        {
          type: "tip",
          text: "Plus votre cible est proche du bord, plus le rebond doit se faire haut sur le bord. Pour une cible plus centrale, rebondissez plus bas.",
        },
      ],
    },
    {
      heading: "3. Échangez, et prévoyez deux bulles à l'avance",
      blocks: [
        {
          type: "p",
          text: "Vous voyez toujours la bulle suivante à côté du lanceur. Touchez le lanceur (ou le bouton Échanger) pour tirer celle-là d'abord. Avant de tirer, regardez les deux : si la couleur actuelle n'a aucune bonne place mais que la suivante en a une, échangez. Si les deux conviennent, jouez celle qui prépare l'autre, par exemple en posant un bleu maintenant pour que le bleu suivant éclate un groupe.",
        },
      ],
    },
    {
      heading: "4. Garez les bulles gênantes là où elles ne nuisent pas",
      blocks: [
        {
          type: "p",
          text: "Parfois, aucune des deux bulles ne va. Ne la tirez pas au milieu du plateau, où elle ajoute une couleur isolée qui bloque les tirs suivants et pend plus bas. Posez-la à côté de bulles de la même couleur, pour former une paire qui éclatera plus tard, ou contre les bords, à l'écart des couloirs principaux.",
        },
      ],
    },
    {
      heading: "5. Gardez une longueur d'avance sur le plafond",
      blocks: [
        {
          type: "p",
          text: "Tous les quelques tirs, tout le plateau descend d'une rangée. Les points sous le lanceur décomptent les tirs restants avant la prochaine descente. Sur GameLake, **chaque tir compte**, y compris ceux qui éclatent quelque chose : la descente finit donc toujours par arriver.",
        },
        {
          type: "table",
          head: [
            "Mode",
            "Couleurs",
            "Le plafond descend tous les",
            "Ligne de visée",
            "Points",
          ],
          rows: [
            ["Facile", "4", "10 tirs", "Complète", "×1"],
            ["Moyen", "5", "7 tirs", "Plus courte", "×2"],
            ["Difficile", "6", "6 tirs", "Courte", "×3"],
            ["Niveau du jour", "5", "7 tirs", "Plus courte", "×2"],
          ],
          caption:
            "Les différences entre les modes. Moins de couleurs, c'est des groupes de même couleur plus gros.",
        },
        {
          type: "p",
          text: "Surveillez vos bulles **les plus basses**, pas la moyenne. Une longue file qui pend au milieu atteint la ligne bien avant le reste du plateau. Quand le compte à rebours est bas, consacrez un tir à faire tomber ce qui pend le plus bas, même si ce n'est pas votre tir le plus rentable.",
        },
      ],
    },
    {
      heading: "6. Finissez les couleurs",
      blocks: [
        {
          type: "p",
          text: "Le lanceur ne charge que les couleurs encore présentes sur le plateau. Dès que vous éliminez la dernière bulle d'une couleur, elle ne revient plus, et chaque tir a plus de chances d'assortir quelque chose. En fin de niveau, attaquez les couleurs qui n'ont plus que quelques bulles : les faire disparaître rend le reste du niveau plus facile.",
        },
      ],
    },
    {
      heading: "7. Moins de tirs, plus d'étoiles",
      blocks: [
        {
          type: "p",
          text: "Quand vous videz le plateau, vous gagnez un bonus de 500 points (multiplié par le coefficient du mode) et jusqu'à trois étoiles. Les étoiles dépendent du nombre de tirs utilisés par rapport au nombre de bulles de départ : ce sont les grosses chutes de grappes qui rapportent la troisième étoile. Les tirs qui ne font qu'ajouter des bulles au plateau vous coûtent deux fois : en étoiles et en temps avant la descente du plafond.",
        },
      ],
    },
    {
      heading: "Les erreurs fréquentes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Éclater le groupe le plus facile** au lieu de celui qui retient une grappe.",
            "**Tirer tout droit au milieu à chaque fois,** ce qui entasse les bulles au centre et les fait descendre le plus vite vers la ligne.",
            "**Oublier de regarder la bulle suivante** avant de tirer l'actuelle.",
            "**Ignorer le compte à rebours** et laisser une descente du plafond pousser une file basse au-delà de la ligne.",
          ],
        },
        {
          type: "p",
          text: "Commencez en Facile, où la ligne de visée montre exactement où la bulle va se coller, pour vous entraîner aux rebonds. Passez ensuite en Moyen et en Difficile, où la ligne raccourcit et où vous devez juger le rebond vous-même. Si ce genre de casse-tête vous plaît, essayez ensuite nos [astuces Block Puzzle](/fr/guides/astuces-block-puzzle/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment gagner à Bubble Shooter ?",
      "Éclatez toutes les bulles du plateau avant qu'une seule ne franchisse la ligne du bas. Visez les bulles qui retiennent de gros groupes pour faire tomber des grappes entières d'un coup.",
    ],
    [
      "Quelle est la meilleure stratégie à Bubble Shooter ?",
      "Faites tomber les grappes en éclatant les bulles auxquelles elles sont accrochées, utilisez les rebonds pour atteindre les trous cachés, échangez quand la couleur actuelle ne va pas, et éloignez les bulles les plus basses de la ligne.",
    ],
    [
      "Comment faire rebondir ses tirs à Bubble Shooter ?",
      "Visez un bord plutôt que les bulles. La bulle rebondit avec le même angle, ce qui lui permet d'atteindre des trous derrière d'autres bulles. La ligne de visée en pointillés de GameLake montre le rebond.",
    ],
    [
      "Les bulles qui tombent rapportent-elles plus ?",
      "Oui. Sur GameLake, une bulle tombée vaut 20 points, deux fois une bulle éclatée, et en faire tomber six ou plus d'un coup ajoute un bonus de 10 par bulle.",
    ],
    [
      "Quand le plafond descend-il ?",
      "Tous les 10 tirs en Facile, tous les 7 en Moyen et au niveau du jour, et tous les 6 en Difficile. Les points sous le lanceur indiquent combien de tirs il reste.",
    ],
    [
      "Peut-on jouer à Bubble Shooter sans distinguer les couleurs ?",
      "Oui. Chaque couleur a son propre symbole, les joueurs daltoniens peuvent donc assortir les bulles par la forme.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
