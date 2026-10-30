import type { GuideSet } from "./types";

const fr: GuideSet = {
  labels: { howToPlay: "Comment jouer", tips: "Astuces pour gagner", faq: "Questions fréquentes", controls: "Commandes", modes: "Modes de jeu" },
  games: {
    minesweeper: {
      intro:
        "Le démineur classique, repensé pour le mobile : dégagez le lac sans réveiller les poissons-globes cachés sous les nénuphars. Chaque grille se résout uniquement par la logique, vous n'aurez jamais à deviner.",
      howTo: [
        "Touchez un nénuphar pour creuser. Le premier coup est toujours sans danger et dégage souvent une grande étendue d'eau.",
        "Un chiffre indique combien de poissons-globes touchent cette case, diagonales comprises.",
        "Quand vous êtes sûr qu'un nénuphar cache un poisson-globe, faites un appui long dessus (ou passez en mode Drapeau) pour le marquer.",
        "Ouvrez tous les nénuphars sans danger pour dégager le lac. Si vous touchez un poisson-globe, la partie est perdue.",
        "Choisissez Facile (9×9, 10 poissons-globes), Moyen (14×10, 24) ou Difficile (18×12, 42), ou jouez la grille du jour, la même pour tout le monde.",
      ],
      tips: [
        "Partez des bords des zones dégagées : un 1 qui ne touche qu'un seul nénuphar fermé signifie que ce nénuphar cache un poisson-globe.",
        "Si un chiffre a déjà tous ses poissons-globes marqués d'un drapeau, toutes les autres cases autour de lui sont sûres.",
        "Repérez les motifs 1-2-1 et 1-2-2-1 le long des bords : ils se résolvent toujours de la même façon.",
        "Bloqué ? Le bouton Indice vous montre un nénuphar que vous pouvez déduire sans risque, et la bouée vous sauve une fois par partie.",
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
        "Un mauvais chiffre vous coûte une vie, et vous en avez trois. Les indices vous expliquent la prochaine étape logique au lieu de simplement remplir la case.",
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
      ],
      faq: [
        ["Les mots mêlés sont-ils gratuits ?", "Oui, ils se jouent gratuitement dans votre navigateur, sans téléchargement. Une nouvelle grille est créée à chaque partie, et il y a aussi une grille du jour."],
        ["Quels sont les thèmes proposés ?", "Chaque grille a un thème, par exemple la vie du lac, les animaux, les fruits, la météo ou le sport, avec des mots dans votre langue."],
        ["Puis-je jouer sur mon téléphone ?", "Oui. Le jeu est conçu pour le tactile : faites glisser le doigt sur un mot ou touchez sa première et sa dernière lettre."],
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
        "Le morpion sur un plateau en bambou : affrontez Hop la grenouille sur trois niveaux, ou passez-vous le téléphone pour jouer à deux sur le même écran.",
      howTo: [
        "Vous avez le X en bambou et Hop joue les bouées orange. Chacun à votre tour, placez un symbole dans une case vide.",
        "Alignez trois de vos symboles (à l'horizontale, à la verticale ou en diagonale) pour gagner.",
        "Si les neuf cases sont remplies sans alignement de trois, la partie se termine par une égalité.",
        "Choisissez Facile, Moyen ou Difficile contre Hop, ou 2 joueurs pour affronter un ami sur le même appareil.",
      ],
      tips: [
        "Prenez le centre au premier coup si vous le pouvez : il fait partie de quatre alignements possibles.",
        "Si le centre est pris, jouez dans un coin plutôt que sur un bord.",
        "Avant de compléter votre propre ligne, vérifiez toujours que Hop n'est pas sur le point d'en aligner trois.",
        "Créez une fourchette : deux lignes auxquelles il ne manque qu'un symbole chacune. Hop ne peut en bloquer qu'une.",
      ],
      faq: [
        ["Peut-on battre Hop en Difficile ?", "En Difficile, Hop joue parfaitement : le meilleur résultat possible est l'égalité. En Facile et en Moyen, il fait des erreurs que vous pouvez exploiter."],
        ["Puis-je jouer avec un ami ?", "Oui. Choisissez 2 joueurs et jouez chacun votre tour sur le même téléphone ou ordinateur."],
        ["Le morpion est-il gratuit ?", "Oui, il se joue gratuitement dans votre navigateur, sans téléchargement."],
      ],
    },
    connect4: {
      intro:
        "Jouez au Puissance 4 gratuitement en ligne contre Hop la grenouille ou contre un ami. Lâchez vos jetons, bloquez votre adversaire et soyez le premier à en aligner quatre.",
      howTo: [
        "Touchez une colonne pour y lâcher un jeton. Il tombe jusqu'à la case libre la plus basse.",
        "Vous jouez les jetons verts et Hop les orange. Chacun à votre tour, un jeton à la fois.",
        "Alignez quatre de vos jetons à l'horizontale, à la verticale ou en diagonale pour gagner.",
        "Si la grille est pleine sans alignement de quatre, c'est une égalité. Choisissez Facile, Moyen ou Difficile, ou 2 joueurs sur le même appareil.",
      ],
      tips: [
        "Jouez tôt dans la colonne du milieu : c'est elle qui offre le plus d'alignements possibles.",
        "Avant chaque coup, vérifiez si Hop peut gagner au tour suivant, et bloquez-le.",
        "Cherchez des menaces superposées : si vous avez besoin de deux cases l'une au-dessus de l'autre dans la même colonne, votre adversaire peut être obligé de vous offrir la seconde.",
        "Évitez de poser un jeton juste sous une case dont votre adversaire a besoin.",
      ],
      faq: [
        ["Quel est le niveau de Hop ?", "En Facile, il anticipe deux coups, en Moyen quatre, et en Difficile six, ce qui en fait un vrai défi."],
        ["Peut-on jouer au Puissance 4 à deux ?", "Oui. Choisissez 2 joueurs et passez-vous l'appareil à chaque tour."],
        ["Est-ce gratuit ?", "Oui. Jouez gratuitement dans votre navigateur, sur téléphone ou ordinateur, sans téléchargement."],
      ],
    },
    chess: {
      intro:
        "Jouez aux échecs gratuitement en ligne contre Hop, avec trois niveaux de force, ou contre un ami sur le même écran. Toutes les règles sont respectées, y compris le roque, la prise en passant et la promotion.",
      howTo: [
        "Vous jouez les blancs et commencez la partie. Touchez une pièce pour voir ses coups possibles, puis une case en surbrillance pour la déplacer.",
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
      ],
      faq: [
        ["Peut-on jouer aux échecs contre l'ordinateur ?", "Oui. Hop joue en Facile, Moyen et Difficile. En Difficile, il calcule plus loin et vous ne pouvez pas annuler vos coups."],
        ["Peut-on jouer à deux sur un seul appareil ?", "Oui. Choisissez 2 joueurs et partagez l'échiquier sur le même écran."],
        ["Ce jeu d'échecs est-il gratuit ?", "Oui. Il est gratuit dans votre navigateur, sans téléchargement ni compte."],
      ],
    },
  },
};

export default fr;
