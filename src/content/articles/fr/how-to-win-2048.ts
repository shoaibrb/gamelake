import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-2048",
  slug: "technique-2048",
  game: "2048",
  title: "Technique pour gagner au 2048 : la stratégie du coin",
  seoTitle: "Technique 2048 : la stratégie du coin | GameLake",
  description:
    "Gagnez au 2048 avec la stratégie du coin : grosse tuile dans un coin, chaîne en serpentin le long du bord, le coup à éviter et comment se rattraper.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Pour gagner au 2048, gardez votre plus grosse tuile dans **un seul coin** et construisez une chaîne de tuiles de plus en plus petites qui serpente depuis lui le long du bord. Glissez surtout dans les **deux directions** qui poussent vers ce coin, utilisez une troisième seulement quand il le faut, et évitez la quatrième, qui arrache votre grosse tuile de sa place. Gardez la rangée du bord pleine pour qu'elle ne puisse pas glisser.",
  sections: [
    {
      heading: "Pourquoi la stratégie du coin marche",
      blocks: [
        {
          type: "p",
          text: "Chaque coup ajoute un nouveau 2 ou 4 sur la grille, et seules des tuiles égales peuvent fusionner. Le problème, ce sont les grosses tuiles : elles mettent longtemps à trouver leur jumelle, et pendant ce temps elles prennent de la place. Si elles sont au milieu, elles coupent la grille en petites poches où les nouvelles tuiles restent coincées.",
        },
        {
          type: "p",
          text: "Mettez la plus grosse tuile dans un coin : elle ne touche plus que deux voisines. Alignez à côté les tuiles suivantes dans l'ordre, et chaque fusion nourrit la chaîne : un nouveau 64 fusionne avec le 64 au bout de la ligne, ce 128 fusionne avec le 128 voisin, et ainsi de suite jusqu'à ce que tout roule vers le coin. Le reste de la grille reste libre pour les petites tuiles.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 0, 0, 0],
              [2, 0, 0, 2],
              [4, 8, 16, 32],
              [512, 256, 128, 64],
            ],
            chain: [
              "1,0",
              "2,0",
              "2,1",
              "2,2",
              "2,3",
              "3,3",
              "3,2",
              "3,1",
              "3,0",
            ],
            good: ["3,0"],
          },
          alt: "Une grille de 4 sur 4. La rangée du bas affiche 512, 256, 128, 64 de gauche à droite. La rangée au-dessus affiche 4, 8, 16, 32. Au-dessus du 4 se trouve un 2. Une ligne part du 2, descend par le 4, va à droite jusqu'au 32, descend au 64 et repart à gauche le long de la rangée du bas jusqu'au 512 dans le coin en bas à gauche, entouré.",
          caption:
            "Une grille en bonne santé : le 512 est dans le coin et les tuiles serpentent depuis lui, chacune valant la moitié de la précédente.",
        },
      ],
    },
    {
      heading: "Étape 1 : choisissez un coin et deux directions",
      blocks: [
        {
          type: "p",
          text: "N'importe quel coin convient ; gardez simplement le même toute la partie. Ce guide utilise le coin **en bas à gauche** : vos deux glissements principaux sont donc **vers le bas** et **vers la gauche**. Chaque direction a désormais un rôle :",
        },
        {
          type: "table",
          head: ["Glissement", "Quand l'utiliser (coin en bas à gauche)"],
          rows: [
            ["Bas", "Coup principal. Garde la rangée du bas bien remplie."],
            ["Gauche", "Coup principal. Pousse la rangée du bas vers le coin."],
            [
              "Droite",
              "Seulement quand bas et gauche ne bougent rien, et seulement si la rangée du bas est pleine.",
            ],
            ["Haut", "Dernier recours. Il décolle toute la rangée du bas du bord."],
          ],
        },
        {
          type: "p",
          text: "Alternez le plus souvent bas et gauche. Quand ni l'un ni l'autre ne bouge rien, il faudra jouer à droite. La droite est sans danger quand la rangée du bas est **pleine et sans voisines égales**, car une rangée pleine où rien ne fusionne ne peut pas glisser sur le côté. Si la rangée du bas a un trou, la droite arrache votre grosse tuile de son coin.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [0, 0, 0, 2],
                  [0, 4, 8, 2],
                  [512, 256, 128, 64],
                ],
                swipe: "right",
                after: true,
                good: ["3,0"],
              },
              alt: "Après un glissement à droite avec une rangée du bas pleine, la rangée du bas affiche toujours 512, 256, 128, 64. Seules les petites tuiles au-dessus se sont déplacées vers la droite.",
              caption:
                "Rangée du bas pleine : glisser à droite ne bouge que les petites tuiles. Le 512 ne bouge pas.",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 2],
                  [0, 0, 4, 8],
                  [2, 4, 16, 32],
                  [0, 0, 512, 256],
                ],
                swipe: "right",
                after: true,
                bad: ["3,2"],
              },
              alt: "Après un glissement à droite avec deux trous dans la rangée du bas, le 512 et le 256 ont glissé vers la droite et le coin en bas à gauche est vide.",
              caption:
                "Des trous dans la rangée du bas : le même glissement sort le 512 de son coin.",
            },
          ],
        },
      ],
    },
    {
      heading: "Étape 2 : construisez la chaîne en serpentin",
      blocks: [
        {
          type: "p",
          text: "Remplissez la rangée du bas dans l'ordre décroissant depuis le coin : la plus grosse, puis la moitié, puis encore la moitié. Quand la rangée du bas est pleine, continuez sur la rangée au-dessus, mais **dans l'autre sens**, pour que la chaîne fasse demi-tour comme un serpent : la rangée du dessus commence au-dessus de la plus petite tuile du bas et diminue en revenant vers le côté de votre coin.",
        },
        {
          type: "p",
          text: "C'est ce zigzag qui fait s'enchaîner les fusions. Formez une tuile égale au bout de la chaîne, et toute la ligne peut se replier vers le coin, un glissement après l'autre :",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 64],
                  [512, 256, 128, 64],
                ],
                swipe: "down",
                good: ["2,3", "3,3"],
              },
              alt: "La rangée du bas affiche 512, 256, 128, 64, et un deuxième 64 se trouve juste au-dessus du dernier. Les deux 64 sont entourés.",
              caption: "Deux 64 se rejoignent au bout de la chaîne. Glissez vers le bas…",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [0, 0, 0, 0],
                  [2, 0, 0, 0],
                  [4, 8, 16, 0],
                  [1024, 0, 0, 0],
                ],
                good: ["3,0"],
              },
              alt: "La rangée du bas ne contient plus qu'un 1024, dans le coin.",
              caption:
                "…puis gauche, gauche, gauche : 128, 256 et 512 fusionnent tour à tour en un 1024 (nouvelles tuiles non représentées).",
            },
          ],
        },
        {
          type: "tip",
          text: "Avant chaque glissement, regardez le **bout** de votre chaîne, pas le coin. C'est la tuile du bout que vous nourrissez ensuite. Travaillez à former sa jumelle tout près, dans la rangée du dessus.",
        },
      ],
    },
    {
      heading: "Étape 3 : les coups à éviter",
      blocks: [
        {
          type: "ul",
          items: [
            "**La quatrième direction.** Avec le coin en bas à gauche, le haut décolle toute la rangée du bas, et une nouvelle tuile peut tomber dans le coin vide. Ne l'utilisez que si c'est le seul coup possible.",
            "**Glisser à droite avec des trous dans la rangée du bas.** Cela éloigne la grosse tuile (voir le schéma ci-dessus). Comblez d'abord le trou avec un glissement vers le bas si vous le pouvez.",
            "**Courir après les fusions au milieu.** Une fusion qui ne nourrit pas la chaîne disperse souvent les tuiles et remplit l'espace dont vous avez besoin.",
            "**Laisser une petite tuile dans la chaîne.** Un 2 coincé entre un 256 et un 128 bloque la cascade tant que vous ne l'avez pas réglé.",
            "**Glisser en pilote automatique.** Enchaîner bas-gauche-bas-gauche marche un moment, puis remplit la grille de déchets. Ralentissez dès que la grille est à moitié pleine.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [0, 2, 0, 0],
              [4, 0, 2, 0],
              [8, 16, 4, 32],
              [512, 256, 2, 128],
            ],
            good: ["3,0"],
            bad: ["3,2"],
          },
          alt: "La rangée du bas affiche 512, 256, 2, 128. Le 2 est entouré en orange car il est coincé dans la chaîne.",
          caption:
            "Un 2 coincé casse la chaîne. Faites-le grossir vite (2, puis 4, puis 8…) ou il bloquera toutes les fusions derrière lui.",
        },
      ],
    },
    {
      heading: "Étape 4 : se rattraper quand ça tourne mal",
      blocks: [
        {
          type: "p",
          text: "Même les bons joueurs sont parfois forcés à un mauvais glissement. Ce qui compte, c'est le coup suivant :",
        },
        {
          type: "ol",
          items: [
            "**Grosse tuile sortie du coin ?** Glissez tout de suite vers le coin, avant qu'une nouvelle tuile ne s'y pose. Souvent, elle y revient directement.",
            "**Une petite tuile est tombée dans votre coin ?** Pas de panique. Faites grossir cette tuile grâce à ses voisines jusqu'à ce qu'elle égale sa voisine, ou passez au coin d'à côté si la grosse tuile s'y trouve maintenant. Changer de coin une fois, ça va ; faire des allers-retours, non.",
            "**Chaîne cassée par une tuile coincée ?** Formez la jumelle de cette tuile dans la rangée du dessus et fusionnez-la vers le bas. Réparez la chaîne depuis le bout le plus proche du problème.",
            "**Grille presque pleine ?** Cherchez le coup qui fusionne le plus de tuiles, même si ce n'est pas l'une de vos deux directions principales. Quand on est sur le point de perdre, la place compte plus que l'ordre.",
          ],
        },
        {
          type: "p",
          text: "En **Facile** et en **Moyen** sur GameLake, **Annuler** reprend votre dernier coup. Servez-vous-en pour revenir sur un glissement qui a sorti votre grosse tuile. Difficile et Quotidien n'ont pas d'annulation : ils récompensent le jeu posé.",
        },
      ],
    },
    {
      heading: "Combien de temps pour atteindre 2048 ?",
      blocks: [
        {
          type: "p",
          text: "Chaque coup n'ajoute qu'un 2 ou un 4 (un 4 environ une fois sur dix) : le total des tuiles sur la grille augmente donc d'environ 2,2 à chaque coup. Pour avoir une tuile 2048, il faut au moins 2 048 sur la grille, soit **environ 900 à 1 000 coups**. Voilà pourquoi la patience et un schéma régulier battent les glissements astucieux.",
        },
        {
          type: "p",
          text: "Chaque fusion rapporte la valeur de la nouvelle tuile : construire une tuile 2048 à partir de 2 vaut à lui seul environ 20 000 points. Si votre score approche 20 000, vous y êtes presque.",
        },
      ],
    },
    {
      heading: "S'entraîner sur GameLake",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Grille", "Annuler"],
          rows: [
            ["Facile", "5×5", "Oui, votre dernier coup"],
            ["Moyen", "4×4", "Oui, votre dernier coup"],
            ["Difficile", "4×4", "Non"],
            ["Quotidien", "4×4, mêmes nouvelles tuiles pour tous", "Non"],
          ],
        },
        {
          type: "p",
          text: "Commencez en Facile : la grille de 5×5 a neuf cases de plus, vous pouvez donc vous exercer au coin et à la chaîne sans être submergé. Passez en Moyen une fois 2048 atteint là. Quand vous formez 2048, appuyez sur **Continuer** pour viser 4096 avec exactement la même méthode. Vous préférez les tuiles beiges de l'original ? Activez le **Look classique**.",
        },
        {
          type: "p",
          text: "Vous découvrez le jeu ? Commencez par [les règles du 2048](/fr/guides/regles-du-2048/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelle est la meilleure stratégie au 2048 ?",
      "Gardez votre plus grosse tuile dans un coin, alignez les tuiles suivantes le long du bord dans l'ordre décroissant, comme un serpent, et glissez surtout dans les deux directions qui poussent vers ce coin.",
    ],
    [
      "Quel est le meilleur coin au 2048 ?",
      "Aucun n'est meilleur que les autres. Ce qui compte, c'est d'en choisir un et de s'y tenir, pour toujours savoir quelles deux directions sont sûres.",
    ],
    [
      "Dans quelle direction ne faut-il jamais glisser au 2048 ?",
      "Celle qui éloigne votre grosse tuile de son bord. Avec le coin en bas à gauche, c'est vers le haut. Ne l'utilisez que lorsqu'aucun autre coup n'est possible.",
    ],
    [
      "Peut-on toujours gagner au 2048 ?",
      "Non. Les nouvelles tuiles apparaissent à des endroits aléatoires, donc une partie peut mal tourner même en jouant bien. La stratégie du coin gagne cependant bien plus souvent que glisser au hasard.",
    ],
    [
      "Combien de coups faut-il pour atteindre 2048 ?",
      "Environ 900 à 1 000. Chaque coup n'ajoute qu'un 2 ou un 4, et le total des tuiles de la grille doit atteindre au moins 2 048.",
    ],
    [
      "Peut-on continuer à jouer après 2048 ?",
      "Oui. Sur GameLake, appuyez sur Continuer quand la tuile 2048 apparaît et visez 4096 avec le même coin et la même chaîne.",
    ],
  ],
  related: ["how-to-play-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
