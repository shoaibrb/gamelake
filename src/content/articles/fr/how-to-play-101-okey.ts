import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-101-okey",
  slug: "regles-101-okey",
  game: "okey101",
  title: "Règles du 101 Okey : ouverture, pose et points",
  seoTitle: "Règles du 101 Okey : ouverture et points | GameLake",
  description: "Les règles du 101 Okey : 106 tuiles et l'okey, piocher et défausser, suites, séries et paires, ouvrir à 101 points, compléter la table, pénalités.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Le 101 Okey est un jeu de tuiles turc pour **quatre joueurs** avec **106 tuiles**. Chacun reçoit **21 tuiles** (22 pour celui qui commence). À votre tour, vous **piochez**, posez des combinaisons si vous pouvez et **défaussez une tuile**. Vous **ouvrez** en posant en un tour des suites et des séries d'au moins **101 points**, ou **cinq paires** ; ensuite vous complétez n'importe quelle combinaison de la table. Le premier qui pose tout gagne la manche, et le **total le plus bas** gagne la partie.",
  sections: [
    {
      heading: "Les tuiles et l'okey",
      blocks: [
        {
          type: "p",
          text: "On joue avec un jeu d'Okey ordinaire : **106 tuiles**, de **1 à 13** en rouge, jaune, bleu et noir, **deux de chaque**, et **deux faux jokers**. Une tuile est retournée comme **indicateur** ; la suivante de sa couleur est l'**okey**, et ses deux exemplaires sont des jokers. Les faux jokers valent la tuile de l'okey.",
        },
        {
          type: "ul",
          items: [
            "Celui qui commence reçoit **22 tuiles**, les autres **21** ; il en reste une vingtaine au centre.",
            "On joue vers la droite. Le premier pose (s'il peut) et défausse sans piocher.",
            "[Jouer au 101 Okey](/fr/jeux/101-okey/) gratuitement en ligne, en solo ou en équipe.",
          ],
        },
      ],
    },
    {
      heading: "Un tour",
      blocks: [
        {
          type: "p",
          text: "Chaque tour compte trois étapes : piocher une tuile, poser si vous voulez et pouvez, puis défausser une tuile vers le joueur de droite.",
        },
        {
          type: "ul",
          items: [
            "**Piochez** au centre, ou prenez la tuile que le joueur de gauche vient de jeter, seulement si vous **la posez sur la table ce tour-ci**.",
            "**Posez** des combinaisons ou complétez la table (une fois ouvert).",
            "**Défaussez** une tuile. Chaque tour se termine par une défausse.",
          ],
        },
      ],
    },
    {
      heading: "Suites, séries et paires",
      blocks: [
        {
          type: "ul",
          items: [
            "Une **suite** : au moins trois tuiles qui se suivent dans une couleur, comme rouge 4-5-6-7. Le **1 n'est qu'en bas** : 12-13-1 ne compte pas.",
            "Une **série** : trois ou quatre tuiles d'un même nombre en couleurs différentes.",
            "Une **paire** : deux tuiles identiques, qui ne comptent que si vous ouvrez par paires.",
            "Un joker peut prendre n'importe quelle place dans une suite ou une série.",
          ],
        },
      ],
    },
    {
      heading: "Ouvrir avec 101",
      blocks: [
        {
          type: "p",
          text: "Avant de toucher la table, il faut **ouvrir** : en un tour, posez des suites et des séries dont les nombres font **101 ou plus** (un joker vaut la tuile qu'il remplace), ou **cinq paires**, et vous jouez alors par paires toute la manche.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Suite · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Série · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Suite · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "Une ouverture de trois combinaisons : rouge 10-11-12-13 (46 points), une série de 12 noir, bleu et jaune (36) et bleu 7, l'okey et bleu 9, l'okey remplaçant le bleu 8 (24). En tout 106 points.",
          caption: "Trois combinaisons qui font 106 : assez pour ouvrir. L'okey (ici le jaune 13) remplace le bleu 8.",
        },
        {
          type: "ul",
          items: [
            "Les points sont les nombres des tuiles : une série de 13 vaut 39, la suite 1-2-3 seulement 6.",
            "Si vous posez **toutes vos tuiles sauf une** en un seul tour, vous pouvez ouvrir à moins de 101. Finir ainsi (elden) compte double.",
            "Dans le jeu, touchez les tuiles puis Poser pour les mettre dans le plateau ; touchez Ouvrir quand il affiche 101.",
          ],
        },
      ],
    },
    {
      heading: "Après l'ouverture",
      blocks: [
        {
          type: "ul",
          items: [
            "Posez d'autres combinaisons de votre type aux tours suivants.",
            "**Complétez** toute suite ou série de la table, la vôtre ou celle d'un autre.",
            "Personne ne complète les paires, et un joker posé ne bouge plus.",
            "Gardez une tuile à défausser : vous finissez en posant tout sauf une et en jetant la dernière.",
          ],
        },
      ],
    },
    {
      heading: "Pénalités et points",
      blocks: [
        {
          type: "p",
          text: "On compte comme au golf : **moins, c'est mieux**. Chaque manche s'ajoute à votre total et le plus petit total gagne.",
        },
        {
          type: "ul",
          items: [
            "Le gagnant de la manche marque **−101**.",
            "Les autres comptent **les nombres qui leur restent** ; un joker restant vaut **101**. Celui qui **n'a pas ouvert** marque **202**.",
            "Finir en jetant l'**okey**, ou après une ouverture par **paires**, double tout (les deux : quatre fois).",
            "**Elden** (tout en un tour) : −202 pour le gagnant, 404 pour les autres.",
            "**Pénalité de 101** : défausser un joker ou une tuile qui complète une combinaison de la table.",
            "Si le centre est vide, personne ne gagne la manche : chacun compte ce qu'il a, 202 s'il n'a pas ouvert.",
          ],
        },
      ],
    },
    {
      heading: "En équipe (eşli)",
      blocks: [
        {
          type: "p",
          text: "En équipe, les joueurs assis face à face sont partenaires : Pip et vous contre Hops et Shelly. Chacun marque comme d'habitude, le partenaire du gagnant marque **0** pour la manche, et l'équipe au plus petit total gagne.",
        },
      ],
    },
    {
      heading: "Conseils",
      blocks: [
        {
          type: "ul",
          items: [
            "**Comptez avant d'ouvrir** : rangez votre chevalet en combinaisons et additionnez.",
            "**Les tuiles hautes ouvrent plus vite**, mais coûtent le plus si elles vous restent.",
            "**Gardez l'okey** pour l'ouverture et ne le jetez jamais : 101 points.",
            "**Regardez la table avant de jeter** : une tuile qui complète une combinaison, c'est 101 points offerts.",
            "**Les paires sont un pari** : elles ouvrent vite, mais ce qui reste compte double.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["Combien de tuiles reçoit-on au 101 Okey ?", "21 chacun, et 22 pour celui qui commence, qui pose s'il peut puis défausse sans piocher."],
    ["Peut-on ouvrir à moins de 101 points ?", "Seulement en posant toutes ses tuiles sauf une dans le même tour pour finir (elden). Sinon il faut 101 points ou cinq paires."],
    ["Peut-on prendre la tuile jetée par son voisin ?", "Oui, celle que le joueur de gauche vient de jeter, mais seulement pour la poser sur la table dans le même tour."],
    ["Le 101 est-il la même chose que l'Okey ?", "Non. À l'Okey classique, on finit avec 14 tuiles rangées sur son chevalet sans rien poser. Au 101, on ouvre sur la table, on complète les combinaisons et on compte ce qui reste."],
  ],
};

export default article;
