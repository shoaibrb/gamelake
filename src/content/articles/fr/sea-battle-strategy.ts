import type { TranslatedArticle } from "../types";

const EMPTY = Array.from({ length: 10 }, () => "..........");

/** Every square where row + column is even: the checkerboard every boat must touch. */
const CHECKER = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 2 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Every third diagonal: enough once the smallest boat left is 3 long. */
const EVERY_THIRD = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 3 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Rows with some squares replaced: [row, col, char]. */
function mark(marks: [number, number, string][]) {
  const rows = EMPTY.map((r) => r.split(""));
  for (const [r, c, ch] of marks) rows[r][c] = ch;
  return rows.map((r) => r.join(""));
}

const article: TranslatedArticle = {
  source: "sea-battle-strategy",
  slug: "strategie-bataille-navale",
  game: "battleship",
  title: "Stratégie à la bataille navale : où tirer et où cacher ses bateaux",
  seoTitle: "Bataille navale : stratégie, tirs et placement | GameLake",
  description:
    "Gagnez plus à la bataille navale : chassez en damier, visez le centre, achevez vite les bateaux et profitez de la règle du contact. Et où cacher sa flotte.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour gagner à la bataille navale, **chassez en damier** : chaque bateau fait au moins deux cases, donc tirer une case sur deux suffit à tous les trouver. Commencez près du **centre**, là où le plus de positions de bateaux se croisent. Après un touché, tirez sur les quatre cases autour, puis **suivez la ligne**. Sur GameLake, les bateaux ne se touchent jamais : ignorez les cases autour d'un bateau coulé.",
  sections: [
    {
      heading: "Les règles qui façonnent la stratégie",
      blocks: [
        {
          type: "p",
          text: "La bataille navale est le grand classique du jeu de devinette naval. Sur GameLake, Hops et vous cachez chacun cinq bateaux sur une carte marine de 10×10, rangées A à J et colonnes 1 à 10 :",
        },
        {
          type: "table",
          head: ["Bateau", "Longueur"],
          rows: [
            ["Bac", "5"],
            ["Remorqueur", "4"],
            ["Voilier", "3"],
            ["Barque", "3"],
            ["Canoë", "2"],
          ],
          caption: "17 cases de bateaux sur 100.",
        },
        {
          type: "p",
          text: "Deux règles comptent le plus pour la stratégie. **Les bateaux ne se touchent jamais**, même pas par un coin : il y a toujours un anneau d'eau libre autour de chacun. Et **un tir touché ou coulé fait rejouer** : achever un bateau rapidement vous garde la main.",
        },
      ],
    },
    {
      heading: "La chasse : tirez en damier",
      blocks: [
        {
          type: "p",
          text: "Imaginez la carte marine comme un échiquier. Un bateau de deux cases ou plus, posé à l'horizontale ou à la verticale, couvre toujours au moins une case foncée **et** une case claire. Si vous ne tirez que sur les cases foncées, vous êtes donc sûr de toucher chaque bateau au moins une fois, en **50 tirs au plus au lieu de 100**.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: CHECKER },
          alt: "Une grille de 10 sur 10 avec une case sur deux teintée en turquoise, en damier, soit 50 cases.",
          caption:
            "Les 50 cases turquoise : chaque bateau de la carte en touche forcément au moins une.",
        },
        {
          type: "p",
          text: "Une fois le canoë coulé, le plus petit bateau restant fait trois cases, et vous pouvez espacer encore plus : une diagonale sur **trois** suffit, soit seulement 34 cases.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: EVERY_THIRD },
          alt: "Une grille de 10 sur 10 avec des lignes diagonales de cases turquoise, une diagonale sur trois, soit 34 cases.",
          caption:
            "Quand il ne reste que des bateaux de 3 cases ou plus, ces 34 cases suffisent à tous les trouver.",
        },
      ],
    },
    {
      heading: "Visez d'abord le centre",
      blocks: [
        {
          type: "p",
          text: "Toutes les cases n'ont pas la même chance de cacher un bateau. Comptez de combien de façons chaque bateau peut couvrir une case, et le centre l'emporte largement : une case de coin ne peut être couverte que de 10 façons par les cinq bateaux, une case centrale de 34. Les bords sont moins probables simplement parce que les bateaux ont moins de façons d'y tenir.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            heat: true,
            numbers: true,
          },
          alt: "Une carte de chaleur de la carte marine vide de 10 sur 10. Chaque case indique de combien de façons les cinq bateaux pourraient la couvrir : 10 dans les coins, jusqu'à 34 dans les quatre cases centrales.",
          caption:
            "Sur une carte vide : de combien de façons les cinq bateaux pourraient couvrir chaque case. Plus l'orange est foncé, plus c'est probable.",
        },
        {
          type: "p",
          text: "Commencez donc votre damier au centre et progressez vers l'extérieur. À mesure que les tirs à l'eau s'accumulent, recomptez dans votre tête : une case encerclée de tirs à l'eau ne peut plus contenir le bac, si bien que les grandes étendues d'eau libre deviennent les meilleures cibles. C'est exactement ainsi que joue Hops en **Difficile**.",
        },
      ],
    },
    {
      heading: "Le ciblage : après un touché",
      blocks: [
        {
          type: "p",
          text: "Un touché vous dit qu'un bateau est là, mais pas dans quel sens il est posé. Tirez sur les **quatre voisines** (haut, bas, gauche, droite), jamais en diagonale : les bateaux ne se plient pas. Quand un deuxième touché révèle la direction, continuez sur cette ligne jusqu'à un tir à l'eau, puis revenez essayer l'autre bout.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [3, 4, "*"],
                  [5, 4, "*"],
                  [4, 3, "*"],
                  [4, 5, "*"],
                ]),
              },
              alt: "Un touché en E5, avec des anneaux de cible vert clair sur les quatre cases voisines : D5, F5, E4 et E6.",
              caption: "Un touché en E5 : essayez les quatre cases autour.",
            },
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [4, 5, "x"],
                  [3, 4, "o"],
                  [4, 3, "*"],
                  [4, 6, "*"],
                ]),
              },
              alt: "Des touchés en E5 et E6 et un tir à l'eau en D5. Des anneaux vert clair marquent E4 et E7, les deux bouts de la ligne.",
              caption:
                "Un deuxième touché en E6 : le bateau est à l'horizontale, tirez aux bouts, E4 et E7.",
            },
          ],
        },
        {
          type: "tip",
          text: "Comme un touché fait rejouer, un ciblage bien mené peut couler un bateau entier en un seul tour.",
        },
      ],
    },
    {
      heading: "Profitez de la règle des bateaux qui ne se touchent pas",
      blocks: [
        {
          type: "p",
          text: "Quand un bateau coule, toutes les cases qui le touchent, coins compris, sont forcément de l'eau. Barrez-les et n'y gaspillez aucun tir. Autour d'un bac coulé en pleine eau, cela fait jusqu'à 16 cases sur lesquelles vous n'aurez jamais besoin de tirer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: mark([
              [2, 3, "x"],
              [2, 4, "x"],
              [2, 5, "x"],
              [1, 2, "-"],
              [1, 3, "-"],
              [1, 4, "-"],
              [1, 5, "-"],
              [1, 6, "-"],
              [2, 2, "-"],
              [2, 6, "-"],
              [3, 2, "-"],
              [3, 3, "-"],
              [3, 4, "-"],
              [3, 5, "-"],
              [3, 6, "-"],
            ]),
            boats: [{ r: 2, c: 3, len: 3 }],
          },
          alt: "Un bateau de trois cases coulé de C4 à C6, avec un touché sur chaque case. Les douze cases autour, de B3 à D7, sont barrées car vides.",
          caption:
            "Un voilier coulé en C4–C6 : les 12 cases barrées autour ne peuvent pas cacher de bateau.",
        },
        {
          type: "p",
          text: "La même règle aide pendant la chasse. Une case coincée entre l'anneau d'un bateau coulé et le bord peut être trop petite pour tous les bateaux encore à flot : vous pouvez l'ignorer aussi.",
        },
      ],
    },
    {
      heading: "Où cacher ses bateaux",
      blocks: [
        {
          type: "p",
          text: "Sur GameLake, pas besoin de déplacer les bateaux : vous appuyez sur **Mélanger les bateaux** jusqu'à ce que la disposition vous plaise, et chaque disposition respecte la règle des bateaux qui ne se touchent pas. La question est donc : quel mélange garder ?",
        },
        {
          type: "ul",
          items: [
            "**Contre Hops en Difficile, privilégiez les bords.** En Difficile, il vise là où les bateaux ont le plus de chances de tenir, c'est-à-dire le centre. Sur 3 000 parties de test jouées avec le code du jeu, les flottes qui avaient au moins la moitié de leurs cases au bord tenaient environ quatre tirs de plus contre le Difficile que celles qui en avaient moins d'un cinquième.",
            "**En Facile et en Moyen, ça change à peine.** En Facile, Hops tire au hasard ; en Moyen, il chasse en damier : aucune disposition n'est beaucoup plus sûre qu'une autre. Dans nos parties de test, l'écart était d'environ un tir.",
            "**Contre des humains, évitez les motifs.** Cinq bateaux alignés, ou la même disposition à chaque partie, finissent par être repérés. Mélangez bords et pleine eau, horizontal et vertical.",
            "**Cachez bien le canoë.** Avec ses deux cases, c'est le bateau le plus difficile à trouver : contre le Difficile, il était le dernier à flot dans plus de la moitié de nos parties de test, et un bateau encore à flot, c'est une partie pas encore perdue.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            boats: [
              { r: 9, c: 2, len: 5 },
              { r: 1, c: 9, len: 4, vertical: true },
              { r: 0, c: 1, len: 3 },
              { r: 4, c: 0, len: 3, vertical: true },
              { r: 5, c: 5, len: 2, vertical: true },
            ],
          },
          alt: "Une flotte placée surtout le long des bords : le bac de J3 à J7, le remorqueur de B10 à E10, un bateau de trois cases de A2 à A4, un autre de E1 à G1, et le canoë en pleine eau en F6 et G6.",
          caption:
            "Une disposition adaptée au Difficile : quatre bateaux sur les bords, aucun ne se touchant, et le canoë en pleine eau pour que le motif ne soit pas trop évident.",
        },
      ],
    },
    {
      heading: "Comment joue Hops",
      blocks: [
        {
          type: "table",
          head: ["Niveau", "Comment Hops chasse", "Après un touché"],
          rows: [
            ["Facile", "Cases au hasard", "Il achève le bateau"],
            [
              "Moyen",
              "Cases au hasard sur le damier, en ignorant l'eau autour des bateaux coulés",
              "Il achève le bateau",
            ],
            [
              "Difficile",
              "La case où tiennent le plus de positions de bateaux, recalculée après chaque tir",
              "Il achève le bateau",
            ],
          ],
        },
        {
          type: "p",
          text: "Pour battre le Difficile, il faut chasser au moins aussi bien que lui : le damier, le centre d'abord et la règle des bateaux qui ne se touchent pas, tout à la fois. Si vous aimez les jeux de logique et de probabilités, [comment gagner au démineur](/fr/guides/comment-gagner-au-demineur/) fait appel au même type de réflexion, et [comment gagner aux dames](/fr/guides/comment-gagner-aux-dames/) et [gagner au 4 en ligne](/fr/guides/comment-gagner-au-4-en-ligne/) sont de bons défis suivants contre Hops.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie à la bataille navale ?",
      "Chassez en damier en partant du centre, tirez sur les quatre voisines après un touché et suivez la ligne, et ignorez toutes les cases qui touchent un bateau coulé.",
    ],
    [
      "Où placer ses bateaux à la bataille navale ?",
      "Aucune case n'est sûre à coup sûr, mais contre un adversaire qui raisonne en probabilités, comme Hops en Difficile, les bateaux au bord tiennent un peu plus longtemps car le centre est fouillé en premier. Contre des humains, évitez les motifs prévisibles.",
    ],
    [
      "Quel est le meilleur premier tir ?",
      "L'une des quatre cases centrales (E5, E6, F5 ou F6). Elles peuvent être couvertes par plus de positions de bateaux que toutes les autres.",
    ],
    [
      "Les bateaux peuvent-ils se toucher à la bataille navale ?",
      "Pas sur GameLake : les bateaux ne se touchent jamais, même par les coins. Certaines règles sur table le permettent : mettez-vous d'accord avant de jouer entre amis.",
    ],
    [
      "Rejoue-t-on après un touché ?",
      "Sur GameLake, oui : un tir touché ou coulé vous permet de tirer à nouveau. Après un tir à l'eau, c'est au tour de l'autre joueur.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-checkers",
  ],
};

export default article;
