import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "nine-mens-morris-strategy",
  slug: "strategie-jeu-du-moulin",
  game: "morris",
  title: "Stratégie du jeu du moulin : comment gagner",
  seoTitle: "Stratégie du jeu du moulin : comment gagner | GameLake",
  description: "Comment gagner au jeu du moulin : prenez les croisements, bloquez au lieu de foncer vers vos moulins, montez un double moulin et gardez vos pions mobiles.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Pour gagner au jeu du moulin, **prenez les croisements pendant la pose** (le milieu des côtés relie quatre lignes), **bloquez les alignements de deux de l'adversaire** au lieu de foncer vers vos moulins, et visez un **double moulin** : un pion qui va et vient entre deux moulins prend un pion à chaque coup. Surtout, **gardez vos pions mobiles** : celui qui ne peut plus bouger perd.",
  sections: [
    {
      heading: "La pose : la position avant les moulins",
      blocks: [
        { type: "p", text: "Pendant la pose, on a envie de faire un moulin tout de suite, mais un moulin trop rapide laisse souvent vos pions groupés et bloqués. Les bons joueurs posent en pensant à la **mobilité** : les points au milieu des côtés touchent quatre voisins, les coins seulement deux." },
        {
          type: "table",
          head: ["Type de point", "Voisins", "Valeur pendant la pose"],
          rows: [
            ["Milieu des côtés du carré du milieu", "4", "Le meilleur"],
            ["Milieu des côtés extérieurs ou intérieurs", "3", "Bon"],
            ["Coins", "2", "Le plus faible"],
          ],
        },
        { type: "tip", text: "Chaque fois que l'adversaire a deux pions alignés avec le troisième point libre, bloquez-le, sauf si vous pouvez d'abord fermer un moulin." },
      ],
    },
    {
      heading: "Le double moulin",
      blocks: [
        { type: "p", text: "Un **double moulin** (aussi appelé moulin courant) est une forme où un pion peut sortir d'un moulin pour entrer dans un autre. Chaque coup ferme alors un moulin et prend un pion, et l'adversaire peut rarement l'empêcher. En monter un pendant la phase de déplacement gagne généralement la partie." },
        {
          type: "ol",
          items: [
            "Préparez deux lignes qui partagent un point, chacune avec deux de vos pions.",
            "Faites aller et venir le pion du point commun.",
            "Prenez un pion à chaque coup ; visez ceux qui pourraient vous bloquer.",
          ],
        },
      ],
    },
    {
      heading: "Le déplacement : gardez de l'espace",
      blocks: [
        {
          type: "ul",
          items: [
            "Comptez vos coups possibles : si vous êtes presque bloqué, faites de la place avant de chercher des moulins.",
            "Enfermez des pions : entourez les pions adverses jusqu'à ce qu'ils ne puissent plus bouger ; cela gagne même avec moins de pions.",
            "Prenez d'abord les bloqueurs : quand vous fermez un moulin, retirez le pion qui empêche votre moulin suivant.",
          ],
        },
      ],
    },
    {
      heading: "La fin de partie avec le vol",
      blocks: [
        { type: "p", text: "Quand l'adversaire peut voler, il peut bloquer n'importe quel moulin n'importe où ; il vous faut donc **deux menaces à la fois** : deux lignes à un coup d'un moulin. Il ne peut en bloquer qu'une. Sans le vol, enfermer les pions devient l'arme principale." },
        { type: "p", text: "Entraînez-vous contre Hops en Difficile au [jeu du moulin](/fr/jeux/jeu-du-moulin/) et touchez **Apprends-moi** pour voir son coup et la raison." },
      ],
    },
  ],
  faq: [
    ["Quelle est la meilleure ouverture au jeu du moulin ?", "Il n'y a pas un seul meilleur coup, mais poser au milieu des côtés, surtout du carré du milieu, garde le plus d'options ouvertes."],
    ["Le jeu du moulin est-il résolu ?", "Oui : avec un jeu parfait des deux côtés, la partie est nulle, comme l'ont montré les ordinateurs dans les années 1990."],
    ["Comment arrêter un double moulin ?", "En le bloquant avant qu'il se forme : repérez deux lignes de deux pions qui partagent un point libre et posez-y un pion."],
    ["Faut-il toujours faire un moulin quand on peut ?", "Pendant le déplacement, presque toujours. Pendant la pose, bloquer l'adversaire ou prendre un bon point vaut souvent mieux."],
  ],
  related: ["how-to-play-nine-mens-morris", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
