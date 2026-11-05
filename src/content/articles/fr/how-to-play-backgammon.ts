import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-play-backgammon",
  slug: "comment-jouer-au-backgammon",
  game: "backgammon",
  title: "Comment jouer au backgammon : les règles pour débutants",
  seoTitle: "Comment jouer au backgammon : les règles | GameLake",
  description:
    "Les règles du backgammon pas à pas : le plateau, avancer selon les dés, les doubles, frapper un pion seul, la barre, sortir ses pions, gammon et videau.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Le backgammon est une course à deux joueurs : chacun a **15 pions** et les fait avancer autour du plateau selon **deux dés**, vers son propre **jan intérieur**. Chaque dé est un déplacement à part, et **un double se joue quatre fois**. Vous ne pouvez pas vous poser sur une flèche tenue par **deux pions adverses ou plus**, mais vous poser sur un pion **seul** le **frappe** : il part sur la barre, et son propriétaire doit le faire rentrer avant de jouer quoi que ce soit d'autre. Quand tous vos pions sont rentrés, vous les **sortez** ; le premier qui sort ses 15 pions gagne.",
  sections: [
    {
      heading: "Le plateau et la position de départ",
      blocks: [
        {
          type: "p",
          text: "Le plateau compte **24 triangles étroits** appelés flèches, en quatre quarts de six. La bande du milieu est la **barre**. Chaque joueur commence avec 15 pions : **2 sur la flèche 24, 5 sur la flèche 13, 3 sur la flèche 8 et 5 sur la flèche 6**, en comptant depuis son propre côté. Votre **jan intérieur** correspond aux flèches 1 à 6.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START },
          alt: "Un plateau de backgammon en position de départ. Vos pions verts : 2 sur la flèche 24, 5 sur la flèche 13, 3 sur la flèche 8 et 5 sur la flèche 6. Les pions bruns de Hops sont placés en miroir : 2 sur la flèche 1, 5 sur la flèche 12, 3 sur la flèche 17 et 5 sur la flèche 19.",
          caption: "La position de départ de votre côté : le vert va de 24 à 1, le brun dans l'autre sens.",
        },
        {
          type: "p",
          text: "Vous installez un vrai plateau ? Notre guide sur le [placement des pions au backgammon](/fr/guides/placement-pions-backgammon/) le détaille pion par pion.",
        },
      ],
    },
    {
      heading: "Qui commence ?",
      blocks: [
        {
          type: "p",
          text: "Chaque joueur lance **un dé**. Le plus haut commence et joue **les deux nombres obtenus** comme premier coup. En cas d'égalité, on relance.",
        },
      ],
    },
    {
      heading: "Déplacer les pions",
      blocks: [
        {
          type: "ul",
          items: [
            "Chaque dé est **un déplacement** : avec un 5 et un 3, vous avancez un pion de 5 flèches et un autre de 3, ou un seul pion de 5 puis de 3 (8 en tout).",
            "Vous avancez vers votre jan intérieur : de la flèche 24 jusqu'à la flèche 1.",
            "Un pion peut se poser sur une **flèche vide**, sur une flèche **qui est déjà à vous** ou sur une flèche avec **un seul** pion adverse. Il ne peut pas se poser sur une flèche avec **deux pions adverses ou plus**.",
            "Un **double** se joue quatre fois : un double 4 donne quatre déplacements de 4.",
            "Vous devez jouer **les deux dés** si vous le pouvez. Si un seul peut être joué, vous devez jouer le **plus fort** quand c'est possible.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, dice: [3, 1], arrows: [[8, 5], [6, 5]], ring: [5] },
          alt: "La position de départ avec un lancer de 3 et 1. Des flèches montrent un pion qui va de la flèche 8 à la flèche 5 et un autre de la flèche 6 à la flèche 5, teintée en vert clair.",
          caption: "La meilleure ouverture avec 3-1 : un pion 8 → 5 et un autre 6 → 5. Deux pions sur une flèche en font votre case.",
        },
      ],
    },
    {
      heading: "Pions seuls, frapper et la barre",
      blocks: [
        {
          type: "p",
          text: "Un pion seul sur une flèche est un **pion découvert** (blot en anglais). Si votre adversaire s'y pose, il est **frappé** et part sur la **barre**. Au tour suivant, vous devez le faire rentrer **avant de déplacer quoi que ce soit d'autre** : il rentre dans le jan intérieur adverse, sur la flèche qui correspond à un dé (un 3 le fait rentrer sur la flèche 3 adverse, qui est votre flèche 22). Si les deux dés tombent sur des flèches bloquées, vous passez votre tour.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "backgammon",
            you: { 13: 4, 8: 3, 6: 5, 24: 2, 9: 1 },
            opp: { 1: 2, 12: 5, 17: 3, 19: 4, 15: 1 },
            dice: [6, 4],
            arrows: [[13, 9]],
            warn: [15],
          },
          alt: "En milieu de partie : vous avez un pion seul sur la flèche 9, qui vient d'arriver de la flèche 13. Hops a lui aussi un pion brun seul sur la flèche 15, teintée en orange.",
          caption: "Les pions seuls sont risqués : deux pions sur une flèche sont à l'abri, un seul peut être frappé et envoyé sur la barre.",
        },
      ],
    },
    {
      heading: "Sortir les pions",
      blocks: [
        {
          type: "p",
          text: "Quand **vos 15 pions** sont dans votre jan intérieur, vous pouvez commencer à **les sortir** : un dé sort un pion de la flèche correspondante (un 4 sort un pion de la flèche 4). S'il n'y a pas de pion sur cette flèche, vous devez déplacer un pion d'une flèche plus haute. S'il n'y en a pas plus haut non plus, vous pouvez sortir un pion de votre flèche la plus haute. Si l'un de vos pions est frappé pendant la sortie, il doit revenir jusque dans votre jan intérieur avant que vous puissiez continuer.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 6: 2, 5: 3, 4: 2, 2: 3, 1: 1 }, opp: { 19: 3, 20: 4, 22: 2 }, dice: [5, 3], arrows: [[5, 0], [6, 3]] },
          alt: "Tous vos pions sont dans votre jan intérieur, sur les flèches 1 à 6. Avec un lancer de 5 et 3, un pion sort de la flèche 5 et un autre va de la flèche 6 à la flèche 3.",
          caption: "Un 5 sort un pion de la flèche 5. Le 3 pourrait sortir un pion de la flèche 3 ; comme il n'y en a pas, on avance un pion à la place.",
        },
      ],
    },
    {
      heading: "Gagner : partie simple, gammon et backgammon",
      blocks: [
        {
          type: "table",
          head: ["Résultat", "Quand", "Points"],
          rows: [
            ["Partie simple", "Le perdant a sorti au moins un pion", "1"],
            ["Gammon", "Le perdant n'a sorti aucun pion", "2"],
            ["Backgammon", "Le perdant n'a sorti aucun pion et en a encore un sur la barre ou dans le jan intérieur du gagnant", "3"],
          ],
          caption: "Les points sont multipliés par le videau.",
        },
      ],
    },
    {
      heading: "Le videau et les matchs",
      blocks: [
        {
          type: "p",
          text: "La plupart des parties se jouent dans un **match** en un nombre de points fixé (sur GameLake : 1, 3 ou 5). Avant de lancer les dés, un joueur peut **doubler** l'enjeu avec le videau. L'adversaire **accepte** (la partie vaut deux fois plus et le videau est à lui) ou **abandonne** (et perd la partie à la valeur actuelle). Quand un joueur est à un point de gagner le match, la partie suivante est la **partie Crawford** : on ne peut pas doubler pendant cette partie.",
        },
        {
          type: "p",
          text: "Prêt à jouer ? Avec le [backgammon de GameLake](/fr/jeux/backgammon/), vous affrontez Hops la grenouille à trois niveaux, vous passez le téléphone à un ami ou vous jouez en ligne avec des dés lancés par le serveur. **Apprends-moi** vous propose un coup et explique pourquoi. Lisez ensuite notre guide de [stratégie au backgammon](/fr/guides/strategie-backgammon/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien de pions a chaque joueur au backgammon ?",
      "Quinze. Ils partent de quatre flèches : 2 sur votre flèche 24, 5 sur la flèche 13, 3 sur la flèche 8 et 5 sur la flèche 6.",
    ],
    [
      "Que se passe-t-il quand on fait un double au backgammon ?",
      "On joue le nombre quatre fois. Un double 3 donne quatre déplacements de 3, à répartir entre vos pions comme vous voulez.",
    ],
    [
      "Peut-on se poser sur une flèche avec un seul pion adverse ?",
      "Oui. Ce pion est découvert : s'y poser le frappe, et il part sur la barre.",
    ],
    [
      "Et si on ne peut pas jouer au backgammon ?",
      "Si aucun coup n'est possible, vous passez votre tour. Si un seul dé peut être joué, vous devez le jouer (le plus fort quand c'est possible).",
    ],
    [
      "Qu'est-ce qu'un gammon au backgammon ?",
      "Gagner avant que l'adversaire ait sorti un seul pion. Cela vaut 2 points, et un backgammon 3.",
    ],
    [
      "Le tavla, c'est le backgammon ?",
      "Oui. Tavla est le nom turc, et le jeu standard est le même. Dans les cafés turcs, on laisse souvent le videau de côté. Le jacquet, en revanche, est un jeu cousin aux règles différentes.",
    ],
  ],
  related: ["how-to-set-up-backgammon", "backgammon-strategy", "how-to-play-checkers", "how-to-play-ludo"],
};

export default article;
