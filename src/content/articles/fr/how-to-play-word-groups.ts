import type { TranslatedArticle } from "../types";

const BOARD = [
  "ÉPÉE", "ESCARGOT", "KIWI", "RATURE",
  "COCO", "CLOWN", "LOUPE", "MANGUE",
  "ŒUF", "CERISE", "LUNE", "PORCELAINE",
  "CITRON", "TORTUE", "CHÂTAIGNE", "SCIE",
];

const article: TranslatedArticle = {
  source: "how-to-play-word-groups",
  slug: "regles-groupes-de-mots",
  game: "groups",
  title: "Groupes de mots : les règles du jeu de connexions",
  seoTitle: "Groupes de mots : règles du jeu | GameLake",
  description:
    "Comment jouer à un jeu de connexions de mots : 16 mots, quatre groupes cachés et quatre erreurs permises. Règles, couleurs et un exemple résolu.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Dans un jeu de groupes de mots, **16 mots cachent quatre groupes de quatre**. Choisissez quatre mots qui ont selon vous un point commun et validez : si c'est juste, ils se réunissent en un groupe coloré ; sinon, vous perdez l'une de vos **quatre erreurs**. Trouvez les quatre groupes avant d'épuiser vos erreurs pour gagner. Certains mots semblent aller dans plusieurs groupes, et tout l'art consiste à trouver celui auquel ils appartiennent vraiment.",
  sections: [
    {
      heading: "La grille",
      blocks: [
        {
          type: "p",
          text: "Chaque partie commence avec seize mots dans une grille de 4 × 4, en ordre aléatoire. Parmi eux se cachent exactement **quatre groupes de quatre**. Un groupe peut être une catégorie simple (des fruits), une description (ont une coquille), un mot qui complète une expression (POISSON-___) ou un jeu de mots (des mots qui cachent un animal). Le jeu est devenu célèbre avec Connections du New York Times ; [Groupes de mots](/fr/jeux/groupes-de-mots/) sur GameLake est notre propre version, avec des grilles écrites en six langues.",
        },
        {
          type: "diagram",
          diagram: { kind: "groups", words: BOARD, mistakes: 0 },
          alt: "Une grille de 4 sur 4 tuiles de mots : ÉPÉE, ESCARGOT, KIWI, RATURE, COCO, CLOWN, LOUPE, MANGUE, ŒUF, CERISE, LUNE, PORCELAINE, CITRON, TORTUE, CHÂTAIGNE, SCIE. En dessous, quatre nénuphars verts : il reste quatre erreurs.",
          caption: "Seize mots, quatre groupes. Les nénuphars en bas sont vos quatre erreurs.",
        },
      ],
    },
    {
      heading: "Comment jouer",
      blocks: [
        {
          type: "ol",
          items: [
            "Parcourez les seize mots et cherchez-en quatre qui semblent avoir un point commun.",
            "**Touchez les quatre mots**, puis **Valider**.",
            "Si les quatre vont ensemble, ils deviennent une **barre de couleur** portant le nom du groupe et quittent la grille.",
            "Sinon, vous perdez l'une de vos **quatre erreurs**. Si trois de vos quatre mots étaient justes, le jeu vous le dit : **Il en manque un !**",
            "Continuez jusqu'à trouver les quatre groupes (vous gagnez) ou épuiser vos erreurs (la manche s'arrête et les réponses s'affichent).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["ESCARGOT", "KIWI", "RATURE", "COCO", "LOUPE", "MANGUE", "ŒUF", "CERISE", "PORCELAINE", "CITRON", "TORTUE", "CHÂTAIGNE"],
            solved: [{ name: "POISSON-___", level: 3, words: ["ÉPÉE", "CLOWN", "LUNE", "SCIE"] }],
            picked: ["KIWI", "MANGUE", "CERISE", "CITRON"],
            mistakes: 0,
          },
          alt: "La grille après un premier groupe : une barre orange POISSON-___ avec ÉPÉE, CLOWN, LUNE, SCIE. En dessous restent douze mots, dont KIWI, MANGUE, CERISE et CITRON sélectionnés en vert.",
          caption: "POISSON-ÉPÉE, POISSON-CLOWN, POISSON-LUNE, POISSON-SCIE : trouvé. Quatre fruits sont maintenant sélectionnés, mais COCO et CHÂTAIGNE sont aussi des fruits…",
        },
      ],
    },
    {
      heading: "Les quatre couleurs",
      blocks: [
        {
          type: "p",
          text: "Les groupes ont quatre niveaux de difficulté, chacun avec sa couleur. Sur GameLake :",
        },
        {
          type: "table",
          head: ["Couleur", "Niveau", "Exemple"],
          rows: [
            ["Vert citron", "Catégorie simple", "Fruits : KIWI, MANGUE, CERISE, CITRON"],
            ["Turquoise", "Ont ou font quelque chose", "Ont une coquille : ŒUF, ESCARGOT, TORTUE, COCO"],
            ["Orange", "Complète l'expression", "POISSON-___ : ÉPÉE, CLOWN, LUNE, SCIE"],
            ["Violet", "Jeu de mots", "Cachent un animal : RATURE, LOUPE, PORCELAINE, CHÂTAIGNE"],
          ],
          caption: "Les réponses de la grille d'exemple.",
        },
        {
          type: "p",
          text: "Les grilles faciles utilisent les deux premiers niveaux, les moyennes ont un groupe de chaque, et les difficiles misent sur les groupes orange et violet.",
        },
      ],
    },
    {
      heading: "Les pièges : des mots qui vont deux fois",
      blocks: [
        {
          type: "p",
          text: "Le jeu est difficile parce que certains mots **vont dans plus d'un groupe**. L'exemple compte six fruits (KIWI, MANGUE, CERISE, CITRON, COCO et CHÂTAIGNE), mais seuls quatre peuvent former le groupe des fruits. La noix de COCO a une coque, et ce groupe en a besoin : sans elle, il n'y a que trois choses à coquille. CHÂTAIGNE cache un CHAT, et le groupe des animaux cachés en a besoin aussi. Les fruits sont donc les quatre autres.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["ESCARGOT", "RATURE", "COCO", "LOUPE", "ŒUF", "PORCELAINE", "TORTUE", "CHÂTAIGNE"],
            solved: [
              { name: "POISSON-___", level: 3, words: ["ÉPÉE", "CLOWN", "LUNE", "SCIE"] },
              { name: "Fruits", level: 1, words: ["KIWI", "MANGUE", "CERISE", "CITRON"] },
            ],
            warn: ["COCO", "CHÂTAIGNE"],
            mistakes: 0,
          },
          alt: "Deux groupes résolus : POISSON-___ en orange et Fruits en vert. Il reste huit mots : ESCARGOT, RATURE, COCO, LOUPE, ŒUF, PORCELAINE, TORTUE, CHÂTAIGNE, avec COCO et CHÂTAIGNE marqués en orange.",
          caption: "COCO et CHÂTAIGNE étaient les pièges. COCO va avec ŒUF, ESCARGOT et TORTUE ; CHÂTAIGNE avec RATURE, LOUPE et PORCELAINE : CHAT, RAT, LOUP, PORC.",
        },
        {
          type: "p",
          text: "Chaque grille de GameLake est vérifiée pour n'avoir **qu'une seule** façon de répartir les seize mots en quatre groupes : en réfléchissant bien, vous pouvez toujours prouver la réponse avant de valider.",
        },
      ],
    },
    {
      heading: "De l'aide quand vous bloquez",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mélanger** change les mots de place. Une nouvelle disposition révèle souvent un lien que vous n'aviez pas vu.",
            "**Apprends-moi** : Hops vous donne le groupe le plus facile qui reste et l'un de ses mots.",
            "La grille du **jour** est la même pour tout le monde, et vous pouvez partager votre résultat en carrés de couleur sans rien dévoiler.",
            "**Défiez** un ami sur la même grille en lui envoyant un lien.",
          ],
        },
        {
          type: "p",
          text: "Pour des techniques qui viennent à bout des grilles les plus dures, lisez notre [guide de stratégie de Groupes de mots](/fr/guides/strategie-groupes-de-mots/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Combien d'erreurs a-t-on droit à Groupes de mots ?",
      "Quatre. Chaque essai raté coûte un nénuphar, et la manche s'arrête quand il n'y en a plus.",
    ],
    [
      "Que veut dire « Il en manque un ! » ?",
      "Que trois des quatre mots choisis appartiennent au même groupe. Changez un mot et réessayez.",
    ],
    [
      "Un mot peut-il être dans deux groupes ?",
      "Il peut sembler aller dans deux groupes, mais dans la solution il n'appartient qu'à un seul. Ces mots sont les pièges.",
    ],
    [
      "Que signifient les couleurs ?",
      "Elles indiquent la difficulté : vert citron pour une catégorie simple, turquoise pour « ont ou font quelque chose », orange pour compléter une expression et violet pour un jeu de mots.",
    ],
    [
      "Y a-t-il une grille du jour à Groupes de mots ?",
      "Oui. Chaque jour, une nouvelle grille sort, la même pour tous, et vous pouvez partager votre résultat sans dévoiler les réponses.",
    ],
  ],
  related: ["word-groups-strategy", "how-to-unscramble-words", "best-starting-words", "how-to-do-a-crossword-puzzle"],
};

export default article;
