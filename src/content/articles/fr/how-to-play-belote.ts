import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-belote",
  slug: "regles-belote",
  game: "belote",
  title: "Règles de la belote : comment jouer à la belote",
  seoTitle: "Règles de la belote : comment jouer | GameLake",
  description:
    "Les règles de la belote : jeu de 32 cartes, donne, prise à la retourne, valeur des cartes, fournir et couper, belote-rebelote, dedans et capot.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La belote se joue à **quatre, en deux équipes** de partenaires assis face à face, avec **32 cartes** (du 7 à l'as). Après la donne, une carte est retournée et les joueurs décident qui **prend sa couleur comme atout**. On joue **8 plis** : on fournit, on coupe quand on n'a pas la couleur, et on surcoupe un adversaire si on peut. Les cartes rapportent des points (**valet d'atout 20, 9 d'atout 14**), 162 par donne. L'équipe preneuse doit faire **plus que la défense**, sinon elle est **dedans** et la défense marque tout.",
  sections: [
    {
      heading: "Joueurs et cartes",
      blocks: [
        {
          type: "p",
          text: "La belote se joue avec un **jeu de 32 cartes** : 7, 8, 9, 10, valet, dame, roi et as dans chaque couleur. Quatre joueurs forment **deux équipes**, les partenaires assis face à face. On joue vers la **droite** (dans le sens inverse des aiguilles d'une montre), comme en France.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", tags: ["", "", "partenaire", ""] },
          alt: "Une table de jeu verte vue de dessus. Vous en bas, Shelly à gauche, Hops en haut marqué comme votre partenaire, et Pip à droite.",
          caption: "Vous et Hops contre Shelly et Pip, comme dans la belote de GameLake.",
        },
      ],
    },
    {
      heading: "La donne et la retourne",
      blocks: [
        {
          type: "p",
          text: "Le donneur distribue **5 cartes** à chacun (3 puis 2) et **retourne** la carte suivante au milieu. Cette carte, la retourne, propose une couleur d'atout.",
        },
      ],
    },
    {
      heading: "Prendre l'atout (les enchères)",
      blocks: [
        {
          type: "ol",
          items: [
            "**Premier tour :** en commençant par le joueur à droite du donneur, chacun **prend** (accepte la couleur de la retourne comme atout) ou **passe**.",
            "**Second tour :** si tout le monde a passé, chacun peut **choisir une autre couleur** comme atout, ou passer encore.",
            "Si les quatre joueurs passent deux fois, on ramasse les cartes et le joueur suivant donne.",
          ],
        },
        {
          type: "p",
          text: "Le preneur reçoit la **retourne et 2 cartes**, les autres **3 cartes**. Chacun a maintenant 8 cartes. L'équipe du preneur est l'équipe **preneuse**, l'autre la **défense**.",
        },
      ],
    },
    {
      heading: "Ordre et valeur des cartes",
      blocks: [
        {
          type: "table",
          head: ["Carte", "À l'atout", "Hors atout"],
          rows: [
            ["Valet", "20 (la plus forte)", "2"],
            ["9", "14", "0"],
            ["As", "11", "11 (la plus forte)"],
            ["10", "10", "10"],
            ["Roi", "4", "4"],
            ["Dame", "3", "3"],
            ["8", "0", "0"],
            ["7", "0", "0"],
          ],
          caption: "À l'atout : V, 9, A, 10, R, D, 8, 7. Hors atout : A, 10, R, D, V, 9, 8, 7.",
        },
        {
          type: "p",
          text: "Toutes les cartes font **152 points**, et le dernier pli rapporte **10 de plus** (dix de der) : **162 points** à chaque donne.",
        },
      ],
    },
    {
      heading: "Jouer les plis",
      blocks: [
        {
          type: "p",
          text: "Le joueur à droite du donneur entame le premier pli. Les règles de jeu :",
        },
        {
          type: "ul",
          items: [
            "**Fournir** à la couleur demandée si on peut.",
            "Quand **l'atout est demandé**, il faut **monter** au-dessus du meilleur atout posé si on peut.",
            "**Pas la couleur ?** Il faut **couper**, sauf si votre **partenaire est maître** du pli (on joue alors ce qu'on veut).",
            "Si un adversaire a déjà coupé, il faut **surcouper** si on peut ; sinon, il faut quand même jouer un atout (**sous-couper**).",
            "Sans la couleur et sans atout, on joue n'importe quelle carte.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", trick: ["9s", "7s", "10h", "Kh"], lead: 2, winner: 0, ring: ["9s"], warn: ["7s"] },
          alt: "Un pli avec pique à l'atout. Hops en haut a entamé le 10 de cœur, Shelly à gauche a coupé avec le 7 de pique (entouré d'orange), vous avez surcoupé avec le 9 de pique (entouré de vert) et Pip à droite a joué le roi de cœur. Une flèche vous désigne.",
          caption: "Pique est atout. Hops entame le 10 de cœur et Shelly coupe avec le 7. Vous n'avez pas de cœur non plus : vous devez surcouper, et votre 9 de pique remporte le pli.",
        },
        {
          type: "p",
          text: "Le pli est remporté par le **plus fort atout**, ou s'il n'y en a pas, par la **plus forte carte de la couleur demandée**.",
        },
      ],
    },
    {
      heading: "Belote et rebelote",
      blocks: [
        {
          type: "p",
          text: "Si vous avez le **roi et la dame d'atout**, vous marquez **20 points**. On dit « belote » en jouant la première des deux et « rebelote » avec la seconde. Sur GameLake, c'est annoncé pour vous.",
        },
      ],
    },
    {
      heading: "Le score d'une donne : fait, dedans ou capot",
      blocks: [
        {
          type: "ul",
          items: [
            "**Le contrat est fait** si les preneurs marquent **plus** que la défense (belote comprise). Chaque équipe marque alors ses points.",
            "**Dedans :** si les preneurs marquent moins, la défense marque **les 162 points** et toutes les annonces (la belote reste à l'équipe qui l'avait).",
            "**Litige :** égalité. La défense marque ses points, et ceux des preneurs vont à l'équipe qui gagne la donne suivante.",
            "**Capot :** une équipe qui fait **les 8 plis** marque **252** au lieu de 162.",
          ],
        },
        {
          type: "p",
          text: "La première équipe à **1 000 points** à la fin d'une donne gagne (GameLake propose aussi 500 et 1 500). Le décompte est expliqué pas à pas dans [comment compter les points à la belote](/fr/guides/compter-points-belote/).",
        },
      ],
    },
    {
      heading: "Les annonces (facultatives)",
      blocks: [
        {
          type: "p",
          text: "Beaucoup de tables jouent avec les **annonces** : des points en plus pour les suites et les carrés, annoncés avec la première carte. Une tierce (3 cartes qui se suivent) vaut 20, une cinquante (4) 50, un cent (5) 100 ; le carré de valets 200, de 9 150, et le carré d'as, de 10, de rois ou de dames 100. Seule l'équipe qui a la meilleure annonce marque les siennes. Elles sont désactivées par défaut sur GameLake, comme dans la plupart des salles en ligne.",
        },
        {
          type: "p",
          text: "Prêt à jouer ? [La belote sur GameLake](/fr/jeux/belote/) vous associe à Hops la grenouille, avec **Apprends-moi** pour savoir s'il faut prendre et quelle carte jouer.",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien de cartes pour jouer à la belote ?",
      "32 : le 7, le 8, le 9, le 10, le valet, la dame, le roi et l'as de chaque couleur. Chaque joueur en reçoit 8.",
    ],
    [
      "Quelle est la carte la plus forte à la belote ?",
      "Le valet d'atout (20 points), puis le 9 d'atout (14). Hors atout, c'est l'as.",
    ],
    [
      "Combien de points y a-t-il dans une donne de belote ?",
      "162 : 152 dans les cartes et 10 pour le dernier pli. Un capot (les 8 plis) vaut 252.",
    ],
    [
      "Que veut dire être dedans à la belote ?",
      "L'équipe preneuse a marqué moins de points que la défense : la défense marque alors les 162 points de la donne.",
    ],
    [
      "Est-on obligé de couper à la belote ?",
      "Oui, quand on n'a pas la couleur demandée, sauf si son partenaire est maître du pli.",
    ],
    [
      "Qu'est-ce que belote-rebelote ?",
      "Avoir le roi et la dame d'atout. Cela vaut 20 points, annoncés en jouant chaque carte.",
    ],
  ],
  related: ["belote-scoring", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
