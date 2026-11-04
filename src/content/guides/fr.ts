import type { GuideSet } from "./types";

const fr: GuideSet = {
  labels: { howToPlay: "Comment jouer", tips: "Astuces pour gagner", faq: "Questions fréquentes", controls: "Commandes", modes: "Modes de jeu" },
  games: {
    wordguess: {
      intro:
        "Jouez gratuitement à Mot mystère : trouvez le mot caché de 5 lettres en 6 essais, avec des indices de couleur après chaque proposition. Un nouveau mot du jour chaque jour, et des parties d'entraînement à volonté.",
      howTo: [
        "Tapez un vrai mot de 5 lettres avec le clavier à l'écran (ou celui de l'ordinateur) et appuyez sur Valider.",
        "Chaque case change de couleur : orange signifie que la lettre est bien placée, turquoise (avec un petit point) qu'elle est dans le mot mais ailleurs, et foncé qu'elle n'y est pas.",
        "Servez-vous de ces indices pour la proposition suivante. Vous avez 6 essais pour trouver le mot.",
        "Les accents ne comptent pas : on écrit ARBRE, ECOLE ou FORET sans accent.",
        "Le mot du jour est le même pour tous et change chaque jour. Facile, Moyen et Difficile sont des parties d'entraînement à rejouer autant que vous voulez. En Difficile, il faut réutiliser tous les indices trouvés.",
      ],
      tips: [
        "Commencez par un mot de cinq lettres différentes et fréquentes, comme TAIRE, CARTE ou LITRE.",
        "Au deuxième essai, testez de nouvelles lettres au lieu de reprendre celles qui sont sorties foncées.",
        "Les lettres E, R, A et I reviennent très souvent (le E est dans près de trois mots sur quatre) : découvrez-les tôt.",
        "Bloqué ? Touchez Apprends-moi (Facile et Moyen) : Hops explique ce que vous savez et propose un mot qui respecte tous les indices.",
      ],
      faq: [
        ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Quand le mot du jour change-t-il ?", "À minuit, heure locale. Tous les joueurs en français ont le même mot : comparez vos résultats avec le bouton Partager."],
        ["Que veulent dire les couleurs ?", "Orange : bonne lettre, bonne place. Turquoise avec un point : la lettre est dans le mot mais ailleurs. Foncé : la lettre n'est pas dans le mot."],
        ["Faut-il taper les accents ?", "Non. Les accents et la cédille sont ignorés : tapez simplement les lettres."],
        ["Peut-on jouer plus d'un mot par jour ?", "Oui. Le mot du jour ne change qu'une fois par jour, mais Facile, Moyen et Difficile vous donnent un nouveau mot d'entraînement quand vous voulez."],
      ],
    },
    battleship: {
      intro:
        "Jouez à la Bataille navale gratuitement en ligne contre Hops la grenouille : cachez vos bateaux en bois sur le lac, puis tirez chacun votre tour jusqu'à ce qu'une flotte soit coulée. Le grand classique du jeu de devinette naval, pensé pour le mobile. Vous pouvez aussi jouer à la bataille navale en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Hops et vous cachez chacun cinq bateaux sur un lac de 10×10, de 5, 4, 3, 3 et 2 cases. Les bateaux ne se touchent jamais.",
        "Appuyez sur Mélanger les bateaux jusqu'à ce que la disposition vous plaise, puis sur Lancer la bataille.",
        "Touchez une case du lac de Hops pour tirer. Un marqueur orange signale un bateau touché, un anneau blanc un tir dans l'eau.",
        "Si vous touchez un bateau (ou le coulez), vous rejouez. Après un tir dans l'eau, c'est au tour de Hops de tirer sur votre lac.",
        "Coulez tous les bateaux de Hops avant qu'il ne coule les vôtres pour gagner. Les modes Facile, Moyen et Difficile déterminent l'habileté avec laquelle Hops vise.",
      ],
      tips: [
        "Commencez par un motif en damier : chaque bateau fait au moins deux cases, il suffit donc de viser une case sur deux pour tous les trouver.",
        "Après un bateau touché, visez les quatre cases autour, puis suivez la ligne dès que vous obtenez une deuxième touche.",
        "Comme les bateaux ne se touchent jamais, toutes les cases autour d'un bateau coulé sont vides. Ne gaspillez pas de tirs à cet endroit.",
        "En fin de partie, réfléchissez à l'endroit où le plus grand bateau encore à flot pourrait tenir, et visez là.",
        "Pour jouer en ligne avec un ami, ouvrez l'onglet En ligne, choisissez Jouer avec un ami et envoyez-lui le lien. La partie commence dès qu'il l'ouvre : vous placez vos bateaux en même temps et touchez Prêt !, puis chaque tir a un chrono de 30 secondes. Avec Partie rapide, vous affrontez la prochaine personne qui cherche un adversaire ; si personne n'arrive en 20 secondes, Hops prend la place.",
      ],
      faq: [
        ["La Bataille navale est-elle gratuite ?", "Oui. Jouez gratuitement dans votre navigateur sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Hops est-il fort ?", "En Facile, Hops tire au hasard mais achève les bateaux qu'il touche. En Moyen, il chasse vos bateaux selon un schéma. En Difficile, il calcule les cases où vos bateaux ont le plus de chances de se trouver."],
        ["Est-ce le jeu classique où l'on coule des navires ?", "Oui. C'est le grand classique du jeu de devinette naval, joué ici sur un lac paisible avec des bateaux-jouets."],
        ["Peut-on jouer à la bataille navale en ligne avec un ami ?", "Oui. Choisissez En ligne puis Jouer avec un ami, et envoyez le lien par SMS ou messagerie. Votre ami le touche et la partie commence sur son téléphone ou son ordinateur. Partie rapide vous trouve un adversaire au hasard, et vos victoires contre de vraies personnes entrent au classement En ligne."],
        ["Faut-il un compte pour jouer en ligne ?", "Non. C'est gratuit et sans inscription : GameLake donne automatiquement un pseudo d'invité à chaque joueur. Pas de chat libre, seulement quelques émojis sympathiques. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil."],
      ],
    },
    "2048": {
      intro:
        "Jouez à 2048 gratuitement en ligne, sans téléchargement : faites glisser les tuiles, fusionnez les nombres identiques et grimpez jusqu'à la tuile dorée 2048. Simple à apprendre, difficile à lâcher, et pensé pour jouer du bout du doigt sur mobile.",
      howTo: [
        "Faites glisser vers le haut, le bas, la gauche ou la droite (ou utilisez les flèches du clavier) : toutes les tuiles du plateau se déplacent aussi loin que possible.",
        "Quand deux tuiles portant le même nombre se rencontrent, elles fusionnent en une seule tuile qui vaut le double : 2 et 2 donnent 4, 4 et 4 donnent 8, et ainsi de suite.",
        "Après chaque coup, un nouveau 2 (ou parfois un 4) apparaît sur une case vide.",
        "Atteignez la tuile 2048 pour gagner, puis appuyez sur Continuer si vous voulez viser un score plus élevé. La partie s'arrête quand le plateau est plein et qu'aucune fusion n'est possible.",
        "Le mode Facile utilise un plateau plus spacieux de 5×5, le mode Moyen le classique 4×4 ; dans les deux, le bouton Annuler permet d'annuler votre dernier coup. Les modes Difficile et Quotidien se jouent en 4×4, sans annulation.",
      ],
      tips: [
        "Choisissez un coin et gardez-y votre plus grosse tuile. Dans les bonnes parties, tout se construit vers ce coin.",
        "Jouez surtout dans deux directions (par exemple vers le bas et vers la gauche), et n'utilisez une troisième que si vous n'avez pas le choix.",
        "Gardez la rangée voisine de votre grosse tuile pleine et bien ordonnée, pour que les fusions s'enchaînent en cascade vers le coin.",
        "Ne courez pas après les petites fusions au milieu du plateau : elles éparpillent vos tuiles et prennent de la place.",
      ],
      faq: [
        ["Peut-on jouer à 2048 gratuitement ?", "Oui. Jouez à 2048 gratuitement dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."],
        ["Que se passe-t-il quand j'atteins 2048 ?", "Vous avez gagné ! Vous pouvez continuer pour viser 4096 et au-delà, et faire grimper votre score."],
        ["Existe-t-il un 2048 du jour ?", "Oui. En mode Quotidien, tout le monde reçoit les mêmes nouvelles tuiles aux mêmes endroits : le classement du jour est donc une course équitable."],
        ["Puis-je annuler un coup ?", "En Facile et en Moyen, vous pouvez annuler votre dernier coup. Les modes Difficile et Quotidien ne permettent pas d'annuler."],
      ],
    },
    nonograms: {
      intro:
        "Jouez gratuitement au logimage (aussi appelé nonogramme) en ligne : servez-vous des nombres pour trouver les cases à noircir et révélez un dessin caché, d'une petite grenouille à un phare. Chaque grille se résout par la logique seule, sans deviner, en Facile, Moyen, Difficile et avec un dessin du jour.",
      howTo: [
        "Les nombres à côté de chaque ligne et au-dessus de chaque colonne donnent les blocs de cases remplies de cette ligne, dans l'ordre. « 3 1 » signifie un bloc de 3, au moins une case vide, puis un bloc de 1.",
        "Touchez une case pour la remplir, ou glissez le long d'une ligne ou d'une colonne pour en remplir plusieurs.",
        "Passez en ✕ (ou appuyez longuement) pour marquer les cases que vous savez vides.",
        "Quand toutes les lignes et colonnes respectent leurs nombres, le dessin apparaît en couleur.",
        "Facile (5×5 à 8×8) et Moyen (10×10) signalent les erreurs tout de suite ; Moyen et le défi du jour donnent trois vies. Difficile (15×15) ne vérifie rien avant que le dessin soit juste.",
      ],
      tips: [
        "Commencez par les grands nombres. Sur une ligne de 10, un 7 couvre toujours les 4 cases du milieu : comptez depuis les deux bords et remplissez la partie commune.",
        "Repérez les lignes pleines : sur 10 cases, « 4 5 » plus un espace font 10, donc toute la ligne est connue.",
        "Quand tous les blocs d'une ligne sont tracés, barrez le reste. La ✕ auto le fait pour vous.",
        "Barrez les cases qu'aucun bloc ne peut atteindre, ainsi que les cases de part et d'autre d'un bloc déjà complet.",
        "Alternez lignes et colonnes : chaque case remplie ou barrée donne des indices dans l'autre sens.",
        "Bloqué ? Touchez Apprends-moi : Hops montre la prochaine case et l'astuce pour la trouver.",
      ],
      faq: [
        ["Qu'est-ce qu'un logimage ?", "Un logimage, ou nonogramme, est un casse-tête logique en image. Les nombres de chaque ligne et colonne indiquent combien de cases à la suite sont remplies, et en les résolvant on fait apparaître un dessin en pixels. On l'appelle aussi hanjie ou picross."],
        ["Comment résoudre un logimage ?", "Commencez par les plus grands nombres et remplissez les cases que le bloc couvre quelle que soit sa position. Barrez celles qui ne peuvent pas être remplies, puis alternez lignes et colonnes avec ce que vous avez trouvé."],
        ["Faut-il deviner ?", "Non. Chaque logimage de GameLake a été vérifié par un programme : il n'a qu'une seule solution, que l'on trouve ligne après ligne sans jamais deviner."],
        ["Que veut dire un 0 ?", "Que la ligne ne contient aucune case remplie : vous pouvez toutes les barrer."],
        ["Les logimages sont-ils gratuits ?", "Oui. Jouez gratuitement dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans téléchargement ni compte. Un nouveau dessin du jour vous attend chaque jour."],
      ],
    },
    blockpuzzle: {
      intro:
        "Jouez gratuitement à Block Puzzle, le jeu de blocs : glissez des blocs en bois sur une mare de 9×9, remplissez lignes, colonnes et carrés 3×3 pour les effacer et enchaînez les combos pour un gros score. Sans téléchargement, pensé pour le mobile, avec un défi du jour.",
      howTo: [
        "Vous recevez trois pièces à la fois. Faites-en glisser une sur la grille et lâchez-la là où l'ombre montre qu'elle tombera.",
        "Remplissez une ligne entière, une colonne entière ou l'un des neuf carrés 3×3 : ces blocs s'effacent et libèrent de la place.",
        "Effacez plusieurs lignes avec une seule pièce pour un combo, et continuez d'effacer coup après coup pour une série.",
        "Quand les trois pièces sont posées, trois nouvelles arrivent. Les pièces ne tournent pas.",
        "La partie se termine quand aucune pièce ne rentre. Facile donne des pièces plus petites et une annulation ; Difficile donne des formes plus biscornues. Le défi du jour donne les mêmes pièces à tout le monde.",
      ],
      tips: [
        "Gardez le milieu de la grille libre : les grandes pièces, comme la barre de 5 ou le grand coin, ont besoin de place.",
        "Avant de jouer, regardez les trois pièces et posez d'abord la plus grande tant qu'elle rentre.",
        "Construisez le long des bords et dans les coins, et évitez les trous isolés qu'un seul petit bloc pourrait combler.",
        "Préparez deux lignes qui s'effacent ensemble pour un combo plutôt que de les effacer une par une.",
        "Vous hésitez ? Touchez Apprends-moi et Hops vous montre un bon endroit en expliquant pourquoi.",
      ],
      faq: [
        ["Block Puzzle est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."],
        ["Comment marque-t-on des points ?", "Chaque bloc posé rapporte un point. Effacer une ligne rapporte 20, deux d'un coup 50, trois d'un coup 90, et une série de coups qui effacent multiplie vos points jusqu'à quatre fois."],
        ["Quand la partie se termine-t-elle ?", "Quand aucune des trois pièces ne rentre sur la grille. Garder de la place pour les grandes pièces est la clé des longues parties."],
        ["Peut-on tourner les pièces ?", "Non. Comme dans le jeu de blocs classique, les pièces gardent leur forme : il faut prévoir où chacune ira."],
        ["Y a-t-il un Block Puzzle du jour ?", "Oui. Dans le défi du jour, tout le monde reçoit les mêmes pièces dans le même ordre, pour comparer les scores. Atteignez l'objectif pour garder votre série."],
      ],
    },
    mahjong: {
      intro:
        "Jouez au mahjong gratuit en ligne, sans téléchargement : le grand classique du Mahjong Solitaire, revisité par GameLake avec des tuiles lotus, nénuphar et carpe koï sur un lac au clair de lune. Chaque plateau est conçu pour pouvoir être entièrement vidé.",
      howTo: [
        "Videz le plateau en associant des paires de tuiles identiques.",
        "Vous ne pouvez prendre qu'une tuile libre : rien ne doit la recouvrir, et son côté gauche ou son côté droit doit être dégagé.",
        "Touchez une tuile libre, puis sa jumelle, et les deux disparaissent. N'importe quelle fleur s'associe à n'importe quelle autre fleur, et n'importe quelle saison à n'importe quelle saison.",
        "Le mode Facile compte 72 tuiles et assombrit celles que vous ne pouvez pas encore prendre. Le mode Moyen en compte 108 et le mode Difficile 144, sans assombrissement.",
        "Plus aucune paire possible ? Le bouton Mélanger redistribue les tuiles restantes sur un plateau qu'il est toujours possible de terminer.",
      ],
      tips: [
        "Commencez par le haut et par les longues rangées : les tuiles du milieu d'une rangée restent bloquées le plus longtemps.",
        "Si trois ou quatre tuiles identiques sont libres, réfléchissez avant de choisir : prenez la paire qui libère le plus de nouvelles tuiles.",
        "Ne vous précipitez pas sur les paires faciles des bords si elles ne bloquent rien.",
        "Enchaînez les paires rapidement pour déclencher un combo et gagner des points en plus.",
      ],
      faq: [
        ["Tous les plateaux de Mahjong peuvent-ils être vidés ?", "Oui. Chaque plateau est créé en jouant une partie complète à l'envers : il existe donc toujours une solution. Mélanger les tuiles n'y change rien."],
        ["Quelles tuiles puis-je associer ?", "Des tuiles identiques, par exemple deux 5 lotus. Les quatre fleurs s'associent toutes entre elles, tout comme les quatre saisons."],
        ["Ce jeu de Mahjong est-il gratuit ?", "Oui. Jouez au mahjong gratuit dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."],
        ["Existe-t-il un mahjong du jour ?", "Oui. Le plateau Quotidien est le même pour tout le monde ce jour-là et possède son propre classement."],
      ],
    },
    solitaire: {
      intro:
        "Jouez au solitaire gratuitement en ligne : le Klondike classique, pensé pour le téléphone comme pour l'ordinateur. Chaque donne de GameLake a été vérifiée par un solveur, donc toutes les parties que vous lancez peuvent être gagnées.",
      howTo: [
        "Placez les 52 cartes sur les quatre fondations en haut, en montant chaque couleur de l'As au Roi.",
        "Sur les sept colonnes, descendez en alternant rouge et noir : un 9 rouge se pose sur un 10 noir. Vous pouvez déplacer d'un coup toute une suite de cartes visibles.",
        "Seul un Roi (ou une suite qui commence par un Roi) peut occuper une colonne vide.",
        "Touchez la pioche pour retourner des cartes. En Facile et en Quotidien, on pioche une carte à la fois ; en Moyen et en Difficile, trois.",
        "Touchez une carte pour l'envoyer automatiquement au meilleur endroit, ou faites-la glisser où vous voulez. Annuler est toujours disponible, et avec Apprends-moi, Hops montre un bon coup et explique pourquoi.",
      ],
      tips: [
        "Retournez les cartes cachées dès que possible : ce sont elles qui bloquent le plus souvent une partie.",
        "Ne videz pas une colonne si vous n'avez pas de Roi prêt à s'y installer.",
        "Quand vous avez le choix, jouez les cartes des colonnes avant de piocher.",
        "N'envoyez pas trop vite les petites cartes sur les fondations si elles vous servent encore à accueillir une suite de l'autre couleur.",
      ],
      faq: [
        ["Toutes les parties de solitaire peuvent-elles être gagnées ?", "Sur GameLake, oui. Chaque donne a été résolue par ordinateur avant de vous être proposée : il existe donc toujours un moyen de gagner."],
        ["Quelle différence entre piocher 1 carte et piocher 3 cartes ?", "En pioche 1, vous retournez une seule carte à la fois, c'est plus facile. En pioche 3, vous en retournez trois et seule celle du dessus est jouable, ce qui demande plus d'anticipation."],
        ["Le solitaire est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."],
        ["Existe-t-il un solitaire du jour ?", "Oui. La donne Quotidien est la même pour tout le monde ce jour-là et possède son propre classement."],
      ],
    },
    spider: {
      intro:
        "Jouez au Spider Solitaire gratuitement, à 1, 2 ou 4 couleurs. Deux jeux de cartes, dix colonnes et le petit plaisir de voir chaque suite complète quitter la table.",
      howTo: [
        "Videz la table en formant huit suites complètes du Roi à l'As, chacune dans une seule couleur.",
        "Vous pouvez poser n'importe quelle carte sur une carte de rang immédiatement supérieur, quelle que soit sa couleur. Mais seules les suites d'une même couleur se déplacent ensemble.",
        "Dès qu'une suite complète du Roi à l'As d'une même couleur est formée, elle quitte automatiquement la table.",
        "Touchez la pioche pour distribuer une nouvelle carte sur chaque colonne. Impossible de distribuer tant qu'une colonne est vide.",
        "Le niveau Facile se joue à 1 couleur, Moyen à 2 couleurs et Difficile aux 4 couleurs. Le Quotidien se joue à 2 couleurs.",
      ],
      tips: [
        "Construisez dans la même couleur chaque fois que possible : une suite de couleurs mélangées ne peut pas être déplacée d'un bloc.",
        "Les colonnes vides valent de l'or. Servez-vous-en pour démêler vos suites plutôt que de les remplir tout de suite.",
        "Retournez les cartes cachées avant de distribuer une nouvelle rangée, car chaque distribution recouvre les colonnes.",
        "À 2 et 4 couleurs, le bouton Annuler est votre allié : tentez une piste, et revenez en arrière si elle ne mène nulle part.",
      ],
      faq: [
        ["Avec combien de couleurs jouer ?", "Commencez à 1 couleur (Facile) pour apprendre, passez à 2 couleurs (Moyen), puis essayez les 4 couleurs (Difficile) quand vous voulez un vrai défi."],
        ["Pourquoi ne puis-je pas distribuer de nouvelles cartes ?", "Chaque colonne doit contenir au moins une carte avant de distribuer une nouvelle rangée. Déplacez d'abord une carte dans la colonne vide."],
        ["Le Spider Solitaire est-il gratuit ?", "Oui, il se joue gratuitement dans votre navigateur, sur tous vos appareils, sans téléchargement."],
      ],
    },
    freecell: {
      intro:
        "Jouez au FreeCell gratuitement en ligne avec les donnes numérotées classiques. Toutes les cartes sont visibles dès le départ : tout se joue sur la stratégie, et presque toutes les donnes ont une solution.",
      howTo: [
        "Placez toutes les cartes sur les quatre fondations, en montant chaque couleur de l'As au Roi.",
        "Dans les huit colonnes, descendez en alternant rouge et noir, par exemple un 7 noir sur un 8 rouge.",
        "Utilisez les quatre cellules libres en haut pour mettre des cartes de côté, une par cellule, pendant que vous réorganisez le jeu.",
        "Vous pouvez déplacer plusieurs cartes d'un coup si vous avez assez de cellules libres et de colonnes vides pour le faire carte par carte.",
        "Touchez une carte pour l'envoyer au meilleur endroit, ou faites-la glisser. Les cartes dont vous n'avez plus besoin partent toutes seules sur les fondations.",
      ],
      tips: [
        "Les cellules libres se remplissent vite. Ne les utilisez que lorsqu'un coup vous rapproche clairement de la libération d'un As ou d'une petite carte.",
        "Une colonne vide vaut plus qu'une cellule libre : elle permet de déplacer des suites plus longues.",
        "Commencez par libérer les As et les 2 : ce sont les petites cartes enfouies qui bloquent la plupart des parties.",
        "Réfléchissez quelques coups à l'avance avant de vous lancer. Toutes les cartes sont visibles, il n'y a donc aucune surprise.",
      ],
      faq: [
        ["Toutes les parties de FreeCell peuvent-elles être gagnées ?", "Presque. Parmi les donnes numérotées classiques, une seule (la n° 11982) est réputée impossible à résoudre, et elle n'est pas utilisée ici."],
        ["À quoi correspondent les numéros de donne ?", "Ce sont les numéros de donne classiques du FreeCell : vous pouvez ainsi jouer exactement la même partie que vos amis et comparer vos résultats."],
        ["Le FreeCell est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur, sur téléphone ou ordinateur, sans téléchargement."],
      ],
    },
    minesweeper: {
      intro:
        "Le démineur classique, repensé pour le mobile : dégagez le lac sans réveiller les poissons-globes cachés sous les nénuphars. Chaque grille se résout uniquement par la logique, vous n'aurez jamais à deviner.",
      howTo: [
        "Touchez un nénuphar pour creuser. Le premier coup est toujours sans danger et dégage souvent une grande étendue d'eau.",
        "Un chiffre indique combien de poissons-globes touchent cette case, diagonales comprises.",
        "Quand vous êtes sûr qu'un nénuphar cache un poisson-globe, faites un appui long dessus (ou passez en mode Drapeau) pour le marquer.",
        "Ouvrez tous les nénuphars sans danger pour dégager le lac. Si vous touchez un poisson-globe, la partie est perdue.",
        "Choisissez Facile (9×9, 10 poissons-globes), Moyen (14×10, 21) ou Difficile (18×12, 36), ou jouez la grille du jour, la même pour tout le monde.",
      ],
      tips: [
        "Partez des bords des zones dégagées : un 1 qui ne touche qu'un seul nénuphar fermé signifie que ce nénuphar cache un poisson-globe.",
        "Si un chiffre a déjà tous ses poissons-globes marqués d'un drapeau, toutes les autres cases autour de lui sont sûres.",
        "Repérez les motifs 1-2-1 et 1-2-2-1 le long des bords : ils se résolvent toujours de la même façon.",
        "Bloqué ? Touchez Apprends-moi : Hops éclaire les nombres à lire et les nénuphars qu'ils décident, et explique pourquoi, et la bouée vous sauve une fois par partie.",
      ],
      faq: [
        ["Ce démineur est-il gratuit ?", "Oui. Le Démineur GameLake se joue gratuitement en ligne dans votre navigateur, sur téléphone, tablette et ordinateur, sans téléchargement ni inscription."],
        ["Faut-il parfois deviner ?", "Non. Chaque grille est générée pour pouvoir être résolue par la logique dès votre premier coup."],
        ["Comment poser un drapeau sur téléphone ?", "Faites un appui long sur un nénuphar, ou passez le bouton de mode sur Drapeau puis touchez la case."],
        ["Qu'est-ce que la grille du jour ?", "Une grille par jour, identique pour tous les joueurs. Votre temps et votre score entrent dans le classement du jour, et en la résolvant chaque jour vous allongez votre série."],
      ],
    },
    sudoku: {
      intro:
        "Jouez au sudoku gratuitement en ligne, avec une nouvelle grille du jour et trois niveaux de difficulté. Chaque grille a une solution unique et son niveau dépend des techniques nécessaires : une grille Facile est vraiment facile, une Difficile vraiment difficile.",
      howTo: [
        "Remplissez la grille de 9×9 pour que chaque ligne, chaque colonne et chaque région de 3×3 contienne une seule fois chaque chiffre de 1 à 9.",
        "Touchez une case, puis un chiffre pour le placer. Sur ordinateur, vous pouvez utiliser les flèches et les touches 1 à 9.",
        "Activez Notes pour inscrire des candidats au crayon pendant votre réflexion.",
        "Un mauvais chiffre vous coûte une vie, et vous en avez trois. Bloqué ? Touchez Apprends-moi : Hops entoure les chiffres à regarder, éclaire la case à remplir et explique pourquoi, pour apprendre l'astuce au lieu de simplement recevoir la réponse.",
      ],
      tips: [
        "Commencez par passer chaque chiffre de 1 à 9 en revue dans toutes les régions : ces « singletons cachés » suffisent pour la plupart des grilles faciles.",
        "Servez-vous des notes en Moyen et en Difficile. Quand deux cases d'une ligne ne peuvent contenir que les deux mêmes chiffres, retirez ces chiffres du reste de la ligne.",
        "Attaquez la ligne, la colonne ou la région la plus remplie : c'est là qu'il reste le moins de possibilités.",
        "En cas de doute, laissez la case vide. Mieux vaut une pause qu'une vie perdue sur un coup au hasard.",
      ],
      faq: [
        ["Combien y a-t-il de grilles de sudoku ?", "Un nombre illimité. Une nouvelle grille est générée chaque fois que vous appuyez sur Nouvelle partie, sans compter la grille du jour, commune à tous."],
        ["Quelle est la différence entre les niveaux ?", "Le niveau Facile se résout avec les singletons, le Moyen demande des paires, et le Difficile des paires plus complexes et des interactions région-ligne."],
        ["Puis-je reprendre une grille plus tard ?", "Oui. Votre partie est enregistrée sur votre appareil et reprend là où vous l'aviez laissée."],
      ],
    },
    wordsearch: {
      intro:
        "Des mots mêlés gratuits, avec des grilles à thème en six langues. Retrouvez tous les mots cachés dans la grille de lettres, des grilles tranquilles de 8×8 jusqu'aux grilles corsées de 12×12 où les mots partent dans tous les sens.",
      howTo: [
        "Consultez la liste et retrouvez chaque mot caché dans la grille.",
        "Faites glisser le doigt ou la souris sur le mot, ou touchez sa première lettre puis sa dernière.",
        "Les mots trouvés sont entourés et rayés de la liste. Trouvez-les tous pour terminer la grille.",
        "En Facile, 6 mots sont cachés à l'horizontale et à la verticale ; le niveau Moyen ajoute les diagonales ; en Difficile, la grille fait 12×12 et les mots vont dans les huit directions, y compris à l'envers.",
      ],
      tips: [
        "Cherchez d'abord les lettres rares comme Q, Z, X ou J. Elles sautent aux yeux et limitent les endroits où le mot peut se trouver.",
        "Repérez les deux premières lettres du mot côte à côte plutôt que la première lettre seule.",
        "En Difficile, n'oubliez pas que les mots peuvent se lire de droite à gauche et de bas en haut.",
        "Pour affronter quelqu'un, ouvrez l'onglet Course. Jouer avec un ami vous donne un lien à envoyer ; Partie rapide vous met face à la prochaine personne qui cherche une partie en français, et si personne ne se présente en 20 secondes, vous jouez contre Hops. Vous avez la même grille, et le premier à trouver tous les mots gagne.",
      ],
      faq: [
        ["Les mots mêlés sont-ils gratuits ?", "Oui, ils se jouent gratuitement dans votre navigateur, sans téléchargement. Une nouvelle grille est créée à chaque partie, et il y a aussi une grille du jour."],
        ["Quels sont les thèmes proposés ?", "Chaque grille a un thème, par exemple la vie du lac, les animaux, les fruits, la météo ou le sport, avec des mots dans votre langue."],
        ["Puis-je jouer sur mon téléphone ?", "Oui. Le jeu est conçu pour le tactile : faites glisser le doigt sur un mot ou touchez sa première et sa dernière lettre."],
        ["Existe-t-il des mots mêlés multijoueur ?", "Oui. Choisissez Course, puis Jouer avec un ami pour envoyer un lien, ou Partie rapide pour affronter quelqu'un qui cherche une partie en français. Vous avez la même grille et le premier qui termine gagne. C'est gratuit et sans compte."],
      ],
    },
    scramble: {
      intro:
        "Jouez gratuitement aux mots mélangés : remettez les lettres dans l'ordre pour retrouver chaque mot, avec un thème comme indice. Huit mots par manche de Facile à Difficile, une partie du jour chaque jour et des courses contre un ami.",
      howTo: [
        "Chaque manche a un thème, comme les fruits ou les animaux, et une série de mots aux lettres mélangées.",
        "Touchez les lettres dans l'ordre pour écrire le mot, ou tapez-les au clavier. Touchez une lettre placée pour la renvoyer.",
        "Quand toutes les cases sont pleines, le mot est vérifié. Un autre vrai mot fait des mêmes lettres compte aussi.",
        "Mélanger remue à nouveau les lettres, Passer change de mot et un Indice place la bonne lettre suivante (trois par manche).",
        "Facile propose des mots courts avec la première lettre donnée ; Moyen, de 4 à 8 lettres ; Difficile, de 6 à 10. La partie du jour est la même pour tous.",
      ],
      tips: [
        "Cherchez d'abord la première lettre. Une fois en place, le reste du mot se voit beaucoup mieux.",
        "Repérez les lettres qui vont souvent ensemble, comme CH, OU, AI, QU ou la fin -TION.",
        "Servez-vous du thème : pensez à quelques mots qui y entrent et voyez lequel a ces lettres.",
        "Bloqué ? Mélangez. Voir les lettres dans un autre ordre fait souvent apparaître le mot.",
      ],
      faq: [
        ["Comment retrouver un mot aux lettres mélangées ?", "Partez du thème et de la première lettre, cherchez les paires de lettres courantes, puis essayez les lettres qui restent. Mélanger à nouveau aide à voir le mot autrement."],
        ["Est-ce gratuit ?", "Oui. On joue gratuitement dans le navigateur, sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Y a-t-il des mots mélangés du jour ?", "Oui. La partie du jour a le même thème et les mêmes mots pour tout le monde et compte pour votre série."],
        ["Peut-on jouer avec un ami ?", "Oui. Choisissez Course, puis Jouer avec un ami pour envoyer un lien. Vous avez les mêmes lettres, et le premier à retrouver tous les mots gagne."],
      ],
    },
    groups: {
      intro:
        "Groupes de mots est un jeu gratuit d'associations : seize mots cachent quatre groupes de quatre, à vous de trouver ce qui les relie. Certains mots vont dans deux groupes, alors réfléchissez avant de valider. Quatre erreurs et la manche est finie. Niveaux de Facile à Difficile, une grille du jour chaque jour et des courses contre un ami.",
      howTo: [
        "Regardez les seize mots et repérez-en quatre qui ont quelque chose en commun : une sorte de chose, un mot qui complète une expression ou un motif caché.",
        "Touchez les quatre mots, puis Valider. Si c'est juste, ils deviennent une barre colorée avec le nom du groupe.",
        "Chaque erreur vous coûte un de vos quatre nénuphars. Si trois des quatre étaient justes, Hops vous dit qu'il en manque un.",
        "Les groupes ont quatre niveaux : vert citron (le plus facile), turquoise, orange et violet (jeu de mots). Facile utilise les deux premiers ; Moyen, un de chaque ; Difficile, les plus retors.",
        "Mélanger change les mots de place et révèle souvent un lien. Avec Apprends-moi, Hops vous donne le groupe le plus facile qui reste et un de ses mots.",
      ],
      tips: [
        "Trouvez d'abord un mot qui ne peut aller que dans un seul groupe, puis construisez le groupe autour.",
        "Méfiez-vous des pièges : si cinq mots semblent aller dans un groupe, l'un d'eux appartient à un autre.",
        "Dites les mots avec un trou devant ou derrière, comme POISSON-___ ou ___ DE MER.",
        "Regardez à l'intérieur des mots longs : ils cachent parfois un animal, un nombre ou un autre mot. Le groupe violet est souvent un jeu de mots.",
      ],
      faq: [
        ["Comment jouer à Groupes de mots ?", "Il faut trouver quatre groupes de quatre mots qui ont un point commun. Choisissez quatre mots et validez ; vous avez droit à quatre erreurs avant la fin de la manche."],
        ["Y a-t-il une grille du jour ?", "Oui. La grille du jour est la même pour tous et vous pouvez partager votre résultat en carrés de couleur sans dévoiler les réponses."],
        ["Peut-on jouer avec un ami ?", "Oui. Choisissez Course, puis Jouer avec un ami pour envoyer un lien. Vous avez les mêmes mots, et le premier à trouver les quatre groupes gagne."],
        ["Est-ce gratuit ?", "Oui. On joue gratuitement dans le navigateur, sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    crossword: {
      intro:
        "Une mini grille de mots croisés gratuite chaque jour, et des grilles illimitées en Facile, Moyen et Difficile. Des définitions courtes et accessibles, écrites en français, à résoudre en quelques minutes sur téléphone ou ordinateur.",
      howTo: [
        "Touchez une case pour la sélectionner, puis tapez les lettres avec le clavier à l'écran ou celui de votre ordinateur.",
        "Touchez à nouveau la même case pour passer d'Horizontalement à Verticalement. La définition en cours s'affiche au-dessus du clavier.",
        "Utilisez les flèches à côté de la définition, ou Tab et Entrée, pour passer à la définition suivante.",
        "Vérifier signale en rouge les lettres fausses. Révéler dévoile une lettre ; vous en avez trois par grille.",
        "Remplissez toute la grille sans erreur pour la résoudre. Moins vous révélez de lettres et plus vous êtes rapide, plus vous gagnez d'étoiles.",
      ],
      tips: [
        "Commencez par les définitions dont vous êtes sûr : les lettres croisées facilitent beaucoup la suite.",
        "Les mots courts aux lettres courantes (voyelles, S, T, R) sont les meilleurs points de départ.",
        "Utilisez Vérifier avant Révéler : vous saurez quelles lettres sont fausses sans qu'on vous donne la réponse.",
      ],
      faq: [
        ["Y a-t-il une nouvelle grille de mots croisés chaque jour ?", "Oui. La grille du jour change à minuit, elle est la même pour tous les joueurs et a son propre classement."],
        ["Les mots croisés sont-ils gratuits ?", "Oui, entièrement gratuits dans votre navigateur, sans téléchargement ni compte."],
        ["Dans quelles langues sont les définitions ?", "En anglais, espagnol, portugais, turc, français et allemand. Chaque version a ses propres mots et définitions : ce ne sont pas des traductions."],
      ],
    },
    bubbleshooter: {
      intro:
        "Jouez gratuitement à Bubble Shooter en ligne : visez, rebondissez sur les bords et réunissez trois bulles de la même couleur pour les éclater. Videz tout l'étang avant que le plafond ne pousse les bulles au-delà de la ligne. Sans téléchargement, pensé pour le téléphone.",
      howTo: [
        "Glissez (ou maintenez) au-dessus du lanceur pour viser. La ligne pointillée montre où ira la bulle, avec un rebond sur le bord. Relâchez pour tirer.",
        "La bulle se colle là où elle touche une autre bulle ou le plafond. Réunissez au moins trois bulles de la même couleur et elles éclatent.",
        "Les bulles qui ne sont plus accrochées au plafond tombent et rapportent des points bonus : visez celles qui retiennent de grosses grappes.",
        "Touchez le lanceur (ou le bouton Échanger) pour passer à la bulle suivante. Seules les couleurs encore présentes sur le plateau sortent.",
        "Tous les quelques tirs, le plafond descend d'une rangée ; les points sous le lanceur font le compte à rebours. Si une bulle franchit la ligne du bas, c'est perdu. Éclatez-les toutes pour gagner.",
      ],
      tips: [
        "Cherchez les tirs qui font tomber des grappes entières : éclater trois bulles en haut d'une grappe peut en faire tomber dix de plus.",
        "Servez-vous des bords. Un tir en rebond passe derrière les obstacles et atteint des trous inaccessibles en ligne droite.",
        "Si la bulle du lanceur ne va nulle part, échangez-la ou posez-la là où sa couleur grossit déjà.",
        "Gardez le centre bas : les bulles empilées au milieu atteignent la ligne en premier quand le plafond descend.",
        "Chaque couleur a son propre symbole (cœur, étoile, feuille, goutte, lune et fleur) : vous pouvez aussi assortir par la forme.",
      ],
      faq: [
        ["Comment gagner à Bubble Shooter ?", "Éclatez toutes les bulles avant qu'une seule ne franchisse la ligne du bas. Visez les bulles qui retiennent de gros groupes : tout ce qui y est accroché tombe d'un coup et rapporte des points bonus."],
        ["Bubble Shooter est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Quelle différence entre Facile, Moyen et Difficile ?", "Facile utilise 4 couleurs, une ligne de visée complète qui montre où la bulle se collera et un plafond lent. Moyen ajoute une cinquième couleur et Difficile une sixième, avec une visée plus courte et un plafond plus rapide."],
        ["Y a-t-il un niveau du jour ?", "Oui. Le niveau du jour est le même pour tous les joueurs, change à minuit et a son propre classement."],
        ["Les daltoniens peuvent-ils jouer ?", "Oui. Chaque couleur de bulle porte aussi son propre symbole, on peut donc les assortir par la forme."],
      ],
    },
    watersort: {
      intro:
        "Jouez gratuitement à Water Sort en ligne : versez l'eau colorée d'un bocal à l'autre jusqu'à ce que chaque bocal ne contienne qu'une couleur. Un jeu de tri de couleurs apaisant avec des centaines de niveaux, un défi du jour, un bocal en plus quand il le faut et un bouton Apprends-moi qui montre le prochain versement. Sans téléchargement, pensé pour le mobile.",
      howTo: [
        "Touchez un bocal pour le prendre, puis touchez un autre bocal pour verser dedans.",
        "L'eau ne va que sur la même couleur ou dans un bocal vide. Toutes les couches de la couleur du dessus se versent ensemble, autant qu'il en rentre.",
        "Chaque bocal contient 4 couches. Un bocal plein d'une seule couleur reçoit un bouchon nénuphar : il est terminé.",
        "Rangez chaque couleur dans son propre bocal pour gagner. Moins de versements donnent plus d'étoiles : égalez la meilleure solution de Hops (le par) pour en avoir trois.",
        "Facile compte 4 à 5 couleurs, Moyen 7 à 8 et Difficile 10 à 12. Vous pouvez annuler quelques versements et, en Facile et Moyen, ajouter un bocal vide par niveau. Le défi du jour est le même pour tous.",
      ],
      tips: [
        "Gardez au moins un bocal vide le plus longtemps possible : c'est votre meilleur outil pour dégager une couleur enfouie.",
        "Terminez un bocal dès que vous pouvez : un bocal plein ne vous gêne plus.",
        "Avant de verser dans un bocal vide, regardez quelle couleur apparaîtra dessous et vérifiez qu'elle aura un endroit où aller.",
        "Ne partagez pas une couleur entre deux bocaux sans raison : la regrouper coûtera des versements.",
        "Bloqué ? Touchez Apprends-moi : Hops trouve une solution gagnante et explique le prochain versement avec des mots simples.",
      ],
      faq: [
        ["Comment jouer à Water Sort ?", "Touchez un bocal puis un autre pour verser l'eau du premier dans le second. L'eau ne va que sur la même couleur ou dans un bocal vide. Vous gagnez quand chaque couleur est dans son propre bocal."],
        ["Tous les niveaux ont-ils une solution ?", "Oui. Chaque niveau est vérifié par un solveur avant que vous le jouiez, et les niveaux trop faciles sont écartés. Le par est le nombre de versements de sa meilleure solution."],
        ["Que faire quand on est bloqué ?", "Annulez quelques versements, ajoutez le bocal en plus en Facile et Moyen, ou recommencez le niveau. Apprends-moi montre toujours un versement qui mène encore à la victoire, ou vous dit s'il n'y a plus de solution."],
        ["Water Sort est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Les daltoniens peuvent-ils jouer ?", "Oui. Chaque couleur porte aussi son propre symbole (cœur, étoile, goutte, feuille, lune…) sur chaque couche : on peut trier par forme."],
      ],
    },
    snake: {
      intro:
        "Le jeu du serpent classique, sur un lac peint à la main. Dirigez le serpent, mangez des pommes, des baies et des lotus dorés, et devenez le plus long possible sans vous mordre la queue.",
      howTo: [
        "Pour tourner, glissez le doigt sur le plateau, utilisez les flèches ou les touches W, A, S, D, ou touchez la croix à l'écran.",
        "Les pommes et les baies rapportent 10 points et vous allongent d'une case. Un lotus doré vaut 50 points et vous fait grandir de trois.",
        "Mangez vite, l'un après l'autre, pour faire grimper un multiplicateur de combo jusqu'à ×5.",
        "En Facile et en Moyen, vous pouvez traverser les bords pour réapparaître de l'autre côté. En Difficile, les bords sont des murs et le serpent va au plus vite.",
        "La partie se termine quand le serpent se mord (ou heurte un mur en Difficile). Atteignez une longueur de 10 pour que la partie compte comme une victoire.",
      ],
      tips: [
        "Quand vous êtes long, restez sur le pourtour du plateau et gardez le centre libre.",
        "Préparez votre virage avant d'arriver sur la nourriture, pas au dernier moment : c'est un virage serré à pleine vitesse qui met fin à la plupart des parties.",
        "Les lotus dorés ne restent pas longtemps. Allez-y quand la voie est libre, pas en vous faufilant dans un passage étroit.",
      ],
      faq: [
        ["Peut-on jouer au snake sur téléphone ?", "Oui. Glissez le doigt n'importe où sur le plateau pour tourner, ou utilisez la croix directionnelle à l'écran."],
        ["Le jeu du serpent est-il gratuit ?", "Oui. Jouez gratuitement dans votre navigateur, sans téléchargement. Votre meilleur score est enregistré pour chaque vitesse."],
        ["Quelle est la différence entre les vitesses ?", "Facile est lent et permet de traverser les bords, Moyen est plus rapide, et Difficile est le plus rapide, avec des murs et plus de points."],
      ],
    },
    tictactoe: {
      intro:
        "Le morpion sur un plateau en bambou : affrontez Hops la grenouille sur trois niveaux, ou passez-vous le téléphone pour jouer à deux sur le même écran. Vous pouvez aussi jouer au morpion en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Vous avez le X en bambou et Hops joue les bouées orange. Chacun à votre tour, placez un symbole dans une case vide.",
        "Alignez trois de vos symboles (à l'horizontale, à la verticale ou en diagonale) pour gagner.",
        "Si les neuf cases sont remplies sans alignement de trois, la partie se termine par une égalité.",
        "Choisissez Facile, Moyen ou Difficile contre Hops, ou 2 joueurs pour affronter un ami sur le même appareil.",
      ],
      tips: [
        "Prenez le centre au premier coup si vous le pouvez : il fait partie de quatre alignements possibles.",
        "Si le centre est pris, jouez dans un coin plutôt que sur un bord.",
        "Avant de compléter votre propre ligne, vérifiez toujours que Hops n'est pas sur le point d'en aligner trois.",
        "Créez une fourchette : deux lignes auxquelles il ne manque qu'un symbole chacune. Hops ne peut en bloquer qu'une.",
        "Pour jouer en ligne avec un ami, ouvrez l'onglet En ligne, choisissez Jouer avec un ami et envoyez-lui le lien. La partie commence dès qu'il l'ouvre et chaque coup a un chrono de 30 secondes. Avec Partie rapide, vous affrontez la prochaine personne qui cherche un adversaire ; si personne n'arrive en 20 secondes, Hops prend la place.",
      ],
      faq: [
        ["Peut-on battre Hops en Difficile ?", "En Difficile, Hops joue parfaitement : le meilleur résultat possible est l'égalité. En Facile et en Moyen, il fait des erreurs que vous pouvez exploiter."],
        ["Puis-je jouer avec un ami ?", "Oui. Choisissez 2 joueurs et jouez chacun votre tour sur le même téléphone ou ordinateur."],
        ["Le morpion est-il gratuit ?", "Oui, il se joue gratuitement dans votre navigateur, sans téléchargement."],
        ["Peut-on jouer au morpion en ligne avec un ami ?", "Oui. Choisissez En ligne puis Jouer avec un ami, et envoyez le lien par SMS ou messagerie. Votre ami le touche et la partie commence sur son téléphone ou son ordinateur. Partie rapide vous trouve un adversaire au hasard, et vos victoires contre de vraies personnes entrent au classement En ligne."],
        ["Faut-il un compte pour jouer en ligne ?", "Non. C'est gratuit et sans inscription : GameLake donne automatiquement un pseudo d'invité à chaque joueur. Pas de chat libre, seulement quelques émojis sympathiques. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil."],
      ],
    },
    connect4: {
      intro:
        "Jouez au 4 en ligne gratuitement en ligne contre Hops la grenouille ou contre un ami. Lâchez vos jetons, bloquez votre adversaire et soyez le premier à en aligner quatre. C'est le jeu classique que beaucoup connaissent sous le nom de Puissance 4. Vous pouvez aussi jouer au 4 en ligne sur Internet avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Touchez une colonne pour y lâcher un jeton. Il tombe jusqu'à la case libre la plus basse.",
        "Vous jouez les jetons verts et Hops les orange. Chacun à votre tour, un jeton à la fois.",
        "Alignez quatre de vos jetons à l'horizontale, à la verticale ou en diagonale pour gagner.",
        "Si la grille est pleine sans alignement de quatre, c'est une égalité. Choisissez Facile, Moyen ou Difficile, ou 2 joueurs sur le même appareil.",
      ],
      tips: [
        "Jouez tôt dans la colonne du milieu : c'est elle qui offre le plus d'alignements possibles.",
        "Avant chaque coup, vérifiez si Hops peut gagner au tour suivant, et bloquez-le.",
        "Cherchez des menaces superposées : si vous avez besoin de deux cases l'une au-dessus de l'autre dans la même colonne, votre adversaire peut être obligé de vous offrir la seconde.",
        "Évitez de poser un jeton juste sous une case dont votre adversaire a besoin.",
        "Pour jouer sur Internet avec un ami, ouvrez l'onglet En ligne, choisissez Jouer avec un ami et envoyez-lui le lien. La partie commence dès qu'il l'ouvre et chaque coup a un chrono de 45 secondes. Avec Partie rapide, vous affrontez la prochaine personne qui cherche un adversaire ; si personne n'arrive en 20 secondes, Hops prend la place.",
      ],
      faq: [
        ["Quel est le niveau de Hops ?", "En Facile, il anticipe deux coups, en Moyen quatre, et en Difficile six, ce qui en fait un vrai défi."],
        ["Peut-on jouer au 4 en ligne à deux ?", "Oui. Choisissez 2 joueurs et passez-vous l'appareil à chaque tour."],
        ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans votre navigateur, sur téléphone ou ordinateur, sans téléchargement."],
        ["Peut-on jouer au 4 en ligne sur Internet avec un ami ?", "Oui. Choisissez En ligne puis Jouer avec un ami, et envoyez le lien par SMS ou messagerie. Votre ami le touche et la partie commence sur son téléphone ou son ordinateur. Partie rapide vous trouve un adversaire au hasard, et vos victoires contre de vraies personnes entrent au classement En ligne."],
        ["Faut-il un compte pour jouer en ligne ?", "Non. C'est gratuit et sans inscription : GameLake donne automatiquement un pseudo d'invité à chaque joueur. Pas de chat libre, seulement quelques émojis sympathiques. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil."],
      ],
    },
    reversi: {
      intro:
        "Jouez au Reversi gratuitement en ligne contre Hops la grenouille ou contre un ami sur le même écran. Posez vos nénuphars pour encercler les fleurs de lotus roses de Hops, retournez-les et finissez avec le plus de pions sur le plateau. Facile, Moyen et Difficile, avec un bouton Apprends-moi qui montre un bon coup et explique pourquoi. Vous pouvez aussi jouer au Reversi en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Le plateau compte 8×8 cases d'eau et commence avec quatre pions au centre, deux de chaque couleur. Vous jouez les nénuphars verts et commencez ; Hops joue les fleurs de lotus roses.",
        "Touchez un des points pour poser un pion. Les points montrent les coups possibles : chaque coup doit encercler au moins une ligne de pions de Hops entre votre nouveau pion et un autre des vôtres, à l'horizontale, à la verticale ou en diagonale.",
        "Tous les pions encerclés se retournent à votre couleur, dans toutes les directions à la fois. Un seul coup peut retourner plusieurs lignes.",
        "Si vous n'avez aucun coup possible, vous passez et Hops rejoue. La partie se termine quand plus personne ne peut jouer, en général quand le plateau est plein.",
        "Celui qui a le plus de pions à la fin gagne. Choisissez Facile, Moyen ou Difficile, ou 2 joueurs sur le même appareil, et touchez Apprends-moi dès que vous voulez un conseil.",
      ],
      tips: [
        "Prenez les coins. Un pion dans un coin ne peut jamais être retourné et vous aide à tenir les bords voisins.",
        "Évitez les cases juste à côté d'un coin vide, surtout celle en diagonale. Y jouer offre souvent le coin à l'adversaire.",
        "Ne retournez pas un maximum de pions en début de partie. Moins de pions signifie souvent moins de coups pour l'adversaire, et c'est en manquant de bons coups qu'on perd.",
        "Comptez les réponses de l'adversaire avant de jouer : un coup qui ne lui laisse qu'un ou deux choix est souvent excellent.",
        "Méfiez-vous des bords. Un pion sûr sur le bord est bon, mais un pion qu'on peut encercler des deux côtés est un cadeau.",
        "Pour jouer en ligne avec un ami, ouvrez l'onglet En ligne, choisissez Jouer avec un ami et envoyez-lui le lien. La partie commence dès qu'il l'ouvre et chaque coup a un chrono de 45 secondes. Avec Partie rapide, vous affrontez la prochaine personne qui cherche un adversaire ; si personne n'arrive en 20 secondes, Hops prend la place.",
      ],
      faq: [
        ["Quelles sont les règles du Reversi ?", "Deux joueurs posent à tour de rôle des pions sur un plateau de 8×8 qui commence avec quatre pions au centre. Chaque coup doit encercler au moins une ligne droite de pions adverses entre le nouveau pion et un autre des vôtres ; les pions encerclés prennent votre couleur. Si vous ne pouvez pas jouer, vous passez, et quand plus personne ne peut jouer, celui qui a le plus de pions gagne."],
        ["Comment gagner au Reversi ?", "Prenez les coins, évitez les cases voisines des coins vides et laissez l'adversaire à court de bons coups. Avoir beaucoup de pions en milieu de partie compte bien moins que tenir les coins et jouer les derniers bons coups."],
        ["Le Reversi, c'est la même chose qu'Othello ?", "Othello est une marque déposée du même jeu. Ici, on joue avec les règles standard : le même plateau de 8×8, les mêmes quatre pions de départ et la même règle de retournement."],
        ["Que se passe-t-il si on ne peut pas jouer au Reversi ?", "Vous passez votre tour et l'adversaire rejoue. Si aucun des deux ne peut jouer, la partie s'arrête et on compte les pions."],
        ["Hops est-il fort ?", "En Facile, il fait beaucoup d'erreurs et laisse souvent filer des coins ; en Moyen, il anticipe deux coups ; en Difficile, cinq, et il joue parfaitement les dix dernières cases."],
        ["Le Reversi est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur de votre téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Peut-on jouer au Reversi en ligne avec un ami ?", "Oui. Choisissez En ligne puis Jouer avec un ami, et envoyez le lien par SMS ou messagerie. Votre ami le touche et la partie commence sur son téléphone ou son ordinateur. Partie rapide vous trouve un adversaire au hasard, et vos victoires contre de vraies personnes entrent au classement En ligne."],
        ["Faut-il un compte pour jouer en ligne ?", "Non. C'est gratuit et sans inscription : GameLake donne automatiquement un pseudo d'invité à chaque joueur. Pas de chat libre, seulement quelques émojis sympathiques. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil."],
      ],
    },
    chess: {
      intro:
        "Jouez aux échecs gratuitement en ligne contre Hops, avec trois niveaux de force, ou contre un ami sur le même écran. Toutes les règles sont respectées, y compris le roque, la prise en passant et la promotion. Vous pouvez aussi jouer aux échecs en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Vous jouez les blancs et commencez la partie. Touchez une pièce pour voir ses coups possibles, puis une case en surbrillance, ou faites-la glisser.",
        "Chaque pièce a son propre déplacement : le pion avance, le cavalier se déplace en L, le fou en diagonale, la tour en ligne droite, la dame dans toutes les directions et le roi d'une case.",
        "Mettez le roi adverse en échec sans aucune issue (échec et mat) pour gagner.",
        "La partie est nulle en cas de pat, de triple répétition, de règle des 50 coups ou de matériel insuffisant pour mater.",
        "Quand un pion atteint la dernière rangée, choisissez la pièce en laquelle il se transforme. L'annulation des coups est possible en Facile et en Moyen.",
      ],
      tips: [
        "Contrôlez le centre avec vos pions et sortez rapidement cavaliers et fous.",
        "Roquez dans les dix premiers coups pour mettre votre roi à l'abri.",
        "Avant chaque coup, demandez-vous ce que menace le dernier coup de votre adversaire.",
        "En ouverture, ne jouez pas deux fois la même pièce sans bonne raison.",
        "Après une partie, touchez Analyse de la partie : Hops note chaque coup, de Meilleur à Gaffe, affiche la précision de chaque camp et dessine un meilleur coup avec une flèche.",
        "Pour jouer en ligne avec un ami, ouvrez l'onglet En ligne, choisissez Jouer avec un ami et envoyez-lui le lien. La partie commence dès qu'il l'ouvre. Les couleurs s'échangent à chaque partie et chaque joueur a une pendule de 10 minutes qui gagne 5 secondes par coup. Vous pouvez proposer nulle ou abandonner. Avec Partie rapide, vous affrontez la prochaine personne qui cherche un adversaire ; si personne n'arrive en 20 secondes, Hops prend la place.",
      ],
      faq: [
        ["Peut-on jouer aux échecs contre l'ordinateur ?", "Oui. Hops joue en Facile, Moyen et Difficile. En Difficile, il calcule plus loin et vous ne pouvez pas annuler vos coups."],
        ["Peut-on jouer à deux sur un seul appareil ?", "Oui. Choisissez 2 joueurs et partagez l'échiquier sur le même écran. Avant le premier coup, touchez le bouton de la pendule pour en ajouter une (3 + 2, 5 ou 10 minutes)."],
        ["Ce jeu d'échecs est-il gratuit ?", "Oui. Il est gratuit dans votre navigateur, sans téléchargement ni compte."],
        ["Peut-on jouer aux échecs en ligne avec un ami ?", "Oui. Choisissez En ligne puis Jouer avec un ami, et envoyez le lien par SMS ou messagerie. Votre ami le touche et la partie commence sur son téléphone ou son ordinateur. Partie rapide vous trouve un adversaire au hasard, et vos victoires contre de vraies personnes entrent au classement En ligne."],
        ["Faut-il un compte pour jouer en ligne ?", "Non. C'est gratuit et sans inscription : GameLake donne automatiquement un pseudo d'invité à chaque joueur. Pas de chat libre, seulement quelques émojis sympathiques. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil."],
      ],
    },
    checkers: {
      intro:
        "Jouez aux dames en ligne gratuitement contre Hops la grenouille sur trois niveaux, ou contre un ami sur le même écran. Ici, ce sont les dames classiques sur 8×8 aux règles anglaises (dames américaines) : prise obligatoire, rafles et pions couronnés. Vous pouvez aussi jouer aux dames en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Vous jouez les nénuphars verts en bas et commencez ; Hops joue les disques en bois. Les pièces se placent uniquement sur les cases d'eau.",
        "Touchez une pièce puis une case lumineuse, ou faites-la glisser. Un pion avance d'une case en diagonale vers l'avant.",
        "Sautez en diagonale par-dessus une pièce adverse jusqu'à la case vide derrière pour la prendre. Si vous pouvez prendre, c'est obligatoire, et vous continuez tant que c'est possible. Les pièces qui doivent prendre ont un anneau orange en pointillés.",
        "Arrivé sur la dernière rangée, le pion devient dame : elle avance et recule en diagonale, d'une case à la fois.",
        "Attention : en France on joue surtout aux dames internationales sur 10×10, avec dames volantes et pions qui prennent en arrière. Ici on joue les règles classiques sur 8×8 : les pions ne prennent que vers l'avant et la dame avance d'une case.",
        "On gagne en prenant toutes les pièces adverses ou en bloquant l'adversaire. 40 coups chacun sans prise, ou trois fois la même position, c'est match nul.",
      ],
      tips: [
        "Gardez votre dernière rangée remplie le plus longtemps possible : Hops ne peut pas aller à dame tant qu'elle est gardée.",
        "Les pions sur les bords ne peuvent pas être pris : ce sont des refuges sûrs.",
        "Avant de jouer, vérifiez si votre pion aura une pièce adverse en diagonale devant lui et une case vide derrière.",
        "Profitez de la prise obligatoire : offrez un pion pour forcer Hops à prendre, et préparez une rafle en retour.",
        "Quand vous menez, échangez pièce contre pièce : avec moins de pièces, votre avance pèse plus.",
        "Bloqué ? Appuyez sur Apprends-moi : Hops surligne un bon coup et explique pourquoi.",
        "Pour jouer en ligne avec un ami, ouvrez l'onglet En ligne, choisissez Jouer avec un ami et envoyez-lui le lien. La partie commence dès qu'il l'ouvre et chaque coup a un chrono de 45 secondes. Avec Partie rapide, vous affrontez la prochaine personne qui cherche un adversaire ; si personne n'arrive en 20 secondes, Hops prend la place.",
      ],
      faq: [
        ["Quelles sont les règles du jeu de dames ?", "Ici, chaque joueur commence avec 12 pions sur les cases foncées d'un damier de 8×8. Les pions avancent en diagonale et prennent en sautant par-dessus une pièce adverse. La prise est obligatoire, les rafles sont permises et le pion qui atteint le bout devient une dame qui recule aussi. On gagne quand l'adversaire n'a plus de pièces ou plus de coups."],
        ["La prise est-elle obligatoire aux dames ?", "Oui. Si vous pouvez prendre, vous devez le faire. S'il y a plusieurs prises, vous choisissez laquelle, mais vous devez finir tous les sauts."],
        ["Quelle différence avec les dames internationales ?", "Les dames internationales se jouent sur 10×10 avec 20 pions, des dames volantes et la prise majoritaire. Ici ce sont les dames anglaises sur 8×8 avec 12 pions : les pions ne prennent que vers l'avant et la dame avance d'une case."],
        ["Comment gagner aux dames ?", "Prenez toutes les pièces adverses ou bloquez-les. Protégez votre dernière rangée, évitez les trous qui permettent des rafles et cherchez à aller à dame tôt."],
        ["Peut-on jouer aux dames contre l'ordinateur ?", "Oui. Hops joue en Facile, Moyen et Difficile. Facile est parfait pour apprendre, Difficile calcule de nombreux coups à l'avance."],
        ["Peut-on jouer à deux sur le même appareil ?", "Oui. Choisissez 2 joueurs et jouez chacun votre tour sur le même téléphone, la même tablette ou le même ordinateur."],
        ["Est-ce gratuit ?", "Oui. C'est gratuit dans le navigateur, sans téléchargement ni compte."],
        ["Peut-on jouer aux dames en ligne avec un ami ?", "Oui. Choisissez En ligne puis Jouer avec un ami, et envoyez le lien par SMS ou messagerie. Votre ami le touche et la partie commence sur son téléphone ou son ordinateur. Partie rapide vous trouve un adversaire au hasard, et vos victoires contre de vraies personnes entrent au classement En ligne."],
        ["Faut-il un compte pour jouer en ligne ?", "Non. C'est gratuit et sans inscription : GameLake donne automatiquement un pseudo d'invité à chaque joueur. Pas de chat libre, seulement quelques émojis sympathiques. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil."],
      ],
    },
    jigsaw: {
      intro:
        "Jouez au puzzle en ligne gratuit : de vraies pièces à tenons et mortaises, découpées dans 16 scènes illustrées pleines de détails : renards, pandas, macareux, récif de corail, port de pêche et plus. Faites glisser les pièces sur le plateau, entendez-les s'emboîter et choisissez de 12 à 63 pièces. Sans téléchargement, pensé pour le téléphone.",
      howTo: [
        "Choisissez un mode : Facile compte 12 pièces, Moyen 35 et Difficile 63. Le puzzle du jour a la même image et la même découpe pour tout le monde.",
        "Les pièces libres attendent dans le bac sous le plateau (à côté sur grand écran). Faites glisser le bac sur le côté pour en voir d'autres.",
        "Faites glisser une pièce sur le plateau. Près de son emplacement, elle s'emboîte avec un clic et reste en place.",
        "Deux pièces libres qui vont ensemble s'assemblent quand vous posez l'une à côté de l'autre, puis se déplacent ensemble.",
        "Bloqué ? Modèle affiche l'image en transparence sur le plateau, Bords ne montre que les pièces à bord droit et Apprends-moi désigne une pièce et sa place.",
      ],
      tips: [
        "Commencez par les quatre coins, puis le reste du bord : les pièces avec un côté droit vont toujours sur le cadre.",
        "Triez par couleur. Les pièces de ciel vont en haut, l'eau et l'herbe en bas.",
        "Avancez à partir de ce qui est posé : les pièces voisines d'une zone terminée sont les plus faciles à repérer.",
        "Regardez aussi la forme. Une pièce avec des tenons des deux côtés se place entre deux pièces à creux.",
        "Assemblez de petits groupes de pièces hors du plateau, puis posez le groupe entier d'un coup.",
      ],
      faq: [
        ["Ces puzzles sont-ils gratuits ?", "Oui. Jouez gratuitement dans votre navigateur, sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."],
        ["Combien de pièces y a-t-il ?", "Facile compte 12 pièces, Moyen 35, Difficile 63 et le puzzle du jour 30."],
        ["Puis-je choisir l'image ?", "Oui. En Facile, Moyen et Difficile, touchez Image pour choisir l'une des illustrations du lac. Pour le puzzle du jour, l'image est imposée."],
        ["À quoi sert le modèle ?", "C'est une copie transparente de l'image finie sur le plateau, pour voir où va chaque pièce. Il est activé en Facile, vous pouvez l'activer en Moyen et pour le puzzle du jour, et il n'existe pas en Difficile."],
        ["Y a-t-il un puzzle du jour ?", "Oui. Chaque jour, un nouveau puzzle : la même image et la même découpe pour tous les joueurs, avec son propre classement."],
        ["Comment faire un puzzle sur téléphone ?", "Le plateau tient dans l'écran et les pièces attendent dans un bac en dessous. Faites glisser le bac sur le côté pour les parcourir, puis tirez une pièce vers le plateau."],
      ],
    },
    ludo: {
      intro:
        "Jouez aux petits chevaux gratuitement en ligne contre Hops la grenouille et ses amis de la mare, ou passez-vous le téléphone de 2 à 4 joueurs. Lancez le dé, faites sauter vos quatre pions sur le chemin de nénuphars et rentrez-les les premiers. Vous pouvez aussi jouer aux petits chevaux en ligne avec vos amis, de 2 à 4 joueurs : envoyez-leur un lien et ils vous rejoignent depuis leur téléphone ou leur ordinateur.",
      howTo: [
        "Choisissez Facile, Moyen ou Difficile pour jouer contre 1 à 3 robots, ou Entre amis pour jouer de 2 à 4 sur le même appareil. Choisissez le nombre de joueurs puis Commencer.",
        "Touchez le dé pour le lancer. Il faut un 6 pour sortir un pion de votre mare sur sa case de départ.",
        "Touchez un pion qui brille pour l'avancer du nombre obtenu. S'il n'y a qu'un coup possible, il avance tout seul.",
        "Un 6 vous fait rejouer, mais trois 6 de suite font perdre le tour. Tombez sur un pion adverse pour le renvoyer dans sa mare. Les étoiles et les cases de départ sont protégées.",
        "Faites le tour du lac puis montez dans votre allée de couleur. Il faut le nombre exact pour arriver. Le premier à rentrer ses quatre pions gagne.",
      ],
      tips: [
        "Servez-vous des 6 pour sortir vos pions tôt : plus vous avez de pions en jeu, plus chaque lancer offre de choix.",
        "Ne vous arrêtez pas une à six cases devant un adversaire : c'est exactement là qu'il peut vous prendre. Étoiles et cases de départ sont sûres.",
        "Prendre un pion qui a déjà fait beaucoup de chemin est ce qui retarde le plus l'adversaire.",
        "Dans votre allée finale, personne ne peut vous toucher : pressez les pions en danger et laissez attendre ceux qui sont à l'abri.",
        "Activez « Apprends-moi » : Hops montre un bon coup à chaque tour et explique pourquoi.",
        "Pour jouer en ligne avec vos amis, ouvrez l'onglet En ligne, choisissez Jouer avec un ami, puis 2, 3 ou 4 joueurs, et envoyez le lien. Dès qu'un ami a rejoint la table, vous pouvez toucher Commencer avec Hops : Hops prend les places libres. Avec Partie rapide, vous affrontez la prochaine personne qui cherche un adversaire ; si personne n'arrive en 20 secondes, Hops prend la place. Chaque tour a un chrono de 20 secondes.",
      ],
      faq: [
        ["Comment sortir un pion aux petits chevaux ?", "Il faut faire un 6. Le pion se pose sur votre case de départ et, grâce au 6, vous relancez le dé."],
        ["Que se passe-t-il avec trois 6 de suite ?", "Votre tour s'arrête aussitôt et le troisième 6 n'est pas joué. Le joueur suivant lance le dé."],
        ["Peut-on prendre un pion sur une étoile ?", "Non. Les étoiles et les cases de départ colorées sont protégées : on ne peut pas y prendre de pion et plusieurs couleurs peuvent s'y côtoyer."],
        ["Faut-il le nombre exact pour arriver ?", "Oui. Un pion n'entre au centre qu'avec le nombre exact. Si le dé est trop fort, jouez un autre pion."],
        ["Combien de joueurs ?", "De deux à quatre. Contre 1, 2 ou 3 robots (Hops, Pip le canard et Shelly la tortue), ou choisissez Entre amis et passez-vous l'appareil."],
        ["Les robots jouent-ils bien ?", "En Facile, ils jouent presque au hasard ; en Moyen, ils jouent correctement avec quelques erreurs ; en Difficile, ils cherchent toujours à prendre des pions, à se mettre à l'abri et à rentrer au plus vite."],
        ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte. Votre partie est gardée si vous partez en cours de route."],
        ["Peut-on jouer aux petits chevaux en ligne avec des amis ?", "Oui. Choisissez En ligne puis Jouer avec un ami, et envoyez le lien par SMS ou messagerie. Votre ami le touche et la partie commence sur son téléphone ou son ordinateur. Une table accueille jusqu'à quatre personnes. Partie rapide vous trouve un adversaire au hasard, et vos victoires contre de vraies personnes entrent au classement En ligne."],
        ["Faut-il un compte pour jouer en ligne ?", "Non. C'est gratuit et sans inscription : GameLake donne automatiquement un pseudo d'invité à chaque joueur. Pas de chat libre, seulement quelques émojis sympathiques. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil."],
      ],
    },
    dominoes: {
      intro:
        "Jouez aux dominos en ligne gratuitement contre Hops la grenouille. Dominos classiques avec pioche et jeu double-six : assortissez les bouts, videz votre main avant lui et atteignez 100 points, en Facile, Moyen ou Difficile. Vous préférez sans pioche ? Passez en dominos bloqués. Pensé pour le mobile, sans téléchargement. Vous pouvez aussi jouer aux dominos en ligne avec un ami : envoyez-lui un lien et il vous rejoint depuis son téléphone ou son ordinateur.",
      howTo: [
        "Vous et Hops recevez 7 dominos d'un jeu de 28 (double-six). Le reste est posé face cachée dans la pioche.",
        "Celui qui a le plus gros double (6-6, puis 5-5…) le pose en premier. Si personne n'a de double, le domino le plus lourd commence.",
        "À votre tour, posez un domino dont un chiffre correspond à l'un des deux bouts de la chaîne. Les dominos jouables se soulèvent : touchez-en un ou faites-le glisser vers un bout. S'il va aux deux bouts, touchez celui que vous voulez.",
        "Rien ne va ? Touchez la pioche et piochez jusqu'à pouvoir jouer. Quand la pioche est vide, vous passez. En règles bloquées, on ne pioche pas : on passe.",
        "Videz votre main pour gagner la manche et marquer les points restés dans la main de Hops. Si plus personne ne peut jouer, la partie est bloquée et la main la plus légère gagne. Le premier à 100 points (50 en Facile) gagne.",
      ],
      tips: [
        "Débarrassez-vous tôt des gros dominos comme le 6-6 et le 6-5 : si Hops finit avant vous, tous vos points sont pour lui.",
        "Posez aussi vos doubles tôt : un double ne va qu'avec un seul chiffre, c'est lui qui reste coincé le plus souvent.",
        "Gardez des chiffres variés en main pour pouvoir répondre à n'importe quel bout.",
        "Si vous avez plusieurs dominos du même chiffre, laissez ce chiffre au bout : vous pourrez toujours répondre.",
        "Repérez quand Hops pioche ou passe : il n'a aucun des chiffres des bouts à ce moment-là. Laissez-les ouverts pour le refaire piocher.",
        "Bloqué ? Touchez Apprends-moi : Hops surligne un bon domino et explique pourquoi.",
        "Pour jouer en ligne avec un ami, ouvrez l'onglet En ligne, choisissez Jouer avec un ami et envoyez-lui le lien. La partie commence dès qu'il l'ouvre et chaque coup a un chrono de 45 secondes. Avec Partie rapide, vous affrontez la prochaine personne qui cherche un adversaire ; si personne n'arrive en 20 secondes, Hops prend la place.",
      ],
      faq: [
        ["Comment jouer aux dominos ?", "Chaque joueur prend 7 dominos. Le plus gros double commence, puis chacun pose à son tour un domino dont un chiffre correspond à un bout de la chaîne. Si vous ne pouvez pas jouer, vous piochez (ou passez si la pioche est vide). Le premier à poser tous ses dominos gagne la manche et marque les points de l'adversaire."],
        ["Comment compter les points aux dominos ?", "Dans ce jeu avec pioche, le gagnant de la manche marque le total des points restés dans la main de l'autre. Si la partie est bloquée, le joueur qui a le moins de points gagne et marque ceux de l'autre. La partie se joue en 100 points, ou 50 en Facile."],
        ["Que se passe-t-il si personne ne peut jouer ?", "La partie est bloquée. On compte les deux mains et celui qui a le moins de points gagne la manche. En cas d'égalité, personne ne marque."],
        ["Quelle différence entre dominos avec pioche et bloqués ?", "Avec pioche, vous prenez des dominos quand vous ne pouvez pas jouer. En jeu bloqué, il n'y a pas de pioche : vous passez simplement, ce qui rend le blocage de l'adversaire encore plus important."],
        ["Combien de pièces dans un jeu de dominos ?", "Un jeu double-six compte 28 dominos : chaque paire de chiffres de 0 à 6 apparaît une fois, dont les sept doubles du 0-0 au 6-6. Le jeu entier totalise 168 points."],
        ["Quelle est la meilleure stratégie aux dominos ?", "Posez tôt les gros dominos et les doubles, gardez des chiffres variés, jouez vers le chiffre que vous avez le plus et retenez les chiffres sur lesquels l'adversaire a pioché ou passé."],
        ["Ce jeu de dominos est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Peut-on jouer aux dominos en ligne avec un ami ?", "Oui. Choisissez En ligne puis Jouer avec un ami, et envoyez le lien par SMS ou messagerie. Votre ami le touche et la partie commence sur son téléphone ou son ordinateur. Partie rapide vous trouve un adversaire au hasard, et vos victoires contre de vraies personnes entrent au classement En ligne."],
        ["Faut-il un compte pour jouer en ligne ?", "Non. C'est gratuit et sans inscription : GameLake donne automatiquement un pseudo d'invité à chaque joueur. Pas de chat libre, seulement quelques émojis sympathiques. Vous pouvez créer un compte plus tard pour retrouver votre progression sur un autre appareil."],
      ],
    },
    spacerocks: {
      intro:
        "Rochers de l'espace est un jeu de vaisseau spatial gratuit : pilotez le petit vaisseau nénuphar de Hops dans un ciel étoilé au-dessus de la mare et cassez les rochers avant qu'ils ne vous percutent. Les gros rochers se brisent en moyens, les moyens en petits, et des soucoupes arrivent pour riposter. Jouez sur mobile ou sur ordinateur, tentez la vague du jour ou affrontez un ami en ligne.",
      howTo: [
        "Tournez avec les flèches gauche et droite (ou A et D), volez avec la flèche du haut (ou W) et tirez avec Espace. Sur mobile, choisissez Viser (touchez le ciel là où tirer, Hops se tourne et tire tout seul) ou Manette (tourner et voler à gauche, Tirer à droite).",
        "Le vaisseau continue de glisser quand vous lâchez Voler, comme dans l'espace. Pour ralentir, faites demi-tour et volez dans l'autre sens.",
        "Tout passe d'un bord à l'autre : sortez d'un côté et vous revenez par le côté opposé. Les rochers et les tirs aussi.",
        "Un gros rocher rapporte 20 points et se coupe en deux, un moyen 50, un petit 100. Une grosse soucoupe vaut 200 points, une petite 1 000.",
        "Cassez tous les rochers pour finir la vague ; la suivante en a plus, et des plus rapides. Vous gagnez un vaisseau tous les 10 000 points (tous les 5 000 en Facile). Quand votre dernier vaisseau est touché, la partie est finie.",
      ],
      tips: [
        "Restez près du centre et laissez venir les rochers : on perd surtout des vaisseaux en fonçant dans la foule.",
        "Cassez les gros rochers un par un. Tout casser d'un coup remplit le ciel de petits morceaux rapides.",
        "Tirez sur les soucoupes dès qu'elles apparaissent. Elles ripostent, et la petite vous vise.",
        "Vos tirs passent aussi d'un bord à l'autre : vous pouvez toucher un rocher de l'autre côté du ciel.",
        "Bloqué ? Activez Apprends-moi : Hops entoure le rocher à surveiller et trace des pointillés jusqu'à l'endroit où tirer. Les parties guidées sont de l'entraînement et ne comptent pas comme record.",
        "Pour affronter quelqu'un en ligne, ouvrez l'onglet Course. Vous avez les mêmes rochers pendant 3 minutes, et le meilleur score gagne.",
      ],
      faq: [
        ["Comment jouer sur mobile ?", "Choisissez Viser ou Manette sous le ciel. Avec Viser, touchez là où tirer et le vaisseau se tourne et tire tout seul ; maintenez Voler pour avancer. Avec Manette, vous avez les boutons tourner et voler à gauche et Tirer à droite."],
        ["Rochers de l'espace est-il gratuit ?", "Oui. Il est gratuit dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans téléchargement ni compte."],
        ["Est-ce le jeu d'arcade original ?", "Non. Rochers de l'espace est un jeu GameLake dans l'esprit du classique d'arcade de 1979 Asteroids, avec des règles proches : inertie, bords qui se rejoignent, rochers qui se brisent, soucoupes et vaisseaux bonus. Activez le Look classique pour des traits blancs sur écran noir."],
        ["Combien de points vaut chaque rocher ?", "Gros 20, moyen 50 et petit 100. Les soucoupes valent 200 (grande) ou 1 000 (petite)."],
        ["Qu'est-ce qui change entre Facile, Moyen et Difficile ?", "Facile donne 5 vaisseaux, des rochers plus lents, des soucoupes calmes et une zone d'impact plus petite. Moyen se joue comme en arcade. Difficile commence avec plus de rochers, plus rapides, et de petites soucoupes précises dès la vague 2."],
        ["Qu'est-ce que la vague du jour ?", "Chaque jour, tout le monde joue la même partie en Moyen, avec les mêmes rochers à chaque vague. Jouez-la pour garder votre série et comparer les scores."],
      ],
    },
    minigolf: {
      intro:
        "Jouez gratuitement au mini-golf en ligne : faites rouler la balle sur des nénuphars, des pontons en bois et des chemins de pierre, jouez les bandes et rentrez-la dans le trou en un minimum de coups. Neuf trous par parcours avec des troncs qui bougent, des moulins, des pentes, des plots, du sable et de l'eau. Jouez seul ou passez le téléphone à 4 joueurs maximum. Sans téléchargement, pensé pour le mobile.",
      howTo: [
        "Tirez vers l'arrière depuis n'importe où sur le terrain, comme un lance-pierre. La flèche montre la direction et la force : plus vous tirez, plus le coup est fort. Lâchez pour jouer.",
        "Mettez la balle dans le trou en un minimum de coups. Chaque trou a un par, le nombre de coups d'un bon joueur.",
        "L'eau coûte un coup : la balle revient à l'endroit d'où vous avez joué et un coup de pénalité s'ajoute. Le sable freine la balle, les pentes la poussent vers le bas et les plots la renvoient.",
        "Choisissez le bon moment pour passer les troncs qui bougent et les ailes du moulin : s'ils touchent la balle, ils la renvoient.",
        "Jouez les neuf trous. Votre carte montre chaque trou par rapport au par. En Facile, une ligne en pointillés montre où la balle part ; en Moyen et Difficile, à vous de juger.",
      ],
      tips: [
        "Servez-vous des murs. La balle rebondit avec le même angle qu'à l'arrivée, ce qui permet de contourner les coins et les obstacles.",
        "Approchez plutôt que de taper fort. Une balle lente tombe dans le trou ; une balle rapide saute par-dessus.",
        "Près de l'eau, jouez la sécurité au milieu. Deux coups valent mieux qu'un plouf et une pénalité.",
        "Regardez un tronc ou le moulin faire un tour avant de jouer, puis partez juste après son passage.",
        "En montée il faut plus de force qu'on ne croit ; en descente, beaucoup moins.",
        "Bloqué ? Touchez Apprends-moi : Hops trace une bonne ligne avec la bonne force et explique pourquoi elle marche.",
      ],
      faq: [
        ["Comment joue-t-on au mini-golf ?", "Il faut amener la balle du départ jusqu'au trou en un minimum de coups. Chaque trou a un par, le score attendu d'un bon joueur. Après neuf trous, le total le plus bas gagne."],
        ["Que veut dire par au mini-golf ?", "Le par est le nombre de coups qu'un bon joueur devrait jouer sur un trou, souvent 2 ou 3 au mini-golf. Un de moins, c'est un birdie, deux de moins un eagle, un de plus un bogey. La rentrer du premier coup, c'est un trou en un."],
        ["Que se passe-t-il si la balle tombe dans l'eau ?", "Vous prenez un coup de pénalité et rejouez depuis l'endroit d'où vous avez tapé. Un plouf coûte donc deux coups : le coup joué et la pénalité."],
        ["Comment faire un trou en un ?", "Choisissez les trous où le chemin vers le trou est dégagé, ou où un seul rebond y mène tout droit, et tapez assez doucement pour que la balle s'arrête juste après le trou. Les balles rapides sautent par-dessus."],
        ["Peut-on jouer au mini-golf entre amis ?", "Oui. Choisissez 2–4 joueurs pour vous passer un téléphone ou un ordinateur : chacun finit le trou à son tour et la carte garde les coups de tout le monde."],
        ["Y a-t-il un parcours de mini-golf du jour ?", "Oui. Le parcours du jour change chaque jour, il est le même pour tous et compte trois trous faciles, trois moyens et trois difficiles."],
        ["Ce mini-golf est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans téléchargement ni compte."],
      ],
    },
    brickbreaker: {
      intro:
        "Jouez au casse-briques gratuitement en ligne : déplacez la bûche, renvoyez la perle et cassez tous les coquillages, pierres et blocs de glace du lac. Des niveaux faits main de Facile à Difficile, cinq bonus, des combos, un nouveau niveau du jour chaque jour et des courses aux points en ligne avec vos amis. Sans téléchargement, pensé pour le mobile.",
      howTo: [
        "Glissez n'importe où sur le lac pour déplacer la bûche à gauche et à droite. Sur ordinateur, bougez la souris ou utilisez les flèches.",
        "Relâchez le doigt, cliquez ou appuyez sur Espace pour lancer la perle. L'endroit où elle touche la bûche décide de son angle : le milieu l'envoie tout droit, les bouts l'envoient sur le côté.",
        "Cassez tous les coquillages, pierres et blocs de glace pour finir le niveau. Les coquillages cèdent en un coup, les pierres en deux et la glace en trois. Les rochers moussus ne cassent jamais : rebondissez autour.",
        "Attrapez les bulles qui tombent des briques cassées : Longue bûche, Trois perles, Perle lente, Bûche collante et Grenouille laser. Ratée, une bulle coule dans le lac.",
        "Si la perle passe sous la bûche, vous perdez une vie. Terminez les cinq niveaux d'une difficulté, ou le niveau du jour, avant de manquer de perles.",
      ],
      tips: [
        "Visez avec les bouts de la bûche. Toucher la perle près d'un bord l'envoie en biais, c'est comme ça qu'on atteint les côtés et les trous entre les rochers.",
        "Faites passer la perle au-dessus des briques. Quand elle rebondit entre le mur du haut et l'arrière des briques, elle en casse plein toute seule et fait un gros combo.",
        "Le combo grandit tant que la perle casse des briques sans toucher la bûche : tous les trois briques le multiplicateur monte, jusqu'à ×5.",
        "Ne courez pas après chaque bulle. Gardez l'œil sur la perle et n'attrapez un bonus que lorsqu'elle est haut.",
        "La bûche collante retient la perle pour viser : déplacez la bûche, puis relâchez pour l'envoyer où vous voulez.",
        "Vous apprenez ? Appuyez sur Apprends-moi : Hops dessine où la perle va tomber, une bûche transparente où la rattraper et la ligne jusqu'à la brique visée. La perle ralentit un peu, et les parties guidées sont de l'entraînement, donc hors classement.",
        "Activez le Look classique pour un écran d'arcade rétro avec des rangées de briques colorées, une raquette plate et une balle carrée.",
      ],
      faq: [
        ["Comment jouer au casse-briques ?", "Placez la bûche sous la perle pour qu'elle rebondisse vers le haut et cassez toutes les briques. L'endroit où la perle tombe sur la bûche fixe son angle. Si elle tombe dans le lac, vous perdez une vie."],
        ["Comment viser au casse-briques ?", "Avec la partie de la bûche où tombe la perle. Le milieu l'envoie presque tout droit ; plus on s'approche d'un bout, plus elle part de ce côté, jusqu'à environ 60 degrés."],
        ["À quoi servent les bonus ?", "Longue bûche élargit la bûche, Trois perles divise la perle en trois, Perle lente la ralentit, Bûche collante la retient pour viser et Grenouille laser s'assoit sur la bûche et tire sur les briques."],
        ["Le casse-briques est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans téléchargement ni compte."],
        ["Y a-t-il un niveau du jour ?", "Oui. Un nouveau niveau du jour arrive chaque nuit à minuit. Il est le même pour tous, donc vous pouvez comparer vos scores avec vos amis et au classement."],
        ["Puis-je jouer contre un ami ?", "Oui. Choisissez Course, puis Jouer avec un ami et envoyez le lien. Vous avez les mêmes niveaux et les mêmes bonus pendant deux minutes et demie, et le meilleur score à la fin du temps gagne."],
      ],
    },
    pinball: {
      intro:
        "Un jeu de flipper gratuit sur un lac peint, fait pour mobile et ordinateur. Envoyez la bille dans les bumpers lotus, les nénuphars et les trois couloirs du haut, allumez H-O-P pour le multibille et visez le meilleur score. Trois niveaux, une table du jour identique pour tous et une course en ligne de 3 minutes.",
      howTo: [
        "Lancez la bille avec le lanceur : glissez vers le bas sur la table puis lâchez (ou maintenez Espace et relâchez). Plus vous tirez, plus elle part fort.",
        "Touchez la moitié gauche ou droite de la table pour lever ce flip ; gardez le doigt pour le maintenir levé. Au clavier : ← et → (ou Z et M).",
        "Marquez des points sur les bumpers lotus, les slingshots et les cibles. Passez dans les trois couloirs nénuphar du haut pour monter le multiplicateur, jusqu'à ×5.",
        "Touchez les cibles H, O et P pour allumer le multibille, puis rentrez la bille dans la souche de Hops. Deux billes de plus arrivent et la souche paie un jackpot.",
        "Si la bille tombe entre les flips ou sur les côtés, elle est perdue. Vous avez 3 billes (5 en Facile) ; la partie s'arrête quand la dernière tombe.",
      ],
      tips: [
        "Débutant ? Touchez Apprends-moi : Hops entoure le prochain tir à viser, met un point vert sur le flip et vous dit quand flipper. Les parties aidées sont de l'entraînement et ne comptent pas pour le record.",
        "Gardez un flip levé pour attraper la bille et l'arrêter. Vous pourrez ensuite viser tranquillement.",
        "L'endroit du flip décide du tir : près de la base, la bille monte presque tout droit ; près du bout, elle traverse la table.",
        "Ne levez pas les deux flips en même temps par réflexe : cela ouvre un trou au milieu.",
        "Lancez avec la bonne force pour passer dans le couloir qui clignote : c'est un tir d'adresse à 3 000 points.",
        "Chaque coup de flip décale les couloirs allumés. Servez-vous-en pour placer le couloir éteint sous la bille.",
        "Faites tomber les quatre nénuphars pour allumer les kickbacks qui sauvent la bille dans les couloirs extérieurs.",
      ],
      faq: [
        ["Comment jouer au flipper ?", "Lancez la bille avec le lanceur, puis gardez-la en jeu avec les deux flips du bas. Chaque bumper, cible et couloir touché rapporte des points. Si la bille passe les flips, elle est perdue, et quand la dernière tombe la partie est finie. Le but : le meilleur score."],
        ["Comment utiliser les flips sur mobile ?", "Touchez et maintenez la moitié gauche de la table pour le flip gauche, la moitié droite pour le flip droit. Vous pouvez utiliser les deux pouces. Pour lancer, glissez vers le bas puis lâchez, ou touchez le couloir de lancement à droite."],
        ["Qu'est-ce que le multibille ?", "Allumez H-O-P en touchant les trois cibles de gauche, puis envoyez la bille dans la souche de Hops. Deux billes de plus sont lancées et, tant que vous en avez plusieurs, la souche paie un jackpot de 5 000 points (fois votre multiplicateur)."],
        ["Qu'est-ce qu'un tir d'adresse ?", "Un des couloirs du haut clignote quand la bille est sur le lanceur. Lancez avec la bonne force pour que la bille y passe et gagnez 3 000 points."],
        ["Ce flipper a-t-il un tilt ?", "Non. Impossible ici de secouer ou de bousculer la table, donc vous ne perdez jamais une bille à cause d'un tilt. En Facile, les kickbacks restent en plus toujours allumés et une bille perdue vous est rendue plus longtemps après le lancement."],
        ["Ce jeu de flipper est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Peut-on jouer au flipper en ligne contre quelqu'un ?", "Oui. Choisissez Course pour une course aux points de 3 minutes : vous avez la même table et la même chance, et le meilleur score l'emporte. Envoyez un lien pour jouer avec un ami."],
      ],
    },
    whackamole: {
      intro:
        "Tape-taupe, c'est le jeu de la taupe classique, sur la rive ensoleillée d'un lac : les taupes sortent de leurs trous de boue et vous les tapez avec un maillet en mousse avant qu'elles ne replongent. Les taupes dorées rapportent plus, la tortue qui dort fait perdre des points et chaque manche dure 60 secondes. Jouez gratuitement sur mobile ou ordinateur, tentez la manche du jour ou faites la course en ligne avec un ami.",
      howTo: [
        "Touchez (ou cliquez sur) une taupe pendant qu'elle est sortie de son trou. Sur ordinateur, vous pouvez aussi utiliser les touches A Z E, Q S D et W X C, une par trou, disposées comme les trous.",
        "Une taupe brune vaut 10 points et une taupe dorée à couronne vaut 50. Les dorées se cachent plus vite : visez-les d'abord.",
        "Ne tapez pas la tortue au bonnet de nuit qui dort : elle coûte 25 points et casse votre combo. Laissez-la redescendre.",
        "Tapez des taupes à la suite pour faire un combo : 5 d'affilée doublent vos points, 10 les triplent et 20 les multiplient par quatre. Si une taupe s'échappe, le combo repart à zéro. Taper un trou vide ne coûte rien.",
        "Les taupes sortent plus vite et se cachent plus tôt à mesure que les 60 secondes défilent. À la fin, vous gagnez des étoiles selon votre score : Facile a 6 trous, Moyen et Difficile en ont 9.",
      ],
      tips: [
        "Gardez le doigt ou le maillet près du centre : chaque trou est alors tout près.",
        "Quand deux taupes sont sorties, tapez d'abord celle qui est sortie en premier. C'est elle qui se cachera en premier.",
        "Prenez toujours la taupe dorée en premier : elle vaut cinq taupes brunes, et plus avec un combo.",
        "Quand quelque chose de vert sort, regardez avant de taper. La tortue est plus large qu'une taupe et porte un bonnet bleu.",
        "Le combo compte plus que n'importe quelle taupe : avec un combo de 20, chaque taupe vaut 40 points.",
        "Vous bloquez ? Activez Apprends-moi : Hops montre la prochaine taupe avant qu'elle sorte, vous prévient pour la tortue et ralentit un peu la manche. Les manches guidées sont un entraînement et ne comptent pas comme record.",
      ],
      faq: [
        ["Comment jouer au tape-taupe ?", "Les taupes sortent de leurs trous un instant et il faut les taper avant qu'elles se cachent. Chaque taupe tapée rapporte des points. Sur GameLake, une manche dure 60 secondes, les taupes dorées valent 50 points, les brunes 10, et taper la tortue en coûte 25."],
        ["Ce jeu de la taupe est-il gratuit ?", "Oui. Il est gratuit dans le navigateur du mobile, de la tablette ou de l'ordinateur, sans téléchargement et sans compte."],
        ["Comment faire un gros score ?", "Faites des combos. Cinq coups d'affilée doublent les points et vingt les multiplient par quatre : ne laisser filer aucune taupe vaut plus que la vitesse seule. Prenez toutes les taupes dorées et ne tapez jamais la tortue."],
        ["Qu'est-ce qui change entre Facile, Moyen et Difficile ?", "Facile a 6 trous et des taupes lentes qui restent dehors presque deux secondes. Moyen a 9 trous et jusqu'à trois taupes à la fois. Difficile a 9 trous, des taupes qui se cachent en une demi-seconde vers la fin et plus de tortues."],
        ["Peut-on jouer avec un ami ?", "Oui. Ouvrez l'onglet Course et envoyez le lien à votre ami, ou attendez une partie rapide. Vous avez exactement les mêmes taupes au même moment pendant 60 secondes, vous voyez le score de l'autre en direct et le plus de points gagne."],
        ["Qu'est-ce que la manche du jour ?", "Chaque jour, tout le monde joue la même manche Moyen, avec les mêmes taupes qui sortent des mêmes trous. Jouez-la pour garder votre série quotidienne et comparer vos scores."],
        ["Y a-t-il une version borne d'arcade ?", "Activez Look classique sous le jeu pour une borne d'arcade rouge avec des chiffres lumineux pour le score et le temps. Les règles restent les mêmes."],
      ],
    },
    airhockey: {
      intro:
        "Jouez gratuitement au Air Hockey en ligne : faites glisser votre nénuphar sur une table de lac vitrée et envoyez la perle dans le but de Hops. Le premier à 7 gagne. Hops en Facile, Moyen et Difficile, 2 joueurs sur le même téléphone ou ordinateur, un coach Apprends-moi et un Look classique rétro. Sans téléchargement, pensé pour le mobile.",
      howTo: [
        "Faites glisser votre nénuphar sur votre moitié de table (celle du bas sur téléphone, celle de gauche sur ordinateur). À la souris, il suffit de la bouger ; vous pouvez aussi utiliser Z Q S D, W A S D ou les flèches.",
        "Envoyez la perle dans le but de Hops, l'ouverture au bout de la table. Vous ne pouvez pas dépasser la ligne centrale : attendez que la perle vienne de votre côté.",
        "Frappez à travers la perle au lieu de juste la toucher : la vitesse de votre nénuphar passe dans la perle, donc un geste rapide donne un tir rapide.",
        "Protégez votre but entre deux tirs. Placez-vous sur la ligne entre la perle et le milieu de votre but, un peu en avant.",
        "Chaque but vaut un point, et le joueur qui vient d'encaisser sert ensuite. Le premier à 7 buts gagne le match.",
      ],
      tips: [
        "Les tirs en bande battent un gardien au milieu : visez une bande latérale et la perle rentre avec un angle difficile à arrêter.",
        "Ne poursuivez pas la perle dans le camp de Hops. Frappez, puis revenez tout de suite devant votre but.",
        "Ne poussez jamais la perle par devant vers votre propre but. Si elle est derrière votre nénuphar, contournez-la d'abord.",
        "Une perle lente de votre côté, c'est un tir gratuit : placez-vous derrière, visez le côté du but que Hops ne couvre pas, puis frappez.",
        "En Facile, Hops ne sait pas lire les tirs en bande. En Difficile, si : alternez tirs droits et bandes pour le surprendre.",
        "Vous apprenez ? Appuyez sur Apprends-moi : Hops indique où vous placer ou quel tir jouer, avec des pointillés pour la perle et une phrase pour expliquer pourquoi. La perle va un peu moins vite, et les matchs coachés sont de l'entraînement : ils ne comptent pas dans votre bilan.",
        "Activez le Look classique pour une table d'arcade blanche avec trous d'air, maillets rouge et bleu et tableau de score à LED.",
      ],
      faq: [
        ["Comment jouer au Air Hockey ?", "Chaque joueur a un maillet (ici, un nénuphar) sur sa moitié de table. Envoyez le palet (la perle) dans le but adverse et empêchez-le d'entrer dans le vôtre. Chaque but vaut un point, et le premier à 7 gagne."],
        ["Quelles sont les règles de base du hockey sur table ?", "Restez dans votre moitié, marquez en faisant entrer entièrement le palet dans l'autre but, et celui qui encaisse sert. Ici, un match se joue en 7 buts, comme une partie habituelle sur les vraies tables."],
        ["Comment gagner au air hockey ?", "Défendez d'abord : gardez votre maillet entre le palet et le milieu de votre but. Attaquez ensuite avec des tirs en bande et des tirs droits rapides du côté que l'adversaire ne couvre pas."],
        ["Peut-on jouer à deux sur le même appareil ?", "Oui. Choisissez 2 joueurs. Sur téléphone, un joueur prend la moitié du bas et l'autre celle du haut. Sur ordinateur, le joueur 1 utilise la souris ou Z Q S D et le joueur 2 les flèches."],
        ["Le Air Hockey est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur de votre téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
        ["Y a-t-il une version pour les enfants ?", "Oui. En Facile, Hops est lent et souvent en retard, donc les plus jeunes peuvent gagner, et Apprends-moi leur montre où se placer et où tirer."],
      ],
    },
    dinorun: {
      intro:
        "Jouez gratuitement au jeu du dinosaure : dans Dino Run, un adorable petit dino court sans s'arrêter au bord du lac. Sautez les roseaux, les rochers et les rondins, baissez-vous sous les libellules et allez le plus loin possible pendant que la vitesse monte et que le jour laisse place à la nuit. Sur mobile et ordinateur, avec un look classique en pixels.",
      howTo: [
        "Touchez la rive (ou appuyez sur Espace ou ↑) pour sauter. Maintenez pour un saut plus haut et plus long : il le faut pour les longs rondins et pour deux obstacles à la suite.",
        "Glissez vers le bas (ou appuyez sur ↓, ou sur le bouton sur mobile) pour vous baisser. Baissez-vous sous les libellules à hauteur de tête ; les basses se sautent et les hautes passent au-dessus.",
        "Se baisser en l'air fait redescendre le dino très vite, pratique quand on a sauté trop tôt.",
        "Votre score correspond aux mètres parcourus plus 10 points par baie. Certaines baies flottent en hauteur : il faut sauter pour les attraper.",
        "La course accélère peu à peu et tous les 700 m la nuit tombe un moment. En Facile vous avez 3 cœurs ; en Moyen, Difficile, au Défi du jour et en course en ligne, un seul choc met fin à la course.",
      ],
      tips: [
        "Regardez le côté droit de l'écran, pas votre dino : plus vous voyez l'obstacle tôt, plus le saut est serein.",
        "Une touche pour les roseaux et les rochers, maintenez pour les longs rondins. Le saut maintenu reste plus longtemps en l'air et passe aussi deux obstacles d'un coup.",
        "Ne vous baissez que pour les libellules à hauteur de tête. Une libellule basse se saute comme un rocher, une haute peut être ignorée.",
        "Ne sautez pas trop tôt : un saut trop précoce retombe sur l'obstacle, alors qu'un saut rapide passe jusqu'au dernier moment. Et un saut demandé juste avant d'atterrir se fait dès que les pattes touchent le sol.",
        "Activez Apprends-moi pour vous entraîner : Hops marque le prochain obstacle et crie « saute » ou « baisse-toi » au bon moment, avec la raison. Les courses guidées ne comptent pas pour le record.",
      ],
      faq: [
        ["Comment jouer au jeu du dinosaure ?", "Touchez l'écran ou appuyez sur Espace pour sauter, glissez vers le bas ou appuyez sur ↓ pour vous baisser. Sautez les roseaux, rochers et rondins, passez sous les libellules et courez le plus longtemps possible. Plus vous allez loin, plus le score est élevé."],
        ["Le jeu du dinosaure a-t-il une fin ?", "Non, c'est un jeu de course infinie : le parcours ne s'arrête jamais. La vitesse augmente jusqu'à un maximum, et la course se termine quand vous heurtez un obstacle."],
        ["Comment sauter plus haut ?", "Maintenez le saut (gardez le doigt sur l'écran ou la touche Espace enfoncée) au lieu de toucher brièvement. Plus vous maintenez, pendant un court instant, plus le saut est haut et long."],
        ["Y a-t-il un look classique ?", "Oui. Activez le Look classique pour des pixels gris sur fond blanc, dans le style du célèbre jeu du dinosaure hors ligne des navigateurs, avec notre propre dino et nos obstacles en pixels. La nuit, les couleurs s'inversent."],
        ["Peut-on faire la course avec un ami ?", "Oui. Choisissez Course pour courir le même parcours qu'un autre joueur en même temps. Vous voyez son dino fantôme à côté de vous, et celui qui va le plus loin gagne. Le serveur rejoue chaque saut pour vérifier la distance : impossible de tricher."],
        ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    pingpong: {
      intro:
        "Jouez au ping-pong gratuitement en ligne contre Hops la grenouille, sur une table qui flotte sur le lac. Faites glisser la raquette, donnez un angle avec le bord, ajoutez de l'effet en glissant et gagnez l'échange pendant que la balle accélère. Le premier à 11 points gagne, avec deux points d'écart. Choisissez Facile, Moyen ou Difficile, jouez à 2 sur le même téléphone ou clavier, ou affrontez un ami en ligne en temps réel.",
      howTo: [
        "Glissez n'importe où sur la table pour déplacer la raquette. Sur ordinateur, utilisez la souris, W/S ou les flèches.",
        "Renvoyez la balle au-delà de la raquette de Hops. L'endroit où elle touche la raquette fixe l'angle : le milieu l'envoie tout droit, les bords sur le côté.",
        "Bougez la raquette en frappant pour donner de l'effet : la balle tourne en chemin. L'échange accélère à chaque coup.",
        "Si la balle passe une raquette, l'autre joueur marque le point. Le service change tous les deux points, puis à chaque point à partir de 10–10.",
        "Le premier à 11 points gagne, avec deux points d'écart. Choisissez Facile, Moyen ou Difficile, 2 joueurs sur un appareil, ou En ligne.",
      ],
      tips: [
        "Surveillez les bords : une balle qui touche le bord rebondit avec le même angle, alors allez là où elle reviendra, pas là où elle va maintenant.",
        "Utilisez les bords de la raquette. Une balle très en angle est bien plus dure à atteindre pour Hops qu'une balle renvoyée au milieu.",
        "Visez loin de Hops. Si sa raquette est à gauche, envoyez la balle du côté droit de la table.",
        "Après chaque coup, revenez vers le centre. De là, vous atteignez les deux côtés.",
        "Dans les longs échanges la balle accélère sans cesse : bougez dès que Hops frappe.",
        "Vous apprenez ? Appuyez sur Apprends-moi : Hops dessine le trajet de la balle, un point lumineux là où elle arrivera et une raquette fantôme là où doit être la vôtre, avec une phrase pour expliquer. Le jeu ralentit un peu et les parties guidées sont un entraînement : elles ne comptent pas comme victoires.",
        "Activez le Look classique pour un écran d'arcade en noir et blanc, avec des raquettes plates, une balle carrée et de grands chiffres pixelisés.",
      ],
      faq: [
        ["Comment jouer au ping-pong en ligne ?", "Déplacez la raquette pour que la balle rebondisse dessus et passe celle de l'adversaire. Sur téléphone, glissez ; sur ordinateur, utilisez la souris, W/S ou les flèches. Vous marquez un point chaque fois que la balle passe l'autre raquette ; le premier à 11 avec deux points d'écart gagne."],
        ["Comment donner de l'effet à la balle ?", "Bougez la raquette sur le côté au moment où elle touche la balle. Plus le geste est rapide, plus la balle tourne."],
        ["Peut-on jouer à deux sur le même appareil ?", "Oui. Choisissez 2 joueurs : sur téléphone, le joueur 1 glisse dans la moitié du bas et le joueur 2 dans celle du haut. Sur ordinateur, la table se met de côté : le joueur 1 utilise W et S, le joueur 2 les flèches."],
        ["Puis-je jouer au ping-pong en ligne avec un ami ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. Vous jouez en même temps, chacun sur son écran ; la table compte les points et juge chaque frappe, donc c'est équitable même avec une connexion lente. La partie rapide vous trouve un adversaire au hasard."],
        ["Hops est-il difficile ?", "En Facile, Hops est lent et juge souvent mal la balle : idéal pour commencer. Moyen est un match équilibré, et en Difficile il réagit vite, vise loin de vous et met de l'effet."],
        ["Ce jeu de ping-pong est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    mancala: {
      intro:
        "Jouez au mancala gratuitement en ligne sur un plateau de bois sculpté qui flotte sur le lac. Prenez les perles d'un de vos trous et semez-les autour du plateau, une par trou. Si la dernière tombe dans votre grenier, vous rejouez ; si elle tombe dans un de vos trous vides, vous capturez. Jouez contre Hops la grenouille en facile, moyen ou difficile, à deux sur le même écran ou en ligne, ou relevez le défi du jour.",
      howTo: [
        "Le plateau a deux rangées de six trous de quatre graines chacun, et un grenier à chaque bout. Vos trous sont la rangée du bas et votre grenier est celui de droite.",
        "Touchez un de vos trous pour prendre toutes ses graines. Elles sont semées une à une dans les trous suivants : vers la droite dans votre rangée, dans votre grenier, puis le long de la rangée du haut. Le grenier adverse est sauté.",
        "Si la dernière graine tombe dans votre grenier, vous rejouez.",
        "Si la dernière graine tombe dans un trou vide de votre côté et que le trou d'en face contient des graines, vous les capturez toutes, avec la vôtre, directement dans votre grenier.",
        "Quand une rangée est vide, la partie s'arrête et chacun ajoute à son grenier les graines restées de son côté. Celui qui a le plus de graines gagne.",
      ],
      tips: [
        "Cherchez d'abord les coups en plus. Un trou vous fait rejouer quand son nombre de graines est égal à sa distance au grenier : 1 graine dans le trou collé au grenier, 2 dans celui d'avant, et ainsi de suite.",
        "Jouez tôt le trou le plus proche de votre grenier quand il est prêt. Jouer d'abord les trous éloignés peut y ajouter une graine et gâcher le coup en plus.",
        "Surveillez vos trous vides. Un trou vide face à un trou plein, c'est une capture qui vous attend, et c'est pareil pour votre adversaire.",
        "Ne laissez pas un gros tas en face d'un trou vide adverse. Déplacez-le, ou posez une graine dans son trou vide pour bloquer la capture.",
        "Gardez des graines de votre côté en fin de partie. Quand une rangée se vide, les graines restantes reviennent à leur propriétaire : une rangée pleine à la fin rapporte des points.",
        "Bloqué ? Appuyez sur Apprends-moi : Hops éclaire le meilleur trou et explique pourquoi, coup en plus, capture ou trou à protéger. Les parties guidées comptent comme entraînement.",
        "Activez le look classique pour un plateau de bois foncé avec des billes de verre.",
      ],
      faq: [
        ["Comment jouer au mancala ?", "À votre tour, prenez toutes les graines d'un de vos six trous et semez-les une à une dans les trous suivants, dans le sens inverse des aiguilles d'une montre, en passant par votre grenier mais pas par celui de l'adversaire. Finissez dans votre grenier pour rejouer, ou dans un de vos trous vides pour capturer les graines d'en face. La partie s'arrête quand un côté est vide ; le plus de graines gagne."],
        ["Comment gagner au mancala ?", "Enchaînez les coups en plus avec les trous qui finissent pile dans votre grenier, préparez des captures avec vos trous vides et protégez vos gros tas des trous vides adverses. Le bouton Apprends-moi montre le meilleur coup et la raison."],
        ["Le mancala, c'est l'awalé ?", "Ce sont deux jeux de la même famille. L'awalé se joue sans grenier sur le plateau et capture par 2 ou 3 graines ; ici on joue avec les règles du Kalah, avec un grenier à chaque bout, des coups en plus et des captures depuis vos trous vides."],
        ["Que se passe-t-il si l'on tombe dans un trou vide ?", "Si c'est votre trou et que celui d'en face contient des graines, vous capturez ces graines et la vôtre dans votre grenier. Si le trou d'en face est vide, ou si le trou vide est chez l'adversaire, il ne se passe rien et votre tour s'arrête."],
        ["Qu'est-ce que le défi Mancala du jour ?", "Chaque jour, tout le monde reçoit la même fin de partie. Vous jouez en premier et Hops joue parfaitement, mais il existe toujours une façon de gagner. Réussissez-le pour garder votre série ; essayez autant de fois que vous voulez."],
        ["Peut-on jouer au mancala en ligne avec un ami ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. Votre ami l'ouvre et la partie commence ; la table vérifie chaque coup. La partie rapide vous trouve un adversaire au hasard et, si personne n'arrive en 20 secondes, Hops prend la place."],
        ["Hops est-il fort ?", "En facile, Hops choisit souvent un trou au hasard : idéal pour les enfants. En moyen, il regarde trois coups à l'avance, et en difficile une dizaine."],
        ["Le mancala est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    hearts: {
      intro:
        "Jouez à la Dame de pique gratuitement contre Hops la grenouille et ses amis Pip et Shelly. Passez trois cartes, fournissez la couleur et évitez les cœurs et la dame de pique : chaque cœur vaut 1 point, la dame 13. Prenez les 26 et vous faites le grand chelem. La partie s'arrête quand quelqu'un atteint 100 points et le plus petit score gagne. Choisissez Facile, Moyen ou Difficile, essayez la donne du jour ou jouez en ligne avec 2 à 4 amis.",
      howTo: [
        "À chaque donne vous recevez 13 cartes. Avant de jouer, touchez 3 cartes à passer puis Passer. On passe à gauche, puis à droite, puis en face, et une donne sur quatre sans échange.",
        "Celui qui a le 2 de trèfle l'entame au premier pli. Vers la gauche, chacun joue une carte.",
        "Il faut fournir : jouez une carte de la couleur demandée si vous en avez. Sinon, vous jouez ce que vous voulez, c'est le moment de vous défausser de la dame de pique ou d'un cœur.",
        "La plus haute carte de la couleur demandée remporte le pli, et le gagnant entame le suivant. On ne peut pas entamer cœur tant qu'aucun cœur n'a été joué.",
        "Après 13 plis, chaque cœur pris vaut 1 point et la dame de pique 13. Prenez-les tous et vous faites le grand chelem : 0 pour vous, 26 pour chacun des autres. À 100 points, le plus petit score gagne.",
      ],
      tips: [
        "Passez la dame de pique, sauf si vous avez quatre piques plus petits pour la cacher. Passez aussi l'as et le roi de pique : ce sont eux qui finissent par l'attraper.",
        "Passez une couleur courte, par exemple deux trèfles, pour vous en vider. Quand elle sera demandée, vous pourrez vous défausser de la dame ou d'un gros cœur.",
        "Passez sous la carte : si vous devez fournir, jouez votre plus haute carte encore inférieure à la gagnante. Vous perdez le pli et lâchez une carte dangereuse.",
        "Personne ne peut donner de points au premier pli : c'est le moment de lâcher votre plus gros trèfle.",
        "Si vous n'avez pas la dame, entamez de petits piques. Celui qui la tient peut être forcé de la jouer, et vous êtes à l'abri en dessous.",
        "Surveillez les points pris pendant la donne (le petit nombre à côté du score). Si un joueur les a tous, prenez un cœur pour stopper son grand chelem.",
        "Vous apprenez ? Touchez Apprends-moi : Hops montre les cartes à passer ou à jouer et explique pourquoi. Les parties aidées sont des entraînements et ne comptent pas comme victoires.",
        "Activez le look classique pour un tapis vert, des cartes blanches, une fenêtre de score grise et les cartes qui rebondissent quand vous gagnez.",
      ],
      faq: [
        ["Comment jouer à la Dame de pique ?", "Chaque joueur reçoit 13 cartes, en passe 3, puis joue une carte par pli en fournissant la couleur demandée quand il peut. Chaque cœur pris vaut 1 point et la dame de pique 13. Quand quelqu'un atteint 100, le joueur qui a le moins de points gagne."],
        ["Qu'est-ce que le grand chelem ?", "Si vous prenez les 13 cœurs et la dame de pique dans une donne, vous faites le grand chelem (on dit aussi tirer sur la lune) : 0 point pour vous, 26 pour chacun des autres."],
        ["Combien vaut la dame de pique ?", "13 points, autant que tous les cœurs réunis. C'est pourquoi on la passe ou on s'en défausse sur un pli qu'on ne peut pas gagner."],
        ["Quand peut-on entamer cœur ?", "Seulement quand les cœurs sont ouverts, c'est-à-dire qu'un cœur a déjà été joué sur un pli précédent. Si vous n'avez plus que des cœurs, vous pouvez en entamer un."],
        ["Qu'est-ce que la donne du jour ?", "Chaque jour, tout le monde reçoit la même donne et les mêmes cartes passées. Le par est le nombre de points que prend Hops à votre place ; faites aussi bien ou mieux pour le battre."],
        ["Peut-on jouer à la Dame de pique en ligne avec des amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, 2, 3 ou 4 joueurs, et envoyez le lien. Hops et ses amis occupent les places libres et la table vérifie chaque carte jouée."],
      ],
    },
    spades: {
      intro:
        "Jouez au Spades gratuitement en ligne, en équipe avec Hops la grenouille contre Pip et Shelly. Annoncez combien de plis vous ferez, fournissez la couleur et coupez à pique, qui bat toutes les autres couleurs. Réussissez l'annonce de votre équipe pour marquer 10 points par pli, évitez les plis en trop (le surplus), ou annoncez Nil et n'en faites aucun. La première équipe à 500 gagne, ou à 250 en partie courte. Choisissez Facile, Moyen ou Difficile, essayez la donne du jour ou jouez au Spades en ligne avec des amis.",
      howTo: [
        "Chacun reçoit 13 cartes. Vous êtes en bas et Hops, votre partenaire, en face ; Pip et Shelly forment l'autre équipe.",
        "Annoncez combien de plis vous pensez faire, de 1 à 13, ou Nil si vous pensez n'en faire aucun. Votre annonce et celle de Hops forment le contrat de votre équipe.",
        "Le joueur à gauche du donneur entame. Fournissez la couleur demandée si vous pouvez ; sinon jouez n'importe quelle carte, y compris un pique pour couper.",
        "Le plus haut pique remporte le pli ou, si personne n'a joué de pique, la plus haute carte de la couleur demandée. On ne peut pas entamer à pique tant qu'un pique n'a pas été joué sur une autre couleur.",
        "Contrat réussi : 10 points par pli annoncé, plus 1 point par pli en trop (le surplus). Contrat raté : vous perdez 10 points par pli annoncé. Tous les 10 plis de surplus coûtent 100 points.",
        "Un Nil rapporte 100 points si le joueur ne fait aucun pli et en coûte 100 s'il en fait un. Le Nil à l'aveugle, annoncé sans regarder ses cartes, vaut 200 et n'est permis que si votre équipe est menée de 100 points ou plus.",
      ],
      tips: [
        "Comptez vos plis sûrs : les As, les Rois gardés (avec une autre carte de la couleur) et les gros piques. Ajoutez-en un pour une longue couleur à pique, puis annoncez un peu bas plutôt que trop haut.",
        "Écoutez l'annonce de Hops. S'il annonce beaucoup, votre équipe a besoin de moins de plis de votre part ; s'il annonce Nil, prenez vous-même les plis qui pourraient lui tomber dessus.",
        "Court dans une couleur ? Une fois vidée, vous pourrez la couper avec un petit pique. Une ou deux cartes dans une couleur valent un pli si vous avez des piques en réserve.",
        "N'accumulez pas de surplus inutile. Une fois votre contrat assuré, jouez petit et laissez l'autre équipe prendre les plis.",
        "Faites chuter l'adversaire : quand il lui faut tous les plis, gardez vos grosses cartes et coupez ses cartes maîtresses.",
        "Vous annoncez Nil ? Ça marche mieux sans As ni Rois, avec peu de piques et des petites cartes partout. Défaussez vos plus grosses cartes dès que vous ne pouvez pas fournir.",
        "Vous apprenez ? Touchez Apprends-moi : Hops propose une annonce ou met en valeur la carte à jouer et explique pourquoi en une ligne. Les parties aidées sont de l'entraînement et ne comptent pas comme victoires.",
        "Activez le look classique pour un tapis vert, des cartes blanches et une fenêtre de score grise.",
      ],
      faq: [
        ["Comment jouer au Spades ?", "Quatre joueurs en deux équipes de deux annoncent combien de plis ils feront. On joue ensuite 13 plis en fournissant la couleur quand on peut ; le pique est toujours atout. Réussissez l'annonce de votre équipe pour marquer 10 points par pli. La première équipe à 500 points gagne."],
        ["Comment compte-t-on les points au Spades ?", "L'équipe qui réussit son annonce marque 10 points par pli annoncé et 1 point par pli en trop. L'équipe qui chute perd 10 points par pli annoncé. Le Nil vaut +100 ou −100, le Nil à l'aveugle +200 ou −200."],
        ["Qu'est-ce que le surplus au Spades ?", "Le surplus, ce sont les plis faits au-delà de l'annonce. Chacun rapporte 1 point, mais tous les 10 plis de surplus coûtent 100 points : les chercher exprès paie rarement."],
        ["Quand peut-on entamer à pique ?", "Seulement quand le pique est ouvert, c'est-à-dire quand quelqu'un a joué un pique sur une autre couleur faute de pouvoir fournir. Si vous n'avez que des piques, vous pouvez entamer à pique quand même."],
        ["Qu'est-ce que la donne du jour ?", "Chaque jour, tout le monde reçoit la même donne de Spades et joue une manche avec Hops. Le par est le score que fait l'équipe de Hops à votre place ; égalez-le ou battez-le."],
        ["Peut-on jouer au Spades en ligne avec des amis ?", "Oui. Choisissez En ligne, puis Jouer avec un ami, et envoyez le lien. À deux, vous jouez l'un contre l'autre avec les amis de Hops comme partenaires ; à quatre, c'est deux contre deux. Hops et ses amis prennent les places libres. La partie rapide vous trouve un autre joueur."],
      ],
    },
    pyramid: {
      intro:
        "Jouez au Pyramide Solitaire gratuitement en ligne : 28 cartes face visible forment une pyramide de sept rangées, et vous la videz en retirant des paires de cartes dégagées qui font 13. Le Roi vaut 13 à lui seul. Chaque donne a été vérifiée par un solveur et peut être gagnée. Choisissez Facile, Moyen ou Difficile (combien de fois vous pouvez repasser le talon), jouez la donne du jour ou activez le look classique.",
      howTo: [
        "Retirez deux cartes dégagées qui font 13. L'As vaut 1, le Valet 11 et la Dame 12 : les paires sont donc As+Dame (Q), 2+Valet (J), 3+10, 4+9, 5+8 et 6+7. Le Roi vaut 13 seul : touchez-le et il disparaît.",
        "Une carte de la pyramide est dégagée quand aucune carte n'est posée dessus. Les cartes couvertes sont assombries : vous voyez d'un coup d'œil ce qui peut se jouer.",
        "Touchez une carte puis sa partenaire, ou faites glisser l'une sur l'autre. En Facile, les partenaires de la carte choisie s'allument.",
        "Touchez le talon pour retourner une carte sur la défausse à côté. La carte du dessus de la défausse se joue aussi : associez-la à une carte de la pyramide, ou seule si c'est un Roi.",
        "Quand le talon est vide, touchez-le pour retourner la défausse et la repasser : autant de fois que vous voulez en Facile, deux fois en Moyen et pour la donne du jour, une fois en Difficile. Le badge sur le talon indique combien il en reste.",
        "Videz les 28 cartes de la pyramide pour gagner. Les cartes restées dans le talon ne comptent pas.",
      ],
      tips: [
        "Associez d'abord des cartes de la pyramide entre elles. Celles de la défausse reviennent au tour suivant ; celles de la pyramide ne partent que si vous les associez.",
        "Travaillez de bas en haut : chaque carte du bas en couvre deux au-dessus, vider les rangées basses dégage le plus de cartes.",
        "Avant de prendre une paire, regardez ce qu'elle dégage. Si deux paires sont possibles, prenez celle qui libère le plus de cartes, ou celles dont vous avez besoin.",
        "Méfiez-vous de deux cartes d'une même paire qui se bloquent, comme un 4 posé sur le seul 9 qui reste. Il vous faudra les autres 4 et 9 pour elles : ne les gaspillez pas ailleurs.",
        "En Moyen et Difficile, utilisez la carte de la défausse quand elle convient : une fois les tours épuisés, elle ne reviendra pas.",
        "Bloqué ? Touchez Apprends-moi : Hops demande au solveur un coup qui garde la donne gagnable, le met en valeur et explique pourquoi en une ligne. S'il n'y a plus de solution, il vous conseille d'annuler quelques coups.",
        "Activez le look classique pour un tapis vert, des cartes blanches et les cartes qui rebondissent quand vous videz la pyramide.",
      ],
      faq: [
        ["Comment jouer au Pyramide Solitaire ?", "Retirez des paires de cartes dégagées qui font 13 (As 1, Valet 11, Dame 12) ; les Rois partent seuls. Piochez dans le talon quand il vous faut de nouvelles partenaires, et videz les 28 cartes de la pyramide pour gagner."],
        ["Quelles cartes font 13 au Pyramide Solitaire ?", "As et Dame, 2 et Valet, 3 et 10, 4 et 9, 5 et 8, 6 et 7. Le Roi vaut 13 à lui seul."],
        ["Toutes les parties de Pyramide Solitaire peuvent-elles être gagnées ?", "Non, beaucoup de donnes au hasard sont impossibles. Sur GameLake, chaque donne a été vérifiée par un solveur avec les règles de son niveau : toutes peuvent être gagnées."],
        ["Combien de fois peut-on repasser le talon ?", "Autant que vous voulez en Facile, deux fois en Moyen et pour la donne du jour, et une fois en Difficile."],
        ["Qu'est-ce que la Pyramide du jour ?", "Chaque jour, tout le monde reçoit la même donne, avec les règles du niveau Moyen. Videz-la pour garder votre série et comparer votre temps avec vos amis."],
        ["Le Pyramide Solitaire est-il gratuit ?", "Oui. Jouez gratuitement dans le navigateur sur téléphone, tablette ou ordinateur, sans téléchargement ni inscription."],
      ],
    },
  },
};

export default fr;
