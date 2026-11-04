import type { TranslatedArticle } from "../types";
import { START_POSITION } from "../en/how-to-set-up-a-chess-board";

const article: TranslatedArticle = {
  source: "how-to-set-up-a-chess-board",
  slug: "disposition-echiquier",
  game: "chess",
  title: "Disposition de l'échiquier : placer les pièces (avec schémas)",
  seoTitle: "Disposition de l'échiquier : placer les pièces | GameLake",
  description:
    "Une case blanche à votre droite, les tours dans les coins, la dame sur sa couleur. Et aussi : qui commence et combien de cases compte l'échiquier.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Placez l'échiquier de façon que chaque joueur ait une **case blanche dans le coin en bas à droite**. Remplissez la deuxième rangée de pions. Sur la rangée du fond, mettez les tours dans les coins, puis les cavaliers, puis les fous, et la **dame sur la case de sa couleur** (dame blanche sur case blanche, dame noire sur case noire), le roi prenant la dernière case. Les Blancs jouent toujours en premier.",
  sections: [
    {
      heading: "Étape 1 : tourner l'échiquier dans le bon sens",
      blocks: [
        {
          type: "p",
          text: "Un échiquier compte 8 rangées et 8 colonnes de cases claires et foncées en alternance. Avant de poser la moindre pièce, tournez-le pour que chaque joueur ait une **case blanche dans le coin à sa droite**. Le moyen mnémotechnique habituel : « blanc à droite ».",
        },
        {
          type: "p",
          text: "C'est l'erreur d'installation la plus fréquente, et elle compte : avec l'échiquier tourné, les rois et les dames se retrouvent sur les mauvaises cases, et toutes les ouvertures que vous apprendrez auront l'air fausses.",
        },
      ],
    },
    {
      heading: "Étape 2 : aligner les pions",
      blocks: [
        {
          type: "p",
          text: "Chaque joueur a huit pions. Posez-les sur l'avant-dernière rangée de votre côté : la **deuxième rangée** pour les Blancs et la septième pour les Noirs (en comptant depuis le côté des Blancs). Les pions forment un mur devant les grosses pièces.",
        },
      ],
    },
    {
      heading: "Étape 3 : installer la rangée du fond",
      blocks: [
        {
          type: "p",
          text: "La rangée du fond est la même pour les deux joueurs, en partant de chaque coin vers le centre :",
        },
        {
          type: "ol",
          items: [
            "Les **tours** vont dans les deux coins.",
            "Les **cavaliers** (les chevaux) se placent à côté des tours.",
            "Les **fous** se placent à côté des cavaliers. Vous en aurez un sur une case blanche et un sur une case noire.",
            "La **dame** va sur l'une des deux cases du milieu : celle de sa couleur. La dame blanche commence sur une case blanche, la dame noire sur une case noire. Retenez « la dame sur sa couleur ».",
            "Le **roi** prend la dernière case libre, à côté de la dame.",
          ],
        },
        {
          type: "p",
          text: "Si tout est bien placé, les deux rois se font face sur la même colonne, et les deux dames aussi.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: START_POSITION },
          alt: "Position de départ aux échecs. Les Blancs sur les rangées 1 et 2 : tours en a1 et h1, cavaliers en b1 et g1, fous en c1 et f1, dame en d1, roi en e1, pions sur la rangée 2. Les Noirs en miroir sur les rangées 8 et 7, avec la dame en d8 et le roi en e8.",
          caption:
            "La position de départ. La dame blanche est en d1 (case blanche), la dame noire en d8 (case noire). Les rois se font face sur la colonne e.",
        },
      ],
    },
    {
      heading: "Où commence chaque pièce (aide-mémoire)",
      blocks: [
        {
          type: "p",
          text: "Les joueurs d'échecs nomment les cases avec une lettre pour la colonne (de a à h, à partir de la gauche des Blancs) et un chiffre pour la rangée (de 1 à 8, à partir du côté des Blancs). Avec ce système, la disposition est la suivante :",
        },
        {
          type: "table",
          head: ["Pièce", "Par camp", "Case des Blancs", "Case des Noirs"],
          rows: [
            ["Roi", "1", "e1", "e8"],
            ["Dame", "1", "d1", "d8"],
            ["Tours", "2", "a1, h1", "a8, h8"],
            ["Fous", "2", "c1, f1", "c8, f8"],
            ["Cavaliers", "2", "b1, g1", "b8, g8"],
            ["Pions", "8", "de a2 à h2", "de a7 à h7"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ra1", "Nb1", "Bc1", "Qd1", "Ke1", "Bf1", "Ng1", "Rh1"],
            ranks: [1],
            highlight: ["d1", "h1"],
          },
          alt: "La rangée du fond des Blancs, de a1 à h1 : tour, cavalier, fou, dame, roi, fou, cavalier, tour. La case de la dame, d1, et le coin h1 sont mis en évidence : ce sont deux cases blanches.",
          caption:
            "La rangée du fond des Blancs. Les deux vérifications à faire : h1 (le coin de droite) est blanc, et la dame est sur une case blanche.",
        },
      ],
    },
    {
      heading: "Qui commence aux échecs ?",
      blocks: [
        {
          type: "p",
          text: "**Les Blancs jouent toujours en premier.** Ensuite, les joueurs jouent chacun leur tour, un coup chacun. Dans une partie amicale, vous pouvez tirer à pile ou face ou cacher un pion dans chaque main pour décider qui prend les Blancs, puis échanger les couleurs à la partie suivante. En tournoi, ce sont les organisateurs qui décident, en veillant à ce que chacun ait sa juste part de parties avec les Blancs.",
        },
        {
          type: "p",
          text: "Jouer en premier donne un léger avantage : c'est pourquoi on alterne les couleurs sur une série de parties.",
        },
      ],
    },
    {
      heading: "Combien de cases et de pièces ?",
      blocks: [
        {
          type: "ul",
          items: [
            "**64 cases :** 8 rangées de 8, dont 32 claires et 32 foncées.",
            "**32 pièces :** 16 par joueur, soit 1 roi, 1 dame, 2 tours, 2 fous, 2 cavaliers et 8 pions.",
            "**204 carrés**, c'est la réponse à la version devinette de la question. Si l'on compte tous les carrés de toutes les tailles qu'on peut trouver sur l'échiquier (64 de 1×1, 49 de 2×2, et ainsi de suite jusqu'à l'unique 8×8), on obtient 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204.",
          ],
        },
      ],
    },
    {
      heading: "Liste de vérification express",
      blocks: [
        {
          type: "ul",
          items: [
            "Une case blanche dans votre coin de droite.",
            "Les pions sur la deuxième rangée.",
            "Tour, cavalier, fou, de chaque coin vers le centre.",
            "La dame sur sa couleur, le roi à côté d'elle.",
            "Les rois face à face, les dames face à face.",
            "Les Blancs jouent.",
          ],
        },
        {
          type: "p",
          text: "Une fois les pièces en place, l'étape suivante consiste à apprendre [le déplacement de chaque pièce](/fr/guides/deplacement-des-pieces-aux-echecs/). Si vous voulez simplement jouer, GameLake installe l'échiquier pour vous : lancez une partie contre Hops la grenouille en Facile, Moyen ou Difficile, ou affrontez un ami sur le même écran.",
        },
      ],
    },
  ],
  faq: [
    [
      "Dans quel sens se place un échiquier ?",
      "Tournez-le pour que chaque joueur ait une case blanche dans le coin en bas à droite. La règle : « blanc à droite ».",
    ],
    [
      "La dame se place-t-elle à gauche ou à droite du roi ?",
      "Cela dépend de votre couleur. La dame commence toujours sur la case de sa couleur : la dame blanche sur la case blanche d1, à gauche du roi vue du côté des Blancs ; la dame noire sur la case noire d8, à droite du roi vue du côté des Noirs.",
    ],
    [
      "Qui commence aux échecs, les blancs ou les noirs ?",
      "Les Blancs jouent toujours en premier. Les joueurs échangent généralement les couleurs après chaque partie.",
    ],
    [
      "Combien y a-t-il de cases sur un échiquier ?",
      "64 cases, 32 claires et 32 foncées. Si l'on compte les carrés de toutes les tailles (2×2, 3×3 et ainsi de suite), il y en a 204.",
    ],
    [
      "Combien y a-t-il de pièces aux échecs ?",
      "32 au total, 16 par joueur : 8 pions, 2 tours, 2 cavaliers, 2 fous, 1 dame et 1 roi.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
