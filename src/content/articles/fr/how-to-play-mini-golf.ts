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
  updated: "2026-11-15",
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
          diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
          alt: "Trou 2 du Parc des Haies, Porte du moulin, vu du dessus : une pelouse rayée coupée au milieu par une haie avec une porte de moulin rouge en son centre, des massifs de fleurs roses de chaque côté du trou et quelques butoirs. Le départ est en bas et le trou avec le drapeau rouge en haut. Une ligne pointillée vert citron va tout droit de la balle au départ, passe la porte et entre dans le trou.",
          caption:
            "Trou 2, Porte du moulin : départ en bas, trou en haut. Un putt droit avec la bonne force passe la porte pendant qu'elle est ouverte : trou en un.",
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
          text: "Sur GameLake, chaque par a été fixé par un vérificateur qui joue le trou avec la vraie physique du jeu : le par est le plus petit nombre de coups avec des putts qui marchent encore quand la visée ou la force sont un peu à côté, pas un coup de chance sur mille. Les 9 trous du Parc des Haies font par 29.",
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
          rows: [["Par", "3", "2", "4", "3", "3", "3", "4", "3", "4", "29"], ["Ana", "3", "2", "4", "3", "3", "2", "4", "3", "5", "29"], ["Ben", "4", "1", "4", "3", "4", "3", "5", "3", "4", "31"]],
          caption:
            "Une carte remplie pour le Parc des Haies. Ana gagne avec 29, pile le par, alors que Ben a fait un trou en un au trou 2.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 0, power: 95 }, { angle: 3, power: 90, tone: "bad" }] },
          alt: "Trou 3 des Mesas du Canyon, Arches jumelles, vu du dessus : un large green avec un grand nid-de-poule sombre au milieu, une passerelle en planches par-dessus, de petits nids-de-poule dans les coins et un tourniquet devant le trou à droite. Deux lignes pointillées partent du départ à gauche. La vert citron suit la passerelle et s'arrête de l'autre côté. L'orange part un peu plus haut, glisse du bord de la passerelle et finit dans le nid-de-poule, marquée d'un anneau orange.",
          caption:
            "Trou 3, Arches jumelles. Le putt vert citron reste sur la passerelle. Visé quelques degrés à côté, l'orange tombe dans le nid-de-poule, qui compte comme l'eau : le putt plus un coup de pénalité, rejoué depuis l'endroit où vous avez putté.",
        },
        {
          type: "ul",
          items: [
            "**Eau :** +1 coup, rejouez depuis l'endroit où vous avez tiré.",
            "**Limite de coups :** la plupart des parcours fixent un maximum par trou, souvent 6. Sur GameLake, Hops ramasse la balle après 8 coups en Facile, Moyen et au Quotidien, et après 6 en Difficile, et c'est ce nombre qui compte pour le trou.",
            "**Obstacles mobiles :** si un moulin, un tourniquet, une tondeuse ou une boule de neige pousse votre balle, il n'y a pas de pénalité. Vous jouez simplement d'où elle s'arrête.",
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
          text: "Le [Mini-golf](/fr/jeux/mini-golf/) de GameLake est en 3D et compte quatre parcours de 9 trous : le **Parc des Haies** (pelouses de jardin et labyrinthes de haies), **Ville Néon** (labyrinthes au-dessus d'une ville la nuit), les **Mesas du Canyon** (trous casse-tête en roche rouge qui descendent par marches) et le **Pic Gelé** (collines enneigées). Choisissez-en un sur la carte des parcours qui s'ouvre avant chaque partie (le bouton Menu la rouvre). Quand la balle tombe, la caméra glisse vers le trou suivant ; chaque trou s'ouvre sur une vue d'ensemble, puis la caméra descend jusqu'à votre balle. Les règles sont les mêmes : le moins de coups gagne, les nids-de-poule et les chutes coûtent un coup, et chaque trou a son par.",
        },
        {
          type: "ul",
          items: [
            "**Jouer :** tirez en arrière depuis votre balle, comme un lance-pierre. Plus vous tirez, plus le putt est fort ; lâchez pour jouer. Sur ordinateur, les flèches visent et règlent la force, et Espace tire.",
            "**Caméra :** glissez n'importe où ailleurs pour tourner la caméra, et pincez (ou utilisez la molette) pour zoomer. 🔭 regarde plus loin, vers le trou suivant, et ⟲ ramène la caméra sur votre balle.",
            "**Facile, Moyen et Difficile** se jouent sur les 9 trous. En Facile, des points montrent où la balle va rouler et les trous l'attirent de plus loin. En Facile et en Moyen, la couleur de la flèche indique la force (vert doux, jaune moyen, rouge à fond) ; en Difficile elle est blanche, les moulins et obstacles mobiles vont plus vite et la balle est ramassée après 6 coups au lieu de 8.",
            "**Quotidien :** six trous du Parc des Haies, les mêmes pour tout le monde chaque jour, pour comparer les scores.",
            "**Partie :** choisissez En ligne et partagez le lien pour jouer le même trou à 8 maximum en même temps sur n'importe quel parcours, avec un chrono à chaque trou (Hops prend les places libres), ou Partie contre Hops pour jouer la même chose hors ligne. Les balles se cognent et les caisses ? ajoutent des sabotages : Gel, Rafale, Brouillard, Échange, Boue et Mini trou.",
            "**Apprends-moi :** Hops prépare un putt avec la vraie physique, trace la ligne sur le parcours et l'explique. Les parties où Apprends-moi a aidé comptent comme entraînement.",
          ],
        },
        {
          type: "p",
          text: "Chaque parcours a ses pièges : labyrinthes de haies, portes de moulin, tondeuses et massifs de fleurs au Parc des Haies ; barres qui tournent, barres laser qui coulissent, accélérateurs et gelée lente à Ville Néon ; chutes d'une marche, tremplins, nids-de-poule, wagonnets et rochers qui dévalent aux Mesas du Canyon ; pentes, glace, congères, boules de neige qui roulent et bonshommes de neige qui marchent au Pic Gelé. Certains trous ont une **caisse ?** : passez dedans pour gagner un objet (votre sac en contient trois). La **Balle fantôme** traverse butoirs, moulins et obstacles mobiles pendant un putt, le **Trou aimant** attire la balle de plus loin, la **Balle collante** s'arrête plus tôt, et le **Mulligan** vous laisse rejouer votre dernier putt. Touchez un objet pour l'activer pour le putt suivant.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 180, power: 82 }] },
          alt: "Trou 6 des Mesas du Canyon, Saut de mesa, vu du dessus : un green coupé en deux par un canyon profond, avec une passerelle étroite en haut et un tremplin au milieu tourné vers l'autre rive. Le départ est à droite avec un accélérateur devant, le trou à gauche. Une ligne pointillée vert citron passe l'accélérateur et le tremplin, franchit le canyon en l'air et roule jusqu'au trou.",
          caption:
            "Trou 6, Saut de mesa. Plutôt que la passerelle étroite, un putt appuyé sur l'accélérateur et le tremplin survole le canyon et roule dans le trou.",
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
      "Le par est le nombre de coups dont un bon joueur devrait avoir besoin pour un trou, en général de 2 à 4 au mini-golf. Un sous le par est un birdie, un au-dessus un bogey. Sur le Parc des Haies de GameLake, les 9 trous font par 29.",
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
      "La plupart des parcours ont 18 trous, les plus petits 9. GameLake propose quatre parcours 3D de 9 trous (Parc des Haies, Ville Néon, Mesas du Canyon et Pic Gelé), et le Quotidien enchaîne six trous.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
