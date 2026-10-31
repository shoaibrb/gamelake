import type { TranslatedArticle } from "../types";

/*
 * Localized: the 4×4 mini is a French grid (PIN, ORAL, TIGE, SES across; POT, IRIS, NAGE, LES
 * down) found by search over common French words; the free-form grid is built from words in
 * GameLake's French clue list (src/games/crossword/clues.ts), with CYGNE typed as its
 * homophone SIGNE to show Check.
 */
const mini = ["PIN#", "ORAL", "TIGE", "#SES"];

const article: TranslatedArticle = {
  source: "how-to-do-a-crossword-puzzle",
  slug: "comment-faire-des-mots-croises",
  game: "crossword",
  title: "Comment faire des mots croisés : le guide du débutant",
  seoTitle: "Comment faire des mots croisés : guide débutant | GameLake",
  description:
    "Comment faire des mots croisés : la grille numérotée, horizontalement et verticalement, les types de définitions, les abréviations et une méthode simple.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour faire des mots croisés, lisez une définition, comptez les cases de sa réponse et écrivez une lettre par case, **horizontalement** (de gauche à droite) ou **verticalement** (de haut en bas) à partir de la case numérotée. Commencez par les définitions dont vous êtes le plus sûr, surtout les **phrases à compléter** et les mots courts, puis servez-vous des lettres obtenues pour trouver les mots qui les croisent.",
  sections: [
    {
      heading: "Comment fonctionne une grille de mots croisés",
      blocks: [
        {
          type: "ul",
          items: [
            "**Les cases blanches** contiennent chacune une lettre. **Les cases noires** (ou les vides) séparent les mots.",
            "**Les numéros** marquent la première case de chaque réponse. Les définitions sont réparties entre **Horizontalement** et **Verticalement**, et chacune commence par le numéro de sa première case.",
            "Les réponses **horizontales** se lisent de gauche à droite ; les **verticales** de haut en bas. Jamais à l'envers ni en diagonale.",
            "**La plupart des cases appartiennent à deux réponses**, une horizontale et une verticale. C'est le cœur de la résolution : chaque réponse trouvée donne des lettres aux mots qui la croisent.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "crossword",
                rows: mini.map((r) => r.replace(/[A-Z]/g, ".")),
                blocks: true,
              },
              alt: "Une grille vide de 4 sur 4 avec des cases noires dans les coins en haut à droite et en bas à gauche. Les cases sont numérotées 1, 2 et 3 sur la ligne du haut, 4 et 5 sur la deuxième ligne, 6 au début de la troisième et 7 au début de la dernière.",
              caption:
                "La grille vide : un numéro marque le début de chaque réponse.",
            },
            {
              diagram: { kind: "crossword", rows: mini, blocks: true },
              alt: "La même grille résolue. Horizontalement : PIN, ORAL, TIGE, SES. Verticalement : POT, IRIS, NAGE, LES.",
              caption: "Résolue. La case 1 commence à la fois le 1 horizontal et le 1 vertical.",
            },
          ],
        },
        {
          type: "table",
          head: ["Horizontalement", "Verticalement"],
          rows: [
            ["**1** Conifère des Landes (3)", "**1** On y plante une fleur (3)"],
            ["**4** Examen qui se passe à voix haute (4)", "**2** Fleur, ou partie colorée de l'œil (4)"],
            ["**6** Elle porte la fleur (4)", "**3** Crawl ou brasse (4)"],
            [
              "**7** « Il a encore perdu ___ clés » (3)",
              "**5** « ___ Misérables », de Victor Hugo (3)",
            ],
          ],
          caption:
            "Les définitions de la mini-grille ci-dessus. Le nombre entre parenthèses indique la longueur de la réponse, une habitude venue des grilles britanniques.",
        },
        {
          type: "p",
          text: "Regardez comment marchent les numéros. La case 1 commence une réponse horizontale et une verticale : elle reçoit un seul numéro pour les deux. La case 5 ne commence qu'une réponse verticale, et la case 4 qu'une horizontale. Les numéros suivent simplement l'ordre de lecture, de gauche à droite et de haut en bas.",
        },
      ],
    },
    {
      heading: "Une méthode pas à pas",
      blocks: [
        {
          type: "ol",
          items: [
            "**Lisez toutes les définitions une fois** sans vous arrêter. Remplissez tout de suite les réponses que vous connaissez.",
            "**Commencez par les phrases à compléter.** Une définition comme « Au clair de la ___ » est la porte d'entrée la plus facile.",
            "**Comptez les cases.** La longueur élimine la plupart des mauvaises pistes. Une réponse de cinq lettres à « Grand félin rayé », c'est TIGRE, pas LION.",
            "**Partez des lettres que vous avez.** Passez aux définitions qui croisent vos premières réponses. Un mot dont deux ou trois lettres sont déjà là est bien plus facile.",
            "**Écrivez vos hypothèses légèrement** (au crayon sur papier). Si les mots croisés ne collent pas, revoyez l'un d'eux.",
            "**Gardez les définitions les plus dures pour la fin** et revenez-y. Un regard neuf, et quelques lettres croisées de plus, les rendent souvent évidentes.",
          ],
        },
      ],
    },
    {
      heading: "Les principaux types de définitions",
      blocks: [
        {
          type: "table",
          head: ["Type de définition", "Exemple", "Réponse"],
          rows: [
            ["Définition simple", "Oiseau qui fait coin-coin", "CANARD"],
            ["Phrase à compléter", "« Au clair de la ___ »", "LUNE"],
            ["Abréviation", "Docteur, en abrégé", "DR"],
            ["Pluriel", "Rongeurs bâtisseurs de barrages", "CASTORS"],
            ["Participe passé", "Parti en courant", "FUI"],
            ["Jeu de mots (avec ?)", "Il a des touches mais pas de serrure ?", "PIANO"],
            ["Mot étranger", "Ami, à Madrid", "AMIGO"],
          ],
        },
        {
          type: "p",
          text: "La règle d'or : **la réponse suit la grammaire de la définition**. Une définition au pluriel donne une réponse au pluriel, au féminin une réponse au féminin, au participe passé une réponse au participe passé. Si vous pouvez remplacer la définition par la réponse dans une phrase, vous avez probablement trouvé.",
        },
      ],
    },
    {
      heading: "Les signaux cachés dans la définition",
      blocks: [
        {
          type: "ul",
          items: [
            "**« En abrégé », « en bref » ou « abr. »** : la réponse est raccourcie aussi. « Monsieur, en abrégé » donne M ou MR selon la grille.",
            "**Un point d'interrogation** à la fin annonce un jeu de mots ou un sens inattendu. Ne la prenez pas au pied de la lettre.",
            "**Des guillemets** autour d'une définition indiquent que la réponse est quelque chose qu'on dit : « À plus tard ! » peut donner SALUT.",
            "**« À Londres », « à Madrid »** et autres demandent un mot dans cette langue.",
            "**« Par exemple »** signale que la définition est un exemple et que la réponse est la catégorie : « Rouge-gorge, par exemple » donne OISEAU.",
          ],
        },
      ],
    },
    {
      heading: "Les mots courts que tout cruciverbiste apprend",
      blocks: [
        {
          type: "p",
          text: "Les mots courts pleins de voyelles sont précieux pour les auteurs de grilles : ils reviennent sans cesse. Apprenez ceux-ci et les coins de bien des grilles se rempliront tout seuls :",
        },
        {
          type: "table",
          head: ["Définition", "Réponse"],
          rows: [
            ["Longue période de temps", "ERE"],
            ["Saison chaude", "ETE"],
            ["Têtu aux longues oreilles", "ANE"],
            ["Grand oiseau d'Australie qui ne vole pas", "EMU"],
            ["Terre entourée d'eau", "ILE"],
            ["Lettre grecque (3 lettres)", "ETA, RHO ou PSI"],
            ["Note de musique (2 lettres)", "RE, MI, LA, SI, DO ou UT"],
            ["Dieu nordique du tonnerre", "THOR"],
          ],
        },
      ],
    },
    {
      heading: "La mini-grille du jour de GameLake",
      blocks: [
        {
          type: "p",
          text: "Les mots croisés de GameLake sont une mini-grille libre et accessible : les mots se croisent sur une grille ouverte, avec des définitions simples, sans pièges de mots croisés « cryptés ». Voici comment on y joue :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossword",
            rows: [
              "##S#####",
              "##I#.###",
              "TIGRE###",
              "##N#.###",
              "##ETOILE",
              "####.###",
            ],
            active: ["1,4", "2,4", "3,4", "4,4", "5,4"],
            cursor: "1,4",
            wrong: ["0,2", "1,2"],
          },
          alt: "Une grille de mots croisés libre. TIGRE est placé horizontalement au milieu et ETOILE en bas. Les cases du 2 vertical, qui croise le E de TIGRE et le O d'ETOILE, sont teintées, et sa case du haut est sélectionnée. Dans le 1 vertical, les lettres S, I, G, N, E ont été tapées, et le S et le I sont marqués faux en rouge.",
          caption:
            "Le 2 vertical (« Gros fruit juteux ») est sélectionné, et le E de TIGRE et le O d'ETOILE sont déjà en place. Vérifier a signalé deux lettres dans le 1 vertical : le grand oiseau blanc, c'est CYGNE, pas SIGNE.",
        },
        {
          type: "ul",
          items: [
            "**Touchez une case et tapez.** Touchez de nouveau la même case pour passer d'horizontal à vertical. La définition en cours s'affiche au-dessus du clavier.",
            "**Passez d'une définition à l'autre** avec les flèches à côté de la définition, ou Tab et Entrée au clavier.",
            "**Vérifier** marque en rouge les lettres fausses sans donner la réponse. Utilisez-le avant Révéler.",
            "**Révéler** remplit une lettre juste. Vous en avez trois par grille.",
            "**Tailles :** Facile place 5 mots dans une grille de 7×7 au plus, Moyen 8 mots jusqu'à 9×9, et Difficile 12 mots jusqu'à 11×11. La **grille du jour** est une grille Moyen, la même pour tous, qui change à minuit.",
            "**Étoiles :** trois si vous finissez sans rien révéler dans le temps de référence (1 min 30 en Facile, 3 min 20 en Moyen, 6 min en Difficile) ; deux avec au plus deux lettres révélées en moins du double de ce temps.",
          ],
        },
        {
          type: "p",
          text: "Les définitions sont écrites séparément pour chacune des six langues de GameLake : les mots croisés en français sont une grille à part entière, pas une traduction.",
        },
      ],
    },
    {
      heading: "D'où viennent les mots croisés",
      blocks: [
        {
          type: "p",
          text: "On attribue en général les premiers mots croisés à **Arthur Wynne**, dont la grille en losange « Word-Cross » a paru dans le journal New York World le **21 décembre 1913**. Les mots croisés se sont vite répandus dans les journaux pendant les années 1920 et sont depuis un rendez-vous quotidien pour des millions de personnes.",
        },
        {
          type: "p",
          text: "Vous aimez les jeux de lettres ? Essayez ensuite nos [astuces de mots mêlés](/fr/guides/astuces-mots-meles/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment lit-on une grille de mots croisés ?",
      "Chaque définition a un numéro qui correspond à une case numérotée de la grille. Les réponses horizontales partent de cette case vers la droite, et les verticales vers le bas.",
    ],
    [
      "Par où commencer des mots croisés quand on débute ?",
      "Par les phrases à compléter et les réponses courtes dont vous êtes sûr. Leurs lettres aident ensuite pour les définitions qui les croisent.",
    ],
    [
      "Que signifie un point d'interrogation à la fin d'une définition ?",
      "Que la définition est taquine : un jeu de mots ou un sens inattendu. Ne la prenez pas au pied de la lettre.",
    ],
    [
      "Que veut dire « abr. » dans une définition de mots croisés ?",
      "Abréviation : la réponse est une forme raccourcie, comme DR pour docteur. « En abrégé » et « en bref » veulent dire la même chose.",
    ],
    [
      "Y a-t-il des mots croisés du jour gratuits sur GameLake ?",
      "Oui. La mini-grille du jour est gratuite, change à minuit et est la même pour tous les joueurs. Vous pouvez aussi jouer à volonté en Facile, Moyen et Difficile.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
