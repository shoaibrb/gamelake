import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "astuces-flipper",
  game: "pinball",
  title: "Astuces de flipper : comment progresser au flipper",
  seoTitle: "Astuces de flipper : comment progresser | GameLake",
  description: "Astuces de flipper qui paient vite : un flip à la fois, attrapez la bille, visez avec le flip, montez vite le multiplicateur et réussissez le multibille.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer: "Pour progresser au flipper, **arrêtez de lever les deux flips à la fois**, **attrapez la bille** sur un flip levé pour pouvoir viser, et apprenez **à quel endroit du flip** frapper la bille pour l'envoyer où vous voulez. Ensuite, jouez avec les règles : **montez le multiplicateur tôt** à chaque bille, profitez de la bille sauvée pour prendre des risques et gardez vos meilleurs tirs pour le **multibille**, là où sont les jackpots.",
  sections: [
    {
      heading: "1. Un flip, pas les deux",
      blocks: [
        {
          type: "p",
          text: "Le réflexe de débutant le plus courant : appuyer sur les deux boutons chaque fois que la bille descend. Lever les deux flips soulève pour rien celui d'en face et ouvre un trou par où la bille peut filer. Regardez de quel côté arrive la bille et levez seulement ce flip-là.",
        },
        {
          type: "p",
          text: "Autre chose : ne frappez pas la bille dès qu'elle apparaît en bas. Une bille qui descend un couloir intérieur ou rebondit sur un slingshot arrive souvent lentement. Attendez-la.",
        },
      ],
    },
    {
      heading: "2. Attrapez la bille, puis visez",
      blocks: [
        {
          type: "p",
          text: "Un flip levé, c'est une étagère. Si vous tenez un flip levé quand la bille arrive dessus, elle roule le long du flip et s'arrête dans le coin où il rejoint le couloir intérieur. Les joueurs appellent ça un **cradle** (bercer la bille), et c'est le geste le plus utile du flipper : une fois la bille immobile, vous respirez, regardez ce qui est allumé et choisissez votre tir.",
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
            shots: [
              {
                pts: [
                  [89, 700],
                  [89, 845],
                  [120, 863],
                  [146, 882],
                ],
              },
            ],
            labels: [
              "inlanes",
            ],
          },
          alt: "Le bas de la table de flipper. Une ligne pointillée vert citron suit la bille dans le couloir intérieur gauche jusqu'au flip gauche levé, où la bille repose dans le coin entre le flip et le couloir intérieur.",
          caption: "Gardez le flip levé quand la bille arrive : elle roule dans le coin et s'arrête.",
        },
        {
          type: "tip",
          text: "Touchez **Apprends-moi** sous la table et Hops vise avec vous : il entoure le prochain tir intéressant, met un point vert citron sur le flip là où doit se trouver la bille et affiche **FLIP !** au bon moment. La table ralentit aussi un peu. Les parties aidées sont de l'entraînement, elles ne comptent donc pas pour le record.",
        },
        {
          type: "p",
          text: "Pour tirer depuis une bille attrapée, relâchez le bouton : le flip s'abaisse, la bille commence à rouler dessus et vous flippez à nouveau quand elle atteint l'endroit voulu (voir l'astuce suivante). Il faut quelques essais pour trouver le timing : entraînez-vous en Facile.",
        },
      ],
    },
    {
      heading: "3. L'endroit du flip décide où part la bille",
      blocks: [
        {
          type: "p",
          text: "Un flip n'envoie pas toutes les billes au même endroit. Sur la table de GameLake, une bille frappée par le flip gauche part :",
        },
        {
          type: "ul",
          items: [
            "**De la base au milieu :** presque tout droit vers le haut, dans les trois cibles tombantes. Une fois qu'elles sont à terre, le même tir continue jusqu'au Tourbillon.",
            "**Juste après le milieu :** vers le haut et la droite, dans les cibles M-O-O-N.",
            "**Près du bout :** plus à plat et en travers de la table, elle monte le couloir du phare, sur le côté droit, et fait le tour du haut.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 192, y: 916 },
              { x: 214, y: 930 },
              { x: 229, y: 940 },
            ],
            shots: [
              {
                pts: [
                  [200, 892],
                  [244, 712],
                  [279, 562],
                ],
              },
              {
                pts: [
                  [224, 906],
                  [309, 705],
                  [404, 464],
                ],
              },
              {
                pts: [
                  [244, 916],
                  [366, 741],
                  [478, 558],
                  [480, 330],
                ],
              },
            ],
            labels: [
              "whirlpool",
              "light",
            ],
          },
          alt: "La table de flipper entière avec trois billes sur le flip gauche au repos : près de l'axe, au milieu et près du bout. De la bille près de l'axe, une flèche vert citron monte presque tout droit vers les cibles tombantes, avec le Tourbillon derrière ; de celle du milieu, une flèche part en haut à droite vers les cibles M-O-O-N ; de celle du bout, une flèche plus à plat traverse la table et monte le couloir du phare, sur le côté droit.",
          caption: "Trois tirs du flip gauche, tracés avec la physique même du jeu.",
        },
        {
          type: "p",
          text: "Le flip droit en est le miroir : de la base au milieu, il envoie la bille en haut à gauche dans la **Baie des Roseaux**, dont l'entrée lui fait face (le milieu du flip donne le tir le plus propre), et près du bout elle traverse la table et monte l'**orbite gauche**. Comme une bille attrapée roule de la base vers le bout quand vous abaissez le flip, flipper **plus tôt** donne le tir droit et flipper **plus tard** le tir en travers. Apprenez le timing des deux orbites et les missions viendront bien plus vite.",
        },
      ],
    },
    {
      heading: "4. Montez d'abord le multiplicateur",
      blocks: [
        {
          type: "p",
          text: "Chaque point de la table est multiplié par le multiplicateur, de ×1 à ×5, et il revient à ×1 quand la bille est perdue. Les quatre **couloirs L-A-K-E** du haut sont donc la meilleure cible en début de bille : allumez-les tous les quatre pour monter d'un cran.",
        },
        {
          type: "tip",
          text: "Chaque coup de flip décale les couloirs allumés d'un cran. Quand la bille repart vers le haut, touchez un flip pour glisser un couloir éteint sous elle.",
        },
        {
          type: "p",
          text: "Un jackpot vaut 7 500 à ×1 mais 37 500 à ×5 : une minute passée sur les couloirs avant de viser le multibille rapporte largement.",
        },
      ],
    },
    {
      heading: "5. Réussissez le tir d'adresse et profitez de la bille sauvée",
      blocks: [
        {
          type: "p",
          text: "Pendant que la bille attend sur le lanceur, un couloir du haut clignote. Le toucher au lancement rapporte **5 000** et allume en même temps un couloir pour le multiplicateur. Retenez jusqu'où vous avez tiré quand vous le réussissez et refaites pareil : la même force envoie la bille dans le même couloir.",
        },
        {
          type: "p",
          text: "Juste après le lancement, la **bille sauvée** est active (la lumière entre les flips clignote) : 15 secondes en Facile, 8 en Moyen, 4 en Difficile. C'est le moment des tirs risqués comme les orbites, puisqu'une bille perdue ne coûte encore rien.",
        },
      ],
    },
    {
      heading: "6. Sachez où tombent les billes",
      blocks: [
        {
          type: "p",
          text: "Les billes se perdent au milieu, entre les flips, et dans les **couloirs extérieurs**, les passages extérieurs de chaque côté (celui de droite longe le couloir de lancement). Le milieu se défend avec les flips. Les couloirs extérieurs, non, sauf avec les **kickbacks** : une lampe allumée au pied d'un couloir extérieur renvoie la bille vers le haut une fois. Les orbites sont sûres au retour : une bille qui redescend une orbite roule le long d'un guide jusqu'au couloir intérieur, pas jusqu'au couloir extérieur.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [42, 700],
                  [42, 800],
                  [42, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [482, 700],
                  [482, 800],
                  [482, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [262, 800],
                  [262, 890],
                  [262, 975],
                ],
                bad: true,
              },
            ],
            labels: [
              "outlanes",
              "kickbacks",
              "drain",
            ],
          },
          alt: "Le bas de la table de flipper avec trois flèches orange : l'une descend le couloir extérieur gauche le long du mur de la caisse, une autre le couloir extérieur droit à côté du couloir de lancement, et la dernière tombe tout droit entre les flips dans le trou. Des étiquettes montrent le couloir extérieur droit, la lampe de son kickback et le trou.",
          caption: "Là où les billes se perdent. Un kickback allumé sauve une bille de son couloir extérieur.",
        },
        {
          type: "p",
          text: "Écrire **M-O-O-N** avec les quatre cibles de droite allume les deux kickbacks : en Moyen et Difficile, mieux vaut le faire tôt à chaque bille. En Facile, les kickbacks sont allumés dès le départ et se rallument tout seuls.",
        },
      ],
    },
    {
      heading: "7. Rentabilisez le multibille",
      blocks: [
        {
          type: "p",
          text: "Faites tomber les trois cibles tombantes pour allumer le blocage du Tourbillon, puis envoyez une bille dans le Tourbillon pour la bloquer. Faites-le trois fois et le multibille démarre avec le jackpot allumé. Envoyez la bille dans le Tourbillon pour le **jackpot** ; après chacun, réussissez une **orbite** ou un tir dans la **Baie des Roseaux** pour le rallumer, puis retournez au Tourbillon.",
        },
        {
          type: "p",
          text: "Avec trois billes qui rebondissent partout, on panique vite. Essayez ceci : **attrapez une bille** sur un flip et gardez-la là pendant que vous jouez les autres avec l'autre flip. Quand ça se calme, envoyez la bille attrapée où il faut. Les 12 secondes de bille sauvée au début du multibille rendent les premières pertes gratuites.",
        },
      ],
    },
    {
      heading: "8. Suivez les missions et enchaînez les combos",
      blocks: [
        {
          type: "p",
          text: "La barre au-dessus de la table affiche votre mission en cours, et chacune rapporte un bonus de 5 000 à 50 000. Les missions vous guident vers les tirs qui comptent, dans un ordre logique : d'abord les couloirs, puis la Baie des Roseaux, le Tourbillon, le couloir du phare, M-O-O-N et enfin le **Lac de minuit**, où chaque orbite et chaque tir dans la Baie des Roseaux ou le Tourbillon vaut 10 000 pendant 40 secondes. Les progrès ne sont pas perdus quand une bille tombe : continuez à avancer.",
        },
        {
          type: "p",
          text: "Les orbites, la Baie des Roseaux, le Tourbillon, M-O-O-N et la rangée de cibles tombantes comptent comme des **gros tirs**. Réussissez-en deux à moins de 4 secondes d'écart et vous marquez un combo de 500 × le nombre du combo, qui continue de grimper tant que la série dure. Le Tourbillon est un bon départ : il garde la bille un instant puis la renvoie vers le flip gauche, prête pour le tir suivant.",
        },
      ],
    },
  ],
  faq: [
    [
      "Comment progresser vite au flipper ?",
      "Levez seulement le flip vers lequel va la bille, apprenez à attraper la bille sur un flip levé, puis entraînez-vous sur un tir jusqu'à le réussir exprès. Ces trois habitudes rapportent plus que tout le reste.",
    ],
    [
      "Faut-il lever les deux flips en même temps ?",
      "En général, non. Lever les deux soulève le flip inutile et ouvre un trou où la bille peut filer. Levez seulement le côté où se trouve la bille.",
    ],
    [
      "Comment viser au flipper ?",
      "En choisissant l'endroit du flip où se trouve la bille quand vous frappez. Sur la table de GameLake, près de la base elle part presque tout droit vers le haut, près du bout elle traverse la table. Attrapez d'abord la bille, puis abaissez le flip et frappez au bon moment.",
    ],
    [
      "Qu'est-ce qu'un cradle au flipper ?",
      "Garder un flip levé pour que la bille s'arrête dans le coin entre le flip et le couloir intérieur. Cela met l'action en pause pour viser le tir suivant.",
    ],
    [
      "Peut-on secouer la table sur GameLake ?",
      "Non, ce jeu n'a ni secousse ni tilt : impossible de sauver ou de perdre une bille en bousculant la table. Le kickback et la bille sauvée jouent ce rôle.",
    ],
    [
      "Quel est un bon score de flipper sur GameLake ?",
      "Cela dépend du niveau. En Moyen, 10 000 donne une étoile, 50 000 deux étoiles et 150 000 trois étoiles. La table du jour utilise les objectifs du Moyen.",
    ],
  ],
  related: [
    "how-to-play-pinball",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
