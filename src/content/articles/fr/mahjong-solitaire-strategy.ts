import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mahjong-solitaire-strategy",
  slug: "astuces-mahjong-solitaire",
  game: "mahjong",
  title: "Stratégie au Mahjong solitaire : comment vider le plateau",
  seoTitle: "Mahjong solitaire : stratégie et astuces | GameLake",
  description:
    "Videz plus de plateaux au Mahjong solitaire : dégagez piles et longues rangées, choisissez les bonnes deux tuiles sur trois, ne bloquez jamais une jumelle.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour vider un plateau de Mahjong solitaire, choisissez vos paires selon **ce qu'elles libèrent**, pas seulement selon ce qui va ensemble. Prenez d'abord les tuiles **au sommet des piles** et **aux bouts des longues rangées**. Quand trois tuiles identiques sont libres, prenez les deux qui libèrent le plus, et prenez toujours une tuile posée **sur sa propre jumelle**. Retenez ce qui est parti, et gardez Mélanger pour quand vous êtes vraiment bloqué.",
  sections: [
    {
      heading: "Pourquoi les plateaux se bloquent",
      blocks: [
        {
          type: "p",
          text: "Prendre la première paire venue donne l'impression d'avancer, mais c'est ainsi que la plupart des plateaux finissent sans coup possible. Un plateau se bloque quand les tuiles dont vous avez besoin sont toutes **sous ou à côté** de tuiles que vous ne pouvez pas retirer. Chaque paire prise libère de nouvelles tuiles ou n'en libère pas, et tout l'art du Mahjong solitaire consiste à faire la différence. (Vous débutez ? Commencez par [les règles du Mahjong solitaire](/fr/guides/regles-du-mahjong-solitaire/).)",
        },
      ],
    },
    {
      heading: "Les stratégies",
      blocks: [
        {
          type: "h3",
          text: "1. Regardez tout le plateau avant chaque paire",
        },
        {
          type: "p",
          text: "Prenez une seconde pour repérer **toutes** les paires libres, pas seulement la première. Il y a souvent trois ou quatre options, et elles ne se valent pas. Le temps passé à regarder se regagne largement en évitant les blocages.",
        },
        {
          type: "h3",
          text: "2. Dégagez d'abord les hautes piles et les longues rangées",
        },
        {
          type: "p",
          text: "Les tuiles au milieu d'une longue rangée restent bloquées tant que la rangée n'est pas grignotée par un bout, et les tuiles au bas d'une pile attendent que tout ce qui est au-dessus soit parti. Une tuile au sommet d'une pile ou au bout d'une longue rangée **retient** donc plus de tuiles qu'une tuile au bout d'une rangée courte. Retirez-les en premier.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 K1 K2 K3 K4 K5 F2", "F4 L9 . . . . ."],
              ["F1 . . . . . .", ". . . . . . ."],
            ],
            pick: ["0,0,1", "6,0,0"],
            warn: ["0,1,0"],
          },
          alt: "Une longue rangée de sept tuiles avec une fleur posée sur sa première tuile, une fleur au bout droit, et une rangée courte en dessous qui commence par une troisième fleur. La fleur du dessus et la fleur au bout de la longue rangée sont entourées en vert clair ; la fleur de la rangée courte est entourée en orange.",
          caption:
            "Trois fleurs sont libres. La paire vert clair libère deux tuiles (le 1 de caractères sous la fleur du dessus et le 5 de bambou au bout de la rangée). La fleur orange ne libère rien : gardez-la pour la quatrième fleur.",
        },
        {
          type: "h3",
          text: "3. Sur trois libres, choisissez les bonnes deux",
        },
        {
          type: "p",
          text: "Quand trois tuiles d'une même sorte sont libres, la quatrième est encore enfouie quelque part. Prenez les deux dont le retrait libère le plus, et laissez la troisième attendre sa dernière jumelle. Quand **les quatre** sont libres, peu importe : prenez les deux paires.",
        },
        {
          type: "h3",
          text: "4. Ne laissez jamais une tuile coincée sur sa jumelle",
        },
        {
          type: "p",
          text: "C'est le piège classique. Si une tuile est posée sur sa propre jumelle, celle du dessous ne pourra se libérer qu'une fois celle du dessus partie. Associez la tuile du dessus **maintenant**, tant qu'il reste une autre jumelle libre pour former la paire. Si vous associez d'abord les deux autres, les deux dernières ne pourront jamais se rejoindre.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                warn: ["0,0,0", "2,1,0"],
              },
              alt: "Six tuiles sur deux rangées, avec un 5 de bambou posé sur un autre 5 de bambou à droite de la rangée du haut. Deux autres 5 de bambou libres, au bout gauche de la rangée du haut et au bout droit de la rangée du bas, sont entourées en orange.",
              caption:
                "Le piège : associez ces deux-là, et le 5 de bambou du dessus reste posé sur sa seule jumelle.",
            },
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                pick: ["2,0,1", "0,0,0"],
              },
              alt: "Les mêmes tuiles, avec le 5 de bambou au sommet de la pile et le 5 de bambou au bout gauche de la rangée du haut entourées en vert clair.",
              caption:
                "La bonne façon : prenez tout de suite le 5 de bambou du dessus. Celui d'en dessous se libère pour la dernière jumelle.",
            },
          ],
        },
        {
          type: "h3",
          text: "5. Comptez ce qui est parti",
        },
        {
          type: "p",
          text: "En Difficile, chaque tuile existe en exactement quatre exemplaires. Une fois deux 7 de caractères partis, les deux autres forment une paire assurée dès qu'ils sont libres, et vous pouvez les prendre à tout moment. Il en va de même pour toute sorte dont toutes les tuiles restantes sont libres : les associer ne peut jamais nuire. En Facile et en Moyen, seule une partie du jeu est utilisée : une sorte peut n'avoir que deux tuiles.",
        },
        {
          type: "h3",
          text: "6. Ne vous précipitez pas sur les paires faciles du bord",
        },
        {
          type: "p",
          text: "Deux tuiles libres aux bouts de rangées courtes seront encore libres plus tard. Si elles ne débloquent rien, elles ne sont pas urgentes. Les prendre trop tôt peut même les gaspiller, car l'une d'elles était peut-être la seule partenaire d'une tuile que vous êtes sur le point de dégager.",
        },
        {
          type: "h3",
          text: "7. Gardez Mélanger, utilisez Annuler",
        },
        {
          type: "p",
          text: "Quand il ne reste plus de paire libre, Mélanger redistribue les tuiles restantes en un plateau qu'on peut encore vider. Sur GameLake, cela coûte 50 points et le résultat à trois étoiles : avant de mélanger, essayez **Annuler** (jusqu'à 40 paires en arrière, 10 points chacune). Souvent, un seul choix différent quelques paires plus tôt évite complètement l'impasse.",
        },
        {
          type: "h3",
          text: "8. La vitesse en dernier",
        },
        {
          type: "p",
          text: "Les paires faites à moins de quatre secondes d'intervalle construisent un combo qui vaut jusqu'à cinq fois les points. Mais une mauvaise paire rapide coûte plus qu'une bonne paire lente. Prévoyez quelques paires à l'avance, puis jouez-les vite à la suite.",
        },
      ],
    },
    {
      heading: "Une liste pour choisir ses paires",
      blocks: [
        {
          type: "ol",
          items: [
            "Si une tuile est posée sur sa propre jumelle, prenez-la avec une autre jumelle libre.",
            "Sinon, prenez la paire qui libère le plus de nouvelles tuiles.",
            "Si rien ne libère de tuile, prenez la paire qui en retient le plus (sommets de piles, bouts de longues rangées).",
            "Si trois tuiles d'une sorte sont libres, gardez celle qui libère le moins.",
            "Plus aucune paire ? Annulez d'abord quelques coups ; ne mélangez que si cela n'aide pas.",
          ],
        },
        {
          type: "p",
          text: "C'est aussi ainsi que choisit **Apprends-moi** sur GameLake : Hops éclaire la paire qui libère le plus de tuiles et explique pourquoi, vous prévient d'une jumelle coincée en dessous, et fait une recherche rapide pour que son choix ne bloque jamais le plateau. Pour d'autres casse-têtes qui récompensent un coup d'avance, voyez [les astuces Water Sort](/fr/guides/astuces-water-sort/) et [comment gagner au démineur](/fr/guides/comment-gagner-au-demineur/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie au Mahjong solitaire ?",
      "Choisissez vos paires selon ce qu'elles libèrent : les tuiles au sommet des piles et aux bouts des longues rangées d'abord. Prenez avant tout une tuile posée sur sa propre jumelle, et avec trois tuiles libres d'une sorte, gardez celle qui libère le moins.",
    ],
    [
      "Quelles tuiles retirer en premier au Mahjong solitaire ?",
      "Les tuiles au sommet des plus hautes piles et aux bouts des plus longues rangées, car ce sont elles qui bloquent le plus d'autres tuiles.",
    ],
    [
      "Que faire quand trois tuiles identiques sont libres ?",
      "Prenez les deux qui libèrent le plus de tuiles et gardez la troisième pour la quatrième. Si l'une des trois est posée sur la quatrième, elle doit faire partie des deux que vous prenez.",
    ],
    [
      "Est-ce mal de mélanger au Mahjong solitaire ?",
      "C'est un dernier recours. Mélanger permet de repartir, mais sur GameLake cela coûte 50 points et le résultat à trois étoiles : essayez d'abord Annuler.",
    ],
    [
      "Tous les plateaux de Mahjong solitaire peuvent-ils être vidés ?",
      "Les plateaux aléatoires, pas toujours. Chaque plateau de GameLake est construit en jouant une partie à l'envers : il peut donc toujours être vidé, et mélanger le garantit toujours.",
    ],
  ],
  related: [
    "how-to-play-mahjong-solitaire",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
