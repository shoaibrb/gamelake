import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-yatzy",
  slug: "regles-du-yams",
  game: "yatzy",
  title: "Règles du Yams : comment jouer et compter les points",
  seoTitle: "Règles du Yams et feuille de points | GameLake",
  description: "Les règles du Yams simplement : cinq dés, trois lancers, chaque case, la prime de 63, le full et les suites, classique et scandinave.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Au Yams, à votre tour, vous **lancez cinq dés jusqu'à trois fois** en gardant ceux que vous voulez entre les lancers, puis vous **inscrivez le résultat dans une case libre** de votre feuille. Chaque case ne sert qu'une fois : après 13 tours (15 au Yams scandinave), la feuille est pleine et **le plus gros total gagne**. Faites **63 ou plus dans la partie haute** pour décrocher une prime, et cinq dés pareils, un **Yams, valent 50**.",
  sections: [
    {
      heading: "Ce qu'il faut",
      blocks: [{ type: "p", text: "Cinq dés à six faces, une feuille de points par joueur et un crayon. On peut jouer à autant qu'on veut. Le Yams (aussi appelé Yatzy) est le jeu de dés familial du domaine public dont s'inspire la version de marque Yahtzee ; les règles sont presque les mêmes. [Jouez au Yams en ligne](/fr/jeux/yams/) : les dés, la feuille et les additions sont gérés pour vous." }],
    },
    {
      heading: "Un tour, étape par étape",
      blocks: [
        {
          type: "ol",
          items: [
            "Lancez les cinq dés.",
            "Mettez de côté les dés à garder et relancez les autres. Vous pouvez changer d'avis : un dé gardé après le premier lancer peut être relancé au troisième.",
            "Lancez une troisième fois si vous le souhaitez. Arrêtez-vous quand vous êtes satisfait.",
            "Choisissez **une case libre** et inscrivez les points. Si rien ne convient, vous devez quand même remplir une case avec un 0 (en la barrant).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Lancer 1", dice: [4, 4, 2, 6, 4], keep: [0, 1, 4] },
              { label: "Lancer 2", dice: [4, 4, 3, 2, 4], keep: [0, 1, 4] },
              { label: "Lancer 3", dice: [4, 4, 4, 4, 4], keep: [0, 1, 2, 3, 4], pts: "Yams ! 50" },
            ],
          },
          alt: "Trois lancers de cinq dés. Lancer 1 : 4, 4, 2, 6, 4, les trois 4 gardés. Lancer 2 : 4, 4, 3, 2, 4, les 4 gardés à nouveau. Lancer 3 : cinq 4, inscrits comme Yams pour 50.",
          caption: "Gardez les trois 4 et relancez les deux autres dés : le troisième lancer fait un Yams.",
        },
      ],
    },
    {
      heading: "La feuille de points (Yams classique)",
      blocks: [
        {
          type: "table",
          head: ["Case", "Ce qu'il faut", "Points"],
          rows: [
            ["As à Six", "N'importe quel lancer", "Seuls les dés de ce chiffre comptent (trois 5 en Cinq = 15)"],
            ["Prime du haut", "63 ou plus des As aux Six", "35"],
            ["Brelan", "Au moins trois dés pareils", "Total des cinq dés"],
            ["Carré", "Au moins quatre dés pareils", "Total des cinq dés"],
            ["Full", "Trois d'un chiffre et deux d'un autre", "25"],
            ["Petite suite", "Quatre qui se suivent (1-2-3-4, 2-3-4-5 ou 3-4-5-6)", "30"],
            ["Grande suite", "Cinq qui se suivent (1-2-3-4-5 ou 2-3-4-5-6)", "40"],
            ["Yams", "Cinq dés pareils", "50"],
            ["Chance", "N'importe quoi", "Total des cinq dés"],
          ],
          caption: "Chaque Yams supplémentaire après un 50 inscrit rapporte +100 et sert de joker.",
        },
      ],
    },
    {
      heading: "Qu'est-ce qu'un full au Yams ?",
      blocks: [
        { type: "p", text: "Un **full, ce sont trois dés d'un chiffre et deux d'un autre**, comme 3-3-3-6-6. Au Yams classique, il vaut toujours **25**, quels que soient les chiffres. Cinq dés pareils ne comptent pas comme un full dans la plupart des règles (il n'y a pas de second chiffre), sauf s'ils sont joués en joker." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Full", dice: [3, 3, 3, 6, 6], keep: [0, 1, 2, 3, 4], pts: "25" }] },
          alt: "Cinq dés : 3, 3, 3, 6, 6, un full qui vaut 25.",
          caption: "Trois 3 et deux 6 : un full.",
        },
      ],
    },
    {
      heading: "La prime du haut",
      blocks: [{ type: "p", text: "Additionnez les cases des As aux Six. Si le total atteint **63 ou plus**, vous gagnez une **prime de 35** (50 au Yams scandinave). 63, c'est exactement **trois dés de chaque chiffre** (3 + 6 + 9 + 12 + 15 + 18) : visez au moins trois dés dans chaque case du haut. Quatre 5 ou quatre 6 compensent une case faible ailleurs." }],
    },
    {
      heading: "Le Yams scandinave",
      blocks: [
        { type: "p", text: "Au Danemark, en Suède, en Norvège et en Finlande, la feuille compte 15 cases et seuls les dés qui forment la combinaison comptent :" },
        {
          type: "table",
          head: ["Case", "Points"],
          rows: [
            ["Paire / Double paire", "Seulement les dés de la paire (deux 6 = 12)"],
            ["Brelan / Carré", "Seulement les dés pareils"],
            ["Petite suite 1-2-3-4-5", "15"],
            ["Grande suite 2-3-4-5-6", "20"],
            ["Full", "Total des cinq dés"],
            ["Chance", "Total des cinq dés"],
            ["Yams", "50"],
            ["Prime (63 ou plus en haut)", "50"],
          ],
          caption: "Pas de joker ni de prime de Yams supplémentaire dans la version scandinave.",
        },
        { type: "tip", text: "Le [Yams de GameLake](/fr/jeux/yams/) propose les deux feuilles : choisissez Classique ou Scandinave avant de commencer. Les cases libres affichent toujours ce que vaudraient vos dés, vous n'avez jamais à compter. Envie d'aller plus loin ? Lisez notre [stratégie du Yams](/fr/guides/strategie-yams/)." },
      ],
    },
  ],
  faq: [
    ["Combien de dés faut-il pour jouer au Yams ?", "Cinq. Vous les lancez tous, puis vous pouvez relancer ceux que vous voulez jusqu'à deux fois de plus pendant votre tour."],
    ["Combien de lancers a-t-on au Yams ?", "Jusqu'à trois par tour : le premier lancer et deux relances. Vous pouvez vous arrêter après n'importe lequel."],
    ["Qu'est-ce qu'un full au Yams ?", "Trois dés d'un chiffre et deux d'un autre, comme 2-2-2-5-5. Il vaut 25 au Yams classique, ou le total des dés au Yams scandinave."],
    ["Qu'est-ce qu'une petite suite au Yams ?", "Quatre dés qui se suivent (1-2-3-4, 2-3-4-5 ou 3-4-5-6), qui valent 30 au Yams classique. Au Yams scandinave, ce doit être exactement 1-2-3-4-5, pour 15."],
    ["Doit-on remplir une case à chaque tour ?", "Oui. Si rien ne convient, choisissez une case où inscrire 0. Prenez-en une qui vous rapporte peu, comme les As."],
  ],
  related: ["yatzy-strategy", "farkle-rules", "how-to-play-shut-the-box"],
};

export default article;
