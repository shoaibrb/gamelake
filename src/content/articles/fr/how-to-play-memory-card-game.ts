import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-memory-card-game",
  slug: "regles-jeu-de-memoire",
  game: "memory",
  title: "Règles du jeu de mémoire (jeu des paires)",
  seoTitle: "Règles du jeu de mémoire et des paires | GameLake",
  description: "Les règles du jeu de mémoire simplement : disposer les cartes, en retourner deux, garder les paires, jouer seul ou à plusieurs.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Pour jouer au jeu de mémoire, **posez toutes les cartes face cachée** en rangées. À votre tour, **retournez deux cartes**. Si **elles sont identiques, gardez la paire et rejouez** ; sinon, retournez-les face cachée et c'est au joueur suivant. **Retenez où se trouvait chaque image.** Quand toutes les paires sont trouvées, **celui qui en a le plus gagne**, ou, en solo, essayez de finir en un minimum de tours.",
  sections: [
    {
      heading: "Ce qu'il faut",
      blocks: [{ type: "p", text: "Un jeu de cartes illustrées par paires (ou un jeu de cartes classique, en associant chiffre et couleur) et une table. Les jeunes enfants s'en sortent bien avec **6 à 10 paires** ; les adultes peuvent passer à 18 paires ou plus. On l'appelle aussi **jeu des paires**, ou Concentration en anglais. [Jouez au jeu de mémoire en ligne](/fr/jeux/jeu-de-memoire/) : les cartes sont mélangées et disposées pour vous." }],
    },
    {
      heading: "Les règles",
      blocks: [
        {
          type: "ol",
          items: [
            "Mélangez les cartes et posez-les **face cachée** en rangées.",
            "Le plus jeune commence (une règle maison très répandue).",
            "Retournez **deux cartes au choix**, l'une après l'autre, pour que tout le monde les voie.",
            "**Une paire ?** Prenez-la et **retournez-en deux autres**.",
            "**Pas de paire ?** Remettez-les face cachée au même endroit. Votre tour est fini.",
            "Jouez jusqu'à ce que toutes les paires soient trouvées. **Le plus de paires gagne.**",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "memory", cells: [["?", "17", "?", "-"], ["0", "?", "?", "-"], ["?", "?", "17", "?"]], ring: ["0,1", "2,2"] },
          alt: "Un plateau de jeu de mémoire de 12 places. Deux cartes hibou sont face visible et entourées en vert comme paire, une carte coccinelle est face visible, deux places sont vides car une paire a été prise, et les autres cartes sont face cachée.",
          caption: "Deux hiboux : une paire ! Prenez-les et retournez-en deux autres. La jumelle de la coccinelle est encore cachée.",
        },
      ],
    },
    {
      heading: "Jouer seul",
      blocks: [{ type: "p", text: "En solo, le jeu de mémoire est un excellent exercice pour l'esprit. Comptez vos **tours** (deux cartes chacun) et essayez de battre votre record. Avec 12 paires, finir en moins de 20 tours, c'est très bien. Impossible de finir en moins de tours qu'il n'y a de paires, et cela demande beaucoup de chance." }],
    },
    {
      heading: "Variantes faciles",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pour les petits :** jouez avec 6 paires, faites des manches d'entraînement face visible ou laissez chaque carte visible un peu plus longtemps.",
            "**Pour les adultes :** prenez 18 paires ou plus, ou associez des cartes à jouer par chiffre seulement.",
            "**En équipes :** deux équipes jouent à tour de rôle ; chacun peut aider à se souvenir.",
            "**Défi du jour :** sur GameLake, le plateau du jour est le même pour tous, vous pouvez comparer vos tours avec vos amis.",
          ],
        },
        { type: "tip", text: "Dans le [Jeu de Mémoire de GameLake](/fr/jeux/jeu-de-memoire/), choisissez de 6 à 18 paires, jouez en Solo pour gagner des étoiles, affrontez Hops ou des amis en ligne. Envie de progresser ? Lisez nos [astuces pour le jeu de mémoire](/fr/guides/astuces-jeu-de-memoire/)." },
      ],
    },
  ],
  faq: [
    ["Comment joue-t-on au jeu de mémoire ?", "On pose toutes les cartes face cachée. Chacun son tour, on retourne deux cartes. Si elles sont identiques, on les garde et on rejoue ; sinon, on les retourne. Quand toutes les paires sont trouvées, celui qui en a le plus gagne."],
    ["Rejoue-t-on quand on trouve une paire ?", "Oui, dans la plupart des règles une paire donne un tour de plus. C'est pourquoi retenir les cartes dès le début paie."],
    ["Combien de cartes faut-il pour un jeu de mémoire ?", "N'importe quel nombre pair, par paires. 12 à 24 cartes (6 à 12 paires) conviennent aux jeunes enfants ; 36 cartes (18 paires) sont un bon défi pour les adultes."],
    ["Quels sont les autres noms du jeu de mémoire ?", "Jeu des paires, Concentration ou Pairs en anglais, Pexeso en Tchéquie et Shinkei-suijaku au Japon. Les règles sont les mêmes."],
    ["Peut-on jouer au jeu de mémoire avec un jeu de cartes classique ?", "Oui. Associez les cartes de même chiffre et de même couleur (deux 7 rouges, deux dames noires). Un jeu complet donne 26 paires : prenez-en une partie pour une partie plus courte."],
  ],
  related: ["memory-game-tips", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
