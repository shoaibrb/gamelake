import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dots-and-boxes",
  slug: "regles-pipopipette",
  game: "dotsandboxes",
  title: "Règles de la Pipopipette (jeu des petits carrés)",
  seoTitle: "Règles de la Pipopipette pour débutants | GameLake",
  description: "Les règles de la Pipopipette, le jeu des petits carrés : tracer des traits, fermer des carrés, le coup en plus et comment gagner.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "À la Pipopipette, les joueurs **tracent chacun leur tour un trait entre deux points voisins**, à l'horizontale ou à la verticale. **Celui qui trace le quatrième côté d'un carré le prend et rejoue.** Quand tous les carrés sont pris, **celui qui en a le plus gagne**. La règle d'or du débutant : **ne tracez jamais le troisième côté d'un carré**, car le joueur suivant le prend aussitôt.",
  sections: [
    {
      heading: "Ce qu'il faut",
      blocks: [{ type: "p", text: "Du papier et deux stylos de couleurs différentes, ou [jouez à la Pipopipette en ligne](/fr/jeux/pipopipette/). Dessinez une grille de points : **4 × 4 points** donnent une partie rapide de 9 carrés, **6 × 6 points** une partie classique de 25. On joue le plus souvent à deux, mais on peut jouer à 3 ou 4." }],
    },
    {
      heading: "Les règles",
      blocks: [
        {
          type: "ol",
          items: [
            "Décidez qui commence.",
            "À votre tour, tracez **un trait droit** reliant deux points voisins, à l'horizontale ou à la verticale (jamais en diagonale).",
            "Si votre trait **ferme un carré** (son quatrième côté), écrivez-y votre initiale ou coloriez-le, et **rejouez**. Deux carrés fermés d'un seul trait ? Vous prenez les deux.",
            "Si votre trait ne ferme aucun carré, votre tour est fini.",
            "Quand tous les carrés sont pris, on compte. **Le plus grand nombre de carrés gagne** ; en cas d'égalité, c'est un match nul.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 3, rows: 3, h: ["-..", "-.-", "...", "..-"], v: ["|g..", "...|", "|..."] },
          alt: "Une grille de 3 sur 3 carrés. Le carré en haut à gauche a ses côtés du haut, de gauche et du bas tracés ; son côté droit est marqué en vert comme le trait à jouer. D'autres traits sont éparpillés sur la grille.",
          caption: "Le carré en haut à gauche a trois côtés. Tracez le quatrième (en vert) pour le prendre, puis rejouez.",
        },
      ],
    },
    {
      heading: "Vos premiers conseils de stratégie",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ne tracez pas le troisième côté d'un carré.** C'est un cadeau : le joueur suivant le ferme et rejoue.",
            "**Au début, tracez des traits qui ne touchent aucun carré à trois côtés.** Ce sont les coups sûrs ; profitez-en tant qu'il y en a.",
            "**À la fin, chaque trait donne quelque chose.** Donnez alors le **plus petit** groupe de carrés possible.",
            "**Surveillez les chaînes :** des rangées de carrés où en prendre un permet de prendre le suivant. Celui qui contrôle les longues chaînes gagne le plus souvent.",
          ],
        },
        { type: "p", text: "Les chaînes, le double coup et la règle des longues chaînes sont expliqués dans [comment gagner à la Pipopipette](/fr/guides/strategie-pipopipette/)." },
        { type: "tip", text: "Dans la [Pipopipette de GameLake](/fr/jeux/pipopipette/), choisissez une grille de 3×3, 5×5 ou 7×7, affrontez Hops à trois niveaux ou des amis en ligne, et touchez Apprends-moi pour voir un bon trait avec la raison." },
      ],
    },
  ],
  faq: [
    ["Comment joue-t-on à la Pipopipette ?", "Chacun son tour, on trace un trait entre deux points voisins. Celui qui complète le quatrième côté d'un carré le prend et rejoue. Quand il n'y a plus de carrés, celui qui en a le plus gagne."],
    ["Rejoue-t-on après avoir fermé un carré ?", "Oui. Chaque fois que votre trait ferme un carré, vous devez tracer un autre trait. C'est ainsi qu'un joueur peut prendre toute une chaîne d'affilée."],
    ["Peut-on tracer en diagonale à la Pipopipette ?", "Non. Les traits ne relient que des points voisins à l'horizontale ou à la verticale."],
    ["Combien de points faut-il dans la grille ?", "Pour une partie rapide, 4 × 4 points (9 carrés). Pour une partie classique, 6 × 6 points (25 carrés). Les grandes grilles donnent des parties plus longues et plus stratégiques."],
    ["Qui commence à la Pipopipette ?", "N'importe qui ; alternez à chaque nouvelle partie. Sur la plupart des grilles, le second joueur n'est pas vraiment désavantagé."],
    ["Quels sont les autres noms de la Pipopipette ?", "On l'appelle aussi le jeu des petits carrés ou le jeu des points. En anglais, c'est Dots and Boxes, en espagnol Timbiriche et en allemand Käsekästchen."],
  ],
  related: ["how-to-win-dots-and-boxes", "how-to-win-tic-tac-toe", "how-to-play-nine-mens-morris"],
};

export default article;
