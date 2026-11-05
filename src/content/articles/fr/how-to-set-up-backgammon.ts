import type { TranslatedArticle } from "../types";

const START = { you: { 24: 2, 13: 5, 8: 3, 6: 5 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 } };

const article: TranslatedArticle = {
  source: "how-to-set-up-backgammon",
  slug: "placement-pions-backgammon",
  game: "backgammon",
  title: "Placement des pions au backgammon : la position de départ",
  seoTitle: "Placement des pions au backgammon | GameLake",
  description:
    "Placer les pions du backgammon en quatre étapes : 2 sur la flèche 24, 5 sur la 13, 3 sur la 8 et 5 sur la 6, avec un schéma et un moyen mnémotechnique.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Pour installer le backgammon, chaque joueur place ses **15 pions** ainsi, en comptant les flèches depuis son côté : **2 sur la flèche 24, 5 sur la flèche 13, 3 sur la flèche 8 et 5 sur la flèche 6**. Les pions de l'adversaire sont placés en miroir. Votre **jan intérieur** (flèches 1 à 6) est à votre droite si vous jouez dans le sens inverse des aiguilles d'une montre, et les deux couleurs avancent en sens opposés.",
  sections: [
    {
      heading: "La position de départ en un coup d'œil",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "backgammon", ...START, ring: [24, 13, 8, 6] },
          alt: "Un plateau de backgammon prêt à jouer. Vos pions verts sont sur quatre flèches teintées en vert clair : 2 sur la flèche 24, 5 sur la flèche 13, 3 sur la flèche 8 et 5 sur la flèche 6. Les pions bruns de Hops sont en miroir sur les flèches 1, 12, 17 et 19.",
          caption: "Vert (vous) : 2 sur 24, 5 sur 13, 3 sur 8, 5 sur 6. Le brun est l'image miroir.",
        },
        {
          type: "table",
          head: ["Flèche (de votre côté)", "Vos pions", "Nom"],
          rows: [
            ["24", "2", "Pions arrière (coureurs), au fond du jan intérieur adverse"],
            ["13", "5", "Le milieu du plateau, dans le jan extérieur adverse"],
            ["8", "3", "Dans votre jan extérieur, à côté de la barre"],
            ["6", "5", "Dans votre jan intérieur"],
          ],
          caption: "2 + 5 + 3 + 5 = 15 pions.",
        },
      ],
    },
    {
      heading: "La mise en place étape par étape",
      blocks: [
        {
          type: "ol",
          items: [
            "**Asseyez-vous face à face**, le plateau entre vous. Choisissez votre sens de jeu : en général, votre jan intérieur est à votre droite.",
            "**Numérotez les flèches** dans votre tête, de 1 (votre coin droit, le plus proche) à 24 (votre coin droit, le plus éloigné), en faisant le tour du plateau.",
            "**Placez 5 pions sur votre flèche 6**, la sixième flèche depuis votre coin, à côté de la barre.",
            "**Placez 3 pions sur votre flèche 8**, juste de l'autre côté de la barre.",
            "**Placez 5 pions sur votre flèche 13**, à l'extrémité éloignée du plateau, sur votre gauche.",
            "**Placez 2 pions sur votre flèche 24**, dans le coin éloigné à votre droite.",
            "Votre adversaire fait de même depuis son côté. Vérifiez que chacune de vos piles est **juste en face** d'une des siennes.",
          ],
        },
      ],
    },
    {
      heading: "Un moyen de s'en souvenir : 2-5-3-5",
      blocks: [
        {
          type: "p",
          text: "Lisez les piles depuis le coin éloigné jusqu'à votre jan intérieur : **2, 5, 3, 5** sur les flèches **24, 13, 8, 6**. Autre façon de le voir : la moitié du plateau la plus proche de vous porte **8** de vos pions (5 et 3, de chaque côté de la barre), et la moitié éloignée en porte **7** (5 et 2). La plupart des joueurs le retiennent après une ou deux mises en place.",
        },
        {
          type: "tip",
          text: "Vérification rapide : sur un plateau bien installé, chacune de vos piles est juste en face d'une pile adverse, et les deux piles de 5 de chaque joueur sont de part et d'autre du plateau.",
        },
      ],
    },
    {
      heading: "Dans quel sens avancent les pions ?",
      blocks: [
        {
          type: "p",
          text: "Vous déplacez vos pions de votre flèche 24 jusqu'à votre flèche 1, en faisant le tour du plateau en fer à cheval, puis vous les sortez. Votre adversaire avance dans l'autre sens. Votre jan intérieur peut être à droite ou à gauche, tant que les deux joueurs sont en miroir ; sur GameLake, votre jan intérieur est toujours en bas à droite.",
        },
      ],
    },
    {
      heading: "Les erreurs de placement fréquentes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Inverser le 3 et le 5** près de votre jan intérieur : c'est 5 sur la flèche 6 et 3 sur la flèche 8.",
            "**Mettre les piles de 5 des deux joueurs sur la même flèche** : les piles se font face d'un bord à l'autre du plateau, elles ne partagent jamais une flèche.",
            "**Mauvais sens** : si vos 2 pions arrière sont dans *votre* jan intérieur, le plateau est installé pour l'autre sens.",
          ],
        },
        {
          type: "p",
          text: "Sur le [backgammon de GameLake](/fr/jeux/backgammon/), le plateau se met en place tout seul : vous pouvez jouer tout de suite. Pour les règles, lisez [comment jouer au backgammon](/fr/guides/comment-jouer-au-backgammon/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien de pions faut-il mettre sur chaque flèche au backgammon ?",
      "2 sur la flèche 24, 5 sur la flèche 13, 3 sur la flèche 8 et 5 sur la flèche 6, en comptant depuis votre côté : 15 en tout.",
    ],
    [
      "Où se trouve le jan intérieur au backgammon ?",
      "En général à votre droite, de votre côté. Il peut être à gauche si les deux joueurs l'installent en miroir ; l'important est d'avancer vers lui.",
    ],
    [
      "Les deux joueurs placent-ils leurs pions de la même façon ?",
      "Oui, chacun depuis son côté : les deux positions sont en miroir et chaque pile fait face à une pile adverse.",
    ],
    [
      "Comment retenir la position de départ du backgammon ?",
      "2-5-3-5 sur les flèches 24, 13, 8 et 6, en lisant depuis le coin éloigné vers votre jan intérieur.",
    ],
  ],
  related: ["how-to-play-backgammon", "backgammon-strategy", "how-to-set-up-a-chess-board", "how-to-set-up-solitaire"],
};

export default article;
