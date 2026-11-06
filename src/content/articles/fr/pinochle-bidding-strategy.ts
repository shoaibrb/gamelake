import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-bidding-strategy",
  slug: "strategie-encheres-pinochle",
  game: "pinochle",
  title: "Stratégie d'enchères au Pinochle : combien annoncer",
  seoTitle: "Pinochle : stratégie d'enchères | GameLake",
  description: "Enchères au Pinochle en équipes : comptez vos combinaisons, jugez la longueur d'atout, lisez les enchères du partenaire et évitez de chuter.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Une bonne enchère au Pinochle, c'est **vos combinaisons + environ 20–40 de votre partenaire + les points de plis que vous attendez** (100–130 environ avec une main moyenne, davantage avec un long atout et des as). Ne cherchez à prendre que si vous avez **une couleur d'atout de 5 cartes ou plus** ; avec des couleurs courtes, passez et laissez vos combinaisons marquer gratuitement. Chuter coûte tout le contrat : **annoncez ce que vous ferez, pas ce que vous espérez**.",
  sections: [
    {
      heading: "Comptez avant d'enchérir",
      blocks: [
        {
          type: "ol",
          items: [
            "Choisissez la couleur que vous prendriez comme atout : la plus longue, idéalement avec l'As et le 10.",
            "Additionnez vos combinaisons avec cette couleur atout.",
            "Ajoutez 20–40 pour les combinaisons du partenaire.",
            "Ajoutez les points de plis attendus : 100–130 d'habitude, jusqu'à 150 et plus avec 6 atouts et deux as.",
          ],
        },
      ],
    },
    {
      heading: "La longueur d'atout compte le plus",
      blocks: [
        {
          type: "table",
          head: ["Atouts en main", "Ce que ça veut dire", "Enchérir ?"],
          rows: [
            ["4 ou moins", "Vous serez surcoupé", "Passez, sauf combinaisons énormes"],
            ["5", "Contrat jouable", "Enchérissez si les combinaisons sont correctes"],
            ["6 et plus", "Vous contrôlez la donne", "Enchérissez en confiance"],
          ],
        },
        { type: "tip", text: "Les as remportent des plis et rapportent des points. Deux as dans votre couleur d'atout valent plus qu'un mariage de plus." },
      ],
    },
    {
      heading: "Lire son partenaire",
      blocks: [{ type: "p", text: "La première enchère de votre partenaire dit quelque chose. Un saut (par exemple de 250 directement à 300) annonce en général de belles combinaisons ou une longue couleur ; une enchère minimale peut n'être qu'un signal pour garder les enchères ouvertes. Si votre partenaire enchérit fort et que vous avez du soutien (des as, un mariage dans sa couleur), continuez." }],
    },
    {
      heading: "Éviter de chuter",
      blocks: [
        {
          type: "ul",
          items: [
            "Souvenez-vous du prix : chuter à 350 fait varier le score de 350 plus ce que vous auriez marqué en passant.",
            "Quand c'est serré, **passez** : vos combinaisons comptent toujours si votre équipe fait un pli.",
            "En fin de partie, enchérissez plus hardiment seulement si une chute ne peut pas vous coûter la partie.",
          ],
        },
        { type: "p", text: "Essayez au [Pinochle](/fr/jeux/pinochle/) : en Facile et Moyen, **Apprends-moi** propose une enchère et montre les combinaisons qu'il compte." },
      ],
    },
  ],
  faq: [
    ["Quelle est une bonne enchère d'ouverture au Pinochle ?", "Avec des combinaisons moyennes et cinq atouts, ouvrez au minimum (250) et laissez les enchères vous en dire plus."],
    ["Combien de points de plis espérer ?", "Environ 100–130 avec une main moyenne ; davantage avec un long atout et plusieurs as."],
    ["Faut-il enchérir avec une longue couleur mais peu de combinaisons ?", "Souvent oui : 6 atouts ou plus avec des as peuvent remporter à eux seuls la plupart des 250 points des plis."],
    ["Que se passe-t-il si je prends et que je chute ?", "Votre équipe chute et perd le montant du contrat sur son score."],
  ],
  related: ["how-to-play-pinochle", "pinochle-scoring-and-meld", "spades-strategy"],
};

export default article;
