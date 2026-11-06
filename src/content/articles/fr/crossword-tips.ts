import type { TranslatedArticle } from "../types";

/** TETE across, TAPE and ECHO down, PECH_ waiting for its E. */
const grid = ["TETE#", "A##C#", "PECH.", "E##O#"];

const article: TranslatedArticle = {
  source: "crossword-tips",
  slug: "astuces-mots-croises",
  game: "crossword",
  title: "Astuces de mots croisés : résoudre plus vite et se débloquer",
  seoTitle: "Astuces pour résoudre les mots croisés | GameLake",
  description: "Astuces pratiques de mots croisés : par où commencer, comment se débloquer, pluriels et temps, définitions à compléter et l'habitude des mini grilles.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Les meilleures astuces de mots croisés : **commencez par les définitions à compléter**, **inscrivez les terminaisons** dont vous êtes sûr (un S pour une définition au pluriel, un -A pour un passé simple), **avancez à partir de chaque réponse** par les mots qui la croisent et **passez vite à autre chose quand vous bloquez** au lieu de fixer une seule définition. Une **mini grille par jour** est le moyen le plus rapide de progresser : quelques minutes quotidiennes apprennent le vocabulaire des mots croisés.",
  sections: [
    {
      heading: "Par où commencer",
      blocks: [
        {
          type: "ol",
          items: [
            "**D'abord les définitions à compléter.** « Coûter les yeux de la ___ » (TÊTE) est souvent la plus facile de la grille.",
            "**Ensuite les réponses courtes.** Les mots de trois et quatre lettres ont peu de possibilités et donnent des lettres aux longs.",
            "**Lisez toutes les définitions une fois** avant de bloquer sur l'une d'elles. Quelque chose dans le coin du bas est peut-être évident.",
            "**Partez de ce que vous avez.** Chaque nouvelle réponse donne des lettres aux mots qui la croisent.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: grid, blocks: true, active: ["2,0", "2,1", "2,2", "2,3", "2,4"], cursor: "2,4" },
          alt: "Une petite grille de mots croisés. TETE est écrit horizontalement en haut, TAPE et ECHO descendent verticalement, et la troisième ligne horizontale donne PECH avec une case vide au bout, en surbrillance, sous le curseur.",
          caption: "Commencez par TÊTE : TAPE et ÉCHO viennent vite. Il ne manque plus qu'une lettre à PÊCH_.",
        },
      ],
    },
    {
      heading: "Les indices dans la définition",
      blocks: [
        {
          type: "ul",
          items: [
            "**Définition au pluriel, réponse au pluriel :** « Arbres » finit souvent par S (PINS, ORMES).",
            "**Le temps correspond :** si la définition est au passé (« Courut »), la réponse aussi (FILA, pas FILE).",
            "**Le genre aussi :** « Belle » appelle une réponse au féminin (JOLIE, pas JOLI).",
            "**Abréviations :** « abr. » ou une forme courte dans la définition (« Docteur, abr. ») annonce une réponse abrégée (DR).",
            "**Langues étrangères :** « en espagnol » ou « en anglais » veut dire que la réponse l'est aussi (« Ami, en espagnol » = AMIGO).",
          ],
        },
      ],
    },
    {
      heading: "Comment se débloquer",
      blocks: [
        {
          type: "ol",
          items: [
            "**Laissez et revenez.** Votre cerveau continue de chercher ; la plupart des définitions bloquées tombent au deuxième regard.",
            "**Essayez un autre sens.** « Avocat » peut être un fruit ou un homme de loi.",
            "**Lisez la définition à voix haute.** Cela aide à entendre les jeux de mots et les doubles sens.",
            "**Placez une lettre sûre** (souvent la dernière) et voyez si un mot croisé se débloque.",
            "**Utilisez Vérifier avant Révéler.** Trouver une lettre fausse vaut mieux que recevoir toute la réponse.",
          ],
        },
      ],
    },
    {
      heading: "Astuces pour les mini grilles",
      blocks: [
        {
          type: "ul",
          items: [
            "**Chaque case est croisée** : chaque lettre appartient à un mot horizontal et à un mot vertical, donc une réponse en aide toujours une autre.",
            "**La vitesse vient de ne pas s'arrêter.** Passez à la définition suivante dès que vous hésitez.",
            "**Tapez toute la ligne** quand vous êtes assez sûr : les mots croisés confirmeront.",
            "**Regardez la forme.** Dans une mini grille de 5 × 5, les réponses qui finissent sur le bord droit ou du bas se terminent souvent par E, S, T ou R.",
          ],
        },
      ],
    },
    {
      heading: "Comment progresser aux mots croisés",
      blocks: [
        { type: "p", text: "Faites une petite grille chaque jour. Les mots croisés réutilisent sans cesse les mêmes mots pratiques (ÈRE, ÉTÉ, ÂNE, OSE, IRE, ÉMU), et l'habitude quotidienne vous les apprend vite. Lisez les réponses des définitions manquées : la semaine suivante, elles viendront tout de suite. Notre [guide pas à pas des mots croisés](/fr/guides/comment-faire-des-mots-croises/) liste les mots courts que tout cruciverbiste finit par connaître." },
        { type: "tip", text: "Les [mots croisés du jour de GameLake](/fr/jeux/mots-croises/) proposent une nouvelle grille chaque jour, la même pour tous. Vérifier signale les lettres fausses, Révéler en remplit une (trois par grille), et moins de révélations et un temps plus court rapportent plus d'étoiles." },
      ],
    },
  ],
  faq: [
    ["Comment progresser aux mots croisés ?", "Faites une petite grille chaque jour, commencez par les définitions à compléter, apprenez les mots courts qui reviennent (comme ÈRE, ÉTÉ et ÂNE) et lisez les réponses des définitions manquées."],
    ["Que faire en premier dans une grille de mots croisés ?", "Lire les définitions et remplir celles à compléter et les réponses courtes. Ensuite, avancer à partir de ces lettres par les mots qui les croisent."],
    ["Que signifie un point d'interrogation dans une définition ?", "Un jeu de mots : la définition n'est pas à prendre au pied de la lettre. Pensez aux doubles sens et aux expressions. « A des dents mais ne mord pas ? » peut être PEIGNE."],
    ["Chercher les réponses, est-ce tricher ?", "La grille est à vous. Chercher apprend de nouveaux mots, mais essayez d'abord Vérifier, qui ne signale que les lettres fausses, pour garder le plaisir."],
    ["Combien de temps faut-il pour une mini grille ?", "Les débutants mettent souvent 3 à 5 minutes ; les habitués finissent une mini grille de 5 × 5 en une minute environ."],
  ],
  related: ["how-to-do-a-crossword-puzzle", "hard-hangman-words", "word-ladder-tips"],
};

export default article;
