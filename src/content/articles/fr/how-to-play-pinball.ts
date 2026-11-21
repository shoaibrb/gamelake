import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "comment-jouer-au-flipper",
  game: "pinball",
  title: "Comment jouer au flipper : règles, commandes et score",
  seoTitle: "Comment jouer au flipper : règles et score | GameLake",
  description: "Comment jouer au flipper : lancez la bille, gardez-la en jeu avec les flips, marquez sur les bumpers, couloirs et cibles, et lancez le multibille.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer: "Pour jouer au flipper, **lancez la bille avec le lanceur**, puis gardez-la en jeu avec les **deux flips** du bas. Tout ce que la bille touche (bumpers, cibles, couloirs, orbites ou trous) rapporte des points. Si la bille passe les flips, elle est **perdue** ; vous avez en général **trois billes**, et la partie s'arrête quand la dernière tombe. Le but est de faire le meilleur score.",
  sections: [
    {
      heading: "Qu'est-ce que le flipper ?",
      blocks: [
        {
          type: "p",
          text: "Le flipper se joue sur une table inclinée avec une bille d'acier. La gravité ramène la bille vers vous, et le seul moyen de la renvoyer en haut, ce sont deux palettes appelées **flips**. Partout sur la table, il y a des choses à toucher, chacune avec ses points, et la plupart des tables proposent des objectifs (allumer ces couloirs, faire tomber ces cibles, réussir ce tir) qui débloquent de plus grosses récompenses.",
        },
        {
          type: "p",
          text: "Il n'y a pas de ligne d'arrivée. Chaque partie est une course contre le trou : plus vous gardez la bille en vie et mieux vous visez, plus votre score monte. C'est pour cela qu'une partie peut durer 30 secondes et la suivante dix minutes.",
        },
      ],
    },
    {
      heading: "Les éléments d'une table de flipper",
      blocks: [
        {
          type: "p",
          text: "Chaque table est différente, mais la plupart partagent les mêmes éléments de base. Les voici sur la table Ciel de minuit de GameLake :",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "bay",
              "whirlpool",
              "light",
              "orbits",
              "scoops",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "La table de flipper Ciel de minuit de GameLake vue du dessus. En haut, quatre couloirs marqués S, T, A et R, avec trois bumpers en forme de planète en dessous. À gauche, la Baie des Comètes : une chambre fermée par des murs, avec trois petits bumpers à l'intérieur et une large entrée tournée vers le flip droit. De chaque côté de la table, un couloir monte et fait le tour du haut : à gauche l'orbite gauche, avec un spinner, et à droite le couloir du télescope, chacun avec un trou éjecteur à son pied. À droite du centre, le trou rond du Tourbillon, avec quatre cibles marquées M, O, O et N sur le mur voisin. Au centre, une rangée de trois cibles tombantes. Près du bas, les lampes du multiplicateur, deux slingshots au-dessus de deux flips ivoire, un couloir intérieur et un couloir extérieur de chaque côté, et le trou entre les flips.",
          caption: "Les principaux éléments de la table. Le couloir de lancement avec le lanceur remonte le long du côté droit.",
        },
        {
          type: "ul",
          items: [
            "**Lanceur et couloir de lancement :** le ressort à droite qui lance chaque nouvelle bille.",
            "**Flips :** vos commandes. Chacun se lève quand vous appuyez sur son bouton.",
            "**Bumpers :** des plots ronds qui repoussent la bille quand elle les touche. Ici, trois planètes lumineuses sous les couloirs du haut et trois petits bumpers dans la Baie des Comètes.",
            "**Slingshots :** les triangles au-dessus des flips. Leurs côtés en caoutchouc renvoient la bille d'un côté à l'autre de la table.",
            "**Couloirs :** des passages étroits où roule la bille. Ici, les quatre couloirs S-T-A-R du haut.",
            "**Orbites :** des couloirs qui montent le long des côtés de la table et font le tour du haut. L'orbite gauche contient un spinner ; celle de droite est le couloir du télescope. Au pied de chacune se trouve un **trou éjecteur** : une bille qui roule sur sa plaque en pointillés tombe dedans et repart tout droit vers le haut du couloir. Une bille envoyée dans une orbite redescend par l'autre et passe par-dessus le trou de ce couloir.",
            "**Baie des Comètes :** une poche fermée par des murs, à gauche, avec trois petits bumpers à l'intérieur. Sa large entrée fait face au flip droit, et un tir dedans rapporte gros.",
            "**Cibles :** des choses à toucher. Les cibles fixes (M, O, O et N, à droite) restent en place ; les cibles tombantes (les trois du centre) s'abaissent quand on les touche.",
            "**Trou de capture :** un trou qui retient la bille. Sur cette table, c'est le Tourbillon, à droite du centre. Il attrape la bille à chaque fois, la garde un instant et la renvoie vers le flip gauche ; quand les trois cibles tombantes sont à terre, il bloque la bille à la place.",
            "**Spinner :** le volet en travers de l'orbite gauche. Il tourne au passage de la bille et marque à chaque tour.",
            "**Couloirs intérieurs, extérieurs et trou :** les passages du bas. Les couloirs intérieurs ramènent la bille vers un flip ; les couloirs extérieurs, sur les bords, et l'espace entre les flips la font perdre.",
          ],
        },
      ],
    },
    {
      heading: "Lancer la bille",
      blocks: [
        {
          type: "p",
          text: "Chaque bille démarre sur le lanceur, dans le couloir de lancement. Tirez le lanceur et lâchez : plus vous tirez, plus la bille monte fort dans le couloir et fait le tour du haut de la table.",
        },
        {
          type: "table",
          head: [
            "Appareil",
            "Comment lancer sur GameLake",
          ],
          rows: [
            [
              "Mobile ou tablette",
              "Glissez vers le bas n'importe où sur la table puis lâchez (ou touchez le couloir de lancement pour un tir moyen).",
            ],
            [
              "Ordinateur",
              "Maintenez Espace (ou ↓) puis relâchez. Plus vous maintenez, plus vous tirez.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Beaucoup de tables récompensent un lancement parfait par un **tir d'adresse**. Sur GameLake, l'un des quatre couloirs du haut clignote pendant que la bille attend. Lancez avec juste la bonne force pour qu'elle tombe dans ce couloir et gagnez **5 000 points**.",
        },
      ],
    },
    {
      heading: "Utiliser les flips",
      blocks: [
        {
          type: "p",
          text: "Le bouton gauche commande le flip gauche, le bouton droit le flip droit. Un flip ne reste levé que tant que vous tenez son bouton : une pression brève donne un coup bref, et maintenir garde le flip levé.",
        },
        {
          type: "table",
          head: [
            "Appareil",
            "Flip gauche",
            "Flip droit",
          ],
          rows: [
            [
              "Mobile ou tablette",
              "Touchez la moitié gauche de la table",
              "Touchez la moitié droite",
            ],
            [
              "Ordinateur",
              "← ou Z",
              "→ ou M",
            ],
          ],
        },
        {
          type: "p",
          text: "Vous ne savez pas quoi faire ? Touchez **Apprends-moi** et Hops indique le prochain tir et l'endroit du flip d'où le jouer (les parties aidées ne comptent pas pour le record). Deux choses à savoir dès le départ. D'abord, un flip levé **attrape** la bille : laissez-la rouler sur un flip que vous tenez levé, elle s'arrête au pied du flip et vous avez tout votre temps. Ensuite, **l'endroit** où se trouve la bille sur le flip décide où elle part, ce que le [guide d'astuces de flipper](/fr/guides/astuces-flipper/) explique avec des schémas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: [
              "up",
              "down",
            ],
            balls: [
              { x: 155, y: 898 },
            ],
            labels: [
              "inlanes",
              "outlanes",
              "slings",
            ],
          },
          alt: "Le bas de la table de flipper. Le flip gauche est levé et la bille repose là où le flip rejoint le couloir intérieur au-dessus. Des étiquettes montrent le couloir intérieur gauche, le couloir extérieur droit à côté du couloir de lancement, et les slingshots.",
          caption: "Garder le flip gauche levé attrape la bille là où le flip rejoint le couloir intérieur.",
        },
      ],
    },
    {
      heading: "Comment marquer des points",
      blocks: [
        {
          type: "p",
          text: "Tout ce que la bille touche rapporte des points, mais les gros scores viennent des objectifs remplis. Voici ce que vaut chaque élément de la table de GameLake, avant le multiplicateur :",
        },
        {
          type: "table",
          head: [
            "Ce que vous touchez",
            "Points",
          ],
          rows: [
            [
              "Slingshot",
              "30",
            ],
            [
              "Spinner",
              "50 par tour",
            ],
            [
              "Bumper planète",
              "100, 50 ou 25 (chaque planète a sa valeur)",
            ],
            [
              "Bumper de la Baie des Comètes",
              "50",
            ],
            [
              "Cible tombante",
              "400 (les trois : +2 000 et le blocage du Tourbillon s'allume)",
            ],
            [
              "Cible M, O, O ou N",
              "500 quand elle s'allume (les quatre : +2 500 et les deux kickbacks s'allument)",
            ],
            [
              "Couloir S-T-A-R du haut",
              "500 quand il s'allume (les quatre : +1 500 et le multiplicateur monte)",
            ],
            [
              "Orbite gauche",
              "1 000 (3 000 en multibille)",
            ],
            [
              "Tir dans la Baie des Comètes",
              "1 500 (3 000 en multibille)",
            ],
            [
              "Couloir du télescope",
              "2 000 (4 000 en multibille)",
            ],
            [
              "Tourbillon",
              "1 000 ; blocage allumé, 1 500 par bille bloquée et 5 000 au lancement du multibille ; 7 500 pour un jackpot",
            ],
            [
              "Tir d'adresse",
              "5 000",
            ],
            [
              "Combo (gros tirs à moins de 4 secondes d'écart)",
              "500 × le nombre du combo",
            ],
          ],
          caption: "Chaque score est multiplié par le multiplicateur en cours (de ×1 à ×5).",
        },
        {
          type: "p",
          text: "Le **multiplicateur** est le chiffre le plus important de la table. Chaque fois que vous allumez les quatre couloirs du haut, il monte d'un cran, jusqu'à **×5**, et il multiplie tout, jackpots compris. Il revient à ×1 quand la bille est perdue : montez-le donc tôt à chaque bille. Chaque coup de flip décale aussi les couloirs allumés, ce qui permet de placer un couloir éteint sous une bille qui tombe.",
        },
        {
          type: "p",
          text: "Quand une bille est perdue, vous recevez aussi un **bonus de fin de bille** : un peu pour chaque couloir, cible et tir réussi avec cette bille, fois le multiplicateur.",
        },
      ],
    },
    {
      heading: "Les missions",
      blocks: [
        {
          type: "p",
          text: "La barre au-dessus de la table montre toujours votre **mission** en cours. Réussissez-la pour un gros bonus, puis la suivante commence. Elles viennent dans cet ordre :",
        },
        {
          type: "table",
          head: [
            "Mission",
            "Ce qu'il faut faire",
            "Bonus",
          ],
          rows: [
            [
              "1",
              "Allumer les quatre couloirs S-T-A-R",
              "5 000",
            ],
            [
              "2",
              "Rebondir 25 fois sur les bumpers de la Baie des Comètes",
              "7 500",
            ],
            [
              "3",
              "Bloquer 3 billes dans le Tourbillon",
              "10 000",
            ],
            [
              "4",
              "Réussir 5 fois le couloir du télescope",
              "15 000",
            ],
            [
              "5",
              "Écrire M-O-O-N avec les cibles de droite",
              "20 000",
            ],
            [
              "6",
              "Ciel de minuit : 3 gros tirs (orbites, Baie des Comètes ou Tourbillon) en 40 secondes, à 10 000 chacun",
              "50 000",
            ],
          ],
          caption: "Les bonus de mission sont multipliés eux aussi. Après la sixième, les missions recommencent et paient double, puis triple, et ainsi de suite.",
        },
        {
          type: "p",
          text: "Les missions se poursuivent d'une bille à l'autre : perdre une bille ne vous fait pas perdre vos progrès. Seuls les couloirs du haut sont remis à zéro quand une bille tombe.",
        },
      ],
    },
    {
      heading: "Bille perdue, bille sauvée et kickback",
      blocks: [
        {
          type: "p",
          text: "Une bille est perdue quand elle tombe entre les flips (par le milieu) ou dans un **couloir extérieur**, le passage extérieur de chaque côté : le long du mur de la caisse à gauche, à côté du couloir de lancement à droite. Les passages intérieurs, les **couloirs intérieurs**, sont sûrs : ils ramènent la bille sur un flip. Une bille qui redescend une orbite roule le long d'un guide jusqu'au couloir intérieur, pas jusqu'au couloir extérieur.",
        },
        {
          type: "ul",
          items: [
            "**Bille sauvée :** pendant les premières secondes après chaque lancement, une bille perdue est remise directement en jeu. La lumière entre les flips clignote tant que c'est actif (15 secondes en Facile, 8 en Moyen, 4 en Difficile).",
            "**Kickback :** chaque couloir extérieur en a un. Quand la lampe au pied d'un couloir extérieur est allumée, une bille qui y tombe est renvoyée vers le haut. Écrivez M-O-O-N pour allumer les deux. En Facile, ils sont allumés dès le départ et se rallument tout seuls.",
          ],
        },
      ],
    },
    {
      heading: "Multibille et jackpots",
      blocks: [
        {
          type: "p",
          text: "Le multibille, c'est plusieurs billes sur la table en même temps, et c'est là que se font les plus gros scores. Faites tomber les **trois cibles tombantes** pour allumer le blocage du **Tourbillon**, puis envoyez-y la bille pour la bloquer. Les cibles se relèvent après chaque bille bloquée. Bloquez-en une troisième et deux billes de plus sont lancées, avec 12 secondes de bille sauvée pour vous installer.",
        },
        {
          type: "p",
          text: "Le multibille démarre avec le **jackpot** allumé : envoyez la bille dans le Tourbillon pour 7 500 points (fois votre multiplicateur). Après un jackpot, réussissez une orbite ou un tir dans la Baie des Comètes pour le rallumer. Pendant le multibille, ces tirs paient aussi davantage. Il s'arrête quand il ne vous reste qu'une bille.",
        },
      ],
    },
    {
      heading: "Modes, table du jour et course en ligne",
      blocks: [
        {
          type: "table",
          head: [
            "Mode",
            "Billes",
            "Bille sauvée",
            "Ce qui change",
          ],
          rows: [
            [
              "Facile",
              "5",
              "15 s",
              "Pente plus douce, kickback toujours actif",
            ],
            [
              "Moyen",
              "3",
              "8 s",
              "La table standard",
            ],
            [
              "Difficile",
              "3",
              "4 s",
              "Table plus pentue et plus rapide",
            ],
            [
              "Du jour",
              "3",
              "8 s",
              "Moyen, avec la même chance de table pour tout le monde ce jour-là",
            ],
            [
              "Course (en ligne)",
              "3",
              "8 s",
              "3 minutes contre un autre joueur sur la même table ; le meilleur score gagne",
            ],
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Comment jouer au flipper quand on débute ?",
      "Lancez la bille avec le lanceur, puis appuyez sur le flip du côté où la bille descend. Ne levez pas les deux flips à chaque fois ; levez seulement celui vers lequel va la bille. Gardez un flip levé pour attraper la bille quand vous avez besoin de réfléchir.",
    ],
    [
      "Quel est le but du flipper ?",
      "Marquer le plus de points possible avant que votre dernière bille tombe. Il n'y a pas de niveau à finir : le score est le résultat, on joue pour battre son record ou celui d'un autre.",
    ],
    [
      "Combien de billes a-t-on au flipper ?",
      "La plupart des jeux donnent trois billes. Sur GameLake, vous en avez trois en Moyen et Difficile, et cinq en Facile. La bille sauvée et le kickback peuvent vous rendre une bille perdue.",
    ],
    [
      "Qu'est-ce qu'une bille perdue au flipper ?",
      "C'est quand la bille tombe en bas de la table, entre les flips ou dans un couloir extérieur sur le côté : cette bille est terminée.",
    ],
    [
      "Qu'est-ce que le multibille au flipper ?",
      "Un mode avec deux billes ou plus en jeu en même temps, souvent avec des jackpots qui valent bien plus que les tirs normaux. Sur GameLake, on le lance en bloquant trois billes dans le Tourbillon, qui bloque la bille quand les trois cibles tombantes sont à terre.",
    ],
    [
      "Peut-on jouer au flipper sur mobile ?",
      "Oui. Le flipper de GameLake est fait pour le mobile : touchez la moitié gauche ou droite de la table pour flipper et glissez vers le bas pour lancer. C'est gratuit dans le navigateur, sans téléchargement.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
