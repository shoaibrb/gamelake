import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "astuces-flipper",
  game: "pinball",
  title: "Astuces de flipper : comment progresser au flipper",
  seoTitle: "Astuces de flipper : comment progresser | GameLake",
  description: "Astuces de flipper qui paient vite : un flip à la fois, attrapez la bille, visez avec le flip, montez vite le multiplicateur et réussissez le multibille.",
  published: "2026-11-01",
  updated: "2026-11-06",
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
              { x: 163, y: 878 },
            ],
            shots: [
              {
                pts: [
                  [74, 690],
                  [74, 790],
                  [118, 845],
                  [150, 868],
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
            "**Près de la base** (près de l'axe) : presque tout droit vers le haut, dans les trois cibles tombantes.",
            "**Au milieu :** vers le haut et la droite, dans la rampe du phare.",
            "**Près du bout :** plus à plat et en travers de la table, elle remonte le côté droit et fait la boucle par le haut.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 191, y: 896 },
              { x: 214, y: 912 },
              { x: 226, y: 920 },
            ],
            shots: [
              {
                pts: [
                  [196, 878],
                  [227, 775],
                  [258, 650],
                ],
              },
              {
                pts: [
                  [222, 892],
                  [306, 700],
                  [376, 506],
                ],
              },
              {
                pts: [
                  [240, 902],
                  [350, 741],
                  [474, 578],
                  [480, 420],
                ],
              },
            ],
            labels: [
              "drops",
              "ramps",
              "orbits",
            ],
          },
          alt: "La table de flipper entière avec trois billes sur le flip gauche au repos : près de l'axe, au milieu et près du bout. De la bille près de l'axe, une flèche vert citron monte presque tout droit vers les cibles tombantes ; de celle du milieu, une flèche part en haut à droite dans la rampe du phare ; de celle du bout, une flèche plus à plat traverse la table et remonte le côté droit vers la boucle.",
          caption: "Trois tirs du flip gauche, tracés avec la physique même du jeu.",
        },
        {
          type: "p",
          text: "Le flip droit fonctionne de la même façon : près de sa base, il envoie la bille vers le Tourbillon et les bumpers, et depuis le milieu il alimente la **rampe de la Baie des Roseaux**. Comme une bille attrapée roule de la base vers le bout quand vous abaissez le flip, flipper **plus tôt** donne le tir droit et flipper **plus tard** le tir en travers. Apprenez le timing des deux rampes et les missions viendront bien plus vite.",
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
          text: "Juste après le lancement, la **bille sauvée** est active (la lumière entre les flips clignote) : 15 secondes en Facile, 8 en Moyen, 4 en Difficile. C'est le moment des tirs risqués comme la boucle et les rampes, puisqu'une bille perdue ne coûte encore rien.",
        },
      ],
    },
    {
      heading: "6. Sachez où tombent les billes",
      blocks: [
        {
          type: "p",
          text: "Les billes se perdent à deux endroits : au milieu, entre les flips, et dans le **couloir extérieur** droit, entre le slingshot droit et le couloir de lancement. Le milieu se défend avec les flips. Le couloir extérieur, non, sauf avec le **kickback** : la flèche allumée au pied du couloir renvoie la bille vers le haut une fois. Le côté gauche est sûr : la Baie des Roseaux se vide toujours dans le couloir intérieur gauche.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [478, 690],
                  [478, 800],
                  [478, 890],
                ],
                bad: true,
              },
              {
                pts: [
                  [259, 800],
                  [259, 890],
                  [259, 975],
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
          alt: "Le bas de la table de flipper avec deux flèches orange : l'une descend le couloir extérieur droit à côté du couloir de lancement, l'autre tombe tout droit entre les flips dans le trou. Des étiquettes montrent le couloir extérieur, la flèche du kickback et le trou.",
          caption: "Les deux façons de perdre une bille. Un kickback allumé sauve une bille du couloir extérieur.",
        },
        {
          type: "p",
          text: "Écrire **M-O-O-N** avec les quatre cibles de droite allume le kickback : en Moyen et Difficile, mieux vaut le faire tôt à chaque bille. En Facile, le kickback est allumé dès le départ et se rallume tout seul.",
        },
      ],
    },
    {
      heading: "7. Rentabilisez le multibille",
      blocks: [
        {
          type: "p",
          text: "Faites tomber les trois cibles tombantes pour ouvrir le Tourbillon et bloquez-y une bille. Faites-le trois fois et le multibille démarre avec le jackpot allumé. Envoyez la bille dans le Tourbillon pour le **jackpot** ; après chacun, réussissez une **rampe** ou la **boucle** pour le rallumer, puis retournez au Tourbillon.",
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
          text: "La barre au-dessus de la table affiche votre mission en cours, et chacune rapporte un bonus de 5 000 à 50 000. Les missions vous guident vers les tirs qui comptent, dans un ordre logique : d'abord les couloirs, puis la Baie des Roseaux, le Tourbillon, le phare, M-O-O-N et enfin le **Lac de minuit**, où chaque rampe, boucle ou tir dans le Tourbillon vaut 10 000 pendant 40 secondes. Les progrès ne sont pas perdus quand une bille tombe : continuez à avancer.",
        },
        {
          type: "p",
          text: "Les rampes, la boucle, le Tourbillon, M-O-O-N et la rangée de cibles tombantes comptent comme des **gros tirs**. Réussissez-en deux à moins de 4 secondes d'écart et vous marquez un combo de 500 × le nombre du combo, qui continue de grimper tant que la série dure. La rampe du phare est un bon départ : elle redescend la bille sur le flip droit, prête pour le tir suivant.",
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
