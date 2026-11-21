import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-unscramble-words",
  slug: "trouver-un-mot-avec-des-lettres-melangees",
  game: "scramble",
  title: "Trouver un mot avec des lettres mélangées : 9 astuces",
  seoTitle: "Trouver un mot avec des lettres mélangées | GameLake",
  description:
    "Comment remettre des lettres dans l'ordre de tête : la première lettre, les groupes et terminaisons du français, voyelles et consonnes, et l'indice.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Pour retrouver un mot aux lettres mélangées, **cherchez d'abord les groupes de lettres courants** : CH, GN, PH et QU, et les terminaisons comme -TION, -MENT, -EAU, -ETTE ou -EUR. Mettez-les de côté et essayez les lettres restantes autour, **en partant d'une première lettre probable**. Séparer voyelles et consonnes, utiliser l'indice ou le thème et **réécrire les lettres dans un autre ordre** (ou en cercle) aide le mot à apparaître.",
  sections: [
    {
      heading: "1. Mettez les terminaisons de côté",
      blocks: [
        {
          type: "p",
          text: "Beaucoup de mots longs en français finissent de quelques façons seulement. Si vous voyez les lettres de **-TION, -MENT, -EAU, -ETTE, -EUR, -AGE ou -ISTE**, mettez-les de côté comme un bloc. Il reste une énigme bien plus courte.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "NOITSAT", highlight: [0, 1, 2, 3], slots: "___TION" },
          alt: "Les lettres mélangées N O I T S A T sur des tuiles crème, avec N, O, I et T en vert. Dessous, la ligne de réponse finit par T I O N avec trois cases vides devant.",
          caption: "T, I, O et N forment -TION. Il reste S, T et A : STA + TION = STATION.",
        },
      ],
    },
    {
      heading: "2. Cherchez les lettres qui vont ensemble",
      blocks: [
        {
          type: "p",
          text: "Certaines lettres apparaissent presque toujours ensemble. Les repérer réduit encore l'énigme :",
        },
        {
          type: "table",
          head: ["Cherchez", "Exemples"],
          rows: [
            ["CH, PH, GN", "CHAPEAU, PHARE, MONTAGNE"],
            ["QU (le Q va presque toujours avec U)", "QUEUE, PARQUET, MASQUE"],
            ["Voyelles qui vont par deux : OU, AI, EU, OI", "LOUP, LAIT, FEU, ROI"],
            ["Débuts courants : BR, CR, PL, TR, PR", "BRAS, CRABE, PLAGE, TRAIN, PRUNE"],
            ["Lettres doublées : LL, SS, TT, NN", "FILLE, POISSON, CAROTTE, POMME"],
          ],
          caption: "Les groupes de lettres fréquents en français.",
        },
      ],
    },
    {
      heading: "3. Devinez la première lettre",
      blocks: [
        {
          type: "p",
          text: "Les mots se voient beaucoup mieux quand la première lettre est fixée. Essayez chaque consonne devant, l'une après l'autre, et dites le début du mot à voix haute : « C… CR… CRA… ». Des lettres comme X, Y ou W commencent très peu de mots français.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "EBARC", slots: "C____", highlight: [4] },
          alt: "Les lettres mélangées E B A R C, avec le C en vert. Dessous, la ligne de réponse commence par C et compte quatre cases vides.",
          caption: "Essayez d'abord le C : CR est un début très courant. CR + A + B + E = CRABE.",
        },
      ],
    },
    {
      heading: "4. Séparez voyelles et consonnes",
      blocks: [
        {
          type: "p",
          text: "Écrivez les voyelles (A, E, I, O, U, Y) sur une ligne et les consonnes sur une autre. Les mots français alternent beaucoup les deux, donc un motif consonne-voyelle-consonne-voyelle est un bon premier essai. Et pensez au E muet : beaucoup de mots se terminent par un E qu'on n'entend pas.",
        },
      ],
    },
    {
      heading: "5. Servez-vous de l'indice ou du thème",
      blocks: [
        {
          type: "p",
          text: "Le thème est la meilleure aide que vous aurez. Si le thème est **Fruits**, pensez à quelques fruits et comparez-les aux lettres : POMME, ORANGE, CERISE… La plupart des jeux, dont [Mots mélangés sur GameLake](/fr/jeux/mots-melanges/), donnent un thème justement pour ça.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Fruits", tiles: "SIRECE", slots: "CERISE", solved: true },
          alt: "Le thème Fruits au-dessus des lettres mélangées S I R E C E. Dessous, la solution CERISE sur des tuiles vertes.",
          caption: "Avec le thème Fruits, SIRECE se résout vite : CERISE. Et si les lettres forment un autre mot de la liste, le jeu l'accepte aussi.",
        },
      ],
    },
    {
      heading: "6. Réécrivez les lettres dans un autre ordre",
      blocks: [
        {
          type: "p",
          text: "Le cerveau reste bloqué sur l'ordre qu'il a vu en premier. Réécrivez les lettres **en cercle**, par ordre alphabétique ou à l'envers. Dans le jeu en ligne, touchez **Mélanger**. Une nouvelle disposition fait souvent sauter le mot aux yeux.",
        },
      ],
    },
    {
      heading: "7. Comptez les lettres",
      blocks: [
        {
          type: "p",
          text: "Si vous avez trouvé un mot mais qu'il reste une lettre, ce n'est pas la réponse. Comptez combien de fois chaque lettre apparaît, surtout les doubles : POMME a deux M, et BALLON deux L.",
        },
      ],
    },
    {
      heading: "8. Cherchez des mots plus courts à l'intérieur",
      blocks: [
        {
          type: "p",
          text: "Les mots longs sont souvent faits de mots plus courts. Cherchez de petits mots cachés dans les lettres, comme PORTE et MONNAIE dans PORTEMONNAIE ou PARA et PLUIE dans PARAPLUIE. Les mots composés sont fréquents dans les jeux à thème.",
        },
      ],
    },
    {
      heading: "9. Entraînez-vous un peu chaque jour",
      blocks: [
        {
          type: "p",
          text: "Remettre des lettres en ordre devient plus rapide avec la pratique, car on finit par reconnaître les motifs sans réfléchir. Un défi quotidien est l'habitude la plus simple : le [défi du jour de Mots mélangés](/fr/jeux/mots-melanges/) sur GameLake propose chaque jour un nouveau thème, le même pour tous. Pour vous entraîner selon la saison, essayez nos mots mélangés de [Noël](/fr/guides/mots-melanges-noel/), de [Thanksgiving](/fr/guides/mots-melanges-thanksgiving/) et d'[Halloween](/fr/guides/mots-melanges-halloween/), avec les réponses.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quel est le moyen le plus rapide de remettre un mot en ordre ?",
      "Mettez de côté les terminaisons comme -TION ou -MENT, cherchez les groupes comme CH, GN ou QU, et essayez une première lettre probable. Un thème ou un indice réduit tout de suite les possibilités.",
    ],
    [
      "Les mêmes lettres peuvent-elles former plusieurs mots ?",
      "Souvent, oui : CHIEN et NICHE, ou MARIE et AIMER. Dans Mots mélangés sur GameLake, tout mot de la liste qui utilise exactement les mêmes lettres est accepté.",
    ],
    [
      "Les mots mélangés sont-ils bons pour le cerveau ?",
      "C'est un bon exercice d'orthographe, de vocabulaire et de reconnaissance des motifs, et beaucoup de gens utilisent les jeux de mots comme petit exercice mental quotidien.",
    ],
    [
      "Par quelles lettres commencent le plus souvent les mots français ?",
      "C, P, D, A et S commencent énormément de mots. X, Y, W et K presque jamais, et le Q est presque toujours suivi d'un U.",
    ],
  ],
  related: ["christmas-word-scramble", "halloween-word-scramble", "best-starting-words", "how-to-find-words-in-a-word-search"],
};

export default article;
