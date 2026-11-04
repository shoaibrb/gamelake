import type { TranslatedArticle } from "../types";

/*
 * Localized rather than translated: every figure, word family and example game below was
 * recomputed with the game's own scoring on src/games/wordguess/words/fr.answers.json
 * (514 answers) and fr.valid.json (5,639 accepted guesses). The test solver opens with TAIRE
 * and then greedily picks the guess that leaves the fewest answers on average, the same
 * method as the English guide (which reproduces the English figures exactly).
 */

const article: TranslatedArticle = {
  source: "5-letter-word-game-strategy",
  slug: "strategie-jeu-de-mots-5-lettres",
  game: "wordguess",
  title: "Stratégie pour les jeux de mots en 5 lettres : trouver en 3 essais",
  seoTitle: "Jeux de mots en 5 lettres : trouver en 3 essais | GameLake",
  description:
    "Trouvez en 3 essais : respecter les indices ou départager, les familles comme _OMME, les lettres doublées et le mode Difficile, testé sur 514 mots.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour trouver un mot de 5 lettres en 3 essais, servez-vous de votre deuxième essai pour **départager les mots qui restent**, pas seulement pour respecter les indices. Quand plusieurs réponses ne diffèrent que d'une lettre, comme COMME, SOMME, POMME et GOMME, consacrez un essai à un mot qui teste ces lettres ensemble. Et lisez attentivement les lettres doublées : une lettre qui s'allume une fois et reste foncée une fois n'est dans le mot qu'une seule fois. Testée sur les 514 réponses françaises de Mot mystère, cette méthode résout **environ 88 % des parties en 3 essais** et n'en demande jamais plus de 4.",
  sections: [
    {
      heading: "Pourquoi tout se joue entre le 2e et le 4e essai",
      blocks: [
        {
          type: "p",
          text: "Un bon premier mot, comme TAIRE ou CARTE, laisse en moyenne 13 à 16 réponses possibles (notre guide des [meilleurs mots pour commencer](/fr/guides/meilleur-mot-pour-commencer/) détaille le test). Tout le reste consiste à passer de ces quelques mots à un seul, le plus vite possible. Ces idées valent pour Wordle et tous les jeux qui utilisent les mêmes indices de couleur ; les chiffres viennent de la liste française de Mot mystère sur GameLake.",
        },
        {
          type: "p",
          text: "Pour mesurer l'importance des essais du milieu, nous avons fait jouer à un petit solveur informatique chacune des 514 réponses, en ouvrant toujours avec TAIRE, selon trois règles différentes pour la suite :",
        },
        {
          type: "table",
          head: [
            "Après TAIRE, le solveur peut proposer…",
            "Trouvé en 3 essais ou moins",
            "Pire partie",
          ],
          rows: [
            ["**N'importe quel mot accepté** (5 639)", "88 %", "4 essais"],
            ["N'importe quel mot permis en **mode Difficile**", "80 %", "5 essais"],
            [
              "**Seulement des mots qui peuvent être la réponse**",
              "79 %",
              "5 essais",
            ],
          ],
          caption:
            "À chaque fois, le solveur choisissait l'essai qui laissait le moins de réponses en moyenne. Calculé sur la liste française des réponses de GameLake.",
        },
        {
          type: "p",
          text: "Toute la différence se fait sur les cas difficiles. Quand le solveur a le droit de proposer un mot qui ne peut pas être la réponse, il teste plusieurs lettres à la fois et ne reste jamais coincé. Quand il ne peut proposer que des réponses possibles, il doit parfois les essayer une par une.",
        },
      ],
    },
    {
      heading: "Respecter ou départager ? Choisir le 2e essai",
      blocks: [
        {
          type: "p",
          text: "Après votre premier essai, estimez combien de mots conviennent encore. Puis choisissez :",
        },
        {
          type: "ul",
          items: [
            "**Un ou deux mots conviennent** : proposez-en un. Vous gagnerez peut-être tout de suite, et vous connaîtrez la réponse au tour suivant à coup sûr.",
            "**Une poignée de mots conviennent et diffèrent à plusieurs endroits** : un mot qui respecte les indices les départage en général bien aussi. Proposez-en un.",
            "**Beaucoup de mots conviennent, ou ils ne diffèrent qu'à un seul endroit** : proposez un mot qui teste les lettres qu'ils **n'ont pas** en commun, même s'il ne peut pas être la réponse.",
          ],
        },
        {
          type: "p",
          text: "Un bon mot départageur réutilise le moins possible de lettres connues et concentre les lettres qui distinguent les candidats. Il peut aussi faire deux choses à la fois, comme dans cette partie :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "GENRE",
            guesses: ["TAIRE", "VERRE", "GENRE"],
            blank: 3,
          },
          alt: "Trois essais face à la réponse GENRE. TAIRE : R et E orange, le reste foncé. VERRE : V foncé, E orange, premier R foncé, deuxième R orange, dernier E orange. GENRE : tout orange.",
          caption:
            "TAIRE laisse 13 mots finissant par RE. VERRE teste le R deux fois et le E deux fois : le mot a deux E et un seul R. Il ne reste que GENRE, HEURE et DEGRE.",
        },
      ],
    },
    {
      heading: "Méfiez-vous des familles de mots",
      blocks: [
        {
          type: "p",
          text: "La façon classique de perdre, c'est trouver quatre lettres au 2e ou 3e essai, puis manquer d'essais pour la cinquième. C'est le cas des **familles de mots** : des réponses qui partagent quatre lettres aux mêmes places. Voici les plus grandes de la liste française de Mot mystère :",
        },
        {
          type: "table",
          head: ["Motif", "Réponses", "Combien"],
          rows: [
            ["_OMME", "COMME, HOMME, SOMME, POMME, GOMME", "5"],
            ["_IGNE", "LIGNE, SIGNE, DIGNE, VIGNE", "4"],
            ["_ALLE", "SALLE, BALLE, DALLE, HALLE", "4"],
            ["_ABLE", "TABLE, SABLE, CABLE, FABLE", "4"],
            ["_OUTE", "TOUTE, DOUTE, ROUTE", "3"],
            ["_ORTE", "PORTE, SORTE, FORTE", "3"],
            ["_ILLE", "VILLE, FILLE, MILLE", "3"],
          ],
          caption:
            "Les familles de trois réponses ou plus qui ne diffèrent qu'à un endroit, parmi les 514 réponses françaises de GameLake.",
        },
        {
          type: "p",
          text: "La règle : **s'il reste plus de mots que d'essais, arrêtez de les essayer un par un.** Trouvez un mot qui contient le plus possible des lettres manquantes. CHIPS départage toute la famille _OMME d'un coup, CHEFS règle _ABLE, et BORDS trie SALLE, BALLE, DALLE et HALLE.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "POMME",
            guesses: ["TAIRE", "HOMME", "COUPS", "POMME"],
            blank: 2,
          },
          alt: "Quatre essais face à la réponse POMME. TAIRE : seul le E final est orange. HOMME : O, M, M et E orange, H foncé. COUPS : O orange, P turquoise, C, U et S foncés. POMME : tout orange.",
          caption:
            "HOMME laisse COMME, SOMME, POMME et GOMME. Les essayer à tour de rôle pourrait mener jusqu'au 6e essai. COUPS ne peut pas être la réponse, mais il teste C, P et S d'un coup, et le P turquoise tranche.",
        },
      ],
    },
    {
      heading: "Lire les lettres doublées",
      blocks: [
        {
          type: "p",
          text: "Une réponse sur trois répète une lettre, et ce sont les doubles qui sèment le plus de confusion. Deux règles couvrent tous les cas, car chaque exemplaire d'une lettre est coloré séparément :",
        },
        {
          type: "ul",
          items: [
            "**Tous les exemplaires s'allument** (orange ou turquoise) : le mot en contient **au moins** autant. Dans la partie GENRE ci-dessus, les deux E se sont allumés : il y en a au moins deux.",
            "**Un exemplaire s'allume et un autre reste foncé** : le mot en contient **exactement** autant. Un R était orange et l'autre foncé : GENRE contient exactement un R.",
          ],
        },
        {
          type: "p",
          text: "Quelles lettres sont le plus souvent doublées ? Dans les réponses de GameLake, le **E** est doublé dans 76 mots, loin devant R (17), L (15), puis S, A et T (11 chacune). Dans 57 réponses, les deux exemplaires sont côte à côte, comme le LL de VILLE ou le MM de POMME, et une seule réponse utilise trois fois la même lettre : ELEVE.",
        },
        {
          type: "tip",
          text: "Pensez à une lettre doublée quand vos indices n'ont plus de sens : vous avez placé trois ou quatre lettres, le reste de l'alphabet est presque tout foncé, et aucun mot ne semble convenir. Essayez de doubler une lettre que vous avez déjà, surtout E, R, L ou S.",
        },
      ],
    },
    {
      heading: "Mode Difficile : prévoyez un essai de plus",
      blocks: [
        {
          type: "p",
          text: "En mode **Difficile** sur GameLake, chaque lettre orange doit rester à sa place et chaque lettre turquoise doit être réutilisée. Les lettres foncées ne sont pas interdites, mais les utiliser gâche de la place. Cela supprime l'essai départageur dès que vous avez trouvé quelques lettres : c'est pourquoi la pire partie du solveur en Difficile monte à 5 essais (pour SALLE, SABLE ou VIGNE, par exemple) au lieu de 4.",
        },
        {
          type: "ul",
          items: [
            "**Remplissez le 2e essai de lettres nouvelles.** Vous devez réutiliser ce que le 1er a trouvé, mais remplissez toutes les autres places de lettres nouvelles et fréquentes. Chaque essai suivant a moins de places libres.",
            "**Utilisez les places libres.** Si seules trois places sont fixées, mettez dans les deux autres des lettres qui départagent les mots restants, pas des lettres déjà éliminées.",
            "**Déplacez les lettres turquoise.** Le mode Difficile vérifie seulement qu'une lettre turquoise est utilisée. Mettez-la à une nouvelle place à chaque fois, sinon vous n'apprenez rien de neuf.",
            "**Devancez les familles.** Une fois _OMME ou _ALLE verrouillé, le mode Difficile vous oblige à essayer les mots un par un. Mettre des lettres de famille fréquentes comme S, P, C, B, D ou L dans vos deux premiers essais rend ce piège moins probable.",
          ],
        },
      ],
    },
    {
      heading: "Un plan en 3 essais",
      blocks: [
        {
          type: "ol",
          items: [
            "Ouvrez avec un mot fort de cinq lettres fréquentes, comme TAIRE, TARIE ou CARTE.",
            "Comptez ce qui reste. Si beaucoup de mots conviennent, proposez cinq lettres nouvelles ou un mot départageur. Si quelques-uns conviennent, proposez-en un.",
            "Avant le 3e essai, cherchez une famille. S'il reste plus de mots que d'essais, jouez un mot qui teste leurs différences.",
            "Vérifiez les doubles : un exemplaire allumé plus un exemplaire foncé, c'est exactement un.",
            "En Facile, privilégiez les mots de tous les jours : la réponse vient toujours du tiers le plus courant de la liste. En Moyen, en Difficile et pour le mot du jour, n'importe laquelle des 514 réponses peut sortir.",
          ],
        },
      ],
    },
    {
      heading: "Vérifiez votre raisonnement avec Apprends-moi",
      blocks: [
        {
          type: "p",
          text: "Dans [Mot mystère](/fr/jeux/mot-mystere/), touchez **Apprends-moi** en Facile ou en Moyen : Hops résume ce que vous savez, puis propose un mot qui respecte tous les indices tout en testant les nouvelles lettres les plus utiles (ou vous dit quand un seul mot convient). Il propose toujours une réponse possible : c'est le choix « respecter ». Si vous pensez à plusieurs autres mots qui conviennent et ne diffèrent qu'à un endroit, c'est le signal pour envisager plutôt un mot départageur. Le Facile permet aussi de révéler une lettre. Le **mot du jour** est le même pour tous et change à minuit, heure locale.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment trouver un mot de 5 lettres en 3 essais ?",
      "Ouvrez avec cinq lettres fréquentes, puis servez-vous du 2e essai pour départager les mots restants. Si plusieurs réponses partagent quatre lettres, proposez un mot qui teste les cinquièmes lettres ensemble au lieu de les essayer une par une.",
    ],
    [
      "Mon 2e essai doit-il utiliser des lettres nouvelles ou respecter les indices ?",
      "S'il reste beaucoup de mots possibles, cinq lettres nouvelles ou un mot départageur en disent en général plus. S'il n'en reste que quelques-uns qui diffèrent à plusieurs endroits, proposez-en un.",
    ],
    [
      "Que signifie une lettre colorée une fois et foncée une autre fois ?",
      "Le mot contient exactement autant d'exemplaires qu'il y en a d'allumés. Si un E est turquoise et un autre foncé, le mot a exactement un E.",
    ],
    [
      "Quels sont les mots de 5 lettres les plus difficiles à trouver ?",
      "Ceux des grandes familles de mots, comme les mots en _OMME (COMME, HOMME, SOMME, POMME, GOMME) ou en _ALLE, car trouver quatre lettres laisse encore plusieurs options.",
    ],
    [
      "Le mode Difficile est-il plus dur ?",
      "Oui. Vous devez garder les lettres orange à leur place et réutiliser les lettres turquoise : impossible de consacrer un essai à tester de nouvelles lettres une fois que vous en avez trouvé quelques-unes. Notre solveur de test n'a jamais eu besoin de plus de 4 essais normalement, mais jusqu'à 5 en mode Difficile.",
    ],
    [
      "Combien de réponses ont des lettres doublées ?",
      "Dans la liste française de GameLake, 173 des 514 réponses (environ une sur trois) répètent une lettre. Le E est de loin la lettre la plus souvent doublée.",
    ],
  ],
  related: [
    "best-starting-words",
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
  ],
};

export default article;
