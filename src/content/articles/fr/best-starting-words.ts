import type { TranslatedArticle } from "../types";

/*
 * Localized rather than translated word for word: French players get French words in
 * Mot mystère, so every figure below was recomputed with the game's own scoring on
 * src/games/wordguess/words/fr.answers.json (514 answers) and fr.valid.json (5,639 guesses),
 * using the same method as the English guide.
 */

const article: TranslatedArticle = {
  source: "best-starting-words",
  slug: "meilleur-mot-pour-commencer",
  game: "wordguess",
  title: "Les meilleurs mots pour commencer aux jeux de mots en 5 lettres",
  seoTitle: "Les meilleurs mots pour commencer (5 lettres) | GameLake",
  description:
    "Les meilleurs premiers mots, testés sur les 514 réponses de Mot mystère : fréquence des lettres, deuxième mot, lettres doublées et sens des couleurs.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Les meilleurs mots pour commencer utilisent cinq lettres différentes et fréquentes. Dans les 514 réponses françaises de Mot mystère, les lettres les plus courantes sont E, R, A, I, O, T, N et L, et les premiers mots qui en sont faits, comme **TAIRE**, **TARIE**, **CARTE** et **LITRE**, ne laissent en moyenne que 14 à 17 réponses possibles. Évitez les lettres répétées au premier essai, puis testez cinq lettres nouvelles, par exemple TAIRE suivi de CLOUS.",
  sections: [
    {
      heading: "Ce que veulent dire les couleurs",
      blocks: [
        {
          type: "p",
          text: "Après chaque proposition, chaque case change de couleur pour vous renseigner sur sa lettre. Dans Mot mystère sur GameLake :",
        },
        {
          type: "ul",
          items: [
            "**Orange** : la bonne lettre à la bonne place.",
            "**Turquoise avec un petit point** : la lettre est dans le mot, mais à une autre place.",
            "**Foncé** : la lettre n'est pas dans le mot (ou pas autant de fois que vous l'avez tapée).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "wordguess", answer: "PORTE", guesses: ["TAIRE"] },
          alt: "La proposition TAIRE. T est turquoise, A foncé, I foncé, R turquoise et E orange.",
          caption:
            "La réponse est PORTE. E est à la bonne place (orange), T et R sont dans le mot mais ailleurs (turquoise), A et I n'y sont pas.",
        },
        {
          type: "p",
          text: "Si vous avez l'habitude des jeux de mots quotidiens comme Wordle, l'orange joue le rôle du vert (ou du rouge) et le turquoise celui du jaune. Le point sur les cases turquoise permet de ne jamais dépendre de la couleur seule.",
        },
      ],
    },
    {
      heading: "Quelles sont les lettres les plus fréquentes ?",
      blocks: [
        {
          type: "p",
          text: "Un premier mot sert surtout à tester des lettres. Nous avons donc compté combien des **514 réponses** de la liste française de Mot mystère contiennent chaque lettre au moins une fois. Le E écrase tout, et cinq autres lettres apparaissent dans près d'un tiers des réponses ou plus :",
        },
        {
          type: "table",
          head: ["Lettre", "Réponses qui la contiennent", "Part"],
          rows: [
            ["E", "377", "73,3 %"],
            ["R", "210", "40,9 %"],
            ["A", "203", "39,5 %"],
            ["I", "177", "34,4 %"],
            ["O", "168", "32,7 %"],
            ["T", "152", "29,6 %"],
            ["N", "136", "26,5 %"],
            ["L", "124", "24,1 %"],
            ["U", "115", "22,4 %"],
            ["C", "101", "19,6 %"],
          ],
          caption: "Les dix lettres les plus fréquentes dans les réponses de Mot mystère (S est à égalité avec C).",
        },
        {
          type: "p",
          text: "À l'autre bout, **W, K, Q et Z** apparaissent chacune dans 6 réponses au plus (environ 1 % ou moins) : inutile de leur consacrer une case au début. La position compte aussi : **E** termine plus de la moitié des réponses (51,6 %), **R** (10,1 %) et T (7,6 %) sont aussi des lettres finales courantes, et aucune lettre ne domine le début du mot (P 9,5 %, C 9,1 %, S 8,4 %).",
        },
      ],
    },
    {
      heading: "Les meilleurs mots pour commencer, testés",
      blocks: [
        {
          type: "p",
          text: "Les lettres fréquentes sont un bon repère, mais le vrai test, c'est à quel point un mot réduit les possibilités. Pour chaque mot de départ, nous l'avons coloré face à chacune des 514 réponses, exactement comme le fait le jeu, puis compté combien de réponses correspondaient encore à ces couleurs. La moyenne indique combien de mots il vous reste en général après votre premier essai.",
        },
        {
          type: "table",
          head: ["Premier mot", "Réponses restantes en moyenne", "Pire cas"],
          rows: [
            ["**TAIRE**", "13,5", "46"],
            ["**TARIE**", "13,9", "46"],
            ["AORTE", "15,2", "47"],
            ["**CARTE**", "16,3", "56"],
            ["**LITRE**", "16,7", "52"],
            ["NOIRE", "16,9", "61"],
            ["AUTRE", "17,1", "58"],
            ["ADIEU", "33,1", "83"],
            ["AUDIO", "33,6", "74"],
          ],
          caption:
            "Plus c'est bas, mieux c'est. Calculé sur les 514 réponses de la liste française de Mot mystère.",
        },
        {
          type: "p",
          text: "Tous les mots du haut du tableau sont d'excellents choix. Sur l'ensemble des 5 639 propositions acceptées, TAIRE est le meilleur de tous, suivi de TIARE (13,7) et TARIE, mais aucun des trois n'est jamais la réponse. CARTE et LITRE font un peu moins bien, mais ce sont les meilleurs mots qui peuvent aussi être la solution, avec une petite chance de gagner du premier coup.",
        },
        {
          type: "tip",
          text: "**Pourquoi pas un mot plein de voyelles ?** ADIEU et AUDIO testent quatre voyelles, mais U et D sont bien plus rares que R et T, et plus des deux tiers des réponses n'ont que deux voyelles. Avec TAIRE, vous trouvez vite les voyelles ; ce sont les consonnes qui départagent vraiment la liste.",
        },
      ],
    },
    {
      heading: "Un bon deuxième mot",
      blocks: [
        {
          type: "p",
          text: "Si votre premier essai revient presque entièrement foncé, ne gâchez pas le deuxième à réutiliser ces lettres. Un deuxième mot de **cinq nouvelles lettres fréquentes** teste dix lettres en deux essais, et la bonne paire ne laisse en moyenne que deux réponses environ :",
        },
        {
          type: "table",
          head: ["Deux premiers mots", "Réponses restantes en moyenne"],
          rows: [
            ["TAIRE, puis CLOUS", "2,0"],
            ["CARTE, puis LIONS", "1,9"],
            ["TARIE, puis BONUS", "2,2"],
          ],
        },
        {
          type: "p",
          text: "Si votre premier essai a déjà allumé deux ou trois cases, il vaut en général mieux proposer un mot qui respecte ces indices. Mais quand il ne reste qu'une poignée de réponses, un mot qui teste les lettres qu'elles n'ont pas en commun peut être plus rapide, même s'il ne peut pas être la réponse :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "DROIT",
            guesses: ["TAIRE", "CLOUS", "DROIT"],
            blank: 3,
          },
          alt: "Trois propositions. TAIRE : T, I et R turquoise, le reste foncé. CLOUS : O orange, le reste foncé. DROIT : les cinq cases orange.",
          caption:
            "TAIRE trouve un T, un I et un R mal placés, ce qui laisse trois réponses : DROIT, BRUIT et FRUIT. Le O de CLOUS en 3e position les élimine toutes sauf DROIT.",
        },
      ],
    },
    {
      heading: "Les lettres peuvent-elles se répéter ?",
      blocks: [
        {
          type: "p",
          text: "Oui. **173 des 514 réponses (33,7 %)** ont au moins une lettre en double, comme COMME, AUSSI, ANNEE et VILLE. C'est pourquoi une lettre répétée est un mauvais premier essai (elle ne teste que quatre lettres), mais vaut la peine d'être envisagée plus tard, quand vos indices correspondent à un mot comme TERRE.",
        },
        {
          type: "p",
          text: "Les lettres doublées sont colorées une par une. Les lettres bien placées sont comptées en premier, et chaque exemplaire en plus ne s'allume que si la réponse en contient encore un :",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordguess",
                answer: "PORTE",
                guesses: ["TERRE"],
              },
              alt: "La proposition TERRE face à la réponse PORTE : T turquoise, premier E foncé, premier R orange, deuxième R foncé, dernier E orange.",
              caption:
                "Réponse PORTE : elle n'a qu'un R et qu'un E, donc seuls le R et le E bien placés s'allument.",
            },
            {
              diagram: {
                kind: "wordguess",
                answer: "TERRE",
                guesses: ["ENTRE"],
              },
              alt: "La proposition ENTRE face à la réponse TERRE : premier E turquoise, N foncé, T turquoise, R orange, dernier E orange.",
              caption: "Réponse TERRE : elle a deux E, donc les deux s'allument.",
            },
          ],
        },
      ],
    },
    {
      heading: "Un plan simple pour chaque partie",
      blocks: [
        {
          type: "ol",
          items: [
            "Ouvrez avec un mot fort comme TAIRE, TARIE, CARTE ou LITRE, et gardez-le pour apprendre ses motifs.",
            "Si vous n'avez obtenu qu'une couleur ou aucune, jouez ensuite cinq nouvelles lettres (CLOUS, LIONS, BONUS ou équivalent).",
            "Dès que vous avez deux ou trois indices, ne proposez que des mots qui les respectent tous.",
            "Pensez à la position : le E adore la fin du mot, tout comme R et T, et le début est souvent une consonne comme P, C ou S.",
            "Vous hésitez entre quelques mots ? Choisissez-en un qui teste aussi une lettre capable d'éliminer les autres.",
            "Pensez aux doubles. Si rien ne colle, essayez un mot avec une lettre répétée.",
          ],
        },
      ],
    },
    {
      heading: "Mot du jour, mode Difficile et Apprends-moi sur GameLake",
      blocks: [
        {
          type: "p",
          text: "Le **mot du jour** est le même pour tous ceux qui jouent dans la même langue et change à minuit, heure locale. Il parcourt toute la liste des réponses dans un ordre mélangé fixe : un mot ne revient donc pas avant que les 514 aient été utilisés. **Facile**, **Moyen** et **Difficile** sont des parties d'entraînement à rejouer autant que vous voulez : Facile pioche dans le tiers des mots les plus courants et permet de révéler une lettre, et Difficile vous oblige à garder chaque lettre orange à sa place et à réutiliser chaque lettre turquoise. En mode Difficile, un deuxième mot de cinq nouvelles lettres n'est permis que si votre premier essai est revenu entièrement foncé.",
        },
        {
          type: "p",
          text: "En Facile et en Moyen, **Apprends-moi** vous dit ce que vous savez déjà et propose un mot qui respecte tous les indices tout en testant les nouvelles lettres les plus utiles. Sans aucun indice, sa suggestion est AUTRE, qui figure dans le tableau ci-dessus.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quel est le meilleur mot pour commencer un jeu de mots en 5 lettres ?",
      "Un mot de cinq lettres différentes et fréquentes. Testés sur les réponses françaises de Mot mystère, TAIRE et TARIE font le mieux, avec environ 14 réponses restantes sur 514 en moyenne ; parmi les mots qui peuvent aussi être la réponse, CARTE et LITRE arrivent en tête.",
    ],
    [
      "La réponse peut-elle contenir deux fois la même lettre ?",
      "Oui. Environ une réponse sur trois de Mot mystère a une lettre répétée, comme COMME ou VILLE. Une lettre ne s'allume qu'autant de fois qu'elle apparaît dans la réponse.",
    ],
    [
      "Que veulent dire les couleurs dans Mot mystère ?",
      "Orange : la bonne lettre à la bonne place. Turquoise avec un petit point : la lettre est dans le mot mais à une autre place. Foncé : elle n'est pas dans le mot.",
    ],
    [
      "ADIEU est-il un bon mot pour commencer ?",
      "Ce n'est pas le meilleur. Il trouve les voyelles, mais laisse environ 33 réponses en moyenne, contre environ 14 pour TAIRE, parce que des consonnes fréquentes comme R et T départagent mieux la liste.",
    ],
    [
      "Faut-il utiliser le même premier mot tous les jours ?",
      "C'est une bonne habitude. Vous apprenez ce que signifie en général chaque combinaison de couleurs de votre mot, ce qui rend votre deuxième essai plus rapide et meilleur.",
    ],
    [
      "Le mot du jour revient-il ?",
      "Pas avant longtemps. Le mot du jour parcourt les 514 réponses dans un ordre mélangé fixe, une par jour, avant qu'un mot ne revienne.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
  ],
};

export default article;
