import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-nine-mens-morris",
  slug: "regles-jeu-du-moulin",
  game: "morris",
  title: "Règles du jeu du moulin : plateau et déroulement",
  seoTitle: "Règles du jeu du moulin pour débutants | GameLake",
  description: "Les règles du jeu du moulin pour débutants : le plateau, poser puis déplacer les pions, les moulins, prendre un pion, voler à trois et comment gagner.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Au jeu du moulin, chaque joueur a **9 pions**. On les **pose** d'abord à tour de rôle sur les 24 points du plateau, puis on les **fait glisser** le long des lignes vers un point voisin libre. Trois de vos pions alignés sur une ligne forment un **moulin**, qui vous permet de **prendre un pion adverse**. Vous gagnez quand l'adversaire n'a plus que **deux pions** ou **ne peut plus bouger**.",
  sections: [
    {
      heading: "Le plateau",
      blocks: [
        { type: "p", text: "Le plateau, ce sont trois carrés emboîtés, reliés par quatre lignes qui passent par le milieu de leurs côtés : **24 points** où se posent les pions. Les points au milieu des côtés ont jusqu'à quatre voisins ; les coins, seulement deux." },
        {
          type: "ul",
          items: [
            "Deux joueurs : les Blancs et les Noirs, 9 pions chacun.",
            "Les Blancs commencent.",
            "[Jouez au jeu du moulin en ligne](/fr/jeux/jeu-du-moulin/) contre Hops ou contre un ami.",
          ],
        },
      ],
    },
    {
      heading: "Phase 1 : la pose",
      blocks: [{ type: "p", text: "À tour de rôle, posez un pion sur n'importe quel point libre jusqu'à ce que les 18 pions soient sur le plateau. Même pendant la pose, trois pions alignés forment un moulin." }],
    },
    {
      heading: "Phase 2 : le déplacement",
      blocks: [{ type: "p", text: "Ensuite, à tour de rôle, faites glisser un de vos pions le long d'une ligne vers un **point voisin libre**. On ne peut pas sauter par-dessus un pion. Si vous n'avez aucun coup possible à votre tour, vous perdez." }],
    },
    {
      heading: "Les moulins et la prise",
      blocks: [
        {
          type: "ul",
          items: [
            "Un **moulin**, ce sont trois de vos pions alignés sur une même ligne (horizontale ou verticale, jamais en diagonale).",
            "Quand vous **fermez** un moulin, retirez un pion adverse du plateau.",
            "Vous ne pouvez pas prendre un pion **dans un moulin**, sauf si tous ses pions sont dans des moulins.",
            "Ouvrir un moulin puis le refermer à un coup suivant compte comme un nouveau moulin.",
          ],
        },
      ],
    },
    {
      heading: "Voler",
      blocks: [{ type: "p", text: "Quand un joueur n'a plus que **trois pions**, il peut **voler** : déplacer un pion vers n'importe quel point libre, pas seulement voisin. Voler rend la fin de partie bien plus difficile à gagner, si bien qu'on joue souvent sans cette règle (GameLake a l'option Sans vol)." }],
    },
    {
      heading: "La fin de la partie",
      blocks: [
        {
          type: "table",
          head: ["Fin", "Résultat"],
          rows: [
            ["L'adversaire a 2 pions", "Vous gagnez"],
            ["L'adversaire ne peut plus jouer", "Vous gagnez"],
            ["La même position trois fois", "Partie nulle"],
            ["50 coups sans moulin", "Partie nulle"],
          ],
        },
      ],
    },
  ],
  faq: [
    ["Combien de pions a chaque joueur ?", "Neuf chacun, d'où le nom anglais du jeu (Nine Men's Morris). Le moulin à douze se joue avec douze pions sur un plateau avec des diagonales."],
    ["Peut-on prendre un pion dans un moulin ?", "Seulement si tous les pions de l'adversaire sont dans des moulins."],
    ["Que veut dire voler au jeu du moulin ?", "Avec seulement trois pions, un joueur peut déplacer un pion vers n'importe quel point libre. Beaucoup de joueurs désactivent cette règle."],
    ["Qui commence ?", "Les Blancs. Sur GameLake, vous jouez les Blancs contre Hops ; en ligne, les couleurs changent à chaque partie."],
  ],
  related: ["nine-mens-morris-strategy", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
