import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "good-hangman-words",
  slug: "mots-pour-le-pendu",
  game: "hangman",
  title: "Mots et expressions pour le pendu, pour tous les niveaux",
  seoTitle: "Mots et expressions pour le pendu | GameLake",
  description: "De bons mots pour le pendu pour les enfants, en famille ou en soirée : mots faciles, par catégorie, expressions, phrases amusantes et quelques mots durs.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Les bons mots pour le pendu sont **des mots que tout le monde connaît mais qui demandent quelques essais**. Pour les enfants, choisissez **des mots de 5 à 9 lettres aux lettres courantes**, comme DAUPHIN ou PAPILLON. Pour les adultes, utilisez des **catégories** (animaux, aliments, pays) ou des **expressions** comme ÊTRE DANS LA LUNE. Pour un vrai défi, prenez **des mots courts aux lettres rares**, comme JAZZ, QUIZ ou LYNX.",
  sections: [
    {
      heading: "Ce qui fait un bon mot pour le pendu",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tout le monde le connaît.** Le plaisir est de le trouver, pas d'apprendre un mot nouveau.",
            "**Il convient aux joueurs.** Des mots longs et familiers pour les petits ; plus courts et plus sournois pour les grands.",
            "**Ses lettres sont variées.** Un mot fait seulement de lettres courantes se trouve en quelques essais ; une ou deux lettres plus rares le rendent intéressant.",
            "**La catégorie aide.** Dire « c'est un animal » rend juste même un mot difficile. Le Pendu de GameLake l'affiche toujours.",
          ],
        },
      ],
    },
    {
      heading: "Mots faciles pour les enfants",
      blocks: [
        { type: "p", text: "Les mots longs sont plus faciles, car chaque bonne lettre remplit une plus grande partie du mot. Ceux-ci utilisent tous des lettres courantes et s'imaginent facilement :" },
        {
          type: "table",
          head: ["Animaux", "À manger", "Objets"],
          rows: [
            ["ÉLÉPHANT", "BANANE", "BALLON"],
            ["DAUPHIN", "CRÊPE", "NOUNOURS"],
            ["PINGOUIN", "TARTINE", "TOBOGGAN"],
            ["KANGOUROU", "MADELEINE", "BONHOMME DE NEIGE"],
            ["TORTUE", "CAROTTE", "TROTTINETTE"],
            ["LAPIN", "FROMAGE", "TRÉSOR"],
            ["PAPILLON", "CROISSANT", "CHÂTEAU DE SABLE"],
            ["CROCODILE", "CHOCOLAT", "DINOSAURE"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EANO", used: [3], slots: "E_E__AN_", theme: "Animal" },
          alt: "Lettres E, A, N et O, avec le O estompé comme erreur, au-dessus du motif à moitié trouvé E_E__AN_ pour un animal.",
          caption: "Un animal en 8 lettres : après E, A et N (et une erreur), la forme dit déjà ÉLÉPHANT.",
        },
      ],
    },
    {
      heading: "Mots par catégorie",
      blocks: [
        {
          type: "table",
          head: ["Catégorie", "Mots"],
          rows: [
            ["Sports", "FOOTBALL, TENNIS, HOCKEY, CYCLISME, VOLLEYBALL, NATATION"],
            ["Pays", "MEXIQUE, NORVÈGE, JAPON, BRÉSIL, ÉGYPTE, ISLANDE"],
            ["Métiers", "PILOTE, BOULANGER, MÉDECIN, PLOMBIER, POMPIER, ASTRONAUTE"],
            ["Météo", "TONNERRE, BLIZZARD, BRUINE, TORNADE, SOLEIL, BROUILLARD"],
            ["Musique", "GUITARE, VIOLON, TAMBOUR, TROMPETTE, PIANO, XYLOPHONE"],
            ["Océan", "BALEINE, REQUIN, CORAIL, HIPPOCAMPE, MÉDUSE, HOMARD"],
            ["Espace", "PLANÈTE, COMÈTE, GALAXIE, FUSÉE, ASTÉROÏDE, ORBITE"],
            ["Fêtes", "CITROUILLE, FLOCON, GUIRLANDE, CADEAU, DÉGUISEMENT, DÉFILÉ"],
          ],
        },
      ],
    },
    {
      heading: "De bonnes expressions pour le pendu",
      blocks: [
        { type: "p", text: "Les expressions sont idéales en groupe : les espaces trahissent la longueur des mots, mais il y a beaucoup de lettres à trouver. Montrez les espaces entre les mots dès le départ." },
        {
          type: "table",
          head: ["Expressions", "Phrases amusantes"],
          rows: [
            ["ÊTRE DANS LA LUNE", "JOYEUX ANNIVERSAIRE"],
            ["MIEUX VAUT TARD QUE JAMAIS", "IL ÉTAIT UNE FOIS"],
            ["POSER UN LAPIN", "AU LIT LES ENFANTS"],
            ["AVOIR LA PÊCHE", "GLACE AU CHOCOLAT"],
            ["TOMBER DANS LES POMMES", "GRANDES VACANCES"],
            ["COÛTER LES YEUX DE LA TÊTE", "CROQUE MONSIEUR"],
            ["METTRE LES PIEDS DANS LE PLAT", "PRENDS TON TEMPS"],
            ["AVOIR UN CHAT DANS LA GORGE", "SOIRÉE JEUX"],
          ],
        },
      ],
    },
    {
      heading: "Quelques mots durs pour finir",
      blocks: [
        { type: "p", text: "Envie de coincer quelqu'un ? Les mots courts aux lettres rares battent presque tout le monde : **JAZZ, QUIZ, KIWI, LYNX, YAK, KAYAK, FJORD et SPHINX**. Voir la liste complète des [mots difficiles pour le pendu](/fr/guides/mots-difficiles-pendu/) et pourquoi ils marchent." },
        { type: "tip", text: "Jouez-les au [Pendu de GameLake](/fr/jeux/jeu-du-pendu/) : choisissez 2 joueurs pour taper un mot secret à un ami sur le même appareil, ou En ligne pour jouer de 2 à 6. Chaque mot en solo est accompagné de sa catégorie." },
      ],
    },
  ],
  faq: [
    ["Quels mots choisir pour le pendu avec des enfants ?", "Des mots longs et familiers aux lettres courantes : ÉLÉPHANT, PAPILLON, DAUPHIN, BALLON, CHOCOLAT, TROTTINETTE et DINOSAURE. Donnez aussi la catégorie, comme animal ou aliment."],
    ["Quelle est une bonne expression pour le pendu ?", "Des expressions que tout le monde connaît, comme ÊTRE DANS LA LUNE, IL ÉTAIT UNE FOIS, POSER UN LAPIN ou MIEUX VAUT TARD QUE JAMAIS. Montrez les espaces entre les mots."],
    ["Quel est un bon mot long pour le pendu ?", "Les mots longs sont en fait plus faciles. TROTTINETTE, ASTRONAUTE et VOLLEYBALL font de bons choix longs pour une manche rapide et amusante."],
    ["Quelle longueur pour un mot de pendu ?", "Pour les enfants, 5 à 10 lettres. Pour les adultes qui veulent un défi, 3 à 5 lettres avec une ou deux lettres rares."],
    ["Faut-il donner la catégorie au pendu ?", "Oui, cela garde le jeu juste et amusant, surtout avec des mots difficiles. Les pendus en ligne comme celui de GameLake l'affichent au-dessus du mot."],
  ],
  related: ["hard-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
