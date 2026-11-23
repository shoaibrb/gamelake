import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-ladder-tips",
  slug: "astuces-echelle-de-mots",
  game: "wordladder",
  title: "Comment résoudre une échelle de mots : 8 astuces efficaces",
  seoTitle: "Échelle de mots : 8 astuces pour la résoudre | GameLake",
  description:
    "Résolvez les échelles de mots plus vite : comptez les lettres qui diffèrent, partez de l'arrivée, changez la voyelle tôt et repérez les détours.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Pour résoudre une échelle de mots, **comparez le mot de départ et le mot d'arrivée lettre par lettre** : les lettres qui diffèrent sont celles à changer, donc l'échelle demande au moins autant d'étapes. Changez-les une par une, **prévoyez tôt le changement de voyelle**, ne touchez pas aux lettres déjà en place et **partez de l'arrivée** quand vous bloquez. Si aucune étape directe ne marche, un **détour d'une étape** par une autre lettre ouvre généralement le chemin.",
  sections: [
    {
      heading: "1. Comptez les lettres qui diffèrent",
      blocks: [
        {
          type: "p",
          text: "Placez les deux mots l'un sous l'autre et comparez-les position par position. Chaque lettre différente doit changer au moins une fois, donc **le nombre de lettres qui diffèrent est le minimum d'étapes possible**. Si le par de l'énigme est ce même nombre, chacune de ces lettres change exactement une fois et les lettres déjà identiques ne bougent pas.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "ladder", tiles: "GARE", slots: "PORT", highlight: [0, 1, 3] },
          alt: "Le mot de départ GARE sur des tuiles crème avec le G, le A et le E allumés en doré, et dessous le mot d'arrivée PORT sur des tuiles vertes. Seul le R est identique dans les deux mots.",
          caption: "GARE et PORT diffèrent par trois lettres (en doré) : l'échelle demande au moins trois étapes. Le R reste en place.",
        },
        {
          type: "p",
          text: "Ici le par vaut 3, donc la solution change le G, le E et le A une fois chacun : GARE, PARE, PART, PORT. Quand le par dépasse ce compte, vous savez d'avance qu'une lettre devra changer deux fois (voir l'astuce 6).",
        },
      ],
    },
    {
      heading: "2. Partez de l'arrivée",
      blocks: [
        {
          type: "p",
          text: "Une échelle se lit dans les deux sens, vous pouvez donc la résoudre de haut en bas. Listez les mots **à une lettre de l'arrivée** et cherchez celui qui est le plus proche de votre mot de départ. À côté de PORT, on trouve DORT, FORT, PART, PONT, POST, SORT et TORT. Seul PART garde à sa place une lettre de GARE (le A) ; de PART, une étape mène à PARE et une autre à GARE.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["GARE", "PARE", "PART", "PORT"],
            focus: ["1,0", "2,3", "3,1"],
            found: [["0,0", "0,3"], ["3,0", "3,3"]],
          },
          alt: "L'échelle GARE, PARE, PART, PORT lue de haut en bas, avec la lettre changée entourée dans chaque ligne : la première, puis la dernière, puis la deuxième.",
          caption: "Résolue par les deux bouts : PART est voisin de PORT et garde le A de GARE.",
        },
        {
          type: "tip",
          text: "Sur les longues échelles, travaillez par les deux bouts à la fois et visez un mot au milieu. Deux petites recherches sont bien plus faciles qu'une longue.",
        },
      ],
    },
    {
      heading: "3. Changez la voyelle tôt",
      blocks: [
        {
          type: "p",
          text: "Les consonnes se changent facilement, les voyelles beaucoup moins. MAIN a sept voisins en changeant la première lettre (BAIN, PAIN, SAIN…), mais aucun mot courant en changeant le A ou le I. TOUR a quatre voisins par la première lettre (COUR, FOUR, JOUR, POUR) et aucun par ses voyelles. Cherchez donc d'abord l'étape qui change une voyelle, tant que vous avez encore le choix des consonnes autour.",
        },
        {
          type: "p",
          text: "Si une voyelle ne peut pas devenir directement la lettre voulue, faites-la passer par une autre. De POUR à VAUT (POUR, PEUR, PEUT, VEUT, VAUT), le O devient d'abord E, et seulement ensuite A.",
        },
      ],
    },
    {
      heading: "4. Gardez les lettres déjà en place",
      blocks: [
        {
          type: "p",
          text: "Une lettre déjà à la bonne place, c'est un progrès acquis. Dans le jeu, les lettres identiques à l'arrivée portent une petite marque sous la tuile, pour voir d'un coup d'œil ce qui reste à changer. Ne touchez à une lettre déjà en place que si tous les autres coups sont bloqués, et prévoyez alors de la remettre (c'est un détour, astuce 6).",
        },
      ],
    },
    {
      heading: "5. Utilisez les motifs courants",
      blocks: [
        {
          type: "ul",
          items: [
            "**Les familles de mots** offrent beaucoup de changements de première lettre : BAIN, MAIN, PAIN, SAIN, ou COUR, FOUR, JOUR, POUR.",
            "**Les finales** alternent souvent entre T, S et X : VEUT et VEUX, SOIT et SOIS, FAIT et FAIS. Essayez-les quand la dernière lettre doit changer.",
            "**Les pluriels et les verbes conjugués** comptent dans le jeu (MOTS, VEUT, PARTE) et peuvent être le pont qui manque vers la fin.",
            "**Les groupes de voyelles** comme OI, OU et EU ouvrent des chemins qu'une voyelle seule n'ouvre pas : SOIR, LOUP et PEUR sont de bons marchepieds.",
          ],
        },
      ],
    },
    {
      heading: "6. Sachez quand un détour s'impose",
      blocks: [
        {
          type: "p",
          text: "Parfois le chemin direct est bouché et **une lettre doit changer deux fois**. Cela coûte une étape de plus, et c'est pourquoi le par dépasse parfois le nombre de lettres qui diffèrent. CHAT et CHEF ne diffèrent que par deux lettres, et pourtant le par vaut 3 :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["CHAT", "CHAR", "CHER", "CHEF"],
            focus: ["1,3", "2,2", "3,3"],
            found: [["0,0", "0,3"], ["3,0", "3,3"]],
          },
          alt: "L'échelle CHAT, CHAR, CHER, CHEF lue de haut en bas, avec la lettre changée entourée dans chaque ligne. La dernière lettre est entourée deux fois : le T devient R, puis le R devient F.",
          caption: "La dernière lettre fait un détour : le T devient R (pour passer par CHAR et CHER), et seulement ensuite F.",
        },
        {
          type: "p",
          text: "Comme le par dépasse d'un les deux lettres qui diffèrent, tout plus court chemin doit changer une lettre deux fois. Ici, la dernière lettre emprunte un R pendant deux barreaux. Quand le par dépasse d'un le nombre de lettres différentes, cherchez ce genre de lettre provisoire. Ne vous inquiétez pas si les marques des lettres semblent reculer d'une étape : Hops juge chaque étape d'après le nombre réel d'étapes restantes, donc un bon détour vous vaut quand même un **plus près** de sa part.",
        },
      ],
    },
    {
      heading: "7. Utilisez bien Apprends-moi, Annuler et Montrer une étape",
      blocks: [
        {
          type: "ul",
          items: [
            "**Annuler** est gratuit. Tentez une étape, regardez la réaction de Hops (plus près, pas de côté ou plus loin) et revenez en arrière si elle ne mène nulle part.",
            "**Apprends-moi** est gratuit aussi. Hops donne le mot suivant d'un plus court chemin et l'explique, par exemple \"Remplacez le G de GARE par P : PARE. Ensuite, encore 2 jusqu'à PORT.\" La lettre et sa touche s'allument, et c'est vous qui jouez.",
            "**Montrer une étape** joue le coup à votre place, mais coûte une étoile et une partie du score. Gardez-le pour quand Apprends-moi ne suffit pas.",
          ],
        },
        {
          type: "p",
          text: "Le meilleur moyen de progresser est d'utiliser Apprends-moi, puis de vous demander pourquoi Hops a choisi cette lettre. Après quelques échelles, vous repérerez les mêmes motifs sans aide. En course, il n'y a ni Apprends-moi ni Montrer une étape : entraînez-vous avant.",
        },
      ],
    },
    {
      heading: "8. Entraînez-vous un peu chaque jour",
      blocks: [
        {
          type: "p",
          text: "Les échelles deviennent plus faciles à mesure que vous apprenez quels mots ont beaucoup de voisins. Commencez en Facile (mots de 3 lettres, par de 3 ou 4), passez en Moyen puis Difficile, et jouez l'échelle **Du jour** de 4 lettres dans [Échelle de mots](/fr/jeux/echelle-de-mots/), une nouvelle chaque jour. Pour vous entraîner sur papier, essayez nos [exemples d'échelles de mots avec solutions](/fr/guides/exemples-echelle-de-mots/), et si vous découvrez le jeu, lisez d'abord [comment jouer à l'échelle de mots](/fr/guides/comment-jouer-echelle-de-mots/).",
        },
        {
          type: "p",
          text: "Raisonner lettre par lettre aide aussi dans d'autres jeux de mots : voyez notre guide du [meilleur mot pour commencer](/fr/guides/meilleur-mot-pour-commencer/) au Mot mystère et les astuces pour [trouver un mot avec des lettres mélangées](/fr/guides/trouver-un-mot-avec-des-lettres-melangees/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Y a-t-il une astuce pour résoudre les échelles de mots ?",
      "Comptez les lettres qui diffèrent entre le départ et l'arrivée pour connaître le minimum d'étapes, changez la voyelle tôt et partez de l'arrivée quand vous bloquez.",
    ],
    [
      "Comment connaître le nombre minimum d'étapes d'une échelle ?",
      "Il faut au moins autant d'étapes que de lettres qui diffèrent. S'il en faut plus, une lettre doit changer deux fois. Sur GameLake, le par vous donne le nombre exact.",
    ],
    [
      "Une même lettre peut-elle changer deux fois ?",
      "Oui. Parfois une lettre doit prendre une valeur provisoire pour contourner une impasse, ce qui ajoute une étape. HEAD à TAIL, en anglais, et CHAT à CHEF fonctionnent ainsi.",
    ],
    [
      "Que faire quand on bloque sur une échelle de mots ?",
      "Listez les mots à une lettre de votre mot actuel et à une lettre de l'arrivée, puis cherchez un lien entre eux. Dans le jeu, Apprends-moi montre l'étape suivante gratuitement.",
    ],
    [
      "Apprends-moi coûte-t-il des étoiles dans Échelle de mots ?",
      "Non. Apprends-moi explique seulement le coup suivant, et c'est vous qui le jouez. Montrer une étape le joue à votre place et coûte une étoile.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-examples", "best-starting-words", "how-to-unscramble-words"],
};

export default article;
