import type { TranslatedArticle } from "../types";

/** A zigzag route across whole rows, from `from` (a row the head is on) for `rows` rows. */
function zigzag(startX: number, row: number, dir: 1 | -1, rows: number) {
  const out: string[] = [];
  let x = startX;
  let d = dir;
  for (let y = row; y < row + rows; y++) {
    while (x >= 0 && x <= 14) {
      out.push(`${x},${y}`);
      x += d;
    }
    x -= d;
    d = d === 1 ? -1 : 1;
    if (y + 1 < row + rows) out.push(`${x},${y + 1}`);
    x += d;
  }
  return out;
}

const article: TranslatedArticle = {
  source: "how-to-beat-the-snake-game",
  slug: "astuces-jeu-du-serpent",
  game: "snake",
  title: "Astuces au jeu du serpent : comment faire un gros score",
  seoTitle: "Jeu du serpent : astuces pour un gros score | GameLake",
  description:
    "Battre le jeu du serpent : longez les bords, tournez tôt, évitez les poches plus petites que votre corps, suivez votre queue et enchaînez les combos.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "On bat le jeu du serpent en grandissant et en marquant plus avant de se cogner ; la partie parfaite remplit tout le plateau. Restez sur les **bords** et laissez le milieu libre, **tournez tôt** plutôt qu'à la dernière case, n'entrez jamais dans une **poche plus petite que votre corps**, et quand vous êtes long, **suivez votre queue**. Sur GameLake, manger vite fait monter un combo jusqu'à ×5.",
  sections: [
    {
      heading: "Que veut dire « battre » le jeu du serpent ?",
      blocks: [
        {
          type: "p",
          text: "Le jeu du serpent (le fameux Snake) n'a pas de dernier niveau. Chaque partie se termine quand le serpent se cogne : le battre, c'est donc battre un objectif. Votre meilleur score, une longueur à atteindre, ou l'objectif ultime, remplir chaque case du plateau.",
        },
        {
          type: "p",
          text: "Sur GameLake, le serpent commence avec 3 cases sur un plateau de 15×15. Atteignez une longueur de **10** et la partie compte comme une victoire (une étoile) ; **18** donne deux étoiles et **30** trois. Une partie parfaite remplirait les 225 cases.",
        },
      ],
    },
    {
      heading: "Comment marche le score sur GameLake",
      blocks: [
        {
          type: "table",
          head: ["Nourriture", "Points", "Croissance"],
          rows: [
            ["Pomme ou baie", "10", "+1 case"],
            [
              "Poire dorée",
              "50",
              "+3 cases (il s'efface au bout d'environ 7 secondes)",
            ],
          ],
        },
        {
          type: "p",
          text: "Les points sont ensuite multipliés deux fois. La vitesse les multiplie par **×1 en Facile, ×2 en Moyen et ×3 en Difficile**. Et si vous remangez moins de **3,5 secondes** après votre dernière bouchée, votre combo augmente d'un cran, jusqu'à **×5** au maximum. Une poire dorée en Difficile avec un combo de ×5 vaut 50 × 3 × 5 = **750 points**, autant que 75 pommes ordinaires en Facile.",
        },
        {
          type: "table",
          head: ["Vitesse", "Déplacements par seconde au départ", "Bords"],
          rows: [
            ["Facile", "environ 7", "On les traverse"],
            ["Moyen", "environ 9", "On les traverse"],
            ["Difficile", "environ 12", "Murs pleins"],
          ],
          caption:
            "Le serpent accélère aussi un peu toutes les 5 cases gagnées.",
        },
      ],
    },
    {
      heading: "Astuce 1 : longez les bords et gardez le milieu libre",
      blocks: [
        {
          type: "p",
          text: "La plupart des accidents arrivent quand le corps du serpent découpe le plateau en petits espaces. Si vous longez les bords et y revenez après chaque bouchée, votre corps reste à l'extérieur et le milieu forme une grande zone libre. La nourriture apparaît toujours sur une case vide : foncez la chercher et ressortez.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "0,9",
              "0,10",
              "0,11",
              "0,12",
              "0,13",
              "0,14",
              "1,14",
              "2,14",
              "3,14",
              "4,14",
              "5,14",
              "6,14",
              "7,14",
              "8,14",
              "9,14",
              "10,14",
            ],
            food: [
              { at: "6,4", kind: "apple" },
              { at: "11,8", kind: "berry" },
            ],
            path: [
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "1,4",
              "2,4",
              "3,4",
              "4,4",
              "5,4",
              "6,4",
            ],
          },
          alt: "Un plateau de 15 sur 15 avec des murs. Le serpent longe le bord du bas puis remonte le bord gauche, tête vers le haut. Une ligne pointillée remonte le bord gauche puis traverse jusqu'à une pomme près du haut, au milieu. Le centre du plateau est vide.",
          caption:
            "Le corps longe les bords, le milieu reste libre. Préparez le virage vers la pomme quelques cases à l'avance.",
        },
      ],
    },
    {
      heading: "Astuce 2 : tournez tôt, pas sur la nourriture",
      blocks: [
        {
          type: "p",
          text: "À grande vitesse, la dernière case avant un mur ou votre corps est le pire endroit pour décider où aller. Choisissez votre trajet quand vous êtes encore à quelques cases : dans quelle rangée ou colonne vous tournerez, et de quel côté vous partirez après la bouchée.",
        },
        {
          type: "p",
          text: "Pour un demi-tour rapide, enchaînez les deux virages (par exemple haut, puis gauche). GameLake retient jusqu'à trois virages dans l'ordre : un double appui rapide devient un demi-tour propre au lieu d'un accident. Un virage qui renverrait directement dans votre cou est ignoré.",
        },
      ],
    },
    {
      heading: "Astuce 3 : n'entrez jamais dans une poche plus petite que votre corps",
      blocks: [
        {
          type: "p",
          text: "C'est la règle qui décide des longues parties. Avant de tourner dans un espace fermé, comptez grossièrement ses cases. S'il est plus petit que votre serpent, vous manquerez de place avant que votre queue ne s'écarte pour ouvrir une sortie. Tournez de l'autre côté, même si la nourriture est dans la poche.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            walls: true,
            body: [
              "9,6",
              "8,6",
              "7,6",
              "6,6",
              "5,6",
              "5,7",
              "5,8",
              "5,9",
              "4,9",
              "3,9",
              "2,9",
              "1,9",
              "0,9",
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "0,3",
              "0,2",
              "1,2",
              "2,2",
              "3,2",
              "4,2",
            ],
            danger: ["9,7"],
            path: ["9,5", "9,4", "9,3"],
          },
          alt: "Un plateau de 10 sur 10 avec des murs. Un serpent de 24 cases part du haut à gauche, descend le bord gauche, longe le bas puis remonte et traverse, si bien que sa tête touche le mur de droite. Sous la tête se trouve une poche fermée de 12 cases vides dans le coin en bas à droite, entourée en orange à son entrée. Une ligne pointillée montre la tête qui tourne plutôt vers le haut.",
          caption:
            "Un serpent de 24 cases ne peut pas survivre dans une poche de 12 cases : sa queue ne libère pas de sortie à temps. Tournez vers le haut.",
        },
      ],
    },
    {
      heading: "Astuce 4 : suivez votre queue quand vous êtes long",
      blocks: [
        {
          type: "p",
          text: "Votre queue est la seule partie du serpent qui s'en va toujours. Sur GameLake, vous pouvez même aller sur la case que votre queue quitte, car elle est libre au moment où votre tête arrive (sauf si vous venez de manger : la queue reste alors en place un pas pendant que vous grandissez). Quand vous êtes coincé, suivre votre queue fait gagner du temps jusqu'à ce que l'espace se rouvre.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: [
              "4,4",
              "4,5",
              "4,6",
              "5,6",
              "6,6",
              "6,5",
              "6,4",
              "6,3",
              "5,3",
              "4,3",
            ],
            path: ["4,3", "5,3", "6,3"],
            food: [{ at: "8,1", kind: "berry" }],
          },
          alt: "Un serpent de 10 cases enroulé en petite boucle, la tête tournée vers la case où se trouve le bout de sa queue. Une ligne pointillée suit la queue autour de la boucle.",
          caption:
            "Aller sur la case que la queue quitte est sans danger : une boucle serrée peut tourner en attendant une ouverture.",
        },
      ],
    },
    {
      heading: "Astuce 5 : servez-vous des bords en Facile et en Moyen",
      blocks: [
        {
          type: "p",
          text: "En Facile et en Moyen, il n'y a pas de murs : sortez d'un côté et vous revenez par le côté opposé. Le plateau devient une boucle et offre des raccourcis. Une nourriture près du bord droit est peut-être plus proche en passant à gauche à travers le bord. N'oubliez pas que votre corps traverse aussi : regardez l'autre côté avant de passer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: ["1,4", "0,4", "9,4", "8,4", "7,4", "7,5", "7,6"],
            food: [{ at: "3,4", kind: "apple" }],
            path: ["2,4", "3,4"],
          },
          alt: "Un plateau de 10 sur 10 sans murs. La tête du serpent est près du bord gauche et le reste de son corps continue sur le bord droit, car il vient de traverser le côté du plateau. Une pomme est deux cases devant la tête.",
          caption:
            "La traversée : le serpent est sorti par le bord droit et revenu par la gauche, juste à côté de la pomme.",
        },
      ],
    },
    {
      heading: "Astuce 6 : n'allez à la poire que si la voie est libre",
      blocks: [
        {
          type: "p",
          text: "Une poire dorée apparaît parfois après une bouchée. Il vaut cinq pommes, vous fait grandir de trois cases et entretient votre combo, mais il s'efface au bout d'environ sept secondes. Allez-y quand le trajet est dégagé. Se faufiler dans un passage étroit pour l'attraper, c'est la façon classique de gâcher une longue partie, d'autant qu'il vous rallonge de trois cases d'un coup.",
        },
      ],
    },
    {
      heading: "Le trajet en zigzag pour une partie presque parfaite",
      blocks: [
        {
          type: "p",
          text: "Les très longs serpents ont besoin d'un trajet fixe. Le plus sûr balaie le plateau par rangées, en allers-retours comme on tond une pelouse : le corps reste toujours en lignes parallèles bien rangées et il n'y a jamais de poche où tomber. C'est lent, vous perdrez des combos, mais c'est ainsi que se jouent les plus longues parties.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "9,1",
              "10,1",
              "11,1",
              "12,1",
              "13,1",
              "14,1",
              "14,0",
              "13,0",
              "12,0",
              "11,0",
              "10,0",
              "9,0",
              "8,0",
              "7,0",
              "6,0",
            ],
            food: [{ at: "4,5", kind: "apple" }],
            path: zigzag(8, 1, -1, 5),
          },
          alt: "Un plateau de 15 sur 15 avec des murs. Le serpent longe la rangée du haut vers la droite, puis descend et revient vers la gauche sur la deuxième rangée. Une ligne pointillée prolonge ces allers-retours sur les rangées suivantes.",
          caption:
            "Tondre la pelouse : des rangées entières en allers-retours, pour que le corps ne laisse jamais de trou où se piéger.",
        },
        {
          type: "p",
          text: "Un piège en Difficile : le plateau de 15×15 compte un nombre impair de cases, et une boucle fermée sur une grille passe toujours par un nombre pair de cases. Aucune boucle ne peut donc couvrir les 225 cases, et la toute fin d'une partie parfaite demande toujours un pas hors du schéma.",
        },
      ],
    },
    {
      heading: "Les commandes et autres petits avantages",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dirigez** en glissant sur le plateau, avec les flèches ou Z, Q, S, D (W, A, S, D en QWERTY), ou avec la croix à l'écran.",
            "**Mettez en pause** avec le bouton pause ou la barre d'espace. Le jeu se met aussi en pause tout seul si vous changez d'onglet.",
            "**Commencez en Facile.** Des pas plus lents et des bords qu'on traverse : l'endroit idéal pour prendre les réflexes du bord et de la queue avant les murs du Difficile.",
            "Votre meilleur score est enregistré pour chaque vitesse : comparez ce qui est comparable.",
          ],
        },
        {
          type: "p",
          text: "Curieux de savoir d'où vient le jeu ? Lisez [l'histoire du jeu du serpent](/fr/guides/histoire-du-jeu-du-serpent/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Peut-on vraiment battre le jeu du serpent ?",
      "Seulement en remplissant tout le plateau, ce qui est extrêmement difficile. La plupart des joueurs visent plutôt à battre leur propre record ou une longueur. Sur GameLake, une longueur de 10 compte comme une victoire.",
    ],
    [
      "Quelle est la meilleure stratégie au jeu du serpent ?",
      "Restez sur les bords, laissez le milieu libre, préparez vos virages tôt, n'entrez jamais dans un espace plus petit que votre corps et suivez votre queue quand vous êtes long.",
    ],
    [
      "Comment faire un gros score au jeu du serpent sur GameLake ?",
      "Jouez en Moyen ou en Difficile pour le multiplicateur ×2 ou ×3, mangez à moins de 3,5 secondes d'intervalle pour monter un combo jusqu'à ×5, et attrapez les poires dorées quand la voie est libre.",
    ],
    [
      "Le serpent peut-il traverser les murs ?",
      "En Facile et en Moyen, oui : il réapparaît de l'autre côté. En Difficile, les bords sont des murs pleins et les toucher met fin à la partie.",
    ],
    [
      "Le serpent peut-il faire demi-tour sur lui-même ?",
      "Non. Un virage qui le renverrait directement en arrière est ignoré : impossible de vous cogner dans votre cou en appuyant dans le mauvais sens.",
    ],
  ],
  related: ["snake-game-history", "how-to-win-2048", "bubble-shooter-tips"],
};

export default article;
