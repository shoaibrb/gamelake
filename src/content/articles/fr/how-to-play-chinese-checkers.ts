import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-chinese-checkers",
  slug: "regles-dames-chinoises",
  game: "chinesecheckers",
  title: "Règles des dames chinoises : comment jouer",
  seoTitle: "Règles des dames chinoises : comment jouer | GameLake",
  description:
    "Les règles des dames chinoises de 2 à 6 joueurs : l'étoile, les pas et les sauts, les sauts en chaîne, le triangle d'arrivée, le blocage et la victoire.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Les dames chinoises se jouent sur une **étoile à six branches**, à **2, 3, 4 ou 6 joueurs**, chacun avec **10 billes** dans une branche de l'étoile. À votre tour, vous déplacez une bille : soit d'**un pas** vers un trou voisin vide, soit d'un **saut** par-dessus une seule bille (de n'importe quelle couleur) jusqu'au trou vide juste derrière, et vous pouvez **enchaîner les sauts** tant que c'est possible. On ne prend rien. Le premier à **remplir le triangle opposé à son départ** gagne.",
  sections: [
    {
      heading: "Le plateau et la mise en place",
      blocks: [
        {
          type: "p",
          text: "Le plateau est une étoile de **121 trous** : un hexagone au centre, avec un triangle de 10 trous sur chacun de ses six côtés. Chaque joueur choisit une couleur et remplit un triangle avec ses **10 billes**. Votre objectif est le triangle **juste en face**.",
        },
        {
          type: "table",
          head: ["Joueurs", "Triangles de départ"],
          rows: [
            ["2", "Deux branches opposées"],
            ["3", "Une branche sur deux, pour que personne ne soit face à un autre joueur"],
            ["4", "Deux paires de branches opposées"],
            ["6", "Les six branches"],
          ],
          caption: "À cinq, on ne peut pas jouer équitablement : l'un des joueurs n'aurait personne en face.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            tint: [
              { camp: 3, color: 0 },
              { camp: 0, color: 1 },
            ],
          },
          alt: "Un plateau en étoile à six branches avec dix billes roses dans la branche du bas et dix billes vert citron dans celle du haut. La branche d'arrivée de chaque joueur est teintée de sa couleur : rose en haut, vert citron en bas.",
          caption: "Une partie à deux : rose part du bas et file vers le haut ; vert citron fait l'inverse.",
        },
      ],
    },
    {
      heading: "Se déplacer : pas et sauts",
      blocks: [
        {
          type: "p",
          text: "On joue chacun son tour, en déplaçant **une bille** par tour. Un coup est soit :",
        },
        {
          type: "ul",
          items: [
            "**Un pas :** vers l'un des six trous voisins de la bille, s'il est vide.",
            "**Un saut :** par-dessus **une** bille voisine, la vôtre ou celle d'un autre, jusqu'au trou vide juste derrière.",
          ],
        },
        {
          type: "p",
          text: "Après un saut, vous pouvez **sauter encore** depuis votre point d'arrivée, dans n'importe quelle direction, autant de fois que possible. Ces enchaînements sont le cœur du jeu : une bonne chaîne traverse la moitié du plateau en un seul tour. Impossible de combiner un pas et des sauts : un pas termine votre tour.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            marbles: ["-3,4:0", "-2,2:1"],
            path: ["-3,5", "-3,3", "-1,1"],
          },
          alt: "Le plateau en étoile. Une bille rose du premier rang de la branche du bas saute par-dessus une bille rose juste devant elle, puis par-dessus une bille vert citron, et atterrit deux trous plus loin : une ligne pointillée se termine par un anneau vert citron.",
          caption: "Deux sauts en un tour : par-dessus votre propre bille, puis par-dessus celle d'un adversaire. Rien n'est pris : les deux restent en place.",
        },
      ],
    },
    {
      heading: "On ne prend rien",
      blocks: [
        {
          type: "p",
          text: "Contrairement aux dames, les billes sautées **restent sur le plateau**. Les billes des autres ne sont que des tremplins, et les vôtres aussi. C'est pourquoi le centre du plateau devient encombré et très animé dans les parties à plusieurs.",
        },
      ],
    },
    {
      heading: "Atteindre le triangle d'arrivée",
      blocks: [
        {
          type: "p",
          text: "Une fois dans votre triangle d'arrivée, une bille peut se déplacer **à l'intérieur** mais ne peut plus en sortir. Le premier à remplir **les 10 trous** de son arrivée gagne.",
        },
        {
          type: "p",
          text: "**Règle anti-blocage :** un adversaire pourrait laisser une bille dans votre arrivée pour vous bloquer. Avec la règle moderne la plus courante, celle de GameLake, vous gagnez dès que **tous les trous de votre arrivée sont occupés** et qu'**au moins une** de ces billes est à vous. Camper dans le triangle d'un autre ne sert donc jamais à rien.",
        },
      ],
    },
    {
      heading: "Jouer sur GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "Jouez aux [dames chinoises](/fr/jeux/dames-chinoises/) contre Hops la grenouille en **Facile, Moyen ou Difficile**, avec ses amis de la mare aux tables plus grandes.",
            "Choisissez **Entre amis** pour vous passer un seul appareil, ou **En ligne** et envoyez un lien : 2, 3, 4 ou 6 joueurs.",
            "Touchez une bille (ou faites-la glisser), puis un trou qui brille : un petit point est un pas, un anneau est un saut.",
            "Bloqué ? **Apprends-moi** vous montre un bon coup et vous dit pourquoi.",
          ],
        },
        {
          type: "p",
          text: "Pour des tactiques comme les échelles ou l'art de ne pas laisser de bille à la traîne, lisez notre [guide de stratégie des dames chinoises](/fr/guides/strategie-dames-chinoises/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien de billes a chaque joueur aux dames chinoises ?",
      "Dix, qui remplissent une branche de l'étoile.",
    ],
    [
      "Peut-on sauter par-dessus ses propres billes aux dames chinoises ?",
      "Oui. Vous pouvez sauter par-dessus n'importe quelle bille isolée, la vôtre ou celle d'un adversaire, du moment que le trou juste derrière est vide.",
    ],
    [
      "Peut-on sauter plusieurs fois aux dames chinoises ?",
      "Oui. Après un saut, vous pouvez continuer à sauter depuis votre point d'arrivée, dans n'importe quelle direction, tant que chaque saut est valable.",
    ],
    [
      "Peut-on jouer aux dames chinoises à 5 ?",
      "Pas équitablement : un joueur n'aurait personne en face. On y joue à 2, 3, 4 ou 6.",
    ],
    [
      "Et si quelqu'un laisse des billes dans mon triangle ?",
      "Avec la règle moderne, vous gagnez dès que tous les trous de votre arrivée sont occupés et qu'au moins une des billes qui s'y trouvent est à vous.",
    ],
    [
      "Les dames chinoises viennent-elles de Chine ?",
      "Non. Le jeu a été inventé en Allemagne en 1892 sous le nom de Stern-Halma. Le nom « Chinese Checkers » vient de vendeurs américains de la fin des années 1920.",
    ],
  ],
  related: ["chinese-checkers-strategy", "how-to-play-checkers", "checkers-rules-jumps-kings", "how-to-play-reversi"],
};

export default article;
