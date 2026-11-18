import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mahjong-solitaire",
  slug: "regles-du-mahjong-solitaire",
  game: "mahjong",
  title: "Règles du Mahjong solitaire : comment jouer",
  seoTitle: "Règles du Mahjong solitaire : tuiles et paires | GameLake",
  description:
    "Les règles du Mahjong solitaire : associez des paires de tuiles libres jusqu'à vider le plateau. Tuiles libres, paires et différences avec le Mahjong.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Le Mahjong solitaire est un jeu d'association pour un joueur : on vide une pyramide de tuiles en retirant des **paires de tuiles identiques**. On ne peut prendre qu'une tuile **libre**, sans **rien dessus** et avec son **côté gauche ou droit dégagé**. N'importe quelle fleur va avec n'importe quelle fleur, et n'importe quelle saison avec n'importe quelle saison. Il utilise les tuiles du mahjong, mais n'a rien à voir avec les règles du Mahjong à quatre joueurs.",
  sections: [
    {
      heading: "Le Mahjong solitaire n'est pas le Mahjong",
      blocks: [
        {
          type: "p",
          text: "Les noms prêtent beaucoup à confusion. Le **Mahjong** est un jeu à quatre joueurs qui a pris forme en Chine au XIXe siècle : on pioche et on défausse des tuiles pour constituer une main gagnante, un peu comme au rami. Le **Mahjong solitaire** n'emprunte que les tuiles. On joue seul, il n'y a pas de main, et tout le jeu consiste à repérer des paires.",
        },
        {
          type: "p",
          text: "Il est aussi bien plus jeune. La première version était un jeu informatique appelé Mah-Jongg, écrit par Brodie Lockard en 1981 pour le système PLATO, et il est devenu célèbre sous le nom de Shanghai, sorti par Activision en 1986. Aujourd'hui, on l'appelle souvent simplement Mahjong : c'est pourquoi la version de GameLake se nomme Mahjong solitaire.",
        },
      ],
    },
    {
      heading: "Les règles",
      blocks: [
        {
          type: "ol",
          items: [
            "Les tuiles sont empilées au départ en une disposition de plusieurs étages.",
            "Choisissez **deux tuiles identiques** qui sont toutes deux **libres**. Elles quittent le plateau.",
            "Continuez à associer des paires jusqu'à ce que le plateau soit vide. C'est gagné.",
            "S'il ne reste aucune paire libre, vous êtes bloqué. Dans les versions les plus strictes, c'est la fin ; beaucoup, dont GameLake, permettent de **Mélanger** les tuiles restantes.",
          ],
        },
        {
          type: "p",
          text: "Pas de limite de temps ni d'ordre à respecter : la seule vraie règle à apprendre, c'est ce qui rend une tuile libre.",
        },
      ],
    },
    {
      heading: "Qu'est-ce qu'une tuile libre ?",
      blocks: [
        {
          type: "p",
          text: "Une tuile est libre quand ces deux conditions sont réunies :",
        },
        {
          type: "ul",
          items: [
            "**Rien n'est posé dessus**, même en partie.",
            "**Son côté gauche ou son côté droit est dégagé** : aucune tuile ne la touche sur au moins l'un de ces deux côtés. Les tuiles au-dessus et en dessous d'elle sur l'image ne comptent pas.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 P2 K3 L4 P5", "F3 L6 G1 K7 F1"],
              [". . S1 . .", ". . . . ."],
            ],
            pick: ["0,1,0", "4,1,0"],
          },
          alt: "Deux rangées de cinq tuiles, avec une tuile de saison (le printemps) posée au milieu de la rangée du haut. Les tuiles aux bouts de chaque rangée et la tuile du dessus sont claires ; les tuiles du milieu sont assombries. Les deux tuiles de fleur aux bouts de la rangée du bas sont entourées en vert clair.",
          caption:
            "Les tuiles claires sont libres : les bouts des rangées et la tuile du dessus. Les deux fleurs aux bouts de la rangée du bas forment une paire, même si ce sont des fleurs différentes.",
        },
        {
          type: "p",
          text: "Sur l'image, le 3 de bambou au milieu de la rangée du haut est bloqué deux fois : une tuile est posée dessus et ses deux côtés sont couverts. Les tuiles à côté de lui, comme le 2 de cercles, ne sont bloquées que par leurs voisines : retirez le 1 de caractères au bout de la rangée et le 2 de cercles devient libre.",
        },
        {
          type: "tip",
          text: "Au niveau Facile de GameLake, les tuiles bloquées sont assombries exactement comme ici : vous voyez d'un coup d'œil ce qui est jouable. En Moyen et en Difficile, c'est à vous de le voir.",
        },
      ],
    },
    {
      heading: "Quelles tuiles vont ensemble ?",
      blocks: [
        {
          type: "p",
          text: "La plupart des tuiles ne vont qu'avec leur **jumelle exacte** : même image, même chiffre. Les exceptions sont les tuiles bonus : **les quatre fleurs vont toutes ensemble**, de même que **les quatre saisons**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              [
                "L1 L2 L3 L4 L5 L6 L7 L8 L9",
                "P1 P2 P3 P4 P5 P6 P7 P8 P9",
                "K1 K2 K3 K4 K5 K6 K7 K8 K9",
                "WN WE WS WW G1 G2 G3 . .",
                "F1 F2 F3 F4 S1 S2 S3 S4 .",
              ],
            ],
            dim: false,
          },
          alt: "Toutes les sortes de tuiles de mahjong de GameLake : caractères de 1 à 9, cercles de 1 à 9, bambous de 1 à 9, quatre vents, trois dragons (rouge, vert, blanc), quatre fleurs et quatre saisons.",
          caption:
            "Les tuiles de GameLake, peintes comme de la porcelaine bleue et blanche : trois familles de neuf (caractères, cercles, bambous), quatre vents, trois dragons, quatre fleurs et quatre saisons.",
        },
        {
          type: "table",
          head: ["Groupe", "Jeu classique", "GameLake", "Va avec"],
          rows: [
            [
              "Familles",
              "Cercles, bambous, caractères, 1–9",
              "Caractères, cercles, bambous, 1–9, avec un petit chiffre dans le coin",
              "Même famille et même chiffre",
            ],
            [
              "Vents",
              "Est, Sud, Ouest, Nord",
              "Les quatre vents",
              "Le même vent",
            ],
            ["Dragons", "Rouge, vert, blanc", "中 rouge, 發 vert, cadre blanc", "Le même dragon"],
            ["Fleurs", "Quatre fleurs", "Quatre fleurs", "N'importe quelle fleur"],
            ["Saisons", "Quatre saisons", "Quatre saisons", "N'importe quelle saison"],
          ],
          caption:
            "Un jeu complet compte 144 tuiles : quatre de chaque tuile de famille, de vent et de dragon, plus une de chaque fleur et de chaque saison.",
        },
      ],
    },
    {
      heading: "Dispositions et niveaux",
      blocks: [
        {
          type: "p",
          text: "La disposition classique est la **tortue** : les 144 tuiles en une forme large de plusieurs étages. GameLake utilise des pyramides plus hautes et plus étroites, adaptées à l'écran d'un téléphone :",
        },
        {
          type: "table",
          head: ["Niveau", "Tuiles", "Étages", "Aide"],
          rows: [
            ["Facile", "72", "2", "Tuiles bloquées assombries"],
            ["Moyen (et le défi du jour)", "108", "3", "Pas d'assombrissement"],
            ["Difficile", "144", "3", "Pas d'assombrissement"],
          ],
        },
        {
          type: "p",
          text: "Le Difficile utilise le jeu complet : chaque tuile a donc exactement trois jumelles quelque part. Facile et Moyen n'utilisent qu'une partie du jeu, si bien que certaines tuiles n'apparaissent que deux fois. Chaque plateau de GameLake est construit en jouant une partie à l'envers : il peut donc toujours être vidé.",
        },
      ],
    },
    {
      heading: "Votre premier plateau",
      blocks: [
        {
          type: "p",
          text: "Commencez en Facile, où l'assombrissement montre ce qui est libre. Avant chaque paire, regardez **toutes** les tuiles libres au lieu de prendre la première paire venue, et préférez les tuiles posées au sommet d'une pile ou au bout d'une longue rangée : les retirer découvre le plus de nouvelles tuiles. Si trois ou quatre tuiles identiques sont libres en même temps, prenez le temps de choisir les deux qui libèrent le plus.",
        },
        {
          type: "p",
          text: "Quand le plateau semble bloqué, revérifiez l'étage du haut et les bouts de chaque rangée. Une paire se cache souvent sous vos yeux, et le jeu vous dira s'il n'y en a vraiment aucune.",
        },
      ],
    },
    {
      heading: "Mélanger, Annuler, Apprends-moi et le score",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mélanger** redistribue les tuiles restantes dans une nouvelle disposition qu'on peut encore terminer. Servez-vous-en quand il ne reste plus de paires ; cela coûte 50 points et le résultat à trois étoiles.",
            "**Annuler** reprend votre dernière paire (jusqu'à 40 de suite) pour 10 points.",
            "Avec **Apprends-moi**, Hops éclaire une paire et explique pourquoi elle est bonne, après une recherche rapide pour vérifier qu'elle ne bloquera pas le plateau.",
            "**Combos :** chaque paire vaut 10 points, et les paires faites à moins de quatre secondes d'intervalle multiplient ce score, jusqu'à cinq fois.",
          ],
        },
        {
          type: "p",
          text: "Prêt à vider les plateaux plus vite et sans mélanger ? Lisez [la stratégie du Mahjong solitaire](/fr/guides/astuces-mahjong-solitaire/). Vous aimez les casse-têtes d'association ? [Les astuces Water Sort](/fr/guides/astuces-water-sort/) et [comment gagner au démineur](/fr/guides/comment-gagner-au-demineur/) sont de bonnes étapes suivantes.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelles sont les règles du Mahjong solitaire ?",
      "Retirer toutes les tuiles en associant des paires de tuiles libres identiques. Une tuile est libre quand rien n'est posé dessus et que son côté gauche ou droit est dégagé. Les fleurs vont avec n'importe quelle fleur et les saisons avec n'importe quelle saison.",
    ],
    [
      "Le Mahjong solitaire, est-ce le Mahjong ?",
      "Non. Le Mahjong est un jeu à quatre où l'on pioche et défausse pour constituer une main. Le Mahjong solitaire est un casse-tête d'association pour un joueur qui utilise seulement les mêmes tuiles.",
    ],
    [
      "Pourquoi ne puis-je pas sélectionner une tuile ?",
      "Elle n'est pas libre. Soit une autre tuile est posée dessus, soit des tuiles la touchent à gauche et à droite. Dégagez d'abord l'une d'elles.",
    ],
    [
      "Les fleurs et les saisons doivent-elles être identiques ?",
      "Non. N'importe quelle fleur va avec n'importe quelle autre fleur, et n'importe quelle saison avec n'importe quelle autre saison.",
    ],
    [
      "Toutes les parties de Mahjong solitaire se gagnent-elles ?",
      "Pas avec des plateaux tirés au hasard : certains ne peuvent pas être vidés. Chaque plateau de GameLake est construit pour pouvoir l'être, et Mélanger le garantit toujours.",
    ],
  ],
  related: [
    "mahjong-solitaire-strategy",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
