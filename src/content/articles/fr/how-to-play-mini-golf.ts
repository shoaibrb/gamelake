import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "regles-du-mini-golf",
  game: "minigolf",
  title: "Règles du mini-golf : comment jouer, le par et le score",
  seoTitle: "Règles du mini-golf : par et score | GameLake",
  description:
    "Les règles du mini-golf simplement : comment jouer, ce qu'est le par, comment compter les points, l'eau, la limite de coups, birdie, bogey et trou en un.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "Au mini-golf, il faut amener la balle du départ jusqu'au trou en un minimum de coups. Chaque trou a un **par**, le nombre de coups dont un bon joueur a besoin (souvent 2 ou 3). Comptez chaque coup, ajoutez **un coup de pénalité** si la balle tombe dans l'eau, et après tous les trous, **le total le plus bas gagne**.",
  sections: [
    {
      heading: "Les règles de base",
      blocks: [
        {
          type: "p",
          text: "Le mini-golf (ou golf miniature), c'est le golf réduit au putting. Chaque trou est une courte piste entourée d'une bordure, avec un départ à un bout, le trou à l'autre et des obstacles entre les deux : collines, butoirs, ponts, sable, eau et le fameux moulin.",
        },
        {
          type: "ol",
          items: [
            "Posez la balle sur le départ (le tapis de départ) et jouez-la vers le trou.",
            "Rejouez la balle là où elle s'arrête. Chaque putt compte pour un **coup**, même une toute petite touche.",
            "Continuez jusqu'à ce que la balle tombe dans le trou. Le trou est terminé.",
            "Notez vos coups pour ce trou, puis tout le monde passe au suivant.",
            "Après le dernier trou (souvent le 9e ou le 18e), additionnez les coups. **Le total le plus bas gagne**.",
          ],
        },
        {
          type: "p",
          text: "Les vrais parcours ajoutent quelques règles maison, qui changent d'un endroit à l'autre. Les plus courantes : attendez que la balle s'arrête avant de rejouer, le joueur le plus loin du trou joue en premier, une balle collée à la bordure peut être décalée d'une longueur de tête de club, et il y a un **nombre maximum de coups par trou** (souvent 6) pour qu'un trou difficile ne bloque pas tout le monde.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 3, shots: [{ angle: 90, power: 87 }] },
          alt: "Le trou 3 du parcours Lac aux Nénuphars vu du dessus : deux greens ronds bordés de crème, reliés par un étroit pont de planches au-dessus de l'eau bleue, avec une caisse ? orange sur le pont. Le départ est en bas et le trou au drapeau rouge en haut. Une ligne pointillée vert citron part tout droit de la balle sur le départ, traverse le pont et entre dans le trou.",
          caption:
            "Trou 3, Pont de planches : départ en bas, trou en haut. Un putt droit avec la bonne force traverse le pont (et la caisse ?) pour un trou en un.",
        },
      ],
    },
    {
      heading: "Que veut dire le par au mini-golf ?",
      blocks: [
        {
          type: "p",
          text: "Le **par** est le nombre de coups qu'un bon joueur devrait jouer sur un trou. Au mini-golf, c'est souvent 2 ou 3, avec de temps en temps un par 4 pour un trou long ou difficile. En additionnant les pars de tous les trous, on obtient le par du parcours.",
        },
        {
          type: "p",
          text: "On donne souvent son score par rapport au par : « E » (even, égalité) veut dire que vous l'avez égalé, « +3 » trois coups de plus, « −2 » deux de moins. Le golf a aussi un nom pour chaque résultat sur un trou :",
        },
        {
          type: "table",
          head: ["Nom", "Coups sur le trou", "Exemple sur un par 3"],
          rows: [
            ["Trou en un (ace)", "1", "1"],
            ["Eagle", "2 sous le par", "1"],
            ["Birdie", "1 sous le par", "2"],
            ["Par", "Pile le par", "3"],
            ["Bogey", "1 au-dessus du par", "4"],
            ["Double bogey", "2 au-dessus du par", "5"],
          ],
          caption:
            "Sur un par 3, un trou en un est aussi un eagle ; la plupart des joueurs disent simplement trou en un.",
        },
        {
          type: "p",
          text: "Sur GameLake, chaque par a été fixé par un programme qui joue le trou avec la vraie physique du jeu : le par est le plus petit nombre de coups avec des putts qui marchent encore quand la visée ou la force sont un peu à côté, pas un coup de chance sur mille. Les 9 premiers trous du Lac aux Nénuphars font par 19, les 18 trous par 42.",
        },
      ],
    },
    {
      heading: "Comment compter les points",
      blocks: [
        {
          type: "p",
          text: "Prenez une carte avec une ligne par joueur et une colonne par trou. Après chaque trou, notez le nombre de coups, pénalités comprises. À la fin, additionnez chaque ligne. Écrire le par de chaque trou en haut aide tout le monde à voir où il en est.",
        },
        {
          type: "table",
          head: ["Trou", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Total"],
          rows: [
            ["Par", "2", "2", "2", "3", "2", "2", "2", "2", "2", "19"],
            ["Ana", "2", "3", "1", "3", "2", "2", "2", "2", "3", "20"],
            ["Ben", "3", "2", "2", "4", "1", "3", "2", "2", "2", "21"],
          ],
          caption:
            "Une carte remplie pour les 9 premiers trous du Lac aux Nénuphars. Ana gagne avec 20, un au-dessus du par, malgré le trou en un de Ben au trou 5.",
        },
        {
          type: "p",
          text: "Dans le jeu, pas besoin de crayon : la barre au-dessus du parcours affiche le trou, son par, vos coups sur ce trou et votre total par rapport au par. À la fin de la partie, vous gagnez jusqu'à trois étoiles : trois si vous finissez au par ou en dessous.",
        },
      ],
    },
    {
      heading: "Pénalités : l'eau et la limite de coups",
      blocks: [
        {
          type: "p",
          text: "Si la balle tombe dans l'eau, vous **ajoutez un coup de pénalité** et rejouez depuis l'endroit où vous avez tiré (certains parcours vous laissent la reposer près de l'endroit où elle est tombée). Un plouf coûte donc deux coups en tout : le putt et la pénalité.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 9,
            shots: [
              { angle: 87, power: 88 },
              { angle: 84, power: 80, tone: "bad" },
            ],
          },
          alt: "Le trou 9 du Lac aux Nénuphars vu du dessus : un large green avec trois mares rondes et une caisse ? à gauche. Deux lignes pointillées partent du départ. La vert citron passe entre les mares jusqu'au trou en haut. L'orange part un peu plus à droite et finit dans la mare du milieu, marquée d'un anneau orange.",
          caption:
            "Trou 9, Mare aux nénuphars. Le putt vert passe entre les mares et tombe. Visé un poil plus à droite, l'orange finit dans l'eau : c'est le putt plus un coup de pénalité, à rejouer depuis le départ.",
        },
        {
          type: "ul",
          items: [
            "**Eau :** +1 coup, rejouez depuis l'endroit où vous avez tiré.",
            "**Limite de coups :** la plupart des parcours fixent un maximum par trou, souvent 6. Sur GameLake, Hops ramasse la balle après 8 coups en Facile, Moyen et au Quotidien, et après 6 en Difficile, et c'est ce nombre qui compte pour le trou.",
            "**Obstacles mobiles :** si une pale de moulin ou un tronc qui glisse renvoie votre balle, pas de pénalité. Vous la rejouez là où elle s'arrête.",
          ],
        },
      ],
    },
    {
      heading: "Le trou en un",
      blocks: [
        {
          type: "p",
          text: "Un trou en un (ou ace), c'est mettre la balle dans le trou dès le premier putt. Au mini-golf, c'est bien plus fréquent qu'au vrai golf, parce que les trous sont courts et que les bordures peuvent guider la balle. La vitesse compte autant que la visée : une balle qui arrive trop vite peut toucher le bord du trou et filer plus loin.",
        },
        {
          type: "p",
          text: "Certains parcours offrent un prix pour un trou en un au dernier trou. Sur GameLake, c'est le résultat qui rapporte le plus de points, et Hops fête ça avec vous.",
        },
      ],
    },
    {
      heading: "Le mini-golf sur GameLake",
      blocks: [
        {
          type: "p",
          text: "Le [Mini-golf](/fr/jeux/mini-golf/) de GameLake est un parcours en 3D appelé **Lac aux Nénuphars** : 18 trous à la suite au-dessus d'un lac, sur des greens, des ponts de bois et des pontons. Quand vous rentrez la balle, le trou suivant est juste là et la caméra glisse jusqu'à lui. Chaque nouveau trou commence par une vue d'ensemble, puis la caméra descend jusqu'à votre balle. Les règles sont les mêmes : le moins de coups gagne, l'eau coûte un coup et chaque trou a un par.",
        },
        {
          type: "ul",
          items: [
            "**Jouer :** tirez en arrière depuis votre balle, comme un lance-pierre. Plus vous tirez, plus le putt est fort ; lâchez pour jouer. Sur ordinateur, les flèches visent et règlent la force, et Espace tire.",
            "**Caméra :** glissez n'importe où ailleurs pour tourner la caméra, et pincez (ou utilisez la molette) pour zoomer. 🔭 regarde plus loin, vers le trou suivant, et ⟲ ramène la caméra sur votre balle.",
            "**Facile**, ce sont les 9 premiers trous (1 à 9), et à la fin vous pouvez continuer avec les trous 10 à 18. **Moyen**, les 18 trous. **Difficile**, les 18 trous, et la balle est ramassée après 6 coups au lieu de 8. En Facile, des points montrent aussi où la balle va rouler et les trous l'attirent de plus loin. En Facile et Moyen, la couleur de la flèche indique la force (vert pour un petit coup, jaune moyen, rouge à fond) ; en Difficile elle est blanche, et les moulins et rondins vont plus vite.",
            "**Quotidien :** six trous à la suite du parcours, les mêmes pour tout le monde chaque jour, pour comparer les scores.",
            "**Fête :** choisissez En ligne et partagez le lien pour jouer le même trou avec jusqu'à 8 joueurs à la fois, avec un temps par trou (Hops prend les places libres), ou Fête avec Hops pour le même jeu hors ligne. Les balles se cognent et les boîtes ? ajoutent des coups bas : Gel, Rafale, Brouillard et Échange.",
            "**Apprends-moi :** Hops prépare un putt avec la vraie physique, trace la ligne sur le parcours et l'explique. Les parties où Apprends-moi a aidé comptent comme entraînement.",
          ],
        },
        {
          type: "p",
          text: "Les trous amènent une idée à la fois : d'abord des ponts et des virages, puis des butoirs, des collines, du sable, un moulin, un tronc creux, des mares, des accélérateurs qui font monter la balle, deux moulins décalés, des planches mouillées qui glissent et des troncs qui coulissent. Certains trous ont une **caisse ?** : passez dedans pour gagner un objet (votre sac en contient trois). La **Balle fantôme** traverse butoirs, moulins et troncs pendant un putt, le **Trou aimant** attire la balle de plus loin, la **Balle collante** ignore les pentes et s'arrête plus vite, et le **Mulligan** vous laisse rejouer votre dernier putt. Touchez un objet pour l'activer pour le putt suivant.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 8, shots: [{ angle: 104, power: 85 }] },
          alt: "Le trou 8 du Lac aux Nénuphars vu du dessus : un green en U avec de l'eau au milieu, le départ en bas de la branche gauche et le trou en bas de la branche droite. Une courte piste à gauche se termine par l'entrée sombre d'un tronc creux. Une ligne pointillée vert citron va du départ au tronc, un arc pointillé montre le passage à l'intérieur, et la balle ressort par le tronc de sortie sur la branche droite, puis roule jusqu'à un anneau vert juste au-dessus du trou.",
          caption:
            "Trou 8, Tunnel du tronc. Au lieu de faire tout le tour du U, un putt à pleine puissance dans le tronc creux de gauche fait ressortir la balle de l'autre côté, à une petite touche du trou.",
        },
        {
          type: "p",
          text: "Prêt à baisser votre score ? Lisez nos [astuces de mini-golf](/fr/guides/astuces-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quelles sont les règles de base du mini-golf ?",
      "Amenez la balle du départ jusqu'au trou en un minimum de coups, en la rejouant toujours là où elle s'arrête. Chaque putt compte, l'eau ajoute un coup de pénalité, et après tous les trous, le total le plus bas gagne.",
    ],
    [
      "Qu'est-ce que le par au mini-golf ?",
      "Le par est le nombre de coups dont un bon joueur devrait avoir besoin sur un trou, souvent 2 ou 3 au mini-golf. Un coup sous le par, c'est un birdie ; un au-dessus, un bogey. Sur le Lac aux Nénuphars de GameLake, les 9 premiers trous font par 19 et les 18 trous par 42.",
    ],
    [
      "Y a-t-il un nombre maximum de coups au mini-golf ?",
      "La plupart des parcours en fixent un, souvent 6 coups par trou, pour que les trous lents ne retardent pas le groupe. Sur GameLake, la balle est ramassée après 8 coups en Facile, Moyen et au Quotidien, et après 6 en Difficile.",
    ],
    [
      "Que se passe-t-il si la balle tombe dans l'eau au mini-golf ?",
      "Vous ajoutez un coup de pénalité et rejouez depuis l'endroit où vous avez tiré : le plouf coûte donc deux coups en tout.",
    ],
    [
      "Qu'est-ce qu'un bon score au mini-golf ?",
      "Finir au par du parcours ou tout près, c'est une très bonne partie. Pour la plupart des joueurs occasionnels, quelques coups au-dessus du par, c'est normal, et un seul trou en un suffit à rendre une partie réussie. Sur GameLake, finir au par ou en dessous rapporte trois étoiles.",
    ],
    [
      "Combien de trous a un parcours de mini-golf ?",
      "La plupart des parcours ont 18 trous, les plus petits 9. Le Lac aux Nénuphars de GameLake en a 18 : Facile joue les 9 premiers, Moyen et Difficile les 18, et le Quotidien, c'est six trous à la suite.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
