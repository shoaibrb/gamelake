import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinochle",
  slug: "regles-du-pinochle",
  game: "pinochle",
  title: "Règles du Pinochle pour débutants",
  seoTitle: "Règles du Pinochle pour débutants | GameLake",
  description: "Apprenez le Pinochle à quatre en équipes : le jeu de 48 cartes, les enchères, l'atout, les combinaisons, les règles des plis et le décompte, pas à pas.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Pour jouer au Pinochle (en équipes, 4 joueurs), distribuez le **jeu de 48 cartes** (deux exemplaires de 9, V, D, R, 10 et As dans chaque couleur), 12 cartes chacun. Les joueurs **enchérissent** sur ce que fera leur équipe ; le plus offrant **choisit l'atout**, chacun montre ses **combinaisons** (groupes de cartes qui marquent), puis on joue 12 **plis**, où chaque **as, dix et roi gagné vaut 10**. L'équipe qui a remporté les enchères doit atteindre son contrat ou perd sa mise. La première équipe à 1 500 gagne.",
  sections: [
    {
      heading: "Joueurs, équipes et cartes",
      blocks: [
        {
          type: "ul",
          items: [
            "Quatre joueurs en deux équipes ; les partenaires sont assis face à face.",
            "48 cartes : deux exemplaires de 9, V, D, R, 10 et As dans chaque couleur.",
            "Ordre dans une couleur, du plus fort au plus faible : **A, 10, R, D, V, 9**. Attention : le 10 bat le roi.",
            "De deux cartes identiques, celle jouée en premier remporte le pli.",
          ],
        },
        { type: "p", text: "[Jouez au Pinochle en ligne](/fr/jeux/pinochle/) avec Shelly comme partenaire contre Hops et Pip." },
      ],
    },
    {
      heading: "1. Les enchères",
      blocks: [{ type: "p", text: "En commençant à gauche du donneur, chacun annonce combien de points son équipe va faire (combinaisons plus plis). Le minimum est en général **250**, puis on monte de 10 en 10. Qui passe ne peut plus enchérir. Le dernier en lice remporte les enchères et choisit l'atout." }],
    },
    {
      heading: "2. Les combinaisons",
      blocks: [
        { type: "p", text: "Chacun pose ses combinaisons : des groupes de cartes qui marquent pour l'équipe." },
        {
          type: "table",
          head: ["Combinaison", "Cartes", "Points"],
          rows: [
            ["Séquence", "A, 10, R, D, V d'atout", "150"],
            ["Mariage royal", "R, D d'atout", "40"],
            ["Mariage", "R, D d'une autre couleur", "20"],
            ["Pinochle", "D♠ et V♦", "40"],
            ["Dix", "9 d'atout", "10"],
            ["Quatre as", "Un as de chaque couleur", "100"],
            ["Quatre rois", "Un roi de chaque couleur", "80"],
            ["Quatre dames", "Une dame de chaque couleur", "60"],
            ["Quatre valets", "Un valet de chaque couleur", "40"],
          ],
          caption: "Les valeurs courantes aux États-Unis. Les combinaisons doubles valent bien plus (une double séquence vaut 1 500).",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["Q♠", "J♦"] }] },
          alt: "La dame de pique et le valet de carreau côte à côte.",
          caption: "Un pinochle : la dame de pique avec le valet de carreau, 40 points.",
        },
      ],
    },
    {
      heading: "3. Jouer les plis",
      blocks: [
        {
          type: "ol",
          items: [
            "Celui qui a remporté les enchères entame le premier pli ; le gagnant de chaque pli entame le suivant.",
            "Il faut **fournir la couleur** et, si possible, jouer une carte qui **bat** la meilleure carte posée.",
            "Si vous ne pouvez pas fournir, vous devez **couper**, en surcoupant un atout déjà joué si possible.",
            "Ce n'est que si vous ne pouvez ni fournir ni couper que vous jetez la carte de votre choix.",
          ],
        },
      ],
    },
    {
      heading: "4. Le décompte de la donne",
      blocks: [
        { type: "p", text: "Chaque équipe marque **10 par as, dix et roi** remporté, plus 10 pour le dernier pli (250 en tout). Une équipe ne garde ses combinaisons que si elle a fait au moins un pli. Si les combinaisons plus les plis de l'équipe preneuse atteignent son contrat, elle marque le tout ; sinon, elle **chute** (moins le contrat) et ne marque rien d'autre pour la donne. L'autre équipe marque toujours ce qu'elle a fait." },
        { type: "p", text: "Voir le [décompte des points au Pinochle](/fr/guides/comptage-des-points-pinochle/) pour des exemples détaillés." },
      ],
    },
  ],
  faq: [
    ["Combien de cartes compte un jeu de Pinochle ?", "48 : deux exemplaires de 9, V, D, R, 10 et As dans chacune des quatre couleurs."],
    ["Le 10 bat-il le roi au Pinochle ?", "Oui. Dans une couleur, l'ordre est A, 10, R, D, V, 9."],
    ["Quelle est l'enchère minimale ?", "En général 250 au Pinochle en équipes ; si tous les autres passent, le donneur doit la prendre à 250."],
    ["Combien de points pour gagner ?", "1 500 est l'objectif le plus courant ; GameLake propose aussi une partie plus courte en 1 000."],
  ],
  related: ["pinochle-scoring-and-meld", "pinochle-bidding-strategy", "how-to-play-spades"],
};

export default article;
