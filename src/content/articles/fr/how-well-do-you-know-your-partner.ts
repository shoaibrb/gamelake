import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-well-do-you-know-your-partner",
  slug: "jeu-connaissez-vous-votre-partenaire",
  game: "thisorthat",
  title: "Connaissez-vous bien votre partenaire ? Un jeu gratuit pour le savoir",
  seoTitle: "Connaissez-vous votre partenaire ? Jeu gratuit | GameLake",
  description:
    "Testez à quel point vous connaissez votre partenaire avec un jeu gratuit à deux : choisissez, devinez, découvrez votre score. Avec 12 questions à essayer.",
  published: "2026-11-07",
  updated: "2026-11-07",
  answer:
    "Pour savoir **à quel point vous connaissez votre partenaire**, posez-vous des questions à deux réponses et devinez laquelle l'autre va choisir. Dans [Ceci ou Cela sur GameLake](/fr/jeux/ceci-ou-cela/), vous choisissez tous les deux, vous devinez tous les deux, et vous obtenez un score à la fin, sans compte ni téléchargement. Jouez sur un seul téléphone ou en ligne, même à distance.",
  sections: [
    {
      heading: "Comment fonctionne le jeu",
      blocks: [
        {
          type: "ol",
          items: [
            "Chaque manche affiche une question à deux réponses, par exemple **Sucré ou salé ?**",
            "Vous choisissez celle que **vous** préférez. Votre choix reste secret.",
            "Puis vous devinez celle que **votre partenaire** a choisie.",
            "Les deux choix sont dévoilés ensemble. Chaque bonne réponse vaut un point pour la personne qui a deviné.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "thisorthat", a: { pic: "candy", text: "Sucré" }, b: { pic: "pretzel", text: "Salé" }, chips: [["Vous : deviné"], ["Partenaire : choisi"]], ring: ["b"], note: "Bien deviné : +1" },
          alt: "Deux cartes de réponse, Sucré et Salé. Salé est entouré, car votre partenaire l'a choisi et vous l'avez deviné.",
          caption: "Vous avez deviné Salé et votre partenaire a choisi Salé. Un point pour vous.",
        },
        {
          type: "p",
          text: "Huit manches durent environ cinq minutes. Chaque manche vous dit aussi si vous avez fait **le même choix**, ce qui est une autre façon de compter les points.",
        },
      ],
    },
    {
      heading: "Ce que votre score signifie",
      blocks: [
        {
          type: "table",
          head: ["Score", "Ce que ça dit"],
          rows: [
            ["Presque tout juste", "Vous finissez les phrases l'un de l'autre. Continuez à jouer : il y a 100 questions, et Les 5 du jour changent chaque jour."],
            ["Plus de la moitié", "Vous vous connaissez bien, et quelques réponses vous ont surpris. De quoi animer le dîner."],
            ["Moins de la moitié", "Beaucoup à découvrir, et c'est une bonne chose. Choisissez la réponse qui vous a le plus surpris et demandez pourquoi."],
          ],
          caption: "Impossible de rater ce jeu : Hops vous propose toujours un sujet « À discuter ensemble ».",
        },
        {
          type: "tip",
          text: "N'utilisez pas le score pour prouver quelque chose. Le plus précieux, c'est une mauvaise réponse : elle vous apprend quelque chose que vous ignoriez.",
        },
      ],
    },
    {
      heading: "12 questions à essayer",
      blocks: [
        {
          type: "p",
          text: "Quelques-unes tirées des cinq packs du jeu (Au quotidien, Soirée en amoureux, Voyage, Gourmandise et Rêves). La liste complète se trouve dans nos [100 questions Ceci ou Cela](/fr/guides/questions-ceci-ou-cela/).",
        },
        {
          type: "ul",
          items: [
            "Thé **ou** café ?",
            "Être du matin **ou** être du soir ?",
            "Tout planifier **ou** se laisser porter ?",
            "Un mot écrit à la main **ou** un message vocal ?",
            "Une fête surprise **ou** une fête tranquille ?",
            "Dîner au restaurant **ou** cuisiner ensemble ?",
            "Observer les étoiles **ou** les lumières de la ville ?",
            "Une semaine à la plage **ou** une semaine dans une grande ville ?",
            "Voyager en train **ou** voyager en avion ?",
            "Pizza **ou** burger ?",
            "Sucré **ou** salé ?",
            "Savoir voler **ou** être invisible ?",
          ],
        },
      ],
    },
    {
      heading: "Jouez ensemble, où que vous soyez",
      blocks: [
        {
          type: "p",
          text: "Sur le même canapé, choisissez **Même téléphone** et passez-le une fois par manche. À distance, choisissez **En ligne**, puis **Jouer avec un ami**, créez la table et envoyez le lien à votre partenaire. Dans les deux cas, vous pouvez aussi essayer **Les 5 du jour**. Pour d'autres idées, voyez les [jeux pour couples](/fr/jeux-pour-couples/) et les [jeux de cartes pour couples](/fr/guides/jeux-de-cartes-pour-couples/).",
        },
      ],
    },
  ],
  faq: [
    ["Comment tester à quel point je connais mon partenaire ?", "Posez-vous des questions à deux réponses et devinez le choix de l'autre. Ceci ou Cela sur GameLake le fait pour vous : vous choisissez tous les deux, vous devinez tous les deux, et vous voyez un score à la fin."],
    ["Existe-t-il un jeu gratuit « connaissez-vous bien votre partenaire » ?", "Oui. Ceci ou Cela sur GameLake est gratuit, sans téléchargement ni compte, et se joue sur un seul téléphone ou en ligne avec un lien."],
    ["Quelles sont les bonnes questions pour savoir si on se connaît bien ?", "Les questions avec deux réponses proches marchent le mieux, comme sucré ou salé, train ou avion, tout planifier ou se laisser porter, une fête surprise ou une fête tranquille."],
    ["Peut-on jouer à « tu me connais bien ? » à distance ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, créez la table et envoyez le lien. Les deux joueurs choisissent et devinent sur leur propre écran, et les réponses apparaissent en même temps."],
    ["Qu'est-ce qu'un bon score ?", "Tous les scores sont bons. Un score élevé veut dire que vous vous connaissez bien ; un score bas, que vous avez beaucoup de choses à vous dire. Le jeu ne parle jamais de défaite."],
  ],
  related: ["this-or-that-questions", "this-or-that-questions-for-couples", "card-games-for-couples"],
};

export default article;
