import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "hard-hangman-words",
  slug: "mots-difficiles-pendu",
  game: "hangman",
  title: "Mots difficiles pour le pendu (et pourquoi ils marchent)",
  seoTitle: "Mots difficiles au pendu : les plus durs | GameLake",
  description: "Les mots les plus durs à trouver au pendu : courts, avec des lettres rares comme J, K, Z ou X, sans E ni A, plus les pièges et pourquoi ils déroutent.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Les mots les plus durs au pendu sont **courts, avec des lettres rares et sans les voyelles habituelles**, comme **JAZZ, QUIZ, LYNX, KIWI et JUDO**. Les mots longs sont plus faciles, car chaque bonne lettre remplit beaucoup de cases. Choisissez des mots avec **J, Q, X, Z, K, W ou Y**, **sans E ni A** (les deux premières lettres que presque tout le monde propose en français) ou qui **finissent de façon inhabituelle** (SPHINX, FJORD), et votre adversaire épuisera vite ses erreurs.",
  sections: [
    {
      heading: "Pourquoi certains mots sont si durs",
      blocks: [
        { type: "p", text: "En français, presque tout le monde commence par les lettres fréquentes : E, A, I, S, puis N, R, T. Un mot difficile ne donne rien à ces propositions. Trois choses rendent un mot coriace :" },
        {
          type: "ul",
          items: [
            "**Il est court.** Un mot de 3 ou 4 lettres a peu de cases : chaque erreur coûte cher et le motif donne peu d'indices.",
            "**Il utilise des lettres rares.** J, Q, X, Z, K, W et Y sont proposés tard, quand les erreurs se sont accumulées.",
            "**Il n'a ni E ni A.** JUDO, KIWI et LYNX esquivent les deux premières lettres que tout le monde propose.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EAISNR", used: [0, 1, 2, 3, 4, 5], slots: "____", theme: "Mot caché : JUDO" },
          alt: "Six lettres estompées, E A I S N R, toutes fausses, au-dessus de quatre cases vides.",
          caption: "Pour JUDO, les six lettres les plus populaires ratent. En Difficile, la partie est déjà perdue.",
        },
      ],
    },
    {
      heading: "Mots courts avec des lettres rares",
      blocks: [
        { type: "p", text: "Ce sont les plus coriaces. Aucun n'est rare : tout le monde les connaît, mais ils évitent les lettres qu'on propose d'abord." },
        {
          type: "table",
          head: ["3–4 lettres", "5 lettres", "6 lettres et plus"],
          rows: [
            ["JAZZ", "KAYAK", "JUKEBOX"],
            ["QUIZ", "VODKA", "ZIGZAG"],
            ["KIWI", "WAGON", "WHISKY"],
            ["LYNX", "FJORD", "SPHINX"],
            ["YAK", "ZÈBRE", "JAGUAR"],
            ["ONYX", "JOKER", "KIOSQUE"],
            ["JUDO", "PIZZA", "XYLOPHONE"],
            ["ZÉRO", "BOXER", "PYJAMA"],
          ],
          caption: "Dans le jeu, les accents ne comptent pas : le È de ZÈBRE est un E.",
        },
      ],
    },
    {
      heading: "Mots sans E ni A",
      blocks: [
        {
          type: "table",
          head: ["Courts", "Plus longs"],
          rows: [
            ["LYNX", "BIJOUX"],
            ["KIWI", "HIBOUX"],
            ["JUDO", "TOUJOURS"],
            ["ZOO", "COUCOU"],
            ["GNOU", "FOURMI"],
            ["FJORD", "POUSSIN"],
            ["BIJOU", "BOUILLON"],
            ["HIBOU", "TOURNOI"],
          ],
          caption: "Les deux premières propositions ratent. Seul celui qui tente vite O, U ou I garde ses chances.",
        },
      ],
    },
    {
      heading: "Les pièges : doubles rares et mots venus d'ailleurs",
      blocks: [
        { type: "p", text: "Les lettres rares en double et les mots empruntés cassent les motifs qu'on attend en français :" },
        {
          type: "ul",
          items: [
            "**Lettres rares en double :** JAZZ, PIZZA, ZIGZAG, KAYAK, JOUJOU",
            "**Mots venus d'ailleurs :** WHISKY, KÉFIR, YAOURT, KAYAK, JUDO, KIWI",
            "**Fins inhabituelles :** LYNX, SPHINX, ONYX, FJORD, QUIZ, AZUR",
          ],
        },
        { type: "tip", text: "Vous jouez entre amis ? Choisissez un mot que tout le monde connaît. Un mot très rare fait gagner, mais ce n'est pas drôle. JAZZ, KIWI et LYNX sont justes et pourtant redoutables." },
      ],
    },
    {
      heading: "Comment deviner un mot difficile",
      blocks: [
        {
          type: "ol",
          items: [
            "Si le mot est **court et que E et A ont raté**, essayez **O, U puis Y**.",
            "Après un Z, un J ou un X trouvé, pensez aux **doubles** : ZZ revient souvent dans les mots difficiles (JAZZ, PIZZA).",
            "Servez-vous de la **catégorie** s'il y en a une : dès qu'on sait que c'est un animal, LYNX, YAK et GNOU viennent vite à l'esprit.",
          ],
        },
        { type: "p", text: "Plus d'astuces dans [comment jouer et gagner au pendu](/fr/guides/comment-jouer-au-pendu/). Envie de mots plus faciles pour des enfants ou une soirée ? Voir les [mots et expressions pour le pendu](/fr/guides/mots-pour-le-pendu/)." },
        { type: "tip", text: "Au [Pendu de GameLake](/fr/jeux/jeu-du-pendu/), le mode 2 joueurs permet à l'un de taper un mot secret pour l'autre, et les tables en ligne accueillent 2 à 6 amis. Testez-en un sur eux." },
      ],
    },
  ],
  faq: [
    ["Quel est le mot le plus difficile au pendu ?", "En français, ce sont souvent des mots courts sans E ni A avec des lettres rares, comme LYNX, KIWI ou JUDO, ou des mots comme JAZZ et QUIZ : ils esquivent les lettres que presque tout le monde propose d'abord."],
    ["Les mots longs sont-ils difficiles au pendu ?", "En général non. Ils ont beaucoup de cases, donc presque chaque bonne lettre en révèle plusieurs et la forme du mot apparaît vite. Les mots courts aux lettres rares sont plus durs."],
    ["Quels mots difficiles choisir entre amis ?", "Des mots courts et connus avec des lettres rares : JAZZ, QUIZ, KIWI, LYNX, YAK, KAYAK, FJORD et ZIGZAG. Tout le monde les connaît, mais ils échappent aux propositions habituelles."],
    ["Quelle lettre proposer si E et A ratent ?", "O ou U, puis Y. Des mots comme LYNX, KIWI, JUDO, HIBOU ou BIJOU n'ont ni E ni A."],
    ["Quel mot difficile de 5 lettres pour le pendu ?", "KAYAK, VODKA, WAGON, FJORD, JOKER et PIZZA sont de bons choix difficiles en 5 lettres."],
  ],
  related: ["good-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
