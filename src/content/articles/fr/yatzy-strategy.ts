import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "yatzy-strategy",
  slug: "strategie-yams",
  game: "yatzy",
  title: "Stratégie du Yams : quels dés garder et où marquer",
  seoTitle: "Stratégie du Yams : quels dés garder | GameLake",
  description: "Une stratégie de Yams qui marche : décrocher la prime de 63 points, quels dés garder, quand viser les suites et le Yams, et quelle case sacrifier.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "La meilleure stratégie au Yams est de **viser d'abord la prime du haut** : faites trois dés ou plus de chaque chiffre des As aux Six, car ces 35 points décident souvent de la partie. **Gardez les paires et brelans de gros chiffres**, ne visez une suite qu'à partir de **quatre dés qui se suivent, ouverts des deux côtés** (2-3-4-5), gardez la **Chance** pour un mauvais lancer en fin de partie et, quand il faut inscrire un 0, **sacrifiez les As ou, en fin de partie, le Yams**.",
  sections: [
    {
      heading: "1. La prime du haut d'abord",
      blocks: [
        { type: "p", text: "La prime de 35 points pour 63 ou plus des As aux Six vaut plus qu'un full. **63, c'est exactement trois dés de chaque chiffre** : voyez chaque case du haut comme « brelan ou mieux ». Faire quatre dés d'un chiffre, c'est une avance à dépenser sur une case plus faible : quatre 6 (24), c'est 6 au-dessus de la moyenne, de quoi couvrir un 0 aux As." },
        {
          type: "table",
          head: ["Case", "Objectif (trois dés)", "Avec quatre dés"],
          rows: [
            ["As", "3", "+1"],
            ["Deux", "6", "+2"],
            ["Trois", "9", "+3"],
            ["Quatre", "12", "+4"],
            ["Cinq", "15", "+5"],
            ["Six", "18", "+6"],
          ],
          caption: "Tenez le compte « au-dessus ou en dessous » : si vous êtes à l'objectif ou au-dessus quand le haut est plein, la prime est à vous.",
        },
      ],
    },
    {
      heading: "2. Que garder après le premier lancer",
      blocks: [
        {
          type: "ol",
          items: [
            "**Trois ou quatre dés pareils :** gardez-les. Visez-en plus du même chiffre ; le résultat va dans une case du haut, au Brelan, au Carré ou au Yams.",
            "**Quatre qui se suivent, ouverts des deux côtés** (2-3-4-5) : gardez-les. Un 1 ou un 6 fait la grande suite, environ 56 % de chances en deux lancers.",
            "**Deux paires :** gardez-les pour le full : environ 56 % en deux lancers.",
            "**Une paire :** gardez la paire (plutôt haute) et relancez trois dés.",
            "**Rien :** gardez le plus gros dé ou une courte suite et relancez le reste, ou inscrivez la Chance en fin de partie.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Suite", dice: [2, 3, 4, 5, 5], keep: [0, 1, 2, 3], dim: [4], pts: "1 ou 6" },
              { label: "Paire", dice: [6, 6, 1, 3, 4], keep: [0, 1], dim: [2, 3, 4], pts: "Six" },
            ],
          },
          alt: "Deux lancers d'exemple. Le premier : 2, 3, 4, 5, 5, on garde 2-3-4-5 et on relance un 5 en espérant un 1 ou un 6. Le second : 6, 6, 1, 3, 4, on garde les deux 6.",
          caption: "En haut : quatre qui se suivent, ouverts, à garder. En bas : une paire et une courte suite ; en début de partie, les 6 valent plus.",
        },
      ],
    },
    {
      heading: "3. Les suites : visez les ouvertes",
      blocks: [
        { type: "p", text: "Une suite **ouverte des deux côtés** (2-3-4-5) se complète de deux façons. Une suite fermée (1-2-3-4 ou 3-4-5-6) d'une seule, environ 31 % de chances en deux lancers. En début de partie, ne cassez jamais une paire de 6 pour trois dés qui se suivent." },
        { type: "tip", text: "Petite et grande suite valent la même chose quels que soient les chiffres : inscrivez-les dès que vous les avez." },
      ],
    },
    {
      heading: "4. Viser le Yams",
      blocks: [{ type: "p", text: "En gardant à chaque lancer le chiffre le plus fréquent, vous faites un Yams dans **environ 4,6 % des tours**, soit à peu près une fois tous les 22 essais. Sur une partie entière, les chances d'en faire au moins un sont meilleures qu'on ne le croit, car les lancers de brelan et de carré donnent des occasions en plus. Au Yams classique, chaque Yams en plus vaut +100 : la case mérite d'être visée quand votre haut est assuré." }],
    },
    {
      heading: "5. Où inscrire un zéro",
      blocks: [
        {
          type: "ul",
          items: [
            "**D'abord aux As.** Ils ne valent que 3 à l'objectif : un 0 y pèse à peine sur la prime.",
            "**Au Yams, en fin de partie.** À deux ou trois tours de la fin, la chance d'un Yams de plus est faible.",
            "**Pas à la Chance.** La Chance est votre filet de sécurité pour un gros lancer qui ne va nulle part ; l'utiliser tôt pour 14 points la gaspille.",
            "**La petite suite avant la grande** au Yams scandinave, où elles ne valent que 15 et 20.",
          ],
        },
        { type: "tip", text: "Entraînez-vous au [Yams de GameLake](/fr/jeux/yams/) : Apprends-moi indique quels dés garder ou quelle case remplir, avec la raison. Hops en Difficile joue à l'espérance de gain : le battre, c'est bien jouer. Vous débutez ? Commencez par les [règles du Yams](/fr/guides/regles-du-yams/)." },
      ],
    },
  ],
  faq: [
    ["Quelle est la meilleure stratégie au Yams ?", "Viser la prime du haut avec au moins trois dés de chaque chiffre des As aux Six, garder les paires et brelans hauts, ne viser que les suites ouvertes, garder la Chance pour les urgences et inscrire les zéros aux As ou, en fin de partie, au Yams."],
    ["Qu'est-ce qu'un bon score au Yams ?", "Au Yams classique, 200 est une partie solide et 250 une très bonne partie. Un jeu parfait donne en moyenne un peu plus de 250 points."],
    ["Quelles sont les chances de faire un Yams ?", "Environ 1 sur 1 296 en un seul lancer de cinq dés, et environ 4,6 % sur un tour complet de trois lancers en gardant le chiffre le plus fréquent."],
    ["Vaut-il mieux viser une suite ou une paire ?", "En début de partie, gardez une paire haute plutôt que trois dés qui se suivent. Gardez quatre dés qui se suivent s'ils sont ouverts des deux côtés (comme 2-3-4-5) : ils se complètent environ 56 % du temps en deux lancers."],
    ["Quand utiliser la Chance au Yams ?", "En fin de partie, sur un gros lancer (20 ou plus) qui ne va dans aucune case libre. L'utiliser tôt sur un petit total gaspille votre filet de sécurité."],
  ],
  related: ["how-to-play-yatzy", "farkle-strategy", "shut-the-box-strategy"],
};

export default article;
