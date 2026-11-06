import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "cribbage-scoring",
  slug: "comptage-des-points-cribbage",
  game: "cribbage",
  title: "Compter les points au cribbage (avec tableau)",
  seoTitle: "Compter les points au cribbage : tableau | GameLake",
  description: "Comment compter une main de cribbage : quinze, paires, suites, couleur et nobs, le tableau complet des points, les points du jeu et des exemples détaillés.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Pour compter une main de cribbage, prenez vos **quatre cartes plus la carte de coupe** et additionnez : **2 points par combinaison faisant 15**, **2 par paire**, **1 par carte dans chaque suite** de trois ou plus, **4 pour une couleur de quatre cartes** (5 si la coupe est assortie) et **1 pour le valet de la couleur de la coupe** (His Nobs). Comptez dans cet ordre, à voix haute : « quinze deux, quinze quatre, et une paire six ».",
  sections: [
    {
      heading: "Tableau des points du cribbage",
      blocks: [
        {
          type: "table",
          head: ["Combinaison", "Points", "Quand"],
          rows: [
            ["Quinze (cartes dont la somme fait 15)", "2 chacun", "Jeu et décompte"],
            ["Paire", "2", "Jeu et décompte"],
            ["Brelan", "6", "Jeu et décompte"],
            ["Carré", "12", "Jeu et décompte"],
            ["Suite de 3, 4 ou 5 cartes", "1 par carte", "Jeu et décompte"],
            ["Couleur : 4 cartes d'une couleur en main", "4 (5 avec la coupe)", "Décompte (main seulement)"],
            ["Couleur dans le crib (les 5 cartes)", "5", "Décompte (crib)"],
            ["His Nobs : valet de la couleur de la coupe", "1", "Décompte"],
            ["His Heels : la coupe est un valet", "2 pour le donneur", "Coupe"],
            ["31 pile", "2", "Jeu"],
            ["Go, ou dernière carte", "1", "Jeu"],
          ],
          caption: "Valeur des cartes : as = 1, de 2 à 10 leur chiffre, J, Q et K = 10.",
        },
      ],
    },
    {
      heading: "Compter une main, étape par étape",
      blocks: [
        { type: "p", text: "Compter devient simple si vous suivez toujours le même ordre. Regardez les cinq cartes (vos quatre plus la coupe) et suivez cette liste :" },
        {
          type: "ol",
          items: [
            "**Quinze.** Trouvez chaque groupe différent de cartes dont la somme fait 15 : deux, trois, quatre ou les cinq cartes. Chaque groupe vaut 2.",
            "**Paires.** Chaque paire de cartes de même rang vaut 2. Un brelan contient trois paires (6), un carré six paires (12).",
            "**Suites.** Une suite, c'est trois cartes ou plus qui se suivent, quelle que soit la couleur. 1 point par carte. Si une carte est en double, la suite compte deux fois : 4-5-5-6, ce sont deux suites de trois.",
            "**Couleur.** Quatre cartes de la main dans la même couleur : 4. Avec une coupe de cette couleur aussi : 5.",
            "**Nobs.** Un valet en main de la même couleur que la coupe : 1.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♥"] }, { up: ["5♣"] }, { up: ["6♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c4"], note: "Main de quatre + carte de coupe (entourée)" },
          alt: "Une main de cribbage : 4 de cœur, 5 de trèfle, 6 de carreau et valet de pique, avec le 5 de pique comme carte de coupe, entouré.",
          caption: "Exemple : 4♥ 5♣ 6♦ J♠ avec le 5♠ en coupe vaut 17.",
        },
        { type: "p", text: "Décompte de l'exemple : **quinze** 4+5+6 deux fois (une fois avec chaque 5) et 5+J deux fois : quatre quinze, **8**. **Paire** de 5 : **2** (10 jusqu'ici). **Suites** 4-5-6 deux fois, une avec chaque 5 : **6** (16). **Nobs** : le J♠ est assorti à la coupe 5♠ : **1**. Total **17**. À voix haute : « quinze deux, quatre, six, huit, une paire dix, une double suite seize, et nobs dix-sept »." },
      ],
    },
    {
      heading: "Raccourcis pour les suites",
      blocks: [
        {
          type: "table",
          head: ["Cartes", "Nom", "Points des suites et paires"],
          rows: [
            ["4-5-5-6", "Double suite de trois", "8 (deux suites de 3 + une paire)"],
            ["4-5-5-6-7", "Double suite de quatre", "10 (deux suites de 4 + une paire)"],
            ["4-5-5-5-6", "Triple suite", "15 (trois suites de 3 + un brelan)"],
            ["4-4-5-5-6", "Double double suite", "16 (quatre suites de 3 + deux paires)"],
          ],
          caption: "Les quinze et le nobs s'ajoutent à ces totaux.",
        },
      ],
    },
    {
      heading: "Compter le crib",
      blocks: [{ type: "p", text: "Le crib se compte exactement comme une main, par le donneur, après sa propre main. Seule différence : **une couleur dans le crib exige les cinq cartes** (les quatre du crib et la coupe) de la même couleur. Quatre cartes d'une couleur dans le crib ne marquent rien." }],
    },
    {
      heading: "Les scores impossibles",
      blocks: [
        { type: "p", text: "Aucune main ne peut valoir **19, 25, 26 ou 27**. C'est pourquoi les joueurs parlent en riant d'une « main à dix-neuf » quand ils ne marquent rien. La meilleure main possible vaut 29 ; voyez [la meilleure main au cribbage](/fr/guides/meilleure-main-et-strategie-cribbage/)." },
        { type: "tip", text: "Dans le [cribbage de GameLake](/fr/jeux/cribbage/), chaque décompte est annoncé à voix haute et chaque groupe qui marque s'allume à son tour : vous pouvez vérifier votre propre compte." },
      ],
    },
  ],
  faq: [
    ["Comment compte-t-on les quinze au cribbage ?", "Trouvez chaque combinaison différente de cartes (deux ou plus) dont la somme fait 15, en comptant J, Q et K pour 10. Chaque combinaison vaut 2 points. Une même carte peut faire partie de plusieurs quinze."],
    ["Combien de points vaut une suite au cribbage ?", "1 point par carte : une suite de trois vaut 3, de quatre 4, de cinq 5. Une carte en double forme une double suite, comptée deux fois."],
    ["La couleur compte-t-elle dans le crib ?", "Seulement si les cinq cartes, les quatre du crib et la coupe, sont de la même couleur. Elle vaut alors 5 points."],
    ["Combien vaut His Nobs ?", "1 point : un valet dans votre main ou dans le crib, de la même couleur que la carte de coupe."],
    ["Combien vaut une main moyenne au cribbage ?", "Un peu moins de 5 points en moyenne, sans le crib. La plupart des mains valent entre 2 et 10 : 8 est une bonne main, 12 ou plus une excellente main."],
    ["Peut-on marquer 19 au cribbage ?", "Non. 19, 25, 26 et 27 sont impossibles, d'où « 19 » pour une main qui ne vaut rien."],
  ],
  related: ["how-to-play-cribbage", "best-cribbage-hand-and-strategy"],
};

export default article;
