import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "shut-the-box-strategy",
  slug: "strategie-ferme-la-boite",
  game: "shutthebox",
  title: "Stratégie de Ferme la Boîte : quelles tuiles fermer",
  seoTitle: "Ferme la Boîte : stratégie et probabilités | GameLake",
  description: "Ferme la Boîte, probabilités à l'appui : pourquoi fermer la plus grande tuile, quand lancer un seul dé et à quelle fréquence on ferme la boîte.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "La meilleure stratégie à Ferme la Boîte est simple : **fermez la plus grande tuile possible à elle seule** (vous faites 9, fermez le 9, pas 5 + 4) et **passez à un seul dé** quand les tuiles ouvertes totalisent 6 ou moins. Les grandes tuiles sont les plus difficiles à fermer plus tard, et garder beaucoup de petites tuiles ouvertes donne plus de façons d'utiliser chaque lancer. Avec un jeu parfait, vous fermez la boîte dans environ **9,8 % des parties**.",
  sections: [
    {
      heading: "Fermez d'abord les grandes tuiles",
      blocks: [
        { type: "p", text: "Peu de lancers peuvent fermer un 9 (le 9 lui-même, ou une somme qui l'inclut), et une fois le 7, le 8 et le 9 fermés, tout devient plus facile. Donc quand votre lancer correspond à une tuile ouverte, **fermez cette tuile** plutôt que de la découper en petites." },
        {
          type: "table",
          head: ["Vous faites", "Meilleur coup", "Chance de fermer la boîte ensuite", "Deuxième choix"],
          rows: [
            ["9", "fermer le 9", "14,5 %", "1 + 8 : 6,5 %"],
            ["8", "fermer le 8", "11,9 %", "3 + 5 : 5,8 %"],
            ["7", "fermer le 7", "9,8 %", "2 + 5 : 4,8 %"],
            ["6", "fermer le 6", "9,0 %", "1 + 5 : 4,3 %"],
            ["10", "1 + 9", "8,7 %", "2 + 8 : 7,4 %"],
            ["12", "3 + 9", "10,7 %", "4 + 8 : 9,7 %"],
          ],
          caption: "Premier lancer, boîte pleine, jeu parfait ensuite (calcul exact).",
        },
        { type: "tip", text: "Découper un 6 en 1 + 2 + 3 gaspille vos meilleures petites tuiles : votre chance passe de 9,0 % à 1,5 %." },
      ],
    },
    {
      heading: "Quand le lancer fait 10 ou plus",
      blocks: [{ type: "p", text: "Aucune tuile seule ne correspond : prenez donc le **9 (ou votre plus grande tuile) plus la petite tuile qui complète** : 10 = 9 + 1, 11 = 9 + 2, 12 = 9 + 3. Fermer une grande tuile vaut toujours plus que garder un 1 ou un 2." }],
    },
    {
      heading: "Un dé ou deux ?",
      blocks: [
        { type: "p", text: "Une fois le 7, le 8 et le 9 fermés, vous pouvez lancer un seul dé. Deux dés ne font jamais 1 et ne font 2 qu'une fois sur 36 : **avec de petites tuiles, un seul dé l'emporte**." },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Deux dés", dice: [1, 2], pts: "6 % pour finir" }, { label: "Un dé", dice: [1], pts: "22 % pour finir" }] },
          alt: "Il reste les tuiles 1 et 2. Avec deux dés, on ferme la boîte 6 % du temps ; avec un dé, 22 %.",
          caption: "Avec seulement le 1 et le 2 ouverts, un seul dé est presque quatre fois meilleur.",
        },
        {
          type: "table",
          head: ["Tuiles encore ouvertes", "Deux dés", "Un dé"],
          rows: [
            ["1, 2", "6 %", "22 %"],
            ["1, 2, 3", "19 %", "33 %"],
            ["1, 5", "16 %", "22 %"],
            ["1, 2, 4", "24 %", "19 %"],
            ["3, 4", "19 %", "6 %"],
          ],
          caption: "Chance de fermer la boîte à partir de là, avec un jeu parfait. Un dé vaut mieux, sauf si les tuiles totalisent 7 ou plus.",
        },
        { type: "p", text: "La règle pratique : **un dé quand les tuiles ouvertes totalisent 6 ou moins**, deux dés à partir de 7." },
      ],
    },
    {
      heading: "À quelle fréquence peut-on fermer la boîte ?",
      blocks: [
        { type: "p", text: "Avec des choix parfaits à chaque lancer, environ **1 partie sur 10** (9,8 %). La plupart des parties se terminent avec quelques petites tuiles ouvertes : le vrai combat, c'est de garder un score bas. Finir avec seulement le 1 et le 2 ouverts (3 points) bat presque tout le monde." },
        { type: "p", text: "Entraînez-vous contre Hops à [Ferme la Boîte](/fr/jeux/ferme-la-boite/) : touchez **Apprends-moi** et il vous montre les meilleures tuiles pour votre lancer, avec la raison." },
      ],
    },
  ],
  faq: [
    ["Quel est le meilleur premier coup à Ferme la Boîte ?", "Fermez la tuile qui correspond exactement à votre lancer. Pour 10, 11 ou 12, fermez le 9 plus la petite tuile qui complète la différence."],
    ["Faut-il lancer un dé ou deux ?", "Un dé quand les tuiles ouvertes totalisent 6 ou moins, deux dés quand elles totalisent 7 ou plus."],
    ["Quelles sont les chances de fermer la boîte ?", "Environ 9,8 % avec un jeu parfait et la règle du dé unique. Sans l'option d'un seul dé, c'est moins."],
    ["Ferme la Boîte, c'est seulement de la chance ?", "Les dés, oui, mais vos choix changent beaucoup vos chances : découper systématiquement les lancers en petites tuiles peut diviser par plus de deux vos chances de fermer la boîte."],
  ],
  related: ["how-to-play-shut-the-box", "farkle-strategy", "farkle-scoring"],
};

export default article;
