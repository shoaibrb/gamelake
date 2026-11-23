import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "chinese-checkers-strategy",
  slug: "strategie-dames-chinoises",
  game: "chinesecheckers",
  title: "Stratégie aux dames chinoises : 7 conseils pour gagner",
  seoTitle: "Stratégie dames chinoises : 7 conseils | GameLake",
  description:
    "Gagnez plus souvent aux dames chinoises : des échelles pour de longs sauts en chaîne, avancer en groupe, sans bille à la traîne, et remplir par la pointe.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "L'idée gagnante aux dames chinoises, c'est l'**échelle** : des billes alignées avec un trou entre chacune vous permettent d'**enchaîner de longs sauts** à travers le plateau en un seul tour. Avancez vos billes **en groupe** pour qu'elles se fassent des échelles les unes aux autres, ne laissez pas de **bille à la traîne**, servez-vous des **billes adverses comme tremplins**, et remplissez votre triangle d'arrivée **par la pointe du fond** pour que les dernières billes aient de la place.",
  sections: [
    {
      heading: "1. Construisez des échelles",
      blocks: [
        {
          type: "p",
          text: "Une échelle est une ligne de billes avec **un trou vide entre chacune**. Une bille placée à un bout peut sauter par-dessus chaque barreau à la suite et gagne deux rangées par saut. Une échelle de quatre barreaux fait avancer une bille de huit rangées en un tour ; un pas, d'une seule.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [{ camp: 3, color: 1 }],
            marbles: ["-2,5:0", "-2,4:0", "-2,2:0", "-2,0:0", "-2,-2:0", "-4,5:0", "-3,5:0", "-1,5:0", "-4,6:0", "-3,6:0"],
            path: ["-2,5", "-2,3", "-2,1", "-2,-1", "-2,-3"],
          },
          alt: "Le plateau en étoile. Des billes rouges sont alignées au milieu, avec un trou entre chacune. Une bille rouge du bas saute par-dessus chacune à la suite, quatre sauts : une ligne pointillée se termine par un anneau vert citron près du haut.",
          caption: "Quatre barreaux, quatre sauts : une bille traverse presque tout le plateau en un seul tour.",
        },
      ],
    },
    {
      heading: "2. Avancez en groupe",
      blocks: [
        {
          type: "p",
          text: "Des billes qui voyagent ensemble se font sans cesse des échelles. Un bon rythme : faites sauter la bille **de derrière** par-dessus les autres, puis servez-vous-en comme barreau pour la suivante. Une bille seule, loin devant, n'a personne par-dessus qui sauter.",
        },
      ],
    },
    {
      heading: "3. Ne laissez pas de bille à la traîne",
      blocks: [
        {
          type: "p",
          text: "La façon la plus courante de perdre une partie serrée : neuf billes arrivées et une coincée loin derrière, qui avance d'un pas par tour sans rien à sauter. Faites venir vos dernières billes tôt, tant que les autres peuvent encore les aider.",
        },
      ],
    },
    {
      heading: "4. Servez-vous des billes des autres",
      blocks: [
        {
          type: "p",
          text: "On peut sauter par-dessus n'importe quelle couleur. Les adversaires qui vont dans l'autre sens laissent souvent des barreaux parfaits au milieu du plateau. Avant chaque coup, cherchez les chaînes qui utilisent aussi leurs billes.",
        },
      ],
    },
    {
      heading: "5. Ne construisez pas d'échelles pour l'adversaire",
      blocks: [
        {
          type: "p",
          text: "Vos barreaux servent à tout le monde. Dans une partie à deux, une échelle laissée dans le mauvais sens peut lancer votre adversaire à toute vitesse sur le plateau. Si un coup vous aide un peu et l'aide beaucoup, choisissez-en un autre.",
        },
      ],
    },
    {
      heading: "6. Quittez votre triangle de départ",
      blocks: [
        {
          type: "p",
          text: "Avec la règle moderne, une arrivée compte comme remplie quand tous ses trous sont occupés et qu'au moins une bille appartient à son propriétaire. Les billes que vous laissez chez vous peuvent donc **aider un adversaire à finir** dans votre triangle. Videz votre départ tôt.",
        },
      ],
    },
    {
      heading: "7. Remplissez l'arrivée par la pointe",
      blocks: [
        {
          type: "p",
          text: "Envoyez vos premières billes à la **pointe du fond** du triangle d'arrivée. Si vous remplissez d'abord le premier rang, les billes suivantes doivent se faufiler, et les derniers coups deviennent de lents petits pas.",
        },
        {
          type: "p",
          text: "Essayez tout cela contre Hops aux [dames chinoises sur GameLake](/fr/jeux/dames-chinoises/). **Apprends-moi** vous montre un bon coup et le nombre de rangées qu'il fait gagner. Vous débutez ? Commencez par [les règles des dames chinoises](/fr/guides/regles-dames-chinoises/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie aux dames chinoises ?",
      "Construire des échelles (des billes alignées avec un trou entre chacune) pour de longs sauts en chaîne, avancer en groupe et ne laisser aucune bille loin derrière.",
    ],
    [
      "Comment avancer plus vite aux dames chinoises ?",
      "Avec des sauts en chaîne. Chaque saut fait gagner deux rangées, et une chaîne peut compter de nombreux sauts en un seul tour.",
    ],
    [
      "Faut-il bloquer les autres joueurs aux dames chinoises ?",
      "Rarement. Avec la règle moderne, des billes laissées dans l'arrivée d'un adversaire ne l'empêchent pas de gagner, et les billes sautées ne sont jamais prises.",
    ],
    [
      "Comment remplir vite le triangle d'arrivée ?",
      "Placez vos premières billes à la pointe du fond, pour que les suivantes puissent sauter directement dans les trous restants.",
    ],
  ],
  related: ["how-to-play-chinese-checkers", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
