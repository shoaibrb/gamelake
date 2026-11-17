import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hangman",
  slug: "comment-jouer-au-pendu",
  game: "hangman",
  title: "Comment jouer au pendu (et gagner plus souvent)",
  seoTitle: "Comment jouer au pendu : règles et astuces | GameLake",
  description: "Les règles du pendu simplement : comment préparer le mot, comment marchent les bonnes et mauvaises lettres, l'ordre des lettres et les astuces pour gagner.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Pour jouer au pendu, un joueur choisit un **mot secret** et trace **un tiret par lettre**. L'autre propose **une lettre à la fois** : une bonne lettre s'écrit dans toutes les cases où elle se trouve, une mauvaise ajoute **un trait au dessin du pendu**. On gagne en trouvant le mot avant la fin du dessin. En français, commencez par **le E**, puis **A, I et S**, et ensuite des consonnes fréquentes comme **N, R et T**.",
  sections: [
    {
      heading: "Les règles",
      blocks: [
        {
          type: "ol",
          items: [
            "Celui qui choisit pense à un mot et trace un tiret (_) par lettre. Annoncer la **catégorie** (un animal, un aliment) rend la partie plus juste.",
            "Celui qui devine propose une lettre.",
            "Si elle est dans le mot, on l'écrit dans **toutes** les cases où elle apparaît.",
            "Sinon, on dessine l'élément suivant du pendu et on note la lettre à côté pour que personne ne la redise.",
            "Celui qui devine peut proposer le mot entier à tout moment. Un mauvais mot compte en général comme une erreur.",
            "Celui qui devine gagne s'il complète le mot ; celui qui a choisi gagne si le dessin est fini avant.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EAOS", used: [1, 3], slots: "_O__E", theme: "Fruit" },
          alt: "Lettres E, A, O et S, avec A et S estompés comme erreurs, au-dessus du motif _O__E pour un fruit.",
          caption: "Un fruit, 5 lettres, deux erreurs : _O__E peut être POIRE ou POMME. Bonne lettre suivante : M, I ou R.",
        },
      ],
    },
    {
      heading: "Combien d'erreurs a-t-on droit ?",
      blocks: [{ type: "p", text: "Tout dépend du dessin. Le bonhomme classique accorde **6 erreurs** (tête, corps, deux bras, deux jambes) ; avec la potence (socle, poteau, poutre, corde), on monte à 10. Au [Pendu de GameLake](/fr/jeux/jeu-du-pendu/), vous avez droit à **10 erreurs en Facile, 7 en Normal et 5 en Difficile**." }],
    },
    {
      heading: "Les meilleures lettres pour commencer",
      blocks: [
        {
          type: "table",
          head: ["Ordre", "Lettres", "Pourquoi"],
          rows: [
            ["1re", "E", "La lettre la plus fréquente du français."],
            ["2e", "A, I, S", "Elles révèlent vite la forme du mot."],
            ["3e", "N, R, T, U, L, O", "Les lettres suivantes les plus courantes."],
            ["Ensuite", "C, D, M, P, G, B, V", "Le milieu du classement : laissez le motif décider."],
            ["En dernier", "J, Q, X, Z, Y, K, W, H, F", "Lettres rares : seulement si le motif les appelle."],
          ],
        },
        { type: "p", text: "**Les accents ne comptent pas.** Dans le jeu, É, È et Ê sont tous des E, et Ç est un C : proposer E remplit donc aussi ÉLÉPHANT ou FÊTE. **Attention au Y** : LYNX et GYM n'ont aucune autre voyelle." },
      ],
    },
    {
      heading: "Les astuces qui font gagner",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pensez en motifs, pas en lettres.** Devant _O__E, listez les mots possibles (POIRE, POMME) et choisissez la lettre qui les départage le mieux.",
            "**Regardez les terminaisons.** -TION, -MENT, -EUR, -ETTE et -ER sont partout ; un T ou un R trouvé peut révéler une fin entière.",
            "**Pensez aux paires.** Q est presque toujours suivi de U ; CH, OU, AI et EAU reviennent sans cesse.",
            "**Servez-vous de la catégorie.** Dans « Oiseaux », _ _ G N E, c'est sûrement CYGNE.",
            "**Proposez le mot quand vous êtes sûr.** Le dire tôt garde des erreurs pour la manche suivante.",
          ],
        },
        { type: "tip", text: "Bloqué au [Pendu de GameLake](/fr/jeux/jeu-du-pendu/) ? Touchez Apprends-moi : Hops propose la lettre présente dans le plus de mots qui collent encore au motif, l'astuce des meilleurs joueurs." },
      ],
    },
    {
      heading: "Des variantes à essayer",
      blocks: [
        {
          type: "ul",
          items: [
            "**Expressions :** faites deviner une expression plutôt qu'un mot, en montrant les espaces. Voir les [mots et expressions pour le pendu](/fr/guides/mots-pour-le-pendu/).",
            "**Mode difficile :** des mots courts avec des lettres rares. Essayez les [mots difficiles pour le pendu](/fr/guides/mots-difficiles-pendu/).",
            "**Équipes :** deux équipes devinent à tour de rôle, chacune avec ses propres erreurs.",
            "**Mot du jour :** GameLake propose chaque jour un mot commun, le même pour tout le monde.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Comment joue-t-on au pendu ?", "Un joueur choisit un mot secret et trace un tiret par lettre. L'autre propose des lettres : les bonnes remplissent leurs cases, les mauvaises ajoutent un élément au dessin. Il faut trouver le mot avant que le dessin soit terminé."],
    ["Combien d'essais a-t-on au pendu ?", "En général 6 erreurs : tête, corps, deux bras et deux jambes, ou plus si l'on dessine aussi la potence. GameLake en donne 10 en Facile, 7 en Normal et 5 en Difficile. Les bonnes lettres ne comptent jamais contre vous."],
    ["Quelle est la meilleure première lettre au pendu ?", "Le E : c'est la lettre la plus fréquente en français, accents compris. Essayez ensuite A, I et S, puis N, R et T."],
    ["Quel est le mot le plus difficile au pendu ?", "Les mots courts avec des lettres rares et sans E, comme LYNX, KIWI, JUDO ou QUIZ. Voir notre liste de mots difficiles pour le pendu."],
    ["Peut-on proposer le mot entier au pendu ?", "Oui, à tout moment. La plupart des joueurs comptent un mauvais mot comme une erreur."],
    ["Peut-on jouer au pendu en ligne entre amis ?", "Oui. Au Pendu de GameLake, choisissez 2 joueurs pour partager un appareil, ou En ligne puis Jouer avec un ami pour envoyer un lien à 2 à 6 joueurs."],
  ],
  related: ["hard-hangman-words", "good-hangman-words", "how-to-play-word-ladder"],
};

export default article;
